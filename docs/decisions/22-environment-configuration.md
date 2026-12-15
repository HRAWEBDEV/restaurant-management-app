# 22 — Environment & Configuration

## Decision

- **Typed, validated env access.** One `env.ts` module: a zod schema validates every
  variable at boot (fail fast — a missing `NEXT_PUBLIC_API_URL` kills startup, not a
  page), exposing a typed `env` object. **`process.env` is read only inside `env.ts`** —
  one grep finds every variable the app uses.
- **Var inventory:**

  | Var                      | Scope      | Purpose                                                                                   |
  | ------------------------ | ---------- | ----------------------------------------------------------------------------------------- |
  | `NEXT_PUBLIC_API_URL`    | browser    | engine base URL (e.g. `http://localhost:8080/api`; routes mounted at `/api/v1`)           |
  | `NEXT_PUBLIC_STATIC_URL` | browser    | engine static assets (logos, item images); fallback: API origin + `/static` (v1 behavior) |
  | `APP_VERSION`            | build-time | read from `package.json` by `next.config.ts` (v1 pattern), shown in the UI                |

  No server-side secrets today — the app talks to the engine with cookie sessions and
  holds no API keys. Any future server-only variable is named **without**
  `NEXT_PUBLIC_`, keeping it out of the browser bundle by construction.

- **Files:** `.env.development` and `.env.production` (both gitignored); **`.env.example`
  committed** documenting every variable. The engine's `.env` stays engine-side.
- **Cross-origin calls are direct** (browser → engine origin), so the engine must allow
  the app origin with credentials (CORS) — same as v1. A same-origin Next rewrite proxy
  is the documented fallback if that ever hurts; not built now.
- **Feature flags: none.** No speculative flag machinery; the first real need gets its
  own decision.

## Consequences

- A missing/typo'd variable fails at boot with a named error, not as a weird runtime
  fetch to `undefined/api/v1`.
- Adding a variable = one `env.ts` entry + one `.env.example` line + this table.
- `NEXT_PUBLIC_*` values are committed-truth-free: code never assumes defaults beyond
  what `env.ts` declares.

## Status

Decided 2026-12-15.
