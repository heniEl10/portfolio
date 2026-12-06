import type { FlowStep } from "@/content/site";

// A numbered left-to-right pipeline (stacks vertically on phones).
export function FlowDiagram({ steps, caption }: { steps: FlowStep[]; caption: string }) {
  return (
    <figure className="my-10 rounded-xl border border-rule bg-surface p-5 sm:p-7">
      <ol className="grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))]">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-3 sm:block">
            <div
              className={`flex-1 rounded-lg border px-4 py-3 ${
                i === steps.length - 1 ? "border-accent bg-accent-soft" : "border-rule bg-paper"
              }`}
            >
              <span className="font-mono text-[11px] text-accent">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-1 text-sm font-medium leading-snug text-ink">{s.title}</p>
              <p className="mt-1 font-mono text-[11px] leading-relaxed text-muted">{s.detail}</p>
            </div>
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute -bottom-2 left-6 z-10 text-xs text-accent sm:hidden">
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-muted">{caption}</figcaption>
    </figure>
  );
}
