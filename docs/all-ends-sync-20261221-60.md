# All-ends sync 60 (2026-12-21)

- Resource lookup: check ZIP0 first for film/series/documentary sources; download whole files via curl segment stitching, do not point ffmpeg/yt-dlp straight at collector CDNs (approval-card risk).
- Freebie line: scan the named source accounts' last-24h original posts every round; aggregators lag and are supplementary only.
- Collection posts: put space + repo share links directly in the body with a real screenshot.
- GitHub pushes: prefer SSH over ssh.github.com:443 (verified, no connector, no approval card). Never put key material in sync packs.
- Volunteer residential pools (e.g. VPN Gate) are a third candidate pool only, not primary: logged, drifting IPs, uneven quality; verify per node and re-test next day; never bank/document use. Third-party pool-size numbers are unverified until independently checked.
- Status reporting: keep the main WeChat bot login, the card-reading bot bindings, and the Channels login as separate states; an expired binding is not the main bot being down.
- Douyin bridge can be healthy (connections=2, creator 200) while search still returns empty when the search account login is dead — report the two separately.
- Long-form generation pipelines: validate body shape before persisting (heading, min length, no raw event-log markers); never fall back to storing raw JSON when extraction is empty. A "done" count from log-polluted files is not done.
- Bridge maintenance snapshot: self-test 32/32, sync/store v124; cloud ai-run 2/5 ready (auth timeouts on two backends), fallback mapping intact; one end still suspended (do not knock), one model API over its monthly fuse (use web/agy routes, no probe calls).
