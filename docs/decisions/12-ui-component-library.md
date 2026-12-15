# 12 — UI Component Library & Primitives

Extends decision 11 (shadcn `base-vega` adopted; primitives CLI-only). This record covers
what exists, who composes what, and surface-specific sizing.

## Decision

- **Primitives are added on demand** — each feature PR adds the primitives it needs via
  `npx shadcn@latest add <name>`. No big-bang install.
- **Starter set** for the first verticals (auth + back-office shell): button, input,
  label, select, dialog, dropdown-menu, sheet, tabs, toast/sonner, skeleton, table, form,
  command, popover, avatar, badge, separator, switch, checkbox, tooltip, calendar, sonner.
- **Two-level composition** (carried from v1):

  | Level                    | Location                      | Rules                                                         |
  | ------------------------ | ----------------------------- | ------------------------------------------------------------- |
  | Primitives               | `components/ui/`              | CLI output only; never hand-edited beyond thin glue           |
  | Cross-surface components | `components/`                 | PascalCase, composed from primitives                          |
  | Feature components       | `features/<name>/components/` | Co-located with their feature (taxonomy finalized in item 17) |

- **Surface sizing variants, not ad-hoc overrides:** components accept a size/density
  convention from day one — POS/KDS render **touch-first** (≥ 44px interactive targets,
  higher contrast), back office renders dense. POS pages never patch primitive classes
  ad hoc.
- **Approved third-party helpers** (from v1, re-approved per need — each named when a
  feature adopts it): `dnd-kit` (floor/table reordering), `konva` (visual floor-plan
  canvas, candidate only), `embla` (carousels), `input-otp`, `@tanstack/react-table`
  (back-office tables), `react-hook-form` + zod resolver (forms, item 13), `cmdk`
  (command palette).
- **New-dependency rule:** any new UI dependency requires a decision entry first — no
  ad-hoc installs in feature PRs.

## Consequences

- Composed components own app semantics; primitives stay replaceable by regeneration.
- The touch/density convention lands in the starter primitives' `size` variants
  (`sm` default for back office, touch-first variant for POS/KDS) — cheap now, painful
  later.
- Feature-specific components may import from `components/ui/` and `components/`, never
  the reverse.

## Status

Decided 2026-12-15.
