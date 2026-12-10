import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock3 } from "lucide-react";
import { getExercise, getLesson, JOURNEY } from "@/lib/content";
import { requireOnboarded } from "@/lib/auth";
import { parseStoredFeedback } from "@/lib/feedback";
import { PracticeClient, type Attempt } from "./practice-client";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const e = getExercise((await params).slug);
  return { title: e ? `${e.title} · PRESENCE` : "PRESENCE" };
}

export default async function PracticePage({ params, searchParams }: { params: Params; searchParams: Promise<{ dia?: string }> }) {
  const exercise = getExercise((await params).slug);
  if (!exercise) notFound();
  const { supabase, user } = await requireOnboarded();

  const dayParam = Number((await searchParams).dia);
  const step = JOURNEY.find((s) => s.day === dayParam && s.exercise === exercise.slug);
  const lesson = step?.lesson ? getLesson(step.lesson) : undefined;

  const { data } = await supabase
    .from("coach_sessions")
    .select("id, user_response, feedback, attempt, helpful, created_at")
    .eq("user_id", user.id)
    .eq("exercise_slug", exercise.slug)
    .order("created_at", { ascending: false })
    .limit(10);

  const attempts: Attempt[] = (data ?? []).flatMap((s) => {
    const fb = parseStoredFeedback(s.feedback);
    return fb ? [{ id: s.id, answer: s.user_response, feedback: fb, attempt: s.attempt, helpful: s.helpful, createdAt: s.created_at }] : [];
  });

  return (
    <div className="max-w-3xl mx-auto">
      <Link href={step ? "/inicio" : `/pilares/${exercise.pillar}`} className="text-sm muted inline-flex items-center gap-1 mb-5">
        <ArrowLeft size={15} /> {step ? "Início" : exercise.pillarTitle}
      </Link>
      <div className="eyebrow">{step ? `Dia ${step.day} · ${step.theme}` : exercise.pillarTitle}</div>
      <h1 className="text-3xl font-semibold mt-2 leading-tight">{exercise.title}</h1>
      <div className="text-sm muted mt-2 flex items-center gap-1.5"><Clock3 size={15} /> {exercise.mode === "fala" ? `Escreva o que você diria · cerca de ${exercise.timeHint} falando` : `Reflexão escrita · ${exercise.timeHint}`}</div>

      <div className="card p-6 mt-6">
        <p className="leading-7">{exercise.scenario}</p>
        <ul className="mt-4 space-y-1.5 text-sm muted">{exercise.tips.map((t) => <li key={t} className="flex gap-2"><span className="green">•</span>{t}</li>)}</ul>
        {lesson && (
          <Link href={`/pilares/${lesson.pillar}/aulas/${lesson.slug}?dia=${step!.day}`} className="text-sm green font-semibold mt-4 inline-flex items-center gap-1.5"><BookOpen size={15} /> Aula de apoio: {lesson.title}</Link>
        )}
      </div>

      <PracticeClient exerciseSlug={exercise.slug} journeyDay={step?.day ?? null} placeholder={exercise.placeholder} mode={exercise.mode} attempts={attempts} />
    </div>
  );
}
