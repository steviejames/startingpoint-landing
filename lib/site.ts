export const SITE = {
  nome: "Starting Point",
  nomeLegal: "Starting Point Technology Solutions",
  url: "https://www.startingpoint.ao",
  email: "geral@startingpoint.ao",
  cidade: "Luanda",
  pais: "AO",
  descricao:
    "Empresa de tecnologia em Luanda: software à medida, ERP, aplicações móveis, sites, pagamentos Multicaixa Express, email profissional e domínios .ao.",
};

export const mailtoProposta = (assunto: string) =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(`Pedido de proposta: ${assunto}`)}`;
