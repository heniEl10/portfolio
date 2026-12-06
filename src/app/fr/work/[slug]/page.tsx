import type { Metadata } from "next";
import { CaseStudyPage } from "@/views/CaseStudyPage";
import { pageMeta } from "@/lib/meta";
import { getContent } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getContent("fr").projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getContent("fr").projects.find((x) => x.slug === slug);
  return p ? pageMeta("fr", `/work/${slug}`, p.title, p.summary) : {};
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  return <CaseStudyPage lang="fr" slug={slug} />;
}
