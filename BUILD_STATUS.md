# BETr build status

Updated: 2026-12-03

## Phase 1 — Workspace inspection and foundation

**Status: Auth foundation implemented locally; Supabase migration and live sign-in still require owner setup.**

Completed:

- Confirmed the requested project folder was empty; no existing app or dependencies were present.
- Installed Next.js App Router, React, TypeScript, Tailwind CSS, ESLint, Lucide, and Prettier.
- Created a responsive BETr landing page and player/House interface shells.
- Added responsive navigation, typography/color tokens, dark styling, system light-theme support, reduced-motion handling, PWA manifest, and a BETr SVG mark.
- Added architecture, security, database, financial model, integration, deployment, and development documentation.
- Added Supabase SSR/browser clients and Next.js 16 Proxy session refresh.
- Replaced placeholder account pages with email/password sign-up and sign-in, Google OAuth, password recovery, and password update flows.
- Added Supabase anonymous guest sign-in as a temporary fallback path; it requires enabling anonymous sign-ins in Supabase Auth.
- Protected player routes and added a self-service profile screen with sign-out.
- Added a first RLS-protected `profiles` migration and setup instructions. The migration has not been run against the remote project.
- Added the local `NEXT_PUBLIC_SITE_URL` setting; `.env.local` remains ignored.
- House authorization is still unavailable and is separate from player sign-in.
- Documented that real-money activity is disabled and demo credits, if added later, have no cash value.

Checks:

- `npm run typecheck`: passed after auth changes.
- `npm run lint`: passed without warnings.
- `npm run format:check`: passed.
- `npm run build`: passed with Next.js 16.5.0 after auth changes.
- Production HTTP smoke checks: passed for the landing page, player routes, account placeholders, House placeholder routes, PWA assets, redirects, and unknown-route 404 responses.
- Browser visual regression and viewport matrix: not run. No browser test suite is configured yet.

## Not implemented

- Applying the profile migration remotely, enabling and testing anonymous sign-ins, SMTP delivery verification, live Google/email sign-in acceptance, or House authorization.
- Playable games, matchmaking, AI opponents, wallet logic, or transactions.
- Sports feeds, verified Bolito results, or prediction logic.
- Any payment, withdrawal, wagering, redemption, or real-money operations.
- Automated unit, integration, or browser test suites.

## Supabase configuration

- The project URL, publishable key, and local site URL are stored in root `.env.local`, excluded from Git.
- Earlier Supabase Auth settings showed email and Google enabled, with signups allowed and email confirmation required. The latest API probe now returns `401 Invalid API key` from Auth and Data API endpoints, so the current local publishable key must be checked against the exact project before connectivity can be confirmed.
- The profile migration is local only. Apply it in Supabase before profile persistence works. Configure custom SMTP and the local/deployed redirect allowlist before accepting outside users.
- The publishable key is intended for application code and is not a substitute for RLS. The current app does not require a Supabase secret/service-role key.

## GitHub

- Created a project-local Git repository on `main` and connected `origin` to the owner's empty GitHub repository.
- Pushed the auth foundation; current latest commit is `292d9f2` (`Restrict profile updates to display name`). Local `main` matches `origin/main`.
- `.env.local` is ignored and was confirmed absent from the pushed tree.
- The parent `C:\` Git repository still exists, but all BETr commits and pushes use this project-local repository.
