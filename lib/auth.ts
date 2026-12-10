import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { env, isSupabaseConfigured } from "./env";

export type Profile = {
  id: string;
  full_name: string | null;
  professional_area: string | null;
  role_title: string | null;
  primary_goal: string | null;
  current_situation: string | null;
  onboarded_at: string | null;
  terms_accepted_at: string | null;
  created_at: string;
};

export const getSession = cache(async () => {
  if (!isSupabaseConfigured()) return { supabase: null, user: null };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return { supabase, user };
});

export const getProfile = cache(async (userId: string) => {
  const { supabase } = await getSession();
  if (!supabase) return null;
  const { data } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
  return (data as Profile | null) ?? null;
});

/** Usuário logado (ou redireciona). */
export async function requireUser() {
  if (!isSupabaseConfigured()) redirect("/configuracao");
  const { supabase, user } = await getSession();
  if (!user || !supabase) redirect("/entrar");
  return { supabase, user };
}

/** Usuário logado com onboarding concluído (ou redireciona). */
export async function requireOnboarded() {
  const { supabase, user } = await requireUser();
  const profile = await getProfile(user.id);
  if (!profile?.onboarded_at) redirect("/onboarding");
  return { supabase, user, profile };
}

export function isAdmin(email: string | undefined | null) {
  return Boolean(email && env.adminEmails.includes(email.toLowerCase()));
}

export function firstName(profile: Pick<Profile, "full_name"> | null) {
  return profile?.full_name?.trim().split(/\s+/)[0] ?? "";
}
