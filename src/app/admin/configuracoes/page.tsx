import AdminShell from "@/app/admin/AdminShell";
import { getSettings } from "@/lib/data";
import { SettingsForm } from "@/app/admin/SettingsForm";

export const metadata = { title: "Configurações — Admin" };
export const dynamic = "force-dynamic";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ salvo?: string }>;
}) {
  const params = await searchParams;
  const settings = await getSettings();

  return (
    <AdminShell active="/admin/configuracoes">
      <div className="mx-auto max-w-4xl space-y-6">
        <h1 className="text-2xl font-extrabold text-gray-900">
          Configurações da loja
        </h1>
        <p className="text-sm text-gray-500">
          Estas informações aparecem no site (rodapé, página de contato e
          links de WhatsApp). Preencha apenas com dados reais da empresa.
        </p>

        {params.salvo && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
            Configurações salvas com sucesso.
          </div>
        )}

        <SettingsForm settings={settings} />
      </div>
    </AdminShell>
  );
}