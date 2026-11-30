"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy } from "lucide-react";
import { Meteors } from "@/components/ui/meteors";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { BlurFade } from "@/components/ui/blur-fade";
import { servicos } from "@/lib/servicos";

const EMAIL = "geral@startingpoint.ao";

export const Footer = ({ hideCTA = false }: { hideCTA?: boolean }) => {
  const router = useRouter();
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div className="bg-noite text-gelo">
      {!hideCTA && (
        <section id="contacto" className="relative overflow-hidden py-32 md:py-44">
          <div className="grelha-fina pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_10%,transparent_100%)]" aria-hidden />
          <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(transparent,#000_30%,#000_75%,transparent)]" aria-hidden>
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[760px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-eletrico/35 blur-[110px]" />
            <Meteors number={18} />
          </div>

          <BlurFade inView className="relative mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
            <h2 className="text-balance text-6xl font-semibold leading-[0.98] tracking-[-0.045em] text-white md:text-8xl">
              Vamos <span className="texto-feixe">construir?</span>
            </h2>
            <p className="mt-6 max-w-md text-pretty text-lg text-bruma">Conte-nos o que a sua empresa precisa.</p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ShimmerButton
                onClick={() => router.push("/orcamento")}
                background="#2f5bff"
                shimmerColor="#5ee7ff"
                shimmerSize="0.1em"
                className="px-8 py-4 text-base font-medium shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)]"
              >
                Pedir orçamento
              </ShimmerButton>
              <button
                onClick={copiar}
                className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 text-gelo/85 transition-colors hover:border-white/40 hover:bg-white/5"
              >
                {copiado ? <Check className="size-4 text-sinal" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                <span aria-live="polite">{copiado ? "Email copiado" : EMAIL}</span>
              </button>
            </div>
          </BlurFade>
        </section>
      )}

      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-12 text-sm text-bruma md:px-8">
          <nav aria-label="Serviços" className="flex flex-wrap gap-x-7 gap-y-3">
            {servicos.map((sv) => (
              <Link key={sv.slug} href={`/servicos/${sv.slug}`} className="hover:text-white">
                {sv.titulo}
              </Link>
            ))}
          </nav>
          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2.5">
              <Image src="/logo-symbol.png" alt="" width={117} height={150} className="logo-claro h-6 w-auto" />
              <span>© {new Date().getFullYear()} Starting Point Technology Solutions. Luanda, Angola.</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/sobre" className="hover:text-white">Sobre</Link>
              <Link href="/portefolio" className="hover:text-white">Portefólio</Link>
              <Link href="/blog" className="hover:text-white">Blog</Link>
              <Link href="/jobs" className="hover:text-white">Vagas</Link>
              <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
