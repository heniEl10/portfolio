import type { Metadata } from "next";
import { getContent, localePath, type Lang } from "@/content/site";

/** Per-page metadata with canonical URL and EN/FR alternates. */
export function pageMeta(lang: Lang, path: string, title?: string, description?: string): Metadata {
  const { profile } = getContent(lang);
  const desc = description ?? profile.metaDescription;
  const url = localePath(lang, path);
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: {
      canonical: url,
      languages: { en: localePath("en", path), fr: localePath("fr", path), "x-default": localePath("en", path) },
    },
    openGraph: {
      type: "website",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      url,
      siteName: "Hani El Khalfi",
      title: title ? `${title} · Hani El Khalfi` : profile.metaTitle,
      description: desc,
    },
  };
}
