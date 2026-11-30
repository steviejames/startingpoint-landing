/* Pedido de orçamento: tipos e validação partilhados pelo formulário e pela API */

export const FASES = [
  { id: "ideia", nome: "Só tenho a ideia", texto: "Ainda não há nada feito." },
  { id: "melhorar", nome: "Já tenho algo", texto: "Quero melhorar ou substituir o que existe." },
  { id: "urgente", nome: "Preciso de começar já", texto: "Tenho prazo ou um problema a resolver." },
] as const;

export const SEM_CERTEZA = "Ainda não sei";

export type Pedido = {
  /** nomes dos serviços escolhidos */
  servicos: string[];
  /** id de FASES */
  fase: string;
  mensagem: string;
  nome: string;
  empresa: string;
  telefone: string;
  email: string;
  /** de onde veio: página, serviço pré-escolhido, campanha */
  origem: string;
};

export type Erros = Partial<Record<"servicos" | "fase" | "nome" | "contacto" | "telefone" | "email" | "mensagem", string>>;

const limpa = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Devolve o número em formato internacional (+244…), ou null se não for válido. */
export function normalizarTelefone(valor: string): string | null {
  const s = valor.replace(/[\s().-]/g, "");
  if (!s) return null;
  if (/^\+\d{8,15}$/.test(s)) return s;
  if (/^00\d{8,15}$/.test(s)) return `+${s.slice(2)}`;
  if (/^244\d{9}$/.test(s)) return `+${s}`;
  if (/^9\d{8}$/.test(s)) return `+244${s}`; // telemóvel angolano
  return null;
}

export const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function validarPasso(passo: number, p: Pedido): Erros {
  const e: Erros = {};
  if (passo === 0 && p.servicos.length === 0) e.servicos = "Escolha pelo menos uma opção.";
  if (passo === 1 && !FASES.some((f) => f.id === p.fase)) e.fase = "Escolha a opção que mais se aproxima.";
  if (passo === 2) {
    if (p.nome.trim().length < 2) e.nome = "Diga-nos o seu nome.";
    const tel = p.telefone.trim();
    const mail = p.email.trim();
    if (!tel && !mail) e.contacto = "Deixe um telefone ou um email para respondermos.";
    if (tel && !normalizarTelefone(tel)) e.telefone = "Confirme o número. Exemplo: 923 456 789.";
    if (mail && !emailValido(mail)) e.email = "Confirme o email.";
  }
  return e;
}

/** Limpa e valida um pedido vindo de fora. Usado pela API. */
export function lerPedido(corpo: unknown): { ok: true; pedido: Pedido } | { ok: false; erros: Erros } {
  const c = (corpo ?? {}) as Record<string, unknown>;
  const pedido: Pedido = {
    servicos: Array.isArray(c.servicos) ? c.servicos.map((s) => limpa(s, 60)).filter(Boolean).slice(0, 12) : [],
    fase: limpa(c.fase, 20),
    mensagem: limpa(c.mensagem, 1000),
    nome: limpa(c.nome, 80),
    empresa: limpa(c.empresa, 80),
    telefone: limpa(c.telefone, 30),
    email: limpa(c.email, 120).toLowerCase(),
    origem: limpa(c.origem, 200),
  };
  const erros = { ...validarPasso(0, pedido), ...validarPasso(1, pedido), ...validarPasso(2, pedido) };
  return Object.keys(erros).length ? { ok: false, erros } : { ok: true, pedido };
}

/** O pedido em texto simples, para a equipa ler de uma vez. */
export function resumoPedido(p: Pedido): string {
  const fase = FASES.find((f) => f.id === p.fase)?.nome ?? p.fase;
  const linhas = ["Pedido de orçamento pelo site", "", `Precisa de: ${p.servicos.join(", ")}`, `Ponto de situação: ${fase}`];
  if (p.mensagem) linhas.push(`Mensagem: ${p.mensagem}`);
  linhas.push("", `Nome: ${p.nome}`);
  if (p.empresa) linhas.push(`Empresa: ${p.empresa}`);
  if (p.telefone) linhas.push(`Telefone: ${normalizarTelefone(p.telefone) ?? p.telefone}`);
  if (p.email) linhas.push(`Email: ${p.email}`);
  if (p.origem) linhas.push(`Origem: ${p.origem}`);
  return linhas.join("\n");
}
