import Link from "next/link";
import { redirect } from "next/navigation";
import { isSignedInAdmin } from "@/lib/admin-session";
import { logoutAction } from "@/app/admin/actions";

const NAV_ITEMS = [
  { href: "/admin", label: "Orçamentos", icon: "📋" },
  { href: "/admin/produtos", label: "Produtos", icon: "🔩" },
  { href: "/admin/categorias", label: "Categorias", icon: "🗂️" },
  { href: "/admin/configuracoes", label: "Configurações", icon: "⚙️" },
];

export default async function AdminShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: string;
}) {
  const signedIn = await isSignedInAdmin();
  if (!signedIn) redirect("/admin/login");

  return (
    <div className="min-h-screen lg:flex">
      {/* Barra lateral (desktop) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-800 bg-gray-900 lg:flex">
        <div className="fr-hazard h-1.5" aria-hidden="true" />
        <div className="p-5">
          <p className="text-lg font-extrabold text-white">
            FR <span className="text-amber-500">Parafusos</span>
          </p>
          <p className="text-xs uppercase tracking-widest text-gray-500">
            Painel administrativo
          </p>
        </div>
        <nav className="flex-1 space-y-1 px-3" aria-label="Administração">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                active === item.href
                  ? "bg-amber-500 text-gray-900"
                  : "text-gray-300 hover:bg-gray-800 hover:text-amber-400"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-gray-800 p-4">
          <Link
            href="/"
            className="block text-sm text-gray-400 hover:text-amber-400"
          >
            ← Ver o site
          </Link>
          <form action={logoutAction} className="mt-2">
            <button
              type="submit"
              className="text-sm font-medium text-red-400 hover:text-red-300"
            >
              Sair
            </button>
          </form>
        </div>
      </aside>

      {/* Navegação mobile */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-gray-800 bg-gray-900 lg:hidden">
          <div className="fr-hazard h-1" aria-hidden="true" />
          <div className="flex items-center justify-between px-4 py-3">
            <p className="font-extrabold text-white">
              FR <span className="text-amber-500">Parafusos</span>{" "}
              <span className="text-xs font-normal text-gray-400">Admin</span>
            </p>
            <form action={logoutAction}>
              <button className="text-sm text-red-400">Sair</button>
            </form>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-2" aria-label="Administração mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${
                  active === item.href
                    ? "bg-amber-500 text-gray-900"
                    : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}