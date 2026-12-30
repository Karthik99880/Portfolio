import type { MetadataRoute } from "next";
import { projectPages, projects, siteConfig } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = projects
    .filter((p) => projectPages[p.slug])
    .map((p) => ({ url: `${siteConfig.url}/work/${p.slug}`, lastModified: projectPages[p.slug].updated }));
  return [{ url: siteConfig.url }, ...pages];
}
