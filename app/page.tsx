import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Faixa } from "@/components/faixa";
import { Fluxo } from "@/components/fluxo";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { Metodo } from "@/components/metodo";
import { Ecosystem } from "@/components/ecosystem";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Pausa } from "@/components/pausa";
import { Perguntas } from "@/components/perguntas";
import { DoBlog } from "@/components/do-blog";
import { JsonLd } from "@/components/json-ld";
import { faqGeral } from "@/lib/servicos";
import { schemaEmpresa, schemaFaq, schemaSite } from "@/lib/schema";

export default function Home() {
  return (
    <main className="overflow-x-clip bg-noite">
      <JsonLd dados={schemaEmpresa()} />
      <JsonLd dados={schemaSite()} />
      <JsonLd dados={schemaFaq(faqGeral)} />
      <ScrollProgress className="h-0.5 bg-gradient-to-r from-eletrico via-ciano to-eletrico" />
      <Navbar />
      <Pausa><Hero /></Pausa>
      <Pausa><Faixa /></Pausa>
      <Pausa><Fluxo /></Pausa>
      <Pausa><Services /></Pausa>
      <Pausa><Portfolio /></Pausa>
      <Pausa><Metodo /></Pausa>
      <Pausa><Ecosystem /></Pausa>
      <DoBlog />
      <Perguntas />
      <Pausa><Footer /></Pausa>
    </main>
  );
}
