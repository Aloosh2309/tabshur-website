import type { MetadataRoute } from "next";
import { readContent } from "@/lib/content";
import type { Project } from "@/lib/types";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://tabshur.sa";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await readContent<Project[]>("projects");
  const pages: MetadataRoute.Sitemap = [];
  for (const l of ["ar", "en"]) {
    pages.push(
      { url: `${BASE}/${l}`, priority: 1 },
      { url: `${BASE}/${l}/work`, priority: 0.9 },
      { url: `${BASE}/${l}/media`, priority: 0.6 },
      { url: `${BASE}/${l}/contact`, priority: 0.7 }
    );
    for (const p of projects.filter((x) => x.published)) {
      pages.push({ url: `${BASE}/${l}/work/${p.slug}`, priority: 0.8 });
    }
  }
  return pages;
}
