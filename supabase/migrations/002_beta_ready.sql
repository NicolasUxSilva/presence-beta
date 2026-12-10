-- PRESENCE Beta — migração 002: pronto para testadores.
-- Rode DEPOIS de 001_initial_schema.sql (Supabase SQL Editor ou Supabase CLI).
-- Pode ser executada mais de uma vez sem erro.

-- ---------------------------------------------------------------------------
-- 1. Segurança: tabelas de conteúdo estavam sem RLS (qualquer um com a chave
--    pública podia alterar/apagar). Agora: leitura apenas do que está publicado,
--    escrita só pelo service role. O conteúdo do beta vive em lib/content.ts;
--    estas tabelas ficam reservadas para o futuro painel de conteúdo.
-- ---------------------------------------------------------------------------
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.exercises enable row level security;

drop policy if exists "Published modules are readable" on public.modules;
create policy "Published modules are readable" on public.modules
  for select using (is_published);
drop policy if exists "Published lessons are readable" on public.lessons;
create policy "Published lessons are readable" on public.lessons
  for select using (is_published);
drop policy if exists "Exercises are readable" on public.exercises;
create policy "Exercises are readable" on public.exercises
  for select using (true);

-- ---------------------------------------------------------------------------
-- 2. Perfil: onboarding, situação real e consentimento (LGPD).
-- ---------------------------------------------------------------------------
alter table public.profiles add column if not exists current_situation text;
alter table public.profiles add column if not exists onboarded_at timestamptz;
alter table public.profiles add column if not exists terms_version text;
alter table public.profiles add column if not exists terms_accepted_at timestamptz;

alter table public.profiles drop constraint if exists profiles_lengths;
alter table public.profiles add constraint profiles_lengths check (
  char_length(coalesce(full_name, '')) <= 120 and
  char_length(coalesce(professional_area, '')) <= 120 and
  char_length(coalesce(role_title, '')) <= 120 and
  char_length(coalesce(primary_goal, '')) <= 300 and
  char_length(coalesce(current_situation, '')) <= 600
);

-- Cria o perfil automaticamente no cadastro, copiando nome e aceite dos termos
-- enviados em options.data do signUp.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, terms_version, terms_accepted_at)
  values (
    new.id,
    left(new.raw_user_meta_data ->> 'full_name', 120),
    left(new.raw_user_meta_data ->> 'terms_version', 20),
    case when new.raw_user_meta_data ? 'terms_version' then now() else null end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Usuários que já existiam antes desta migração.
insert into public.profiles (id)
select id from auth.users
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- 3. Sessões do coach: exercício, número da tentativa e avaliação do feedback.
-- ---------------------------------------------------------------------------
alter table public.coach_sessions add column if not exists exercise_slug text;
alter table public.coach_sessions add column if not exists attempt integer not null default 1;
alter table public.coach_sessions add column if not exists helpful boolean;
alter table public.coach_sessions add column if not exists journey_day integer;
alter table public.coach_sessions drop constraint if exists coach_sessions_journey_day_range;
alter table public.coach_sessions add constraint coach_sessions_journey_day_range
  check (journey_day is null or journey_day between 1 and 30);

create index if not exists coach_sessions_user_created_idx
  on public.coach_sessions (user_id, created_at desc);
create index if not exists coach_sessions_user_exercise_idx
  on public.coach_sessions (user_id, exercise_slug, created_at desc);

-- ---------------------------------------------------------------------------
-- 4. Cota de IA: registro que o usuário pode ler e inserir, mas não apagar
--    (apagar sessões não "zera" o limite diário).
-- ---------------------------------------------------------------------------
create table if not exists public.ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null default 'coach_feedback',
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_user_created_idx on public.ai_usage (user_id, created_at desc);
alter table public.ai_usage enable row level security;

drop policy if exists "Users read own usage" on public.ai_usage;
create policy "Users read own usage" on public.ai_usage
  for select using (auth.uid() = user_id);
drop policy if exists "Users insert own usage" on public.ai_usage;
create policy "Users insert own usage" on public.ai_usage
  for insert with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- 5. LGPD: o próprio usuário pode excluir a conta (apaga tudo em cascata).
-- ---------------------------------------------------------------------------
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ---------------------------------------------------------------------------
-- 6. Métricas do beta (somente service role — usadas em /admin).
-- ---------------------------------------------------------------------------
create or replace function public.admin_beta_metrics()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with
  p as (select id, created_at, onboarded_at from public.profiles),
  s as (select user_id, exercise_slug, attempt, helpful, created_at from public.coach_sessions),
  first_s as (select user_id, min(created_at) as first_at from s group by user_id),
  pairs as (select user_id, exercise_slug, count(*) as n from s group by user_id, exercise_slug),
  cohort as (select id, created_at from p where created_at <= now() - interval '7 days'),
  days as (
    select generate_series((now() at time zone 'America/Sao_Paulo')::date - 13,
                           (now() at time zone 'America/Sao_Paulo')::date, interval '1 day')::date as d
  )
  select jsonb_build_object(
    'users_total', (select count(*) from p),
    'users_onboarded', (select count(*) from p where onboarded_at is not null),
    'users_activated', (select count(*) from p join first_s f on f.user_id = p.id where p.onboarded_at is not null),
    'active_7d', (select count(distinct user_id) from s where created_at > now() - interval '7 days'),
    'sessions_total', (select count(*) from s),
    'sessions_7d', (select count(*) from s where created_at > now() - interval '7 days'),
    'retry_pairs', (select count(*) from pairs where n >= 2),
    'exercise_pairs', (select count(*) from pairs),
    'helpful_yes', (select count(*) from s where helpful is true),
    'helpful_no', (select count(*) from s where helpful is false),
    'cohort_7d', (select count(*) from cohort),
    'retained_week2', (
      select count(distinct c.id) from cohort c join s on s.user_id = c.id
      where s.created_at >= c.created_at + interval '7 days'
        and s.created_at < c.created_at + interval '14 days'
    ),
    'daily', (
      select coalesce(jsonb_agg(jsonb_build_object(
        'day', to_char(days.d, 'YYYY-MM-DD'),
        'sessions', (select count(*) from s where (s.created_at at time zone 'America/Sao_Paulo')::date = days.d),
        'users', (select count(distinct user_id) from s where (s.created_at at time zone 'America/Sao_Paulo')::date = days.d),
        'signups', (select count(*) from p where (p.created_at at time zone 'America/Sao_Paulo')::date = days.d)
      ) order by days.d), '[]'::jsonb)
      from days
    )
  );
$$;

revoke all on function public.admin_beta_metrics() from public, anon, authenticated;
grant execute on function public.admin_beta_metrics() to service_role;
