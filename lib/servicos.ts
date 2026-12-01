export type Pergunta = { p: string; r: string };

export type Servico = {
  slug: string;
  /** "servico": o que fazemos para qualquer empresa; "sistema": sistemas por sector */
  grupo: "servico" | "sistema";
  /** nome curto, para menus e ligações */
  nome: string;
  /** título da página e do separador, escrito como as pessoas pesquisam */
  titulo: string;
  /** descrição para o Google (até ~155 caracteres) */
  descricao: string;
  h1: [string, string];
  intro: string;
  inclui: { nome: string; texto: string }[];
  /** a quem o serviço serve, em frases curtas */
  paraQuem: string[];
  /** tecnologias e meios que usamos neste serviço */
  tecnologias: string[];
  /** ids de lib/casos.ts */
  casos: string[];
  faq: Pergunta[];
};

const CUSTO = (coisa: string): Pergunta => ({
  p: `Quanto custa ${coisa}?`,
  r: "Depende do que é preciso fazer. Depois de uma conversa, enviamos uma proposta por escrito com o âmbito, o prazo e o preço.",
});

export const servicos: Servico[] = [
  {
    grupo: "servico",
    slug: "desenvolvimento-de-software",
    nome: "Software à medida",
    titulo: "Desenvolvimento de software à medida em Angola",
    descricao:
      "Empresa de desenvolvimento de software em Luanda. Sistemas web, portais e software de gestão feitos para o processo da sua empresa. Peça uma proposta.",
    h1: ["Desenvolvimento de software", "à medida em Angola"],
    intro:
      "Construímos sistemas web, portais e software de gestão desenhados para a forma como a sua empresa trabalha. Somos uma equipa em Luanda e acompanhamos o projecto da primeira conversa à manutenção.",
    inclui: [
      { nome: "Levantamento do processo", texto: "Percebemos como a equipa trabalha hoje antes de escrever código." },
      { nome: "Protótipo navegável", texto: "Vê e testa os ecrãs antes de a construção começar." },
      { nome: "Sistemas web e portais", texto: "Painéis de gestão, portais de cliente e áreas reservadas." },
      { nome: "Integrações", texto: "Pagamentos, facturação, SMS, email e os sistemas que já usa." },
      { nome: "Segurança", texto: "Perfis de acesso, registo de auditoria e entrada com dois passos." },
      { nome: "Manutenção", texto: "Correcções, novas versões e suporte depois do arranque." },
    ],
    paraQuem: ["Empresas que gerem o trabalho em folhas de cálculo e já não dão conta", "Negócios com um processo próprio que nenhum programa de prateleira cobre", "Equipas que precisam de ligar sistemas que não falam entre si"],
    tecnologias: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    casos: ["kings", "gescolar", "convite-digital", "emana"],
    faq: [
      CUSTO("desenvolver um software à medida"),
      {
        p: "Quanto tempo demora a desenvolver um sistema?",
        r: "O prazo fica definido na proposta. Durante a construção mostramos o progresso todas as semanas, para poder testar e corrigir o rumo cedo.",
      },
      {
        p: "Já tenho um sistema. Podem melhorá-lo ou ligá-lo a outros?",
        r: "Sim. Avaliamos o que existe e dizemos se compensa melhorar, integrar ou refazer.",
      },
      {
        p: "Fazem a manutenção depois da entrega?",
        r: "Sim. Depois do arranque continuamos a manter o sistema, com correcções e novas versões.",
      },
    ],
  },
  {
    grupo: "servico",
    slug: "aplicacoes-moveis",
    nome: "Aplicações móveis",
    titulo: "Criação de aplicações móveis Android e iOS em Angola",
    descricao:
      "Desenvolvimento de aplicações móveis (apps) para Android e iPhone em Luanda. Do desenho à publicação na Google Play e na App Store.",
    h1: ["Criação de aplicações móveis", "Android e iOS em Angola"],
    intro:
      "Desenhamos e construímos aplicações móveis para Android e iPhone, ligadas ao seu sistema e publicadas nas lojas. A mesma aplicação pode servir os seus clientes, a sua equipa ou os dois.",
    inclui: [
      { nome: "Android e iOS", texto: "Uma só base de código para os dois sistemas." },
      { nome: "Funciona sem rede", texto: "As tarefas essenciais continuam e sincronizam quando a ligação volta." },
      { nome: "Notificações", texto: "Avisos no telemóvel para lembrar, confirmar e informar." },
      { nome: "QR Code e câmara", texto: "Leitura de cartões e códigos para presenças, entradas e validações." },
      { nome: "Pagamentos na aplicação", texto: "Multicaixa Express e pagamento por referência." },
      { nome: "Publicação nas lojas", texto: "Preparamos e submetemos a aplicação na Google Play e na App Store." },
    ],
    paraQuem: ["Negócios que querem os clientes a comprar, marcar ou pagar pelo telemóvel", "Equipas no terreno: estafetas, professores, porteiros e técnicos", "Empresas que já têm um sistema e querem levá-lo para o telemóvel"],
    tecnologias: ["React Native", "Expo", "TypeScript", "Android", "iOS", "Notificações push"],
    casos: ["kings", "convite-digital"],
    faq: [
      {
        p: "Fazem aplicações para Android e para iPhone?",
        r: "Sim. Construímos as duas versões a partir da mesma base, o que reduz o custo e mantém as duas iguais.",
      },
      {
        p: "A aplicação pode funcionar sem Internet?",
        r: "Pode, nas funções em que isso faz sentido. Os dados ficam guardados no telemóvel e sincronizam quando a ligação volta.",
      },
      {
        p: "Tratam da publicação na Google Play e na App Store?",
        r: "Sim. Preparamos a aplicação e as fichas das lojas e fazemos a submissão.",
      },
      CUSTO("uma aplicação móvel"),
    ],
  },
  {
    grupo: "servico",
    slug: "criacao-de-sites",
    nome: "Criação de sites",
    titulo: "Criação de sites profissionais em Angola",
    descricao:
      "Criação de websites para empresas em Luanda: rápidos, pensados para telemóvel e preparados para o Google. Com domínio .ao e email profissional.",
    h1: ["Criação de sites", "profissionais em Angola"],
    intro:
      "Criamos sites rápidos, que abrem bem no telemóvel e que explicam o seu negócio a quem o procura no Google. Tratamos também do domínio, do alojamento e do email.",
    inclui: [
      { nome: "Desenho à medida", texto: "Um site com a cara da sua marca, não um modelo igual aos outros." },
      { nome: "Pensado para telemóvel", texto: "Abre depressa e lê-se bem em qualquer ecrã." },
      { nome: "Preparado para o Google", texto: "Títulos, descrições, velocidade e dados estruturados tratados de raiz." },
      { nome: "Formulários e inscrições", texto: "Pedidos de contacto, inscrições e marcações directamente no site." },
      { nome: "Ligado ao seu sistema", texto: "O site pode mostrar planos, horários ou produtos do seu portal." },
      { nome: "Domínio e alojamento", texto: "Registamos o domínio e pomos o site no ar." },
    ],
    paraQuem: ["Empresas que ainda não têm site, ou têm um que não abre bem no telemóvel", "Negócios que querem receber pedidos e inscrições pelo site", "Marcas que querem aparecer quando as procuram no Google"],
    tecnologias: ["Next.js", "React", "Tailwind CSS", "SEO técnico", "Vercel"],
    casos: ["china-express", "kings", "emana", "credinova"],
    faq: [
      CUSTO("criar um site"),
      {
        p: "Tratam do domínio .ao e do alojamento?",
        r: "Sim. Registamos o domínio, alojamos o site e configuramos o email profissional.",
      },
      {
        p: "O meu site vai aparecer no Google?",
        r: "Entregamos o site tecnicamente preparado para os motores de busca. A posição nos resultados depende também da concorrência e do tempo.",
      },
      {
        p: "Fazem lojas online?",
        r: "Sim. Podemos juntar catálogo, encomendas e pagamento por Multicaixa Express.",
      },
    ],
  },
  {
    grupo: "servico",
    slug: "pagamentos-multicaixa-express",
    nome: "Pagamentos e facturação",
    titulo: "Integração de pagamentos Multicaixa Express em Angola",
    descricao:
      "Receba pagamentos online em Angola: Multicaixa Express, referência e Unitel Money no seu site, app ou sistema, com confirmação automática.",
    h1: ["Pagamentos Multicaixa Express,", "referência e Unitel Money"],
    intro:
      "Ligamos o seu site, aplicação ou sistema aos meios de pagamento que os angolanos usam. O pagamento é confirmado sozinho e a factura pode sair no mesmo instante.",
    inclui: [
      { nome: "Multicaixa Express", texto: "O cliente aprova o pagamento no telemóvel." },
      { nome: "Pagamento por referência", texto: "Entidade e referência para pagar no Multicaixa ou no banco." },
      { nome: "Unitel Money", texto: "Mais uma forma de pagar, para quem usa a carteira móvel." },
      { nome: "Confirmação automática", texto: "O seu sistema sabe quando o pagamento entra, sem conferir à mão." },
      { nome: "Facturação certificada", texto: "Ligação a software de facturação certificado pela AGT." },
      { nome: "Reconciliação e relatórios", texto: "O que foi pago, o que falta e a quem." },
    ],
    paraQuem: ["Lojas online que querem receber sem conferir comprovativos", "Escolas, academias e condomínios que cobram todos os meses", "Empresas que querem a factura a sair sozinha quando o cliente paga"],
    tecnologias: ["Multicaixa Express", "Pagamento por referência", "Unitel Money", "Webhooks", "Facturação certificada pela AGT"],
    casos: ["china-express", "kings"],
    faq: [
      {
        p: "O que é preciso para receber por Multicaixa Express no meu site?",
        r: "Uma conta de comerciante junto de um prestador de serviços de pagamento e a integração técnica no site ou sistema. Ajudamos nas duas partes.",
      },
      {
        p: "Como sei que o cliente pagou?",
        r: "O sistema recebe a confirmação automaticamente e actualiza a encomenda, a mensalidade ou a factura.",
      },
      {
        p: "A factura sai automaticamente?",
        r: "Sim. Ligamos o seu sistema a software de facturação certificado pela AGT, e a factura é emitida quando o pagamento entra.",
      },
      {
        p: "Dá para cobrar mensalidades?",
        r: "Sim. O sistema gera as cobranças de cada mês, envia o aviso e regista o pagamento.",
      },
    ],
  },
  {
    grupo: "servico",
    slug: "email-profissional",
    nome: "Email profissional",
    titulo: "Email profissional com domínio próprio em Angola",
    descricao:
      "Email profissional em Angola com o seu domínio (nome@suaempresa.ao). Nós configuramos tudo: domínio, DNS, caixas e ligação no telemóvel.",
    h1: ["Email profissional", "com o domínio da sua empresa"],
    intro:
      "Caixas de correio com o nome da sua empresa, em vez de um endereço gratuito. A configuração é toda da nossa parte: domínio, DNS, caixas e ligação nos telemóveis e computadores.",
    inclui: [
      { nome: "Endereços com o seu domínio", texto: "nome@suaempresa.ao para cada pessoa da equipa." },
      { nome: "Configuração feita por nós", texto: "Não precisa de mexer em nada técnico." },
      { nome: "No telemóvel e no computador", texto: "Funciona nas aplicações de email que já usa." },
      { nome: "Protecção contra falsificação", texto: "SPF, DKIM e DMARC configurados, para o seu email chegar e não ser imitado." },
      { nome: "Caixas para a equipa", texto: "Criamos, repomos palavras-passe e removemos caixas quando a equipa muda." },
      { nome: "Espaço que cresce", texto: "Começa com o que precisa e aumenta quando for preciso." },
    ],
    paraQuem: ["Empresas que ainda usam endereços de email gratuitos", "Equipas que precisam de uma caixa por colaborador", "Quem não quer tratar de DNS nem de configurações"],
    tecnologias: ["Domínio próprio", "IMAP e SMTP", "SPF, DKIM e DMARC", "Webmail"],
    casos: ["credinova"],
    faq: [
      {
        p: "Preciso de ter já um domínio?",
        r: "Não. Se ainda não tiver, tratamos do registo do domínio .ao ou de outro.",
      },
      {
        p: "Posso manter as mensagens do email que já tenho?",
        r: "Sim. Podemos migrar as mensagens antigas para as caixas novas.",
      },
      {
        p: "O email profissional funciona no telemóvel?",
        r: "Sim. Ajudamos a ligar cada caixa no telemóvel e no computador de quem a usa.",
      },
      {
        p: "Quantas caixas de email posso ter?",
        r: "As que a equipa precisar. Começa com as necessárias e acrescenta quando entrar mais gente.",
      },
    ],
  },
  {
    grupo: "servico",
    slug: "alojamento-e-dominios",
    nome: "Alojamento e domínios",
    titulo: "Alojamento de sites, servidores e domínios .ao",
    descricao:
      "Registo de domínios .ao, alojamento (hospedagem) de sites e sistemas e servidores geridos em Angola, com cópias de segurança e vigilância.",
    h1: ["Alojamento, servidores", "e domínios .ao"],
    intro:
      "Registamos o seu domínio, alojamos o seu site ou sistema e mantemos os servidores a funcionar, com cópias de segurança e vigilância.",
    inclui: [
      { nome: "Registo de domínios", texto: "Tratamos do registo e da renovação do seu domínio." },
      { nome: "Alojamento", texto: "O seu site ou sistema num servidor rápido e estável." },
      { nome: "Servidores geridos", texto: "Instalamos, actualizamos e mantemos por si." },
      { nome: "Cópias de segurança", texto: "Automáticas, para repor o serviço se algo correr mal." },
      { nome: "Ligação segura", texto: "Certificado HTTPS em todos os sites e sistemas." },
      { nome: "Vigilância", texto: "Sabemos quando algo falha e respondemos." },
    ],
    paraQuem: ["Empresas com um site ou sistema a precisar de casa", "Quem quer registar ou renovar um domínio", "Negócios que não podem ficar sem o sistema"],
    tecnologias: ["Domínios .ao", "Servidores Linux", "Docker", "HTTPS", "Cópias de segurança"],
    casos: [],
    faq: [
      {
        p: "Registam domínios .ao?",
        r: "Sim. Tratamos do registo e da renovação, e ligamos o domínio ao site e ao email.",
      },
      {
        p: "Alojamento e hospedagem são a mesma coisa?",
        r: "Sim. Em Angola usam-se as duas palavras para o mesmo serviço: guardar o seu site ou sistema num servidor ligado à Internet.",
      },
      {
        p: "Podem migrar o meu site de outro alojamento?",
        r: "Sim. Fazemos a mudança e confirmamos que tudo funciona antes de desligar o alojamento antigo.",
      },
      {
        p: "O que acontece se o servidor falhar?",
        r: "Os servidores são vigiados e têm cópias de segurança automáticas, para repor o serviço.",
      },
    ],
  },
  {
    grupo: "servico",
    slug: "lojas-online",
    nome: "Lojas online",
    titulo: "Criação de lojas online em Angola",
    descricao:
      "Criamos lojas online em Angola com catálogo, carrinho, pagamento por Multicaixa Express e referência, gestão de stock e rastreio de encomendas.",
    h1: ["Criação de lojas online", "em Angola"],
    intro:
      "Construímos lojas online completas: o cliente escolhe, paga por Multicaixa Express ou referência e acompanha a encomenda. A sua equipa gere produtos, stock e pedidos num só painel.",
    inclui: [
      { nome: "Catálogo e pesquisa", texto: "Produtos por categoria, com variantes, fotografias e preços." },
      { nome: "Carrinho e checkout", texto: "Compra em poucos passos, pensada para telemóvel." },
      { nome: "Pagamento online", texto: "Multicaixa Express e pagamento por referência, com confirmação automática." },
      { nome: "Gestão de stock", texto: "Stock por produto e variante, com aviso quando está a acabar." },
      { nome: "Rastreio de encomendas", texto: "O cliente acompanha o pedido do pagamento à entrega." },
      { nome: "Promoções e relatórios", texto: "Campanhas, produtos mais vendidos e vendas por período." },
    ],
    paraQuem: ["Comércio que quer vender para todo o país", "Importadores e distribuidores com catálogo grande", "Marcas que hoje vendem só pelas redes sociais"],
    tecnologias: ["Next.js", "React", "PostgreSQL", "Multicaixa Express", "Pagamento por referência"],
    casos: ["china-express", "kings"],
    faq: [
      {
        p: "Posso receber por Multicaixa Express na minha loja online?",
        r: "Sim. A loja aceita Multicaixa Express e pagamento por referência, e o pedido é confirmado automaticamente quando o pagamento entra.",
      },
      {
        p: "Consigo gerir os produtos sozinho?",
        r: "Sim. No painel de gestão altera produtos, preços, stock e promoções sem depender de nós.",
      },
      {
        p: "A loja online funciona bem no telemóvel?",
        r: "Sim. É desenhada primeiro para telemóvel e depois adaptada ao computador.",
      },
      {
        p: "Podem ligar a loja a um sistema de entregas?",
        r: "Sim. A loja pode criar os pedidos de entrega automaticamente no nosso sistema de entregas ou no seu.",
      },
      CUSTO("criar uma loja online"),
    ],
  },
  {
    grupo: "sistema",
    slug: "erp-e-software-de-gestao",
    nome: "ERP e software de gestão",
    titulo: "ERP e software de gestão para empresas em Angola",
    descricao:
      "Desenvolvemos ERP à medida em Luanda: vendas, facturação, stock, compras e tesouraria num só sistema, adaptado ao processo da sua empresa.",
    h1: ["ERP e software de gestão", "para empresas em Angola"],
    intro:
      "Criamos sistemas ERP que juntam vendas, stock, compras e tesouraria num só lugar. Em vez de adaptar a empresa a um programa genérico, adaptamos o sistema ao processo que já funciona.",
    inclui: [
      { nome: "Vendas e facturação", texto: "Orçamentos, encomendas e facturas, ligadas a software certificado pela AGT." },
      { nome: "Stock e armazém", texto: "Entradas, saídas, lotes e localizações, com o stock sempre actualizado." },
      { nome: "Compras e fornecedores", texto: "Pedidos de compra, recepção de mercadoria e contas a pagar." },
      { nome: "Clientes", texto: "Ficha de cada cliente, com histórico e conta corrente." },
      { nome: "Tesouraria", texto: "Recebimentos, pagamentos e reconciliação." },
      { nome: "Relatórios e permissões", texto: "Indicadores por área e acesso por perfil." },
    ],
    paraQuem: ["Empresas que cresceram e já não cabem nas folhas de cálculo", "Negócios com stock, compras e vendas em sistemas separados", "Gestores que querem ver os números do dia sem pedir relatórios"],
    tecnologias: ["Next.js", "PostgreSQL", "Prisma", "API REST", "Permissões por perfil"],
    casos: ["gescolar"],
    faq: [
      {
        p: "O que é um ERP?",
        r: "É um sistema que junta num só lugar as áreas da empresa, como vendas, stock, compras e finanças, para que todos trabalhem com a mesma informação.",
      },
      {
        p: "Qual é a diferença entre um ERP à medida e um ERP de prateleira?",
        r: "O de prateleira obriga a empresa a trabalhar como o programa foi pensado. O à medida é construído para o seu processo e cresce com a empresa.",
      },
      {
        p: "O ERP emite facturas válidas para a AGT?",
        r: "A factura é emitida por software de facturação certificado pela AGT, ao qual ligamos o ERP.",
      },
      {
        p: "Podemos começar só por um módulo?",
        r: "Sim. É comum começar pela área que mais pesa, como o stock ou as vendas, e acrescentar as outras depois.",
      },
      CUSTO("um ERP à medida"),
    ],
  },
  {
    grupo: "sistema",
    slug: "gestao-de-condominios",
    nome: "Gestão de condomínios",
    titulo: "Sistema de gestão de condomínios em Angola",
    descricao:
      "Software de gestão de condomínios: quotas, conciliação de pagamentos, dívidas, avisos e portal do condómino. Para administradoras e condomínios em Angola.",
    h1: ["Sistema de gestão", "de condomínios em Angola"],
    intro:
      "Criamos sistemas que tiram a administração do condomínio das folhas de cálculo: quotas emitidas todos os meses, pagamentos conciliados e cada condómino a ver a sua conta.",
    inclui: [
      { nome: "Fracções e condóminos", texto: "Cadastro de cada fracção, proprietário e inquilino." },
      { nome: "Orçamento e quotas", texto: "Rateio do orçamento e emissão mensal das quotas." },
      { nome: "Conciliação de pagamentos", texto: "Cada comprovativo é ligado à quota que paga." },
      { nome: "Dívidas e avisos", texto: "Avisos automáticos e histórico de cada dívida." },
      { nome: "Portal do condómino", texto: "Cada morador vê a sua conta, os avisos e os documentos." },
      { nome: "Cartões de acesso e parque", texto: "Controlo de cartões, viaturas e lugares." },
    ],
    paraQuem: ["Administradoras com vários condomínios", "Comissões de moradores", "Condomínios empresariais e parques de escritórios"],
    tecnologias: ["Next.js", "NestJS", "PostgreSQL", "Portal do condómino", "API e webhooks"],
    casos: ["belas-business-park"],
    faq: [
      {
        p: "Para quem serve um sistema de gestão de condomínios?",
        r: "Para administradoras, comissões de moradores e gestores de condomínios residenciais ou empresariais.",
      },
      {
        p: "Os condóminos conseguem ver a sua conta?",
        r: "Sim. Cada condómino entra no portal e vê as quotas, os pagamentos, os avisos e os documentos.",
      },
      {
        p: "Como são registados os pagamentos das quotas?",
        r: "O comprovativo é ligado à quota que paga. Também podemos integrar o pagamento por referência, para a confirmação ser automática.",
      },
      {
        p: "O sistema serve para vários condomínios?",
        r: "Sim. Cada condomínio tem os seus dados separados e a administradora gere todos no mesmo sistema.",
      },
      CUSTO("um sistema de gestão de condomínios"),
    ],
  },
  {
    grupo: "sistema",
    slug: "sistema-de-entregas",
    nome: "Entregas e estafetas",
    titulo: "Sistema de entregas e estafetas em Angola",
    descricao:
      "Sistema de gestão de entregas para Luanda: pedidos por portal ou API, app do estafeta, rastreio para o cliente e prova de entrega com foto e GPS.",
    h1: ["Sistema de entregas", "e estafetas em Angola"],
    intro:
      "Temos um sistema de entregas completo: o comerciante cria o pedido, o estafeta recebe-o na aplicação e o cliente acompanha a entrega até à porta.",
    inclui: [
      { nome: "Portal do comerciante", texto: "Criar pedidos e acompanhar cada entrega." },
      { nome: "API para lojas online", texto: "Pedidos criados directamente pelo seu site ou sistema." },
      { nome: "Aplicação do estafeta", texto: "Entregas atribuídas, leitura de QR Code e ganhos." },
      { nome: "Prova de entrega", texto: "Foto, assinatura e GPS em cada entrega." },
      { nome: "Rastreio para o cliente", texto: "Uma ligação para acompanhar a entrega, sem instalar nada." },
      { nome: "Painel de operação", texto: "Atribuição de estafetas, preços e controlo das entregas." },
    ],
    paraQuem: ["Empresas de entregas e de estafetas", "Lojas online com entrega própria", "Restaurantes e comércio com frota"],
    tecnologias: ["Next.js", "React Native", "PostgreSQL", "GPS", "QR Code", "API para lojas"],
    casos: ["delivery-express"],
    faq: [
      {
        p: "Como funciona o sistema de entregas?",
        r: "O comerciante cria o pedido no portal ou pela API. O sistema atribui um estafeta, que recolhe e entrega com prova. O comerciante e o cliente acompanham tudo.",
      },
      {
        p: "Os estafetas precisam de uma aplicação?",
        r: "Sim. A aplicação mostra as entregas atribuídas, lê o QR Code da encomenda e regista a prova de entrega.",
      },
      {
        p: "Como é que o cliente sabe onde está a encomenda?",
        r: "Recebe uma ligação de rastreio e acompanha a entrega no telemóvel, sem instalar nada.",
      },
      {
        p: "Posso ligar a minha loja online ao sistema?",
        r: "Sim. A loja cria os pedidos de entrega automaticamente através da API.",
      },
      {
        p: "O sistema pode ser adaptado à minha empresa de entregas?",
        r: "Sim. Adaptamos preços, zonas, marca e regras de operação.",
      },
    ],
  },
  {
    grupo: "sistema",
    slug: "sistema-de-gestao-escolar",
    nome: "Gestão escolar",
    titulo: "Sistema de gestão escolar para Angola",
    descricao:
      "GesColar: sistema de gestão escolar feito para Angola. Portaria com QR, propinas por Multicaixa Express e Unitel Money, turmas, horários e pautas.",
    h1: ["Sistema de gestão escolar", "feito para Angola"],
    intro:
      "A GesColar junta o dia inteiro da escola num só sistema: a entrada na portaria, as aulas, a tesouraria, as pautas e o portal dos encarregados.",
    inclui: [
      { nome: "Portaria com QR", texto: "Entradas registadas à porta, com leitura de QR." },
      { nome: "Turmas e horários", texto: "Turmas, disciplinas e horários de cada ano." },
      { nome: "Propinas e recibos", texto: "Multicaixa Express, Unitel Money, numerário e transferência, com recibo na hora." },
      { nome: "Avaliações e pautas", texto: "Notas lançadas pelos professores e pauta feita." },
      { nome: "Portal do encarregado", texto: "Os encarregados acompanham tudo no portal." },
      { nome: "Um menu por papel", texto: "Administração, secretaria, tesouraria, professor e portaria vêem só o que lhes cabe." },
    ],
    paraQuem: ["Colégios e escolas privadas", "Escolas com várias turmas e muitos pagamentos por mês", "Direcções que querem as contas e as notas no mesmo sítio"],
    tecnologias: ["Next.js", "PostgreSQL", "Multicaixa Express", "Unitel Money", "QR Code"],
    casos: ["gescolar"],
    faq: [
      {
        p: "O que é a GesColar?",
        r: "É o sistema de gestão escolar da Starting Point, feito para as escolas de Angola. Cada escola tem o seu próprio espaço, da portaria à pauta.",
      },
      {
        p: "Os encarregados conseguem pagar as propinas online?",
        r: "Sim. A GesColar aceita Multicaixa Express e Unitel Money, além de numerário e transferência, e emite o recibo na hora.",
      },
      {
        p: "Quanto custa a GesColar?",
        r: "Há um plano grátis e planos pagos em kwanzas. Os preços estão em gescolar.startingpoint.ao.",
      },
      {
        p: "Como é que a minha escola começa a usar?",
        r: "Cria a escola em gescolar.startingpoint.ao e começa a configurar turmas, alunos e propinas.",
      },
    ],
  },
];

export const servicoPorSlug = (slug: string) => servicos.find((s) => s.slug === slug);

export const faqGeral: Pergunta[] = [
  {
    p: "O que faz a Starting Point?",
    r: "Somos uma empresa de tecnologia em Luanda. Desenvolvemos software à medida, ERP, aplicações móveis e sites, integramos pagamentos e tratamos do email profissional, do alojamento e dos domínios. Temos também sistemas de gestão de condomínios e de entregas.",
  },
  {
    p: "Fazem aplicações para Android e iPhone?",
    r: "Sim. Construímos as duas versões a partir da mesma base e tratamos da publicação na Google Play e na App Store.",
  },
  {
    p: "Integram Multicaixa Express no meu site ou sistema?",
    r: "Sim. Integramos Multicaixa Express, pagamento por referência e Unitel Money, com confirmação automática do pagamento.",
  },
  {
    p: "Tratam do email e do domínio da empresa?",
    r: "Sim. Registamos o domínio e criamos as caixas de email profissional. A configuração é toda da nossa parte.",
  },
  {
    p: "Fazem atendimento com agentes de IA?",
    r: "Isso é com a Sanjila, a empresa do nosso ecossistema dedicada ao atendimento por voz e por texto.",
  },
  {
    p: "Como peço um orçamento?",
    r: "Preencha o pedido de orçamento no site: são três perguntas. Depois de uma conversa, enviamos uma proposta por escrito com o âmbito, o prazo e o preço. Também pode escrever para geral@startingpoint.ao.",
  },
];
