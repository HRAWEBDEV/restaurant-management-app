# 06 — State Management

## Decision

- **No dedicated state library.** React Context + URL state + component state cover
  everything; **Zustand is deferred** until a surface proves it needs hot-path state
  Context can't handle. Redux Toolkit, Jotai, MobX: rejected.
- **Server state lives only in TanStack Query** (decision 04). Duplicating API data into
  client stores is forbidden — the query cache is the store.

## Where each kind of state lives

| State kind                  | Examples                                                                                                                     | Home                                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Cross-cutting context       | tenant context (`x-organization-id` / `x-workspace-id`), session user, workspace settings (currency, `minorUnits`, timezone) | **React Context** providers hydrated from server layout                                                                   |
| View/route state            | filters, selected table, active check, drawer/panel state, KDS station filter                                                | **URL search params first** (shareable, back-button friendly, survives reload); component state for purely ephemeral bits |
| Ephemeral per-surface state | POS cart draft being composed, multi-step form scratch state                                                                 | **Component state** (Context-scoped if shared across a surface)                                                           |
| Device-local prefs          | board density, station filter persistence, last used org/workspace                                                           | **localStorage** behind a small typed wrapper, not a state library                                                        |

- **Tenant context** is the one true global state. It is provided once, hydrated from the
  server layout, consumed by the API kernel for header injection (decisions 05/08), and
  **changes are navigations** — switching workspace rewrites the URL so links, reloads,
  and shared tabs stay consistent.
- **Context slicing rule:** providers are small and specific (TenantContext,
  SessionContext, WorkspaceSettingsContext), not one mega-context — a settings change must
  not re-render the whole surface.
- **POS cart draft** (items composed before `POST /workspace/orders/items`) is plain client
  state: prices never client-assumed — they come from the POS menu snapshot
  (`/workspace/catalog/menu`) via TanStack Query, and validation happens server-side on
  submit.
- **Escape hatch:** if a POS/KDS surface's update frequency makes Context re-rendering a
  measured problem, Zustand is the pre-agreed addition — scoped to that surface, not
  global by default.

## Consequences

- One rule for "where does this state go": does the engine own it → Query; is it shared
  across the app → Context; is it view/route state → URL; is it device-local →
  localStorage wrapper.
- No store files mirroring API shapes — a pull-request adding one gets rejected.
- The localStorage wrapper never stores server data — only preferences (device-local
  prefs), keeping cache coherence a TanStack Query concern.

## Status

Decided 2026-12-15.
