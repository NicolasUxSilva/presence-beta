import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { getExercise } from "@/lib/content";
import { formatDate } from "@/lib/progress";
import { parseStoredFeedback } from "@/lib/feedback";
import { FeedbackView } from "@/components/feedback-view";

export const metadata: Metadata = { title: "Prática · PRESENCE" };

export default async function SessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase, user } = await requireOnboarded();
  const { data: s } = await supabase.from("coach_sessions").select("*").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (!s) notFound();
  const ex = s.exercise_slug ? getExercise(s.exercise_slug) : undefined;
  const fb = parseStoredFeedback(s.feedback);

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/historico" className="text-sm muted inline-flex items-center gap-1 mb-5"><ArrowLeft size={15} /> Histórico</Link>
      <div className="eyebrow">{formatDate(s.created_at, true)} · Tentativa {s.attempt}</div>
      <h1 className="text-3xl font-semibold mt-2">{ex?.title ?? "Exercício"}</h1>
      <div className="card p-6 mt-6">
        <p className="text-sm muted leading-6">{s.exercise_prompt}</p>
        <div className="label mt-5">Sua resposta</div>
        <p className="whitespace-pre-wrap leading-7">{s.user_response}</p>
      </div>
      <div className="card p-6 mt-4">
        <div className="eyebrow mb-4">Feedback</div>
        {fb ? <FeedbackView feedback={fb} /> : <p className="text-sm whitespace-pre-wrap">{typeof s.feedback === "string" ? s.feedback : "Feedback indisponível."}</p>}
      </div>
      {ex && <Link href={`/praticar/${ex.slug}`} className="btn mt-5"><RotateCcw size={16} /> Praticar este exercício de novo</Link>}
    </div>
  );
}
