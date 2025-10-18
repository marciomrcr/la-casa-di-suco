import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "La Casa di Suco - Sabores do Pará e Frutas Tropicais | Entrega Grátis no Guamá",
  description:
    "Sucos naturais com frutas do Pará: açaí, cupuaçu, caju, bacuri e mais. Entrega gratuita no Guamá, Belém. Ingredientes frescos, sem conservantes. Peça pelo WhatsApp (91) 98141-0052",
  keywords:
    "sucos naturais, açaí, cupuaçu, caju, bacuri, frutas do Pará, Belém, Guamá, entrega grátis, WhatsApp",
  authors: [{ name: "La Casa di Suco" }],
  creator: "La Casa di Suco",
  publisher: "La Casa di Suco",
  robots: "index, follow",
  openGraph: {
    title: "La Casa di Suco - Sabores Autênticos do Pará",
    description:
      "Sucos naturais com frutas amazônicas e tropicais. Entrega grátis no Guamá. Peça agora pelo WhatsApp!",
    url: "https://lacasadisuco.com.br",
    siteName: "La Casa di Suco",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "La Casa di Suco - Sabores do Pará",
    description:
      "Sucos naturais com frutas amazônicas. Entrega grátis no Guamá!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
