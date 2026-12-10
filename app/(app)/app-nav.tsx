"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BookOpen, History, Home, UserRound } from "lucide-react";

const ITEMS = [
  { href: "/inicio", label: "Início", icon: Home },
  { href: "/pilares", label: "Pilares", icon: BookOpen },
  { href: "/historico", label: "Histórico", icon: History },
  { href: "/conta", label: "Conta", icon: UserRound },
];

export function AppNav({ admin }: { admin: boolean }) {
  const path = usePathname();
  const items = admin ? [...ITEMS, { href: "/admin", label: "Métricas", icon: BarChart3 }] : ITEMS;
  return (
    <nav className="flex gap-1 bg-white border border-[#e8e6df] rounded-2xl p-1 overflow-x-auto max-w-full">
      {items.map(({ href, label, icon: Icon }) => {
        const active = path === href || path.startsWith(href + "/") || (href === "/pilares" && path.startsWith("/praticar"));
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm whitespace-nowrap ${active ? "bg-[#263f39] text-white" : "text-[#3b3f3a] hover:bg-[#f1f3ef]"}`}>
            <Icon size={16} /> <span className="hidden sm:inline">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
