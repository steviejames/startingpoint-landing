import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { CartaoArtigo } from "@/components/blog/cartao";
import { artigosPorData } from "@/lib/blog";

/* Página inicial: os artigos mais recentes do blog */
export function DoBlog() {
  const recentes = artigosPorData().slice(0, 2);
  if (recentes.length === 0) return null;
  return (
    <section id="blog" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <BlurFade inView className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-7xl">
            Do nosso <span className="texto-feixe">blog.</span>
          </h2>
          <Link href="/blog" className="group flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5">
            Ver todos os artigos
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </BlurFade>
        <BlurFade inView delay={0.1} className="mt-12 flex flex-col gap-5">
          {recentes.map((a) => <CartaoArtigo key={a.slug} artigo={a} nivel="h3" />)}
        </BlurFade>
      </div>
    </section>
  );
}
