import { getSettings, getCategories } from "@/lib/data";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

/**
 * Envelope do site público: cabeçalho + conteúdo + rodapé.
 * Carrega configurações e categorias uma vez por requisição.
 */
export default async function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, categories] = await Promise.all([
    getSettings(),
    getCategories(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader settings={settings} categories={categories} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} categories={categories} />
    </div>
  );
}