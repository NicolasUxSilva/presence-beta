import Link from "next/link";

export function Footer() {
  return (
    <footer className="text-center text-xs muted pt-10 space-x-3">
      <span>PRESENCE · Beta</span>
      <Link href="/privacidade" className="underline-offset-2 hover:underline">Privacidade</Link>
      <Link href="/termos" className="underline-offset-2 hover:underline">Termos de uso</Link>
    </footer>
  );
}
