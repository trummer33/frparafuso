"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getAdminClient } from "@/lib/supabase";
import { isSignedInAdmin } from "@/lib/admin-session";

/** Server action de configurações da loja. */

const settingsSchema = z.object({
  company_name: z.string().min(1).max(120),
  tagline: z.string().max(200),
  description: z.string().max(500),
  whatsapp: z.string().max(20),
  phone: z.string().max(30),
  email: z.string().email().or(z.literal("")),
  address: z.string().max(200),
  city: z.string().max(80),
  state: z.string().max(40),
  zip_code: z.string().max(12),
  business_hours: z.string().max(200),
  map_embed_url: z.string().url().or(z.literal("")),
  instagram: z.string().max(120),
  facebook: z.string().max(120),
});

export interface SettingsActionState {
  error?: string;
}

export async function saveSettings(
  _prev: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  if (!(await isSignedInAdmin())) return { error: "Não autenticado." };

  const parsed = settingsSchema.safeParse({
    company_name: String(formData.get("company_name") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    whatsapp: String(formData.get("whatsapp") ?? "").replace(/\D/g, ""),
    phone: String(formData.get("phone") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    state: String(formData.get("state") ?? "").trim(),
    zip_code: String(formData.get("zip_code") ?? "").trim(),
    business_hours: String(formData.get("business_hours") ?? "").trim(),
    map_embed_url: String(formData.get("map_embed_url") ?? "").trim(),
    instagram: String(formData.get("instagram") ?? "").trim(),
    facebook: String(formData.get("facebook") ?? "").trim(),
  });
  if (!parsed.success) {
    return { error: "Verifique os campos (e-mail ou URL do mapa inválidos)." };
  }

  const supabase = getAdminClient();
  if (!supabase) return { error: "Banco de dados não configurado." };

  const data = parsed.data;
  const { error } = await supabase.from("store_settings").upsert({
    id: true,
    company_name: data.company_name,
    tagline: data.tagline,
    description: data.description,
    whatsapp: data.whatsapp || null,
    phone: data.phone || null,
    email: data.email || null,
    address: data.address || null,
    city: data.city || null,
    state: data.state || null,
    zip_code: data.zip_code || null,
    business_hours: data.business_hours || null,
    map_embed_url: data.map_embed_url || null,
    instagram: data.instagram || null,
    facebook: data.facebook || null,
    updated_at: new Date().toISOString(),
  });

  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect("/admin/configuracoes?salvo=1");
}