"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signIn } from "../actions";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function LoginForm({ next, linkError }: { next: string; linkError: boolean }) {
  const [state, action] = useActionState(signIn, linkError ? { error: "Esse link é inválido ou expirou. Entre com sua senha ou peça um novo link." } : undefined);
  return (
    <form key={JSON.stringify(state?.values)} action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <label className="block"><span className="label">E-mail</span><input className="input" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} required /></label>
      <label className="block"><span className="label">Senha</span><input className="input" name="password" type="password" autoComplete="current-password" required /></label>
      <FormMessage state={state} />
      <SubmitButton pendingText="Entrando...">Entrar</SubmitButton>
      <div className="flex justify-between text-sm">
        <Link href="/recuperar-senha" className="muted hover:underline">Esqueci minha senha</Link>
        <Link href="/cadastro" className="green font-semibold hover:underline">Criar conta</Link>
      </div>
    </form>
  );
}
