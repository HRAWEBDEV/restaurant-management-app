# 05 — API Client Layer

Concrete organization of the stack chosen in decision 04. The layer maps **1:1 to the
engine's domains** so every engine route has exactly one obvious client home.

## Layout

```
lib/
  api/
    client.ts        # shared axios instance: baseURL, withCredentials, interceptors
    api-error.ts     # ApiError: { status, code, message, description }
    tenant.ts        # tenant header injection (reads tenant context, item 8)
    server.ts        # server-side helper: forwards cookies from next/headers
    events.ts        # SSE client: typed domain-event stream + reconnect cursor
    generated/       # SEALED — swagger-typescript-api output, regenerated wholesale
      ...            # per-domain services + DTO types, never hand-edited
```

## Rules

- **`lib/api/generated/` is sealed.** Only the generator writes it. Review rejects any
  manual edit; regeneration replaces it wholesale (decision 04).
- **Kernel files are the only hand-written transport code.** No other module may call
  `axios` directly — everything flows through the instance or the generated services.
- **Domain mapping.** Generated services are grouped by engine domain exactly as
  documented in `engine-api-reference.md` (auth, users, organizations, workspaces,
  invitations, catalog, floor, orders, kitchen, inventory, events, webhooks). A new engine
  route lands in the client by regenerating, not by writing a service.
- **Feature hooks live in features, not here.** `features/orders/hooks.ts` composes
  generated services with TanStack Query; `lib/api/` knows nothing about features.
- **Errors:** every non-2xx becomes a typed `ApiError` (engine error shape from
  `engine-api-reference.md`) before it reaches a hook — mutation `onError` and query
  retries only ever see `ApiError`.
- **Tenant headers** are injected by the kernel from the tenant context (decision 08);
  generated services stay header-agnostic. Public routes (order-status page, auth) are
  excluded from injection by a route list in `tenant.ts`.
- **Server usage:** `server.ts` wraps the same instance for server components, forwarding
  the incoming request's cookies; client usage goes through the browser session cookie
  automatically (`withCredentials`).
- **SSE (`events.ts`)** is the transport for `/workspace/events`: fetch-based (needs
  cookie + tenant headers), `?since=` reconnect cursor persisted per workspace, typed
  envelopes `{ id, type, workspaceId, occurredAt, payload }`, payloads notification-only —
  consumers refetch via query invalidation (decision 04/09).

## Consequences

- One grep for `from "axios"` finds exactly the kernel — transport concerns stay auditable.
- Contract drift is caught in CI (stale-types check, decision 04), not in production.
- Adding an engine endpoint touches only: regenerate → (optional) feature hook → component.

## Status

Decided 2026-12-15. Real folders created during scaffold work (paths final in item 17).
