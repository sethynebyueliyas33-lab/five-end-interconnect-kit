# All-ends sync pack 46 (2026-12-20)

Generic increment, no personal accounts or credentials:

- Phone-to-cloud parity is the standing goal: every app function is inventoried item by item, cloud-capable items get a unified entry point plus an offline queue, and phone-only items (payments, QR scans, mini-programs, profile fields with no write API) are batched for the device instead of being reported as cloud-done. Half-working migrations are not accepted as done.
- A locked profile name field (next change date shown in-app) means the rename is impossible until that date; report the lock, never report the new name as live. Avatar/bio changes count only after read-back on the profile page.
- Publishing defaults must never auto-label content as AI-generated; remove such defaults in upload tooling and verify by compile/run.
- A music card whose direct stream URL is non-empty can still be unplayable inside the chat app; verification means actually playing it in-app, otherwise use the in-app music search to generate the card.
- Background jobs must never open approval-card-triggering surfaces (e.g. a third-party AI web UI for search); use CLI/API search paths and skip when unavailable. A stuck approval card is recorded, not re-triggered from the background.
- Mix-cut rule hardened: exactly one background track per edit; source BGM is stripped, and vocal-separation contamination (fan-edit music leaking into the vocal stem) means dropping that dialogue rather than keeping a second track.
