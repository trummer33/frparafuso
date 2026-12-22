import AdminShell from "@/app/admin/AdminShell";
import { getAdminClient, isSupabaseConfigured } from "@/lib/supabase";
import { QUOTE_STATUS_LABEL, QUOTE_STATUS_COLORS } from "@/lib/types";
import type { Quote } from "@/lib/types";
import QuoteStatusSelect from "./QuoteStatusSelect";

export const metadata = { title: "Orçamentos — Admin" };
export const dynamic = "force-dynamic";

export default async function AdminQuotesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const statusFilter = params.status ?? "";

  let quotes: Quote[] = [];
  let dbError: string | null = null;

  if (isSupabaseConfigured()) {
    const supabase = getAdminClient();
    if (supabase) {
      let query = supabase
        .from("quotes")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (statusFilter) query = query.eq("status", statusFilter);
      const { data, error } = await query;
      if (error) dbError = error.message;
      quotes = (data as Quote[]) ?? [];
    }
  }

  return (
    <AdminShell active="/admin">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold text-gray-900">
            Solicitações de orçamento
          </h1>
          <form method="GET" className="flex items-center gap-2">
            <select
              name="status"
              defaultValue={statusFilter}
              className="field !w-auto !py-2 text-sm"
              aria-label="Filtrar por status"
            >
              <option value="">Todos os status</option>
              {Object.entries(QUOTE_STATUS_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <button type="submit" className="btn-dark !px-4 !py-2 text-sm">
              Filtrar
            </button>
          </form>
        </div>

        {!isSupabaseConfigured() && (
          <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900">
            <p className="font-bold">Banco de dados não configurado.</p>
            <p className="mt-1">
              Preencha o arquivo <code>.env.local</code> com as credenciais do
              Supabase (veja o README) para que as solicitações fiquem salvas
              aqui. Enquanto isso, os orçamentos seguem chegando pelo WhatsApp.
            </p>
          </div>
        )}

        {isSupabaseConfigured() && dbError && (
          <div className="mt-6 rounded-xl border border-red-300 bg-red-50 p-5 text-sm text-red-800">
            Erro ao carregar orçamentos: {dbError}
          </div>
        )}

        {quotes.length === 0 && isSupabaseConfigured() && !dbError ? (
          <div className="mt-6 rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
            Nenhuma solicitação encontrada
            {statusFilter ? " com esse status" : ""}.
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {quotes.map((quote) => (
              <li
                key={quote.id}
                className="rounded-xl border border-gray-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-gray-900">
                      {quote.customer_name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {quote.customer_phone} ·{" "}
                      {new Date(quote.created_at).toLocaleString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${QUOTE_STATUS_COLORS[quote.status]}`}
                    >
                      {QUOTE_STATUS_LABEL[quote.status]}
                    </span>
                    <QuoteStatusSelect quoteId={quote.id} current={quote.status} />
                  </div>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-md text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
                        <th className="py-2 pr-4">Produto</th>
                        <th className="py-2 pr-4">Qtd.</th>
                        <th className="py-2 pr-4">Medida</th>
                        <th className="py-2 pr-4">Marca</th>
                        <th className="py-2">Observações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {quote.items.map((item, i) => (
                        <tr key={i}>
                          <td className="py-2 pr-4 font-medium text-gray-900">
                            {item.product_name}
                          </td>
                          <td className="py-2 pr-4">{item.quantity}</td>
                          <td className="py-2 pr-4">{item.measure || "—"}</td>
                          <td className="py-2 pr-4">{item.brand || "—"}</td>
                          <td className="py-2 text-gray-600">
                            {item.notes || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {quote.notes && (
                  <p className="mt-3 rounded-lg bg-gray-50 px-4 py-2 text-sm text-gray-600">
                    <strong>Observações:</strong> {quote.notes}
                  </p>
                )}

                <div className="mt-3">
                  <a
                    href={`https://wa.me/${quote.customer_phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-500"
                  >
                    Responder no WhatsApp →
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}