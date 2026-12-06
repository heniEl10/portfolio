"use client";

import { useRef, useState } from "react";
import type { Content } from "@/content/site";

type T = Content["ui"]["anatomy"];
type Signed = { ts: string; nonce: string; body: string; signature: string; ref: string; amount: number };
type Response = { code: number; label: string; text: string; kind: "ok" | "err"; error?: string };
type Entry = { seq: number; ref: string; amount: number; status: "PENDING" | "CONFIRMED" };

const SECRET = "demo_sk_7f2c91"; // demo only
const enc = new TextEncoder();

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

const randHex = (n: number) => Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => b.toString(16).padStart(2, "0")).join("");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function makeBody(amount: number, ref: string) {
  return JSON.stringify({ paymentId: ref, shopId: "NS-1042", service: "TOPUP", operator: "TELECOM_A", amount, currency: "MAD" }, null, 2);
}

export function PaymentAnatomy({ t, onEvent }: { t: T; onEvent?: (code: string) => void }) {
  const [step, setStep] = useState(-1);
  const [busy, setBusy] = useState(false);
  const [signed, setSigned] = useState<Signed | null>(null);
  const [shownBody, setShownBody] = useState(makeBody(50, "pay_000000"));
  const [response, setResponse] = useState<Response | null>(null);
  const [ledger, setLedger] = useState<Entry[]>([]);
  const nonces = useRef(new Set<string>());
  const seq = useRef(0);

  // Simulated server: same rules as production.
  async function server(req: { ts: string; nonce: string; body: string; signature: string }): Promise<Response> {
    const expected = await hmacHex(SECRET, `${req.ts}.${req.nonce}.${req.body}`);
    if (expected !== req.signature) return { code: 401, label: "Unauthorized", text: t.tampered, kind: "err", error: "E401_BAD_SIGNATURE" };
    if (nonces.current.has(req.nonce)) return { code: 409, label: "Conflict", text: t.replayed, kind: "err", error: "E409_REPLAY" };
    nonces.current.add(req.nonce);
    return { code: 201, label: "Created", text: t.ok, kind: "ok" };
  }

  function append(ref: string, amount: number, status: Entry["status"]) {
    seq.current += 1;
    const e = { seq: seq.current, ref, amount, status };
    setLedger((l) => [e, ...l].slice(0, 8));
  }

  async function run(kind: "send" | "replay" | "tamper") {
    if (busy) return;
    if (kind !== "send" && !signed) return;
    setBusy(true);
    setResponse(null);

    let req: Signed;
    if (kind === "send") {
      setStep(0);
      const amount = [20, 50, 100, 200][Math.floor(Math.random() * 4)];
      const ref = `pay_${randHex(3)}`;
      const body = makeBody(amount, ref);
      setShownBody(body);
      await sleep(450);
      setStep(1);
      const ts = String(Math.floor(Date.now() / 1000));
      const nonce = randHex(8);
      const signature = await hmacHex(SECRET, `${ts}.${nonce}.${body}`);
      req = { ts, nonce, body, signature, ref, amount };
      setSigned(req);
      await sleep(550);
    } else if (kind === "replay") {
      req = signed!;
      setShownBody(req.body);
      setStep(1);
      await sleep(350);
    } else {
      // change the amount but keep the old signature
      const amount = signed!.amount * 10;
      const body = makeBody(amount, signed!.ref);
      req = { ...signed!, body, amount };
      setShownBody(body);
      setStep(1);
      await sleep(350);
    }

    setStep(2);
    const res = await server(req);
    await sleep(450);
    setResponse(res);
    onEvent?.(res.error ?? "OK");
    if (res.kind === "ok") {
      setStep(3);
      append(req.ref, req.amount, "PENDING");
      await sleep(600);
      append(req.ref, req.amount, "CONFIRMED");
    }
    setBusy(false);
  }

  function reset() {
    nonces.current.clear();
    seq.current = 0;
    setSigned(null);
    setLedger([]);
    setResponse(null);
    setStep(-1);
    setShownBody(makeBody(50, "pay_000000"));
  }

  const btn = "rounded-md px-4 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="overflow-hidden rounded-2xl border border-rule bg-surface">
      {/* steps */}
      <ol className="grid grid-cols-2 border-b border-rule sm:grid-cols-4">
        {t.steps.map((s, i) => (
          <li
            key={s}
            className={`flex items-center gap-2 border-rule px-4 py-3 text-xs transition-colors odd:border-r sm:border-r sm:last:border-r-0 ${
              step === i ? "bg-accent-soft text-ink" : step > i ? "text-ink" : "text-muted"
            }`}
          >
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border font-mono text-[10px] ${
                step >= i ? "border-accent text-accent" : "border-rule"
              } ${step === i && busy ? "animate-pulse" : ""}`}
            >
              {step > i || (step === i && !busy && response?.kind === "ok") ? "✓" : i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>

      {/* actions */}
      <div className="flex flex-wrap gap-2 border-b border-rule px-5 py-4">
        <button type="button" onClick={() => run("send")} disabled={busy} className={`${btn} bg-ink text-paper hover:opacity-85`}>
          {t.send}
        </button>
        <button type="button" onClick={() => run("replay")} disabled={busy || !signed} className={`${btn} border border-rule hover:border-ink`}>
          {t.replay}
        </button>
        <button type="button" onClick={() => run("tamper")} disabled={busy || !signed} className={`${btn} border border-rule hover:border-ink`}>
          {t.tamper}
        </button>
        <button type="button" onClick={reset} disabled={busy} className={`${btn} ml-auto text-muted hover:text-ink`}>
          {t.reset}
        </button>
      </div>

      <div className="grid md:grid-cols-2">
        {/* client side */}
        <div className="border-b border-rule p-5 md:border-b-0 md:border-r">
          <p className="eyebrow">{t.request} · POST /api/v1/topups</p>
          <pre className="mt-3 overflow-x-auto rounded-lg border border-rule bg-paper p-3 font-mono text-[11.5px] leading-relaxed text-ink-soft">
            {shownBody}
          </pre>
          <p className="eyebrow mt-5">{t.headers}</p>
          <div className="mt-3 space-y-1.5 rounded-lg border border-rule bg-paper p-3 font-mono text-[11px] leading-relaxed">
            <p>
              <span className="text-muted">X-Client-Id: </span>
              <span className="text-ink">merchant-app</span>
            </p>
            <p>
              <span className="text-muted">X-Timestamp: </span>
              <span className="text-ink">{signed?.ts ?? "—"}</span>
            </p>
            <p>
              <span className="text-muted">X-Nonce: </span>
              <span className="text-ink">{signed?.nonce ?? "—"}</span>
            </p>
            <p className="break-all">
              <span className="text-muted">X-Signature: </span>
              <span className={signed ? "text-accent" : "text-ink"}>{signed?.signature ?? "—"}</span>
            </p>
          </div>
        </div>

        {/* server side */}
        <div className="p-5">
          <p className="eyebrow">{t.server}</p>
          <div className="mt-3 min-h-[5.5rem] rounded-lg border border-rule bg-paper p-3">
            {response ? (
              <div className="fade-up">
                <p className={`font-mono text-lg ${response.kind === "ok" ? "text-accent" : "text-[#d9534f]"}`}>
                  {response.code} {response.label}
                </p>
                {response.error && <p className="mt-0.5 font-mono text-[11px] text-muted">{`{ "error": "${response.error}" }`}</p>}
                <p className="mt-1.5 text-sm text-ink-soft">{response.text}</p>
              </div>
            ) : (
              <p className="text-sm text-muted">{busy ? "…" : t.emptyServer}</p>
            )}
          </div>

          <p className="eyebrow mt-5">{t.ledger}</p>
          <div className="mt-3 overflow-hidden rounded-lg border border-rule bg-paper">
            {ledger.length === 0 ? (
              <p className="p-3 text-sm text-muted">{t.emptyLedger}</p>
            ) : (
              <table className="w-full font-mono text-[11px]">
                <tbody>
                  {ledger.map((e) => (
                    <tr key={e.seq} className="fade-up border-b border-rule/70 last:border-b-0">
                      <td className="px-3 py-1.5 text-muted">#{e.seq}</td>
                      <td className="px-3 py-1.5 text-ink-soft">{e.ref}</td>
                      <td className="px-3 py-1.5 text-right tabular-nums text-ink">{e.amount} MAD</td>
                      <td className={`px-3 py-1.5 text-right ${e.status === "CONFIRMED" ? "text-accent" : "text-muted"}`}>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      <p className="border-t border-rule px-5 py-3 text-xs leading-relaxed text-muted">{t.note}</p>
    </div>
  );
}
