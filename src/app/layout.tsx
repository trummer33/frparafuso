import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FR Parafusos | Parafusos, fixadores e ferramentas",
    template: "%s | FR Parafusos",
  },
  description:
    "Catálogo FR Parafusos — parafusos, porcas, arruelas, buchas, ferramentas e acessórios. Monte sua lista e envie pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}