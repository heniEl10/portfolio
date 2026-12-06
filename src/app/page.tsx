import { HomePage } from "@/views/HomePage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/");

export default function Page() {
  return <HomePage lang="en" />;
}
