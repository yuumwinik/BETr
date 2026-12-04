# Database plan

The app now has a first versioned migration at `supabase/migrations/20261203010000_profiles.sql`. It creates only player profiles, applies row-level security, and creates the profile when an Auth user is created. Review and apply this migration in Supabase before expecting profile reads or writes to work. No other domain tables are deployed by this repository yet.

## First Supabase phase

### Authentication setup

- In Supabase Auth URL configuration, set the local Site URL to `http://localhost:3000` and allow `http://localhost:3000/auth/callback`. Add the deployed origin and callback path when hosting is chosen.
- In the Google provider settings, use the Web OAuth client ID and secret. Google's authorized redirect URI must exactly match the callback URI displayed by Supabase (on the Supabase project host).
- To enable **Continue as guest**, turn on **Allow anonymous sign-ins** in Supabase Auth settings. Guest accounts are temporary Auth users and cannot be recovered after sign-out or clearing browser data. Add CAPTCHA/rate-limit protections before public launch.
- Email confirmation is enabled. Configure and verify custom SMTP before inviting outside users; the default mail service can have restricted delivery and low limits.
- Apply `supabase/migrations/20261203010000_profiles.sql` through the Supabase SQL Editor after reviewing it, or install/link the Supabase CLI and run migrations from the repository. Never put a service-role key in browser code or commit it.
- Auth users created before the migration are not backfilled by the trigger. Insert a profile for any existing user using their Auth UUID and a display name.

The next database migrations should add only after review:

1. `profiles` keyed to `auth.users.id`, with minimal public profile fields and account status.
2. `player_settings` owned by the same authenticated user.
3. House staff identity and role assignment in a separate private model, reviewed with server-side authorization.

Every table needs RLS before exposure. Default to deny. Never let a player update roles, account status, wallet balances, or House records. Keep service-role access server-only. The current profile policy allows an authenticated player to read and update only their own profile; profile creation is handled by a database trigger.

## Later domain schemas

Games/social, demonstration wallets, finance, sports, and Bolito each require a separate migration review. Financial records should use integer minor units, immutable journals, idempotency constraints, and atomic database functions. Demo credits must be stored and labelled distinctly from money-like balances.

## Documentation deliverables before migrations

For every table, document data owner, allowed operations, retention, indexes, foreign keys, constraints, RLS policies, service-role use, and test cases. Include an ER diagram after the first schema is actually implemented. Do not present this proposed model as a deployed database.
