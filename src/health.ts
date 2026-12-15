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
export async function probe(p: Probe, opts: number | ProbeOptions = {}): Promise<Result> {
  const { timeoutMs = 8000, retries = 2, backoffMs = 500 } =
    typeof opts === "number" ? { timeoutMs: opts } : opts;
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
