# All-ends sync pack 45 (2026-12-20)

Generic increment, no personal accounts or credentials:

- Video-channel profile fields have no web/API write endpoint; a rename is not done until read back verified. When the owner says the Android device is ready, profile edits go through the device; do not report success before verification.
- A publish queue that reports "invalid" from page-load timeouts is not proof of login expiry: verify backend count against the ledger before asking for a re-scan or blindly resuming.
- Mix-cut rule: character edits use that character's signature score only, source background music removed, dialogue kept as isolated vocals; superseded versions are never published.
- Jailbreak-adjacent signing tools that borrow third-party certificates are not installed; write an original warning post with a legitimate alternative instead, without bypass steps.
- Scheduled-post bookkeeping: record projection vs. live queue counts, deduplicate silent drops, and delete hotspot posts under the view threshold after one hour.
