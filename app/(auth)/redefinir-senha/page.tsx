"use client";
import { useActionState } from "react";
import { updatePassword } from "../actions";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export default function ResetPasswordPage() {
  const [state, action] = useActionState(updatePassword, undefined);
  return (
    <>
      <h1 className="text-2xl font-semibold">Nova senha</h1>
      <p className="muted text-sm mt-2 mb-6">Escolha uma nova senha para sua conta.</p>
      <form action={action} className="space-y-4">
        <label className="block"><span className="label">Nova senha</span><input className="input" name="password" type="password" autoComplete="new-password" minLength={8} required /></label>
        <label className="block"><span className="label">Repita a senha</span><input className="input" name="confirm" type="password" autoComplete="new-password" minLength={8} required /></label>
        <FormMessage state={state} />
        <SubmitButton pendingText="Salvando...">Salvar nova senha</SubmitButton>
      </form>
    </>
  );
}
