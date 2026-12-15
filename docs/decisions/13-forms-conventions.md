# 13 — Forms Conventions

## Decision

- **Stack:** `react-hook-form` + `zod` (v4, same major as the engine) +
  `@hookform/resolvers`. No other form library.
- **Schema factories, never inline schemas.** Every user-facing validation message comes
  from a translation namespace (decision 01). Pattern carried from v1, where zod's
  English default messages were a known leak risk:

  ```ts
  // features/<name>/schemas/sign-in-schema.ts
  export const createSignInFormSchema = (t: Translator) =>
    z.object({
      username: z.string().min(1, t("validation.required")),
      password: z.string().min(8, t("validation.minLength", { min: 8 })),
    });
  ```

  A schema whose messages are not injected from translations is a review flag.

- **Placement:** form schemas live with their feature (`features/<name>/schemas/`). They
  validate **user input only** — API response shapes stay generated types (decision 04);
  no duplicate zod mirrors of the contract.
- **Server errors flow back through RHF:** mutation `onError` maps `ApiError` (decision 05) with `setError` — field-level when the engine error identifies a field, form-level
  otherwise. RHF is the single error surface for forms; validation failures do not also
  toast.
- **Submission rules:**
  - Pending state from the mutation (`isPending`), not local booleans.
  - Order-domain mutations carry `Idempotency-Key` and `version` per the engine's
    cross-cutting rules (`engine-api-reference.md`).
  - Success side-effects (toasts, navigation) live in the mutation hook's `onSuccess`,
    not in components — components call `mutate`, hooks own outcomes.
- **Money inputs store minor units in form state.** The input component renders major
  units per locale + `minorUnits` (via `useFormat`, decision 10) and converts on change —
  users type what they see, the state stays engine-compatible.
- **Date inputs:** shadcn calendar + `date-fns-jalali` (decision 01); **form state holds
  ISO Gregorian always** — conversion happens inside the input component.

## Consequences

- `z.string().min(1, "required")`-style raw literals in UI-reachable schemas fail review.
- A feature's forms are self-contained: schema + inputs + mutation hook live in the
  feature folder; no shared "form utils" grab-bag.
- Money/date fields are reusable components (`MoneyInput`, `DateTimeField`) built on the
  format utils — features never hand-convert values.

## Status

Decided 2026-12-15.
