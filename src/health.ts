// Five-end health checker (TypeScript): probes each end's entry point.
// Config via env: FIVE_END_PROBES="name=url,name2=url2"
// Optional: FIVE_END_PROBE_RETRIES (default 2), FIVE_END_PROBE_BACKOFF_MS (default 500)
import process from "node:process";
import { pathToFileURL } from "node:url";

export type Probe = { name: string; url: string };
export type Result = { name: string; ok: boolean; ms: number; status?: number; error?: string; attempts: number };
export type ProbeOptions = { timeoutMs?: number; retries?: number; backoffMs?: number };

export function parseProbes(raw: string | undefined): Probe[] {
  if (!raw) return [];
  return raw.split(",").map((s) => {
    const i = s.indexOf("=");
    if (i <= 0) return { name: "", url: "" };
    return { name: s.slice(0, i).trim(), url: s.slice(i + 1).trim() };
  }).filter((p) => p.name && p.url);
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

// Retry only transient failures (5xx / network error) with exponential
// backoff; a 4xx is a definitive answer and is never retried.
// Clamp caller/env-supplied numbers: a negative retries used to skip the
// probe entirely (attempts=0, false failure), an oversized retries/backoff
// could hang the checker for hours, and NaN poisoned every comparison.
function clampInt(v: number | undefined, fallback: number, min: number, max: number): number {
  if (v === undefined || !Number.isFinite(v)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(v)));
}

export async function probe(p: Probe, opts: number | ProbeOptions = {}): Promise<Result> {
  const raw: ProbeOptions = typeof opts === "number" ? { timeoutMs: opts } : opts;
  const timeoutMs = clampInt(raw.timeoutMs, 8000, 1, 60_000);
  const retries = clampInt(raw.retries, 2, 0, 5);
  const backoffMs = clampInt(raw.backoffMs, 500, 0, 10_000);
  const t0 = Date.now();
  let last: Result = { name: p.name, ok: false, ms: 0, attempts: 0 };
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    if (attempt > 1) await sleep(backoffMs * 2 ** (attempt - 2));
    try {
      const res = await fetch(p.url, { signal: AbortSignal.timeout(timeoutMs) });
      last = { name: p.name, ok: res.status < 500, ms: Date.now() - t0, status: res.status, attempts: attempt };
      if (res.status < 500) return last;
    } catch (e) {
      last = { name: p.name, ok: false, ms: Date.now() - t0, error: String(e), attempts: attempt };
    }
  }
  return last;
}

function envInt(name: string, fallback: number): number {
  const n = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

async function main(): Promise<void> {
  const probes = parseProbes(process.env.FIVE_END_PROBES);
  if (probes.length === 0) {
    console.log(JSON.stringify({ ok: true, note: "no probes configured; set FIVE_END_PROBES=name=url,..." }));
    return;
  }
  const opts: ProbeOptions = {
    retries: envInt("FIVE_END_PROBE_RETRIES", 2),
    backoffMs: envInt("FIVE_END_PROBE_BACKOFF_MS", 500),
  };
  const results = await Promise.all(probes.map((p) => probe(p, opts)));
  console.log(JSON.stringify({ ok: results.every((r) => r.ok), results }, null, 2));
  process.exit(results.every((r) => r.ok) ? 0 : 1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
