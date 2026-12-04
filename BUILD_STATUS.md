# BETr build status

Updated: 2026-12-03

## Current milestone — Player interface and local games

**Status: Interactive dashboard and two local practice games implemented. Server-backed features and hosted Supabase schema still need work.**

Completed:

- Confirmed the requested project folder was empty; no existing app or dependencies were present.
- Installed Next.js App Router, React, TypeScript, Tailwind CSS, ESLint, Lucide, and Prettier.
- Created a responsive BETr landing page and player/House interface shells.
- Added responsive navigation, typography/color tokens, dark styling, system light-theme support, reduced-motion handling, PWA manifest, and a BETr SVG mark.
- Added architecture, security, database, financial model, integration, deployment, and development documentation.
- Added Supabase SSR/browser clients and Next.js 16 Proxy session refresh.
- Replaced placeholder account pages with email/password sign-up and sign-in, Google OAuth, password recovery, and password update flows.
- Added Supabase anonymous guest sign-in as a temporary fallback path; it requires enabling anonymous sign-ins in Supabase Auth.
- Replaced the dashboard placeholder with personalized navigation, game shortcuts, empty states, and visible demo boundaries.
- Added a games hub and browser-only Tic-Tac-Toe and Rock Paper Scissors practice rounds. They do not create saved matches or credit changes.
- Protected player routes and added a self-service profile screen with sign-out.
- Added a first RLS-protected `profiles` migration and setup instructions. The migration has not been run against the remote project.
- Added the local `NEXT_PUBLIC_SITE_URL` setting; `.env.local` remains ignored.
- House authorization is still unavailable and is separate from player sign-in.
- Documented that real-money activity is disabled and demo credits, if added later, have no cash value.

Checks:

- `npm run typecheck`: run for this milestone; see latest result below.
- `npm run typecheck`: passed.
- `npm run lint`: passed.
- `npm run format:check`: passed.
- `npm run build`: passed with Next.js 16.5.0; `/games/[gameId]` is present in the production route manifest.
- Production HTTP smoke checks: passed for the landing page, player routes, account placeholders, House placeholder routes, PWA assets, redirects, and unknown-route 404 responses.
- Browser visual regression and viewport matrix: not run. No browser test suite is configured yet.

## Not implemented

- Applying the profile migration remotely, enabling and testing anonymous sign-ins, SMTP delivery verification, live Google/email sign-in acceptance, or House authorization.
- Server-validated games, matchmaking, persistent match history, friend features, wallet logic, or transactions. Current practice games are local only.
- Sports feeds, verified Bolito results, or prediction logic.
- Any payment, withdrawal, wagering, redemption, or real-money operations.
- Automated unit, integration, or browser test suites.

## Supabase configuration

- The project URL, publishable key, and local site URL are stored in root `.env.local`, excluded from Git.
- The latest Supabase probes confirm the publishable key reaches Auth and the email/Google providers are enabled, signups are allowed, and email confirmation is required. The profile table is still absent from the live Data API. Anonymous sign-in enablement is not exposed in the public settings response, so it must be enabled and tested in the dashboard.
- The profile migration is local only. Apply it in Supabase before profile persistence works. Configure custom SMTP and the local/deployed redirect allowlist before accepting outside users.
- The publishable key is intended for application code and is not a substitute for RLS. The current app does not require a Supabase secret/service-role key.

## GitHub

- Project-local Git repository on `main` is connected to the BETr GitHub repository. Interface changes are pushed in commit `4c7d93e` (`Build interactive player dashboard and games`), and local `main` matches `origin/main`.
- `.env.local` is ignored and absent from the repository.
- The parent `C:\` Git repository still exists, but all BETr commits and pushes use this project-local repository.
