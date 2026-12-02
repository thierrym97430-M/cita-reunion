import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { tousLesSlugs } from "@/lib/agences";

/**
 * Plan du site : l'accueil et une page de parrainage par agence. Les pages
 * légales sont volontairement absentes (elles sont en noindex).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const maintenant = new Date();
  return [
    { url: SITE_URL, lastModified: maintenant, changeFrequency: "monthly", priority: 1 },
    ...tousLesSlugs().map((slug) => ({
      url: `${SITE_URL}/${slug}/parrainage`,
      lastModified: maintenant,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
