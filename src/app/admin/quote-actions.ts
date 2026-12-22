"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminClient } from "@/lib/supabase";
import { isSignedInAdmin } from "@/lib/admin-session";

/** Server actions do painel — todas exigem sessão de administrador. */

const statusSchema = z.enum([
  "novo",
  "em_atendimento",
  "orcamento_enviado",
  "concluido",
  "cancelado",
]);

export async function updateQuoteStatus(
  _prev: unknown,
  formData: FormData
): Promise<{ error?: string }> {
  if (!(await isSignedInAdmin())) return { error: "Não autenticado." };

  const quoteId = String(formData.get("quoteId") ?? "");
  const status = statusSchema.safeParse(String(formData.get("status") ?? ""));
  if (!quoteId || !status.success) return { error: "Dados inválidos." };

  const supabase = getAdminClient();
  if (!supabase) return { error: "Banco não configurado." };

  const { error } = await supabase
    .from("quotes")
    .update({ status: status.data, updated_at: new Date().toISOString() })
    .eq("id", quoteId);

  if (error) return { error: error.message };
  revalidatePath("/admin");
  return {};
}