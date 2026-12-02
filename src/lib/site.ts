/**
 * Adresse publique du site, sans barre finale. Sert aux adresses canoniques,
 * au plan du site, au robots.txt et aux images de partage.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://citagroupe.re"
).replace(/\/+$/, "");
