import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { Ripple } from "@/components/ui/ripple";
import { BlurFade } from "@/components/ui/blur-fade";

type Item = { nome: string; href: string; logo: string; mascara?: boolean };

const itens: Item[] = [
  { nome: "Sanjila", href: "https://www.sanjila.ao", logo: "/partners/sanjila.png", mascara: true },
  { nome: "China Express", href: "https://chinaexpress.ao", logo: "/partners/china.png" },
  { nome: "Convite Digital", href: "https://convitedigital.ao", logo: "/partners/convite.png" },
  { nome: "Sky Business Hub", href: "https://sbhub.ao", logo: "/partners/sbhub.png" },
  { nome: "Morada Certa", href: "https://www.instagram.com/moradacerta.ao/", logo: "/partners/morada.png" },
];

function Logo({ it }: { it: Item }) {
  return (
    <a
      href={it.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={it.nome}
      className="flex size-full items-center justify-center rounded-full border border-white/10 bg-noite-2 p-3 shadow-[0_0_30px_-8px_rgb(47_91_255/0.8)] transition-transform hover:scale-110 hover:border-ciano/60"
    >
      {it.mascara ? (
        <span
          className="block size-full bg-white"
          style={{
            maskImage: `url('${it.logo}')`,
            WebkitMaskImage: `url('${it.logo}')`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      ) : (
        <Image src={it.logo} alt="" width={160} height={80} className="max-h-full w-full object-contain brightness-0 invert" />
      )}
    </a>
  );
}

export function Ecosystem() {
  return (
    <section id="ecossistema" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            À nossa <span className="texto-feixe">volta.</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg text-bruma">
            Empresas e produtos que construímos ou que correm sobre a nossa tecnologia.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {itens.map((it) => (
              <li key={it.nome}>
                <a
                  href={it.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-gelo/85 transition-colors hover:border-ciano/50 hover:text-white"
                >
                  {it.nome}
                  <ArrowUpRight className="size-4 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </BlurFade>

        <div className="relative mx-auto flex h-[420px] w-full max-w-[520px] items-center justify-center md:h-[520px]">
          <Ripple mainCircleSize={140} mainCircleOpacity={0.18} numCircles={6} />
          <div className="relative z-10 flex size-24 items-center justify-center rounded-[1.75rem] border border-white/15 bg-noite-2 shadow-[0_0_80px_-6px_rgb(47_91_255/0.95)] md:size-28">
            <Image src="/logo-symbol.png" alt="Starting Point" width={117} height={150} className="logo-claro h-12 w-auto md:h-14" />
          </div>
          <OrbitingCircles radius={115} iconSize={72} duration={26} className="max-md:hidden">
            {itens.slice(0, 2).map((it) => <Logo key={it.nome} it={it} />)}
          </OrbitingCircles>
          <OrbitingCircles radius={200} iconSize={84} duration={38} reverse className="max-md:hidden">
            {itens.slice(2).map((it) => <Logo key={it.nome} it={it} />)}
          </OrbitingCircles>
          <OrbitingCircles radius={88} iconSize={56} duration={26} path={false} className="md:hidden">
            {itens.slice(0, 2).map((it) => <Logo key={it.nome} it={it} />)}
          </OrbitingCircles>
          <OrbitingCircles radius={156} iconSize={62} duration={38} reverse path={false} className="md:hidden">
            {itens.slice(2).map((it) => <Logo key={it.nome} it={it} />)}
          </OrbitingCircles>
        </div>
      </div>
    </section>
  );
}
