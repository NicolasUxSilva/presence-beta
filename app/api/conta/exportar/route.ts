import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/env";

export const dynamic = "force-dynamic";

// LGPD: portabilidade/acesso aos dados do titular.
export async function GET() {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Indisponível" }, { status: 503 });
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const [profile, sessions, goals] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    supabase.from("coach_sessions").select("*").eq("user_id", user.id).order("created_at"),
    supabase.from("user_goals").select("*").eq("user_id", user.id),
  ]);

  const body = JSON.stringify(
    { exported_at: new Date().toISOString(), account: { id: user.id, email: user.email, created_at: user.created_at }, profile: profile.data, goals: goals.data ?? [], coach_sessions: sessions.data ?? [] },
    null,
    2
  );
  return new NextResponse(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="presence-meus-dados-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
