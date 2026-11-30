import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { DemoAgente } from "./demos";

/* Atendimento e agentes de IA são da Sanjila, não da Starting Point:
   o bloco tem cor própria (violeta) para a separação ficar à vista. */
export function Sanjila() {
  return (
    <BlurFade inView className="mt-4">
      <a
        href="https://www.sanjila.ao"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative grid items-center gap-8 overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-950/50 via-noite-2 to-noite-2 p-6 md:grid-cols-[1.2fr_1fr] md:p-9"
      >
        <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-violet-600/25 blur-[90px]" aria-hidden />
        <div className="relative">
          <div className="flex items-center gap-3 text-sm text-violet-200/80">
            <span
              aria-hidden
              className="block size-9 bg-violet-200"
              style={{
                maskImage: "url('/partners/sanjila.png')",
                WebkitMaskImage: "url('/partners/sanjila.png')",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            />
            Do nosso ecossistema
          </div>
          <h3 className="mt-5 text-balance text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
            Atendimento e agentes de IA? Isso é com a Sanjila.
          </h3>
          <p className="mt-3 max-w-md text-pretty text-bruma">
            Atende os seus clientes por voz e por texto, 24 horas por dia.
          </p>
          <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 font-medium text-white transition-shadow group-hover:shadow-[0_0_34px_rgb(139_92_246/0.8)]">
            Conhecer a Sanjila
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </div>
        <div className="relative h-56 rounded-2xl border border-white/10 bg-black/30 p-5 [--color-eletrico:#8b5cf6]">
          <DemoAgente />
        </div>
        <BorderBeam size={140} duration={8} colorFrom="#c4b5fd" colorTo="#8b5cf6" borderWidth={1.5} />
      </a>
    </BlurFade>
  );
}
