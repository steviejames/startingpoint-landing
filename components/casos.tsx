"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Check, Newspaper, Share2 } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { casos, type Caso } from "@/lib/casos";
import { icones } from "./icones-caso";
import { cn } from "@/lib/utils";
import { FeixeBorda, Pausa } from "./pausa";

/* Sentinela não tem página pública e o painel real mostra dados de clientes.
   Em vez de uma captura, um desenho do que o painel faz, com exemplos inventados. */
const mencoes = [
  { icone: Newspaper, fonte: "Portal noticioso", texto: "Notícia sobre a organização", risco: 12, nivel: "Baixo", cor: "#4f9d5d" },
  { icone: Share2, fonte: "Rede social", texto: "Publicação com alegação por confirmar", risco: 78, nivel: "Alto", cor: "#c04336" },
  { icone: Newspaper, fonte: "Portal noticioso", texto: "Entrevista citada fora de contexto", risco: 41, nivel: "Médio", cor: "#c2872c" },
  { icone: Share2, fonte: "Rede social", texto: "Comentário partilhado em grupos", risco: 23, nivel: "Baixo", cor: "#4f9d5d" },
];

/* avança de passo em passo enquanto a ilustração está à vista */
function useCiclo(total: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { amount: 0.4 });
  const [passo, setPasso] = useState(0);
  useEffect(() => {
    if (!visivel) return;
    const id = setInterval(() => setPasso((a) => (a + 1) % total), ms);
    return () => clearInterval(id);
  }, [visivel, total, ms]);
  return { ref, passo };
}

function IlustracaoSentinela() {
  const { ref, passo: activa } = useCiclo(mencoes.length, 1700);

  return (
    <div ref={ref} className="flex h-full flex-col gap-2 p-4 md:gap-2.5 md:p-5">
      <div className="flex items-center justify-between text-xs text-bruma">
        <span className="font-medium text-gelo">Menções de hoje</span>
        <span className="rounded-full border border-white/10 px-2 py-0.5">Ilustração</span>
      </div>
      {mencoes.map((m, i) => {
        const on = i === activa;
        return (
          <div
            key={m.texto}
            className={cn(
              "flex flex-1 items-center gap-3 rounded-xl border px-3 transition-colors duration-500 md:px-4",
              on ? "border-white/25 bg-white/[0.07]" : "border-white/10 bg-white/[0.03]"
            )}
          >
            <m.icone className={cn("size-4 shrink-0 transition-colors duration-500 md:size-5", on ? "text-white" : "text-bruma")} aria-hidden />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs text-gelo md:text-sm">{m.texto}</div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.span
                    className="block h-full rounded-full"
                    style={{ backgroundColor: m.cor }}
                    animate={{ width: on ? `${m.risco}%` : "8%" }}
                    transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </span>
                <span className="w-6 text-right font-mono text-[0.7rem] tabular-nums text-gelo">{m.risco}</span>
              </div>
            </div>
            <span className="hidden w-[5.5rem] shrink-0 rounded-full border px-2 py-0.5 text-center text-[0.7rem] sm:block" style={{ borderColor: `${m.cor}66`, color: m.cor }}>
              {on && m.nivel === "Alto" ? "Alerta enviado" : `Risco ${m.nivel.toLowerCase()}`}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* Gestão de condomínios: o sistema corre dentro do cliente e não tem página
   pública. Desenho das quotas do mês, com fracções inventadas. */
const fraccoes = ["Bloco A · 101", "Bloco A · 204", "Bloco B · 302", "Bloco C · 110"];
const ESTADOS = [
  { nome: "Por pagar", cor: "#c2872c" },
  { nome: "Comprovativo recebido", cor: "#5ee7ff" },
  { nome: "Quota paga", cor: "#22c97a" },
];

function IlustracaoCondominio() {
  // cada fracção avança um estado de cada vez, umas à frente das outras
  const { ref, passo } = useCiclo(fraccoes.length + ESTADOS.length + 1, 1200);
  const estadoDe = (i: number) => Math.max(0, Math.min(ESTADOS.length - 1, passo - i));
  const pagas = fraccoes.filter((_, i) => estadoDe(i) === ESTADOS.length - 1).length;

  return (
    <div ref={ref} className="flex h-full flex-col gap-2 p-4 md:gap-2.5 md:p-5">
      <div className="flex items-center justify-between text-xs text-bruma">
        <span className="font-medium text-gelo">Quotas do mês</span>
        <span className="rounded-full border border-white/10 px-2 py-0.5">Ilustração</span>
      </div>
      {fraccoes.map((f, i) => {
        const e = ESTADOS[estadoDe(i)];
        return (
          <div key={f} className="flex flex-1 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 md:px-4">
            <span className="truncate font-mono text-xs text-gelo md:text-sm">{f}</span>
            <span
              className="flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.7rem] transition-colors duration-500 md:text-xs"
              style={{ borderColor: `${e.cor}66`, color: e.cor }}
            >
              {e.nome === "Quota paga" && <Check className="size-3" aria-hidden />}
              {e.nome}
            </span>
          </div>
        );
      })}
      <div className="flex items-center gap-3 pt-1 text-xs text-bruma">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.span
            className="block h-full rounded-full bg-sinal"
            animate={{ width: `${(pagas / fraccoes.length) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
          />
        </span>
        <span className="w-16 text-right tabular-nums">{pagas} de {fraccoes.length} pagas</span>
      </div>
    </div>
  );
}

function CartaoCaso({ caso, invertido }: { caso: Caso; invertido: boolean }) {
  const alvo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  // o site desliza dentro da moldura até ao fim da captura (a moldura é 16:11)
  const altura = caso.alturaCaptura ?? 2700;
  const fim = Math.max(0, (1 - 11 / 16 / (altura / 1440)) * 100);
  const deslize = useTransform(p, [0.48, 0.95], ["0%", `-${fim.toFixed(1)}%`]);
  const rodaY = useTransform(p, [0.1, 0.45], [invertido ? 14 : -14, 0]);
  const rodaX = useTransform(p, [0.1, 0.45], [8, 0]);
  const IconePrincipal = icones[caso.entregas[0].icone];

  return (
    <div
      id={caso.id}
      ref={alvo}
      style={{ "--acento": caso.acento, "--acento-claro": caso.acentoClaro } as React.CSSProperties}
      className="relative grid scroll-mt-28 items-center gap-12 lg:grid-cols-2"
    >
      <div
        className={cn(
          "pointer-events-none absolute top-1/4 size-[420px] rounded-full bg-(--acento) opacity-10 blur-[130px]",
          invertido ? "right-[-12%]" : "left-[-12%]"
        )}
        aria-hidden
      />

      <BlurFade inView delay={0.1} className={cn("relative", invertido && "lg:order-2")}>
        <div className="flex items-center gap-4">
          {caso.logo ? (
            <span
              className={cn(
                "flex h-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_0_40px_-8px_var(--acento)]",
                caso.logoForma === "largo" ? "w-36 px-3" : "w-16",
                caso.logoForma === "cheio" ? "p-0" : "p-2"
              )}
            >
              <Image
                src={caso.logo}
                alt=""
                width={caso.logoDim?.[0] ?? 600}
                height={caso.logoDim?.[1] ?? 600}
                unoptimized={caso.logo.endsWith(".svg")}
                className="h-auto w-full"
              />
            </span>
          ) : (
            <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-(--acento) text-white shadow-[0_0_40px_-8px_var(--acento)]">
              <IconePrincipal className="size-8" aria-hidden />
            </span>
          )}
          <div>
            <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">{caso.nome}</h3>
            <p className="text-bruma">{caso.tipo}</p>
          </div>
        </div>

        <p className="mt-6 max-w-md text-pretty text-lg text-gelo/85">{caso.resumo}</p>

        <ul className="mt-7 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {caso.entregas.map((e, i) => {
            const Icone = icones[e.icone];
            return (
              <motion.li
                key={e.nome}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12 }}
                className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white"
              >
                <Icone className="size-5 shrink-0 text-(--acento-claro)" aria-hidden />
                <span className="text-sm">{e.nome}</span>
              </motion.li>
            );
          })}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {caso.modulos.map((m, i) => (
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

        {caso.href && (
          <a
            href={caso.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-gelo transition-colors hover:border-(--acento-claro) hover:bg-white/5"
          >
            {caso.accao ?? "Visitar o site"}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        )}
      </BlurFade>

      <div className={cn("relative [perspective:1400px]", invertido && "lg:order-1")}>
        <motion.div
          style={{ rotateY: rodaY, rotateX: rodaX }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d] shadow-[0_40px_120px_-30px_var(--acento)]"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
            </div>
            <span className="mx-auto rounded-full bg-white/5 px-4 py-1 text-xs text-bruma">{caso.nome}</span>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden">
            {caso.captura ? (
              <motion.div style={{ y: deslize }} className="absolute inset-x-0 top-0">
                <Image
                  src={caso.captura}
                  alt={caso.alt ?? ""}
                  width={1440}
                  height={altura}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </motion.div>
            ) : (
              <>
                {caso.ilustracao === "sentinela" && <IlustracaoSentinela />}
                {caso.ilustracao === "condominio" && <IlustracaoCondominio />}
              </>
            )}
          </div>
          <FeixeBorda size={160} duration={7} colorFrom={caso.acentoClaro} colorTo={caso.acento} borderWidth={1.5} />
        </motion.div>
      </div>
    </div>
  );
}

/* Lista de casos, alternando o lado. Cada caso só anima enquanto está à vista. */
export function ListaCasos({ soDestaques = false }: { soDestaques?: boolean }) {
  const lista = soDestaques ? casos.filter((c) => c.destaque) : casos;
  return (
    <div className="flex flex-col gap-28 md:gap-36">
      {lista.map((c, i) => (
        <Pausa key={c.id}>
          <CartaoCaso caso={c} invertido={i % 2 === 1} />
        </Pausa>
      ))}
    </div>
  );
}
