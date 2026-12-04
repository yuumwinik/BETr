# Architecture

## Current implementation

BETr is a Next.js App Router application using React Server Components by default. Shared navigation copy lives in `lib/site-routes.ts`; route components stay small and presentational. A small client boundary in `components/app/player-nav.tsx` reads the current path to highlight the active navigation item. Tailwind CSS 4 is installed for utility use, with the BETr design system implemented in `app/globals.css`.

Supabase SSR authentication supports email/password, Google OAuth, password recovery, player route protection, and optional anonymous guest sign-in. The dashboard reads the signed-in identity. The games hub includes two local browser-only practice games. Game outcomes are not server-validated or persisted, and must not be used for credits, wagers, or prizes.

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
- The Supabase URL and publishable key are configured locally in `.env.local`; Auth endpoints are reachable. The profile migration remains unapplied to the hosted project.
- GitHub is connected to the project-local repository and current work is pushed there. Vercel remains unconnected.
- No external API or payment integration is active.
- PWA metadata is a foundation only; offline data or push notifications are not implemented.

## Route plan

Implemented routes include `/`, functional account pages, the player shell, a personalized dashboard, two local practice games under `/games/[gameId]`, and placeholder player sections. `/house/*` remains a public placeholder with no staff authorization and must not hold real administrative data. Route presence alone does not imply an implemented backend feature.
