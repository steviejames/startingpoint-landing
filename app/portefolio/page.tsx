import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ListaCasos } from "@/components/casos";
import { JsonLd } from "@/components/json-ld";
import { Pausa } from "@/components/pausa";
import { casos } from "@/lib/casos";
import { SITE } from "@/lib/site";

const TITULO = "Portefólio: sites, apps e sistemas feitos em Angola";
const DESCRICAO =
  "Projectos da Starting Point: KINGS Jiu-Jítsu, Chinaexpress, GesColar, Convite Digital, Burrinho, Sentinela e mais. Sites, lojas, apps, jogos e sistemas.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/portefolio" },
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
    url: "/portefolio",
    type: "website",
    locale: "pt_AO",
    siteName: SITE.nome,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITULO }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: TITULO,
  description: DESCRICAO,
  url: `${SITE.url}/portefolio`,
  isPartOf: { "@id": `${SITE.url}/#site` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: casos.length,
    itemListElement: casos.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: c.nome,
        description: c.resumo,
        ...(c.href ? { url: c.href } : {}),
        creator: { "@id": `${SITE.url}/#empresa` },
      },
    })),
  },
};

export default function PaginaPortefolio() {
  return (
    <main className="overflow-x-clip bg-noite">
      <JsonLd dados={schema} />
      <Navbar />

      <section className="relative overflow-hidden pt-36 pb-10 md:pt-44 md:pb-16">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-[10%] top-[-30%] h-[520px] w-[720px] rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-gelo">Portefólio</span>
          </nav>
          <h1 className="mt-8 text-balance text-[2.9rem] font-semibold leading-[1] tracking-[-0.045em] text-white sm:text-7xl lg:text-8xl">
            Feito <span className="texto-feixe">por nós.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-bruma md:text-xl">
            {casos.length} projectos em produção: sites, lojas online, aplicações, jogos e sistemas de gestão.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {casos.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
                >
                  {c.nome}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <ListaCasos />
        </div>
      </section>

      <Pausa>
        <Footer />
      </Pausa>
    </main>
  );
}
