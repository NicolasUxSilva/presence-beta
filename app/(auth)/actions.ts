"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";
import { getOrigin, safeNext, TERMS_VERSION } from "@/lib/site";
import { keep, type FormState } from "@/components/form-message";

const email = z.string().trim().toLowerCase().email("Informe um e-mail válido.");
const password = z.string().min(8, "A senha precisa ter pelo menos 8 caracteres.").max(72, "Senha muito longa.");

type AuthErr = { message: string; code?: string; status?: number };

function translate(error: AuthErr, context = "auth"): string {
  console.error(`[${context}] supabase auth error`, error.status, error.code, error.message);
  const m = error.message.toLowerCase();
  const code = error.code ?? "";
  if (code === "email_address_invalid" || m.includes("is invalid")) return "Esse e-mail não parece válido. Confira e tente novamente.";
  if (code === "email_address_not_authorized" || m.includes("error sending") || code === "unexpected_failure")
    return "Não conseguimos enviar o e-mail de confirmação agora. Tente novamente mais tarde ou fale com o suporte.";
  if (code === "over_email_send_rate_limit") return "Muitos e-mails enviados em pouco tempo. Aguarde alguns minutos e tente de novo.";
  if (m.includes("invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada (e o spam).";
  if (m.includes("already registered") || m.includes("already been registered")) return "Este e-mail já tem cadastro. Tente entrar ou recuperar a senha.";
  if (m.includes("rate limit") || m.includes("too many")) return "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo.";
  if (m.includes("weak") || m.includes("password should")) return "Escolha uma senha mais forte (mínimo de 8 caracteres, misture letras e números).";
  if (m.includes("same password") || m.includes("different from the old")) return "A nova senha precisa ser diferente da anterior.";
  return "Não foi possível concluir agora. Tente novamente em instantes.";
}

function notConfigured(): FormState {
  return { error: "O login ainda não está configurado neste ambiente (variáveis do Supabase ausentes)." };
}

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return notConfigured();
  const values = keep(form, "email");
  const parsed = z.object({ email, password: z.string().min(1, "Informe sua senha.") }).safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: translate(error), values };
  redirect(safeNext(form.get("next")));
}

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return notConfigured();
  const values = keep(form, "name", "email", "terms");
  const parsed = z
    .object({
      name: z.string().trim().min(2, "Informe seu nome.").max(120),
      email,
      password,
      terms: z.literal("on", { errorMap: () => ({ message: "Para continuar, aceite os Termos de uso e a Política de privacidade." }) }),
    })
    .safeParse({ name: form.get("name"), email: form.get("email"), password: form.get("password"), terms: form.get("terms") });
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };

  const supabase = await createClient();
  const origin = await getOrigin();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?next=/onboarding`,
      data: { full_name: parsed.data.name, terms_version: TERMS_VERSION },
    },
  });
  if (error) return { error: translate(error), values };
  // Supabase devolve usuário sem identidades quando o e-mail já existe (proteção contra enumeração).
  if (data.user && data.user.identities?.length === 0) {
    return { error: "Este e-mail já tem cadastro. Tente entrar ou recuperar a senha.", values };
  }
  if (data.session) redirect("/onboarding"); // confirmação de e-mail desativada no Supabase
  return { success: `Quase lá! Enviamos um link de confirmação para ${parsed.data.email}. Abra-o neste mesmo navegador para ativar sua conta.` };
}

export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return notConfigured();
  const parsed = email.safeParse(form.get("email"));
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: keep(form, "email") };
  const supabase = await createClient();
  const origin = await getOrigin();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
    redirectTo: `${origin}/auth/callback?next=/redefinir-senha`,
  });
  if (error && error.message.toLowerCase().includes("rate")) return { error: translate(error), values: keep(form, "email") };
  // Mesma mensagem exista ou não a conta.
  return { success: "Se houver uma conta com esse e-mail, você receberá um link para criar uma nova senha." };
}

export async function updatePassword(_: FormState, form: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return notConfigured();
  const parsed = z
    .object({ password, confirm: z.string() })
    .refine((v) => v.password === v.confirm, { message: "As senhas não coincidem." })
    .safeParse({ password: form.get("password"), confirm: form.get("confirm") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "O link expirou. Peça um novo em “Esqueci minha senha”." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: translate(error) };
  redirect("/inicio");
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
