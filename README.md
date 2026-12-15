# Restaurant Management App

The v2 frontend for the restaurant management system. Next.js 16 (App Router, Turbopack,
`cacheComponents`) + React 19 + Tailwind CSS v4.

The backend ("**engine**") is a separate repo (`../restaurant-management-engine`); its API
is summarized in [`docs/engine-api-reference.md`](docs/engine-api-reference.md).

## Getting started

```bash
npm install
cp .env.example .env.development   # set NEXT_PUBLIC_API_URL to your engine
npm run dev                        # http://localhost:3000 → redirects to /fa
```

Other scripts:

| Script                 | Purpose                                                                           |
| ---------------------- | --------------------------------------------------------------------------------- |
| `npm run typecheck`    | `tsc --noEmit` — the pre-merge gate (decision 03)                                 |
| `npm run lint`         | ESLint (guard rules from decision 20)                                             |
| `npm run test`         | Vitest one-shot (decision 19)                                                     |
| `npm run test:watch`   | Vitest watch mode                                                                 |
| `npm run format`       | Prettier across the repo                                                          |
| `npm run api:generate` | Regenerate the typed axios client from the engine's OpenAPI doc (decisions 04/05) |

## Documentation

Start at [`docs/README.md`](docs/README.md) — the decision index. Key docs:

- [`docs/setup-checklist.md`](docs/setup-checklist.md) — every setup decision and its status
- [`docs/decisions/`](docs/decisions/) — ADR-style decision records
- [`docs/engine-api-reference.md`](docs/engine-api-reference.md) — the engine API summary

## Conventions in one line each

- Locales: `fa` (default, RTL) + `en`, `next-intl`, messages in `messages/<locale>/<namespace>.json`
- Tenancy in the URL: `app/[locale]/[organizationId]/[workspaceId]/...`
- Data: TanStack Query over a contract-generated axios client in `services/`
- Money: integer minor units; dates ISO 8601; formatting only via `utils/format/`
- Commits: Conventional Commits; releases via release-please

## License

Private project — all rights reserved.
