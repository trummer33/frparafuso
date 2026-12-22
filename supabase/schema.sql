-- =============================================================
-- FR Parafusos — Schema do banco de dados (Supabase / PostgreSQL)
-- Execute este arquivo no SQL Editor do seu projeto Supabase.
-- =============================================================

-- Extensão para UUIDs (habilitada por padrão no Supabase)
create extension if not exists "pgcrypto";

-- -------------------------------------------------------------
-- Configurações da loja (editáveis no painel administrativo)
-- -------------------------------------------------------------
create table if not exists public.store_settings (
  id boolean primary key default true check (id = true),
  company_name text not null default 'FR Parafusos',
  tagline text not null default 'Parafusos, fixadores e soluções para o seu projeto.',
  description text not null default 'Encontre os produtos que você precisa e solicite seu orçamento de maneira rápida e prática.',
  whatsapp text,                 -- número com DDI, ex.: 5567999999999 (somente dígitos)
  phone text,
  email text,
  address text,
  city text,
  state text,
  zip_code text,
  business_hours text,
  map_embed_url text,            -- URL do iframe do Google Maps (opcional)
  instagram text,
  facebook text,
  updated_at timestamptz not null default now()
);

insert into public.store_settings (id) values (true)
on conflict (id) do nothing;

-- -------------------------------------------------------------
-- Categorias de produtos (editáveis no painel)
-- -------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  position integer not null default 0,
  created_at timestamptz not null default now()
);

-- -------------------------------------------------------------
-- Produtos
-- -------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  description text,
  specs jsonb not null default '{}'::jsonb,   -- especificações técnicas pares chave/valor
  material text,
  dimensions text,
  brand text,
  code text,                                   -- código ou referência
  price numeric(12,2),                         -- null => "Consulte o preço"
  image_url text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_active_idx on public.products (is_active);
create index if not exists products_featured_idx on public.products (is_featured);

-- -------------------------------------------------------------
-- Solicitações de orçamento
-- -------------------------------------------------------------
do $$ begin
  create type public.quote_status as enum (
    'novo', 'em_atendimento', 'orcamento_enviado', 'concluido', 'cancelado'
  );
exception when duplicate_object then null; end $$;

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  items jsonb not null,               -- lista de produtos solicitados
  notes text,
  status public.quote_status not null default 'novo',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists quotes_status_idx on public.quotes (status);
create index if not exists quotes_created_idx on public.quotes (created_at desc);

-- -------------------------------------------------------------
-- Imagens de produtos (bucket de armazenamento)
-- -------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- -------------------------------------------------------------
-- Segurança em nível de linha (RLS)
--
-- Leitura pública apenas de dados públicos.
-- Escrita de produtos/categorias/orçamentos SOMENTE via service role
-- (usada pelas rotas de servidor do painel). O cliente anon não escreve.
-- -------------------------------------------------------------
alter table public.store_settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.quotes enable row level security;

-- Leitura pública das configurações e catálogo
drop policy if exists "public read settings" on public.store_settings;
create policy "public read settings" on public.store_settings
  for select using (true);

drop policy if exists "public read categories" on public.categories;
create policy "public read categories" on public.categories
  for select using (true);

drop policy if exists "public read active products" on public.products;
create policy "public read active products" on public.products
  for select using (is_active = true);

-- Orçamentos: o site público não lê nem edita orçamentos.
-- A inserção é feita pelo servidor com a service role key (bypassa RLS),
-- então não criamos policies para o papel anon/authenticated.

-- Storage: leitura pública das imagens; escrita apenas via service role.
drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');

-- -------------------------------------------------------------
-- Função de busca (opcional, usada pelo servidor)
-- -------------------------------------------------------------
-- A pesquisa no catálogo é feita no servidor via filtros ilike sobre
-- name, code, brand, dimensions, description e specs (jsonb ->> texto).