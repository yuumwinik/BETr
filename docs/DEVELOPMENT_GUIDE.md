# Development guide

## Requirements and commands

- Node.js 20.9+ and npm.
- `npm install` — install dependencies.
- `npm run dev` — run locally at `http://localhost:3000`.
- `npm run typecheck` — strict TypeScript check.
- `npm run lint` — ESLint.
- `npm run format` / `npm run format:check` — apply/check Prettier formatting.
- `npm run build` — production build.

The root `.env.local` contains the supplied Supabase project URL and publishable key. It is ignored by Git. No Supabase client, authentication flow, or database query uses them yet.

## Working rules

1. Inspect the existing app and Git boundary before changes. Do not overwrite owner files or clean unrelated workspace data.
2. Build one product phase at a time and record scope, checks, gaps, and owner next steps in `BUILD_STATUS.md`.
3. Keep server-side rules out of visual components. Keep sensitive keys server-only.
4. Label unavailable feeds and future operations honestly; never invent data or confirmations.
5. Validate mobile layouts from 320px and up. Main page must not overflow horizontally; only intended carousels may scroll horizontally.
6. Respect keyboard use, visible focus, semantic markup, contrast, and reduced motion.
7. Before adding financial or regulated features, review `SECURITY.md` and `FINANCIAL_MODEL.md` and obtain the required legal/operational authorization.

## Workspace boundary

At initial inspection, this directory was empty and Git resolved upward to `C:\`, showing unrelated owner files as untracked. No Git repository was created here. Verify or establish the intended repository boundary before staging or committing.
