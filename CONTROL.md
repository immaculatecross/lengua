# Control

Steering queue: the Owner appends, the Foreman drains between PRs (D-014). Entries: `- [ ] <timestamp> — <instruction>`; the Foreman checks them off with a one-line response. Emergency stop is an Owner command, not a queue entry.

- [x] 2026-07-10 — Foreman runs the full build loop; analysis must use a voice model (OpenAI Realtime), never STT, so pronunciation and other acoustic nuance surface alongside grammar and vocabulary. → Recorded as D-009; PRODUCT and F-003/F-004/F-005 updated.
