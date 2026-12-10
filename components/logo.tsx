import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="block">
      <div className="text-xs tracking-[.28em] font-bold green">P R E S E N C E</div>
      <div className="text-xs muted mt-1">Sua identidade. Sua voz. Sua presença.</div>
    </Link>
  );
}
