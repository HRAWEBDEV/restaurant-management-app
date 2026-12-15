# 20 — Linting & Formatting

## Decision

- **ESLint 10 flat config** (the scaffold's shape) extending `eslint-config-next`,
  layered with custom rules; relevant rules ported from the v1 repo's
  `eslint.config.mjs`.
- **Prettier** for formatting: defaults + `printWidth: 100` (engine's line width) +
  double quotes (engine style). Biome rejected for now — replacing the ESLint ecosystem
  Next.js depends on buys little.
- **husky + lint-staged:** pre-commit runs Prettier + ESLint on staged files; pre-push
  runs `tsc --noEmit` + full `vitest run` (decision 19). CI (item 23) runs the same.

## Encoded guard rules (the promises from earlier decisions)

| Rule                                                                                                            | Mechanism                                         | Origin |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------ |
| No user-facing string literals in JSX                                                                           | `next-intl`-aware custom rule / blocklist pattern | 01     |
| RTL logical properties only — ban `pl-*` `pr-*` `ml-*` `mr-*` `text-left/right` `left-*` `right-*` in className | `no-restricted-syntax`                            | 01     |
| Accessibility                                                                                                   | `eslint-plugin-jsx-a11y`                          | 16     |
| `@ts-ignore` banned; `@ts-expect-error` requires description                                                    | `ban-ts-comment` (allow-with-description)         | 03     |
| `axios` importable only inside `services/`                                                                      | `no-restricted-imports`                           | 05     |
| No `toLocaleString` outside `utils/format/`                                                                     | `no-restricted-syntax`                            | 10     |
| No raw zod message literals in UI-reachable schemas                                                             | pattern rule / review                             | 13     |
| No hardcoded colors/radii/shadows                                                                               | review + class-name pattern checks                | 11     |

Review-level (not automatable now, tracked here so they're not forgotten): no duplicated
API types, no store-mirroring of query data (decision 06), no editing `components/ui/`
primitives by hand (decision 11), scope-lift rule (decision 17).

## Consequences

- The v2 app encodes v1's tribal rules as machine checks — fewer review debates.
- Custom rules live in one ESLint plugin file, not scattered config.

## Status

Decided 2026-12-15.
