import type { MetadataRoute } from "next";
import { services } from "@/lib/services";

const BASE_URL = "https://veyronsoft.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/hizmetler/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const servicePagesEn: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/en/services/${s.slugEn}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const servicePagesDe: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/de/leistungen/${s.slugDe}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    { url: BASE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/en`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/de`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE_URL}/hizmetler`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/en/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/de/leistungen`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...servicePages,
    ...servicePagesEn,
    ...servicePagesDe,
    { url: `${BASE_URL}/projeler`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/en/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/de/projekte`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/hakkimizda`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/en/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/de/ueber-uns`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/iletisim`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/en/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/de/kontakt`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
