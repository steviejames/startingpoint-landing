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
  | "convite"
  | "jogo"
  | "tempo-real"
  | "radar"
  | "alerta"
  | "dossie"
  | "rastreio"
  | "edificio"
  | "inquilino";

export type Caso = {
  id: string;
  nome: string;
  tipo: string;
  resumo: string;
  entregas: { icone: IconeCaso; nome: string }[];
  modulos: string[];
  /** endereço público; sem ele o caso não tem botão de visita.
      O endereço nunca é mostrado: muitos são subdomínios e ficam estranhos à vista. */
  href?: string;
  /** texto do botão de visita ("Visitar o site" por omissão) */
  accao?: string;
  /** logótipo; sem ele mostra-se o primeiro ícone das entregas */
  logo?: string;
  /** "largo": logótipo horizontal; "cheio": imagem quadrada que ocupa o quadro todo */
  logoForma?: "largo" | "cheio";
  /** largura e altura do ficheiro do logótipo (600 × 600 por omissão) */
  logoDim?: [number, number];
  /** captura do site público, com 1440 px de largura */
  captura?: string;
  /** desenho animado em vez da captura, para produtos sem página pública */
  ilustracao?: "sentinela" | "condominio";
  /** altura da captura em píxeis (2700 por omissão) */
  alturaCaptura?: number;
  alt?: string;
  /** produto da própria Starting Point */
  nosso?: boolean;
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
    nome: "Chinaexpress",
    tipo: "Importação da China para Angola",
    resumo: "A loja online onde se compra do stock ou se encomenda da China, com pagamento e rastreio.",
    entregas: [
      { icone: "loja", nome: "Loja online" },
      { icone: "painel", nome: "Painel de gestão" },
      { icone: "pagamento", nome: "Pagamentos online" },
    ],
    modulos: ["Pedidos de importação com cotação", "Multicaixa Express e referência", "Rastreio de encomendas", "Gestão de stock", "Promoções", "Relatórios de vendas"],
    href: "https://www.chinaexpress.ao",
    logo: "/portfolio/chinaexpress-logo.png",
    logoForma: "largo",
    logoDim: [501, 225],
    captura: "/portfolio/chinaexpress-site.jpg",
    alt: "Página inicial da loja online da Chinaexpress",
    acento: "#0e9ae6",
    acentoClaro: "#7dd3fc",
  },
  {
    id: "ondjango",
    nosso: true,
    nome: "Ondjango",
    tipo: "Sistema de gestão de condomínios",
    resumo: "A plataforma de gestão de condomínios: emite as quotas, concilia os pagamentos e liga a administração aos condóminos. É usada, entre outros, pelo Belas Business Park.",
    entregas: [
      { icone: "edificio", nome: "Portal da administração" },
      { icone: "inquilino", nome: "Portal do condómino" },
      { icone: "porta", nome: "Cartões de acesso" },
    ],
    modulos: ["Quotas emitidas automaticamente", "Conta corrente de cada fracção", "Conciliação de comprovativos", "Recibos", "Comunicados com prova de entrega"],
    logo: "/portfolio/ondjango-logo.svg",
    logoForma: "largo",
    logoDim: [623, 120],
    ilustracao: "condominio",
    acento: "#0f766e",
    acentoClaro: "#5eead4",
  },
  {
    id: "gescolar",
    nosso: true,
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
    nosso: true,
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
    logo: "/portfolio/convite-logo.png",
    logoForma: "cheio",
    logoDim: [1000, 1000],
    captura: "/portfolio/convite-site.jpg",
    alt: "Página inicial do Convite Digital",
    acento: "#7c3aed",
    acentoClaro: "#c4b5fd",
  },
  {
    id: "delivery-express",
    nosso: true,
    nome: "Delivery Express",
    tipo: "Produto nosso de entregas em Luanda",
    resumo: "Liga os negócios a uma frota verificada de estafetas, com preço por zona, rastreio e prova de entrega.",
    entregas: [
      { icone: "painel", nome: "Portal do comerciante" },
      { icone: "app", nome: "App do estafeta" },
      { icone: "rastreio", nome: "Rastreio para o cliente" },
    ],
    modulos: ["Preço fixo por zona", "Carteira pré-paga", "Recolha validada por QR", "Prova de entrega com foto e assinatura", "Frota verificada", "API para lojas e ERP"],
    href: "https://deliveries.chinaexpress.ao",
    logo: "/portfolio/delivery-logo.svg",
    logoForma: "largo",
    logoDim: [260, 120],
    captura: "/portfolio/delivery-site.jpg",
    alt: "Página inicial do Delivery Express",
    acento: "#0a6cff",
    acentoClaro: "#8ab8ff",
  },
  {
    id: "burrinho",
    nosso: true,
    nome: "Burrinho",
    tipo: "Jogo nosso de palavras",
    resumo: "Joga-se com os amigos, letra a letra. Quem erra leva uma letra de B-U-R-R-I-N-H-O.",
    entregas: [
      { icone: "jogo", nome: "Jogo na web" },
      { icone: "tempo-real", nome: "Partidas em tempo real" },
      { icone: "app", nome: "App Android em testes" },
    ],
    modulos: ["Salas privadas por link", "Jogo rápido", "Treino contra bots", "Entrada com Google", "Categorias ao acaso", "Sons e música"],
    href: "https://burrinho.startingpoint.ao",
    accao: "Abrir o jogo",
    logo: "/portfolio/burrinho-logo.png",
    logoForma: "cheio",
    logoDim: [1024, 1024],
    captura: "/portfolio/burrinho-site.jpg",
    alturaCaptura: 990,
    alt: "Ecrã de entrada do jogo Burrinho",
    acento: "#ee7230",
    acentoClaro: "#ffd23f",
  },
  {
    id: "sentinela",
    nosso: true,
    nome: "Sentinela",
    tipo: "Produto nosso de monitorização de reputação",
    resumo: "Vigia portais noticiosos e redes sociais angolanas e avisa quando o que se publica sobre uma organização exige resposta.",
    entregas: [
      { icone: "radar", nome: "Painel de menções" },
      { icone: "alerta", nome: "Alertas por email" },
      { icone: "dossie", nome: "Casos e dossiês" },
    ],
    modulos: ["Recolha contínua", "Triagem sem IA", "Análise por agente de IA", "Risco, relevância e urgência", "Estimativas, nunca veredictos"],
    ilustracao: "sentinela",
    acento: "#4f9d5d",
    acentoClaro: "#8fd19b",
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
    modulos: ["Pedido de crédito em 1 minuto", "Produtos de crédito", "Contacto por WhatsApp", "Email com o domínio da empresa"],
    href: "https://www.credinova.ao",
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
