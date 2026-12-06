"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContent, langFromPath, localePath } from "@/content/site";

export default function NotFound() {
  const lang = langFromPath(usePathname() || "/");
  const t = getContent(lang).ui.notFound;
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight">{t.title}</h1>
      <Link href={localePath(lang)} className="mt-8 inline-block text-accent hover:underline">
        {t.back}
      </Link>
    </div>
  );
}
