"use client";

import ProductDrawing from "./ProductDrawing";
import { useEffect, useMemo, useState } from "react";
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
        (it.product.subtitle ? ` (${it.product.subtitle})` : ""),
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
    [],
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
          .includes(term),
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
          (a, b) => Number(b.featured ?? false) - Number(a.featured ?? false),
        );
    }
  }, [allProducts, activeCollection, query, sort]);

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem("fr-order") || "{}");
      setOrder(
        allProducts.flatMap((product) => {
          const quantity = saved[product.id];
          return Number.isSafeInteger(quantity) && quantity > 0
            ? [{ product, quantity }]
            : [];
        }),
      );
    } catch {
      /* Armazenamento indisponível */
    }
    setLoaded(true);
  }, [allProducts]);

  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(
        "fr-order",
        JSON.stringify(
          Object.fromEntries(order.map((i) => [i.product.id, i.quantity])),
        ),
      );
    } catch {
      /* O pedido continua em memória. */
    }
  }, [loaded, order]);

  useEffect(() => {
    if (!detail && !orderOpen) return;
    const dialog = document.querySelector("dialog");
    dialog?.showModal();
    return () => dialog?.close();
  }, [detail, orderOpen]);

  const countInOrder = (p: DemoProduct) =>
    order
      .filter((i) => i.product.id === p.id)
      .reduce((s, i) => s + i.quantity, 0);

  function addToOrder(product: DemoProduct) {
    setOrder((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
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
          i.product.id === id ? { ...i, quantity: i.quantity + delta } : i,
        )
        .filter((i) => i.quantity > 0),
    );
  }

  const orderCount = order.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d0f12] text-gray-100">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0f12]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-1 px-3 py-2 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 font-black text-[#0d0f12]">
              FR
            </span>
            <span className="leading-tight">
              <span className="block text-xs sm:text-sm font-extrabold">
                FR PARAFUSOS
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-gray-400">
                Fixadores &amp; Ferramentas
              </span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Seções"
          >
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
              aria-label={`${orderCount} unidades`}
              className="inline-block rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-[#0d0f12]"
            >
              {orderCount > 999 ? "999+" : orderCount}
            </span>
          </button>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section id="top" className="bg-[#171b21]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 md:py-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase text-orange-400">
              Ivinhema · MS
            </p>
            <h1 className="mt-2 max-w-lg text-[26px] leading-tight sm:text-5xl font-extrabold tracking-tight">
              Os fixadores certos para o seu projeto.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-300">
              Monte seu pedido e solicite um orçamento pelo WhatsApp.
            </p>
            <a href="#catalogo" className="btn-primary mt-3">
              Explorar catálogo ↓
            </a>
          </div>
          <ProductDrawing hero id="psx-cabeca" />
        </div>
      </section>
      <section id="catalogo" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <h2 className="text-2xl font-bold">Catálogo</h2>
        <p className="mt-1 text-xs text-gray-400">
          Catálogo demonstrativo com produtos fictícios.
        </p>
        <div
          className="sticky top-[57px] z-30 mt-2 grid grid-cols-[minmax(0,1fr)_112px] gap-2 bg-[#0d0f12] py-2 sm:flex"
          onChangeCapture={(event) => {
            const section = event.currentTarget.closest("section");
            if (section && section.getBoundingClientRect().top < 0) {
              section.scrollIntoView({ behavior: "instant" });
            }
          }}
        >
          <div className="relative col-span-2 flex-1">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome ou medida"
              aria-label="Buscar no catálogo"
              className="w-full rounded-lg border border-white/15 bg-white/5 py-3 pl-10 pr-2 text-base text-white placeholder-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
            />
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </div>
          <select
            aria-label="Categoria"
            data-active={activeCollection !== "Todos"}
            value={activeCollection}
            onChange={(e) => setActiveCollection(e.target.value)}
          >
            <option value="Todos">Categorias</option>
            {DEMO_COLLECTIONS.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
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

        <p className="mb-3 text-sm text-gray-400" aria-live="polite">
          {filtered.length}{" "}
          {filtered.length === 1
            ? "produto encontrado"
            : "produtos encontrados"}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-white/15 p-12 text-center text-gray-400">
            Nenhum produto encontrado.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => {
              const count = countInOrder(product);
              return (
                <article
                  key={product.id}
                  className="flex flex-col rounded-xl overflow-hidden bg-[#1b2027]"
                >
                  <button
                    className="text-left group"
                    onClick={() => setDetail(product)}
                  >
                    <div className="bg-[#edf0f3]">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          loading="lazy"
                          className="h-32 w-full object-contain"
                        />
                      ) : (
                        <ProductDrawing id={product.id} />
                      )}
                    </div>
                    <div className="p-4 pb-3">
                      <h3 className="min-h-12 font-bold">{product.name}</h3>
                      <p className="text-sm mt-1 text-gray-300">
                        {product.subtitle}
                      </p>
                      <span className="block mt-2 text-sm text-orange-400 group-hover:underline">
                        Ver detalhes →
                      </span>
                    </div>
                  </button>
                  <div className="mt-auto px-4 pb-4">
                    <p className="mb-2 text-sm font-medium">Consulte o preço</p>
                    <button
                      className="add w-full"
                      onClick={() => addToOrder(product)}
                    >
                      {count
                        ? `Adicionar mais (${count} no pedido)`
                        : "+ Adicionar ao pedido"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="pt-6 text-sm text-gray-300">
          Não encontrou o item?{" "}
          <a
            className="text-orange-400"
            href={whatsappUrl([])}
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp →
          </a>
        </p>
      </section>

      {/* ===== Localização ===== */}
      <section
        id="localizacao"
        className="border-t border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            Localização
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            FR Parafusos · Ivinhema — MS
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-400">
                Endereço
              </p>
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
                Abrir rota →
              </a>
            </div>
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-400">
                Atendimento
              </p>
              <p className="mt-1 text-sm text-gray-300">
                Confirme pelo WhatsApp
              </p>
            </div>
            <div className="rounded-xl border border-white/10 p-5">
              <p className="text-[11px] uppercase tracking-widest text-gray-400">
                Contato
              </p>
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
                Ver no Google Maps →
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
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-gray-400 sm:flex-row sm:px-6">
          <p>FR Parafusos · Catálogo de demonstração</p>
          <a href="#top" className="hover:text-orange-400">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>

      {/* ===== Painel do pedido ===== */}
      {orderOpen && (
        <dialog
          onCancel={() => setOrderOpen(false)}
          className="m-auto w-full max-w-lg bg-transparent p-3 text-white backdrop:bg-black/75"
          aria-modal="true"
          aria-label="Meu pedido"
          onClick={(e) => e.target === e.currentTarget && setOrderOpen(false)}
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-white/10 bg-[#14171c] p-4 sm:rounded-2xl">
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
              <p className="mt-6 text-sm text-gray-400">
                Seu pedido está vazio. Adicione produtos do catálogo.
              </p>
            ) : (
              <>
                <ul className="mt-5 space-y-4">
                  {order.map((item) => (
                    <li
                      key={item.product.id}
                      className="border-b border-white/10 pb-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {item.product.subtitle}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, -1)}
                          aria-label={`Remover uma unidade de ${item.product.name}`}
                          className="h-10 w-10 rounded-md border border-white/15 text-gray-300 hover:border-orange-500/60"
                        >
                          −
                        </button>
                        <Quantity item={item} update={updateQuantity} />
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.product.id, 1)}
                          aria-label={`Adicionar uma unidade de ${item.product.name}`}
                          className="h-10 w-10 rounded-md border border-white/15 text-gray-300 hover:border-orange-500/60"
                        >
                          +
                        </button>
                        <button
                          className="ml-auto text-sm text-orange-400"
                          onClick={() =>
                            updateQuantity(item.product.id, -item.quantity)
                          }
                        >
                          Remover
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  Total de unidades: <strong>{orderCount}</strong>
                </p>

                <a
                  href={whatsappUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6 w-full"
                >
                  Orçamento via WhatsApp
                </a>
                <p className="mt-3 text-center text-xs text-gray-400">
                  A mensagem abre no WhatsApp para você confirmar o envio.
                </p>
              </>
            )}
          </div>
        </dialog>
      )}

      {/* ===== Modal de detalhes ===== */}
      {detail && (
        <dialog
          onCancel={() => setDetail(null)}
          className="m-auto w-full max-w-lg bg-transparent p-3 text-white backdrop:bg-black/75"
          aria-modal="true"
          aria-label={detail.name}
          onClick={(e) => e.target === e.currentTarget && setDetail(null)}
        >
          <div className="max-h-[85dvh] overflow-y-auto w-full max-w-lg rounded-2xl border border-white/10 bg-[#14171c] p-6 sm:p-8">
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
                <p className="mt-1 text-sm text-gray-300">
                  {detail.orientation}
                </p>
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
        </dialog>
      )}
    </div>
  );
}

function Quantity({
  item,
  update,
}: {
  item: OrderItem;
  update: (id: string, delta: number) => void;
}) {
  const [empty, setEmpty] = useState(false);
  return (
    <input
      type="number"
      min="1"
      inputMode="numeric"
      aria-label={`Quantidade de ${item.product.name}`}
      value={empty ? "" : item.quantity}
      className="w-16 py-2 text-center bg-white/5 rounded"
      onChange={(e) => {
        const n = e.target.valueAsNumber;
        setEmpty(!e.target.value);
        if (Number.isSafeInteger(n) && n > 0)
          update(item.product.id, n - item.quantity);
      }}
      onBlur={() => setEmpty(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
      }}
    />
  );
}
