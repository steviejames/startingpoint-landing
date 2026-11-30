import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Pausa } from "@/components/pausa";
import { Passos } from "@/components/passos";
import { casos } from "@/lib/casos";
import { servicos } from "@/lib/servicos";
import { SITE } from "@/lib/site";

const TITULO = "Empresa de software em Luanda, Angola";
const DESCRICAO =
  "A Starting Point é uma empresa de tecnologia angolana, em Luanda. Desenhamos, construímos e mantemos software, aplicações e sites para empresas.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: `${TITULO} | ${SITE.nome}`,
    description: DESCRICAO,
    url: "/sobre",
    type: "website",
    locale: "pt_AO",
    siteName: SITE.nome,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: TITULO }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITULO,
  description: DESCRICAO,
  url: `${SITE.url}/sobre`,
  isPartOf: { "@id": `${SITE.url}/#site` },
  about: { "@id": `${SITE.url}/#empresa` },
};

const produtos = casos.filter((c) => c.nosso);
const lista = (nomes: string[]) => (nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}` : nomes.join(""));
const servicosGerais = servicos.filter((s) => s.grupo === "servico");
const sistemas = servicos.filter((s) => s.grupo === "sistema");

function Chips({ itens }: { itens: { href: string; nome: string }[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2.5">
      {itens.map((i) => (
        <li key={i.href}>
          <Link
            href={i.href}
            className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
          >
            {i.nome}
            <ArrowUpRight className="size-4 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function PaginaSobre() {
  return (
    <main className="overflow-x-clip bg-noite">
      <JsonLd dados={schema} />
      <Navbar />

      <section className="relative overflow-hidden pt-36 pb-16 md:pt-44 md:pb-24">
        <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,#000_10%,transparent_100%)]" aria-hidden />
        <div className="pointer-events-none absolute left-[10%] top-[-30%] h-[520px] w-[720px] rounded-full bg-eletrico/25 blur-[140px]" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <nav aria-label="Caminho" className="flex items-center gap-1.5 text-sm text-bruma">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span className="text-gelo">Sobre</span>
          </nav>
          <h1 className="mt-8 max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Empresa de software <span className="texto-feixe">em Luanda, Angola</span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-gelo/75 md:text-xl">
            A Starting Point é uma empresa de tecnologia angolana. Desenhamos, construímos e mantemos software para
            empresas, e criamos os nossos próprios produtos.
          </p>

          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {[
              { n: casos.length, t: "projectos em produção" },
              { n: produtos.length, t: "produtos nossos" },
              { n: servicosGerais.length, t: "serviços" },
              { n: sistemas.length, t: "sistemas por sector" },
            ].map((x) => (
              <div key={x.t} className="bg-noite-2 p-6">
                <dt className="sr-only">{x.t}</dt>
                <dd>
                  <span className="block font-mono text-4xl font-semibold text-white">{x.n}</span>
                  <span className="mt-1 block text-sm text-gelo/70">{x.t}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">O que fazemos</h2>
            <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-gelo/75">
              Software à medida, aplicações móveis, sites e lojas online, pagamentos, email profissional e
              infraestrutura. Tratamos do projecto da primeira conversa à manutenção.
            </p>
            <Chips itens={servicosGerais.map((s) => ({ href: `/servicos/${s.slug}`, nome: s.nome }))} />
          </div>
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Sistemas por sector</h2>
            <p className="mt-5 max-w-lg text-pretty text-lg leading-relaxed text-gelo/75">
              Há problemas que se repetem de empresa para empresa. Para esses já temos sistemas feitos, que adaptamos
              a cada cliente.
            </p>
            <Chips itens={sistemas.map((s) => ({ href: `/servicos/${s.slug}`, nome: s.nome }))} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Trabalho feito</h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-gelo/75">
            Os nossos projectos estão em produção. Entre eles estão {produtos.length} produtos nossos:{" "}
            {lista(produtos.map((p) => p.nome))}.
          </p>
          <Chips itens={casos.map((c) => ({ href: `/portefolio#${c.id}`, nome: c.nome }))} />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Como trabalhamos</h2>
          <div className="mt-10">
            <Passos />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-4xl font-semibold tracking-[-0.035em] text-white md:text-5xl">Onde estamos</h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-gelo/75">
            Estamos em Luanda e trabalhamos com empresas de Angola. O primeiro passo é uma conversa:{" "}
            <Link href="/orcamento" className="text-white underline decoration-ciano/60 underline-offset-4 hover:decoration-ciano">
              peça um orçamento
            </Link>{" "}
            ou escreva para{" "}
            <a href={`mailto:${SITE.email}`} className="text-white underline decoration-ciano/60 underline-offset-4 hover:decoration-ciano">
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>

      <Pausa>
        <Footer />
      </Pausa>
    </main>
  );
}
