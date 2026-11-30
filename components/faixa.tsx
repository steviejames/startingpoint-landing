import {
  Bike,
  Boxes,
  Building2,
  CreditCard,
  Globe2,
  Hash,
  LayoutDashboard,
  Mail,
  MonitorSmartphone,
  Plug,
  Receipt,
  Server,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const cima = [
  { icone: Smartphone, nome: "Apps Android e iOS" },
  { icone: CreditCard, nome: "Multicaixa Express" },
  { icone: Mail, nome: "Email profissional" },
  { icone: Receipt, nome: "Facturação AGT" },
  { icone: LayoutDashboard, nome: "Painéis de gestão" },
  { icone: Server, nome: "Servidores" },
  { icone: Boxes, nome: "ERP" },
  { icone: Bike, nome: "Entregas e estafetas" },
];
const baixo = [
  { icone: MonitorSmartphone, nome: "Sistemas web" },
  { icone: Hash, nome: "Pagamento por referência" },
  { icone: Globe2, nome: "Domínios .ao" },
  { icone: Wallet, nome: "Unitel Money" },
  { icone: Plug, nome: "APIs e integrações" },
  { icone: ShieldCheck, nome: "Cópias de segurança" },
  { icone: Building2, nome: "Gestão de condomínios" },
];

function Chip({ icone: Icone, nome }: { icone: React.ElementType; nome: string }) {
  return (
    <span className="mx-1.5 flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-gelo/85">
      <Icone className="size-4 text-ciano" aria-hidden />
      {nome}
    </span>
  );
}

export function Faixa() {
  return (
    <section aria-label="O que fazemos, em resumo" className="relative py-10">
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_15%,#000_85%,transparent)]">
        <Marquee pauseOnHover className="[--duration:48s] [--gap:0rem]">
          {cima.map((c) => <Chip key={c.nome} {...c} />)}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:52s] [--gap:0rem]">
          {baixo.map((c) => <Chip key={c.nome} {...c} />)}
        </Marquee>
      </div>
    </section>
  );
}
