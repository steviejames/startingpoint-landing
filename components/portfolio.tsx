"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, LayoutDashboard, MonitorSmartphone, Smartphone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";

const entregas = [
  { icone: MonitorSmartphone, nome: "Website público" },
  { icone: LayoutDashboard, nome: "Portal de gestão" },
  { icone: Smartphone, nome: "App Android e iOS" },
];

const modulos = [
  "Presenças por QR Code",
  "Mensalidades por Multicaixa",
  "Inscrição digital",
  "Graduações",
  "Loja",
  "Avisos por SMS e push",
];

export function Portfolio() {
  const alvo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  // o site desliza dentro da moldura e a moldura endireita-se à medida que se desce
  const deslize = useTransform(p, [0.48, 0.95], ["0%", "-62%"]);
  const rodaY = useTransform(p, [0.1, 0.45], [-14, 0]);
  const rodaX = useTransform(p, [0.1, 0.45], [8, 0]);

  return (
    <section id="portefolio" className="relative overflow-x-clip py-24 md:py-32">
      <div className="pointer-events-none absolute left-[-10%] top-1/4 size-[480px] rounded-full bg-red-600/10 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Feito <span className="texto-feixe">por nós.</span>
          </h2>
        </BlurFade>

        <div ref={alvo} className="mt-14 grid items-center gap-12 lg:grid-cols-[0.9fr_1.2fr]">
          <BlurFade inView delay={0.1}>
            <div className="flex items-center gap-4">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-white p-2 shadow-[0_0_40px_-8px_rgb(239_68_68/0.7)]">
                <Image src="/portfolio/kings-logo.png" alt="" width={719} height={630} className="h-auto w-full" />
              </span>
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">KINGS Jiu-Jítsu</h3>
                <p className="text-bruma">Rede de academias</p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-pretty text-lg text-gelo/85">
              A plataforma digital das academias: do site à app do aluno e do professor.
            </p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {entregas.map((e, i) => (
                <motion.li
                  key={e.nome}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white"
                >
                  <e.icone className="size-5 shrink-0 text-red-400" aria-hidden />
                  <span className="text-sm">{e.nome}</span>
                </motion.li>
              ))}
            </ul>

            <ul className="mt-5 flex flex-wrap gap-2">
              {modulos.map((m, i) => (
                <motion.li
                  key={m}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55 + i * 0.07 }}
                  className="rounded-full border border-white/10 px-3 py-1 text-sm text-bruma"
                >
                  {m}
                </motion.li>
              ))}
            </ul>

            <a
              href="https://www.kings.ao"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-gelo transition-colors hover:border-red-400/60 hover:bg-white/5"
            >
              Ver kings.ao
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </BlurFade>

          <div className="[perspective:1400px]">
            <motion.div
              style={{ rotateY: rodaY, rotateX: rodaX }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d] shadow-[0_40px_120px_-30px_rgb(239_68_68/0.45)]"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                </div>
                <span className="mx-auto rounded-full bg-white/5 px-4 py-1 font-mono text-xs text-bruma">kings.ao</span>
              </div>
              <div className="relative aspect-[16/11] overflow-hidden">
                <motion.div style={{ y: deslize }} className="absolute inset-x-0 top-0">
                  <Image
                    src="/portfolio/kings-site.jpg"
                    alt="Página inicial do site da KINGS Jiu-Jítsu"
                    width={1440}
                    height={2700}
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className="h-auto w-full"
                  />
                </motion.div>
              </div>
              <BorderBeam size={160} duration={7} colorFrom="#f87171" colorTo="#dc2626" borderWidth={1.5} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
