import { requireOnboarded, isAdmin } from "@/lib/auth";
import { Logo } from "@/components/logo";
import { Footer } from "@/components/footer";
import { AppNav } from "./app-nav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireOnboarded();
  return (
    <main className="shell">
      <header className="flex items-center justify-between gap-4 mb-8 flex-wrap">
        <Logo href="/inicio" />
        <AppNav admin={isAdmin(user.email)} />
      </header>
      {children}
      <Footer />
    </main>
  );
}

export const dynamic = "force-dynamic";
