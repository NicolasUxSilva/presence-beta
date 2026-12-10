// Leitura centralizada das variáveis de ambiente. Nada aqui lança erro:
// se algo faltar, o app mostra /configuracao em vez de quebrar no Vercel.
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  openaiKey: process.env.OPENAI_API_KEY ?? "",
  openaiModel: process.env.OPENAI_MODEL || "gpt-4.1-mini",
  coachMock: process.env.COACH_MOCK === "true",
  coachDailyLimit: Math.max(1, Number(process.env.COACH_DAILY_LIMIT) || 15),
  adminEmails: (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, ""),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contato@seudominio.com.br",
};

export function isSupabaseConfigured() {
  return Boolean(env.supabaseUrl && env.supabaseAnonKey);
}

export function isCoachConfigured() {
  return Boolean(env.openaiKey) || env.coachMock;
}

export function missingEnv(): string[] {
  const missing: string[] = [];
  if (!env.supabaseUrl) missing.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!env.supabaseAnonKey) missing.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!env.openaiKey && !env.coachMock) missing.push("OPENAI_API_KEY");
  return missing;
}
