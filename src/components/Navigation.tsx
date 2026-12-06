"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/content/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience", desktopOnly: true },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-serif text-lg font-medium tracking-tight">
          Hani El Khalfi
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-md px-2 py-1.5 text-sm transition-colors hover:text-ink sm:px-2.5 ${
                pathname === l.href ? "text-ink" : "text-muted"
              } ${"desktopOnly" in l ? "hidden sm:inline-block" : ""}`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 hidden rounded-md border border-rule px-3 py-1.5 text-sm text-ink transition-colors hover:border-ink sm:inline-block"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
