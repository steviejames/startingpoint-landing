import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Bloco } from "@/lib/blog";
import { Texto } from "./texto";
import { Verificador } from "./verificador";

/* Desenha os blocos de um artigo. */
export function Corpo({ blocos }: { blocos: Bloco[] }) {
  return (
    <div className="flex flex-col gap-6 text-lg leading-relaxed text-gelo/85">
      {blocos.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2 key={i} id={b.id} className="mt-10 scroll-mt-28 text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] text-white first:mt-0 md:text-4xl">
                {b.texto}
              </h2>
            );
          case "p":
            return <p key={i} className="text-pretty"><Texto>{b.texto}</Texto></p>;
          case "lista":
            return (
              <ul key={i} className="flex flex-col gap-3">
                {b.itens.map((it) => (
                  <li key={it} className="flex gap-3.5 text-pretty">
                    <span className="mt-3 size-1.5 shrink-0 rounded-full bg-ciano" aria-hidden />
                    <span><Texto>{it}</Texto></span>
                  </li>
                ))}
              </ul>
            );
          case "passos":
            return (
              <ol key={i} className="flex flex-col gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
                {b.itens.map((it, n) => (
                  <li key={it.titulo} className="flex gap-5 bg-noite-2 p-6">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-eletrico font-mono text-sm text-white">{n + 1}</span>
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.015em] text-white">{it.titulo}</h3>
                      <p className="mt-1.5 text-pretty text-base leading-relaxed text-gelo/75"><Texto>{it.texto}</Texto></p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          case "destaque":
            return (
              <aside key={i} className="rounded-2xl border border-ciano/30 bg-ciano/[0.07] p-6">
                {b.titulo && <p className="mb-2 font-medium text-white">{b.titulo}</p>}
                <p className="text-pretty"><Texto>{b.texto}</Texto></p>
              </aside>
            );
          case "tabela":
            return (
              <div key={i} className="overflow-x-auto rounded-2xl border border-white/10">
                <table className="w-full text-left text-base">
                  <thead>
                    <tr className="bg-white/[0.06] text-white">
                      {b.cabecalho.map((c) => <th key={c} scope="col" className="px-5 py-3.5 font-medium">{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.linhas.map((l) => (
                      <tr key={l[0]} className="border-t border-white/10 align-top">
                        {l.map((c, n) => (
                          <td key={n} className={n === 0 ? "px-5 py-4 font-medium text-white sm:whitespace-nowrap" : "px-5 py-4"}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "verificador":
            return <Verificador key={i} />;
          case "chamada":
            return (
              <aside key={i} className="relative mt-4 overflow-hidden rounded-3xl border border-eletrico/40 bg-gradient-to-br from-eletrico/25 via-noite-2 to-noite-2 p-7 md:p-9">
                <p className="text-balance text-2xl font-semibold tracking-[-0.02em] text-white md:text-3xl">{b.titulo}</p>
                <p className="mt-3 max-w-xl text-pretty text-gelo/80">{b.texto}</p>
                <Link
                  href={`/orcamento?servico=${b.servico}`}
                  className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-eletrico px-7 py-3.5 text-base font-medium text-white shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)]"
                >
                  {b.botao}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </aside>
            );
        }
      })}
    </div>
  );
}
