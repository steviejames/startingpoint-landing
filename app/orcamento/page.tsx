import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Orcamento } from "@/components/orcamento";
import { SITE } from "@/lib/site";

const TITULO = "Pedir orçamento de software, app ou site";
const DESCRICAO =
  "Peça um orçamento à Starting Point em três perguntas. Respondemos com uma proposta por escrito: âmbito, prazo e preço.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/orcamento" },
  openGraph: {
    title: `${TITULO} | ${SITE.nome}`,
    description: DESCRICAO,
    url: "/orcamento",
    type: "website",
    locale: "pt_AO",
    siteName: SITE.nome,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITULO }],
  },
};

const garantias = [
  { t: "Três perguntas", d: "Menos de um minuto." },
  { t: "Sem compromisso", d: "Pedir não custa nada." },
  { t: "Proposta por escrito", d: "Âmbito, prazo e preço." },
];

export default function PaginaOrcamento() {
  return (
    <main className="overflow-x-clip bg-noite">
      <Navbar />
      <section className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-1/2 top-[-25%] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-gelo">Pedir orçamento</span>
          </nav>
          <h1 className="mt-8 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl">
            Peça um <span className="texto-feixe">orçamento.</span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg text-gelo/75">
            Diga-nos o que precisa em três perguntas. Depois de uma conversa, enviamos uma proposta por escrito.
          </p>

          <div className="mt-10">
            <Suspense fallback={<div className="h-[420px] rounded-3xl border border-white/10 bg-noite-2/80" />}>
              <Orcamento />
            </Suspense>
          </div>

          <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {garantias.map((g) => (
              <li key={g.t} className="bg-noite-2 px-5 py-4">
                <span className="block font-medium text-white">{g.t}</span>
                <span className="block text-sm text-gelo/70">{g.d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-bruma">
            Prefere escrever? <a href={`mailto:${SITE.email}`} className="text-gelo underline decoration-ciano/60 underline-offset-4 hover:decoration-ciano">{SITE.email}</a>
          </p>
        </div>
      </section>
      <Footer hideCTA />
    </main>
  );
}
