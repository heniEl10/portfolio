"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/site";

type T = Content["ui"]["ledger"];
type Status = "pending" | "confirmed" | "failed" | "reconciled";
type Row = { id: string; time: string; city: string; type: "bill" | "topup"; amount: number; status: Status };

// Approximate city positions (lat, lon) and relative shop density.
const CITIES = [
  { name: "Tanger", lat: 35.77, lon: -5.8, w: 3 },
  { name: "Tétouan", lat: 35.57, lon: -5.37, w: 1.5 },
  { name: "Nador", lat: 35.17, lon: -2.93, w: 1 },
  { name: "Oujda", lat: 34.68, lon: -1.91, w: 1.5 },
  { name: "Fès", lat: 34.03, lon: -5.0, w: 3 },
  { name: "Meknès", lat: 33.89, lon: -5.55, w: 2 },
  { name: "Rabat", lat: 34.02, lon: -6.84, w: 3 },
  { name: "Casablanca", lat: 33.57, lon: -7.59, w: 6 },
  { name: "El Jadida", lat: 33.25, lon: -8.5, w: 1 },
  { name: "Béni Mellal", lat: 32.34, lon: -6.36, w: 1 },
  { name: "Marrakech", lat: 31.63, lon: -8.01, w: 3.5 },
  { name: "Agadir", lat: 30.42, lon: -9.6, w: 2 },
];
const LAT = [29.9, 36.1];
const LON = [-10.4, -1.4];

type Pt = { x: number; y: number };
type Particle = { from: Pt; partner: number; t: number; speed: number; rowId: string; fail: boolean; amount: number };
type Pulse = { at: Pt; t: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pickCity = () => {
  const total = CITIES.reduce((s, c) => s + c.w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < CITIES.length; i++) {
    r -= CITIES[i].w;
    if (r <= 0) return i;
  }
  return 7;
};
const hex = (n: number) =>
  Array.from({ length: n }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");

function readColors() {
  const cs = getComputedStyle(document.documentElement);
  const v = (k: string) => cs.getPropertyValue(k).trim();
  return { accent: v("--accent"), muted: v("--muted"), rule: v("--rule"), ink: v("--ink"), paper: v("--paper"), surface: v("--surface") };
}

export function LiveLedger({ t, locale }: { t: T; locale: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [stats, setStats] = useState({ signed: 0, volume: 0, reconciled: 0 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    let colors = readColors();
    let cityPts: Pt[] = [];
    let shops: { p: Pt; city: number }[] = [];
    let core: Pt = { x: 0, y: 0 };
    let partners: Pt[] = [];
    const particles: Particle[] = [];
    const pulses: Pulse[] = [];
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let spawnClock = 0;

    const project = (lat: number, lon: number): Pt => {
      const mapW = W * (W < 640 ? 0.5 : 0.48);
      const left = W * 0.03;
      const x = left + ((lon - LON[0]) / (LON[1] - LON[0])) * mapW;
      const y = H * 0.08 + ((LAT[1] - lat) / (LAT[1] - LAT[0])) * H * 0.84;
      return { x, y };
    };

    const layout = () => {
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = W < 640 ? 300 : 380;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cityPts = CITIES.map((c) => project(c.lat, c.lon));
      shops = [];
      CITIES.forEach((c, i) => {
        const n = Math.round(c.w * 9);
        for (let k = 0; k < n; k++) {
          const a = Math.random() * Math.PI * 2;
          const d = Math.abs(rand(0, 1) * rand(0, 1)) * (W < 640 ? 18 : 26) * Math.sqrt(c.w);
          shops.push({ p: { x: cityPts[i].x + Math.cos(a) * d, y: cityPts[i].y + Math.sin(a) * d * 0.8 }, city: i });
        }
      });
      core = { x: W * (W < 640 ? 0.66 : 0.64), y: H * 0.5 };
      partners = t.partners.map((_, i) => ({ x: W * 0.9, y: H * (0.14 + (0.72 * i) / (t.partners.length - 1)) }));
    };

    const now = () =>
      new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

    const spawn = () => {
      const city = pickCity();
      const cityShops = shops.filter((s) => s.city === city);
      const shop = cityShops[Math.floor(Math.random() * cityShops.length)] ?? { p: cityPts[city] };
      const isBill = Math.random() < 0.45;
      const partner = isBill ? (Math.random() < 0.85 ? 0 : 4) : 1 + Math.floor(Math.random() * 3);
      const amount = isBill ? Math.round(rand(60, 900)) : [10, 20, 30, 50, 100, 200][Math.floor(Math.random() * 6)];
      const row: Row = { id: `ptx_${hex(6)}`, time: now(), city: CITIES[city].name, type: isBill ? "bill" : "topup", amount, status: "pending" };
      setRows((rs) => [row, ...rs].slice(0, 6));
      setStats((s) => ({ ...s, signed: s.signed + 1 }));
      particles.push({ from: shop.p, partner, t: 0, speed: rand(0.45, 0.7), rowId: row.id, fail: Math.random() < 0.04, amount });
    };

    const settle = (p: Particle) => {
      pulses.push({ at: partners[p.partner], t: 0 });
      setRows((rs) => rs.map((r) => (r.id === p.rowId ? { ...r, status: p.fail ? "failed" : "confirmed" } : r)));
      if (!p.fail) {
        setStats((s) => ({ ...s, volume: s.volume + p.amount }));
        window.setTimeout(() => {
          setRows((rs) => rs.map((r) => (r.id === p.rowId ? { ...r, status: "reconciled" } : r)));
          setStats((s) => ({ ...s, reconciled: s.reconciled + 1 }));
        }, 2200);
      }
    };

    // Quadratic bezier point.
    const bez = (a: Pt, b: Pt, bend: number, u: number): Pt => {
      const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - bend };
      return {
        x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x,
        y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const small = W < 640;

      // shops
      ctx.fillStyle = colors.muted;
      ctx.globalAlpha = 0.35;
      for (const s of shops) {
        ctx.beginPath();
        ctx.arc(s.p.x, s.p.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // city labels
      ctx.font = `${small ? 9 : 10.5}px "JetBrains Mono Variable", ui-monospace, monospace`;
      ctx.fillStyle = colors.muted;
      CITIES.forEach((c, i) => {
        if (small && c.w < 2) return;
        ctx.beginPath();
        ctx.arc(cityPts[i].x, cityPts[i].y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(c.name, cityPts[i].x + 6, cityPts[i].y + 3);
      });

      // static links core → partners
      ctx.strokeStyle = colors.rule;
      ctx.lineWidth = 1;
      partners.forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(core.x, core.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });

      // core node
      ctx.fillStyle = colors.paper;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.5;
      const cw = small ? 64 : 86, ch = small ? 26 : 32;
      ctx.beginPath();
      ctx.roundRect(core.x - cw / 2, core.y - ch / 2, cw, ch, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = colors.ink;
      ctx.font = `500 ${small ? 10 : 12}px "Inter Variable", ui-sans-serif, sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(t.core, core.x, core.y + 4);

      // partner nodes
      ctx.font = `${small ? 9 : 11}px "Inter Variable", ui-sans-serif, sans-serif`;
      partners.forEach((p, i) => {
        ctx.fillStyle = colors.paper;
        ctx.strokeStyle = colors.rule;
        ctx.lineWidth = 1;
        const pw = small ? 62 : 92, ph = small ? 20 : 24;
        ctx.beginPath();
        ctx.roundRect(p.x - pw / 2, p.y - ph / 2, pw, ph, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = colors.ink;
        ctx.fillText(t.partners[i], p.x, p.y + 3.5);
      });
      ctx.textAlign = "left";

      // particles
      for (const p of particles) {
        const u = p.t;
        let pos: Pt;
        if (u < 0.6) pos = bez(p.from, core, 40, u / 0.6);
        else pos = bez(core, partners[p.partner], 0, (u - 0.6) / 0.4);
        // trail
        ctx.fillStyle = p.fail && u > 0.6 ? "#d9534f" : colors.accent;
        for (let k = 1; k <= 5; k++) {
          const uu = Math.max(0, u - k * 0.012);
          const q = uu < 0.6 ? bez(p.from, core, 40, uu / 0.6) : bez(core, partners[p.partner], 0, (uu - 0.6) / 0.4);
          ctx.globalAlpha = 0.18 * (1 - k / 6);
          ctx.beginPath();
          ctx.arc(q.x, q.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // pulses
      for (const pu of pulses) {
        ctx.strokeStyle = colors.accent;
        ctx.globalAlpha = 1 - pu.t;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pu.at.x, pu.at.y, 8 + pu.t * 26, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (ts: number) => {
      const dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      if (visible && !document.hidden) {
        spawnClock -= dt;
        if (spawnClock <= 0) {
          spawn();
          spawnClock = rand(0.35, 1.1);
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.t += dt * p.speed * 0.55;
          if (p.t >= 1) {
            settle(p);
            particles.splice(i, 1);
          }
        }
        for (let i = pulses.length - 1; i >= 0; i--) {
          pulses[i].t += dt * 1.6;
          if (pulses[i].t >= 1) pulses.splice(i, 1);
        }
        draw();
      }
      raf = requestAnimationFrame(tick);
    };

    layout();
    if (reduce) {
      for (let i = 0; i < 5; i++) spawn();
      draw();
    } else {
      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      layout();
      draw();
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);
    const mo = new MutationObserver(() => {
      colors = readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, [t, locale]);

  const fmt = (n: number) => n.toLocaleString(locale);
  const chip: Record<Status, string> = {
    pending: "text-muted border-rule",
    confirmed: "text-accent border-accent/40",
    failed: "text-[#d9534f] border-[#d9534f]/40",
    reconciled: "text-paper bg-accent border-accent",
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-surface">
      <div className="flex items-center justify-between border-b border-rule px-5 py-3">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {t.label}
        </span>
        <span className="font-mono text-[10px] text-muted">{t.disclaimer}</span>
      </div>

      <div ref={wrapRef} className="relative">
        <canvas ref={canvasRef} className="block w-full" aria-hidden />
      </div>

      <div className="grid grid-cols-3 border-t border-rule">
        {[
          [fmt(stats.signed), t.stats.signed],
          [fmt(stats.volume), t.stats.volume],
          [fmt(stats.reconciled), t.stats.reconciled],
        ].map(([v, l]) => (
          <div key={l} className="border-r border-rule px-5 py-3 last:border-r-0">
            <p className="font-serif text-2xl tabular-nums text-ink">{v}</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{l}</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto border-t border-rule">
        <table className="w-full min-w-[560px] font-mono text-[11.5px]">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-wider text-muted">
              {t.cols.map((c, i) => (
                <th key={c} className={`px-5 py-2 font-normal ${i === 4 ? "text-right" : ""}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="fade-up border-t border-rule/70 text-ink-soft">
                <td className="px-5 py-2 tabular-nums text-muted">{r.time}</td>
                <td className="px-5 py-2">{r.id}</td>
                <td className="px-5 py-2">{r.city}</td>
                <td className="px-5 py-2">{t.types[r.type]}</td>
                <td className="px-5 py-2 text-right tabular-nums text-ink">{fmt(r.amount)} MAD</td>
                <td className="px-5 py-2">
                  <span className={`inline-block rounded border px-1.5 py-0.5 text-[10px] tracking-wider transition-colors ${chip[r.status]}`}>
                    {r.status === "reconciled" ? "✓ " : ""}
                    {t.status[r.status]}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-6 text-muted">
                  …
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
