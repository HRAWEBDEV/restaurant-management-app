# 23 — CI/CD

GitHub Actions; deployment self-hosted on a VPS alongside the engine.

## Decision

- **PR gate (required checks before merge):**
  1. Conventional-commit title check (decision 21)
  2. Prettier + ESLint (decision 20)
  3. `tsc --noEmit` (decision 03)
  4. `vitest run` (decision 19)
  5. `next build` — config/compile errors surface in CI, not at release
  6. **Stale-types check** (decision 04): regenerate the axios client against the
     engine's deployed OpenAPI document; fail the PR if anything diffs — contract drift
     is caught here, not in production
- **Release flow:** release-please (decision 21). A human merges the Release PR — **that
  merge triggers the deploy workflow**. Automation never deploys on its own.
- **Deployment: self-hosted VPS** (consistent with the self-hosted engine):
  - Next.js **standalone output** (`output: "standalone"`), Docker (or plain Node + PM2
    — decided when wired), behind nginx/caddy for TLS and routing.
  - Environment via VPS env files (decision 22: `NEXT_PUBLIC_API_URL`,
    `NEXT_PUBLIC_STATIC_URL` pointing at the engine's public origin).
  - No CDN dependency; the app and engine can share one host initially.
- **Deploy workflow:** build image/artifact on the runner → push to the VPS → restart
  service → smoke-check `/api/v1/health` reachability + app boots. Rollback = redeploy
  the previous image/tag.

## Consequences

- `main` is always releasable: the PR gate is the whole pipeline.
- The stale-types check ties app PRs to engine contract changes — a contract change
  without an app PR fails our CI, forcing the update.
- Server ops stay minimal; if deploy tooling grows (staging env, blue-green), it gets a
  decision then.

## Status

Decided 2026-12-15. Workflows wired during scaffold work.
