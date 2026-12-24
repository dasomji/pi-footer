# 0001 · Integrate Fast through host status

Recorded by agent: gpt-6.1-sol, high, Codex; the decider is not recorded. The host-status seam predates this record.

Use the host footer-status API for Fast detection rather than coupling to a provider package's private implementation (`extensions/fast-mode.ts#hasFastModeStatus`). Independently installed providers can publish the same marker; the cost is a shared key convention (`extensions/fast-mode.ts#FAST_STATUS_KEY`). Rendering and nonduplication are checked by `scripts/verify-fast-mode.ts#assert`.
