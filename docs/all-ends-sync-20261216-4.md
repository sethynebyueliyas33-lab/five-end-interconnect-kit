# All-ends sync 2026-12-16 (4th pack, generic)

- Event-driven sync: memory changes trigger a sync pack; each end updates its own protocol/skill doc and acks, unacked ends stay marked pending, never claimed synced.
- Background workers without a chat-send channel land the pack on disk and mark window acks pending for the main chat to relay.
- Node status honesty: report partial compliance as partial; DNS-leak fixes that need a one-time client config step stay open until the user does that step and retests.
- Stopped checks stay stopped until the user re-orders them.
