"use server";

import { redirect } from "next/navigation";
import { profileFormValues, readProfileForm } from "@/lib/profile-form";
import { requireUser } from "@/lib/auth";
import type { FormState } from "@/components/form-message";

export async function completeOnboarding(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  const parsed = readProfileForm(form);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: profileFormValues(form) };
  const { error } = await supabase
    .from("profiles")
    .upsert({ id: user.id, ...parsed.data, onboarded_at: new Date().toISOString(), updated_at: new Date().toISOString() });
  if (error) {
    console.error("onboarding error", error);
    return { error: "Não foi possível salvar agora. Tente novamente.", values: profileFormValues(form) };
  }
  redirect("/inicio?bemvindo=1");
}
