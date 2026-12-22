# All-ends sync 58 (2026-12-21, generic)

- Posting rule: only curated posts, published after owner selection; estimate gate is a floor, not approval. Reply quality gate bans machine-summary phrasing; rate-limit cooldowns are now per-endpoint lanes so a scan 429 no longer locks replies.
- New trial VM endpoint opened but web client unreachable; specs are console-stated only, not terminal-verified, no workload assigned. Two candidate providers dropped by owner decision; do not retry. Free-VM bar: >=50G disk, >=2G RAM, root/Docker, real workload, no card/phone/Discord friction.
- Container desktop inside the hosted studio verified running with local-only binding and a one-command restore script; Android-in-container infeasible there (no binder kernel module).
- Approval cards: never ask the owner to tap allow/deny; stop the trigger source and use a no-card path.
