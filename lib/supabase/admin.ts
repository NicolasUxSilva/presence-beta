import "server-only";
import { createClient } from "@supabase/supabase-js";
import { env } from "../env";

/** Cliente com service role. Use SOMENTE no servidor e só para o painel /admin. */
export function createAdminClient() {
  if (!env.supabaseUrl || !env.supabaseServiceRoleKey) return null;
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
