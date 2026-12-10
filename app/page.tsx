import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BrainCircuit, CheckCircle2, Clock3, RotateCcw, Target } from "lucide-react";
import { getSession } from "@/lib/auth";
import { PILLARS } from "@/lib/content";
import { PillarIcon } from "@/components/pillar-icon";
import { Footer } from "@/components/footer";

export default async function Landing({ searchParams }: { searchParams: Promise<{ conta?: string }> }) {
  const { user } = await getSession();
  if (user) redirect("/inicio");
  const deleted = (await searchParams).conta === "excluida";

  return (
    <main className="shell">
      <header className="flex items-center justify-between mb-10">
        <div>
          <div className="text-xs tracking-[.28em] font-bold green">P R E S E N C E</div>
          <div className="text-xs muted mt-1">Sua identidade. Sua voz. Sua presença.</div>
        </div>
        <Link href="/entrar" className="btn-ghost text-sm">Entrar</Link>
      </header>

      {deleted && <div role="status" className="rounded-2xl bg-[#e3efe7] text-[#1f4d33] p-4 mb-5 text-sm">Sua conta e todos os seus dados foram excluídos.</div>}

      <section className="rounded-[26px] bg-[#263F39] text-white p-7 md:p-10 mb-7">
        <div className="text-xs tracking-[.2em] text-[#cbd8d0] mb-4">BETA · 30 DIAS DE PRÁTICA</div>
        <div className="grid md:grid-cols-[1.4fr_.6fr] gap-8 items-end">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight max-w-xl">Treine sua comunicação antes do momento real.</h1>
            <p className="text-[#d6dfd9] mt-4 max-w-xl">Exercícios curtos do dia a dia profissional — reuniões, propostas, apresentações, conversas difíceis — com feedback imediato de IA para você ajustar e tentar de novo.</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/cadastro" className="bg-white text-[#263F39] rounded-xl px-5 py-3 font-semibold inline-flex items-center gap-2">Começar gratuitamente <ArrowRight size={17} /></Link>
              <Link href="/entrar" className="rounded-xl px-5 py-3 font-semibold border border-white/30 text-white">Já tenho conta</Link>
            </div>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 text-sm text-[#d6dfd9] space-y-3">
            {["10 minutos por dia", "Feedback em segundos", "Veja sua evolução tentativa após tentativa"].map((t) => (
              <div key={t} className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-[#eae4d9]" /> {t}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid sm:grid-cols-4 gap-3 mb-10">
        {[
          { icon: Target, t: "Conte seu objetivo", d: "Seu cargo, sua meta e uma situação real que está por vir." },
          { icon: Clock3, t: "Pratique o desafio do dia", d: "Escreva o que você diria, como diria de verdade." },
          { icon: BrainCircuit, t: "Receba feedback", d: "Ponto forte, o que ajustar, uma dica prática e uma versão revisada." },
          { icon: RotateCcw, t: "Tente de novo", d: "Compare tentativas e veja o que melhorou." },
        ].map(({ icon: Icon, t, d }, i) => (
          <div key={t} className="card p-5">
            <div className="flex items-center gap-2 green"><Icon size={18} /><span className="text-xs font-semibold">0{i + 1}</span></div>
            <div className="font-semibold mt-3">{t}</div>
            <div className="text-sm muted mt-1">{d}</div>
          </div>
        ))}
      </section>

      <section className="mb-6">
        <div className="eyebrow">Desenvolvimento</div>
        <h2 className="text-2xl font-semibold mt-1 mb-4">Seis pilares da presença profissional</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {PILLARS.map((p) => (
            <div key={p.slug} className="card p-5 flex gap-4 items-center">
              <div className="w-11 h-11 rounded-2xl bg-[#edf1ed] flex items-center justify-center green shrink-0"><PillarIcon slug={p.slug} size={21} /></div>
              <div><div className="font-semibold">{p.title}</div><div className="text-sm muted">{p.subtitle}</div></div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs muted max-w-2xl">O feedback é gerado por inteligência artificial a partir do texto que você escreve. Ele avalia clareza, estrutura e objetividade — não faz diagnósticos psicológicos nem avalia voz ou aparência.</p>
      <Footer />
    </main>
  );
}

export const dynamic = "force-dynamic";
