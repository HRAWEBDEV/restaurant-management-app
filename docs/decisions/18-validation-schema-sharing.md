# 18 — Validation & Schema Sharing

## Decision

- **Trust the contract at the boundary.** The engine is contract-first
  (`@hono/zod-openapi`) and generated types mirror it (decision 04). API responses are
  **not** runtime-validated by default — re-validating every payload adds cost for
  protection the engine guarantees. If a malformed response ever bites, validation is
  added **at that call site**, not globally.
- **zod validates user input only:**
  - Form schemas in scope `schemas/` (decision 13) — message-agnostic fragments composed
    with translated messages.
  - Client-side business-rule pre-checks (e.g. party size vs table capacity) as a UX
    affordance — the engine remains the authority.
- **Untrusted local sources get validated:** anything parsed from `localStorage`
  (device prefs, realtime cursor, pinned POS workspace) passes through a zod schema
  before use; corruption degrades gracefully, never crashes.
- **Shared fragments in `utils/validation/`** (root twin): email, username rules,
  password strength, phone patterns. Fragments stay **message-agnostic** — schema
  factories inject translations per decision 13.
- **One library: zod 4** (same major as the engine). No yup / superstruct / valibot.
- **No cross-repo schema sharing with the engine.** Separate repos — the OpenAPI
  document is the shared contract, not imported source. Revisit only if the projects
  ever merge into a monorepo.

## Consequences

- No "response schema" files mirroring the API — that's a codegen concern (decision 04).
- `utils/validation/` grows deliberately; a fragment used by exactly one scope belongs in
  that scope's `schemas/` instead (lift-up rule, decision 17).
- Runtime type mismatches surface through TypeScript and CI's stale-types check
  (decision 04), not through defensive parsing.

## Status

Decided 2026-12-15.
