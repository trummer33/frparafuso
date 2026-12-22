import Link from "next/link";
import type { StoreSettings } from "@/lib/types";

/** Rodapé completo do site. */
export default function SiteFooter({
  settings,
  categories,
}: {
  settings: StoreSettings;
  categories: { name: string; slug: string }[];
}) {
  const year = new Date().getFullYear();
  const whatsappDigits = (settings.whatsapp ?? "").replace(/\D/g, "");
  const locationText = [settings.city, settings.state].filter(Boolean).join(" — ");

  return (
    <footer className="fr-dark-texture mt-16 text-gray-300">
      <div className="fr-hazard h-1.5" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="text-xl font-extrabold text-white">
              FR <span className="text-orange-500">Parafusos</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              {settings.description}
            </p>
            {locationText && (
              <p className="mt-3 text-sm text-gray-400">
                {settings.city}
                {settings.state ? ` — ${settings.state}` : ""}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-orange-400">Início</Link></li>
              <li><Link href="/produtos" className="hover:text-orange-400">Catálogo de produtos</Link></li>
              <li><Link href="/orcamento" className="hover:text-orange-400">Solicitar orçamento</Link></li>
              <li><Link href="/contato" className="hover:text-orange-400">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Categorias
            </h3>
            {categories.length > 0 ? (
              <ul className="mt-4 space-y-2.5 text-sm">
                {categories.slice(0, 7).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/produtos?categoria=${c.slug}`} className="hover:text-orange-400">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-gray-500">
                Cadastre categorias no painel administrativo.
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Contato
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {settings.phone && <li>Tel.: {settings.phone}</li>}
              {whatsappDigits && (
                <li>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300"
                  >
                    WhatsApp comercial
                  </a>
                </li>
              )}
              {settings.email && <li>{settings.email}</li>}
              {settings.address && <li>{settings.address}</li>}
              {settings.business_hours && <li>{settings.business_hours}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1e3050] pt-6 text-xs text-gray-500 sm:flex-row">
          <p>
            © {year} {settings.company_name}. Todos os direitos reservados.
          </p>
          <p>Ivinhema — Mato Grosso do Sul</p>
        </div>
      </div>
    </footer>
  );
}