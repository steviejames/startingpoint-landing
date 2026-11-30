"use client";
import React from "react";
import Link from "next/link";
import type { COBEOptions } from "cobe";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Globe } from "@/components/ui/globe";
import { Particles } from "@/components/ui/particles";
import { WordRotate } from "@/components/ui/word-rotate";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";

// Luanda no centro quando a página abre
const GLOBO: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 4.25,
  theta: -1.2,
  dark: 1,
  diffuse: 1.6,
  mapSamples: 22000,
  mapBrightness: 9,
  baseColor: [0.16, 0.24, 0.62],
  markerColor: [0.37, 0.91, 1],
  glowColor: [0.18, 0.36, 1],
  markers: [
    { location: [-8.839, 13.289], size: 0.13 }, // Luanda
    { location: [-12.776, 15.739], size: 0.05 }, // Huambo
    { location: [-12.578, 13.405], size: 0.05 }, // Benguela
    { location: [38.722, -9.139], size: 0.04 }, // Lisboa
    { location: [23.129, 113.264], size: 0.04 }, // Guangzhou
  ],
};

const entrada = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] as const },
});

export const Hero = () => {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden pt-32 md:pt-40">
      <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_20%,transparent_100%)]" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-[-20%] h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-eletrico/30 blur-[140px]" aria-hidden />
      <Particles className="absolute inset-0" quantity={140} ease={70} color="#9db4ff" refresh />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center">
        <motion.div {...entrada(0.1)}>
          <Link
            href="/#servicos"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm backdrop-blur transition-colors hover:bg-white/10"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sinal opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-sinal" />
            </span>
            <AnimatedShinyText className="text-gelo/80">Estúdio de tecnologia em Luanda</AnimatedShinyText>
          </Link>
        </motion.div>

        <motion.h1
          {...entrada(0.25)}
          className="mt-8 text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.5rem]"
        >
          Tecnologia que{" "}
          <WordRotate
            words={["vende.", "factura.", "escala.", "não pára."]}
            duration={2200}
            className="texto-feixe pb-2"
          />
        </motion.h1>

        <motion.p {...entrada(0.45)} className="mt-4 max-w-xl text-pretty text-lg text-bruma md:text-xl">
          Desenvolvimento de software, apps, pagamentos e infraestrutura para empresas em Angola.
        </motion.p>

        <motion.div {...entrada(0.6)} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <ShimmerButton
            onClick={() => document.getElementById("contacto")?.scrollIntoView()}
            background="#2f5bff"
            shimmerColor="#5ee7ff"
            shimmerSize="0.1em"
            className="px-8 py-4 text-base font-medium shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)]"
          >
            Falar connosco
          </ShimmerButton>
          <Link
            href="/#servicos"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Ver serviços
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative mt-12 h-[320px] w-full flex-1 md:mt-10 md:h-[400px]"
      >
        <div className="absolute left-1/2 top-[-4%] aspect-square w-[min(1000px,170vw)] -translate-x-1/2">
          <Globe config={GLOBO} className="max-w-none" />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-noite to-transparent" aria-hidden />
      </motion.div>
    </section>
  );
};
