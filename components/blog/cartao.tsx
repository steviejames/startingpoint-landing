import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dataPorExtenso, minutosDeLeitura, type Artigo } from "@/lib/blog";

export function CartaoArtigo({ artigo, nivel = "h2" }: { artigo: Artigo; nivel?: "h2" | "h3" }) {
  const Titulo = nivel;
  return (
    <article className="group relative rounded-3xl border border-white/10 bg-noite-2 p-7 transition-colors hover:border-ciano/40 md:p-9">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-bruma">
        <time dateTime={artigo.publicado}>{dataPorExtenso(artigo.publicado)}</time>
        <span>{minutosDeLeitura(artigo)} min de leitura</span>
      </div>
      <Titulo className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-[-0.025em] text-white md:text-3xl">
        <Link href={`/blog/${artigo.slug}`} className="after:absolute after:inset-0">
          {artigo.titulo}
        </Link>
      </Titulo>
      <p className="mt-4 max-w-3xl text-pretty leading-relaxed text-gelo/75">{artigo.descricao}</p>
      <div className="mt-6 flex items-end justify-between gap-4">
        <ul className="flex flex-wrap gap-2">
          {artigo.temas.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-sm text-bruma">{t}</li>
          ))}
        </ul>
        <ArrowUpRight className="size-5 shrink-0 text-bruma transition-colors group-hover:text-ciano" aria-hidden />
      </div>
    </article>
  );
}
