import type { Metadata } from "next";
import DemoShowcase from "@/components/demo/DemoShowcase";

export const metadata: Metadata = {
  title: "FR Parafusos | Parafusos, fixadores e ferramentas em Ivinhema — MS",
  description:
    "Catálogo FR Parafusos — parafusos, porcas, arruelas, buchas, ferramentas e acessórios. Monte sua lista e envie pelo WhatsApp.",
};

export default function HomePage() {
  return <DemoShowcase />;
}