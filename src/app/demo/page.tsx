import type { Metadata } from "next";
import DemoShowcase from "@/components/demo/DemoShowcase";

export const metadata: Metadata = {
  title: "Catálogo demonstração | FR Parafusos",
  description:
    "Catálogo de demonstração da FR Parafusos — parafusos, porcas, arruelas, buchas e fixadores. Monte sua lista e envie pelo WhatsApp.",
};

export default function DemoCatalogPage() {
  return <DemoShowcase />;
}