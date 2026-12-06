import { AboutPage } from "@/views/AboutPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "/about", "À propos", "Parcours, formation et méthode de travail de Hani El Khalfi.");

export default function Page() {
  return <AboutPage lang="fr" />;
}
