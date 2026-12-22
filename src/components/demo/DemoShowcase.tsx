"use client";

import { useMemo, useState } from "react";
import {
  DEMO_COLLECTIONS,
  DEMO_WHATSAPP,
  type DemoProduct,
} from "@/lib/demo-data";

/**
 * Vitrine de demonstração — estilo "catálogo com lista de pedido via WhatsApp".
 * Página independente (/demo), sem banco de dados.
 */

interface OrderItem {
  product: DemoProduct;
  quantity: number;
}

const NAV = [
  { href: "#experiencia", label: "A loja" },
  { href: "#catalogo", label: "Catálogo" },
  { href: "#localizacao", label: "Localização" },
];

function whatsappUrl(items: OrderItem[]): string {
  const digits = DEMO_WHATSAPP.replace(/\D/g, "");
  const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
  if (items.length === 0) {
    const msg =
      "Olá! Vim pelo site da FR Parafusos e gostaria de mais informações sobre parafusos e fixadores.";
    return `${base}?text=${encodeURIComponent(msg)}`;
  }
  const lines = [
    "Olá! Gostaria de solicitar um orçamento:",
    "",
    ...items.map(
      (it, i) =>
        `${i + 1}. ${it.product.name} — ${it.quantity} un.` +
        (it.product.subtitle ? ` (${it.product.subtitle})` : "")
    ),
    "",
    "Nome:",
    "Telefone:",
  ];
  return `${base}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function DemoShowcase() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("destaques");
  const [activeCollection, setActiveCollection] = useState("Todos");
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [orderOpen, setOrderOpen] = useState(false);
  const [detail, setDetail] = useState<DemoProduct | null>(null);

  const allProducts = useMemo(
    () => DEMO_COLLECTIONS.flatMap((c) => c.items),
    []
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = allProducts;
    if (activeCollection !== "Todos") {
      list = list.filter((p) => p.collection === activeCollection);
    }
    if (term) {
      list = list.filter((p) =>
        [p.name, p.subtitle, p.description, ...p.tags]
          .join(" ")
          .toLowerCase()
          .includes(term)
      );
    }
    switch (sort) {
      case "nome":
        return [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
      case "preco_menor":
        return [...list].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
      case "preco_maior":
        return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      default:
        return [...list].sort(
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false)
        );
    }
  }, [allProducts, activeCollection, query, sort]);

  const grouped = useMemo(() => {
    const map = new Map<string, DemoProduct[]>();
    for (const p of filtered) {
      if (!map.has(p.collection)) map.set(p.collection, []);
      map.get(p.collection)!.push(p);
    }
    return [...map.entries()];
  }, [filtered]);

  const countInOrder = (p: DemoProduct) =>
    order.filter((i) => i.product.id === p.id).reduce((s, i) => s + i.quantity, 0);

  function addToOrder(product: DemoProduct) {
    setOrder((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setOrderOpen(true);
  }

  function updateQuantity(id: string, delta: number) {
    setOrder((prev) =>
      prev
        .map((i) =>
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  const orderCount = order.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d0f12] text-gray-100">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0f12]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 font-black text-[#0d0f12]">
              FR
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide">
                FR PARAFUSOS
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Fixadores &amp; Ferramentas
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Seções">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:text-orange-400"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOrderOpen(true)}
            className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-orange-500/60 bg-orange-500/10 px-3 py-2 text-sm font-semibold text-orange-400 transition-colors hover:bg-orange-500/20 sm:px-4"
          >
            Meu pedido
            <span
              key={orderCount}
              className="fr-pop inline-block rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-[#0d0f12]"
            >
              {orderCount}
            </span>
          </button>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section id="top" className="relative overflow-hidden border-b border-white/10">
        <div className="fr-hazard h-1.5" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          {/* Elementos decorativos flutuantes */}
          <div className="pointer-events-none absolute -top-4 right-8 hidden lg:block" aria-hidden="true">
            <svg width="120" height="120" viewBox="0 0 48 48" fill="none" className="fr-drift opacity-[0.12]">
              <path d="M24 2 L42.5 12.5 L42.5 35.5 L24 46 L5.5 35.5 L5.5 12.5 Z" stroke="#f97316" strokeWidth="1" />
              <path d="M24 7 L38.5 15.2 L38.5 32.8 L24 41 L9.5 32.8 L9.5 15.2 Z" stroke="#f97316" strokeWidth="1" />
              <path d="M20 16 H28 M18 22 H30 M20 28 H28 M22 34 H26" stroke="#f97316" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="pointer-events-none absolute bottom-10 right-40 hidden xl:block" aria-hidden="true">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.4" className="fr-drift-slow opacity-[0.15]">
              <circle cx="12" cy="12" r="3.2" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            Catálogo demonstração · Ivinhema — MS
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Os fixadores certos para o seu projeto.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-gray-400">
            Monte sua lista e envie direto no WhatsApp para confirmar
            medidas, marcas e disponibilidade.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#catalogo" className="btn-primary text-base">
              Explorar catálogo
            </a>
            <a
              href={whatsappUrl([])}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !border-white/20 !text-white hover:!border-orange-500"
            >
              Falar no WhatsApp
            </a>
          </div>
          <p className="mt-6 text-xs text-gray-500">
            * Vitrine de demonstração com produtos fictícios. Dados do catálogo
            oficial serão cadastrados pela loja.
          </p>
        </div>
      </section>

      {/* ===== Ticker industrial ===== */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0a0c0f] py-3" aria-hidden="true">
        <div className="fr-marquee-track gap-10 text-xs font-bold uppercase tracking-[0.25em] text-gray-500">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 gap-10">
              {[
                "Parafusos",
                "Porcas",
                "Arruelas",
                "Buchas",
                "Ferramentas",
                "Fixadores",
                "Orçamento pelo WhatsApp",
                "Ivinhema — MS",
              ].map((word) => (
                <span key={`${half}-${word}`} className="flex items-center gap-10 whitespace-nowrap">
                  {word} <span className="text-orange-500">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== A loja ===== */}
      <section id="experiencia" className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            01 · A loja
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            Parafusos, fixadores e ferramentas
            <span className="block text-gray-400">em um só lugar.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            A FR Parafusos atende Ivinhema e região com catálogo organizado por
            categoria, busca por código e medida, e orçamento rápido pelo
            WhatsApp — sem burocracia.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                big: "5,0",
                stars: true,
                label: "no Google · 11 avaliações",
                href: "https://www.google.com/maps/place/FR+Parafusos+-+Av.+Reynaldo+Massi+-+Vit%C3%B3ria,+Ivinhema+-+MS,+79740-000/",
              },
              { big: "6", label: "coleções organizadas" },
              { big: "1", label: "pedido, direto no WhatsApp" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
              >
                <p className="flex items-baseline gap-2 text-3xl font-extrabold text-orange-400">
                  {stat.big}
                  {stat.stars && (
                    <span className="text-xl text-orange-400" aria-hidden="true">
                      ★★★★★
                    </span>
                  )}
                </p>
                {stat.href ? (
                  <a
                    href={stat.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-gray-400 underline-offset-2 hover:text-orange-400 hover:underline"
                  >
                    {stat.label} ↗
                  </a>
                ) : (
                  <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Catálogo ===== */}
      <section id="catalogo" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
          02 · Catálogo
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Encontre por nome, código ou medida.
          </h2>
        </div>

        {/* Busca + ordenação */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar parafusos, arruelas, buchas…"
              aria-label="Buscar no catálogo"
              className="w-full rounded-lg border border-white/15 bg-white/5 py-3 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
            />
            <svg className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Ordenar catálogo"
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none"
          >
            <option value="destaques">Destaques</option>
            <option value="nome">Nome (A–Z)</option>
            <option value="preco_menor">Menor preço</option>
            <option value="preco_maior">Maior preço</option>
          </select>
        </div>

        {/* Filtros de coleção */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
          {["Todos", ...DEMO_COLLECTIONS.map((c) => c.name)].map((name) => {
            const count =
              name === "Todos"
                ? allProducts.length
                : allProducts.filter((p) => p.collection === name).length;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setActiveCollection(name)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  activeCollection === name
                    ? "scale-105 bg-orange-500 text-[#0d0f12] shadow-md shadow-orange-500/25"
                    : "border border-white/15 text-gray-300 hover:-translate-y-0.5 hover:border-orange-500/60"
                }`}
              >
                {name}{" "}
                <span className="text-xs opacity-70">
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-gray-500" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
        </p>

        {/* Grades por coleção */}
        {grouped.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-white/15 p-12 text-center text-gray-500">
            Nenhum produto encontrado.
          </div>
        ) : (
          grouped.map(([collection, items], gi) => (
            <div key={collection} className="mt-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="flex items-baseline gap-3 text-lg font-extrabold uppercase tracking-wide">
                  <span className="text-sm font-black text-orange-500/60">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                  Coleção <span className="text-orange-400">{collection}</span>
                </h3>
                <span className="text-xs uppercase tracking-widest text-gray-500">
                  {String(items.length).padStart(2, "0")} itens
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product, pi) => {
                  const inOrder = countInOrder(product);
                  return (
                    <article
                      key={product.id}
                      className="fr-rise fr-shine group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-xl hover:shadow-orange-500/10"
                      style={{ animationDelay: `${(gi * 3 + pi) * 0.06}s` }}
                    >
                      {/* Fotografia — placeholder elegante até as fotos reais */}
                      <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-br from-[#161a20] to-[#0d0f12]">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <>
                            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#3a4150" strokeWidth="1.2" aria-hidden="true">
                              <circle cx="12" cy="12" r="3.2" />
                              <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" strokeLinecap="round" />
                            </svg>
                            <div className="fr-hazard absolute inset-x-0 bottom-0 h-1 opacity-40" aria-hidden="true" />
                          </>
                        )}
                        {product.featured && (
                          <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0d0f12]">
                            Destaque
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                          {product.subtitle}
                        </p>
                        <h4 className="mt-1 text-lg font-bold text-white">
                          {product.name}
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">
                          {product.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {product.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-gray-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-white">
                            {product.price === null
                              ? "Consulte o preço"
                              : `R$ ${product.price.toFixed(2)}`}
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setDetail(product)}
                              className="rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-gray-200 transition-colors hover:border-orange-500/60"
                            >
                              Detalhes
                            </button>
                            <button
                              type="button"
                              onClick={() => addToOrder(product)}
                              className={`rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                                inOrder > 0
                                  ? "bg-orange-400 text-[#0d0f12]"
                                  : "bg-orange-500 text-[#0d0f12] hover:bg-orange-400"
                              }`}
                            >
                              {inOrder > 0 ? `No pedido (${inOrder})` : "Adicionar"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))
        )}

        <div className="mt-12 rounded-xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent p-8 text-center">
          <p className="text-sm text-gray-300">
            Não encontrou o item? Peça o catálogo atualizado ou descreva o que
            precisa:
          </p>
          <a
            href={whatsappUrl(order)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-4"
          >
            Pedir pelo WhatsApp
          </a>
        </div>
      </section>

      {/* ===== Localização ===== */}
      <section id="localizacao" className="border-t border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            03 · Localização
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            FR Parafusos · Ivinhema — MS
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-500">Endereço</p>
              <p className="mt-1 text-sm text-gray-300">
                Av. Reynaldo Massi — Vitória, Ivinhema — MS
                <br />
                CEP 79740-000
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=FR+Parafusos+Av.+Reynaldo+Massi+Vit%C3%B3ria+Ivinhema+MS"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-semibold uppercase tracking-widest text-orange-400 hover:text-orange-300"
              >
                Abrir rota ↗
              </a>
            </div>
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-500">Atendimento</p>
              <p className="mt-1 text-sm text-gray-300">Confirme pelo WhatsApp</p>
            </div>
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-500">Contato</p>
              <a
                href="https://wa.me/556798146621"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-gray-300 hover:text-orange-400"
              >
                (67) 9814-6621
              </a>
              <a
                href="https://www.google.com/maps/place/FR+Parafusos+-+Av.+Reynaldo+Massi+-+Vit%C3%B3ria,+Ivinhema+-+MS,+79740-000/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-orange-400 hover:text-orange-300"
              >
                ★ 5,0 no Google · 11 avaliações ↗
              </a>
            </div>
          </div>

          {/* Mapa */}
          <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
            <iframe
              title="Mapa — FR Parafusos, Ivinhema — MS"
              src="https://www.google.com/maps?q=FR+Parafusos,+Av.+Reynaldo+Massi,+Vit%C3%B3ria,+Ivinhema+-+MS,+79740-000&output=embed"
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-gray-500 sm:flex-row sm:px-6">
          <p>FR Parafusos · Catálogo de demonstração</p>
          <a href="#top" className="hover:text-orange-400">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>

      {/* ===== Painel do pedido ===== */}
      {orderOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Meu pedido"
          onClick={(e) => e.target === e.currentTarget && setOrderOpen(false)}
        >
          <div className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-2xl border border-white/10 bg-[#14171c] p-6 sm:rounded-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold">
                Meu pedido{" "}
                <span className="text-orange-400">({orderCount})</span>
              </h3>
              <button
                type="button"
                onClick={() => setOrderOpen(false)}
                aria-label="Fechar pedido"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-gray-300 hover:border-orange-500/60"
              >
                ✕
              </button>
            </div>

            {order.length === 0 ? (
              <p className="mt-6 text-sm text-gray-500">
                Seu pedido está vazio. Adicione produtos do catálogo.
              </p>
            ) : (
              <>
                <ul className="mt-5 space-y-4">
                  {order.map((item) => (
                    <li
                      key={item.product.id}
                      className="flex items-start justify-between gap-3 rounded-lg border border-white/10 p-4"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-white">
                          {item.product.name}
                        </p>
                        <p className="truncate text-xs text-gray-500">
                          {item.product.subtitle}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, -1)}
                          aria-label={`Remover uma unidade de ${item.product.name}`}
                          className="h-8 w-8 rounded-md border border-white/15 text-gray-300 hover:border-orange-500/60"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, 1)}
                          aria-label={`Adicionar uma unidade de ${item.product.name}`}
                          className="h-8 w-8 rounded-md border border-white/15 text-gray-300 hover:border-orange-500/60"
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  Enviar pedido pelo WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-gray-500">
                  A mensagem abre no WhatsApp para você confirmar o envio.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* ===== Modal de detalhes ===== */}
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={detail.name}
          onClick={(e) => e.target === e.currentTarget && setDetail(null)}
        >
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#14171c] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-orange-400">
                  {detail.collection} · {detail.subtitle}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-white">
                  {detail.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetail(null)}
                aria-label="Fechar detalhes"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-gray-300 hover:border-orange-500/60"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-gray-300">
              {detail.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {detail.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {detail.orientation && (
              <div className="mt-5 rounded-lg border-l-4 border-orange-500 bg-orange-500/10 p-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-orange-400">
                  Orientação
                </p>
                <p className="mt-1 text-sm text-gray-300">{detail.orientation}</p>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                addToOrder(detail);
                setDetail(null);
              }}
              className="btn-primary mt-6 w-full"
            >
              Adicionar ao pedido +
            </button>
          </div>
        </div>
      )}
    </div>
  );
}