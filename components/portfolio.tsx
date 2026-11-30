import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { casos } from "@/lib/casos";
import { ListaCasos } from "./casos";

/* Página inicial: só os casos em destaque; o resto está em /portefolio */
export function Portfolio() {
  return (
    <section id="portefolio" className="relative overflow-x-clip py-24 md:py-32">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Feito <span className="texto-feixe">por nós.</span>
          </h2>
        </BlurFade>

        <div className="mt-14">
          <ListaCasos soDestaques />
        </div>

        <BlurFade inView className="mt-24 flex justify-center md:mt-28">
          <Link
            href="/portefolio"
            className="group flex items-center gap-3 rounded-full bg-eletrico py-4 pl-8 pr-6 font-medium text-white shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)] transition-shadow hover:shadow-[0_0_60px_-4px_rgb(47_91_255/1)]"
          >
            Ver portefólio completo
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-sm tabular-nums">{casos.length}</span>
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </BlurFade>
      </div>
    </section>
  );
}
