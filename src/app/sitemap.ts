import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...site.nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
