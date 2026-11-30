"use client";
import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/* Verificador da obrigação de facturação electrónica.
   As respostas seguem o calendário divulgado pela AGT (Decreto Presidencial
   n.º 71/25): 2026 para Grandes Contribuintes e fornecedores do Estado, seja
   qual for o regime; 1 de Janeiro de 2027 para os restantes contribuintes dos
   regimes Geral e Simplificado; o Regime de Exclusão não fica obrigado. */

type Regime = "geral" | "simplificado" | "exclusao" | "nao-sei";

const REGIMES: { id: Regime; nome: string }[] = [
  { id: "geral", nome: "Regime Geral" },
  { id: "simplificado", nome: "Regime Simplificado" },
  { id: "exclusao", nome: "Regime de Exclusão" },
  { id: "nao-sei", nome: "Não sei" },
];

function resultado(regime: Regime, grande: boolean | null): { tom: "sim" | "atencao" | "nao"; titulo: string; texto: string } | null {
  if (regime === "nao-sei")
    return {
      tom: "atencao",
      titulo: "Primeiro, confirme o seu regime de IVA.",
      texto: "É o regime que decide se está abrangido. O seu contabilista sabe dizer-lhe, e a informação também consta do Portal do Contribuinte.",
    };
  if (grande === null) return null;
  if (grande)
    return {
      tom: "sim",
      titulo: "Já está obrigado desde 1 de Janeiro de 2026.",
      texto: "Os Grandes Contribuintes e os fornecedores do Estado ficaram abrangidos na primeira fase, seja qual for o regime de IVA.",
    };
  if (regime === "exclusao")
    return {
      tom: "nao",
      titulo: "Não está obrigado à factura electrónica.",
      texto: "Continua obrigado a emitir factura pelos meios admitidos, como o Portal do Contribuinte, e pode aderir por vontade própria. Nas vendas de 25 milhões de Kwanzas ou mais, aplica-se a regra da factura electrónica ou do Portal do Contribuinte.",
    };
  return {
    tom: "sim",
    titulo: "Passa a estar obrigado a 1 de Janeiro de 2027.",
    texto: "A segunda fase abrange os contribuintes dos regimes Geral e Simplificado do IVA que não entraram em 2026. Precisa de software de facturação certificado pela AGT antes dessa data.",
  };
}

const opcao = "rounded-full border px-5 py-2.5 text-left transition-colors";
const cores = { sim: "border-ciano/40 bg-ciano/10", atencao: "border-amber-400/40 bg-amber-400/10", nao: "border-sinal/40 bg-sinal/10" };

export function Verificador() {
  const [regime, setRegime] = useState<Regime | null>(null);
  const [grande, setGrande] = useState<boolean | null>(null);
  const r = regime ? resultado(regime, grande) : null;

  return (
    <div className="not-prose rounded-3xl border border-white/10 bg-noite-2 p-6 md:p-8">
      <fieldset>
        <legend className="font-medium text-white">1. Qual é o regime de IVA da sua empresa?</legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {REGIMES.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={regime === o.id}
              onClick={() => { setRegime(o.id); setGrande(null); }}
              className={cn(opcao, regime === o.id ? "border-ciano bg-ciano/15 text-white" : "border-white/15 bg-white/[0.04] text-gelo/85 hover:border-white/40")}
            >
              {o.nome}
            </button>
          ))}
        </div>
      </fieldset>

      <AnimatePresence initial={false}>
        {regime && regime !== "nao-sei" && (
          <motion.fieldset
            key="grande"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <legend className="pt-7 font-medium text-white">2. É Grande Contribuinte ou fornecedor do Estado?</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {[{ v: true, nome: "Sim" }, { v: false, nome: "Não" }].map((o) => (
                <button
                  key={o.nome}
                  type="button"
                  aria-pressed={grande === o.v}
                  onClick={() => setGrande(o.v)}
                  className={cn(opcao, grande === o.v ? "border-ciano bg-ciano/15 text-white" : "border-white/15 bg-white/[0.04] text-gelo/85 hover:border-white/40")}
                >
                  {o.nome}
                </button>
              ))}
            </div>
          </motion.fieldset>
        )}
      </AnimatePresence>

      <div aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {r && (
            <motion.div
              key={r.titulo}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={cn("mt-7 rounded-2xl border p-5", cores[r.tom])}
            >
              <p className="text-xl font-medium text-white">{r.titulo}</p>
              <p className="mt-2 text-pretty leading-relaxed text-gelo/85">{r.texto}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {r.tom === "sim" && (
                  <Link href="/orcamento?servico=erp-e-software-de-gestao" className="inline-flex items-center gap-2 rounded-full bg-eletrico px-6 py-3 font-medium text-white">
                    Preparar a minha empresa
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                )}
                <button type="button" onClick={() => { setRegime(null); setGrande(null); }} className="inline-flex items-center gap-2 text-sm text-gelo/75 hover:text-white">
                  <RotateCcw className="size-3.5" aria-hidden />
                  Recomeçar
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="mt-6 text-sm text-bruma">Resultado indicativo, com base no calendário divulgado pela AGT. Confirme o seu caso com o seu contabilista.</p>
    </div>
  );
}
