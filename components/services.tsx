import React from "react";
import { MagicCard } from "@/components/ui/magic-card";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";
import { DemoEmail, DemoInfra, DemoPagamento, DemoTerminal } from "./demos";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicos as paginas } from "@/lib/servicos";
import { Sanjila } from "./sanjila";
import { Sistemas } from "./sistemas";

type Servico = {
  nome: string;
  linha: string;
  demo: React.ReactNode;
  classe: string;
};

const servicos: Servico[] = [
  { nome: "Software à medida", linha: "Web, Android e iOS, feitos para o seu processo.", demo: <DemoTerminal />, classe: "md:col-span-2" },
  { nome: "Pagamentos e facturação", linha: "Multicaixa Express e factura certificada.", demo: <DemoPagamento />, classe: "" },
  { nome: "Email profissional", linha: "Com o seu domínio. Nós configuramos tudo.", demo: <DemoEmail />, classe: "" },
  { nome: "Infraestrutura e domínios", linha: "Servidores vigiados, cópias de segurança e domínios .ao.", demo: <DemoInfra />, classe: "md:col-span-2" },
];

export const Services = () => {
  return (
    <section id="servicos" className="relative overflow-x-clip py-24 md:py-32">
      <div className="pointer-events-none absolute right-[-10%] top-1/3 h-[520px] w-[520px] rounded-full bg-eletrico/15 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            O que <span className="texto-feixe">fazemos.</span>
          </h2>
        </BlurFade>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {servicos.map((s, i) => (
            <BlurFade key={s.nome} inView delay={0.06 * i} className={cn("rounded-3xl", s.classe)}>
              <MagicCard
                gradientSize={320}
                gradientColor="#12204a"
                gradientOpacity={0.9}
                gradientFrom="#5ee7ff"
                gradientTo="#2f5bff"
                className="h-full rounded-3xl"
              >
                <div className="flex h-full flex-col p-6 md:p-7">
                  <div className="mb-6 h-56">{s.demo}</div>
                  <h3 className="mt-auto text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">{s.nome}</h3>
                  <p className="mt-1.5 text-pretty text-bruma">{s.linha}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>

        <BlurFade inView className="mt-8">
          <ul className="flex flex-wrap gap-2.5">
            {paginas.filter((pg) => pg.grupo === "servico").map((pg) => (
              <li key={pg.slug}>
                <Link
                  href={`/servicos/${pg.slug}`}
                  className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
                >
                  {pg.nome}
                  <ArrowUpRight className="size-4 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </BlurFade>

        <Sistemas />

        <Sanjila />
      </div>
    </section>
  );
};
