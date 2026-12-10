import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { env, isCoachConfigured, isSupabaseConfigured } from "@/lib/env";
import { getExercise, JOURNEY } from "@/lib/content";
import { generateFeedback } from "@/lib/coach";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60; // segundos (limite do plano Hobby do Vercel)

const bodySchema = z.object({
  exerciseSlug: z.string().min(1).max(80),
  answer: z.string().trim().min(20).max(4000),
  journeyDay: z.number().int().min(1).max(30).nullable().optional(),
});

const err = (status: number, error: string) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) return err(503, "O serviço ainda não está configurado.");

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return err(400, "Requisição inválida.");
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) return err(400, "Escreva entre 20 e 4.000 caracteres e tente novamente.");
  const { exerciseSlug, answer, journeyDay } = parsed.data;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return err(401, "Sua sessão expirou. Entre novamente.");

  // O texto do exercício vem do servidor, nunca do navegador.
  const exercise = getExercise(exerciseSlug);
  if (!exercise) return err(404, "Exercício não encontrado.");
  const day = journeyDay && JOURNEY[journeyDay - 1]?.exercise === exerciseSlug ? journeyDay : null;

  if (!isCoachConfigured()) return err(503, "O coach de IA está temporariamente indisponível. Tente mais tarde.");

  // Cota diária (janela móvel de 24h).
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count, error: usageError } = await supabase
    .from("ai_usage")
    .select("id", { count: "exact", head: true })
    .eq("user_id", user.id)
    .gte("created_at", since);
  if (usageError) {
    console.error("coach usage check failed", usageError);
    return err(500, "Não foi possível gerar o feedback agora. Tente novamente.");
  }
  if ((count ?? 0) >= env.coachDailyLimit) {
    return err(429, `Você atingiu o limite de ${env.coachDailyLimit} feedbacks em 24 horas. Volte amanhã para continuar praticando!`);
  }
  await supabase.from("ai_usage").insert({ user_id: user.id, kind: "coach_feedback" });

  const [{ data: profile }, { data: previous, count: previousCount }] = await Promise.all([
    supabase.from("profiles").select("role_title, professional_area, primary_goal, current_situation").eq("id", user.id).maybeSingle(),
    supabase
      .from("coach_sessions")
      .select("user_response", { count: "exact" })
      .eq("user_id", user.id)
      .eq("exercise_slug", exerciseSlug)
      .order("created_at", { ascending: false })
      .limit(1),
  ]);

  let feedback;
  try {
    feedback = await generateFeedback({ exercise, answer, profile, previousAnswer: previous?.[0]?.user_response ?? null });
  } catch (e) {
    console.error("PRESENCE coach error:", e);
    return err(502, "Não foi possível gerar o feedback agora. Tente novamente em instantes.");
  }

  const { data: saved, error: saveError } = await supabase
    .from("coach_sessions")
    .insert({
      user_id: user.id,
      exercise_slug: exerciseSlug,
      exercise_prompt: exercise.scenario,
      user_response: answer,
      feedback,
      attempt: (previousCount ?? 0) + 1,
      journey_day: day,
    })
    .select("id, attempt")
    .single();
  if (saveError) console.error("coach session save failed", saveError);

  return NextResponse.json({ id: saved?.id ?? null, attempt: saved?.attempt ?? null, feedback, saved: !saveError });
}

export function GET() {
  return err(405, "Método não permitido.");
}
