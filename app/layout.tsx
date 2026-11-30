import type { Metadata } from "next";
import { Lexend, JetBrains_Mono } from "next/font/google";
import { Movimento } from "@/components/movimento";
import "./globals.css";

const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Starting Point — estúdio de tecnologia em Luanda",
  description:
    "Software à medida, pagamentos e facturação, email profissional e infraestrutura para empresas em Angola.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className={`dark ${lexend.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans antialiased selection:bg-eletrico/40">
        <Movimento>{children}</Movimento>
      </body>
    </html>
  );
}
