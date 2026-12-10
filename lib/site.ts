import { headers } from "next/headers";
import { env } from "./env";

export const TERMS_VERSION = "2026-12";
export const APP_NAME = "PRESENCE";
export const TIMEZONE = "America/Sao_Paulo";

/** Origem pública do site (funciona em localhost, *.vercel.app e domínio próprio). */
export async function getOrigin() {
  if (env.siteUrl) return env.siteUrl;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/** Aceita apenas caminhos internos ("/inicio"), evitando redirecionamento aberto. */
export function safeNext(next: unknown, fallback = "/inicio") {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
