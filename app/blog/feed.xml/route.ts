import { artigosPorData } from "@/lib/blog";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* Feed RSS do blog, para leitores de notícias e agregadores */
export function GET() {
  const itens = artigosPorData()
    .map(
      (a) => `    <item>
      <title>${xml(a.titulo)}</title>
      <link>${SITE.url}/blog/${a.slug}</link>
      <guid isPermaLink="true">${SITE.url}/blog/${a.slug}</guid>
      <pubDate>${new Date(`${a.publicado}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(a.descricao)}</description>
    </item>`
    )
    .join("\n");
  const corpo = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog da ${xml(SITE.nome)}</title>
    <link>${SITE.url}/blog</link>
    <description>Tecnologia e regras para as empresas em Angola, em linguagem simples.</description>
    <language>pt-AO</language>
${itens}
  </channel>
</rss>
`;
  return new Response(corpo, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
