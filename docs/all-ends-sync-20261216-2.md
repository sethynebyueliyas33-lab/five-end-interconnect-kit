# All-ends sync increment 2026-12-16 (2)

Generic structural changes, no personal accounts or credentials.

- WeChat: only one BOT may stay logged in on the account (the card-reading BOT); the parallel Hermes WeChat gateway is stopped and disabled, do not run two BOTs side by side.
- Douyin station: SAU login state is now persisted and the bridge is up; no more repeated QR scans. Mention/DM listening is not yet verified end to end.
- Cue/Manus bridge: outbound queue added — sends enqueue with content dedupe while egress is down, the reverse-bridge poll flushes the outbox before reading new messages. Webhook client commands exist but no public receiver is registered yet; reverse bridge remains a 5-minute poll and intermittent.
- Event-driven conversions landed: GPT image queue triggers on enqueue (cron removed, backoff retry); ChatGPT bridge sync triggers on inotify file change, cron demoted to watchdog.
- KK runtime V5.19 (human-chat logic injection) and V5.20 (no silent skip on unresolvable ack) are live.
- X posting cadence: ~1h spacing is a reference, not a hard gate; strong fresh candidates may go earlier.
