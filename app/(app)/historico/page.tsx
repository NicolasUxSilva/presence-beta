import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, History } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { getExercise } from "@/lib/content";
import { formatDate } from "@/lib/progress";
import { parseStoredFeedback, LEVEL_STYLE } from "@/lib/feedback";

export const metadata: Metadata = { title: "Histórico · PRESENCE" };

export default async function HistoryPage() {
  const { supabase, user } = await requireOnboarded();
  const { data } = await supabase
    .from("coach_sessions")
    .select("id, exercise_slug, attempt, journey_day, feedback, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(200);
  const sessions = data ?? [];

  return (
    <>
      <div className="eyebrow">Sua evolução</div>
      <h1 className="text-3xl font-semibold mt-1 mb-6">Histórico de práticas</h1>
      {sessions.length === 0 ? (
        <div className="card p-8 text-center">
          <History className="mx-auto muted" />
          <p className="mt-3 muted">Você ainda não praticou. Que tal começar pelo desafio do dia?</p>
          <Link href="/inicio" className="btn mt-5">Ir para o início</Link>
        </div>
      ) : (
        <div className="card divide-y divide-[#eeede8]">
          {sessions.map((s) => {
            const ex = s.exercise_slug ? getExercise(s.exercise_slug) : undefined;
            const fb = parseStoredFeedback(s.feedback);
            const avg = fb ? fb.criteria.reduce((a, c) => a + LEVEL_STYLE[c.level].bar, 0) / Math.max(1, fb.criteria.length) : null;
            return (
              <Link key={s.id} href={`/historico/${s.id}`} className="p-4 flex items-center gap-4 hover:bg-[#fafaf7]">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{ex?.title ?? "Exercício"}</div>
                  <div className="text-xs muted mt-1">
                    {formatDate(s.created_at, true)} · Tentativa {s.attempt}{s.journey_day ? ` · Dia ${s.journey_day}` : ""}{ex ? ` · ${ex.pillarTitle}` : ""}
                  </div>
                </div>
                {avg !== null && (
                  <div className="hidden sm:flex gap-1" aria-label="Média dos critérios">
                    {[1, 2, 3, 4].map((i) => <span key={i} className={`w-2 h-2 rounded-full ${i <= Math.round(avg) ? "bg-[#263f39]" : "bg-[#e3e6e1]"}`} />)}
                  </div>
                )}
                <ChevronRight size={18} className="muted" />
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
