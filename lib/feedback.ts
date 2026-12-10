import { z } from "zod";

export const LEVELS = ["inicial", "em desenvolvimento", "consistente", "forte"] as const;
export type Level = (typeof LEVELS)[number];

// Sem min/max: o modo "strict" de saída estruturada da OpenAI não aceita essas restrições.
export const feedbackSchema = z.object({
  summary: z.string().describe("Uma frase resumindo a resposta e o principal ajuste."),
  strength: z.string().describe("O ponto forte mais relevante, citando um trecho da resposta."),
  improvement: z.string().describe("A principal oportunidade de melhoria."),
  practical_tip: z.string().describe("Uma sugestão prática e acionável para a próxima tentativa."),
  criteria: z
    .array(
      z.object({
        criterion: z.string().describe("Nome curto do critério, ex.: Clareza"),
        level: z.enum(LEVELS),
        comment: z.string().describe("Uma frase explicando o nível."),
      })
    )
    .describe("De 3 a 4 critérios."),
  comparison: z
    .string()
    .describe("Se houver tentativa anterior: o que melhorou e o que ainda falta, em 1-2 frases. Caso contrário, string vazia."),
  revised_version: z.string().describe("Uma versão revisada da resposta, mantendo a voz e as ideias da pessoa."),
});

export type Feedback = z.infer<typeof feedbackSchema>;

/** Sessões antigas (beta 0.1) guardavam texto livre; normaliza para exibição. */
export function parseStoredFeedback(raw: unknown): Feedback | null {
  const parsed = feedbackSchema.safeParse(raw);
  return parsed.success ? parsed.data : null;
}

export const LEVEL_STYLE: Record<Level, { label: string; bar: number; className: string }> = {
  inicial: { label: "Inicial", bar: 1, className: "bg-[#f3e6dc] text-[#8a4b23]" },
  "em desenvolvimento": { label: "Em desenvolvimento", bar: 2, className: "bg-[#f4efd9] text-[#7a6212]" },
  consistente: { label: "Consistente", bar: 3, className: "bg-[#e3efe7] text-[#2f6b47]" },
  forte: { label: "Forte", bar: 4, className: "bg-[#d6e8dc] text-[#1f4d33]" },
};
