"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle, Mail } from "lucide-react";
import { FASES, SEM_CERTEZA, resumoPedido, validarPasso, type Erros, type Pedido } from "@/lib/orcamento";
import { servicos } from "@/lib/servicos";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const OPCOES = [...servicos.map((s) => ({ slug: s.slug, nome: s.nome })), { slug: "", nome: SEM_CERTEZA }];
const PASSOS = ["O que precisa?", "Em que ponto está?", "Como falamos consigo?"];

type Estado = "a-preencher" | "a-enviar" | "enviado" | "falhou";

const campo =
  "w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3.5 text-white placeholder:text-bruma/60 transition-colors focus:border-ciano focus:outline-none aria-[invalid=true]:border-red-400";

function Erro({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-red-300">
      {texto}
    </p>
  );
}

export function Orcamento() {
  const params = useSearchParams();
  const preEscolhido = useMemo(() => {
    const s = servicos.find((x) => x.slug === params.get("servico"));
    return s ? [s.nome] : [];
  }, [params]);

  const [passo, setPasso] = useState(0);
  const [estado, setEstado] = useState<Estado>("a-preencher");
  const [erros, setErros] = useState<Erros>({});
  const [armadilha, setArmadilha] = useState("");
  const [p, setP] = useState<Pedido>({
    servicos: preEscolhido,
    fase: "",
    mensagem: "",
    nome: "",
    empresa: "",
    telefone: "",
    email: "",
    origem: "",
  });
  const titulo = useRef<HTMLHeadingElement>(null);
  const primeira = useRef(true);

  // ao mudar de passo, o foco vai para a pergunta (teclado e leitores de ecrã)
  useEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    titulo.current?.focus();
  }, [passo, estado]);

  const mudar = (parte: Partial<Pedido>) => {
    setP((v) => ({ ...v, ...parte }));
    setErros({});
  };

  const alternarServico = (nome: string) => {
    const tem = p.servicos.includes(nome);
    // "Ainda não sei" não se junta às outras opções
    const novos = tem
      ? p.servicos.filter((s) => s !== nome)
      : nome === SEM_CERTEZA
        ? [nome]
        : [...p.servicos.filter((s) => s !== SEM_CERTEZA), nome];
    mudar({ servicos: novos });
  };

  const origem = () => {
    const partes = [params.get("servico") && `serviço ${params.get("servico")}`, params.get("utm_source") && `campanha ${params.get("utm_source")}`];
    if (typeof document !== "undefined" && document.referrer) partes.push(`vindo de ${document.referrer.slice(0, 120)}`);
    return partes.filter(Boolean).join("; ");
  };

  const enviar = async () => {
    setEstado("a-enviar");
    try {
      const r = await fetch("/api/orcamento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...p, origem: origem(), site: armadilha }),
      });
      if (r.status === 422) {
        const d = await r.json();
        setErros(d.erros ?? {});
        setEstado("a-preencher");
        return;
      }
      setEstado(r.ok ? "enviado" : "falhou");
    } catch {
      setEstado("falhou");
    }
  };

  const avancar = (e?: React.FormEvent) => {
    e?.preventDefault();
    const er = validarPasso(passo, p);
    setErros(er);
    if (Object.keys(er).length) return;
    if (passo < PASSOS.length - 1) setPasso(passo + 1);
    else void enviar();
  };

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent("Pedido de orçamento")}&body=${encodeURIComponent(resumoPedido({ ...p, origem: "" }))}`;

  if (estado === "enviado") {
    return (
      <div className="rounded-3xl border border-sinal/30 bg-sinal/[0.06] p-8 text-center md:p-12">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="mx-auto flex size-16 items-center justify-center rounded-full bg-sinal text-noite"
        >
          <Check className="size-8" aria-hidden />
        </motion.span>
        <h2 ref={titulo} tabIndex={-1} className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-white outline-none md:text-4xl">
          Pedido recebido.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-lg text-gelo/80">
          Obrigado, {p.nome.split(" ")[0]}. Vamos entrar em contacto {p.telefone ? "pelo telefone" : "pelo email"} que indicou.
        </p>
        <Link href="/portefolio" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5">
          Ver trabalho feito
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    );
  }

  if (estado === "falhou") {
    return (
      <div className="rounded-3xl border border-amber-400/30 bg-amber-400/[0.06] p-8 text-center md:p-12">
        <h2 ref={titulo} tabIndex={-1} className="text-3xl font-semibold tracking-[-0.03em] text-white outline-none md:text-4xl">
          O pedido não seguiu.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-lg text-gelo/80">
          As suas respostas não se perderam. Envie-as por email, já preenchidas, ou tente outra vez.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={mailto} className="inline-flex items-center gap-2 rounded-full bg-eletrico px-7 py-3.5 font-medium text-white">
            <Mail className="size-4" aria-hidden />
            Enviar por email
          </a>
          <button onClick={() => void enviar()} className="rounded-full border border-white/15 px-6 py-3.5 font-medium text-gelo transition-colors hover:border-white/40 hover:bg-white/5">
            Tentar outra vez
          </button>
        </div>
      </div>
    );
  }

  const aEnviar = estado === "a-enviar";

  return (
    <form onSubmit={avancar} noValidate className="rounded-3xl border border-white/10 bg-noite-2/80 p-6 shadow-[0_30px_100px_-40px_rgb(47_91_255/0.7)] backdrop-blur md:p-10">
      <div className="flex items-center gap-4">
        <ol className="flex flex-1 gap-2" aria-hidden>
          {PASSOS.map((_, i) => (
            <li key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.span
                className="block h-full rounded-full bg-gradient-to-r from-eletrico to-ciano"
                initial={false}
                animate={{ width: i <= passo ? "100%" : "0%" }}
                transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
              />
            </li>
          ))}
        </ol>
        <span className="text-sm tabular-nums text-bruma">
          {passo + 1} de {PASSOS.length}
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={passo}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-8"
        >
          <h2 ref={titulo} tabIndex={-1} className="text-3xl font-semibold tracking-[-0.03em] text-white outline-none md:text-4xl">
            {PASSOS[passo]}
          </h2>

          {passo === 0 && (
            <fieldset className="mt-2">
              <legend className="text-bruma">Pode escolher mais do que uma opção.</legend>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {OPCOES.map((o) => {
                  const activo = p.servicos.includes(o.nome);
                  return (
                    <button
                      key={o.nome}
                      type="button"
                      aria-pressed={activo}
                      onClick={() => alternarServico(o.nome)}
                      className={cn(
                        "flex items-center gap-2 rounded-full border px-5 py-3 text-left transition-colors",
                        activo ? "border-ciano bg-ciano/15 text-white" : "border-white/15 bg-white/[0.04] text-gelo/85 hover:border-white/40"
                      )}
                    >
                      <span className={cn("flex size-4 items-center justify-center rounded-full border", activo ? "border-ciano bg-ciano text-noite" : "border-white/30")}>
                        {activo && <Check className="size-3" aria-hidden />}
                      </span>
                      {o.nome}
                    </button>
                  );
                })}
              </div>
              <Erro id="erro-servicos" texto={erros.servicos} />
            </fieldset>
          )}

          {passo === 1 && (
            <div className="mt-6">
              <fieldset>
                <legend className="sr-only">Em que ponto está o projecto</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {FASES.map((f) => {
                    const activo = p.fase === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        role="radio"
                        aria-checked={activo}
                        onClick={() => mudar({ fase: f.id })}
                        className={cn(
                          "rounded-2xl border p-5 text-left transition-colors",
                          activo ? "border-ciano bg-ciano/15" : "border-white/15 bg-white/[0.04] hover:border-white/40"
                        )}
                      >
                        <span className="block font-medium text-white">{f.nome}</span>
                        <span className="mt-1 block text-sm text-gelo/70">{f.texto}</span>
                      </button>
                    );
                  })}
                </div>
                <Erro id="erro-fase" texto={erros.fase} />
              </fieldset>
              <label htmlFor="mensagem" className="mt-7 block text-gelo/85">
                Conte-nos em duas linhas <span className="text-bruma">(opcional)</span>
              </label>
              <textarea
                id="mensagem"
                rows={3}
                maxLength={1000}
                value={p.mensagem}
                onChange={(e) => mudar({ mensagem: e.target.value })}
                placeholder="Ex.: uma loja online para vender peças de automóvel, com pagamento por Multicaixa Express."
                className={cn(campo, "mt-2 resize-none")}
              />
            </div>
          )}

          {passo === 2 && (
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nome" className="block text-gelo/85">Nome</label>
                <input id="nome" autoComplete="name" value={p.nome} onChange={(e) => mudar({ nome: e.target.value })} aria-invalid={!!erros.nome} aria-describedby="erro-nome" className={cn(campo, "mt-2")} />
                <Erro id="erro-nome" texto={erros.nome} />
              </div>
              <div>
                <label htmlFor="empresa" className="block text-gelo/85">
                  Empresa <span className="text-bruma">(opcional)</span>
                </label>
                <input id="empresa" autoComplete="organization" value={p.empresa} onChange={(e) => mudar({ empresa: e.target.value })} className={cn(campo, "mt-2")} />
              </div>
              <div>
                <label htmlFor="telefone" className="block text-gelo/85">WhatsApp ou telefone</label>
                <input id="telefone" type="tel" inputMode="tel" autoComplete="tel" placeholder="923 456 789" value={p.telefone} onChange={(e) => mudar({ telefone: e.target.value })} aria-invalid={!!(erros.telefone || erros.contacto)} aria-describedby="erro-telefone erro-contacto" className={cn(campo, "mt-2")} />
                <Erro id="erro-telefone" texto={erros.telefone} />
              </div>
              <div>
                <label htmlFor="email" className="block text-gelo/85">Email</label>
                <input id="email" type="email" inputMode="email" autoComplete="email" placeholder="nome@empresa.ao" value={p.email} onChange={(e) => mudar({ email: e.target.value })} aria-invalid={!!(erros.email || erros.contacto)} aria-describedby="erro-email erro-contacto" className={cn(campo, "mt-2")} />
                <Erro id="erro-email" texto={erros.email} />
              </div>
              <div className="sm:col-span-2">
                <Erro id="erro-contacto" texto={erros.contacto} />
                <p className="text-sm text-bruma">Basta um contacto: telefone ou email. Usamos estes dados só para responder ao seu pedido.</p>
              </div>
              {/* campo-armadilha contra robôs: fora do ecrã e fora da navegação por teclado */}
              <div className="absolute left-[-9999px]" aria-hidden>
                <label htmlFor="site">Site</label>
                <input id="site" tabIndex={-1} autoComplete="off" value={armadilha} onChange={(e) => setArmadilha(e.target.value)} />
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-4">
        {passo > 0 ? (
          <button type="button" onClick={() => { setErros({}); setPasso(passo - 1); }} disabled={aEnviar} className="flex items-center gap-2 rounded-full px-4 py-3 text-gelo/80 transition-colors hover:text-white disabled:opacity-50">
            <ArrowLeft className="size-4" aria-hidden />
            Voltar
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={aEnviar} className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-eletrico px-6 py-4 font-medium text-white sm:px-8 shadow-[0_0_50px_-8px_rgb(47_91_255/0.9)] transition-shadow hover:shadow-[0_0_60px_-4px_rgb(47_91_255/1)] disabled:opacity-70">
          {aEnviar ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden />
              A enviar
            </>
          ) : passo < PASSOS.length - 1 ? (
            <>
              Continuar
              <ArrowRight className="size-4" aria-hidden />
            </>
          ) : (
            "Pedir orçamento"
          )}
        </button>
      </div>
    </form>
  );
}
