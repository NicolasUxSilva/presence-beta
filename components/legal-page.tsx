import Link from "next/link";
import { Logo } from "./logo";
import { Footer } from "./footer";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <main className="shell max-w-3xl">
      <header className="mb-8 flex justify-between items-center"><Logo /><Link href="/" className="text-sm muted">Voltar</Link></header>
      <h1 className="text-3xl font-semibold">{title}</h1>
      <p className="text-sm muted mt-2 mb-8">Última atualização: {updated} · Versão beta</p>
      <div className="prose-presence">{children}</div>
      <Footer />
    </main>
  );
}
