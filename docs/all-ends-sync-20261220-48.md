# All-ends sync 48 (2026-12-20)

Generic pattern notes, no personal accounts or credentials:

- Exposure vertical adjustment: merge single-item posts into long lists, cap singles, reserve peak slots for proven strong formats, require a strong first line. Audit medians before changing cadence; do not inflate estimates.
- When all egress routes fail, mark queued sends unknown and verify nested state after recovery before resending; never blind-resend. Proxy-layer errors without auth errors are not login loss.
- Verify a daemon's loaded version from its start event/version string and heartbeat, not from file timestamps alone.
- If a publish queue's dedup check cannot reach the backend, stop rather than blind-resume; re-verify backend count first.
- After an environment restart corrupts a queue file, restore from backup, re-mark from actual files, and reset the progress baseline explicitly.
