# 01 — App Language & i18n

## Decision

- **Locales:** English (`en`) + Persian (`fa`), **Persian is the default**.
- **Full RTL support from day one.** No layout may assume LTR.
- **Tooling:** `next-intl` (de-facto standard i18n library for Next.js App Router).
- **Locale in the URL:** yes — `/fa/...` and `/en/...` segments, Persian default redirect.
- **Translations:** namespace-scoped JSON files per locale (see "Message organization" below).
- **Numbers, money, dates:** rendered with the active locale's conventions
  (Persian digits display vs Latin digits is a rendering concern — see the formatting-utils
  decision when we make it). Backend values never carry locale formatting: money is integer
  minor units, dates ISO 8601.

## RTL rules

- Use CSS **logical properties** only — `ps-*`/`pe-*`/`ms-*`/`me-*` (start/end), never
  `pl-*`/`pr-*`/`ml-*`/`mr-*`; `text-start`/`text-end`, never `text-left`/`text-right`.
- Direction-aware icons (arrows, chevrons) must flip with direction; use start/end semantics
  in icon components, not directional asset variants.
- The `<html dir>` attribute is derived from the active locale (`fa` → `rtl`).
- Never hardcode `dir="ltr"` except for intentionally-LTR islands (e.g. code, order numbers).

## Locale routing & proxy

- In this Next.js version, the file convention is **`proxy.ts`** (renamed from
  `middleware.ts`) at the project root — the previous custom route-checker is replaced by
  `createMiddleware` from `next-intl/middleware`, composed inside our single `proxy.ts`.
- Proxy responsibilities: locale detection (cookie → `Accept-Language` → default `fa`),
  redirect `/` → the detected locale's prefix, and prefixing every app route with
  `/{locale}`.
- Exactly **one `proxy.ts`** exists per project — later cross-cutting request logic (e.g.
  auth redirects, tenant resolution) composes into the same file with its matcher.

## Message organization

Feature-scoped translation files (the page-scoped approach), composed per locale:

```
messages/
  en/
    common.json      # shared strings: buttons, statuses, errors (no duplicates across features)
    auth.json
    back-office.json # one namespace per surface, split further when a file grows
    pos.json
    kitchen.json
  fa/
    common.json
    auth.json
    back-office.json
    pos.json
    kitchen.json
```

- `next-intl` loads and merges the namespace files per request and type-checks every `t()`
  call against the merged messages — no hand-written loader function.
- Rule: a string used in **two or more features** lives in `common`; a feature never imports
  another feature's namespace.
- No hardcoded strings in components (ESLint guard lands with linting, item 20).

## Per-locale metadata registry

A single source of truth for everything locale-specific (`app/i18n/` or equivalent, path
fixed by the folder-conventions item):

| Locale | Direction | Calendar                                     | Numbering                                                             | Currency formatting                     |
| ------ | --------- | -------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------- |
| `fa`   | `rtl`     | Solar Hijri (Jalali) — `calendar: "persian"` | Latin digits (`latn`) for prices; Persian digits only if product asks | per workspace `currency` + `minorUnits` |
| `en`   | `ltr`     | Gregorian — `calendar: "gregory"`            | Latin digits                                                          | same                                    |

- Dates arrive from the engine as **ISO 8601**; rendering (calendar, digits, time zone) is
  client-side only, through the shared formatting utils — never `new Date().toLocaleString()`
  ad hoc in components.
- **Date library: `date-fns` + `date-fns-jalali`.** Plain `date-fns` for Gregorian (`en`);
  `date-fns-jalali` (same API) for Solar Hijri conversion and display in `fa`. This is also
  what the shadcn/ui calendar (React Day Picker + `date-fns`) plugs into, so the month grid,
  input pickers, and ad-hoc conversions all go through the same pair of libraries. The
  locale metadata registry selects which library a given locale renders with.
- Time zone comes from the workspace (engine), not the device: order times, business-day
  boundaries, and availability windows all render in the workspace's IANA zone.
- Persian calendar mapping is a display concern only — scheduling inputs, APIs, and stored
  data stay Gregorian ISO.
- The registry lives next to next-intl's `routing`/`request` config and is consumed by the
  formatting utils (item 10) as `getCalendar(locale)`, `getDirection(locale)`, etc.

## Consequences

- Every piece of UI copy goes through translations — **no hardcoded strings in components**.
- ESLint guards against raw string literals in JSX (setup with linting, item 20).
- Kitchen/POS surfaces (fast-paced, staff-facing) render Persian first; back office
  can be either.
- `next-intl` wiring (plugin, middleware, request config) happens together with the
  framework/routing setup — see the app-structure decision.

## Status

Decided 2026-12-15. Tooling wiring pending (blocked by 02-framework-setup).
