# 09 — Realtime Client (SSE) — DEFERRED

Deferred for later discussion (2026-12-15). When revisited, the direction on the table
was: one per-workspace connection manager in `services/events.ts`, persisted `?since=`
cursor, backoff + heartbeat watchdog, a central event→query-invalidation map, and a typed
`useRealtime` escape hatch. Nothing is decided yet.
