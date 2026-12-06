"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, Trophy, X } from "lucide-react";
import { getContent, localePath, person, type Lang } from "@/content/site";
import { PaymentAnatomy } from "@/components/PaymentAnatomy";
import { input, useRide, type AchievementId } from "./store";
import { BUILDINGS } from "./world";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const noop = () => () => {};
function useClientFlag(fn: () => boolean) {
  return useSyncExternalStore(noop, fn, () => false);
}
// Checked once per page load; the probe context is released immediately so it
// never counts against the browser's limit of live WebGL contexts.
let webglSupport: boolean | null = null;
const hasWebGL = () => {
  if (webglSupport !== null) return webglSupport;
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    webglSupport = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
};
const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

function scrollToClassic() {
  document.getElementById("classic")?.scrollIntoView({ behavior: "smooth" });
}

/* ---------------------------------------------------------------- */

export function Ride({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = c.ui.ride;
  const webgl = useClientFlag(hasWebGL);
  const touch = useClientFlag(isTouch);
  const mounted = useClientFlag(() => true);
  const { started, active, visited, checking, ledger, toast, flash, achievements, completeSeen } = useRide();
  const sectionRef = useRef<HTMLElement>(null);

  const labels: Record<string, string> = { school: t.school, post: t.post };
  c.projects.forEach((p) => (labels[p.slug] = p.title));

  // keyboard
  useEffect(() => {
    const keys = ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d", "z", "q"];
    const inView = () => {
      const r = sectionRef.current?.getBoundingClientRect();
      return !!r && r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5;
    };
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === "escape") useRide.getState().close();
      const st = useRide.getState();
      if (!st.started || st.active || !inView()) return;
      if ((e.target as HTMLElement)?.closest("input,textarea,button,a")) return;
      if (keys.includes(k)) {
        input.keys.add(k);
        if (k.startsWith("arrow")) e.preventDefault();
      }
    };
    const up = (e: KeyboardEvent) => input.keys.delete(e.key.toLowerCase());
    const blur = () => input.keys.clear();
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  // test hook: /?debug exposes window.__rideGo(x, z) to drive to a point
  useEffect(() => {
    if (!window.location.search.includes("debug")) return;
    (window as unknown as { __rideGo: (x: number, z: number) => void }).__rideGo = (x, z) => {
      input.target = { x, z };
    };
  }, []);

  // achievement toast auto-hide
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => useRide.getState().clearToast(), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  if (mounted && !webgl) {
    return (
      <div className="mx-auto max-w-5xl px-5 pt-6 text-sm text-muted sm:px-8">{t.noWebgl}</div>
    );
  }

  const total = BUILDINGS.length;
  const showComplete = achievements.includes("complete") && !completeSeen && !active;

  return (
    <section ref={sectionRef} id="ride" className="relative h-[calc(100svh-4rem)] min-h-[540px] overflow-hidden border-b border-rule bg-surface">
      {/* 3D scene */}
      <div className="absolute inset-0">{mounted && <Scene labels={labels} playing={started && !active} />}</div>

      {/* camera flash on check-in */}
      {flash > 0 && <div key={flash} className="ride-flash pointer-events-none absolute inset-0 bg-white" />}

      {/* ---------- Intro ---------- */}
      {!started && (
        <div className="absolute inset-0 z-40 flex items-end justify-center bg-gradient-to-t from-paper via-paper/60 to-transparent p-5 sm:items-center sm:bg-paper/40 sm:bg-none">
          <div className="fade-up w-full max-w-lg rounded-2xl border border-rule bg-paper/90 p-7 shadow-xl backdrop-blur sm:p-9">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              {person.name}
              <span className="block text-accent">{t.title}</span>
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{t.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => useRide.getState().start()}
                className="rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform hover:scale-[1.03]"
              >
                {t.start} →
              </button>
              <button type="button" onClick={scrollToClassic} className="inline-flex items-center gap-1.5 rounded-md border border-rule px-4 py-3 text-sm hover:border-ink">
                {t.skip} <ArrowDown size={14} />
              </button>
            </div>
            <p className="mt-5 font-mono text-[11px] leading-relaxed text-muted">{touch ? t.controlsTouch : t.controlsDesktop}</p>
          </div>
        </div>
      )}

      {/* ---------- HUD ---------- */}
      {started && (
        <>
          <div className="pointer-events-none absolute left-4 top-4 z-30 flex flex-col gap-2 sm:left-6 sm:top-6">
            <div className="pointer-events-auto rounded-xl border border-rule bg-paper/90 px-4 py-3 shadow-sm backdrop-blur">
              <p className="eyebrow">{t.visits}</p>
              <p className="mt-1 font-serif text-2xl tabular-nums">
                {visited.length}
                <span className="text-muted">/{total}</span>
              </p>
              <div className="mt-2 h-1 w-28 overflow-hidden rounded-full bg-rule">
                <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${(visited.length / total) * 100}%` }} />
              </div>
              {achievements.length > 0 && (
                <p className="mt-2 flex items-center gap-1 font-mono text-[10px] text-muted">
                  <Trophy size={11} className="text-accent" /> {achievements.length}/5
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToClassic}
            className="absolute right-4 top-4 z-30 inline-flex items-center gap-1.5 rounded-md border border-rule bg-paper/90 px-3 py-2 text-xs shadow-sm backdrop-blur hover:border-ink sm:right-6 sm:top-6"
          >
            {t.skip} <ArrowDown size={12} />
          </button>

          {/* ledger */}
          <div className="absolute bottom-4 right-4 z-30 hidden w-72 rounded-xl border border-rule bg-paper/90 shadow-sm backdrop-blur sm:bottom-6 sm:right-6 sm:block">
            <p className="eyebrow border-b border-rule px-4 py-2.5">{t.ledger}</p>
            <div className="max-h-40 overflow-hidden px-4 py-2 font-mono text-[11px]">
              {ledger.length === 0 ? (
                <p className="py-1 leading-relaxed text-muted">{t.ledgerEmpty}</p>
              ) : (
                ledger.slice(0, 5).map((e) => (
                  <p key={e.ref} className="fade-up flex justify-between gap-2 py-0.5">
                    <span className="text-muted">{e.time}</span>
                    <span className="truncate text-ink-soft">{labels[e.id]}</span>
                    <span className="text-accent">✓</span>
                  </p>
                ))
              )}
            </div>
          </div>

          {/* hint / checking */}
          <div className="pointer-events-none absolute inset-x-0 bottom-44 z-30 flex justify-center px-4 sm:bottom-8">
            {checking ? (
              <div className="rounded-full border border-accent bg-paper/95 px-4 py-2 text-xs shadow-sm">
                <span className="font-mono text-accent">{Math.round(checking.progress * 100)}%</span> · {t.checking} · {labels[checking.id]}
              </div>
            ) : visited.length === 0 && !active ? (
              <div className="rounded-full border border-rule bg-paper/90 px-4 py-2 text-xs text-ink-soft shadow-sm">{t.hint}</div>
            ) : null}
          </div>

          {touch && !active && <Joystick />}
        </>
      )}

      {/* ---------- Achievement toast ---------- */}
      {toast && (
        <div className="pointer-events-none absolute inset-x-0 top-20 z-50 flex justify-center px-4 sm:top-6">
          <div className="fade-up flex items-center gap-3 rounded-full border border-accent bg-paper px-4 py-2 shadow-lg">
            <Trophy size={16} className="text-accent" />
            <span className="text-xs text-muted">{t.achievement}</span>
            <span className="text-sm font-medium">{t.achievements[toast as AchievementId]}</span>
          </div>
        </div>
      )}

      {/* ---------- Panel ---------- */}
      {active && <Panel id={active} lang={lang} />}

      {/* ---------- Route complete ---------- */}
      {showComplete && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink/30 p-5 backdrop-blur-sm">
          <div className="fade-up relative w-full max-w-md overflow-hidden rounded-2xl border border-accent bg-paper p-8 text-center shadow-2xl">
            <Confetti />
            <Trophy size={36} className="mx-auto text-accent" />
            <h2 className="mt-4 font-serif text-3xl">{t.completeTitle}</h2>
            <p className="mt-3 text-ink-soft">{t.completeText}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${person.email}`} className="rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper">
                {t.completeCta}
              </a>
              <button type="button" onClick={() => useRide.getState().dismissComplete()} className="rounded-md border border-rule px-5 py-2.5 text-sm">
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- */

function Panel({ id, lang }: { id: string; lang: Lang }) {
  const c = getContent(lang);
  const t = c.ui.ride;
  const close = () => useRide.getState().close();
  const project = c.projects.find((p) => p.slug === id);
  const built = project?.sections.find((s) => s.points)?.points ?? [];

  return (
    <div className="absolute inset-0 z-40 flex items-end justify-end bg-ink/10 sm:items-stretch" onClick={close}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="panel-in max-h-[85%] w-full overflow-y-auto rounded-t-2xl border border-rule bg-paper p-6 shadow-2xl sm:max-h-none sm:w-[30rem] sm:rounded-none sm:rounded-l-2xl sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">✓ {t.verified}</span>
          <button type="button" onClick={close} aria-label={t.close} className="grid h-8 w-8 place-items-center rounded-md text-muted hover:text-ink">
            <X size={18} />
          </button>
        </div>

        {project && (
          <>
            <p className="eyebrow mt-6 text-accent">{project.kicker}</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight tracking-tight">{project.title}</h2>
            <p className="mt-1 text-sm text-muted">
              {project.org} · {project.period}
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">{project.summary}</p>
            {built.length > 0 && (
              <ul className="mt-5 space-y-2.5">
                {built.slice(0, 4).map((pt) => (
                  <li key={pt} className="relative pl-4 text-sm leading-relaxed text-ink-soft">
                    <span className="absolute left-0 top-[0.6em] h-1 w-1 rounded-full bg-accent" />
                    {pt}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-5 font-mono text-[11px] text-muted">{project.stack.join(" · ")}</p>
            {id === "payment-gateway" && (
              <div className="mt-6">
                <PaymentAnatomy
                  t={c.ui.anatomy}
                  onEvent={(code) => {
                    if (code === "E409_REPLAY") useRide.getState().unlock("replay");
                    if (code === "E401_BAD_SIGNATURE") useRide.getState().unlock("tamper");
                  }}
                />
              </div>
            )}
            <Link href={localePath(lang, `/work/${project.slug}`)} className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              {t.openCase} <ArrowUpRight size={15} />
            </Link>
          </>
        )}

        {id === "school" && (
          <>
            <h2 className="mt-6 font-serif text-3xl">{t.educationTitle}</h2>
            <ul className="mt-5 space-y-4">
              {c.education.map((e) => (
                <li key={e.degree}>
                  <p className="font-medium">{e.degree}</p>
                  <p className="text-sm text-muted">
                    {e.school} · {e.period}
                  </p>
                </li>
              ))}
              {c.certifications.map((x) => (
                <li key={x.name}>
                  <p className="font-medium">{x.name}</p>
                  <p className="text-sm text-muted">
                    {x.issuer} · {x.year}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">{c.languages.join(" · ")}</p>
          </>
        )}

        {id === "post" && (
          <>
            <h2 className="mt-6 font-serif text-3xl">{t.contactTitle}</h2>
            <p className="mt-3 leading-relaxed text-ink-soft">{t.contactText}</p>
            <div className="mt-6 flex flex-col gap-3">
              <a href={`mailto:${person.email}`} className="break-all rounded-md bg-ink px-5 py-3 text-center text-sm font-medium text-paper">
                {person.email}
              </a>
              <div className="flex gap-3">
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-rule px-4 py-2.5 text-center text-sm hover:border-ink">
                  LinkedIn
                </a>
                <a href={person.github} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-rule px-4 py-2.5 text-center text-sm hover:border-ink">
                  GitHub
                </a>
                <a href={person.resume} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-rule px-4 py-2.5 text-center text-sm hover:border-ink">
                  {c.ui.nav.resume}
                </a>
              </div>
            </div>
          </>
        )}

        <button type="button" onClick={close} className="mt-8 w-full rounded-md border border-rule py-2.5 text-sm text-muted hover:border-ink hover:text-ink">
          {t.close}
        </button>
      </aside>
    </div>
  );
}

/* ---------------------------------------------------------------- */

function Joystick() {
  const base = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const R = 46;

  const move = (e: React.PointerEvent) => {
    const r = base.current!.getBoundingClientRect();
    let dx = e.clientX - (r.left + r.width / 2);
    let dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy);
    if (d > R) {
      dx = (dx / d) * R;
      dy = (dy / d) * R;
    }
    setKnob({ x: dx, y: dy });
    input.joy = { x: dx / R, y: -dy / R };
  };
  const end = () => {
    setKnob({ x: 0, y: 0 });
    input.joy = { x: 0, y: 0 };
  };

  return (
    <div
      ref={base}
      className="absolute bottom-6 left-6 z-30 h-32 w-32 touch-none rounded-full border border-rule bg-paper/70 backdrop-blur"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => e.buttons && move(e)}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div
        className="absolute left-1/2 top-1/2 h-14 w-14 rounded-full bg-ink/80 shadow-lg"
        style={{ transform: `translate(calc(-50% + ${knob.x}px), calc(-50% + ${knob.y}px))` }}
      />
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 36 }, (_, i) => i);
  const colors = ["#0e6b4f", "#e0a526", "#c8693f", "#2e5bba", "#1f8a8a"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {pieces.map((i) => (
        <span
          key={i}
          className="confetti absolute top-0 block h-2 w-1.5 rounded-sm"
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 9) * 0.12}s`,
            animationDuration: `${2.2 + (i % 5) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
