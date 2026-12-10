"use client";
import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="shell text-center py-24">
      <h1 className="text-2xl font-semibold">Algo deu errado</h1>
      <p className="muted mt-2">Tente novamente. Se o problema continuar, fale com a gente.</p>
      <button className="btn mt-6" onClick={reset}>Tentar novamente</button>
    </main>
  );
}
