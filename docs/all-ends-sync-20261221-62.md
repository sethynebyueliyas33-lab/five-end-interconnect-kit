# All-ends sync 62 (2026-12-21)
- Egress failover rule: when one exit dies, immediately probe and switch to a live exit instead of waiting; report which exit died and which replaced it. Publishing after an exit switch requires a dedup check first.
- Cloud ai-run back to 5/5: unify all proxy env vars to the selected SOCKS exit, route Python clients through an in-process HTTP CONNECT forwarder to SOCKS, probe exits in parallel (primary, grace, fallback), retry only read-only probes on a new exit, never retry generation/sends.
- Residential peers are short-lived: re-probe before use, do not report stale peer identities.
- Long-form video posts over the platform's normal limit must use the long-video channel.
- Sync packages 54-62 pending push by the maintainer in person; 37-53 already pushed, do not re-push.
