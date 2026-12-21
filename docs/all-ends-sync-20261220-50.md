# All-ends sync 50 (2026-12-20)

Generic pattern notes, no personal accounts or credentials:

- A dispatch board gained two chat entries and four sub-islands (46 endpoints); record completed island additions so no end keeps reporting them as missing, while unrelated open todos stay open.
- One CLI login recovered with a new default model after a quota-exhausted period; a background ban on using that provider for timeline scanning remains in force despite the recovery.
- A shared egress proxy was the single point dragging down three routes; fix pattern: racing forwarder with circuit breaker, lightweight probes that classify rate-limit responses as do-not-switch, a 60s health service with automatic route switching, a global concurrency cap, and per-code backoff. Residual single-point risk is recorded, not hidden.
- Draft/scheduled cleanup completed with per-item verification (keep-and-schedule vs delete), and a new writing rule: teardown/correction pieces must become stronger beginner tutorials than the original, with superseded scheduled posts deleted.
- A long-form guide reached its fifth edition with all initial research lines returned; a payments chapter is researched but not yet merged, and real-icon/repo/site/video work is in progress, not done. A free-tier claim that failed verification was removed from the guide.
- A publishing queue stays paused when dedup cannot verify backend counts; never blind-resume.
