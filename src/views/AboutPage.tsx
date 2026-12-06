import Image from "next/image";
import { getContent, person, type Lang } from "@/content/site";

export function AboutPage({ lang }: { lang: Lang }) {
  const { ui, aboutBio, education, certifications, languages } = getContent(lang);
  const t = ui.about;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <header className="fade-up grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{t.title}</h1>
        </div>
        <Image src={person.photo} alt={person.name} width={128} height={128} className="h-32 w-32 rounded-full object-cover" />
      </header>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
        {aboutBio.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="eyebrow text-ink">{t.education}</h2>
        <ul className="mt-5 space-y-4">
          {education.map((e) => (
            <li key={e.degree} className="flex flex-col justify-between gap-1 sm:flex-row sm:gap-6">
              <div>
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}</p>
              </div>
              <span className="font-mono text-xs leading-6 text-muted">{e.period}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 grid gap-10 border-t border-rule pt-10 sm:grid-cols-2">
        <div>
          <h2 className="eyebrow text-ink">{t.certification}</h2>
          {certifications.map((c) => (
            <p key={c.name} className="mt-4">
              <span className="font-medium">{c.name}</span>
              <br />
              <span className="text-sm text-muted">
                {c.issuer} · {c.year}
              </span>
            </p>
          ))}
        </div>
        <div>
          <h2 className="eyebrow text-ink">{t.languages}</h2>
          <ul className="mt-4 space-y-1">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-16 flex flex-wrap gap-3">
        <a href={person.resume} target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:opacity-85">
          {t.download}
        </a>
        <a href={`mailto:${person.email}`} className="break-all rounded-md border border-rule px-5 py-2.5 text-sm font-medium hover:border-ink">
          {person.email}
        </a>
      </div>
    </div>
  );
}
