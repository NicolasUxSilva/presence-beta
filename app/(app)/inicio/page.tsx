import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Flame, History, Sparkles } from "lucide-react";
import { firstName } from "@/lib/auth";
import { loadProgressSessions } from "@/lib/sessions";
import { computeProgress, formatDate } from "@/lib/progress";
import { getExercise, getLesson, JOURNEY, PILLARS } from "@/lib/content";
import { PillarIcon } from "@/components/pillar-icon";
import { ScrollTop } from "@/components/scroll-top";

export const metadata: Metadata = { title: "Início · PRESENCE" };

export default async function HomePage({ searchParams }: { searchParams: Promise<{ bemvindo?: string }> }) {
  const { profile, sessions } = await loadProgressSessions();
  const { bemvindo } = await searchParams;
  const progress = computeProgress(sessions);
  const step = JOURNEY[progress.currentDay - 1];
  const exercise = getExercise(step.exercise)!;
  const lesson = step.lesson ? getLesson(step.lesson) : undefined;
  const recent = sessions.slice(0, 3);
  const name = firstName(profile);

  return (
    <>
      {bemvindo && <ScrollTop />}
      {bemvindo && (
        <div className="rounded-2xl bg-[#e3efe7] text-[#1f4d33] p-4 mb-5 text-sm flex gap-2 items-center">
          <CheckCircle2 size={17} /> Tudo pronto{name ? `, ${name}` : ""}! Seu primeiro desafio leva cerca de 5 minutos.
        </div>
      )}

      <section className="rounded-[26px] bg-[#263F39] text-white p-7 md:p-10 mb-7">
        <div className="text-xs tracking-[.2em] text-[#cbd8d0] mb-4">{progress.journeyDone ? "JORNADA CONCLUÍDA" : `DESAFIO DO DIA ${step.day}`}</div>
        <div className="grid md:grid-cols-[1.4fr_.6fr] gap-8 items-end">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold leading-tight max-w-xl">
              {progress.journeyDone ? `Parabéns${name ? `, ${name}` : ""}! Você completou os 30 dias.` : exercise.title}
            </h1>
            <p className="text-[#d6dfd9] mt-4 max-w-xl">
              {progress.journeyDone
                ? "Continue praticando livremente pelos pilares ou refaça exercícios para comparar sua evolução."
                : `${step.theme} · ${exercise.pillarTitle} · ${exercise.timeHint}`}
            </p>
            {!progress.journeyDone && (
              <div className="flex flex-wrap gap-3 mt-7">
                <Link href={`/praticar/${exercise.slug}?dia=${step.day}`} className="bg-white text-[#263F39] rounded-xl px-5 py-3 font-semibold inline-flex items-center gap-2">
                  {progress.practicedToday ? "Fazer o próximo desafio" : "Começar desafio"} <ArrowRight size={17} />
                </Link>
                {lesson && (
                  <Link href={`/pilares/${lesson.pillar}/aulas/${lesson.slug}?dia=${step.day}`} className="rounded-xl px-5 py-3 font-semibold border border-white/30 inline-flex items-center gap-2">
                    <BookOpen size={17} /> Ler a aula antes ({lesson.minutes} min)
                  </Link>
                )}
              </div>
            )}
          </div>
          <div className="bg-white/10 rounded-2xl p-5">
            <div className="text-sm text-[#d6dfd9]">Sua jornada</div>
            <div className="text-3xl font-semibold mt-2">
              {progress.completedCount} <span className="text-base font-normal text-[#d6dfd9]">/ 30 dias</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-[#eae4d9] rounded-full" style={{ width: `${Math.max(3, (progress.completedCount / 30) * 100)}%` }} />
            </div>
            <div className="text-xs text-[#d6dfd9] mt-3 flex items-center gap-1.5">
              <Flame size={14} /> {progress.streak > 0 ? `${progress.streak} ${progress.streak === 1 ? "dia seguido" : "dias seguidos"} praticando` : "Pratique hoje para começar sua sequência"}
            </div>
          </div>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1.3fr_.7fr] gap-6 mb-8">
        <section>
          <div className="flex justify-between items-end mb-4">
            <div><div className="eyebrow">Desenvolvimento</div><h2 className="text-2xl font-semibold mt-1">Seus seis pilares</h2></div>
            <Link href="/pilares" className="text-sm green font-semibold">Ver todos</Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {PILLARS.map((p) => {
              const done = p.exercises.filter((e) => progress.practiced.has(e.slug)).length;
              return (
                <Link key={p.slug} href={`/pilares/${p.slug}`} className="card p-4 flex items-center gap-3 hover:border-[#9eafa5] transition">
                  <div className="w-11 h-11 rounded-2xl bg-[#edf1ed] flex items-center justify-center green shrink-0"><PillarIcon slug={p.slug} size={20} /></div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm">{p.title}</div>
                    <div className="h-1.5 bg-[#edf1ed] rounded-full mt-2 overflow-hidden"><div className="h-full bg-[#263f39] rounded-full" style={{ width: `${(done / p.exercises.length) * 100}%` }} /></div>
                    <div className="text-xs muted mt-1">{done} de {p.exercises.length} exercícios</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-4">
            <div><div className="eyebrow">Recentes</div><h2 className="text-2xl font-semibold mt-1">Suas práticas</h2></div>
            <Link href="/historico" className="text-sm green font-semibold">Histórico</Link>
          </div>
          <div className="card divide-y divide-[#eeede8]">
            {recent.length === 0 && (
              <div className="p-5 text-sm muted flex gap-3"><Sparkles size={18} className="green shrink-0" /> Suas práticas aparecem aqui. Comece pelo desafio do dia!</div>
            )}
            {recent.map((s, i) => {
              const ex = s.exercise_slug ? getExercise(s.exercise_slug) : undefined;
              return (
                <Link key={i} href={ex ? `/praticar/${ex.slug}` : "/historico"} className="p-4 flex items-center gap-3 hover:bg-[#fafaf7]">
                  <History size={16} className="muted shrink-0" />
                  <div className="flex-1 min-w-0"><div className="text-sm font-semibold truncate">{ex?.title ?? "Exercício livre"}</div><div className="text-xs muted">{formatDate(s.created_at, true)}</div></div>
                </Link>
              );
            })}
          </div>
          {profile.current_situation && (
            <div className="card p-4 mt-3 text-sm">
              <div className="eyebrow mb-1">Sua situação real</div>
              <p className="muted line-clamp-3">{profile.current_situation}</p>
              <Link href="/conta" className="text-xs green font-semibold mt-2 inline-block">Atualizar</Link>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
