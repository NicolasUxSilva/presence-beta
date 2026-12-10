import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronRight, PenLine, Mic } from "lucide-react";
import { getPillar } from "@/lib/content";
import { loadProgressSessions } from "@/lib/sessions";
import { computeProgress } from "@/lib/progress";
import { PillarIcon } from "@/components/pillar-icon";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getPillar((await params).slug);
  return { title: p ? `${p.title} · PRESENCE` : "PRESENCE" };
}

export default async function PillarPage({ params }: { params: Promise<{ slug: string }> }) {
  const pillar = getPillar((await params).slug);
  if (!pillar) notFound();
  const { sessions } = await loadProgressSessions();
  const { practiced } = computeProgress(sessions);

  return (
    <>
      <Link href="/pilares" className="text-sm muted inline-flex items-center gap-1 mb-5"><ArrowLeft size={15} /> Pilares</Link>
      <div className="flex gap-4 items-start mb-8">
        <div className="w-14 h-14 rounded-2xl bg-[#edf1ed] flex items-center justify-center green shrink-0"><PillarIcon slug={pillar.slug} size={26} /></div>
        <div>
          <div className="eyebrow">{`0${pillar.number} · ${pillar.tag}`}</div>
          <h1 className="text-3xl font-semibold mt-1">{pillar.title}</h1>
          <p className="muted mt-2 max-w-2xl">{pillar.description}</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold mb-3">Aulas</h2>
      <div className="grid md:grid-cols-2 gap-3 mb-8">
        {pillar.lessons.map((l) => (
          <Link key={l.slug} href={`/pilares/${pillar.slug}/aulas/${l.slug}`} className="card p-5 flex items-center gap-4 hover:border-[#9eafa5] transition">
            <BookOpen size={20} className="green shrink-0" />
            <div className="flex-1"><div className="font-semibold">{l.title}</div><div className="text-xs muted mt-1">{l.minutes} min de leitura</div></div>
            <ChevronRight size={18} className="muted" />
          </Link>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-3">Exercícios</h2>
      <div className="grid md:grid-cols-2 gap-3">
        {pillar.exercises.map((e) => {
          const done = practiced.has(e.slug);
          return (
            <Link key={e.slug} href={`/praticar/${e.slug}`} className="card p-5 flex items-center gap-4 hover:border-[#9eafa5] transition">
              {done ? <CheckCircle2 size={20} className="text-[#2f6b47] shrink-0" /> : e.mode === "fala" ? <Mic size={20} className="green shrink-0" /> : <PenLine size={20} className="green shrink-0" />}
              <div className="flex-1">
                <div className="font-semibold">{e.title}</div>
                <div className="text-xs muted mt-1">{e.mode === "fala" ? "O que você diria" : "Reflexão escrita"} · {e.timeHint}{done ? " · praticado" : ""}</div>
              </div>
              <ChevronRight size={18} className="muted" />
            </Link>
          );
        })}
      </div>
    </>
  );
}
