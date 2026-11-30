import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartaoArtigo } from "@/components/blog/cartao";
import { JsonLd } from "@/components/json-ld";
import { Pausa } from "@/components/pausa";
import { artigosPorData } from "@/lib/blog";
import { SITE } from "@/lib/site";

const TITULO = "Blog: tecnologia para empresas em Angola";
const DESCRICAO =
  "Artigos da Starting Point sobre facturação electrónica, pagamentos, sistemas de gestão e software para empresas em Angola, em linguagem simples.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/feed.xml" } },
  openGraph: {
    title: `${TITULO} | ${SITE.nome}`,
    description: DESCRICAO,
    url: "/blog",
    type: "website",
    locale: "pt_AO",
    siteName: SITE.nome,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITULO }],
  },
};

export default function PaginaBlog() {
  const lista = artigosPorData();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Blog da ${SITE.nome}`,
    description: DESCRICAO,
    url: `${SITE.url}/blog`,
    inLanguage: "pt-AO",
    publisher: { "@id": `${SITE.url}/#empresa` },
    blogPost: lista.map((a) => ({
      "@type": "BlogPosting",
      headline: a.titulo,
      url: `${SITE.url}/blog/${a.slug}`,
      datePublished: a.publicado,
    })),
  };

  return (
    <main className="overflow-x-clip bg-noite">
      <JsonLd dados={schema} />
      <Navbar />
      <section className="relative overflow-hidden pt-36 pb-10 md:pt-44 md:pb-14">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-[10%] top-[-30%] h-[520px] w-[720px] rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-gelo">Blog</span>
          </nav>
          <h1 className="mt-8 text-balance text-[2.9rem] font-semibold leading-[1] tracking-[-0.045em] text-white sm:text-7xl lg:text-8xl">
            Blog <span className="texto-feixe">da Starting Point.</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-gelo/75 md:text-xl">
            O que muda na tecnologia e nas regras para as empresas em Angola, explicado em linguagem simples.
          </p>
        </div>
      </section>

      <section className="pb-24 pt-6 md:pb-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 md:px-8">
          {lista.map((a) => (
            <CartaoArtigo key={a.slug} artigo={a} />
          ))}
        </div>
      </section>

      <Pausa>
        <Footer />
      </Pausa>
    </main>
  );
}
