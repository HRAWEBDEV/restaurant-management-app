# Restaurant Management App — Documentation Index

The v2 frontend for the restaurant management system. Backend ("**engine**"):
`../restaurant-management-engine` — its API is summarized in
[engine-api-reference.md](engine-api-reference.md).

## Start here

| Doc                                                | Purpose                                                                |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| [setup-checklist.md](setup-checklist.md)           | Tracker for all setup decisions — the map of how the app is configured |
| [decisions/](decisions/)                           | ADR-style decision records (numbered, append-only)                     |
| [engine-api-reference.md](engine-api-reference.md) | Engine API summary: conventions, endpoints, money/units, realtime      |

## Decision records

| #                                               | Decision                                                                      | Status     |
| ----------------------------------------------- | ----------------------------------------------------------------------------- | ---------- |
| [01](decisions/01-app-language-i18n.md)         | App language & i18n (fa default, RTL, next-intl, calendar/RTL metadata)       | Decided    |
| [02](decisions/02-framework-setup.md)           | Framework setup (Next 16 App Router, cacheComponents, Turbopack)              | Decided    |
| [03](decisions/03-typescript-conventions.md)    | TypeScript conventions (strict+, ES2022, codegen-first types)                 | Decided    |
| [04](decisions/04-http-client-data-fetching.md) | HTTP client & data fetching (typed axios via codegen + TanStack Query)        | Decided    |
| [05](decisions/05-api-client-layer.md)          | API client layer (services/, sealed generated/, ApiError, SSE client)         | Decided    |
| [06](decisions/06-state-management.md)          | State management (Context + URL state; no state library)                      | Decided    |
| [07](decisions/07-auth-session-handling.md)     | Auth & sessions (Better Auth client, two-layer protection, global 401)        | Decided    |
| [08](decisions/08-tenant-context.md)            | Tenant context (`[organizationId]/[workspaceId]` in URL, derived permissions) | Decided    |
| [09](decisions/09-realtime-client.md)           | Realtime client (SSE)                                                         | ⏸ Deferred |
| [10](decisions/10-formatting-utils.md)          | Formatting utils (money, Jalali/Gregorian dates, workspace timezone)          | Decided    |
| [11](decisions/11-styling-system.md)            | Styling system (Tailwind v4 CSS-first, shadcn base-vega, oklch tokens)        | Decided    |
| [12](decisions/12-ui-component-library.md)      | UI components (on-demand CLI, three levels, touch/density variants)           | Decided    |
| [13](decisions/13-forms-conventions.md)         | Forms (RHF + zod 4, localized schema factories, minor-unit money inputs)      | Decided    |
| [14](decisions/14-error-loading-ui.md)          | Error & loading UI (state-not-toast, boundaries, skeletons, EmptyState)       | Decided    |
| [15](decisions/15-app-shells-routing.md)        | Shells & routing map (dashboard / POS / KDS, domain-mirrored tree)            | Decided    |
| [16](decisions/16-accessibility.md)             | Accessibility (WCAG 2.1 AA, color+icon states, jsx-a11y)                      | Decided    |
| [17](decisions/17-folder-naming-conventions.md) | Folders & naming (root twins + scope repeats, lift-up rule)                   | Decided    |
| [18](decisions/18-validation-schema-sharing.md) | Validation (zod 4, user-input-only, utils/validation/)                        | Decided    |
| [19](decisions/19-testing-strategy.md)          | Testing (Vitest 4 levels, MSW, Playwright e2e, risk-based coverage)           | Decided    |
| [20](decisions/20-linting-formatting.md)        | Lint & format (ESLint flat + Prettier, guard rules, husky gates)              | Decided    |
| [21](decisions/21-git-workflow.md)              | Git (Conventional Commits, release-please, squash PRs, milestones)            | Decided    |
| [22](decisions/22-environment-configuration.md) | Environment (typed env.ts, var inventory, no feature flags)                   | Decided    |
| [23](decisions/23-ci-cd.md)                     | CI/CD (6-check PR gate, self-hosted VPS deploys)                              | Decided    |
| [24](decisions/24-monitoring-logging.md)        | Error monitoring & logging                                                    | ⏸ Deferred |
| [25](decisions/25-performance-standards.md)     | Performance (surface budgets, deliberate use cache, lazy widgets)             | Decided    |
| [26](decisions/26-documentation-structure.md)   | Documentation structure (this index, ADR rules, feature specs)                | Decided    |

## Working agreements

- Engine conventions & conventions for coding agents on the engine side live in the
  engine's `AGENTS.md`; this app's agent contract lives in this repo's `AGENTS.md`.
- Feature specs go in `docs/features/` **before** the surface is built.
- New decisions: copy [decisions/00-template.md](decisions/00-template.md), append the
  next number.
