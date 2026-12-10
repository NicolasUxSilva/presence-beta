"use client";
import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "../actions";
import { FormMessage } from "@/components/form-message";
import { SubmitButton } from "@/components/submit-button";

export function SignUpForm() {
  const [state, action] = useActionState(signUp, undefined);
  if (state?.success) return <FormMessage state={state} />;
  return (
    <form key={JSON.stringify(state?.values)} action={action} className="space-y-4">
      <label className="block"><span className="label">Nome</span><input className="input" name="name" autoComplete="name" defaultValue={state?.values?.name} required maxLength={120} /></label>
      <label className="block"><span className="label">E-mail</span><input className="input" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} required /></label>
      <label className="block"><span className="label">Senha</span><input className="input" name="password" type="password" autoComplete="new-password" minLength={8} required /><span className="text-xs muted">Mínimo de 8 caracteres.</span></label>
      <label className="flex gap-3 items-start text-sm">
        <input type="checkbox" name="terms" className="mt-1 accent-[#263f39]" defaultChecked={state?.values?.terms === "on"} required />
        <span>Li e aceito os <Link href="/termos" target="_blank" className="green underline">Termos de uso</Link> e a <Link href="/privacidade" target="_blank" className="green underline">Política de privacidade</Link>, incluindo o envio das minhas respostas para análise por IA.</span>
      </label>
      <FormMessage state={state} />
      <SubmitButton pendingText="Criando conta...">Criar conta</SubmitButton>
      <p className="text-sm text-center muted">Já tem conta? <Link href="/entrar" className="green font-semibold hover:underline">Entrar</Link></p>
    </form>
  );
}
