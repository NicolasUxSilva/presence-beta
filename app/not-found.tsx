import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell text-center py-24">
      <div className="eyebrow">404</div>
      <h1 className="text-2xl font-semibold mt-2">Página não encontrada</h1>
      <Link href="/" className="btn mt-6">Voltar ao início</Link>
    </main>
  );
}
