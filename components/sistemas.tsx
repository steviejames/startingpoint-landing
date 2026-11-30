import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MagicCard } from "@/components/ui/magic-card";
import { BlurFade } from "@/components/ui/blur-fade";
import { servicos } from "@/lib/servicos";
import { DemoCondominio, DemoEntrega, DemoErp } from "./demos";

const sistemas = [
  { slug: "erp-e-software-de-gestao", nome: "ERP", linha: "Vendas, stock, compras e tesouraria num só sistema.", demo: <DemoErp /> },
  { slug: "gestao-de-condominios", nome: "Gestão de condomínios", linha: "Quotas, pagamentos e portal do condómino.", demo: <DemoCondominio /> },
  { slug: "sistema-de-entregas", nome: "Entregas e estafetas", linha: "Do pedido à prova de entrega, com rastreio.", demo: <DemoEntrega /> },
];

/* Sistemas por sector: cada cartão leva à página do sistema */
export function Sistemas() {
  return (
    <div className="mt-20">
      <BlurFade inView>
        <h3 className="text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
          Sistemas <span className="texto-feixe">por sector.</span>
        </h3>
      </BlurFade>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {sistemas.map((s, i) => (
          <BlurFade key={s.slug} inView delay={0.06 * i} className="rounded-3xl">
            <MagicCard gradientSize={300} gradientColor="#12204a" gradientOpacity={0.9} gradientFrom="#5ee7ff" gradientTo="#2f5bff" className="h-full rounded-3xl">
              <Link href={`/servicos/${s.slug}`} className="group flex h-full flex-col p-6 md:p-7">
                <div className="mb-6 h-44">{s.demo}</div>
                <div className="mt-auto flex items-end justify-between gap-4">
                  <div>
                    <h4 className="text-xl font-medium tracking-[-0.02em] text-white md:text-2xl">{s.nome}</h4>
                    <p className="mt-1.5 text-pretty text-bruma">{s.linha}</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                </div>
              </Link>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-2.5">
        {servicos
          .filter((sv) => sv.grupo === "sistema" && !sistemas.some((c) => c.slug === sv.slug))
          .map((sv) => (
            <li key={sv.slug}>
              <Link
                href={`/servicos/${sv.slug}`}
                className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
              >
                {sv.nome}
                <ArrowUpRight className="size-4 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
              </Link>
            </li>
          ))}
      </ul>
    </div>
  );
}
