"use client";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check, Mail } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { AnimatedSpan, Terminal, TypingAnimation as Escrever } from "@/components/ui/terminal";
import { cn } from "@/lib/utils";

/* passo que avança sozinho enquanto o cartão está visível */
function usePasso(total: number, ms: number) {
  const ref = React.useRef<HTMLDivElement>(null);
  const visivel = useInView(ref, { amount: 0.4 });
  const [passo, setPasso] = useState(0);
  useEffect(() => {
    if (!visivel) return;
    const id = setInterval(() => setPasso((p) => (p + 1) % total), ms);
    return () => clearInterval(id);
  }, [visivel, total, ms]);
  return { ref, passo };
}

export function DemoTerminal() {
  return (
    <Terminal className="h-full max-h-none max-w-none border-white/10 bg-black/40 font-mono text-[0.8rem] text-gelo/90">
      <Escrever duration={35}>$ git push origin main</Escrever>
      <AnimatedSpan className="text-sinal">✔ 128 testes passaram</AnimatedSpan>
      <AnimatedSpan className="text-sinal">✔ Build concluído em 41 s</AnimatedSpan>
      <AnimatedSpan className="text-sinal">✔ Web, Android e iOS actualizados</AnimatedSpan>
      <Escrever duration={30} className="text-ciano">→ app.suaempresa.ao está no ar</Escrever>
    </Terminal>
  );
}

export function DemoAgente() {
  const { ref, passo } = usePasso(5, 1700);
  return (
    <div ref={ref} className="flex h-full flex-col justify-end gap-2.5 text-sm">
      <div className="mb-auto flex items-center gap-2 text-xs text-bruma">
        <span className="size-1.5 rounded-full bg-sinal" /> 23:47, fora de horas
      </div>
      <AnimatePresence initial={false}>
        {passo >= 1 && (
          <motion.div key="c1" layout initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
            className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-gelo">
            Boa noite, ainda entregam hoje?
          </motion.div>
        )}
        {passo === 2 && (
          <motion.div key="t" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex gap-1 self-end rounded-2xl rounded-br-md bg-eletrico px-4 py-3.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-1.5 animate-bounce rounded-full bg-white" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </motion.div>
        )}
        {passo >= 3 && (
          <motion.div key="a1" layout initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
            className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-eletrico px-3.5 py-2.5 text-white shadow-[0_0_30px_-6px_rgb(47_91_255/0.9)]">
            Boa noite! Hoje já não, mas marco para amanhã às 9h. Pode ser?
          </motion.div>
        )}
        {passo >= 4 && (
          <motion.div key="c2" layout initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
            className="self-start rounded-2xl rounded-bl-md bg-white/10 px-3.5 py-2.5 text-gelo">
            Pode, obrigado!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* isolado para não voltar a zero quando o estado do cartão muda */
const Valor = React.memo(function Valor() {
  return <NumberTicker value={45000} className="text-white" />;
});

export function DemoPagamento() {
  const { ref, passo } = usePasso(3, 2400);
  const pago = passo >= 1;
  return (
    <div ref={ref} className="flex h-full flex-col items-center justify-center gap-4 text-center">
      <div className="font-mono text-4xl font-semibold tracking-tight text-white md:text-5xl">
        {pago ? <Valor /> : "0"}
        <span className="ml-2 text-xl text-bruma">Kz</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={passo}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className={cn(
            "flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm",
            pago ? "border-sinal/40 bg-sinal/10 text-sinal" : "border-white/10 bg-white/5 text-bruma"
          )}
        >
          {pago ? <Check className="size-4" aria-hidden /> : <span className="size-2 animate-pulse rounded-full bg-amber-400" />}
          {passo === 0 && "A aguardar Multicaixa Express"}
          {passo === 1 && "Pagamento confirmado"}
          {passo === 2 && "Factura enviada ao cliente"}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function DemoEmail() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <div className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-4 py-4 font-mono text-[0.95rem]">
        <Mail className="size-5 shrink-0 text-ciano" aria-hidden />
        <TypingAnimation
          words={["ana@suaempresa.ao", "vendas@suaempresa.ao", "geral@suaempresa.ao"]}
          loop
          typeSpeed={70}
          deleteSpeed={35}
          pauseDelay={1400}
          className="text-[0.95rem] leading-none text-white"
        />
      </div>
      <div className="flex gap-2 text-xs text-bruma">
        {["Domínio", "DNS", "Telemóvel"].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.25 }}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1"
          >
            <Check className="size-3 text-sinal" aria-hidden /> {t}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function DemoInfra() {
  return (
    <div className="flex h-full items-center gap-[3px] md:gap-1" aria-hidden>
      {Array.from({ length: 56 }, (_, i) => (
        <span
          key={i}
          className="h-full flex-1 origin-bottom animate-onda rounded-full bg-gradient-to-t from-eletrico to-ciano"
          style={{ animationDelay: `${(i % 14) * 0.12}s`, opacity: 0.9 }}
        />
      ))}
    </div>
  );
}
