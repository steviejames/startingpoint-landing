import { BlurFade } from "@/components/ui/blur-fade";
import { faqGeral } from "@/lib/servicos";
import { Faq } from "./faq";

export function Perguntas() {
  return (
    <section id="perguntas" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.4fr]">
        <BlurFade inView>
          <h2 className="text-5xl font-semibold tracking-[-0.04em] text-white md:text-6xl">
            Perguntas <span className="texto-feixe">frequentes.</span>
          </h2>
        </BlurFade>
        <Faq itens={faqGeral} />
      </div>
    </section>
  );
}
