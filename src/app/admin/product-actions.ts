"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getAdminClient } from "@/lib/supabase";
import { isSignedInAdmin } from "@/lib/admin-session";
import { slugify } from "@/lib/types";

/** Server actions de produtos e categorias do painel. */

const specsSchema = z.record(z.string(), z.string());

const productSchema = z.object({
  name: z.string().min(1).max(200),
  category_id: z.string().uuid().nullable(),
  description: z.string().max(4000).nullable(),
  specs: specsSchema,
  material: z.string().max(200).nullable(),
  dimensions: z.string().max(200).nullable(),
  brand: z.string().max(120).nullable(),
  code: z.string().max(80).nullable(),
  price: z.number().positive().nullable(),
  image_url: z.string().url().max(600).nullable().or(z.literal("")),
  is_featured: z.boolean(),
  is_active: z.boolean(),
});

export interface ProductActionState {
  error?: string;
}

function parseProductForm(formData: FormData) {
  // Specs: campos paralelos spec_key[] / spec_value[]
  const keys = formData.getAll("spec_key").map(String);
  const values = formData.getAll("spec_value").map(String);
  const specs: Record<string, string> = {};
  keys.forEach((k, i) => {
    const key = k.trim();
    const value = (values[i] ?? "").trim();
    if (key && value) specs[key] = value;
  });

  const priceRaw = String(formData.get("price") ?? "").trim();
  const price = priceRaw
    ? Number(priceRaw.replace(",", "."))
    : null;

  return productSchema.safeParse({
    name: String(formData.get("name") ?? "").trim(),
    category_id: String(formData.get("category_id") ?? "") || null,
    description: String(formData.get("description") ?? "").trim() || null,
    specs,
    material: String(formData.get("material") ?? "").trim() || null,
    dimensions: String(formData.get("dimensions") ?? "").trim() || null,
    brand: String(formData.get("brand") ?? "").trim() || null,
    code: String(formData.get("code") ?? "").trim() || null,
    price: Number.isFinite(price) && price !== null ? price : null,
    image_url: String(formData.get("image_url") ?? "").trim(),
    is_featured: formData.get("is_featured") === "on",
    is_active: formData.get("is_active") !== "off",
  });
}

export async function saveProduct(
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  if (!(await isSignedInAdmin())) return { error: "Não autenticado." };

  const parsed = parseProductForm(formData);
  if (!parsed.success) return { error: "Verifique os campos do produto." };
  const data = parsed.data;

  const supabase = getAdminClient();
  if (!supabase) return { error: "Banco de dados não configurado." };

  const id = String(formData.get("id") ?? "") || null;
  const payload = {
    name: data.name,
    category_id: data.category_id,
    description: data.description,
    specs: data.specs,
    material: data.material,
    dimensions: data.dimensions,
    brand: data.brand,
    code: data.code,
    price: data.price,
    image_url: data.image_url || null,
    is_featured: data.is_featured,
    is_active: data.is_active,
    updated_at: new Date().toISOString(),
  };

  if (id) {
    const { error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("products").insert(payload);
    if (error) return { error: error.message };
  }

  revalidatePath("/admin/produtos");
  revalidatePath("/");
  revalidatePath("/produtos");
  redirect("/admin/produtos?salvo=1");
}

export async function deleteProduct(formData: FormData): Promise<void> {
  if (!(await isSignedInAdmin())) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = getAdminClient();
  if (!supabase) return;
  await supabase.from("products").delete().eq("id", id);
  revalidatePath("/admin/produtos");
  revalidatePath("/");
  revalidatePath("/produtos");
}

const categorySchema = z.object({
  name: z.string().min(1).max(120),
  description: z.string().max(500).nullable(),
  position: z.number().int(),
});

export async function saveCategory(
  _prev: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  if (!(await isSignedInAdmin())) return { error: "Não autenticado." };

  const parsed = categorySchema.safeParse({
    name: String(formData.get("name") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim() || null,
    position: Number(formData.get("position") ?? 0) || 0,
  });
  if (!parsed.success) return { error: "Informe o nome da categoria." };

  const supabase = getAdminClient();
  if (!supabase) return { error: "Banco de dados não configurado." };

  const id = String(formData.get("id") ?? "") || null;
  const payload = {
    name: parsed.data.name,
    slug: slugify(parsed.data.name),
    description: parsed.data.description,
    position: parsed.data.position,
  };

  if (id) {
    const { error } = await supabase
      .from("categories")
      .update(payload)
      .eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("categories").insert(payload);
    if (error) return { error: error.message };
  }

  revalidatePath("/admin/categorias");
  revalidatePath("/");
  redirect("/admin/categorias?salvo=1");
}

export async function deleteCategory(formData: FormData): Promise<void> {
  if (!(await isSignedInAdmin())) redirect("/admin/login");
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = getAdminClient();
  if (!supabase) return;
  await supabase.from("categories").delete().eq("id", id);
  revalidatePath("/admin/categorias");
  revalidatePath("/");
}

/** Upload de imagem para o bucket do Supabase Storage. */
export async function uploadProductImage(
  _prev: { url?: string; error?: string },
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  if (!(await isSignedInAdmin())) return { error: "Não autenticado." };

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Selecione uma imagem." };
  }
  if (file.size > 5 * 1024 * 1024) {
    return { error: "Imagem muito grande (máx. 5 MB)." };
  }
  if (!file.type.startsWith("image/")) {
    return { error: "Arquivo precisa ser uma imagem." };
  }

  const supabase = getAdminClient();
  if (!supabase) return { error: "Banco de dados não configurado." };

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { contentType: file.type });
  if (error) return { error: error.message };

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);
  return { url: data.publicUrl };
}