import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { OFFER_SLUGS } from "@/content/offers";
import { CASE_STUDIES } from "@/content/realizacje";

const BASE = "https://apios.pl";

/** Statyczne ścieżki (bez prefiksu = PL, z /en = EN). */
const PATHS = [
  "",
  "/oferta",
  ...OFFER_SLUGS.map((s) => `/oferta/${s}`),
  "/realizacje",
  ...CASE_STUDIES.map((c) => `/realizacje/${c.slug}`),
  "/blog",
  ...POSTS.map((p) => `/blog/${p.slug}`),
  "/o-nas",
  "/kontakt",
  "/polityka-prywatnosci",
  "/regulamin",
  "/mapa-strony",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.flatMap((path) => {
    const pl = `${BASE}${path || "/"}`;
    const en = `${BASE}/en${path}`;
    const priority = path === "" ? 1 : path.startsWith("/oferta") ? 0.8 : 0.5;
    return [
      {
        url: pl,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority,
        alternates: { languages: { pl, en } },
      },
    ];
  });
}
