import "server-only";
import { getAdminClient } from "@/lib/supabase";
import { createHash, timingSafeEqual } from "crypto";

/**
 * Autenticação do painel administrativo.
 *
 * Sessão via cookie httpOnly assinado com HMAC-SHA256 usando ADMIN_PASSWORD.
 * Sem Supabase Auth para o admin: senha simples definida no .env.local,
 * validada server-side em cada requisição protegida.
 */

const COOKIE_NAME = "fr_admin_session";
const SESSION_DAYS = 7;

function getSecret(): string | null {
  return process.env.ADMIN_PASSWORD || null;
}

function sign(payload: string): string {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_PASSWORD não configurado");
  return createHash("sha256").update(`${payload}.${secret}`).digest("hex");
}

export function verifyPassword(password: string): boolean {
  const expected = getSecret();
  if (!expected) return false;
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = `${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function validateSessionToken(token: string | undefined): boolean {
  if (!token || !getSecret()) return false;
  const idx = token.lastIndexOf(".");
  if (idx <= 0) return false;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const expected = sign(payload);
  if (sig.length !== expected.length) return false;
  if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return false;
  const expires = Number(payload);
  return Number.isFinite(expires) && Date.now() < expires;
}

export const ADMIN_COOKIE = COOKIE_NAME;
export const ADMIN_COOKIE_MAX_AGE = SESSION_DAYS * 24 * 60 * 60;

/** Garante que há cliente privilegiado disponível (para uso em actions/routes). */
export function requireAdminClient() {
  const client = getAdminClient();
  if (!client) {
    throw new Error(
      "Supabase não configurado. Defina NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY e SUPABASE_SECRET_KEY no .env.local"
    );
  }
  return client;
}