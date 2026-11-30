"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { WordRotate } from "@/components/ui/word-rotate";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { HeroGlobo, HeroParticulas } from "./hero-fundo";

export const Hero = () => {
  const router = useRouter();
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden pt-32 md:pt-40">
      <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_20%,transparent_100%)]" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-[-20%] h-[640px] w-[900px] -translate-x-1/2 rounded-full bg-eletrico/30 blur-[140px]" aria-hidden />
      <HeroParticulas />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center">
        {/* o título principal junta a frase que as pessoas pesquisam e a frase da marca */}
        <h1 className="flex flex-col items-center">
          <span className="entra-suave inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-normal tracking-normal backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sinal opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-sinal" />
            </span>
            <AnimatedShinyText className="text-gelo/80">Desenvolvimento de software em Angola</AnimatedShinyText>
          </span>
          <span className="entra mt-8 block text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl lg:text-[6.5rem]">
            Tecnologia que{" "}
            <WordRotate words={["vende.", "factura.", "escala.", "não pára."]} duration={2200} className="texto-feixe pb-2" />
          </span>
        </h1>

        <p className="entra mt-4 max-w-xl text-pretty text-lg text-bruma [animation-delay:80ms] md:text-xl">
          Software à medida, apps, sites, pagamentos e infraestrutura para empresas em Angola.
        </p>

        <div className="entra-suave mt-10 flex flex-wrap items-center justify-center gap-4 [animation-delay:200ms]">
          <ShimmerButton
            onClick={() => router.push("/orcamento")}
            background="#2f5bff"
            shimmerColor="#5ee7ff"
            shimmerSize="0.1em"
            className="px-8 py-4 text-base font-medium shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)]"
          >
            Pedir orçamento
          </ShimmerButton>
          <Link
            href="/#servicos"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5"
          >
            Ver serviços
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="relative mt-12 h-[320px] w-full flex-1 md:mt-10 md:h-[400px]">
        <HeroGlobo />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-noite to-transparent" aria-hidden />
      </div>
    </section>
  );
};
