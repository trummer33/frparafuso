export type QuoteStatus =
  | "novo"
  | "em_atendimento"
  | "orcamento_enviado"
  | "concluido"
  | "cancelado";

export const QUOTE_STATUS_LABEL: Record<QuoteStatus, string> = {
  novo: "Novo orçamento",
  em_atendimento: "Em atendimento",
  orcamento_enviado: "Orçamento enviado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

export const QUOTE_STATUS_COLORS: Record<QuoteStatus, string> = {
  novo: "bg-orange-100 text-orange-800 border-orange-300",
  em_atendimento: "bg-blue-100 text-blue-800 border-blue-300",
  orcamento_enviado: "bg-purple-100 text-purple-800 border-purple-300",
  concluido: "bg-emerald-100 text-emerald-800 border-emerald-300",
  cancelado: "bg-gray-100 text-gray-600 border-gray-300",
};

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  position: number;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  category_id: string | null;
  description: string | null;
  specs: Record<string, string>;
  material: string | null;
  dimensions: string | null;
  brand: string | null;
  code: string | null;
  price: number | null;
  image_url: string | null;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category?: Category | null;
}

export interface StoreSettings {
  id: boolean;
  company_name: string;
  tagline: string;
  description: string;
  whatsapp: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  zip_code: string | null;
  business_hours: string | null;
  map_embed_url: string | null;
  instagram: string | null;
  facebook: string | null;
  updated_at: string;
}

export interface QuoteItem {
  product_id: string | null;
  product_name: string;
  quantity: string;
  measure: string;
  brand: string;
  notes: string;
}

export interface Quote {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: QuoteItem[];
  notes: string | null;
  status: QuoteStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

/** Configurações padrão usadas quando o banco ainda não foi configurado. */
export const DEFAULT_SETTINGS: StoreSettings = {
  id: true,
  company_name: "FR Parafusos",
  tagline: "Encontre os fixadores certos para o seu projeto.",
  description:
    "Consulte nosso catálogo e solicite seu orçamento de maneira simples e rápida.",
  whatsapp: "5567998146621",
  phone: "(67) 99814-6621",
  email: null,
  address: "Av. Reynaldo Massi - Vitória, Ivinhema - MS",
  city: "Ivinhema",
  state: "MS",
  zip_code: "79740-000",
  business_hours: null,
  map_embed_url: null,
  instagram: null,
  facebook: null,
  updated_at: "",
};

/** Formata preço em BRL; sem preço cadastrado, mostra "Consulte o preço". */
export function formatPrice(price: number | null): string {
  if (price === null || price === undefined) return "Consulte o preço";
  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/** Slug simples para URLs de categoria. */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}