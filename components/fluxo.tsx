"use client";
import React, { forwardRef, useRef } from "react";
import Image from "next/image";
import { BarChart3, CreditCard, Globe2, LayoutDashboard, Mail, Receipt, Server, Smartphone } from "lucide-react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { FeixeBorda, useEmVista } from "./pausa";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

const No = forwardRef<HTMLDivElement, { icone: React.ElementType; nome: string; invertido?: boolean }>(
  ({ icone: Icone, nome, invertido }, ref) => (
    <div className={cn("z-10 flex items-center gap-3", invertido && "flex-row-reverse")}>
      <div
        ref={ref}
        className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-noite-2 shadow-[0_0_24px_-6px_rgb(47_91_255/0.7)] md:size-14"
      >
        <Icone className="size-5 text-gelo md:size-6" aria-hidden />
      </div>
      <span className="hidden text-sm text-bruma lg:block">{nome}</span>
    </div>
  )
);
No.displayName = "No";

export function Fluxo() {
  const emVista = useEmVista();
  const caixa = useRef<HTMLDivElement>(null);
  const centro = useRef<HTMLDivElement>(null);
  const e1 = useRef<HTMLDivElement>(null);
  const e2 = useRef<HTMLDivElement>(null);
  const e3 = useRef<HTMLDivElement>(null);
  const e4 = useRef<HTMLDivElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);
  const s3 = useRef<HTMLDivElement>(null);
  const s4 = useRef<HTMLDivElement>(null);

  const feixe = {
    containerRef: caixa,
    toRef: centro,
    duration: 3.2,
    pathColor: "#5b6cff",
    pathOpacity: 0.18,
  };
  const entra = { ...feixe, gradientStartColor: "#5ee7ff", gradientStopColor: "#2f5bff" };
  const sai = { ...feixe, reverse: true, gradientStartColor: "#2f5bff", gradientStopColor: "#5ee7ff" };

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView className="text-center">
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Feito à <span className="texto-feixe">sua medida.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-pretty text-lg text-bruma">
            Ligamos o site, a app, os pagamentos e a facturação do seu negócio num só sistema. Tudo começa com um orçamento.
          </p>
        </BlurFade>

        <div
          ref={caixa}
          className="relative mx-auto mt-16 flex h-[360px] max-w-4xl items-center justify-between md:h-[420px]"
        >
          <div className="flex h-full flex-col justify-between py-2">
            <No ref={e1} icone={Globe2} nome="Site" />
            <No ref={e2} icone={Smartphone} nome="App" />
            <No ref={e3} icone={CreditCard} nome="Multicaixa Express" />
            <No ref={e4} icone={Mail} nome="Email" />
          </div>

          <div
            ref={centro}
            className="relative z-10 flex size-28 items-center justify-center rounded-[2rem] border border-white/15 bg-noite-2 shadow-[0_0_90px_-10px_rgb(47_91_255/0.9)] md:size-36"
          >
            <Image src="/logo-symbol.png" alt="Starting Point" width={117} height={150} className="logo-claro h-14 w-auto md:h-20" />
            <FeixeBorda size={90} duration={5} colorFrom="#5ee7ff" colorTo="#2f5bff" borderWidth={2} />
          </div>

          <div className="flex h-full flex-col items-end justify-between py-2">
            <No ref={s1} icone={Receipt} nome="Factura" invertido />
            <No ref={s2} icone={LayoutDashboard} nome="Painel de gestão" invertido />
            <No ref={s3} icone={BarChart3} nome="Relatórios" invertido />
            <No ref={s4} icone={Server} nome="Servidor" invertido />
          </div>

          {emVista && (
            <>
              <AnimatedBeam {...entra} fromRef={e1} curvature={-70} delay={0} />
              <AnimatedBeam {...entra} fromRef={e2} curvature={-22} delay={0.45} />
              <AnimatedBeam {...entra} fromRef={e3} curvature={22} delay={0.9} />
              <AnimatedBeam {...entra} fromRef={e4} curvature={70} delay={1.35} />
              <AnimatedBeam {...sai} fromRef={s1} curvature={-70} delay={1.4} />
              <AnimatedBeam {...sai} fromRef={s2} curvature={-22} delay={1.85} />
              <AnimatedBeam {...sai} fromRef={s3} curvature={22} delay={2.3} />
              <AnimatedBeam {...sai} fromRef={s4} curvature={70} delay={2.75} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
