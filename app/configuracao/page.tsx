import Link from "next/link";
import { missingEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function SetupPage() {
  const missing = missingEnv();
  return (
    <main className="shell max-w-2xl">
      <h1 className="text-2xl font-semibold">Configuração do ambiente</h1>
      {missing.length === 0 ? (
        <p className="mt-4">Tudo configurado. <Link className="green underline" href="/">Voltar ao início</Link></p>
      ) : (
        <>
          <p className="muted mt-3">Faltam estas variáveis de ambiente. No Vercel: Project → Settings → Environment Variables. Depois, faça um novo deploy.</p>
          <ul className="card p-5 mt-5 space-y-2 font-mono text-sm">{missing.map((m) => <li key={m}>{m}</li>)}</ul>
          <p className="text-sm muted mt-4">Veja o README do projeto para o passo a passo.</p>
        </>
      )}
    </main>
  );
}
