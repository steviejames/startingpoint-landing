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

export default function Home() {
  return (
    <main className="overflow-x-clip bg-noite">
      <ScrollProgress className="h-0.5 bg-gradient-to-r from-eletrico via-ciano to-eletrico" />
      <Navbar />
      <Hero />
      <Faixa />
      <Fluxo />
      <Services />
      <Portfolio />
      <Metodo />
      <Ecosystem />
      <Footer />
    </main>
  );
}
