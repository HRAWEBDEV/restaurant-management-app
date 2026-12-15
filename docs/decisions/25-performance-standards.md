# 25 — Performance Standards

## Decision

- **Per-surface budgets:**

  | Surface     | Budget                                                                                             |
  | ----------- | -------------------------------------------------------------------------------------------------- |
  | Back office | Sub-second navigation to cached routes; LCP < 2.5 s                                                |
  | POS         | Tap-to-response < 100 ms feel (optimistic UI); first usable screen < 2 s on the target tablet      |
  | KDS         | Board reflects engine events within ~1 s; elapsed timers tick without re-rendering the whole board |

- **Route splitting is automatic** (App Router + Turbopack, decision 02); heavy widgets
  (floor-plan canvas, charts, dnd surfaces) are `next/dynamic` lazy-loaded so the
  dashboard shell never pays for them upfront.
- **`use cache` is deliberate, never shotgun** (decision 02): dynamic by default;
  candidates like the composite POS menu snapshot may cache briefly per workspace — each
  cache decision is a code-review conversation, not a habit.
- **Data volume:** lists paginate server-side everywhere (engine already supports
  `limit/offset` and `before/limit` patterns); the POS menu snapshot is the one
  intentionally-large payload — refetched on catalog events, never recomputed
  client-side.
- **Images:** engine-hosted logos/item images via `next/image` with remote patterns for
  the static origin; explicit `sizes` + aspect-ratio containers — no layout shift.
- **Re-render hygiene:** TanStack Query `select` to narrow component subscriptions;
  small context slices (decision 06); memoization only where measured.
- **Measurement:** Next.js dev overlay during development; Lighthouse CI against the
  budgets once the shell exists. Dependency rule: no 100 KB+ dependency without a
  decision entry.

## Consequences

- POS responsiveness is a design constraint (optimistic mutations), not an optimization
  pass — mutation hooks are built optimistic-first for cart/order interactions.
- The KDS timer design (single ticker, item-level subscriptions) is a hook-layer
  requirement, not a component afterthought.

## Status

Decided 2026-12-15.
