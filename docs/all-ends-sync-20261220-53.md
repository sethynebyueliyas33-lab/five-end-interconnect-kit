# All-ends sync 53 (2026-12-20)

Generic pattern notes, no personal accounts or credentials:

- A peer end confirmed landing the previous two sync packs in its parity/integration docs with one verified hit each; advance the recorded sync progress to the latest confirmed pack instead of the older "ack pending" note.
- Scheduled-post bookkeeping: record each new scheduled item with id, slot, and estimate range, plus the delete/keep threshold check after it goes live; an item with a known slot but no recorded id must be checked for publication before any re-scheduling, never duplicated.
- A mentions-detection bug was dispatched to the owning window with no fix or verification yet; keep it reported as pending, not fixed.
- A guard service found inactive was restored by rebuilding its install symlink, and its unreported alerts were forwarded and cleared; separate "new-connection egress down" from "existing tunnel / main account still logged in" so nobody is told to re-login unnecessarily.
- Download health check split by platform: one platform fails bot verification on all exits and its tool upgrade is blocked pending owner approval (do not report upgraded), the other two download fine; an expired CLI login and an unverified login state stay labelled as such.
- Large-file downloads over the messaging client can resume with an offset equal to bytes already on disk, verified afterwards with a media probe; do not restart large downloads from zero after a timeout.
