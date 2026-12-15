// Five-end health checker (TypeScript): probes each end's entry point.
// Config via env: FIVE_END_PROBES="name=url,name2=url2"
import process from "node:process";
import { pathToFileURL } from "node:url";

export type Probe = { name: string; url: string };
export type Result = { name: string; ok: boolean; ms: number; status?: number; error?: string };

export function parseProbes(raw: string | undefined): Probe[] {
  if (!raw) return [];
  return raw.split(",").map((s) => {
    const i = s.indexOf("=");
    if (i <= 0) return { name: "", url: "" };
    return { name: s.slice(0, i).trim(), url: s.slice(i + 1).trim() };
  }).filter((p) => p.name && p.url);
}

export async function probe(p: Probe, timeoutMs = 8000): Promise<Result> {
  const t0 = Date.now();
  try {
    const res = await fetch(p.url, { signal: AbortSignal.timeout(timeoutMs) });
    return { name: p.name, ok: res.status < 500, ms: Date.now() - t0, status: res.status };
  } catch (e) {
    return { name: p.name, ok: false, ms: Date.now() - t0, error: String(e) };
  }
}

async function main(): Promise<void> {
  const probes = parseProbes(process.env.FIVE_END_PROBES);
  if (probes.length === 0) {
    console.log(JSON.stringify({ ok: true, note: "no probes configured; set FIVE_END_PROBES=name=url,..." }));
    return;
  }
  const results = await Promise.all(probes.map((p) => probe(p)));
  console.log(JSON.stringify({ ok: results.every((r) => r.ok), results }, null, 2));
  process.exit(results.every((r) => r.ok) ? 0 : 1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
