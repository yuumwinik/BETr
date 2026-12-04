# Deployment preparation

Nothing has been deployed. The owner retains control of the GitHub repository, Vercel account, and any future Supabase project.

## Local verification

Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build` before a deployment candidate. Review Git status and confirm the repository root is the BETr project folder before staging files. The current environment resolves Git to `C:\`, which must be corrected or intentionally configured before GitHub work.

## Vercel and Supabase

The local `.env.local` has the Supabase URL and publishable key, and the app uses Supabase Auth. The profile migration is not yet applied to the hosted project. GitHub is connected; Vercel has not been configured. Add the needed public variables to Vercel preview and production when those deployments are created. Never expose a Supabase secret key to client code.

## Before a regulated launch

Obtain legal/regulatory review, bank and payment-provider authorization, security review, tested access controls, operational runbooks, database backups and recovery drills, and owner approval. Real-money functionality remains disabled until those gates are met.
