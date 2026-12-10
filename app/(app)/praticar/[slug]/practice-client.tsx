"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, ThumbsDown, ThumbsUp } from "lucide-react";
import type { Feedback } from "@/lib/feedback";
import { FeedbackView } from "@/components/feedback-view";
import { rateFeedback } from "../actions";

export type Attempt = { id: string; answer: string; feedback: Feedback; attempt: number; helpful: boolean | null; createdAt: string };

const MIN = 20;
const MAX = 4000;

export function PracticeClient({ exerciseSlug, journeyDay, placeholder, mode, attempts }: {
  exerciseSlug: string; journeyDay: number | null; placeholder: string; mode: "fala" | "reflexao"; attempts: Attempt[];
}) {
  const router = useRouter();
  // Resultado recém-recebido da API: aparece na hora, sem esperar a página recarregar os dados.
  const [fresh, setFresh] = useState<Attempt | null>(null);
  const freshPending = fresh !== null && attempts[0]?.id !== fresh.id;
  const latest = freshPending ? fresh : attempts[0];
  const older = freshPending ? attempts : attempts.slice(1);
  const [writing, setWriting] = useState(!latest);
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    if (justSubmitted && latest) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [justSubmitted, latest]);

  async function submit() {
    const text = answer.trim();
    if (text.length < MIN) { setError(`Escreva um pouco mais para receber um feedback útil (mínimo de ${MIN} caracteres).`); return; }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ exerciseSlug, answer: text, journeyDay }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) { router.push(`/entrar?next=${encodeURIComponent(location.pathname + location.search)}`); return; }
      if (!res.ok) throw new Error(data.error || "Não foi possível gerar o feedback agora. Tente novamente.");
      setFresh({
        id: data.id ?? `local-${Date.now()}`,
        answer: text,
        feedback: data.feedback,
        attempt: data.attempt ?? (latest?.attempt ?? 0) + 1,
        helpful: null,
        createdAt: new Date().toISOString(),
      });
      setWriting(false);
      setJustSubmitted(true);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  function retry() {
    setAnswer(latest?.answer ?? "");
    setWriting(true);
    setJustSubmitted(false);
    setTimeout(() => {
      const el = textRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  }

  return (
    <>
      {writing && (
        <div className="card p-6 mt-4">
          {latest && <div className="text-xs muted mb-3">Tentativa {latest.attempt + 1}. Ajuste sua resposta anterior usando o feedback — o coach vai comparar as duas.</div>}
          <label htmlFor="answer" className="label">{mode === "fala" ? "Sua resposta (escreva como você falaria)" : "Sua reflexão"}</label>
          <textarea id="answer" ref={textRef} value={answer} maxLength={MAX} onChange={(e) => setAnswer(e.target.value)} placeholder={placeholder} className="!min-h-[180px]" />
          <div className="flex items-center justify-between gap-3 mt-3 flex-wrap">
            <span className={`text-xs ${answer.trim().length < MIN ? "muted" : "text-[#2f6b47]"}`}>{answer.trim().length} caracteres · mínimo {MIN}</span>
            <div className="flex gap-2">
              {latest && <button className="btn-ghost text-sm" onClick={() => setWriting(false)} disabled={loading}>Cancelar</button>}
              <button className="btn" disabled={loading} onClick={submit}>{loading ? "Analisando sua resposta..." : "Receber feedback"} {!loading && <ArrowRight size={16} />}</button>
            </div>
          </div>
          {loading && <p className="text-xs muted mt-3">Isso costuma levar de 5 a 15 segundos.</p>}
          {error && <div role="alert" className="mt-4 rounded-xl bg-[#fbecea] text-[#8c2f23] p-3 text-sm">{error}</div>}
        </div>
      )}

      {latest && (
        <div ref={resultRef} className="mt-6 scroll-mt-6">
          {justSubmitted && journeyDay && (
            <div className="rounded-2xl bg-[#e3efe7] text-[#1f4d33] p-4 mb-4 text-sm flex items-center justify-between gap-3 flex-wrap">
              <span className="flex items-center gap-2"><CheckCircle2 size={17} /> Dia {journeyDay} concluído!</span>
              <Link href="/inicio" className="font-semibold underline">Voltar para o início</Link>
            </div>
          )}
          <div className="card p-6">
            <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
              <div className="eyebrow">Feedback · Tentativa {latest.attempt}</div>
              {!writing && <button className="btn-ghost text-sm" onClick={retry}><RotateCcw size={15} /> Tentar novamente</button>}
            </div>
            <details className="mb-5 text-sm">
              <summary className="cursor-pointer muted">Ver sua resposta</summary>
              <p className="mt-2 whitespace-pre-wrap rounded-xl border border-[#eeede8] p-3 leading-6">{latest.answer}</p>
            </details>
            <FeedbackView feedback={latest.feedback} />
            {!latest.id.startsWith("local-") && <Rating key={latest.id} sessionId={latest.id} initial={latest.helpful} />}
          </div>
        </div>
      )}

      {older.length > 0 && (
        <div className="mt-6">
          <div className="eyebrow mb-3">Tentativas anteriores</div>
          <div className="space-y-2">
            {older.map((a) => (
              <details key={a.id} className="card p-4">
                <summary className="cursor-pointer text-sm font-semibold">Tentativa {a.attempt} <span className="muted font-normal">· {new Date(a.createdAt).toLocaleDateString("pt-BR")}</span></summary>
                <p className="mt-3 text-sm whitespace-pre-wrap leading-6 rounded-xl bg-[#fafaf7] p-3">{a.answer}</p>
                <div className="mt-4"><FeedbackView feedback={a.feedback} /></div>
              </details>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs muted mt-6">O feedback é gerado por IA a partir do texto e pode conter imprecisões. Use-o como ponto de partida para sua reflexão.</p>
    </>
  );
}

function Rating({ sessionId, initial }: { sessionId: string; initial: boolean | null }) {
  const [value, setValue] = useState(initial);
  const [pending, start] = useTransition();
  const rate = (v: boolean) => { setValue(v); start(async () => { await rateFeedback(sessionId, v); }); };
  return (
    <div className="border-t border-[#eeede8] mt-6 pt-4 flex items-center gap-3 text-sm flex-wrap">
      <span className="muted">{value === null ? "Este feedback foi útil?" : "Obrigado pela avaliação!"}</span>
      {[true, false].map((v) => {
        const Icon = v ? ThumbsUp : ThumbsDown;
        return (
          <button key={String(v)} type="button" disabled={pending} onClick={() => rate(v)} aria-pressed={value === v} aria-label={v ? "Útil" : "Não foi útil"}
            className={`rounded-lg border px-3 py-1.5 inline-flex items-center gap-1.5 ${value === v ? "bg-[#263f39] text-white border-[#263f39]" : "border-[#dddcd5] hover:border-[#9eafa5]"}`}>
            <Icon size={14} /> {v ? "Sim" : "Não"}
          </button>
        );
      })}
    </div>
  );
}
