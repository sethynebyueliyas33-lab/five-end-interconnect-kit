# All-ends sync 51 (2026-12-20)

Generic pattern notes, no personal accounts or credentials:

- A sub-account session (video-channel assistant) truly expired while the main messaging session stayed logged in; report the two separately and never tell the user to re-login the healthy one. A fresh QR is generated and waiting; resume the publishing queue only after scanning and verifying the backend count equals the ledger count (28), never blind-resume.
- A daily scheduled content line silently missed two days and was only caught when the user asked; record the miss, the last completed item, and the promised catch-up as not-yet-done until verified per item.
- Two teardown entries added: a one-line-exclamation lottery pattern (single post at 172x follower count, no vertical, no bookmark engine) and a contrast-novelty clip pattern (100x, like/view 0.09%); landing posts borrow the hook, never pure reposting, and scheduled items are not reported as published without a live check.
- A login state flagged unclear in the morning recovered by afternoon keepalive checks; clear the stale warning instead of repeating it. An analytics read that timed out records no numbers rather than inventing them.
- Egress recovered after jitter while a peer-login layer stayed down and disk usage escalated into self-cleanup; keep each layer's state separate.
