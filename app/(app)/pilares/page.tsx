import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PILLARS } from "@/lib/content";
import { loadProgressSessions } from "@/lib/sessions";
import { computeProgress } from "@/lib/progress";
import { PillarIcon } from "@/components/pillar-icon";

export const metadata: Metadata = { title: "Pilares · PRESENCE" };

export default async function PillarsPage() {
  const { sessions } = await loadProgressSessions();
  const { practiced } = computeProgress(sessions);
  return (
    <>
      <div className="eyebrow">Desenvolvimento</div>
      <h1 className="text-3xl font-semibold mt-1 mb-6">Seus seis pilares</h1>
      <div className="grid md:grid-cols-2 gap-3">
        {PILLARS.map((p) => {
          const done = p.exercises.filter((e) => practiced.has(e.slug)).length;
          return (
            <Link key={p.slug} href={`/pilares/${p.slug}`} className="card p-5 flex items-center gap-4 hover:border-[#9eafa5] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#edf1ed] flex items-center justify-center green shrink-0"><PillarIcon slug={p.slug} size={22} /></div>
              <div className="flex-1">
                <div className="text-[10px] tracking-wider muted uppercase">{`0${p.number} · ${p.tag}`}</div>
                <div className="font-semibold mt-1">{p.title}</div>
                <div className="text-sm muted mt-1">{p.subtitle}</div>
                <div className="text-xs muted mt-2">{p.lessons.length} aulas · {done}/{p.exercises.length} exercícios praticados</div>
              </div>
              <ChevronRight className="muted" size={19} />
            </Link>
          );
        })}
      </div>
    </>
  );
}
