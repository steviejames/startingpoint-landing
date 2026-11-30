const passos = [
  { titulo: "Conversa", texto: "Percebemos o que a sua equipa faz hoje e o que quer mudar." },
  { titulo: "Proposta", texto: "Recebe por escrito o âmbito, o prazo e o preço." },
  { titulo: "Construção", texto: "Mostramos o progresso todas as semanas, para testar cedo." },
  { titulo: "Arranque", texto: "Pomos no ar, formamos a equipa e continuamos a manter." },
];

/* Os quatro passos do trabalho, em versão estática para páginas de texto */
export function Passos() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {passos.map((p, i) => (
        <li key={p.titulo} className="bg-noite-2 p-7">
          <span className="flex size-9 items-center justify-center rounded-full bg-eletrico font-mono text-sm text-white">{i + 1}</span>
          <h3 className="mt-5 text-xl font-medium tracking-[-0.015em] text-white">{p.titulo}</h3>
          <p className="mt-2 text-pretty leading-relaxed text-gelo/70">{p.texto}</p>
        </li>
      ))}
    </ol>
  );
}
