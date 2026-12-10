"use client";
import { useState } from "react";
import { Check, Copy, Lightbulb, Sparkles, ThumbsUp, TrendingUp, Wrench } from "lucide-react";
import { LEVEL_STYLE, type Feedback } from "@/lib/feedback";

export function LevelChip({ level }: { level: keyof typeof LEVEL_STYLE }) {
  const s = LEVEL_STYLE[level];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.className}`}>
      <span className="flex gap-0.5">{[1, 2, 3, 4].map((i) => <span key={i} className={`w-1.5 h-1.5 rounded-full ${i <= s.bar ? "bg-current" : "bg-current opacity-20"}`} />)}</span>
      {s.label}
    </span>
  );
}

export function FeedbackView({ feedback }: { feedback: Feedback }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="space-y-4">
      <p className="font-semibold leading-relaxed">{feedback.summary}</p>

      {feedback.comparison && (
        <div className="rounded-xl bg-[#e3efe7] p-4 text-sm flex gap-3"><TrendingUp size={18} className="text-[#2f6b47] shrink-0 mt-0.5" /><div><div className="font-semibold text-[#1f4d33] mb-1">Comparado com a tentativa anterior</div>{feedback.comparison}</div></div>
      )}

      <div className="grid sm:grid-cols-2 gap-2">
        {feedback.criteria.map((c) => (
          <div key={c.criterion} className="rounded-xl border border-[#eeede8] p-3">
            <div className="flex items-center justify-between gap-2 flex-wrap"><span className="text-sm font-semibold">{c.criterion}</span><LevelChip level={c.level} /></div>
            <p className="text-xs muted mt-2 leading-5">{c.comment}</p>
          </div>
        ))}
      </div>

      {[
        { icon: ThumbsUp, title: "Ponto forte", text: feedback.strength },
        { icon: Wrench, title: "O que ajustar", text: feedback.improvement },
        { icon: Lightbulb, title: "Dica para a próxima tentativa", text: feedback.practical_tip },
      ].map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex gap-3 text-sm leading-6"><Icon size={18} className="green shrink-0 mt-0.5" /><div><div className="font-semibold">{title}</div><div className="text-[#3b3f3a]">{text}</div></div></div>
      ))}

      <div className="rounded-xl bg-[#f1f3ef] p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="font-semibold green text-sm flex items-center gap-2"><Sparkles size={16} /> Versão revisada</div>
          <button type="button" className="text-xs muted inline-flex items-center gap-1 hover:text-[#263f39]"
            onClick={() => { navigator.clipboard?.writeText(feedback.revised_version); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
            {copied ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar</>}
          </button>
        </div>
        <p className="text-sm leading-6 whitespace-pre-wrap">{feedback.revised_version}</p>
      </div>
    </div>
  );
}
