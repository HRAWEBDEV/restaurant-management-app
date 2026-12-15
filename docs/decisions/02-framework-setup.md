# 02 — Framework Setup

## Decision

- **Next.js 16 App Router only.** No `pages/` directory, no mixed routing.
- **Root is the source root.** No `src/` directory — route files live in `app/`, and all other
  code (libraries, features, components, hooks) sits in top-level folders at the repo root
  (e.g. `lib/`, `components/`, `features/`, `hooks/`, `messages/`). Detailed taxonomy is the
  folder-conventions decision (item 17).
- **Locale segment at the top:** `app/[locale]/...`. The root `app/layout.tsx` stays minimal:
  it sets `<html lang>`/`<html dir>` from the active locale and hosts global providers.
  Locale detection, redirects, and prefixing live in the single root `proxy.ts` (decision 01).
- **Keep `cacheComponents: true` + `partialPrefetching: true`** — the current caching model:
  - Dynamic by default; caching is opt-in per component/function with `use cache`
    (+ `cacheLife`, `cacheTag`).
  - Static-shell prerendering (PPR) is built in — no `experimental_ppr` flag.
  - Back-navigation preserves route state via React `<Activity>`.
  - Requires the Node.js runtime — no `runtime` route exports; no edge runtime.
- **Turbopack** stays as the dev + build toolchain (default in this version; Tailwind 4 is
  wired through Turbopack rules).
- **Rendering strategy per surface:**
  - **Back office** — server components for initial reads where they help (layout chrome,
    less-flicker first paint), client components for interactivity. Server/client split and
    data-fetching mechanics are decided by the data-layer decisions (items 4–6).
  - **POS / KDS** — client-heavy real-time surfaces (SSE, tenant headers, instant
    interactions) mounted as client screens inside the App Router; not server-fetched pages.
- `experimental.agentFeedback: true` stays as configured (project-owner enabled).

## Consequences

- Route tree starts as:
  ```
  app/
    layout.tsx            # minimal root shell
    [locale]/
      layout.tsx          # next-intl provider + direction + global UI
      ...
  ```
- Any code inside components reads conventions from this doc: App Router semantics,
  dynamic-by-default data fetching, no legacy `dynamic`/`revalidate` route exports
  (`cacheComponents` replaces them).
- POS/KDS being client-heavy does not exempt them from i18n/RTL rules — they render inside
  the same `[locale]` tree and use the same translation namespaces (decision 01).

## Status

Decided 2026-12-15.
