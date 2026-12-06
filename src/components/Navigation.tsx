"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { getContent, langFromPath, localePath, person, type Lang } from "@/content/site";

/** Same page in the other language: /about ↔ /fr/about, /work/x ↔ /fr/work/x. */
function otherLangPath(pathname: string, lang: Lang): string {
  if (lang === "fr") return pathname.replace(/^\/fr(?=\/|$)/, "") || "/";
  return localePath("fr", pathname);
}

export function Navigation() {
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const { ui } = getContent(lang);

  // The root layout renders <html lang="en">; correct it on French pages.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const links = [
    { href: `${localePath(lang)}#work`, label: ui.nav.work, desktopOnly: false },
    { href: `${localePath(lang)}#experience`, label: ui.nav.experience, desktopOnly: true },
    { href: localePath(lang, "/about"), label: ui.nav.about, desktopOnly: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-5 sm:px-8">
        <Link href={localePath(lang)} className="shrink-0 font-serif text-lg font-medium tracking-tight">
          {person.name}
        </Link>
        <div className="flex items-center gap-0.5 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-2 py-1.5 text-sm transition-colors hover:text-ink sm:px-2.5 ${
                pathname === l.href ? "text-ink" : "text-muted"
              } ${l.desktopOnly ? "hidden sm:inline-block" : ""}`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={person.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden rounded-md border border-rule px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink sm:inline-block"
          >
            {ui.nav.resume}
          </a>
          <Link
            href={otherLangPath(pathname, lang)}
            hrefLang={lang === "en" ? "fr" : "en"}
            aria-label={ui.switchLang.aria}
            className="ml-1 rounded-md px-1.5 py-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            {ui.switchLang.label}
          </Link>
          <ThemeToggle label={ui.theme} />
        </div>
      </nav>
    </header>
  );
}
