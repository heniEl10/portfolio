"use client";

import { usePathname } from "next/navigation";
import { getContent, langFromPath, person } from "@/content/site";

export function Footer() {
  const { ui, profile } = getContent(langFromPath(usePathname() || "/"));
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {person.name} · {profile.location}
        </p>
        <div className="flex flex-wrap gap-5">
          <a className="link-underline hover:text-ink" href={`mailto:${person.email}`}>
            {ui.footer.email}
          </a>
          <a className="link-underline hover:text-ink" href={person.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="link-underline hover:text-ink" href={person.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="link-underline hover:text-ink" href={person.resume} target="_blank" rel="noopener noreferrer">
            {ui.footer.resume}
          </a>
        </div>
      </div>
    </footer>
  );
}
