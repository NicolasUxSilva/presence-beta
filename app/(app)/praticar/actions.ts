"use server";

import { z } from "zod";
import { requireUser } from "@/lib/auth";

export async function rateFeedback(sessionId: string, helpful: boolean) {
  if (!z.string().uuid().safeParse(sessionId).success) return { ok: false };
  const { supabase, user } = await requireUser();
  const { error } = await supabase.from("coach_sessions").update({ helpful }).eq("id", sessionId).eq("user_id", user.id);
  return { ok: !error };
}
