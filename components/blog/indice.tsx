"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/* Índice do artigo: acompanha a leitura e marca a secção em que o leitor está. */
export function Indice({ itens }: { itens: { id: string; texto: string }[] }) {
  const [activo, setActivo] = useState(itens[0]?.id ?? "");

  useEffect(() => {
    const alvos = itens.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const obs = new IntersectionObserver(
      (entradas) => {
        // a secção activa é a última cujo título já passou o topo do ecrã
        const visiveis = entradas.filter((e) => e.isIntersecting).map((e) => e.target.id);
        if (visiveis.length) setActivo(visiveis[0]);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    alvos.forEach((a) => obs.observe(a));
    return () => obs.disconnect();
  }, [itens]);

  return (
    <nav aria-label="Neste artigo">
      <p className="text-sm font-medium text-white">Neste artigo</p>
      <ol className="mt-4 border-l border-white/10">
        {itens.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={activo === i.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1.5 pl-4 text-sm leading-snug transition-colors",
                activo === i.id ? "border-ciano text-white" : "border-transparent text-bruma hover:text-gelo"
              )}
            >
              {i.texto}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
