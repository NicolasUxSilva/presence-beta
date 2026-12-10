import type { Metadata } from "next";
import { SignUpForm } from "./signup-form";

export const metadata: Metadata = { title: "Criar conta · PRESENCE" };

export default function SignUpPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Crie sua conta</h1>
      <p className="muted text-sm mt-2 mb-6">Gratuito durante o beta. Leva menos de um minuto.</p>
      <SignUpForm />
    </>
  );
}
