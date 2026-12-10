import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getProfile, requireUser } from "@/lib/auth";
import { Logo } from "@/components/logo";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = { title: "Boas-vindas · PRESENCE" };

export default async function OnboardingPage() {
  const { user } = await requireUser();
  const profile = await getProfile(user.id);
  if (profile?.onboarded_at) redirect("/inicio");
  return (
    <main className="shell max-w-2xl">
      <header className="mb-8"><Logo href="/onboarding" /></header>
      <div className="eyebrow">Passo 1 de 1</div>
      <h1 className="text-3xl font-semibold mt-2">Vamos personalizar sua jornada</h1>
      <p className="muted mt-2 mb-6">Com isso, o coach adapta os exemplos e o feedback ao seu contexto profissional.</p>
      <div className="card p-6"><OnboardingForm values={profile ?? {}} /></div>
    </main>
  );
}

export const dynamic = "force-dynamic";
