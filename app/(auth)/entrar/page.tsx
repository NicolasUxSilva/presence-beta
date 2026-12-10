import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Entrar · PRESENCE" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  const { next, erro } = await searchParams;
  return (
    <>
      <h1 className="text-2xl font-semibold">Bem-vindo de volta</h1>
      <p className="muted text-sm mt-2 mb-6">Entre para continuar sua jornada.</p>
      <LoginForm next={next ?? "/inicio"} linkError={erro === "link"} />
    </>
  );
}
