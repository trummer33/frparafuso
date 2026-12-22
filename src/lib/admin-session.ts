import { cookies } from "next/headers";
import { ADMIN_COOKIE, validateSessionToken } from "@/lib/admin-auth";

/** Verifica se a requisição atual pertence a um administrador autenticado. */
export async function isSignedInAdmin(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  return validateSessionToken(token);
}