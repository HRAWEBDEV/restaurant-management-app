# 14 — Error & Loading UI Standards

## Decision

Two error classes drive every failure surface:

- **Expected errors** — `ApiError` from queries/mutations (403, 404, 409, validation,
  engine business rules): rendered as **UI state** (inline panels, field errors, alert
  boxes). Never a toast-only surprise.
- **Unexpected errors** — render crashes, unhandled exceptions: caught by **error
  boundaries**. Never blank a whole surface because one widget failed.

## Boundaries (App Router conventions)

- `error.tsx` per route segment + root `global-error.tsx`.
- Feature-level boundaries wrap independently-failing widgets (dashboard cards, floor
  grid, KDS board) — one widget's crash renders a retry card, not a dead page.

## Status-specific surfaces

| Status                 | Surface                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 403                    | Dedicated permission-denied panel explaining what role/permission is needed (engine permission model, decision 08) — not a generic "error" |
| 404                    | Route `not-found.tsx`; foreign-tenant deep links land here (engine hides existence)                                                        |
| 409 (version conflict) | Refresh-first alert ("changed elsewhere — reload") with a refetch action; blind retry is wrong                                             |
| Network / offline      | Global dismissible banner; auto-dismiss on recovery; also covers a down realtime stream (item 9)                                           |

## Loading states

- **Skeletons matching the final layout** for page/section loads — driven by query
  `isPending` + Suspense streaming (`cacheComponents`, decision 02).
- **Inline spinners** only for small in-place actions (button spinners).
- **No full-screen spinners, ever.**

## Empty states

- One standard `EmptyState` component (icon, translated message, primary action) used
  everywhere a list/collection can be empty — "no orders yet", "no tables", empty query
  results.

## Toast policy (sonner)

Toasts are for **events**, not state:

- Mutation failures not field-mapped by forms (decision 13).
- Confirmations for money-touching actions (void, comp, discount).
- Realtime notices (e.g. "New order!").
- Success toasts are the exception, not the default.

## Consequences

- Components choose a _rendered state_ per query: skeleton → content / EmptyState /
  error panel. A query result with no UI state per branch is a review flag.
- `QueryErrorResetBoundary` wiring is part of the boundary setup so retriable query
  errors offer a retry action.

## Status

Decided 2026-12-15.
