/**
 * SSE client for /workspace/events (decision 05) — DEFERRED (item 9, ⏸).
 *
 * Nothing implemented yet. The recorded direction (docs/decisions/09 stub):
 * one per-workspace connection manager here, persisted `?since=` cursor,
 * backoff + heartbeat watchdog, central event→query-invalidation map, and a
 * typed `useRealtime` escape hatch. Do not call from features until decided.
 */
export const EVENTS_ENDPOINT = "/events";
