"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { profileFormValues, readProfileForm } from "@/lib/profile-form";
import type { FormState } from "@/components/form-message";

export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  const { supabase, user } = await requireUser();
  const parsed = readProfileForm(form);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values: profileFormValues(form) };
  const { error } = await supabase.from("profiles").update({ ...parsed.data, updated_at: new Date().toISOString() }).eq("id", user.id);
  if (error) return { error: "Não foi possível salvar agora. Tente novamente.", values: profileFormValues(form) };
  revalidatePath("/", "layout");
  return { success: "Perfil atualizado.", values: profileFormValues(form), at: Date.now() };
}

export async function deleteAccount(_: FormState, form: FormData): Promise<FormState> {
  if (String(form.get("confirm") ?? "").trim().toUpperCase() !== "EXCLUIR") {
    return { error: "Digite EXCLUIR para confirmar." };
  }
  const { supabase } = await requireUser();
  const { error } = await supabase.rpc("delete_my_account");
  if (error) {
    console.error("delete account failed", error);
    return { error: "Não foi possível excluir agora. Tente novamente ou fale com o suporte." };
  }
  await supabase.auth.signOut();
  redirect("/?conta=excluida");
}
