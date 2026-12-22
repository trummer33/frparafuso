"use client";

import { useActionState } from "react";
import { saveSettings } from "@/app/admin/settings-actions";
import type { StoreSettings } from "@/lib/types";

const initialState: { error?: string } = {};

export function SettingsForm({ settings }: { settings: StoreSettings }) {
  const [state, formAction, pending] = useActionState(
    saveSettings,
    initialState
  );

  return (
    <form action={formAction} className="space-y-8">
      {/* Identidade */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Identidade do site</h2>
        <div className="mt-4 grid gap-4">
          <div>
            <label className="field-label" htmlFor="s-name">
              Nome da empresa *
            </label>
            <input
              id="s-name"
              name="company_name"
              className="field"
              defaultValue={settings.company_name}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-tagline">
              Chamada principal (banner)
            </label>
            <input
              id="s-tagline"
              name="tagline"
              className="field"
              defaultValue={settings.tagline}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-description">
              Texto de apoio
            </label>
            <textarea
              id="s-description"
              name="description"
              className="field min-h-20"
              defaultValue={settings.description}
            />
          </div>
        </div>
      </section>

      {/* Contato */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Contato</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="s-whatsapp">
              WhatsApp (somente dígitos, com DDI — ex.: 5567999999999)
            </label>
            <input
              id="s-whatsapp"
              name="whatsapp"
              className="field"
              inputMode="numeric"
              defaultValue={settings.whatsapp ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-phone">
              Telefone
            </label>
            <input
              id="s-phone"
              name="phone"
              className="field"
              defaultValue={settings.phone ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-email">
              E-mail
            </label>
            <input
              id="s-email"
              name="email"
              type="email"
              className="field"
              defaultValue={settings.email ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-hours">
              Horário de atendimento
            </label>
            <input
              id="s-hours"
              name="business_hours"
              className="field"
              defaultValue={settings.business_hours ?? ""}
              placeholder="Ex.: Seg. a sex., 8h às 18h"
            />
          </div>
        </div>
      </section>

      {/* Localização */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Localização</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="s-address">
              Endereço
            </label>
            <input
              id="s-address"
              name="address"
              className="field"
              defaultValue={settings.address ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-city">
              Cidade
            </label>
            <input
              id="s-city"
              name="city"
              className="field"
              defaultValue={settings.city ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-state">
              Estado
            </label>
            <input
              id="s-state"
              name="state"
              className="field"
              defaultValue={settings.state ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-zip">
              CEP
            </label>
            <input
              id="s-zip"
              name="zip_code"
              className="field"
              defaultValue={settings.zip_code ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-map">
              URL do mapa incorporado (Google Maps → Compartilhar)
            </label>
            <input
              id="s-map"
              name="map_embed_url"
              className="field"
              defaultValue={settings.map_embed_url ?? ""}
              placeholder="https://www.google.com/maps/embed?…"
            />
          </div>
        </div>
      </section>

      {/* Redes sociais */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">Redes sociais</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="s-instagram">
              Instagram (url ou @usuario)
            </label>
            <input
              id="s-instagram"
              name="instagram"
              className="field"
              defaultValue={settings.instagram ?? ""}
            />
          </div>
          <div>
            <label className="field-label" htmlFor="s-facebook">
              Facebook (url ou página)
            </label>
            <input
              id="s-facebook"
              name="facebook"
              className="field"
              defaultValue={settings.facebook ?? ""}
            />
          </div>
        </div>
      </section>

      {state.error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          {state.error}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn-primary">
        {pending ? "Salvando…" : "Salvar configurações"}
      </button>
    </form>
  );
}