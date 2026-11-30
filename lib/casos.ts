/* Casos do portefólio. Dados simples, para servirem tanto a página
   inicial como a página /portefolio e os dados estruturados. */

export type IconeCaso =
  | "site"
  | "painel"
  | "app"
  | "loja"
  | "pagamento"
  | "paciente"
  | "simulador"
  | "email"
  | "escola"
  | "encarregado"
  | "porta"
  | "convite";

export type Caso = {
  id: string;
  nome: string;
  tipo: string;
  resumo: string;
  entregas: { icone: IconeCaso; nome: string }[];
  modulos: string[];
  href: string;
  dominio: string;
  logo: string;
  /** "largo": logótipo horizontal; "cheio": imagem quadrada que ocupa o quadro todo */
  logoForma?: "largo" | "cheio";
  /** largura e altura do ficheiro do logótipo (600 × 600 por omissão) */
  logoDim?: [number, number];
  /** captura do site público, com 1440 px de largura */
  captura: string;
  /** altura da captura em píxeis (2700 por omissão) */
  alturaCaptura?: number;
  alt: string;
  /** cor da marca do cliente: realça o caso sem sair do tema */
  acento: string;
  acentoClaro: string;
  /** aparece na página inicial */
  destaque?: boolean;
};

export const casos: Caso[] = [
  {
    id: "kings",
    destaque: true,
    nome: "KINGS Jiu-Jítsu",
    tipo: "Rede de academias",
    resumo: "A plataforma digital das academias: do site à app do aluno e do professor.",
    entregas: [
      { icone: "site", nome: "Website público" },
      { icone: "painel", nome: "Portal de gestão" },
      { icone: "app", nome: "App Android e iOS" },
    ],
    modulos: ["Presenças por QR Code", "Mensalidades por Multicaixa", "Inscrição digital", "Graduações", "Loja", "Avisos por SMS e push"],
    href: "https://www.kings.ao",
    dominio: "kings.ao",
    logo: "/portfolio/kings-logo.png",
    logoDim: [719, 630],
    captura: "/portfolio/kings-site.jpg",
    alt: "Página inicial do site da KINGS Jiu-Jítsu",
    acento: "#dc2626",
    acentoClaro: "#f87171",
  },
  {
    id: "china-express",
    destaque: true,
    nome: "China Express",
    tipo: "Importação da China para Angola",
    resumo: "A loja online onde se compra do stock ou se encomenda da China, com pagamento e rastreio.",
    entregas: [
      { icone: "loja", nome: "Loja online" },
      { icone: "painel", nome: "Painel de gestão" },
      { icone: "pagamento", nome: "Pagamentos online" },
    ],
    modulos: ["Pedidos de importação com cotação", "Multicaixa Express e referência", "Rastreio de encomendas", "Gestão de stock", "Promoções", "Relatórios de vendas"],
    href: "https://www.chinaexpress.ao",
    dominio: "chinaexpress.ao",
    logo: "/portfolio/chinaexpress-logo.png",
    logoForma: "largo",
    logoDim: [501, 225],
    captura: "/portfolio/chinaexpress-site.jpg",
    alt: "Página inicial da loja online da China Express",
    acento: "#0e9ae6",
    acentoClaro: "#7dd3fc",
  },
  {
    id: "gescolar",
    destaque: true,
    nome: "GesColar",
    tipo: "Produto nosso para escolas",
    resumo: "Gestão escolar feita para Angola: o dia inteiro da escola, da portaria à pauta.",
    entregas: [
      { icone: "escola", nome: "Plataforma para escolas" },
      { icone: "encarregado", nome: "Portal do encarregado" },
      { icone: "porta", nome: "Portaria com QR" },
    ],
    modulos: ["Propinas por Multicaixa Express e Unitel Money", "Recibo na hora", "Turmas e horários", "Pautas", "Um menu por papel"],
    href: "https://gescolar.startingpoint.ao",
    dominio: "gescolar.startingpoint.ao",
    logo: "/portfolio/gescolar-logo.png",
    logoForma: "cheio",
    logoDim: [400, 400],
    captura: "/portfolio/gescolar-site.jpg",
    alturaCaptura: 2121,
    alt: "Página inicial da GesColar",
    acento: "#eab308",
    acentoClaro: "#fde047",
  },
  {
    id: "convite-digital",
    nome: "Convite Digital",
    tipo: "Produto nosso para festas e eventos",
    resumo: "Convites digitais com confirmação de presença e passe de entrada com QR.",
    entregas: [
      { icone: "convite", nome: "Plataforma de convites" },
      { icone: "painel", nome: "Painel do anfitrião" },
      { icone: "app", nome: "App do porteiro" },
    ],
    modulos: ["Modelos por tipo de festa", "Confirmação pelo telemóvel", "Passe com QR", "Leitura à porta sem rede", "Mural de recados"],
    href: "https://www.convitedigital.ao",
    dominio: "convitedigital.ao",
    logo: "/portfolio/convite-logo.png",
    logoForma: "cheio",
    logoDim: [1000, 1000],
    captura: "/portfolio/convite-site.jpg",
    alt: "Página inicial do Convite Digital",
    acento: "#7c3aed",
    acentoClaro: "#c4b5fd",
  },
  {
    id: "emana",
    nome: "Emana Saúde & Bem-Estar",
    tipo: "Clínica em Talatona, Luanda",
    resumo: "O site da clínica e o portal onde a equipa gere pacientes, médicos e serviços.",
    entregas: [
      { icone: "site", nome: "Website da clínica" },
      { icone: "painel", nome: "Portal de gestão" },
      { icone: "paciente", nome: "Área do paciente" },
    ],
    modulos: ["Pacientes", "Médicos e horários", "Serviços e especialidades", "Cartão de saúde", "Convites para a equipa", "Entrada com dois passos"],
    href: "https://www.maissaude.ao",
    dominio: "maissaude.ao",
    logo: "/portfolio/emana-logo.png",
    captura: "/portfolio/emana-site.jpg",
    alt: "Página inicial do site da clínica Emana",
    acento: "#a0584a",
    acentoClaro: "#e0a898",
  },
  {
    id: "credinova",
    nome: "CrediNova",
    tipo: "Microcrédito",
    resumo: "O site onde se simula e pede um crédito em um minuto, e o email da equipa.",
    entregas: [
      { icone: "site", nome: "Website institucional" },
      { icone: "simulador", nome: "Simulador de crédito" },
      { icone: "email", nome: "Email profissional" },
    ],
    modulos: ["Pedido de crédito em 1 minuto", "Produtos de crédito", "Contacto por WhatsApp", "Caixas @credinova.ao"],
    href: "https://www.credinova.ao",
    dominio: "credinova.ao",
    logo: "/portfolio/credinova-logo.svg",
    logoForma: "largo",
    logoDim: [2932, 788],
    captura: "/portfolio/credinova-site.jpg",
    alt: "Página inicial do site da CrediNova",
    acento: "#ea6a12",
    acentoClaro: "#fdba74",
  },
];

export const casoPorId = (id: string) => casos.find((c) => c.id === id);
