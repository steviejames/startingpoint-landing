import { lerPedido, normalizarTelefone, resumoPedido, type Pedido } from "@/lib/orcamento";

/* Recebe o pedido de orçamento e entrega-o à equipa.
   Destino: caixa do atendimento (Chatwoot), pela API pública de uma caixa
   do tipo "API". Configura-se com duas variáveis de ambiente:
     CHATWOOT_URL               ex.: https://atendimento.exemplo.ao
     CHATWOOT_INBOX_IDENTIFIER  identificador público da caixa
   Sem elas a API responde 503 e o formulário oferece o envio por email,
   para o pedido não se perder. */

const ESPERA = 8000;

async function chatwoot(caminho: string, corpo: unknown) {
  const base = process.env.CHATWOOT_URL!.replace(/\/$/, "");
  const caixa = process.env.CHATWOOT_INBOX_IDENTIFIER!;
  const r = await fetch(`${base}/public/api/v1/inboxes/${caixa}${caminho}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
    signal: AbortSignal.timeout(ESPERA),
  });
  if (!r.ok) throw new Error(`atendimento respondeu ${r.status} em ${caminho || "/"}`);
  return r.json();
}

async function entregar(p: Pedido) {
  const contacto = await chatwoot("/contacts", {
    name: p.empresa ? `${p.nome} (${p.empresa})` : p.nome,
    email: p.email || undefined,
    phone_number: normalizarTelefone(p.telefone) ?? undefined,
    custom_attributes: { origem: "Pedido de orçamento no site", empresa: p.empresa || undefined },
  });
  const conversa = await chatwoot(`/contacts/${contacto.source_id}/conversations`, {
    custom_attributes: { servicos: p.servicos.join(", "), fase: p.fase, origem: p.origem || undefined },
  });
  await chatwoot(`/contacts/${contacto.source_id}/conversations/${conversa.id}/messages`, {
    content: resumoPedido(p),
  });
}

/* travão simples contra envios em rajada (por instância do servidor) */
const envios = new Map<string, number[]>();
function emRajada(ip: string) {
  const agora = Date.now();
  const recentes = (envios.get(ip) ?? []).filter((t) => agora - t < 10 * 60_000);
  recentes.push(agora);
  envios.set(ip, recentes);
  if (envios.size > 5000) envios.clear();
  return recentes.length > 5;
}

export async function POST(req: Request) {
  let corpo: Record<string, unknown>;
  try {
    corpo = await req.json();
  } catch {
    return Response.json({ erro: "pedido-invalido" }, { status: 400 });
  }

  // campo-armadilha: as pessoas não o vêem; os robôs preenchem-no. Finge-se sucesso.
  if (typeof corpo.site === "string" && corpo.site.trim() !== "") return Response.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconhecido";
  if (emRajada(ip)) return Response.json({ erro: "demasiados-pedidos" }, { status: 429 });

  const lido = lerPedido(corpo);
  if (!lido.ok) return Response.json({ erro: "dados-invalidos", erros: lido.erros }, { status: 422 });

  if (!process.env.CHATWOOT_URL || !process.env.CHATWOOT_INBOX_IDENTIFIER) {
    console.error("[orcamento] pedido recebido mas o destino não está configurado");
    return Response.json({ erro: "sem-destino" }, { status: 503 });
  }

  try {
    await entregar(lido.pedido);
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[orcamento] falha ao entregar o pedido:", e instanceof Error ? e.message : e);
    return Response.json({ erro: "falha-na-entrega" }, { status: 502 });
  }
}
