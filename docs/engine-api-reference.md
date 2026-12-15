# Engine API Reference

The backend ("engine") for the Restaurant Management app lives in
`../restaurant-management-engine` (package `restaurant-manager-api`). That repo is the
**source of truth** for behavior; this page is the frontend-facing reference we cite as
`engine/...` from other app docs.

## Essentials

| | |
| --- | --- |
| Base URL | `/api/v1` |
| OpenAPI document | `/api/v1/doc` |
| Swagger UI | `/api/v1/doc/ui` |
| Auth | Better Auth — session cookies (httpOnly) set by sign-up / sign-in |
| Tenancy | `x-organization-id` + `x-workspace-id` headers on workspace-scoped calls |
| Error shape | `{ message, code, description? }` (see below) |

### Error format

All errors share one shape:

```json
{ "message": "resource not found", "code": "NOT_FOUND", "description": "optional" }
```

| Status | Meaning |
| --- | --- |
| 400 | Validation or expected failure |
| 401 | Not signed in (`NOT_SIGNED_IN`) |
| 403 | Missing permission / missing tenant headers |
| 404 | Not found — also used to hide existence from non-members |
| 409 | Conflict (duplicate name, illegal transition, missing conversion, version mismatch) |
| 500 | Unhandled server error |

### Money & units

- Money is always **integer minor units** (e.g. `1250` = $12.50). Responses carry
  `minorUnits` (ISO-4217 exponent) next to `currency` on workspace/account responses and the
  POS menu snapshot — clients scale for display; the server never scales.
- Tax rates and percent discounts are in **basis points** (≤ 10000).
- Quantities are fractional (`numeric(14,4)`); units the user picks must have an explicit
  `unit_conversions` row or the API returns 409.

### Cross-cutting behaviors (Orders domain)

- **Idempotency-Key** header on every mutating order endpoint — retries replay the stored
  response; same key + different body → 409.
- **Optimistic concurrency** — bodies carry a `version`; a mismatch is a 409. Refresh state
  on conflict.
- **Server-resolved prices** — clients never send prices; they resolve from the catalog and
  snapshot onto line items.

## Endpoint catalog

### Public & auth

| Method | Path | Description |
| --- | --- | --- |
| GET | `/health` | Liveness → `{ message }` |
| POST | `/auth/sign-up/email` | Sign up (email/password + username, names) → `{ token, user }`, cookies set |
| POST | `/auth/sign-in/email` | Sign in → `{ token, user }`, cookies set |
| POST | `/auth/sign-out` | Revoke current session, clear cookies |
| POST | `/auth/change-password` | Change password (requires current) |
| GET | `/auth/sessions` | Caller's active sessions (`isCurrent` marks this device) |
| POST | `/auth/sessions/revoke` | Revoke one session by id |
| POST | `/auth/account` | One-shot setup: sign up + create organization (owner) + default workspace (admin) |
| GET | `/workspace/orders/public/{token}` | Public read-only order status page, addressed by secret token — no auth |

### Signed in (no tenant headers)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/permissions` | Static permission catalog grouped by level and role |
| GET / PATCH | `/users/info` | Read / update own profile |
| PUT | `/users/image` | Multipart image upload (png/jpeg/webp ≤ 2 MB) |
| GET | `/organizations` | Caller's organizations, newest first |
| GET / PATCH | `/organizations/{id}` | Detail (incl. own membership) / update (needs `organization:update`) |
| PUT | `/organizations/{id}/logo` | Multipart logo upload |
| GET | `/organizations/{id}/members` | Members (limited view for non-members) |
| PATCH / DELETE | `/organizations/{id}/members/{memberId}` | Change role / remove — owner-only, last-owner protected (409) |
| POST | `/organizations/account` | Create organization + default workspace for the signed-in user |
| GET / POST | `/workspaces` | List reachable workspaces / create (needs `workspace:create`) |
| GET / PATCH | `/workspaces/{id}` | Detail (org + memberships, `minorUnits`) / update name, description, currency, timezone, business day boundary |
| GET / POST | `/workspaces/{id}/members` | List / add workspace members |
| PATCH / DELETE | `/workspaces/{id}/members/{memberId}` | Change role / remove |
| DELETE | `/workspaces/{id}/members/me` | Leave the workspace (sole-admin guard) |
| GET | `/invitations` | Invitations addressed to my email (`?status=` filter) |
| POST | `/organizations/{organizationId}/invitations/{invitationId}/accept` | Accept a pending invitation |
| POST | `/organizations/{organizationId}/invitations/{invitationId}/decline` | Decline a pending invitation |
| POST | `/organizations/{organizationId}/invitations/{invitationId}/revoke` | Revoke (needs `organization:invitation:revoke`) |

Organization-scoped (requires `x-organization-id`):

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/organization/invitations` | List / create pending invitations (`organization:member:invite`) |
| POST | `/organization/users` | Create a user + membership on behalf of the org (`organization:user:create`) |

### Catalog (workspace-scoped)

Both tenant headers required; permissions per route at `organizationWorkspace` level.

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/workspace/catalog/categories` | List (position order) / create (409 on duplicate name) |
| PATCH | `/workspace/catalog/categories/reorder` | Full ordered id list rewrite |
| PATCH / DELETE | `/workspace/catalog/categories/{categoryId}` | Update / archive (idempotent) |
| GET / POST | `/workspace/catalog/tax-classes` | List / create (rate in basis points, `isDefault` promote) |
| PATCH / DELETE | `/workspace/catalog/tax-classes/{taxClassId}` | Update / hard-delete (default promoted automatically) |
| GET / POST | `/workspace/catalog/stations` | List / create kitchen stations |
| PATCH / DELETE | `/workspace/catalog/stations/{stationId}` | Rename / reposition / hard-delete |
| GET / POST | `/workspace/catalog/items` | List (`?categoryId=&active=&q=&limit=&offset=` + `total`) / create (`basePrice` minor units) |
| GET / PATCH / DELETE | `/workspace/catalog/items/{itemId}` | Detail / update / archive |
| PUT | `/workspace/catalog/items/{itemId}/image` | Multipart image upload |
| POST / DELETE | `/workspace/catalog/items/{itemId}/sold-out` | 86 switch, optional `{ until }` expiry / restock |
| GET / POST | `/workspace/catalog/items/{itemId}/variants` | List / create variant (`priceDelta` signed minor units, `isDefault`) |
| PATCH / DELETE | `/workspace/catalog/items/{itemId}/variants/{variantId}` | Update / hard-delete (default auto-promoted) |
| GET / POST | `/workspace/catalog/modifier-groups` | List / create choice sets (`minSelects`/`maxSelects`) |
| PATCH / DELETE | `/workspace/catalog/modifier-groups/{groupId}` | Update / archive |
| GET / POST | `/workspace/catalog/modifier-groups/{groupId}/modifiers` | List / create options (`priceDelta` signed) |
| PATCH / DELETE | `/workspace/catalog/modifier-groups/{groupId}/modifiers/{modifierId}` | Update / archive |
| GET / POST | `/workspace/catalog/modifier-groups/{groupId}/children` | Nested groups / nest (max chain depth 3, no cycles) |
| DELETE | `/workspace/catalog/modifier-groups/{groupId}/children/{childGroupId}` | Unnest |
| GET / POST | `/workspace/catalog/items/{itemId}/modifier-groups` | Attached groups / attach |
| DELETE | `/workspace/catalog/items/{itemId}/modifier-groups/{groupId}` | Detach |
| GET / POST | `/workspace/catalog/items/{itemId}/availability` | Recurring windows / create (immutable — delete + recreate) |
| DELETE | `/workspace/catalog/items/{itemId}/availability/{windowId}` | Delete a window |
| GET | `/workspace/catalog/menu` | **Composite POS menu snapshot** — active categories → orderable items → variants → flat modifier groups, plus currency (`minorUnits`), timezone, `generatedAt`. Availability-filtered; prices stay raw deltas. |

### Floor (workspace-scoped)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/workspace/floor` | **Floor grid** — sections with active unmerged tables + unsectioned tables |
| GET / POST | `/workspace/floor/sections` | Back-office list / create |
| PATCH / DELETE | `/workspace/floor/sections/{sectionId}` | Update / archive |
| GET / POST | `/workspace/floor/tables` | Full list / create (`posX`/`posY` for the grid) |
| GET / PATCH / DELETE | `/workspace/floor/tables/{tableId}` | Detail / update / archive (409 unless free & unmerged) |
| PUT | `/workspace/floor/layout` | Bulk-save grid positions |
| POST | `/workspace/floor/tables/{tableId}/state` | State machine: free → seated → ordered → bill_requested → dirty → free (+ `seated → free` walk-out, reason required) |
| POST | `/workspace/floor/tables/{tableId}/seat` | Seat a walk-in party (only route into `seated` from free) |
| POST | `/workspace/floor/tables/{tableId}/merge` | Merge children under a parent (all must be free & active) |
| POST | `/workspace/floor/tables/{tableId}/split` | Restore merged children to the grid |
| GET / POST | `/workspace/floor/reservations` | List / create pending reservation |
| GET / PATCH / DELETE | `/workspace/floor/reservations/{reservationId}` | Detail / update or transition (`pending → confirmed → seated/cancelled/no_show` via seat endpoint) / hard-delete |
| POST | `/workspace/floor/reservations/{reservationId}/seat` | Seat at a table (capacity enforced unless `overrideCapacity` + reason) |

### Orders (workspace-scoped)

See cross-cutting rules above (Idempotency-Key, `version`, server-resolved prices).

| Method | Path | Description |
| --- | --- | --- |
| GET | `/workspace/orders` | List, filter `?status=&type=&tableId=` |
| POST | `/workspace/orders` | Create draft (`type`, optional `tableId`) → server-allocated `orderNumber`, `publicToken`, version 1 |
| GET | `/workspace/orders/{orderId}` | Full aggregate: order, line items (frozen modifiers), courses, checks, discounts |
| POST | `/workspace/orders/{orderId}/place` | Draft → open (dine-in requires a `seated` table; drives the floor edge) |
| POST | `/workspace/orders/{orderId}/cancel` | Admin-gated; refused while items have fired |
| POST | `/workspace/orders/{orderId}/items` | Add line items (prices resolve server-side; items must be active, in-window, un-86'd) |
| PATCH / DELETE | `/workspace/orders/{orderId}/items/{lineItemId}` | Edit / remove pre-fire lines only (frozen lines → 409) |
| POST | `/workspace/orders/{orderId}/items/{lineItemId}/void` | Void (reason mandatory, admin-gated; row kept, totals drop) |
| POST | `/workspace/orders/{orderId}/items/{lineItemId}/comp` | Comp (admin-gated; kitchen made it, guest doesn't pay) |
| POST | `/workspace/orders/{orderId}/items/{lineItemId}/transfer` | Move a payable line to another order |
| POST | `/workspace/orders/{orderId}/courses` | Create a firing round |
| POST | `/workspace/orders/{orderId}/courses/{courseId}/fire` | Fire the course → lines stamp `fired`, order → `in_progress`, kitchen tickets + inventory depletion |
| POST | `/workspace/orders/{orderId}/discounts` | Apply discount (`percent` basis points or `amount` minor units, reason, admin-gated) |
| POST | `/workspace/orders/{orderId}/checks` | Create an additional check |
| POST | `/workspace/orders/{orderId}/checks/{checkId}/split` | Move lines onto a new check |
| POST | `/workspace/orders/{orderId}/checks/{checkId}/merge` | Fold another open check in |
| POST | `/workspace/orders/{orderId}/customer` | Attach customer contact |
| POST | `/workspace/orders/{orderId}/notes` | Attach notes |

### Kitchen / KDS (workspace-scoped)

Tickets are server-generated from `order.course.fired` events — the KDS only reads and bumps.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/workspace/kitchen/tickets` | Queue/expedite read; `?stationId=&state=` filters |
| POST | `/workspace/kitchen/tickets/{ticketId}/start` | `queued`/`recalled` → `preparing` |
| POST | `/workspace/kitchen/tickets/{ticketId}/bump` | 1st bump → `ready`; 2nd bump → `served` |
| POST | `/workspace/kitchen/tickets/{ticketId}/recall` | Recall within 30 min (409 beyond) |
| POST | `/workspace/kitchen/tickets/{ticketId}/items/{itemId}/start` | Start one item |
| POST | `/workspace/kitchen/tickets/{ticketId}/items/{itemId}/bump` | Bump one item |
| POST | `/workspace/kitchen/tickets/{ticketId}/items/{itemId}/reroute` | Move an un-bumped item to another station (admin-gated) |

### Inventory (workspace-scoped)

| Method | Path | Description |
| --- | --- | --- |
| GET / POST | `/workspace/inventory/ingredients` | List / create (`baseUnit` ∈ gram/ml/each; `costPerBaseUnit` minor units) |
| PATCH / DELETE | `/workspace/inventory/ingredients/{ingredientId}` | Update (base-unit change refused while movements exist) / delete or archive |
| GET / POST | `/workspace/inventory/unit-conversions` | List / declare (exact-direction only — no implied inverse) |
| POST | `/workspace/inventory/unit-conversions/system` | Bulk-add curated system conversions (idempotent) |
| DELETE | `/workspace/inventory/unit-conversions/{conversionId}` | Delete a conversion |
| GET | `/workspace/inventory/stock` | **On-hand projection** (SQL sum of signed movements) joined with par levels; `?belowPar=true` |
| POST | `/workspace/inventory/waste` | Record waste (reason mandatory; converted to base unit; admin-gated) |
| POST | `/workspace/inventory/adjustments` | Signed manual adjustment (append-only; admin-gated) |
| GET / POST | `/workspace/inventory/suppliers` | List / create |
| PATCH | `/workspace/inventory/suppliers/{supplierId}` | Update (never hard-deleted; deactivate instead) |
| GET / POST | `/workspace/inventory/purchase-orders` | List / create draft with lines (each line's unit must convert) |
| GET | `/workspace/inventory/purchase-orders/{id}` | Detail with lines |
| POST | `.../send` · `.../receive` · `.../close` · `.../cancel` | Status transitions; receive appends `receipt` movements (partial receives accumulate; over-receiving allowed) |
| GET / POST | `/workspace/inventory/recipes` | List versions / create next version for an item or variant scope |
| GET / PATCH | `/workspace/inventory/recipes/{recipeId}` | Detail (with `?version=` history) / revise (inserts a new version, never mutates) |
| PUT | `/workspace/inventory/modifiers/{modifierId}/ingredients` | Replace the modifier's depletion set (full-list PUT) |
| GET / POST | `/workspace/inventory/counts` | List / open count (one open at a time) |
| POST | `/workspace/inventory/counts/{countId}/complete` | Complete with counted lines → variance per line + count adjustments |
| GET / PUT | `/workspace/inventory/par-levels` | List / replace the whole par configuration |

### Realtime & integrations (workspace-scoped)

| Method | Path | Description |
| --- | --- | --- |
| GET | `/workspace/events` | **SSE stream** of domain events. `id` = event seq (reconnect cursor); `?since=<seq>` replays backlog; keep-alive comment every 25 s. Native `EventSource` cannot set the tenant headers — use a fetch-based client sending cookies + headers |
| GET / POST | `/workspace/webhooks` | List (secret never returned) / register target (secret returned exactly once) |
| PATCH / DELETE | `/workspace/webhooks/{id}` | Update / delete subscription |
| GET | `/workspace/webhooks/{id}/deliveries` | Delivery log (pending / delivered / dead_letter) |
| POST | `/workspace/webhooks/{id}/deliveries/{deliveryId}/redeliver` | Reset a delivery for retry |
| GET | `/workspace/activity` | Audit feed; `?entityType=&entityId=&before=&limit=` pagination |

Webhook deliveries POST the event envelope with
`X-RM-Signature: t=<unix ts>,v1=<hex hmac-sha256>` (HMAC over `timestamp.body`); retries on a
~1m / 5m / 30m / 2h ladder, dead-letter after 5 attempts.

## Realtime patterns the frontend should follow

- Event payloads are **notification-only** — refetch state through normal GETs after receiving.
- Track the last `id` from `/workspace/events` per workspace; on reconnect pass `?since=` to
  avoid gaps.
- Catalog changes and 86 events fan out through the stream — combine with the `/workspace/catalog/menu`
  snapshot poll (or refetch on `catalog.item.sold_out` / `restocked`).
- After any mutation, bump the order `version`; on 409, refetch and re-apply.

## Engine source docs

For deeper detail, cite the engine repo directly:

| Doc | Contents |
| --- | --- |
| `restaurant-management-engine/docs/api.md` | Full endpoint catalog with exact semantics per route |
| `restaurant-management-engine/docs/architecture.md` | Layers, request lifecycle, configuration |
| `restaurant-management-engine/docs/data-model.md` | Tables, constraints, known gaps |
| `restaurant-management-engine/docs/product-scope.md` | Full feature list and domain rules |
| `restaurant-management-engine/docs/plan.md` | Delivery plan (per-phase docs under `docs/plan/`) |
