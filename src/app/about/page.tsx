import { AboutPage } from "@/views/AboutPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("en", "/about", "About", "Background, education and how Hani El Khalfi works.");

export default function Page() {
  return <AboutPage lang="en" />;
}
