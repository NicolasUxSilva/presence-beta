import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { getLesson, getPillar, JOURNEY } from "@/lib/content";
import { Markdown } from "@/components/markdown";

type Params = Promise<{ slug: string; lesson: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const l = getLesson((await params).lesson);
  return { title: l ? `${l.title} · PRESENCE` : "PRESENCE" };
}

export default async function LessonPage({ params, searchParams }: { params: Params; searchParams: Promise<{ dia?: string }> }) {
  const { slug, lesson: lessonSlug } = await params;
  const lesson = getLesson(lessonSlug);
  const pillar = getPillar(slug);
  if (!lesson || !pillar || lesson.pillar !== pillar.slug) notFound();

  const day = Number((await searchParams).dia);
  const step = JOURNEY.find((s) => s.day === day && s.lesson === lesson.slug);
  const practice = step
    ? { href: `/praticar/${step.exercise}?dia=${step.day}`, label: `Ir para o desafio do dia ${step.day}` }
    : pillar.exercises[0] && { href: `/praticar/${pillar.exercises[0].slug}`, label: "Praticar agora" };

  return (
    <article className="max-w-2xl mx-auto">
      <Link href={`/pilares/${pillar.slug}`} className="text-sm muted inline-flex items-center gap-1 mb-5"><ArrowLeft size={15} /> {pillar.title}</Link>
      <div className="eyebrow">Aula · {pillar.title}</div>
      <h1 className="text-3xl font-semibold mt-2 leading-tight">{lesson.title}</h1>
      <div className="text-sm muted mt-2 mb-8 flex items-center gap-1.5"><Clock3 size={15} /> {lesson.minutes} min de leitura</div>
      <Markdown text={lesson.body} />
      {practice && (
        <div className="card p-5 mt-8 flex items-center justify-between gap-4 flex-wrap">
          <div className="font-semibold">Pronto para praticar?</div>
          <Link href={practice.href} className="btn">{practice.label} <ArrowRight size={16} /></Link>
        </div>
      )}
    </article>
  );
}
