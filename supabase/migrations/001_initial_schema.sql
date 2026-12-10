-- PRESENCE Beta initial schema
-- Apply through Supabase SQL Editor or Supabase CLI.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  professional_area text,
  role_title text,
  primary_goal text,
  preferred_language text not null default 'pt-BR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  sort_order integer not null default 0,
  is_published boolean not null default false
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  title text not null,
  content text not null default '',
  duration_minutes integer not null default 5,
  sort_order integer not null default 0,
  is_published boolean not null default false
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  prompt text not null,
  evaluation_type text not null default 'text',
  created_at timestamptz not null default now()
);

create table if not exists public.user_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  target_date date,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.coach_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exercise_prompt text not null,
  user_response text not null,
  feedback jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.progress_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  module_slug text not null,
  event_type text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_goals enable row level security;
alter table public.coach_sessions enable row level security;
alter table public.progress_events enable row level security;

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own goals" on public.user_goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own coach sessions" on public.coach_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own progress" on public.progress_events
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into public.modules (slug, title, description, sort_order, is_published) values
('identity', 'Identidade', 'Autoconhecimento, valores e pontos fortes.', 1, true),
('body-language', 'Linguagem corporal', 'Postura, gestos e comunicação não verbal.', 2, true),
('communication', 'Comunicação eficaz', 'Clareza, escuta ativa e comunicação assertiva.', 3, true),
('public-speaking', 'Falar em público', 'Apresentações, voz e oratória.', 4, true),
('personal-image', 'Imagem pessoal', 'Estilo e imagem profissional.', 5, true),
('professional-presence', 'Presença profissional', 'Liderança, influência e posicionamento.', 6, true)
on conflict (slug) do nothing;
