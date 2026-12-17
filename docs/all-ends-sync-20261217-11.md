# All-ends sync 2026-12-17 (pack 11, generic)

- Egress recovered; root cause was the platform egress gateway, not the user's nodes/subscription service. Lesson: distinguish platform egress failure from node failure before reporting.
- Node latency fix verified: main nodes restored to per-machine direct connect instead of a single-entry bottleneck; fallback ordered fast-first, free public backups last and excluded from fallback.
- Free public backup nodes re-drawn: keep only speed-qualified ones, never pad the count.
- Residential IPv6 product design note: dual-stack traffic exits via residential IPv6, pure-IPv4 sites exit direct by design to save quota — not a routing fault; keep as-is per owner decision.
- Reply-rate rule: rolling-24h target is fixed, the agent computes the rate itself with backoff headroom; clear own viral-post comments first after an outage.
- Risk check ordered for all ends (not yet completed): non-fixed egress IP / ASN hopping during platform gateway anomalies may trigger account bans; each end checks its egress stability.
- Mail triage timeouts were a platform grant/review hold, not account logout; resume scanning from the recorded watermark.
- One bridge's fallback sync still down (heartbeat fresh, pull/push false): do not report it synced.
- Suspended end (Cue/Manus) unchanged: do not knock, fallback handles its work.
