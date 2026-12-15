# 17 — Folder & Naming Conventions

The taxonomy several decisions deferred their paths to (05, 12, 13). Pattern chosen by
you: **shared folders at root, the same structure repeating per scope** — scope-local
only where needed.

## Root layout

```
restaurant-management-app/
  app/                                  # routes, layouts, pages — routing only
    [locale]/
      [organizationId]/[workspaceId]/(dashboard)/orders/
        components/                     # used anywhere in the orders section
        hooks/                          # orders query/mutation hooks
        schemas/                        # orders form schemas (decision 13)
        utils/
        [orderId]/
          components/                   # page-specific components only
  components/                           # shared across surfaces
    ui/                                 # shadcn primitives (CLI output, sealed — decision 11)
    <Composed>.tsx                      # cross-surface composed components
  hooks/                                # shared hooks (useFormat, useTenant, ...)
  services/                             # the API layer — decision 05's lib/api renamed
    client.ts  api-error.ts  tenant.ts  server.ts  events.ts
    generated/                          # sealed codegen output (decision 04)
  utils/                                # pure helpers — format/, money/, date/ (decision 10)
  types/                                # UI-local types only (decision 03)
  messages/                             # next-intl namespace files (decision 01)
  docs/
```

## Rules

1. **A scope subfolder exists only when it has content.** No empty `hooks/` in a page
   with a single component — subfolders appear with their first resident.
2. **Scope = a route-section subtree that owns non-trivial logic.** Domain scopes
   (orders, catalog, floor, inventory, …) sit at the workspace level; a single page may
   nest one more level (`[orderId]/components/`) — never deeper.
3. **The lift-up rule:** anything needed by two scopes moves to the root-level twin
   (`components/`, `hooks/`, `utils/`, `services/`). **No sibling cross-imports** —
   `orders/` never imports from `catalog/components/`.
4. **`services/` owns transport only** (decision 05 rules unchanged, new paths): sealed
   `generated/`, kernel files, no direct axios use elsewhere. Feature hooks live in
   scope `hooks/`, not in `services/`.
5. **`app/` contains routing files only** — layouts, pages, route handlers. Any logic
   beyond a page's composition lives in scope folders or root twins.
6. **`messages/` mirrors the surface namespaces** from decision 01; `types/` holds only
   UI-local shapes (decision 03).

## Naming conventions (carried from v1)

| Thing                        | Convention                                                                                                       |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Components                   | PascalCase file named after the component                                                                        |
| Everything else (ts modules) | camelCase                                                                                                        |
| Hooks                        | `useXxx.ts`                                                                                                      |
| Providers                    | split pair: `<name>-context.ts` (module: context, hook, types) + `<Name>Provider.tsx` (the only React component) |
| Types                        | exported via a dedicated `export type { ... }` statement, never inline with value exports                        |
| Exports                      | `export` statements at the end of the file                                                                       |
| Route folders                | Next.js conventions (`[param]`, `(group)`)                                                                       |

## Amendments to earlier decisions

- Decision 05: `lib/api/…` → `services/…` (identical rules).
- Decision 12: `features/<name>/components/` → scope `components/`.
- Decision 13: `features/<name>/schemas/` → scope `schemas/`.

## Consequences

- `app/` stays readable — the route tree is scannable without logic noise.
- Dead scope folders can't accumulate: the rule makes orphan folders obviously empty.
- The lift-up rule keeps shared code from forking into near-duplicates.

## Status

Decided 2026-12-15.
