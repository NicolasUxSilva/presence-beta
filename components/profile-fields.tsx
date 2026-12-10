"use client";
import { useState } from "react";

export const GOALS = [
  "Comunicar ideias com mais clareza",
  "Participar melhor de reuniões",
  "Apresentar com mais confiança",
  "Me posicionar e ser mais assertivo",
  "Liderar e influenciar pessoas",
  "Me preparar para entrevistas e promoções",
];

type Values = { full_name?: string | null; role_title?: string | null; professional_area?: string | null; primary_goal?: string | null; current_situation?: string | null };

export function ProfileFields({ values }: { values: Values }) {
  const initialGoal = values.primary_goal ?? "";
  const isCustom = Boolean(initialGoal) && !GOALS.includes(initialGoal);
  const [goal, setGoal] = useState(isCustom ? "outro" : initialGoal);
  const [situation, setSituation] = useState(values.current_situation ?? "");
  return (
    <div className="space-y-4">
      <label className="block"><span className="label">Como podemos te chamar?</span><input className="input" name="full_name" defaultValue={values.full_name ?? ""} required maxLength={120} /></label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block"><span className="label">Cargo ou ocupação</span><input className="input" name="role_title" defaultValue={values.role_title ?? ""} placeholder="Ex.: Analista financeira" required maxLength={120} /></label>
        <label className="block"><span className="label">Área de atuação</span><input className="input" name="professional_area" defaultValue={values.professional_area ?? ""} placeholder="Ex.: Saúde, Vendas, Tecnologia" required maxLength={120} /></label>
      </div>
      <fieldset>
        <legend className="label">Seu principal objetivo agora</legend>
        <div className="grid sm:grid-cols-2 gap-2">
          {[...GOALS, "outro"].map((g) => (
            <label key={g} className={`card px-4 py-3 text-sm cursor-pointer flex gap-2 items-center ${goal === g ? "border-[#263f39] bg-[#f1f3ef]" : ""}`}>
              <input type="radio" name="primary_goal" value={g} checked={goal === g} onChange={() => setGoal(g)} className="accent-[#263f39]" required />
              {g === "outro" ? "Outro objetivo" : g}
            </label>
          ))}
        </div>
        {goal === "outro" && <input className="input mt-2" name="primary_goal_other" defaultValue={isCustom ? initialGoal : ""} placeholder="Descreva seu objetivo" maxLength={300} required />}
      </fieldset>
      <label className="block">
        <span className="label">Tem alguma situação real chegando? <span className="muted font-normal">(opcional)</span></span>
        <textarea name="current_situation" value={situation} onChange={(e) => setSituation(e.target.value)} maxLength={600} className="!min-h-[90px]" placeholder="Ex.: Vou apresentar os resultados do trimestre para a diretoria na próxima semana." />
        <span className="text-xs muted">O coach usa isso para dar dicas mais próximas da sua realidade. Evite dados sensíveis ou nomes de terceiros. {situation.length}/600</span>
      </label>
    </div>
  );
}
