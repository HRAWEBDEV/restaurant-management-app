# 16 — Accessibility Standards

## Decision

- **Target: WCAG 2.1 AA** on all surfaces. POS/KDS benefit most: fast-paced,
  high-stress environments with varied lighting and user abilities.
- **Primitives carry the baseline.** shadcn/Radix provide keyboard support, focus
  trapping, and ARIA semantics — never broken or bypassed. No `div onClick` where a
  `Button` belongs; no custom control without full keyboard parity.
- **State is never color-only.** Table states (seated/dirty/86), ticket states, and
  statuses always pair color with icon and/or text (decision 14's standard components
  enforce this).
- **POS/KDS specifics:** ≥ 44px interactive targets (decision 12), high-contrast tokens
  for the KDS shell (decision 15).
- **Forms:** every field labeled; errors wired via `aria-describedby` / live regions
  through RHF (decision 13); required indicators not color-only.
- **RTL & focus:** focus styles never removed (decision 11); dialogs return focus to
  their trigger; DOM order follows logical reading order so screen-reader flow matches
  the RTL visual flow.
- **Realtime announcements:** live regions announce significant events ("New order") —
  doubles as heads-up for hands-busy kitchen staff (wired when item 9 lands).
- **Basics everywhere:** skip link, landmark elements, correct heading hierarchy,
  `<html lang>`/`<html dir>` per locale (decision 01).

## Enforcement

- `eslint-plugin-jsx-a11y` joins the lint config (item 20).
- A manual keyboard pass (tab through, operate, escape) is part of a feature's
  definition of done; full audit passes happen per release.
- Automated tooling (axe) may join testing later (item 19) — not a blocker now.

## Status

Decided 2026-12-15.
