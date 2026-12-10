import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isAdmin, requireOnboarded } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata: Metadata = { title: "Métricas do beta · PRESENCE" };
export const dynamic = "force-dynamic";

type Metrics = {
  users_total: number; users_onboarded: number; users_activated: number; active_7d: number;
  sessions_total: number; sessions_7d: number; retry_pairs: number; exercise_pairs: number;
  helpful_yes: number; helpful_no: number; cohort_7d: number; retained_week2: number;
  daily: { day: string; sessions: number; users: number; signups: number }[];
};

const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : "—");

export default async function AdminPage() {
  const { user } = await requireOnboarded();
  if (!isAdmin(user.email)) notFound();

  const admin = createAdminClient();
  if (!admin) return <p className="card p-6">Defina SUPABASE_SERVICE_ROLE_KEY nas variáveis de ambiente para ver as métricas.</p>;
  const { data, error } = await admin.rpc("admin_beta_metrics");
  if (error || !data) return <p className="card p-6">Não foi possível carregar as métricas. Confirme se a migração 002 foi aplicada.</p>;
  const m = data as Metrics;
  const max = Math.max(1, ...m.daily.map((d) => d.sessions));

  const tiles = [
    { label: "Cadastros", value: m.users_total, hint: `${m.users_onboarded} concluíram o onboarding` },
    { label: "Ativação", value: pct(m.users_activated, m.users_total), hint: `${m.users_activated} fizeram onboarding + 1º exercício` },
    { label: "Ativos (7 dias)", value: m.active_7d, hint: `${m.sessions_7d} práticas na semana` },
    { label: "Práticas por ativo", value: m.active_7d ? (m.sessions_7d / m.active_7d).toFixed(1) : "—", hint: "últimos 7 dias" },
    { label: "Repetição após feedback", value: pct(m.retry_pairs, m.exercise_pairs), hint: "exercícios refeitos ao menos 1 vez" },
    { label: "Feedback útil", value: pct(m.helpful_yes, m.helpful_yes + m.helpful_no), hint: `${m.helpful_yes} sim · ${m.helpful_no} não` },
    { label: "Retenção semana 2", value: pct(m.retained_week2, m.cohort_7d), hint: `de ${m.cohort_7d} cadastrados há 7+ dias` },
    { label: "Práticas no total", value: m.sessions_total, hint: "desde o início" },
  ];

  return (
    <>
      <div className="eyebrow">Somente administradores</div>
      <h1 className="text-3xl font-semibold mt-1 mb-6">Métricas do beta</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {tiles.map((t) => (
          <div key={t.label} className="card p-4">
            <div className="text-xs muted">{t.label}</div>
            <div className="text-2xl font-semibold mt-1 green">{t.value}</div>
            <div className="text-xs muted mt-1">{t.hint}</div>
          </div>
        ))}
      </div>
      <div className="card p-6">
        <h2 className="font-semibold mb-4">Práticas por dia (últimos 14 dias)</h2>
        <div className="flex items-end gap-1.5 h-40">
          {m.daily.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1 h-full justify-end" title={`${d.day}: ${d.sessions} práticas, ${d.users} pessoas, ${d.signups} cadastros`}>
              <span className="text-[10px] muted">{d.sessions || ""}</span>
              <div className="w-full bg-[#263f39] rounded-t" style={{ height: `${(d.sessions / max) * 100}%`, minHeight: d.sessions ? 4 : 1, opacity: d.sessions ? 1 : 0.15 }} />
              <span className="text-[10px] muted">{d.day.slice(8)}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
