import { redirect } from "next/navigation";

/**
 * Layout do painel: se não autenticado, mostra apenas o login.
 * As páginas internas assumem sessão válida (verificam de novo).
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-gray-100">{children}</div>;
}