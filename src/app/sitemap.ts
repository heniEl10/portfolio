import type { MetadataRoute } from "next";
import { getContent, localePath, person } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", ...getContent("en").projects.map((p) => `/work/${p.slug}`)];
  return paths.map((path) => ({
    url: `${person.site}${localePath("en", path)}`,
    alternates: { languages: { en: `${person.site}${localePath("en", path)}`, fr: `${person.site}${localePath("fr", path)}` } },
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
