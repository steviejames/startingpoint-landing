"use client";
import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { BlurFade } from "@/components/ui/blur-fade";

const passos = [
  { titulo: "Conversa", texto: "Percebemos o problema." },
  { titulo: "Proposta", texto: "Âmbito, prazo e preço por escrito." },
  { titulo: "Construção", texto: "Vê o progresso todas as semanas." },
  { titulo: "Arranque", texto: "Pomos no ar e continuamos consigo." },
];

function Passo({ i, progresso, titulo, texto }: { i: number; progresso: MotionValue<number>; titulo: string; texto: string }) {
  const inicio = i / passos.length;
  const luz = useTransform(progresso, [inicio - 0.05, inicio + 0.08], [0, 1]);
  const opacidade = useTransform(luz, [0, 1], [0.35, 1]);
  const escala = useTransform(luz, [0, 1], [0.85, 1]);
  const brilho = useTransform(luz, (v) => `0 0 ${36 * v}px ${4 * v}px rgb(47 91 255 / ${0.85 * v})`);
  const fundo = useTransform(luz, [0, 1], ["#0a1026", "#2f5bff"]);

  return (
    <motion.li style={{ opacity: opacidade }} className="relative flex gap-5 md:block">
      <motion.span
        style={{ scale: escala, boxShadow: brilho, backgroundColor: fundo }}
        className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-white"
      >
        {i + 1}
      </motion.span>
      <div>
        <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:mt-7">{titulo}</h3>
        <p className="mt-2 text-pretty text-bruma">{texto}</p>
      </div>
    </motion.li>
  );
}

export function Metodo() {
  const alvo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start 0.85", "end 0.55"] });
  const progresso = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="metodo" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Da ideia <span className="texto-feixe">ao ar.</span>
          </h2>
        </BlurFade>

        <div ref={alvo} className="relative mt-16">
          {/* linha: horizontal no computador, vertical no telemóvel */}
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 md:left-0 md:top-6 md:h-px md:w-full" aria-hidden />
          <motion.div
            style={{ scaleX: progresso }}
            className="absolute left-0 top-6 hidden h-px w-full origin-left bg-gradient-to-r from-eletrico via-ciano to-eletrico shadow-[0_0_14px_rgb(94_231_255/0.9)] md:block"
            aria-hidden
          />
          <motion.div
            style={{ scaleY: progresso }}
            className="absolute left-6 top-0 h-full w-px origin-top bg-gradient-to-b from-eletrico via-ciano to-eletrico shadow-[0_0_14px_rgb(94_231_255/0.9)] md:hidden"
            aria-hidden
          />
          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {passos.map((p, i) => (
              <Passo key={p.titulo} i={i} progresso={progresso} {...p} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
