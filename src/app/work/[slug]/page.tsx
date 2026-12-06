import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/site";
import { PaymentsDiagram } from "@/components/PaymentsDiagram";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <Link href="/#work" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink">
        <ArrowLeft size={14} /> All work
      </Link>

      <header className="fade-up mt-10">
        <p className="eyebrow text-accent">{p.kicker}</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-soft">{p.summary}</p>

        <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-rule py-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="eyebrow">Where</dt>
            <dd className="mt-1.5">{p.org}</dd>
          </div>
          <div>
            <dt className="eyebrow">When</dt>
            <dd className="mt-1.5">{p.period}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className="eyebrow">Stack</dt>
            <dd className="mt-1.5 leading-relaxed">{p.stack.join(", ")}</dd>
          </div>
        </dl>

        {p.links && (
          <div className="mt-5 flex flex-wrap gap-4">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-accent hover:underline">
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        )}
      </header>

      {p.diagram === "payments" && <PaymentsDiagram />}

      <div className="mt-12 space-y-12">
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-serif text-2xl tracking-tight">{s.heading}</h2>
            {s.body && <p className="mt-4 leading-relaxed text-ink-soft">{s.body}</p>}
            {s.points && (
              <ul className="mt-5 space-y-3">
                {s.points.map((pt) => (
                  <li key={pt} className="relative pl-5 leading-relaxed text-ink-soft">
                    <span className="absolute left-0 top-[0.7em] h-1 w-1 rounded-full bg-accent" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <Link
        href={`/work/${next.slug}`}
        className="group mt-20 flex items-center justify-between gap-6 rounded-xl border border-rule p-6 transition-colors hover:border-ink"
      >
        <div>
          <p className="eyebrow">Next project</p>
          <p className="mt-2 font-serif text-xl group-hover:text-accent">{next.title}</p>
        </div>
        <ArrowRight size={20} className="shrink-0 text-muted transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
