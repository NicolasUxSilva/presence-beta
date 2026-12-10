import type { Metadata } from "next";
import { Download, LogOut } from "lucide-react";
import { requireOnboarded } from "@/lib/auth";
import { env } from "@/lib/env";
import { signOut } from "@/app/(auth)/actions";
import { ProfileForm, DeleteAccountForm } from "./forms";

export const metadata: Metadata = { title: "Conta · PRESENCE" };

export default async function AccountPage() {
  const { supabase, user, profile } = await requireOnboarded();
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count } = await supabase.from("ai_usage").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", since);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <div className="eyebrow">Conta</div>
        <h1 className="text-3xl font-semibold mt-1">Seu perfil</h1>
        <p className="muted text-sm mt-2">{user.email} · {count ?? 0} de {env.coachDailyLimit} feedbacks usados nas últimas 24 horas</p>
      </div>

      <section className="card p-6"><ProfileForm values={profile} /></section>

      <section className="card p-6">
        <h2 className="font-semibold">Seus dados</h2>
        <p className="text-sm muted mt-1">Baixe uma cópia de tudo o que guardamos sobre você (perfil e práticas), em formato JSON.</p>
        <a href="/api/conta/exportar" className="btn-ghost mt-4 text-sm"><Download size={16} /> Baixar meus dados</a>
      </section>

      <section className="card p-6 flex items-center justify-between gap-4 flex-wrap">
        <div><h2 className="font-semibold">Sair</h2><p className="text-sm muted mt-1">Encerrar a sessão neste dispositivo.</p></div>
        <form action={signOut}><button className="btn-ghost text-sm"><LogOut size={16} /> Sair da conta</button></form>
      </section>

      <section className="card p-6 border-[#f0d2cd]">
        <h2 className="font-semibold text-[#8c2f23]">Excluir conta</h2>
        <p className="text-sm muted mt-1">Apaga permanentemente sua conta, perfil e todas as práticas. Não é possível desfazer.</p>
        <DeleteAccountForm />
      </section>
    </div>
  );
}
