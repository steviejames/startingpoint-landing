import type { MetadataRoute } from "next";
import { servicos } from "@/lib/servicos";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    { url: SITE.url, lastModified: agora, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE.url}/portefolio`, lastModified: agora, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/orcamento`, lastModified: agora, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/sobre`, lastModified: agora, changeFrequency: "monthly", priority: 0.7 },
    ...servicos.map((s) => ({
      url: `${SITE.url}/servicos/${s.slug}`,
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { url: `${SITE.url}/jobs`, lastModified: agora, changeFrequency: "monthly", priority: 0.4 },
  ];
}
