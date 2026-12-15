# 10 — Formatting Utils

Where decision 01 (locale metadata) and the engine's money rules become code.

## Decision

- **One formatter family in `lib/format/`** — pure functions plus a `useFormat()` hook
  facade. Components never call `Intl`, `date-fns`, or `date-fns-jalali` directly; a
  future digits/calendar change is a one-file edit.
- **Money:** `formatMoney(amountMinor, currency, minorUnits)`. Engine responses carry raw
  integer minor units and the ISO-4217 exponent (`minorUnits`) next to `currency`
  (`engine-api-reference.md` — "Money & units"); the formatter scales and renders. No
  component divides by 100 itself. Unknown exponents default per engine (2).
- **Dates:** built on `date-fns` (en) and `date-fns-jalali` (fa), calendar chosen by the
  locale registry (decision 01), **timezone always the workspace's IANA zone** (never the
  device). Variants: `formatDateTime`, `formatDate`, `formatTime`, `formatRelative`.
  KDS elapsed timers are computed live from timestamps, not formatted strings.
- **Numbers:** `formatQuantity` for `numeric(14,4)` amounts (trim trailing zeros, locale
  decimal separator, Latin digits everywhere per decision 01), `formatPercent` for basis
  points (value ÷ 10000).
- **ISO at the boundary:** utils parse ISO 8601 in, emit ISO 8601 out. Jalali display and
  date-picker input (shadcn calendar + date-fns-jalali, decision 01) convert
  Jalali ↔ Gregorian **only inside these utils and the calendar wiring** — stored data,
  APIs, and query keys are always Gregorian ISO.
- **Inputs come from workspace settings** (via the workspace-settings context, decision
  06): currency, `minorUnits`, timezone. Callers never hardcode them.
- **Unit tests are exhaustive for this module** (`lib/format` is the highest-value unit
  test target in the app — money and date bugs are the worst bugs). Testing strategy in
  item 19.

## Consequences

- A grep for `toLocaleString` / `toLocaleDateString` outside `lib/format/` must return
  nothing (lint rule lands with item 20).
- Money is never stored or sent formatted — components send raw minor units back to the
  engine; formatting is display-only.
- Adding a new locale = registry entry + format tests, no component changes.

## Status

Decided 2026-12-15.
