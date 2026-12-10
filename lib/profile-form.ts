import { z } from "zod";

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Informe seu nome.").max(120),
  role_title: z.string().trim().min(2, "Informe seu cargo ou ocupação.").max(120),
  professional_area: z.string().trim().min(2, "Informe sua área.").max(120),
  primary_goal: z.string().trim().min(3, "Escolha ou escreva seu objetivo.").max(300),
  current_situation: z.string().trim().max(600, "Use no máximo 600 caracteres.").optional().default(""),
});

export const PROFILE_FIELDS = ["full_name", "role_title", "professional_area", "primary_goal", "current_situation"] as const;

/** Valores do formulário de perfil, já com o objetivo "outro" resolvido. */
export function profileFormValues(form: FormData): Record<string, string> {
  const goal = form.get("primary_goal") === "outro" ? form.get("primary_goal_other") : form.get("primary_goal");
  return {
    full_name: String(form.get("full_name") ?? ""),
    role_title: String(form.get("role_title") ?? ""),
    professional_area: String(form.get("professional_area") ?? ""),
    primary_goal: String(goal ?? ""),
    current_situation: String(form.get("current_situation") ?? ""),
  };
}

export function readProfileForm(form: FormData) {
  const goal = form.get("primary_goal") === "outro" ? form.get("primary_goal_other") : form.get("primary_goal");
  return profileSchema.safeParse({
    full_name: form.get("full_name"),
    role_title: form.get("role_title"),
    professional_area: form.get("professional_area"),
    primary_goal: goal ?? "",
    current_situation: form.get("current_situation") ?? "",
  });
}
