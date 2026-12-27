import type { MetadataRoute } from "next";
import { PROJECT_SLOTS } from "@/lib/content";
import { PAPERS } from "@/lib/papers";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().replace(/\/$/, "");
  const staticPages = ["", "/papers", "/faq", "/privacy"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/papers" ? 0.9 : 0.7,
  }));

  const paperPages = PAPERS.flatMap((p) => [
    {
      url: `${base}/papers/${p.slug}`,
      lastModified: new Date(p.publicationDate),
      changeFrequency: "monthly" as const,
      priority: 0.95,
    },
    {
      url: `${base}${p.pdfPath}`,
      lastModified: new Date(p.publicationDate),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
  ]);

  const projectPages = PROJECT_SLOTS.filter((p) => p.enabled).map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.id === "01" ? 0.95 : 0.85,
  }));

  return [...staticPages, ...paperPages, ...projectPages];
}
