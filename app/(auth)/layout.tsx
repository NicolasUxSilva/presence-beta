import { Logo } from "@/components/logo";
import { Footer } from "@/components/footer";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="shell min-h-screen flex flex-col">
      <header className="mb-10"><Logo /></header>
      <div className="flex-1 flex items-start justify-center">
        <div className="card w-full max-w-md p-6 md:p-8">{children}</div>
      </div>
      <Footer />
    </main>
  );
}
