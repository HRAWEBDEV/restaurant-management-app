# 03 — TypeScript Conventions

## Decision

- **`strict: true` stays** (create-next-app default, non-negotiable baseline).
- **`target: "ES2022"`** (was the create-next-app legacy `ES2017`). Runtime is evergreen
  browsers (POS tablets, KDS screens) and Node 18+, so this costs nothing.
- **Extra strictness flags** beyond `strict`:

  | Flag                         | Why                                                                                             |
  | ---------------------------- | ----------------------------------------------------------------------------------------------- |
  | `noUncheckedIndexedAccess`   | Index access yields `T \| undefined` — protects order line items, catalog lists, workspace maps |
  | `noFallthroughCasesInSwitch` | Catches accidental fallthrough in status/state switches                                         |
  | `noImplicitOverride`         | Explicit `override` in class hierarchies                                                        |
  | `verbatimModuleSyntax`       | Forces explicit `import type`; keeps bundles clean of type-only imports                         |

- **Deliberately skipped:** `exactOptionalPropertyTypes` — fights React prop-passing more
  than it helps in practice.
- **Path alias: single `@/* → ./*`.** No sub-aliases; folders under root are addressed
  directly (`@/components/...`, `@/lib/...`, `@/features/...`).
- **Contract types are generated, never hand-written.** The engine publishes OpenAPI at
  `/api/v1/doc`; request/response types are generated from it (tooling decided with the
  HTTP client, item 4). Hand-written types live in `types/` only for UI-local shapes that
  do not exist in the API contract.
- **`bunx tsc --noEmit` (via `npx tsc --noEmit`) is the pre-merge gate**, mirroring the
  engine's own typecheck discipline; formalized in CI (item 23).

## Consequences

- Type-check failures fail the build — no `@ts-ignore` as a habit; if suppression is truly
  needed it is `@ts-expect-error` with a comment explaining why (removable, greppable).
- Any code touching API data must import generated contract types — a local duplicate of a
  response shape is a review flag.
- Zod schemas may narrow runtime data, but the declared type of API responses always comes
  from codegen (schema/zod strategy decided in item 18).

## Status

Decided 2026-12-15.
