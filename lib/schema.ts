import { SITE } from "./site";
import { servicos, type Pergunta, type Servico } from "./servicos";

const ID_EMPRESA = `${SITE.url}/#empresa`;

export const schemaEmpresa = () => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ID_EMPRESA,
  name: SITE.nome,
  legalName: SITE.nomeLegal,
  url: SITE.url,
  logo: `${SITE.url}/logo-hq.png`,
  image: `${SITE.url}/opengraph-image`,
  description: SITE.descricao,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: SITE.cidade, addressCountry: SITE.pais },
  areaServed: { "@type": "Country", name: "Angola" },
  knowsLanguage: "pt",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: servicos.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.titulo, url: `${SITE.url}/servicos/${s.slug}` },
    })),
  },
});

export const schemaSite = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#site`,
  url: SITE.url,
  name: SITE.nome,
  inLanguage: "pt-AO",
  publisher: { "@id": ID_EMPRESA },
});

export const schemaFaq = (itens: Pergunta[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: itens.map((i) => ({
    "@type": "Question",
    name: i.p,
    acceptedAnswer: { "@type": "Answer", text: i.r },
  })),
});

export const schemaServico = (s: Servico) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.titulo,
  serviceType: s.nome,
  description: s.descricao,
  url: `${SITE.url}/servicos/${s.slug}`,
  provider: { "@id": ID_EMPRESA },
  areaServed: { "@type": "Country", name: "Angola" },
});

export const schemaCaminho = (s: Servico) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE.url}/#servicos` },
    { "@type": "ListItem", position: 3, name: s.nome, item: `${SITE.url}/servicos/${s.slug}` },
  ],
});
