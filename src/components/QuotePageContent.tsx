import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Solicitar orçamento",
  description:
    "Monte sua solicitação de orçamento com vários produtos e envie pelo WhatsApp de forma rápida e prática.",
};

export default function QuotePageContent({
  whatsappNumber,
}: {
  whatsappNumber?: string | null;
}) {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Solicitar orçamento
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Adicione os produtos que você precisa, informe as quantidades e
            envie sua solicitação pelo WhatsApp. Também aceitamos produtos que
            não estão no catálogo.
          </p>
        </header>

        <QuoteForm whatsappNumber={whatsappNumber} />
      </div>
    </SiteShell>
  );
}