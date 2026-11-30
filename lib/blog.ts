import type { Pergunta } from "./servicos";

/* Blog. Cada artigo é um ficheiro de dados: o texto vive em blocos, e a
   página monta sozinha o índice, o tempo de leitura, os serviços
   relacionados e os dados estruturados. No texto corrido aceita-se
   **negrito** e [ligações](https://…). */

export type Bloco =
  | { t: "h2"; id: string; texto: string }
  | { t: "p"; texto: string }
  | { t: "lista"; itens: string[] }
  | { t: "passos"; itens: { titulo: string; texto: string }[] }
  | { t: "destaque"; titulo?: string; texto: string }
  | { t: "tabela"; cabecalho: string[]; linhas: string[][] }
  | { t: "verificador" }
  | { t: "chamada"; titulo: string; texto: string; servico: string; botao: string };

export type Artigo = {
  slug: string;
  titulo: string;
  /** título curto para o separador do navegador e para o Google (até ~55 caracteres) */
  tituloCurto: string;
  /** descrição para o Google (até ~155 caracteres) */
  descricao: string;
  /** primeiro parágrafo, em destaque */
  entrada: string;
  /** datas em formato AAAA-MM-DD */
  publicado: string;
  actualizado?: string;
  temas: string[];
  /** slugs de lib/servicos.ts: aparecem no fim como serviços relacionados */
  servicos: string[];
  blocos: Bloco[];
  perguntas?: Pergunta[];
  fontes?: { nome: string; url: string }[];
  /** aviso no fim, quando o tema é legal ou fiscal */
  aviso?: string;
};

export const artigos: Artigo[] = [
  {
    slug: "facturacao-electronica-angola-2027",
    titulo: "Facturação electrónica em Angola: o que muda a 1 de Janeiro de 2027 e como se preparar",
    tituloCurto: "Facturação electrónica em Angola em 2027: o que muda",
    descricao:
      "A 1 de Janeiro de 2027 a facturação electrónica passa a ser obrigatória nos regimes Geral e Simplificado do IVA. Quem está abrangido e o que fazer.",
    entrada:
      "A 1 de Janeiro de 2027, a facturação electrónica deixa de ser assunto só das grandes empresas. Passa a ser obrigatória para os contribuintes dos regimes Geral e Simplificado do IVA. Se a sua empresa ainda passa facturas num programa antigo, numa folha de cálculo ou num bloco, este artigo explica o que muda e o que tem de ter pronto.",
    publicado: "2026-12-01",
    temas: ["Facturação", "Obrigações fiscais", "Sistemas de gestão"],
    servicos: ["erp-e-software-de-gestao", "pagamentos-multicaixa-express", "desenvolvimento-de-software"],
    blocos: [
      { t: "h2", id: "o-que-diz-a-lei", texto: "O que diz a lei" },
      {
        t: "p",
        texto:
          "A obrigação vem do **Regime Jurídico das Facturas**, aprovado pelo Decreto Presidencial n.º 71/25, de 20 de Março. O diploma obriga os contribuintes enquadrados nos regimes Geral e Simplificado do IVA a emitir facturas electrónicas.",
      },
      {
        t: "p",
        texto:
          "A entrada em vigor é faseada, segundo o calendário divulgado pela Administração Geral Tributária (AGT). A primeira fase já está a correr. A segunda começa no primeiro dia de 2027 e abrange um número muito maior de contribuintes.",
      },

      { t: "h2", id: "calendario", texto: "O calendário" },
      {
        t: "tabela",
        cabecalho: ["Quando", "Quem está obrigado"],
        linhas: [
          ["De 1 de Janeiro a 31 de Dezembro de 2026", "Grandes Contribuintes e fornecedores do Estado, seja qual for o regime de IVA"],
          ["A partir de 1 de Janeiro de 2027", "Também os restantes contribuintes dos regimes Geral e Simplificado do IVA"],
        ],
      },
      {
        t: "destaque",
        titulo: "E quem está no Regime de Exclusão?",
        texto:
          "Não fica obrigado a emitir facturas electrónicas. Continua, porém, obrigado a emitir factura pelos meios legalmente admitidos, por exemplo através do Portal do Contribuinte, e pode aderir à facturação electrónica por vontade própria, mediante pedido à AGT.",
      },
      {
        t: "p",
        texto:
          "Há uma regra que não depende da fase: as vendas de bens e as prestações de serviços de valor igual ou superior a **25 milhões de Kwanzas** têm de ser documentadas por factura electrónica ou emitidas através do Portal do Contribuinte.",
      },

      { t: "h2", id: "estou-abrangido", texto: "A minha empresa está abrangida?" },
      { t: "p", texto: "Responda a duas perguntas para ver em que situação está." },
      { t: "verificador" },

      { t: "h2", id: "o-que-conta", texto: "O que conta como factura electrónica" },
      {
        t: "p",
        texto:
          "Não basta a factura estar num ficheiro. Segundo as orientações da AGT, a factura electrónica é emitida por um **software de facturação certificado pela AGT**, que transmite os dados à AGT em tempo real.",
      },
      {
        t: "p",
        texto:
          "A consequência prática é séria. Na leitura dos advogados da PLMJ Colab Angola – RVA Advogados, as facturas emitidas por software não certificado, ou em séries que não foram comunicadas à AGT, são consideradas como não emitidas, e podem ser aplicadas coimas.",
      },
      {
        t: "destaque",
        texto:
          "Uma factura feita em Word ou em Excel, ou num programa que a AGT não certificou, deixa de servir a partir do momento em que a sua empresa fica abrangida.",
      },

      { t: "h2", id: "o-que-fazer", texto: "O que fazer antes de Janeiro" },
      {
        t: "p",
        texto:
          "A AGT publicou a 2 de Outubro de 2026 um comunicado a recomendar que as empresas comecem já a adaptar sistemas e processos. Juntámos essas recomendações ao que os advogados aconselham e ao que vemos no terreno.",
      },
      {
        t: "passos",
        itens: [
          {
            titulo: "Confirme o seu regime de IVA",
            texto: "Se não tem a certeza, pergunte ao seu contabilista. É o regime que decide se está abrangido e desde quando.",
          },
          {
            titulo: "Tenha um software de facturação certificado",
            texto:
              "É a primeira recomendação da AGT: actualizar ou adquirir um software certificado, capaz de emitir facturas electrónicas e de enviar os dados em tempo real. A AGT publica a lista dos softwares certificados.",
          },
          {
            titulo: "Actualize o cadastro fiscal",
            texto:
              "Se a empresa tem mais de um estabelecimento, como lojas, filiais ou agências, cada um onde se emitem facturas tem de estar registado junto da AGT.",
          },
          {
            titulo: "Confirme as séries de facturação",
            texto: "Verifique que as séries que usa foram comunicadas à AGT. Facturas em séries não comunicadas contam como não emitidas.",
          },
          {
            titulo: "Teste antes do dia 1",
            texto:
              "Emita, anule e corrija facturas de ensaio com a equipa que as vai passar. Pergunte ao fornecedor o que acontece quando a ligação à Internet falha. É melhor descobrir em Dezembro do que com um cliente ao balcão.",
          },
        ],
      },

      { t: "h2", id: "o-problema-por-tras", texto: "O problema que esta obrigação destapa" },
      {
        t: "p",
        texto:
          "Em muitas empresas, a factura é um passo à parte. A encomenda chega pelo WhatsApp, o stock está numa folha de cálculo, o pagamento confirma-se a olhar para o comprovativo, e no fim alguém volta a escrever tudo no programa de facturação.",
      },
      {
        t: "p",
        texto:
          "Cada passagem à mão é uma oportunidade para errar: um valor trocado, uma venda que ficou por facturar, um cliente facturado duas vezes. Com a facturação electrónica, os dados de cada factura seguem para a AGT em tempo real, com os erros incluídos.",
      },
      {
        t: "p",
        texto:
          "Por isso, trocar só o programa de facturação resolve a obrigação, mas deixa o trabalho a dobrar. A alternativa é a factura nascer da própria operação: o cliente encomenda ou paga, e a factura sai sem ninguém voltar a escrever nada.",
      },

      { t: "h2", id: "sistema-a-medida", texto: "Um sistema de gestão feito para o seu negócio, com a factura electrónica desde o início" },
      {
        t: "p",
        texto:
          "É isto que fazemos na Starting Point. Construímos o sistema de gestão à medida do seu negócio e ligamo-lo a software de facturação certificado pela AGT. O sistema trata da operação; a factura electrónica é emitida pelo software certificado, de forma automática.",
      },
      {
        t: "lista",
        itens: [
          "**Numa escola**, a propina é paga por Multicaixa Express e o recibo sai na hora.",
          "**Numa academia ou num condomínio**, as mensalidades e as quotas são geradas todos os meses e facturadas quando são pagas.",
          "**Numa loja online**, a encomenda paga gera a factura e actualiza o stock.",
          "**Numa empresa de serviços**, o orçamento aprovado transforma-se em factura sem ser escrito outra vez.",
        ],
      },
      {
        t: "p",
        texto:
          "Como o sistema é pensado de raiz com a facturação electrónica lá dentro, não há remendos: os dados que a factura exige já são pedidos no momento certo, a pessoa certa vê só o que lhe cabe, e a direcção acompanha vendas e recebimentos no mesmo sítio. Pode ver exemplos no nosso [portefólio](/portefolio).",
      },
      {
        t: "chamada",
        titulo: "Quer chegar a Janeiro com isto resolvido?",
        texto: "Diga-nos como a sua empresa vende e factura hoje. Respondemos com uma proposta por escrito: âmbito, prazo e preço.",
        servico: "erp-e-software-de-gestao",
        botao: "Pedir orçamento",
      },
    ],
    perguntas: [
      {
        p: "Uma factura em PDF enviada por email é uma factura electrónica?",
        r: "Só por estar em PDF, não. O que conta é ter sido emitida por um software de facturação certificado pela AGT e os dados terem sido transmitidos à AGT. A forma como a entrega ao cliente não muda isso.",
      },
      {
        p: "Estou no Regime de Exclusão do IVA. Tenho de fazer alguma coisa?",
        r: "Não fica obrigado à factura electrónica, mas continua obrigado a emitir factura pelos meios legalmente admitidos, como o Portal do Contribuinte. Pode aderir por vontade própria, com um pedido à AGT. Nas vendas de 25 milhões de Kwanzas ou mais, aplica-se a regra da factura electrónica ou do Portal do Contribuinte.",
      },
      {
        p: "O que acontece se eu continuar com o programa que tenho?",
        r: "Depende de o programa ser certificado pela AGT. Se não for, as facturas que emitir depois de estar abrangido são consideradas como não emitidas, e podem ser aplicadas coimas.",
      },
      {
        p: "Posso ter um sistema feito à medida e cumprir a lei?",
        r: "Sim. O sistema à medida trata da operação do negócio, e a factura é emitida através de software de facturação certificado pela AGT, ligado a esse sistema.",
      },
      {
        p: "A data de 1 de Janeiro de 2027 pode ser adiada?",
        r: "Até à data deste artigo não encontrámos nenhum anúncio de adiamento. Pelo contrário, a AGT publicou em Outubro de 2026 um comunicado a recomendar que as empresas se preparem já.",
      },
    ],
    fontes: [
      {
        nome: "PLMJ Colab Angola – RVA Advogados, «Facturação Electrónica: AGT recomenda preparação antecipada para a adesão obrigatória» (Outubro de 2026)",
        url: "https://www.rvaangola.com/pt/conhecimento/notas-informativas/Facturacao-Electronica-AGT-recomenda-preparacao-antecipada-para-a-adesao-obrigatoria/40471/",
      },
      {
        nome: "Rádio Nacional de Angola, «Facturação electrónica passa a ser obrigatória em Angola a partir de Janeiro de 2027» (24 de Novembro de 2026)",
        url: "https://rna.ao/rna.ao/2026/11/24/facturacao-electronica-passa-a-ser-obrigatoria-em-angola-a-partir-de-janeiro-de-2027/",
      },
    ],
    aviso:
      "Este artigo é informativo e resume o que estava publicado a 1 de Dezembro de 2026. Não substitui o texto da lei nem o aconselhamento de um contabilista ou advogado para o seu caso.",
  },
];

export const artigoPorSlug = (slug: string) => artigos.find((a) => a.slug === slug);

/** artigos do mais recente para o mais antigo */
export const artigosPorData = () => [...artigos].sort((a, b) => b.publicado.localeCompare(a.publicado));

const semMarcas = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\(.+?\)/g, "$1");

/** todo o texto do artigo, sem marcas, para contar palavras */
export function textoDoArtigo(a: Artigo): string {
  const partes: string[] = [a.entrada];
  for (const b of a.blocos) {
    if (b.t === "h2" || b.t === "p") partes.push(b.texto);
    else if (b.t === "lista") partes.push(...b.itens);
    else if (b.t === "passos") b.itens.forEach((i) => partes.push(i.titulo, i.texto));
    else if (b.t === "destaque") partes.push(b.titulo ?? "", b.texto);
    else if (b.t === "tabela") partes.push(...b.cabecalho, ...b.linhas.flat());
    else if (b.t === "chamada") partes.push(b.titulo, b.texto);
  }
  a.perguntas?.forEach((q) => partes.push(q.p, q.r));
  return semMarcas(partes.join(" "));
}

/** minutos de leitura, a 200 palavras por minuto */
export const minutosDeLeitura = (a: Artigo) => Math.max(1, Math.round(textoDoArtigo(a).split(/\s+/).filter(Boolean).length / 200));

export const indiceDoArtigo = (a: Artigo) =>
  a.blocos.filter((b): b is Extract<Bloco, { t: "h2" }> => b.t === "h2").map((b) => ({ id: b.id, texto: b.texto }));

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
/** "1 de Dezembro de 2026" */
export function dataPorExtenso(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia} de ${MESES[mes - 1]} de ${ano}`;
}
