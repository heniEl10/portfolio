import type { Content } from "@/content/site";

// How a payment flows: merchant app → core API → one service per partner.
type Data = Content["payments"];

function Box({ title, lines, strong = false }: { title: string; lines: string[]; strong?: boolean }) {
  return (
    <div className={`rounded-lg border px-4 py-3 ${strong ? "border-accent bg-accent-soft" : "border-rule bg-paper"}`}>
      <p className="text-sm font-medium text-ink">{title}</p>
      {lines.map((l) => (
        <p key={l} className="mt-0.5 font-mono text-[11px] leading-relaxed text-muted">
          {l}
        </p>
      ))}
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-2 md:flex-col md:px-2 md:py-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{label}</span>
      <span aria-hidden className="text-accent">
        <span className="md:hidden">↓</span>
        <span className="hidden md:inline">→</span>
      </span>
    </div>
  );
}

export function PaymentsDiagram({ data }: { data: Data }) {
  return (
    <figure className="my-10 rounded-xl border border-rule bg-surface p-5 sm:p-7">
      <div className="flex flex-col md:flex-row md:items-center">
        <div className="md:w-44 md:shrink-0">
          <Box title={data.merchant.title} lines={data.merchant.lines} />
        </div>
        <Arrow label="JWT" />
        <div className="md:w-52 md:shrink-0">
          <Box strong title={data.core.title} lines={data.core.lines} />
        </div>
        <Arrow label="HMAC" />
        <div className="grid flex-1 gap-2">
          {data.partners.map((p) => (
            <Box key={p.name} title={p.name} lines={[p.detail]} />
          ))}
        </div>
      </div>
      <figcaption className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-muted">{data.caption}</figcaption>
    </figure>
  );
}
