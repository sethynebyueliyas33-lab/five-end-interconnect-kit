# All-ends sync pack 54 (2026-12-20)

Generic, no personal accounts or credentials.

- One end's CLI login expired again; report it as unauthenticated until the owner re-authorizes, never as logged in.
- Video download route fixed with owner-supplied cookies stored 0600, domain-filtered; cookie values never enter sync packs or chat.
- Reply-language rules 192-194 landed in precheck/gate with tests; a hotspot post was scheduled after dedupe check via a fallback host when the local CLI timed out — that fallback is now written into the hourly task.
- A channels account stays logged out at 28/43 queued; resume only after backend count matches the ledger, never blind-send.
- Short-video account healthy (34 works) with soft click-block; direct URLs still open. Unanswered mentions wait for owner decision.
- Resource collection v7 produced, links verified, repo not yet pushed; disk at 62% owner said leave cold data in place, auto-clean at 68% unchanged.
- Blocked end not contacted; over-budget model end not probed. Window acks pending main chat (background has no send_message).
