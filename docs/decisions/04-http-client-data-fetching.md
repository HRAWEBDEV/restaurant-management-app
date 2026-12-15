# 04 — HTTP Client & Data Fetching

## Decision

Three layers, one stack:

1. **Transport: axios, contract-typed via codegen.**
   The engine's OpenAPI document (`/api/v1/doc`) is the single source of truth.
   `swagger-typescript-api` generates a **typed axios client** (per-domain services, DTO
   types) from that document. Components never hand-write request/response types for API
   shapes (decision 03).
2. **Client cache: TanStack Query.**
   Queries, mutations, retries, pagination, and invalidation all go through
   TanStack Query. SWR and store-based caching (Redux/Zustand as data cache) are rejected:
   they either weaken the mutation story or rebuild what TanStack Query ships.
3. **Feature-level hooks as the only public surface.**
   Components consume thin hooks per feature (`useOrder(orderId)`,
   `usePlaceOrderMutation(...)`) that wrap the generated axios client. Components never
   import the generated services directly, so the transport stays swappable.

```
component → feature query/mutation hook → generated typed axios service
        → shared axios instance (cookies, tenant headers, error mapping)
               → engine (/api/v1)
```

## Conventions

- **One shared axios instance** (`lib/api/client.ts`):
  - `baseURL` from the environment (`NEXT_PUBLIC_ENGINE_URL`, default `/api/v1` on same host).
  - `withCredentials: true` — Better Auth session is cookie-based; no bearer tokens.
  - A request interceptor injects `x-organization-id` / `x-workspace-id` from the tenant
    context (item 8); a route never sets tenant headers itself.
  - A response interceptor maps every engine error
    (`{ message, code, description }`) into one typed `ApiError` class carrying status and
    code — the only error type TanStack Query mutations reject with.
- **Regeneration:** a script regenerates the client from `/api/v1/doc` whenever the engine
  contract changes; generated output lives in one folder (path fixed by item 17) and is
  committed. CI (item 23) fails when types are stale against the current contract.
- **Server components** use the same generated services server-side, forwarding the
  request's cookies via `next/headers` — dynamic by default under `cacheComponents`;
  anything expensive gets `use cache` deliberately, not habitually.
- **Query keys are structured** (arrays: `["workspace", "orders", orderId]`) so SSE events
  (item 9) can invalidate precisely: an event names entity + id →
  `queryClient.invalidateQueries({ queryKey })`.
- **Mutations** bump versions/ids per the engine rules: `Idempotency-Key` on order
  mutations, optimistic `version` in bodies (engine reference, "Cross-cutting behaviors").
- **Uploads** (images: org logo, user image, item image) go through the same axios instance
  — multipart with `z.file()` field names per the engine, with axios progress events wired
  to upload UI.

## Alternatives rejected (and why they stay rejected)

| Option                | Why not                                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| openapi-fetch (fetch) | Fine stack, but axios was required; no need for two transports                                        |
| Orval hook generation | Considered; generator output too opinionated for our hook layer — we generate a client, not our hooks |
| Manual axios services | Types drift from the contract; maintenance burden                                                     |
| SWR                   | Weaker mutations/invalidation for POS-style write-heavy flows                                         |

## Status

Decided 2026-12-15. Generator wiring (script + folder) happens during scaffold work.
