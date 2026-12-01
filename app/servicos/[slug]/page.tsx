import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Faq } from "@/components/faq";
import { JsonLd } from "@/components/json-ld";
import { Pausa } from "@/components/pausa";
import { Passos } from "@/components/passos";
import { servicoPorSlug, servicos } from "@/lib/servicos";
import { casoPorId } from "@/lib/casos";
import { icones } from "@/components/icones-caso";
import { schemaCaminho, schemaFaq, schemaServico } from "@/lib/schema";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicos.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = servicoPorSlug((await params).slug);
  if (!s) return {};
  const caminho = `/servicos/${s.slug}`;
  return {
    title: s.titulo,
    description: s.descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: s.titulo,
      description: s.descricao,
      url: caminho,
      type: "website",
      locale: "pt_AO",
      siteName: SITE.nome,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: s.titulo }],
    },
  };
}

export default async function PaginaServico({ params }: Props) {
  const s = servicoPorSlug((await params).slug);
  if (!s) notFound();
  const outros = servicos.filter((o) => o.slug !== s.slug);

  return (
    <main className="overflow-x-clip bg-noite">
      <JsonLd dados={schemaServico(s)} />
      <JsonLd dados={schemaCaminho(s)} />
      <JsonLd dados={schemaFaq(s.faq)} />
      <Navbar />

      <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-[10%] top-[-30%] h-[520px] w-[720px] rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex flex-wrap items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <Link href="/#servicos" className="hover:text-white">Serviços</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-gelo">{s.nome}</span>
          </nav>

          <h1 className="mt-8 max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            {s.h1[0]} <span className="texto-feixe">{s.h1[1]}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-gelo/70 md:text-xl">{s.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={`/orcamento?servico=${s.slug}`}
              className="rounded-full bg-eletrico px-8 py-4 font-medium text-white shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)] transition-shadow hover:shadow-[0_0_60px_-4px_rgb(47_91_255/1)]"
            >
              Pedir orçamento
            </Link>
            <Link
              href="/portefolio"
              className="rounded-full border border-white/15 px-7 py-4 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Ver trabalho feito
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">O que inclui</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {s.inclui.map((i) => (
              <li key={i.nome} className="bg-noite-2 p-7">
                <span className="flex size-9 items-center justify-center rounded-full bg-eletrico/15 text-ciano">
                  <Check className="size-4" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-medium tracking-[-0.015em] text-white">{i.nome}</h3>
                <p className="mt-2 text-pretty leading-relaxed text-gelo/70">{i.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Para quem é</h2>
            <ul className="mt-8 flex flex-col gap-4">
              {s.paraQuem.map((q) => (
                <li key={q} className="flex gap-3.5 text-pretty text-lg text-gelo/85">
                  <span className="mt-2.5 size-2 shrink-0 rounded-full bg-ciano" aria-hidden />
                  {q}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Com que tecnologia</h2>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {s.tecnologias.map((t) => (
                <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-sm text-gelo/85">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {s.casos.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Trabalho feito</h2>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {s.casos.map((id) => {
                const caso = casoPorId(id);
                if (!caso) return null;
                const Icone = icones[caso.entregas[0].icone];
                return (
                  <li key={id}>
                    <Link
                      href={`/portefolio#${caso.id}`}
                      className="group flex items-center gap-5 rounded-3xl border border-white/10 bg-noite-2 p-6 transition-colors hover:border-ciano/40"
                    >
                      {caso.logo ? (
                        <span className={`flex h-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white ${caso.logoForma === "largo" ? "w-32 px-2.5" : "w-16"} ${caso.logoForma === "cheio" ? "" : "p-2"}`}>
                          <Image
                            src={caso.logo}
                            alt=""
                            width={caso.logoDim?.[0] ?? 600}
                            height={caso.logoDim?.[1] ?? 600}
                            unoptimized={caso.logo.endsWith(".svg")}
                            className="h-auto w-full"
                          />
                        </span>
                      ) : (
                        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: caso.acento }}>
                          <Icone className="size-8" aria-hidden />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl font-medium text-white">{caso.nome}</span>
                        <span className="mt-1 block text-pretty text-bruma">{caso.resumo}</span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Como trabalhamos</h2>
          <div className="mt-10">
            <Passos />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.4fr]">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Perguntas frequentes</h2>
          <Faq itens={s.faq} />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">Outros serviços</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {outros.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/servicos/${o.slug}`}
                  className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
                >
                  {o.nome}
                  <ArrowUpRight className="size-4 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Pausa>
        <Footer />
      </Pausa>
    </main>
  );
}
