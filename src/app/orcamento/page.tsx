import { CartProvider } from "@/components/CartContext";
import QuotePageContent from "@/components/QuotePageContent";
import { getSettings } from "@/lib/data";

/**
 * A página de orçamento precisa do número de WhatsApp da loja para
 * montar o link de envio. O CartProvider é client; a página server
 * injeta as configurações.
 */
export default async function QuotePageWrapper() {
  const settings = await getSettings();
  return (
    <CartProvider>
      <QuotePageContent whatsappNumber={settings.whatsapp} />
    </CartProvider>
  );
}