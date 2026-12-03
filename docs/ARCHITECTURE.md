# Architecture

## Current implementation

BETr is a Next.js App Router application using React Server Components by default. Static route content lives in `lib/site-routes.ts`; route components stay small and presentational. A small client boundary in `components/app/player-nav.tsx` reads the current path to highlight the active navigation item. Tailwind CSS 4 is installed for utility use, with the BETr design system implemented in `app/globals.css`.

Route groups separate public account pages from player pages without adding URL prefixes. `/house/*` has its own layout. Its pages contain no staff data and clearly report that authorization is not yet configured.

## Planned service boundaries

As features are added, keep these concerns separate:

- `components/` — accessible visual components and route layouts.
- `lib/auth/` — Supabase session and account functions.
- `lib/permissions/` — server-side player and House authorization.
- `lib/games/` — game registry, rules, server-validated moves, and outcomes.
- `lib/finance/` — demo wallet now; separately reviewed ledger and workflows only after authorization.
- `lib/sports/`, `lib/bolito/` — provider interfaces, source metadata, and validated data.
- `lib/validation/` — Zod schemas shared by server actions and API handlers.
- `supabase/migrations/` — reviewed, versioned PostgreSQL schema and RLS policies.

Do not put business rules or financial authority in visual components. Do not create one giant migration for the entire product vision.

## Infrastructure decisions

- Next.js App Router and TypeScript are the only application backend/runtime.
- The Supabase URL and publishable key are configured locally in `.env.local`; no client or database connection is implemented yet.
- Vercel and GitHub are deployment targets, not connected services.
- No external API or payment integration is active.
- PWA metadata is a foundation only; offline data or push notifications are not implemented.

## Route plan

Implemented interface shells include `/`, account availability pages, player sections, and `/house/*`. Future nested game routes and API handlers should be introduced only alongside working server-validated functionality. Route presence alone does not imply an implemented feature.
