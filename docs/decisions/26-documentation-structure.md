# 26 — Documentation Structure

## Decision

The app's documentation lives in `docs/`, organized as:

```
docs/
  README.md                     # index — starts every doc tour
  setup-checklist.md            # the tracker: 26 setup items + status links
  engine-api-reference.md       # the engine contract we cite as `engine/...`
  decisions/                    # ADR-style decision records, numbered
    00-template.md              # copy-paste template for new decisions
    NN-<topic>.md
  features/                     # per-surface feature specs (written before building)
    <surface>.md
  plan/                         # delivery plans (phase docs, like the engine's)
```

## Conventions

- **Decisions are ADRs:** every decision that shapes code gets `docs/decisions/NN-<topic>.md`
  with sections: **Decision / (context where needed) / Consequences / Status**. Numbering
  is append-only; decisions are never deleted — a changed decision gets a new number that
  supersedes the old one (the old file gains a "Superseded by" note).
- **Citation shorthand:** other repos are cited by role — the backend is **engine**
  (`engine/docs/api.md → POST /workspace/orders`); the v1 app is **ui-v1**
  (`restaurant-management-ui`). Decisions cite each other by number ("decision 08").
- **Feature specs precede code:** before building a surface (POS, catalog management,
  KDS…), a `docs/features/<surface>.md` maps the UI to engine endpoints, states, and edge
  cases — the engine's own per-phase docs are the template.
- **The setup checklist stays the tracker:** items get ✅/⏸ only through this workflow —
  discuss → decide → set up → document → mark.
- **The `AGENTS.md` file** stays the coding-agent contract (mirrors the engine's), linking
  to the decisions index so any agent reads the same rules.

## Status

Decided 2026-12-15. Index (`docs/README.md`) created with this decision.
