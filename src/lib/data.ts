import "server-only";
import { getClientPublic, isSupabaseConfigured } from "@/lib/supabase";
import type { Category, Product, Quote, StoreSettings } from "@/lib/types";
import { DEFAULT_SETTINGS } from "@/lib/types";

/**
 * Camada de leitura de dados do site público.
 * Se o Supabase ainda não estiver configurado, retorna dados vazios
 * (o site funciona sem catálogo, mas nada é inventado).
 */

export async function getSettings(): Promise<StoreSettings> {
  if (!isSupabaseConfigured()) return DEFAULT_SETTINGS;
  const supabase = getClientPublic();
  if (!supabase) return DEFAULT_SETTINGS;
  const { data } = await supabase
    .from("store_settings")
    .select("*")
    .eq("id", true)
    .maybeSingle();
  return (data as StoreSettings) ?? DEFAULT_SETTINGS;
}

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getClientPublic();
  if (!supabase) return [];
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("position", { ascending: true })
    .order("name", { ascending: true });
  return (data as Category[]) ?? [];
}

export async function getProducts(options?: {
  includeInactive?: boolean;
  limit?: number;
}): Promise<Product[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = getClientPublic();
  if (!supabase) return [];
  let query = supabase
    .from("products")
    .select("*, category:categories(*)")
    .order("created_at", { ascending: false });
  if (!options?.includeInactive) query = query.eq("is_active", true);
  if (options?.limit) query = query.limit(options.limit);
  const { data } = await query;
  return (data as Product[]) ?? [];
}

export async function getFeaturedProducts(
  limit = 8
): Promise<{ products: Product[]; configured: boolean }> {
  if (!isSupabaseConfigured()) {
    return { products: [], configured: false };
  }
  const supabase = getClientPublic();
  if (!supabase) return { products: [], configured: false };
  const { data: featured } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("updated_at", { ascending: false })
    .limit(limit);
  if (featured && featured.length > 0) {
    return { products: featured as Product[], configured: true };
  }
  // Nenhum destaque cadastrado ainda: mostra os produtos mais recentes
  // para a vitrine não ficar vazia (sem inventar dados).
  const { data: recent } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return { products: (recent as Product[]) ?? [], configured: true };
}

export async function getProductBySlugOrId(
  idOrSlug: string
): Promise<Product | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = getClientPublic();
  if (!supabase) return null;
  const uuidPattern =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (uuidPattern.test(idOrSlug)) {
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(*)")
      .eq("id", idOrSlug)
      .eq("is_active", true)
      .maybeSingle();
    return (data as Product) ?? null;
  }
  // Busca por código do produto (referência)
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("code", idOrSlug)
    .eq("is_active", true)
    .limit(1)
    .maybeSingle();
  return (data as Product) ?? null;
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = getClientPublic();
  if (!supabase) return null;
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return (data as Category) ?? null;
}

export async function getQuoteById(id: string): Promise<Quote | null> {
  const supabase = getClientPublic();
  if (!supabase) return null;
  const { data } = await supabase.from("quotes").select("*").eq("id", id).maybeSingle();
  return (data as Quote) ?? null;
}