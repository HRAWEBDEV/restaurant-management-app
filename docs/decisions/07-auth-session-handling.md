# 07 — Auth & Session Handling

## Decision

- **Cookie sessions only** (Better Auth, httpOnly). No bearer tokens in JS, no token
  storage — the cookie is opaque to client code, and auth state is never inferred from
  cookie presence.
- **Better Auth official client for the auth surface.** `/auth/*` flows (sign-up, sign-in,
  sign-out, change-password, sessions list/revoke) use the official `better-auth/client`
  with the engine's auth endpoint as base — upstream-maintained correctness for cookie
  handling, errors, and session refetch. **Everything else keeps the axios stack** (decisions
  04/05).
- **Session state:** `SessionContext` (decision 06) hydrated from the server layout. Server
  components verify the session authoritatively (engine call) on render; the client hydrates
  from that result and re-verifies on 401.

## Route protection — two layers

1. **`proxy.ts` (cheap):** cookie-presence check on app routes → redirect unauthenticated
   requests to `/sign-in?redirectTo=<original>`. Presence is a UX optimization, not trust.
2. **Server verification (authoritative):** every protected server render verifies the
   session via the engine; invalid → same redirect. The public route set is small:
   sign-in, sign-up, onboarding entry, and the engine's public order-status page (which is
   engine-served, token-addressed — the app never renders it).

## 401 handling — one global path

The axios response interceptor (decision 05) catches `NOT_SIGNED_IN`/401 → clears
`SessionContext` → redirects to sign-in preserving the return URL. No page implements its
own 401 logic; hooks see `ApiError` only after this policy has been applied.

## Onboarding flows

| Entry          | Flow                                                                                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand-new user | `/auth/account` one-shot (sign-up + organization + default workspace) → tenant context set → back office                                                 |
| Invited user   | Invitation accept flow (`/organizations/{orgId}/invitations/{id}/accept`, decision from `engine-api-reference.md`) → member of org → workspace selection |
| Returning user | Sign-in → last-used org/workspace (device-local pref) → tenant context → app                                                                             |

## Account surfaces (back office)

- Profile edit + image upload (`/users/info`, `/users/image`).
- Password change (`/auth/change-password` — requires current password).
- Device management: active sessions list + revoke (`/auth/sessions`, `/auth/sessions/revoke`),
  per the engine's advisory session model (no server-side cap; the UI may warn at a chosen
  threshold).

## Known engine gaps (documented, blocked on engine)

- No password-reset ("forgot password") endpoint yet — the sign-in page ships without a
  reset link until the engine adds one.
- No email verification flow yet.

## Consequences

- Auth pages (`[locale]/(public)/...`) and app routes (`[locale]/(app)/...`) are separate
  route groups with separate layouts — the app layout assumes a verified session.
- Sign-out (global or per-device) always redirects to sign-in, never to a bare locale root.
- The engine's 24h hard expiry is invisible to the UI flow — expiry surfaces as 401, and
  the global path handles it.

## Status

Decided 2026-12-15.
