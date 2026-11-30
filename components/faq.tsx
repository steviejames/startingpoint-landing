"use client";
import React, { useState } from "react";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import type { Pergunta } from "@/lib/servicos";
import { cn } from "@/lib/utils";

export function Faq({ itens }: { itens: Pergunta[] }) {
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <ul className="border-t border-white/10">
      {itens.map((it, i) => {
        const aberto = aberta === i;
        return (
          <li key={it.p} className="border-b border-white/10">
            <h3>
              <button
                onClick={() => setAberta(aberto ? null : i)}
                aria-expanded={aberto}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium text-white md:text-xl"
              >
                {it.p}
                <span
                  aria-hidden
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all",
                    aberto ? "rotate-45 border-eletrico bg-eletrico text-white" : "border-white/20 text-bruma group-hover:border-white/50"
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            {/* a resposta fica sempre no HTML, para os motores de busca a lerem */}
            <motion.div
              initial={false}
              animate={{ height: aberto ? "auto" : 0, opacity: aberto ? 1 : 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-6 text-pretty leading-relaxed text-gelo/70">{it.r}</p>
            </motion.div>
          </li>
        );
      })}
    </ul>
  );
}
