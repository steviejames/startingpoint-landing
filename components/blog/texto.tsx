import React from "react";
import Link from "next/link";

/* Texto corrido com **negrito** e [ligações](destino). */
export function Texto({ children }: { children: string }) {
  const partes = children.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).filter(Boolean);
  return (
    <>
      {partes.map((parte, i) => {
        const negrito = parte.match(/^\*\*(.+?)\*\*$/);
        if (negrito) return <strong key={i} className="font-medium text-white">{negrito[1]}</strong>;
        const ligacao = parte.match(/^\[(.+?)\]\((.+?)\)$/);
        if (ligacao) {
          const classe = "text-white underline decoration-ciano/60 underline-offset-4 hover:decoration-ciano";
          return ligacao[2].startsWith("/") ? (
            <Link key={i} href={ligacao[2]} className={classe}>{ligacao[1]}</Link>
          ) : (
            <a key={i} href={ligacao[2]} target="_blank" rel="noopener noreferrer" className={classe}>{ligacao[1]}</a>
          );
        }
        return <React.Fragment key={i}>{parte}</React.Fragment>;
      })}
    </>
  );
}
