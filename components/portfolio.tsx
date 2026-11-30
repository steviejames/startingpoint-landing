"use client";
import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Calculator,
  CreditCard,
  DoorOpen,
  LayoutDashboard,
  Mail,
  MonitorSmartphone,
  School,
  ShoppingCart,
  Smartphone,
  UserRound,
  Users,
} from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { FeixeBorda } from "./pausa";
import { cn } from "@/lib/utils";

type Caso = {
  nome: string;
  tipo: string;
  resumo: string;
  entregas: { icone: React.ElementType; nome: string }[];
  modulos: string[];
  href?: string;
  dominio: string;
  logo: string;
  /** "largo": logótipo horizontal; "cheio": imagem quadrada que ocupa o quadro todo */
  logoForma?: "largo" | "cheio";
  /** largura e altura do ficheiro do logótipo (600 × 600 por omissão) */
  logoDim?: [number, number];
  /** captura do site público, com 1440 px de largura */
  captura: string;
  /** altura da captura em píxeis (2700 por omissão) */
  alturaCaptura?: number;
  alt: string;
  /* cor da marca do cliente: realça o caso sem sair do tema */
  acento: string;
  acentoClaro: string;
};

const casos: Caso[] = [
  {
    nome: "KINGS Jiu-Jítsu",
    tipo: "Rede de academias",
    resumo: "A plataforma digital das academias: do site à app do aluno e do professor.",
    entregas: [
      { icone: MonitorSmartphone, nome: "Website público" },
      { icone: LayoutDashboard, nome: "Portal de gestão" },
      { icone: Smartphone, nome: "App Android e iOS" },
    ],
    modulos: ["Presenças por QR Code", "Mensalidades por Multicaixa", "Inscrição digital", "Graduações", "Loja", "Avisos por SMS e push"],
    href: "https://www.kings.ao",
    dominio: "kings.ao",
    logo: "/portfolio/kings-logo.png",
    captura: "/portfolio/kings-site.jpg",
    alt: "Página inicial do site da KINGS Jiu-Jítsu",
    acento: "#dc2626",
    acentoClaro: "#f87171",
  },
  {
    nome: "China Express",
    tipo: "Importação da China para Angola",
    resumo: "A loja online onde se compra do stock ou se encomenda da China, com pagamento e rastreio.",
    entregas: [
      { icone: ShoppingCart, nome: "Loja online" },
      { icone: LayoutDashboard, nome: "Painel de gestão" },
      { icone: CreditCard, nome: "Pagamentos online" },
    ],
    modulos: ["Pedidos de importação com cotação", "Multicaixa Express e referência", "Rastreio de encomendas", "Gestão de stock", "Promoções", "Relatórios de vendas"],
    href: "https://www.chinaexpress.ao",
    dominio: "chinaexpress.ao",
    logo: "/portfolio/chinaexpress-logo.png",
    logoForma: "largo",
    logoDim: [501, 225],
    captura: "/portfolio/chinaexpress-site.jpg",
    alt: "Página inicial da loja online da China Express",
    acento: "#0e9ae6",
    acentoClaro: "#7dd3fc",
  },
  {
    nome: "Emana Saúde & Bem-Estar",
    tipo: "Clínica em Talatona, Luanda",
    resumo: "O site da clínica e o portal onde a equipa gere pacientes, médicos e serviços.",
    entregas: [
      { icone: MonitorSmartphone, nome: "Website da clínica" },
      { icone: LayoutDashboard, nome: "Portal de gestão" },
      { icone: UserRound, nome: "Área do paciente" },
    ],
    modulos: ["Pacientes", "Médicos e horários", "Serviços e especialidades", "Cartão de saúde", "Convites para a equipa", "Entrada com dois passos"],
    href: "https://www.maissaude.ao",
    dominio: "maissaude.ao",
    logo: "/portfolio/emana-logo.png",
    captura: "/portfolio/emana-site.jpg",
    alt: "Página inicial do site da clínica Emana",
    acento: "#a0584a",
    acentoClaro: "#e0a898",
  },
  {
    nome: "CrediNova",
    tipo: "Microcrédito",
    resumo: "O site onde se simula e pede um crédito em um minuto, e o email da equipa.",
    entregas: [
      { icone: MonitorSmartphone, nome: "Website institucional" },
      { icone: Calculator, nome: "Simulador de crédito" },
      { icone: Mail, nome: "Email profissional" },
    ],
    modulos: ["Pedido de crédito em 1 minuto", "Produtos de crédito", "Contacto por WhatsApp", "Caixas @credinova.ao"],
    href: "https://www.credinova.ao",
    dominio: "credinova.ao",
    logo: "/portfolio/credinova-logo.svg",
    logoForma: "largo",
    logoDim: [2932, 788],
    captura: "/portfolio/credinova-site.jpg",
    alt: "Página inicial do site da CrediNova",
    acento: "#ea6a12",
    acentoClaro: "#fdba74",
  },
  {
    nome: "GesColar",
    tipo: "Produto nosso para escolas",
    resumo: "Gestão escolar feita para Angola: o dia inteiro da escola, da portaria à pauta.",
    entregas: [
      { icone: School, nome: "Plataforma para escolas" },
      { icone: Users, nome: "Portal do encarregado" },
      { icone: DoorOpen, nome: "Portaria com QR" },
    ],
    modulos: ["Propinas por Multicaixa Express e Unitel Money", "Recibo na hora", "Turmas e horários", "Pautas", "Um menu por papel"],
    href: "https://gescolar.startingpoint.ao",
    dominio: "gescolar.startingpoint.ao",
    logo: "/portfolio/gescolar-logo.png",
    logoForma: "cheio",
    captura: "/portfolio/gescolar-site.jpg",
    alturaCaptura: 2121,
    alt: "Página inicial da GesColar",
    acento: "#eab308",
    acentoClaro: "#fde047",
  },
];

function CartaoCaso({ caso, invertido }: { caso: Caso; invertido: boolean }) {
  const alvo = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: alvo, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  // o site desliza dentro da moldura até ao fim da captura (a moldura é 16:11)
  const altura = caso.alturaCaptura ?? 2700;
  const fim = (1 - 11 / 16 / (altura / 1440)) * 100;
  const deslize = useTransform(p, [0.48, 0.95], ["0%", `-${fim.toFixed(1)}%`]);
  const rodaY = useTransform(p, [0.1, 0.45], [invertido ? 14 : -14, 0]);
  const rodaX = useTransform(p, [0.1, 0.45], [8, 0]);

  return (
    <div
      ref={alvo}
      style={{ "--acento": caso.acento, "--acento-claro": caso.acentoClaro } as React.CSSProperties}
      className="relative grid items-center gap-12 lg:grid-cols-2"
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
          <div>
            <h3 className="text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">{caso.nome}</h3>
            <p className="text-bruma">{caso.tipo}</p>
          </div>
        </div>

        <p className="mt-6 max-w-md text-pretty text-lg text-gelo/85">{caso.resumo}</p>

        <ul className="mt-7 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {caso.entregas.map((e, i) => (
            <motion.li
              key={e.nome}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.12 }}
              className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white"
            >
              <e.icone className="size-5 shrink-0 text-(--acento-claro)" aria-hidden />
              <span className="text-sm">{e.nome}</span>
            </motion.li>
          ))}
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
            Ver {caso.dominio}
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
            <span className="mx-auto rounded-full bg-white/5 px-4 py-1 font-mono text-xs text-bruma">{caso.dominio}</span>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden">
            <motion.div style={{ y: deslize }} className="absolute inset-x-0 top-0">
              <Image
                src={caso.captura}
                alt={caso.alt}
                width={1440}
                height={altura}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </motion.div>
          </div>
          <FeixeBorda size={160} duration={7} colorFrom={caso.acentoClaro} colorTo={caso.acento} borderWidth={1.5} />
        </motion.div>
      </div>
    </div>
  );
}

export function Portfolio() {
  return (
    <section id="portefolio" className="relative overflow-x-clip py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Feito <span className="texto-feixe">por nós.</span>
          </h2>
        </BlurFade>

        <div className="mt-14 flex flex-col gap-28 md:gap-36">
          {casos.map((c, i) => (
            <CartaoCaso key={c.nome} caso={c} invertido={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
