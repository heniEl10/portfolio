import { HomePage } from "@/views/HomePage";
import { pageMeta } from "@/lib/meta";
import { getContent } from "@/content/site";

export const metadata = { ...pageMeta("fr", "/"), title: { absolute: getContent("fr").profile.metaTitle } };

export default function Page() {
  return <HomePage lang="fr" />;
}
