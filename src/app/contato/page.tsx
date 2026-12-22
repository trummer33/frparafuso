import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a FR Parafusos em Ivinhema — MS. Telefone, WhatsApp, endereço e horário de atendimento.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  const whatsappDigits = (settings.whatsapp ?? "").replace(/\D/g, "");
  const locationLine = [settings.address, settings.city, settings.state]
    .filter(Boolean)
    .join(", ");
  const mapsQuery = encodeURIComponent(
    [settings.company_name, locationLine].filter(Boolean).join(", ")
  );

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Contato
          </h1>
          <p className="mt-2 max-w-2xl text-gray-600">
            Fale com a {settings.company_name}. Tire dúvidas sobre produtos,
            medidas e disponibilidade, ou solicite seu orçamento.
          </p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Canais de contato */}
          <div className="space-y-4">
            {whatsappDigits ? (
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-emerald-400 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#059669" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-gray-900">WhatsApp comercial</p>
                  <p className="text-sm text-gray-500">
                    Toque para abrir a conversa
                  </p>
                </div>
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5 text-sm text-gray-500">
                O WhatsApp comercial ainda não foi cadastrado. Configure no
                painel administrativo.
              </div>
            )}

            {settings.phone && (
              <a
                href={`tel:${settings.phone.replace(/\D/g, "")}`}
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-orange-400 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-gray-900">Telefone</p>
                  <p className="text-sm text-gray-500">{settings.phone}</p>
                </div>
              </a>
            )}

            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-orange-400 hover:shadow-md"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M22 6l-10 7L2 6" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-gray-900">E-mail</p>
                  <p className="text-sm text-gray-500">{settings.email}</p>
                </div>
              </a>
            )}

            {(locationLine || settings.business_hours) && (
              <div className="rounded-xl border border-gray-200 bg-white p-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="text-sm">
                    {locationLine && (
                      <p className="font-bold text-gray-900">{locationLine}</p>
                    )}
                    {settings.business_hours && (
                      <p className="mt-1 text-gray-600">{settings.business_hours}</p>
                    )}
                  </div>
                </div>
                {locationLine && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark mt-4 w-full text-sm"
                  >
                    Abrir rota no mapa
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Mapa */}
          <div className="overflow-hidden rounded-xl border border-gray-200">
            {settings.map_embed_url ? (
              <iframe
                src={settings.map_embed_url}
                title={`Mapa — ${settings.company_name}`}
                className="h-full min-h-100 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full min-h-100 flex-col items-center justify-center gap-3 bg-gray-50 p-8 text-center">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="text-sm text-gray-500">
                  O mapa ainda não foi configurado. Adicione a URL do Google
                  Maps no painel administrativo.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Chamada final */}
        <div className="fr-dark-texture mt-12 rounded-2xl p-8 text-center sm:p-10">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">
            Precisa de um orçamento?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-gray-300">
            Monte sua lista de produtos e envie tudo de uma vez.
          </p>
          <Link href="/orcamento" className="btn-primary mt-6">
            Solicitar orçamento
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}