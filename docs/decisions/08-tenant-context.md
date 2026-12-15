# 08 — Tenant Context

## Decision

- **Tenancy lives in the URL path:** `app/[locale]/[organizationId]/[workspaceId]/...`.
  Ids, not slugs — the engine regenerates organization slugs on rename, so slug links
  break; ids are permanent and match the engine's addressing (`x-organization-id`,
  `/workspaces/{id}`) 1:1. Slugs/names stay in the UI (switcher dropdowns), never in URLs.
- **Route params are the single source of truth.** Server layouts read the two segments
  directly and hydrate `TenantContext` server-side; the client consumes the context. No
  separate tenant store, no query-param parsing.
- **Org id is derived:** the user selects a workspace; the organization id rides along
  (workspace responses carry their organization). Org-scoped routes
  (`x-organization-id`-only, e.g. invitations) use the active workspace's organization.
- **TenantContext value:**

  ```ts
  {
    organization: Organization & { membership: OrganizationMember }
    workspace: Workspace & { membership: WorkspaceMember | null }
    permissions: derived from /permissions catalog + both roles
  }
  ```

  UI gating (admin-only actions) reads the derived `permissions`, never ad-hoc role string
  checks.

## Resolution & switching

- **Workspace switcher = path rewrite:** rewrites the current route with the new
  `[organizationId]/[workspaceId]` segments (a navigation — consistent with decision 06).
  TanStack Query keys are workspace-prefixed
  (`["ws", workspaceId, "orders", ...]`), so two workspaces never share cache and stale
  cross-tenant data cannot render.
- **Boot resolution for a bare URL** (someone hits `/fa` with no tenant segments): the app
  redirects to the resolved default — last-used workspace (device-local pref, validated
  against memberships) → first reachable workspace → workspace-selection screen when
  neither exists.
- **POS/KDS devices pin their workspace:** device-local binding, validated against
  memberships at boot; the selection screen is skipped unless the binding is invalid.
- **Header injection (decision 05):** the kernel reads `TenantContext` (client) or the
  route params via `server.ts` (server). Generated services and feature hooks stay
  tenant-agnostic.

## Consequences

- Every app route's URL shape is `/{locale}/{organizationId}/{workspaceId}/{surface}/...` —
  the two tenant segments are reserved names in the route tree.
- Links are shareable with tenant included; the engine's 404-hides-existence rule covers
  foreign-tenant links (non-members can't resolve them).
- Changing workspace invalidates nothing manually — key prefixing does it; components
  refetch per their own `enabled` rules.
- Slug-based "pretty link" sharing (if ever wanted) is a future alias resolver on top of
  this scheme, not a re-architecture.

## Status

Decided 2026-12-15.
