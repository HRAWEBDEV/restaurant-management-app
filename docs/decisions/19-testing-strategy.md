# 19 — Testing Strategy

## Decision

- **Runner: Vitest** (fast, first-class Next/TS support; also the v1 repo's runner).
- **Four levels, each with a clear job:**

  | Level      | Tool             | Covers                                                                                                                                          |
  | ---------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
  | Unit       | Vitest           | `utils/` — format/money **exhaustive** (decision 10), validation fragments, pure helpers                                                        |
  | Hooks      | Vitest + **MSW** | Query/mutation hooks; MSW intercepts at the **network layer**, so axios + interceptors + error mapping (decisions 04/05) are exercised for real |
  | Components | Testing Library  | Composed components with real providers (tenant, session, query client); interaction + state rendering                                          |
  | E2E        | Playwright       | Release-gating flows only: sign-in, org/workspace creation, one order end-to-end, POS + KDS smoke                                               |

- **MSW is the single mock layer.** Handlers mirror the engine contract (generatable from
  `/api/v1/doc` later). No mocking axios internals, no module-mock ceremony; component
  tests mount real hooks against MSW.
- **Co-location:** `__tests__/` inside the scope folder (v1 pattern):
  `orders/hooks/__tests__/`, `components/__tests__/`.
- **Risk-based coverage, no global percentage target:**
  - `utils/format` ~100% (money and date correctness is the app's worst-bug category).
  - Every mutation's money/state logic tested (totals, voids, discounts, ledgers).
  - Feature UI needs component tests for new logic; presentational-only markup needs no
    test theater.
- **Definition of done per feature:** unit + component tests for new logic, hook tests
  for new query/mutation logic; E2E added only when a flow becomes release-gating.
- **Deferred (not blockers):** visual regression (Playwright screenshots/Chromatic) once
  the design system stabilizes; automated axe audits (decision 16).

## Consequences

- Network behavior is tested where it lives — error mapping, tenant headers, 401 policy
  are hook-test assertions, not manual hopes.
- Mock handlers are contract-shaped, so engine contract changes surface as MSW/type
  mismatches rather than silent test lies.
- E2E stays small and trustworthy by only ever guarding release-gating flows.

## Status

Decided 2026-12-15.
