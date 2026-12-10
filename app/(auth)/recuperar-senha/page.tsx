"use client";
import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "../actions";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export default function ForgotPasswordPage() {
  const [state, action] = useActionState(requestPasswordReset, undefined);
  return (
    <>
      <h1 className="text-2xl font-semibold">Recuperar senha</h1>
      <p className="muted text-sm mt-2 mb-6">Enviaremos um link para você criar uma nova senha.</p>
      <form key={JSON.stringify(state?.values)} action={action} className="space-y-4">
        <label className="block"><span className="label">E-mail</span><input className="input" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} required /></label>
        <FormMessage state={state} />
        <SubmitButton pendingText="Enviando...">Enviar link</SubmitButton>
        <p className="text-sm text-center"><Link href="/entrar" className="muted hover:underline">Voltar para o login</Link></p>
      </form>
    </>
  );
}
