# 11 — Styling System

**Provenance:** adopted wholesale from the `restaurant-management-ui` v1 design system
(`restaurant-management-ui/docs/design-system.md`) — the v2 app is that project's
replacement. The v1 doc remains the deep reference; this record is the v2 adoption plus
the deltas. Divergences from v1 are called out explicitly.

## Decision

- **Tailwind CSS v4, CSS-first** — no `tailwind.config`; `@theme inline` in
  `app/globals.css` maps raw CSS variables to utilities. Compiled through Turbopack
  (decision 02).
- **shadcn/ui, `base-vega` style** — primitives are added **only** via
  `npx shadcn@latest add <name>`, live in `components/ui/`, and are never hand-edited
  beyond thin glue. Custom behavior = compose a wrapper in `components/`, never edit the
  primitive. Radix primitives underneath; lucide-react icons only (`size-*` Tailwind
  sizing).
- **Semantic oklch tokens as the single source of truth** — `background`, `card`,
  `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`,
  `ring`, `chart-1..5`, `sidebar-*`, `--radius` (+ scale). Light in `:root`, dark in
  `.dark`, switched by a `ThemeProvider` (`next-themes`).
- **Fonts:** local fonts via `next/font/local` — `IRANSansWebFaNum` for `fa`, variable
  `Roboto` for `en`; per-locale `--font-sans` set on `<html>` in `[locale]/layout.tsx`;
  `--font-heading` aliases `--font-sans`.
- **Motion:** `tw-animate-css` utility classes, subtle durations; no spring/bounce
  theatrics in admin/POS/KDS UI.
- **Focus styles are never removed** — the global `outline-ring/50` base layer stays.

## Hard rules (from v1, unchanged)

1. Never hardcode hex/rgb/oklch colors, px shadows, or radii in components — semantic
   utilities only (`bg-primary`, `text-muted-foreground`, `rounded-lg`).
2. Rebranding = edit token values in `globals.css` `:root` / `.dark`. Zero component
   changes.
3. `chart-1..5` are reserved for chart series — never borrowed as UI colors.
4. Arbitrary values (`w-[37px]`) are exceptions, justified in review.
5. Spacing: Tailwind scale only. Typography: `text-*` utilities + token colors; no px
   font-sizes; no new font families without `next/font/local` registration.
6. RTL discipline per decision 01 (logical properties, flipped directional icons).

## v2 deltas (vs `restaurant-management-ui` v1)

| Area           | v1                                                        | v2 (this app)                                                                           |
| -------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Locales        | `fa` active, `en` defined but inactive                    | Both active, `fa` default (decision 01)                                                 |
| i18n mechanics | Hand-rolled per-namespace dictionary loaders, server-only | `next-intl` (decision 01) — component usage rules unchanged (no string literals in JSX) |
| Routing        | `src/app/[lang]`                                          | `app/[locale]/[organizationId]/[workspaceId]` (decisions 02/08)                         |
| Fonts          | Identical                                                 | Identical (carried over)                                                                |

## Consequences

- `components.json` (shadcn registry config) pins `base-vega` — copying component code
  from other registries or older shadcn versions is forbidden.
- Provider file convention carried over: `<name>-context.ts` (plain module: context,
  hook, types) + `<Name>Provider.tsx` (the only React component).
- A later design-tokens or dark-mode pass touches `globals.css` only.

## Status

Decided 2026-12-15.
