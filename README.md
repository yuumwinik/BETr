# BETr Belize Online

BETr is a Belize-born social gaming and entertainment platform foundation. This workspace contains a responsive Next.js interface, Supabase email/password and Google authentication, guest sessions, and two local practice games. It is not a licensed or operational gaming, wagering, payment, or financial service.

## Current state

- Next.js App Router, React, strict TypeScript, Tailwind CSS 4, and ESLint.
- Premium dark-first BETr design system with a system-preference light theme.
- Public landing page, player dashboard/navigation, email sign-up/sign-in, Google OAuth, password recovery, guest sessions, protected player routes, and profile editing.
- Tic-Tac-Toe and Rock Paper Scissors are playable locally. Matchmaking, saved results, rewards, and game credits are not connected.
- Local Supabase URL and publishable key are configured in the ignored `.env.local` file. Apply the profile migration in `supabase/migrations/` before profile persistence can work.
- No deposits, real-money wagers, purchases, cash withdrawals, or redeemable rewards are enabled.
- Any future simulated credits must have no cash value, purchase path, transfer path, or redemption rights.

See [BUILD_STATUS.md](BUILD_STATUS.md) for phase status and [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md) to work locally.

## Quick start

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Run checks with `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`. The current phase has no automated unit/e2e suite; production route smoke checks were run for the initial shells.

The local Supabase variables are already in `.env.local` beside `package.json`. Do not commit this file; it is excluded by `.gitignore`. The publishable key is intended for app clients, while database access still depends on correctly configured Row Level Security.

## Project map

```text
app/                     App Router pages, route groups, global styles, and House shell
components/app/          Shared player shell and dashboard
components/games/        Game hub and local practice games
lib/site-routes.ts       Navigation and static route content
public/                  PWA manifest and BETr vector mark
docs/                    Architecture, database, security, operations, and setup notes
BUILD_STATUS.md          Phase status and known limitations
```

## Safety boundary

The House routes are visual placeholders only. No staff access control exists yet and no confidential House data is present. Before any protected data or action is added, implement server-side authorization and database Row Level Security. Read [docs/SECURITY.md](docs/SECURITY.md) and [docs/FINANCIAL_MODEL.md](docs/FINANCIAL_MODEL.md) before beginning regulated or financial work.
