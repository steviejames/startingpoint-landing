import type { Metadata } from "next";
import { Lexend, JetBrains_Mono } from "next/font/google";
import { Movimento } from "@/components/movimento";
import { SITE } from "@/lib/site";
import "./globals.css";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Desenvolvimento de software e apps em Angola | Starting Point",
    template: "%s | Starting Point",
  },
  description: SITE.descricao,
  applicationName: SITE.nome,
  keywords: [
    "desenvolvimento de software Angola",
    "empresa de software Luanda",
    "criação de aplicações móveis Angola",
    "criação de sites Angola",
    "integração Multicaixa Express",
    "email profissional Angola",
    "alojamento e domínios .ao",
    "ERP Angola",
    "sistema de gestão de condomínios",
    "sistema de entregas e estafetas",
    "criação de lojas online Angola",
    "sistema de gestão escolar Angola",
    "software house Angola",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_AO",
    url: "/",
    siteName: SITE.nome,
    title: "Desenvolvimento de software e apps em Angola | Starting Point",
    description: SITE.descricao,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  // código de verificação do Google Search Console (variável de ambiente na Vercel)
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO" className={`dark ${lexend.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans antialiased selection:bg-eletrico/40">
        <Movimento>{children}</Movimento>
      </body>
    </html>
  );
}
