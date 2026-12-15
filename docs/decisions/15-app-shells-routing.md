# 15 — App Shells & Routing Map

The structural map building on decisions 02 (framework) and 08 (tenant in the URL).

## Decision

```
app/
  layout.tsx                          # root: <html lang/dir>, fonts, global CSS
  [locale]/
    (public)/                         # no session, no tenant
      sign-in/  sign-up/  onboarding/        # /auth/account flow (decision 07)
      invitations/[organizationId]/[invitationId]/   # invitee lands here (sign-in first if needed)
    [organizationId]/
      [workspaceId]/
        layout.tsx                      # SHARED TENANT LAYOUT: tenant hydration, providers, realtime mount
        (dashboard)/                    # BACK OFFICE shell: sidebar + topbar, dense, keyboard-friendly
          layout.tsx
          page.tsx                      # overview
          catalog/                      # categories, items, modifier-groups, tax-classes, stations, availability
          floor/                        # sections, tables, reservations
          orders/                       # list + [orderId] detail
          inventory/                    # ingredients, suppliers, purchase-orders, recipes, counts, par-levels, conversions
          staff/                        # members, invitations, org users
          activity/                     # audit feed
          settings/                     # workspace settings, webhooks
        (pos)/                          # POS shell: fullscreen, touch-first, no chrome
          pos/
            page.tsx                    # floor grid (seating, merge/split, state machine)
            order/[orderId]/            # live order screen (items, courses, checks, discounts)
        (kds)/                          # KDS shell: fullscreen, high-contrast, auto-dark friendly
          kds/
            page.tsx                    # board, ?stationId= filter (URL state, decision 06)
```

## Shell rules

- **Three shells, one tenant layout.** The shared `[organizationId]/[workspaceId]/layout.tsx`
  hydrates tenant context and mounts providers (decisions 06/07/08); shells differ only
  in chrome.
- **Back office** = sidebar + topbar, dense sizing (decision 12), keyboard-friendly,
  with a command palette (cmdk) as a navigation pattern.
- **POS / KDS** = fullscreen, no navigation chrome; entered via direct URL — staff
  devices bookmark/pin their surface (POS/KDS device pinning, decision 08). Locale +
  RTL rules apply fully (decision 01).
- **KDS may force dark** via a shell-level theme override — a surface property, not a
  user setting.
- **Dashboard tree mirrors engine domains 1:1** (per `engine-api-reference.md`): when the
  engine gains a domain, the dashboard gains the matching section. No domain-specific
  top-level surprises.

## Consequences

- POS and back office share the same data hooks (e.g. orders); only shells and
  components differ — no duplicated service logic.
- The `(public)` group holds every route reachable without a session; the tenant layout
  is never mounted for them.
- POS floor grid and back-office floor tables consume the same floor hooks with
  different presentations.

## Status

Decided 2026-12-15.
