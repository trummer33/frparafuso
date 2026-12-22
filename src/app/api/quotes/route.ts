import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase";

/**
 * API pública de registro de solicitações de orçamento.
 * Valida os dados com Zod e grava no Supabase (melhor esforço:
 * se o banco não estiver configurado, ainda responde ok para o
 * fluxo do WhatsApp não quebrar).
 */

const quoteItemSchema = z.object({
  product_id: z.string().uuid().nullable().optional(),
  product_name: z.string().min(1).max(200),
  quantity: z.string().min(1).max(50),
  measure: z.string().max(200).optional().nullable(),
  brand: z.string().max(120).optional().nullable(),
  notes: z.string().max(1000).optional().nullable(),
});

const quoteSchema = z.object({
  customer_name: z.string().min(2).max(120),
  customer_phone: z.string().min(8).max(20),
  items: z.array(quoteItemSchema).min(1).max(30),
  notes: z.string().max(2000).optional().nullable(),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Dados inválidos", details: parsed.error.flatten() },
      { status: 422 }
    );
  }

  if (!isSupabaseConfigured()) {
    // Banco não configurado: o fluxo do WhatsApp continua funcionando.
    return NextResponse.json({ ok: true, saved: false });
  }

  const supabase = getAdminClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, saved: false });
  }

  const { error } = await supabase.from("quotes").insert({
    customer_name: parsed.data.customer_name,
    customer_phone: parsed.data.customer_phone,
    items: parsed.data.items,
    notes: parsed.data.notes ?? null,
    status: "novo",
  });

  if (error) {
    console.error("Erro ao salvar orçamento:", error.message);
    return NextResponse.json({ ok: true, saved: false });
  }

  return NextResponse.json({ ok: true, saved: true });
}