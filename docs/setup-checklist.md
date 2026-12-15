# App Setup & Documentation Checklist

Tracking doc for everything the frontend needs to decide, set up, and document.
Each item: **discuss → decide → set up → document here → mark done**.

Decisions get a dedicated doc under `docs/decisions/` (one per topic, ADR-style).

## A. Foundations

| #   | Topic                                                                        | Status                                                   |
| --- | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | App language & i18n (locales, RTL, translation tooling)                      | ✅ [decision](decisions/01-app-language-i18n.md)         |
| 2   | Framework setup review (Next.js version, router, rendering mode)             | ✅ [decision](decisions/02-framework-setup.md)           |
| 3   | TypeScript conventions (strictness, path aliases, shared types)              | ✅ [decision](decisions/03-typescript-conventions.md)    |
| 4   | HTTP client & data-fetching library (fetch wrapper, TanStack Query, codegen) | ✅ [decision](decisions/04-http-client-data-fetching.md) |
| 5   | API client layer (engine integration, error mapping, tenant headers)         | ✅ [decision](decisions/05-api-client-layer.md)          |
| 6   | State management (server state vs client state split)                        | ✅ [decision](decisions/06-state-management.md)          |
| 7   | Auth & session handling (cookies, guards, protected routes)                  | ✅ [decision](decisions/07-auth-session-handling.md)     |
| 8   | Tenant context (org/workspace switching, persistence, deep links)            | ✅ [decision](decisions/08-tenant-context.md)            |
| 9   | Realtime client (SSE, reconnect cursor, event → refetch wiring)              | ⏸ deferred by you — revisit anytime                      |
| 10  | Formatting utils (money/minorUnits, dates, timezone, numbers)                | ✅ [decision](decisions/10-formatting-utils.md)          |

## B. UX foundations

| #   | Topic                                                        | Status                                              |
| --- | ------------------------------------------------------------ | --------------------------------------------------- |
| 11  | Styling system (Tailwind, design tokens, theming)            | ✅ [decision](decisions/11-styling-system.md)       |
| 12  | UI component library & primitives                            | ✅ [decision](decisions/12-ui-component-library.md) |
| 13  | Forms conventions (validation, submission, errors)           | ✅ [decision](decisions/13-forms-conventions.md)    |
| 14  | Error & loading UI standards (boundaries, skeletons, toasts) | ✅ [decision](decisions/14-error-loading-ui.md)     |
| 15  | App shells & routing map (back office / POS / KDS surfaces)  | ✅ [decision](decisions/15-app-shells-routing.md)   |
| 16  | Accessibility standards                                      | ✅ [decision](decisions/16-accessibility.md)        |

## C. Quality & workflow

| #   | Topic                                                       | Status                                                   |
| --- | ----------------------------------------------------------- | -------------------------------------------------------- |
| 17  | Folder & naming conventions                                 | ✅ [decision](decisions/17-folder-naming-conventions.md) |
| 18  | Validation library & schema sharing (zod)                   | ✅ [decision](decisions/18-validation-schema-sharing.md) |
| 19  | Testing strategy (unit, component, e2e, MSW)                | ✅ [decision](decisions/19-testing-strategy.md)          |
| 20  | Linting & formatting (ESLint, Prettier/Biome)               | ✅ [decision](decisions/20-linting-formatting.md)        |
| 21  | Git workflow (branches, conventional commits, release flow) | ✅ [decision](decisions/21-git-workflow.md)              |
| 22  | Environment & configuration (.env handling, feature flags)  | ✅ [decision](decisions/22-environment-configuration.md) |
| 23  | CI/CD (checks, build, deploy)                               | ✅ [decision](decisions/23-ci-cd.md)                     |
| 24  | Error monitoring & client logging                           | ⏸ deferred by you — revisit anytime                      |
| 25  | Performance standards (bundle, images, Core Web Vitals)     | ✅ [decision](decisions/25-performance-standards.md)     |
| 26  | Documentation structure (index, ADRs, feature specs)        | ✅ [decision](decisions/26-documentation-structure.md)   |

## How we work an item

1. I ask what you want and give my recommendation (what's standard/best for this app).
2. We agree on the decision.
3. I set it up in code (when code applies) and write `docs/decisions/<NN>-<topic>.md`.
4. This checklist's row gets marked ✅, then we move to the next.
