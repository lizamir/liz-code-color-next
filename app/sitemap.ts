import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/content";

export const dynamic = "force-static";

/** The list of pages for search engines. No dates: a build time is not when a page really changed. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE.url}/`, priority: 1 },
    ...PROJECTS.map((p) => ({ url: `${SITE.url}/work/${p.slug}/`, priority: 0.8 })),
    { url: `${SITE.url}/dev/`, priority: 0.7 },
    { url: `${SITE.url}/resume/`, priority: 0.6 },
    { url: `${SITE.url}/accessibility/`, priority: 0.2 },
  ];
}
