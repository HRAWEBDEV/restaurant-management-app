# 21 — Git Workflow

Consistent with the engine and `restaurant-management-ui` v1 (same release automation).

## Decision

- **Conventional Commits** enforced (CI check + commit-msg hook):
  - `feat:`, `fix:`, `chore:` — optional scope (`feat(menu): add categories`).
  - `feat:` → MINOR, `fix:` → PATCH, `BREAKING CHANGE:` footer → MAJOR.
- **release-please** on `main`: owns `package.json` version + `CHANGELOG.md`; the bot
  opens/updates a Release PR — a human merges it to release. **Never** bump the version
  or edit release sections by hand. Same required GitHub Actions permission setting as
  the other repos ("Allow GitHub Actions to create and approve pull requests").
- **Branch model:** `main` is the single integration branch; short-lived feature
  branches (`feat/orders-list`, `fix/rtl-money`); **squash-merge** — linear history,
  trivial release-please PR parsing.
- **PRs even when working solo:** one PR = one decision-compliant unit of work. Self-merge
  allowed; the PR is the review record.
- **Milestones** named `v0.x.0` group PRs per planned release (release-please links
  merged PRs into release notes).
- **Merge gate (formalized in item 23):** lint + typecheck + tests green on the PR.

## Consequences

- The changelog is a by-product of the workflow, not a chore.
- A commit that fails the conventional-commit check never reaches `main`.
- Release timing is a human decision (merging the Release PR) — automation never deploys
  on its own.

## Status

Decided 2026-12-15.
