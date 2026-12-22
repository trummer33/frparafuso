import SiteShell from "@/components/SiteShell";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { getSettings, getCategories, getFeaturedProducts } from "@/lib/data";

export default async function HomePage() {
  const [settings, categories, featuredResult] = await Promise.all([
    getSettings(),
    getCategories(),
    getFeaturedProducts(8),
  ]);

  const whatsappDigits = (settings.whatsapp ?? "").replace(/\D/g, "");
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}`
    : "/contato";

  return (
    <SiteShell>
      {/* ============ Banner principal ============ */}
      <section className="fr-dark-texture relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <p className="fr-fade-up inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-semibold text-orange-400">
              <span className="h-2 w-2 rounded-full bg-orange-500" aria-hidden="true" />
              Fixadores, parafusos e ferramentas
            </p>
            <h1
              className="fr-fade-up mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "0.1s" }}
            >
              {settings.tagline}
            </h1>
            <p
              className="fr-fade-up mt-5 max-w-xl text-lg text-gray-300"
              style={{ animationDelay: "0.2s" }}
            >
              {settings.description}
            </p>
            <div
              className="fr-fade-up mt-8 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: "0.3s" }}
            >
              <Link href="/produtos" className="btn-primary text-base">
                Ver catálogo
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a
                href={whatsappUrl}
                target={whatsappDigits ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="btn-outline !border-gray-600 !text-white hover:!border-orange-500 hover:!text-orange-400"
              >
                Solicitar orçamento
              </a>
            </div>
          </div>
        </div>
        {/* Detalhe visual: rosca estilizada */}
        <div className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 lg:block" aria-hidden="true">
          <svg width="480" height="480" viewBox="0 0 48 48" fill="none" className="opacity-[0.07]">
            <path d="M24 2 L42.5 12.5 L42.5 35.5 L24 46 L5.5 35.5 L5.5 12.5 Z" stroke="#f97316" strokeWidth="0.6" />
            <path d="M24 7 L38.5 15.2 L38.5 32.8 L24 41 L9.5 32.8 L9.5 15.2 Z" stroke="#f97316" strokeWidth="0.6" />
            <path d="M20 16 H28 M18 22 H30 M20 28 H28 M22 34 H26" stroke="#f97316" strokeWidth="0.8" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      {/* ============ Categorias ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
              Navegue por categoria
            </h2>
            <p className="mt-2 text-gray-600">
              Encontre o fixador certo para cada aplicação.
            </p>
          </div>
          <Link
            href="/produtos"
            className="hidden text-sm font-semibold text-orange-600 hover:text-orange-700 sm:block"
          >
            Ver tudo →
          </Link>
        </div>

        {categories.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/produtos?categoria=${cat.slug}`}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:border-orange-400 hover:bg-white hover:shadow-md"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="fr-hazard absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <h3 className="font-bold text-gray-900 group-hover:text-orange-600">
                  {cat.name}
                </h3>
                {cat.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-gray-500">{cat.description}</p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center text-gray-500">
            As categorias ainda não foram cadastradas. Use o{" "}
            <Link href="/admin" className="font-semibold text-orange-600 underline">
              painel administrativo
            </Link>{" "}
            para começar.
          </div>
        )}
      </section>

      {/* ============ Produtos em destaque ============ */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Produtos em destaque
              </h2>
              <p className="mt-2 text-gray-600">
                Selecionados para facilitar a sua escolha.
              </p>
            </div>
            <Link
              href="/produtos"
              className="hidden text-sm font-semibold text-orange-600 hover:text-orange-700 sm:block"
            >
              Ver catálogo completo →
            </Link>
          </div>

          {featuredResult.products.length > 0 ? (
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {featuredResult.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
              {featuredResult.configured
                ? "Nenhum produto cadastrado ainda. Cadastre o primeiro produto no painel administrativo."
                : "O banco de dados ainda não foi configurado. Siga o README para conectar o Supabase."}
            </div>
          )}
        </div>
      </section>

      {/* ============ Por que comprar ============ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
          Por que comprar na {settings.company_name}?
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Catálogo organizado",
              text: "Produtos separados por categoria, com medidas, códigos e especificações para você encontrar exatamente o que precisa.",
              icon: (
                <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
              ),
            },
            {
              title: "Orçamento rápido",
              text: "Monte sua lista de produtos e receba o orçamento de forma rápida e prática pelo WhatsApp.",
              icon: (
                <path d="M8 10h8m-8 4h5m-9 6l3-3h11a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14z" strokeLinecap="round" strokeLinejoin="round" />
              ),
            },
            {
              title: "Atendimento próximo",
              text: "Fale direto com a loja, tire dúvidas sobre medidas e materiais e receba orientação para o seu projeto.",
              icon: (
                <path d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-4a3 3 0 11-3-3" strokeLinecap="round" strokeLinejoin="round" />
              ),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="1.8" aria-hidden="true">
                  {item.icon}
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Chamada para orçamento ============ */}
      <section className="fr-dark-texture">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Precisa de vários fixadores? Monte seu orçamento.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-300">
            Adicione os produtos à sua solicitação, informe as quantidades e
            envie tudo de uma vez pelo WhatsApp. Também aceitamos produtos fora
            do catálogo.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/orcamento" className="btn-primary text-base">
              Montar solicitação de orçamento
            </Link>
            <a
              href={whatsappUrl}
              target={whatsappDigits ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}