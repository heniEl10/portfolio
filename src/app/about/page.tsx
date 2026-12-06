import type { Metadata } from "next";
import Image from "next/image";
import { profile, education, certifications, languages } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Background, education and how Hani El Khalfi works.",
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <header className="fade-up grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            From data science to the plumbing of payments.
          </h1>
        </div>
        <Image src="/images/IMG_4054.jpg" alt={profile.name} width={128} height={128} className="h-32 w-32 rounded-full object-cover" />
      </header>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-ink-soft">
        <p>
          I&apos;m a backend engineer based in Casablanca. I studied computer engineering, then data science, and started
          my career in machine learning: emotion recognition for an assistive robot, NLP for recruiting, and a
          speech-recognition training platform for Moroccan Darija.
        </p>
        <p>
          At Woliz I moved closer to the money. I now build the services behind bill payments and mobile top-ups for
          neighborhood shops, and lead the app their field agents use every day. The work I enjoy most is making systems
          trustworthy: clear contracts, signed requests, ledgers that explain every state, and reconciliation that
          catches what doesn&apos;t add up.
        </p>
        <p>
          I write the spec before the code, ship in small branches, and use AI tools (Claude Code, MCP, Playwright) to
          move faster without skipping tests.
        </p>
      </div>

      <section className="mt-16 border-t border-rule pt-10">
        <h2 className="eyebrow text-ink">Education</h2>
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
          <h2 className="eyebrow text-ink">Certification</h2>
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
          <h2 className="eyebrow text-ink">Languages</h2>
          <ul className="mt-4 space-y-1">
            {languages.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-16 flex flex-wrap gap-3">
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper hover:opacity-85">
          Download resume
        </a>
        <a href={`mailto:${profile.email}`} className="rounded-md border border-rule px-5 py-2.5 text-sm font-medium hover:border-ink">
          {profile.email}
        </a>
      </div>
    </div>
  );
}
