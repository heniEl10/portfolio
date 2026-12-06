import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getContent, localePath, person, type Lang } from "@/content/site";
import { LiveLedger } from "@/components/LiveLedger";
import { PaymentAnatomy } from "@/components/PaymentAnatomy";

export function HomePage({ lang }: { lang: Lang }) {
  const { ui, profile, projects, experience, capabilities } = getContent(lang);
  const t = ui.home;
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      {/* ---------- Hero ---------- */}
      <section className="fade-up grid gap-10 pb-20 pt-16 sm:pt-24 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="eyebrow">{profile.role}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">{profile.headline}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="#work" className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85">
              {ui.hero.seeWork}
            </Link>
            <a href={`mailto:${person.email}`} className="rounded-md border border-rule px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink">
              {ui.hero.contact}
            </a>
            <span className="flex items-center gap-2 pl-1 text-sm text-muted">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {profile.availability}
            </span>
          </div>
        </div>
        <Image
          src={person.photo}
          alt={person.name}
          width={176}
          height={176}
          priority
          className="hidden h-44 w-44 rounded-full object-cover md:block"
        />
      </section>

      {/* ---------- Selected work ---------- */}
      <section id="work" className="scroll-mt-20 border-t border-rule py-16">
        <div className="flex items-baseline justify-between">
          <h2 className="font-serif text-3xl tracking-tight">{t.selectedWork}</h2>
          <span className="eyebrow">{t.caseStudies}</span>
        </div>
        <ol className="mt-8">
          {featured.map((p, i) => (
            <li key={p.slug} className="border-b border-rule last:border-b-0">
              <Link href={localePath(lang, `/work/${p.slug}`)} className="group grid gap-3 py-8 sm:grid-cols-[3rem_1fr_auto] sm:gap-6">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="eyebrow text-accent">{p.kicker}</p>
                  <h3 className="mt-2 font-serif text-2xl tracking-tight group-hover:text-accent sm:text-[1.7rem]">{p.title}</h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{p.summary}</p>
                  {p.metrics && (
                    <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="sr-only">{m.label}</dt>
                          <dd>
                            <span className="font-serif text-xl text-ink">{m.value}</span>{" "}
                            <span className="text-sm text-muted">{m.label}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mt-4 font-mono text-xs text-muted">{p.stack.join(" · ")}</p>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted sm:flex-col sm:items-end">
                  <span>{p.org}</span>
                  <span className="hidden sm:inline">{p.period}</span>
                  <ArrowUpRight
                    size={20}
                    className="mt-auto text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <h3 className="eyebrow mt-14">{t.moreProjects}</h3>
        <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2">
          {more.map((p) => (
            <Link key={p.slug} href={localePath(lang, `/work/${p.slug}`)} className="group bg-paper p-6 transition-colors hover:bg-surface">
              <div className="flex items-start justify-between gap-4">
                <h4 className="font-medium group-hover:text-accent">{p.title}</h4>
                <span className="shrink-0 font-mono text-xs text-muted">{p.period}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.summary}</p>
              <p className="mt-3 font-mono text-[11px] text-muted">{p.stack.join(" · ")}</p>
            </Link>
          ))}
          {more.length % 2 === 1 && (
            <a
              href={person.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden flex-col justify-between bg-paper p-6 transition-colors hover:bg-surface sm:flex"
            >
              <p className="eyebrow">{t.openSource}</p>
              <p className="mt-6 flex items-center gap-1.5 font-medium group-hover:text-accent">
                {t.moreOnGithub} <ArrowUpRight size={16} />
              </p>
            </a>
          )}
        </div>
      </section>

      {/* ---------- System in motion ---------- */}
      <section className="border-t border-rule py-16">
        <h2 className="font-serif text-3xl tracking-tight">{t.motionTitle}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{t.motionText}</p>
        <div className="mt-8">
          <LiveLedger t={ui.ledger} locale={lang === "fr" ? "fr-FR" : "en-GB"} />
        </div>
      </section>

      {/* ---------- Anatomy of a payment ---------- */}
      <section className="border-t border-rule py-16">
        <p className="eyebrow text-accent">{ui.anatomy.eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl tracking-tight">{ui.anatomy.title}</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{ui.anatomy.intro}</p>
        <div className="mt-8">
          <PaymentAnatomy t={ui.anatomy} />
        </div>
      </section>

      {/* ---------- Capabilities ---------- */}
      <section className="border-t border-rule py-16">
        <h2 className="font-serif text-3xl tracking-tight">{t.bring}</h2>
        <div className="mt-8 grid gap-10 sm:grid-cols-3">
          {capabilities.map((c) => (
            <div key={c.title}>
              <h3 className="eyebrow text-ink">{c.title}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="scroll-mt-20 border-t border-rule py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-serif text-3xl tracking-tight">{t.experience}</h2>
          <a href={person.resume} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-muted hover:text-ink">
            {t.fullResume}
          </a>
        </div>
        <ol className="mt-8">
          {experience.map((e) => (
            <li key={e.role + e.period} className="grid gap-1 border-b border-rule py-6 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8">
              <span className="font-mono text-xs leading-6 text-muted">{e.period}</span>
              <div>
                <p className="font-medium">
                  {e.role} <span className="text-muted">· {e.org}</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="scroll-mt-20 border-t border-rule py-20">
        <p className="eyebrow">{t.contactEyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-tight tracking-tight sm:text-4xl">{t.contactTitle}</h2>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-lg">
          <a href={`mailto:${person.email}`} className="link-underline break-all text-accent">
            {person.email}
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline">
            LinkedIn
          </a>
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="link-underline">
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
