import { HomePage } from "@/views/HomePage";
import { Ride } from "@/ride/Ride";
import { pageMeta } from "@/lib/meta";
import { getContent } from "@/content/site";

export const metadata = { ...pageMeta("fr", "/"), title: { absolute: getContent("fr").profile.metaTitle } };

export default function Page() {
  return (
    <>
      <Ride lang="fr" />
      <div id="classic" className="scroll-mt-16">
        <HomePage lang="fr" />
      </div>
    </>
  );
}
