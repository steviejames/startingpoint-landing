import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Pausa } from "@/components/pausa";
import { Corpo } from "@/components/blog/corpo";
import { Indice } from "@/components/blog/indice";
import { CartaoArtigo } from "@/components/blog/cartao";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { artigoPorSlug, artigos, artigosPorData, dataPorExtenso, indiceDoArtigo, minutosDeLeitura, textoDoArtigo } from "@/lib/blog";
import { schemaFaq } from "@/lib/schema";
import { servicoPorSlug } from "@/lib/servicos";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return artigos.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = artigoPorSlug((await params).slug);
  if (!a) return {};
  const caminho = `/blog/${a.slug}`;
  return {
    title: a.tituloCurto,
    description: a.descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: a.titulo,
      description: a.descricao,
      url: caminho,
      type: "article",
      locale: "pt_AO",
      siteName: SITE.nome,
      publishedTime: a.publicado,
      modifiedTime: a.actualizado ?? a.publicado,
      tags: a.temas,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: a.titulo }],
    },
  };
}

export default async function PaginaArtigo({ params }: Props) {
  const a = artigoPorSlug((await params).slug);
  if (!a) notFound();

  const url = `${SITE.url}/blog/${a.slug}`;
  const indice = indiceDoArtigo(a);
  // os serviços relacionados vêm dos slugs do artigo; os que deixarem de existir são ignorados
  const relacionados = a.servicos.map(servicoPorSlug).filter((s) => !!s);
  const outros = artigosPorData().filter((o) => o.slug !== a.slug).slice(0, 2);

  const schemaArtigo = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titulo,
    description: a.descricao,
    datePublished: a.publicado,
    dateModified: a.actualizado ?? a.publicado,
    inLanguage: "pt-AO",
    wordCount: textoDoArtigo(a).split(/\s+/).filter(Boolean).length,
    keywords: a.temas.join(", "),
    image: `${SITE.url}/opengraph-image`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": `${SITE.url}/#empresa` },
    publisher: { "@id": `${SITE.url}/#empresa` },
  };
  const schemaCaminho = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
      { "@type": "ListItem", position: 3, name: a.tituloCurto, item: url },
    ],
  };

  return (
    <main className="bg-noite">
      <JsonLd dados={schemaArtigo} />
      <JsonLd dados={schemaCaminho} />
      {a.perguntas && <JsonLd dados={schemaFaq(a.perguntas)} />}
      <ScrollProgress className="h-0.5 bg-gradient-to-r from-eletrico via-ciano to-eletrico" />
      <Navbar />

      <header className="relative overflow-hidden pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-[10%] top-[-30%] h-[520px] w-[720px] rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <h1 className="mt-8 max-w-4xl text-balance text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {a.titulo}
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-bruma">
            <time dateTime={a.publicado}>{dataPorExtenso(a.publicado)}</time>
            <span>{minutosDeLeitura(a)} min de leitura</span>
            <span>Por {SITE.nome}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <article className="min-w-0 max-w-[44rem]">
          <p className="mb-10 text-pretty text-xl leading-relaxed text-white md:text-2xl">{a.entrada}</p>
          <Corpo blocos={a.blocos} />

          {a.perguntas && (
            <section className="mt-16">
              <h2 id="perguntas" className="scroll-mt-28 text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">Perguntas frequentes</h2>
              <div className="mt-6">
                <Faq itens={a.perguntas} />
              </div>
            </section>
          )}

          {a.fontes && (
            <section className="mt-14">
              <h2 className="text-xl font-medium text-white">Fontes</h2>
              <ul className="mt-4 flex flex-col gap-3 text-base text-gelo/75">
                {a.fontes.map((f) => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-ciano">
                      {f.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {a.aviso && <p className="mt-8 text-pretty border-t border-white/10 pt-6 text-sm leading-relaxed text-bruma">{a.aviso}</p>}
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <Indice itens={[...indice, ...(a.perguntas ? [{ id: "perguntas", texto: "Perguntas frequentes" }] : [])]} />
          </div>
        </aside>
      </div>

      {relacionados.length > 0 && (
        <section className="border-t border-white/10 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">Como podemos ajudar</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {relacionados.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`} className="group flex h-full flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-noite-2 p-6 transition-colors hover:border-ciano/40">
                    <span>
                      <span className="block text-xl font-medium text-white">{s.nome}</span>
                      <span className="mt-2 block text-pretty leading-relaxed text-gelo/70">{s.descricao}</span>
                    </span>
                    <ArrowUpRight className="size-5 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {outros.length > 0 && (
        <section className="border-t border-white/10 py-16 md:py-24">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 md:px-8">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">Continue a ler</h2>
            {outros.map((o) => <CartaoArtigo key={o.slug} artigo={o} nivel="h3" />)}
          </div>
        </section>
      )}

      <Pausa>
        <Footer />
      </Pausa>
    </main>
  );
}
