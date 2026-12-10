import "server-only";
import { requireOnboarded } from "./auth";
import type { SessionLite } from "./progress";

export async function loadProgressSessions() {
  const ctx = await requireOnboarded();
  const { data } = await ctx.supabase
    .from("coach_sessions")
    .select("exercise_slug, journey_day, created_at")
    .eq("user_id", ctx.user.id)
    .order("created_at", { ascending: false })
    .limit(1000);
  return { ...ctx, sessions: (data ?? []) as SessionLite[] };
}
