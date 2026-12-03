# Development guide

## Requirements and commands

- Node.js 20.9+ and npm.
- `npm install` — install dependencies.
- `npm run dev` — run locally at `http://localhost:3000`.
- `npm run typecheck` — strict TypeScript check.
- `npm run lint` — ESLint.
- `npm run format` / `npm run format:check` — apply/check Prettier formatting.
- `npm run build` — production build.

The root `.env.local` contains the Supabase project URL, publishable key, and `NEXT_PUBLIC_SITE_URL`. It is ignored by Git. Do not add service-role or OAuth client secrets to the browser environment. Authentication uses the publishable key with Supabase SSR cookies.

## Working rules

1. Inspect the existing app and Git boundary before changes. Do not overwrite owner files or clean unrelated workspace data.
2. Build one product phase at a time and record scope, checks, gaps, and owner next steps in `BUILD_STATUS.md`.
3. Keep server-side rules out of visual components. Keep sensitive keys server-only.
4. Label unavailable feeds and future operations honestly; never invent data or confirmations.
5. Validate mobile layouts from 320px and up. Main page must not overflow horizontally; only intended carousels may scroll horizontally.
6. Respect keyboard use, visible focus, semantic markup, contrast, and reduced motion.
7. Before adding financial or regulated features, review `SECURITY.md` and `FINANCIAL_MODEL.md` and obtain the required legal/operational authorization.

## Workspace boundary

The project-local `.git` repository is connected to the BETr GitHub remote. Keep commits scoped to this repository and never stage `.env.local`.
