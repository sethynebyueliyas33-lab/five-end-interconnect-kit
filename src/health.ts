// Five-end health checker (TypeScript): probes each end's entry point.
// Config via env: FIVE_END_PROBES="name=url,name2=url2"
type Probe = { name: string; url: string };
type Result = { name: string; ok: boolean; ms: number; status?: number; error?: string };

function parseProbes(raw: string | undefined): Probe[] {
  if (!raw) return [];
  return raw.split(",").map((s) => {
    const i = s.indexOf("=");
    return { name: s.slice(0, i).trim(), url: s.slice(i + 1).trim() };
  }).filter((p) => p.name && p.url);
}

async function probe(p: Probe, timeoutMs = 8000): Promise<Result> {
  const t0 = Date.now();
  try {
    const res = await fetch(p.url, { signal: AbortSignal.timeout(timeoutMs) });
    return { name: p.name, ok: res.status < 500, ms: Date.now() - t0, status: res.status };
  } catch (e) {
    return { name: p.name, ok: false, ms: Date.now() - t0, error: String(e) };
  }
}

const probes = parseProbes(process.env.FIVE_END_PROBES);
if (probes.length === 0) {
  console.log(JSON.stringify({ ok: true, note: "no probes configured; set FIVE_END_PROBES=name=url,..." }));
} else {
  const results = await Promise.all(probes.map((p) => probe(p)));
  console.log(JSON.stringify({ ok: results.every((r) => r.ok), results }, null, 2));
  process.exit(results.every((r) => r.ok) ? 0 : 1);
}
