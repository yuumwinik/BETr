# Database plan

There is no database connection or migration in Phase 1. Do not create production tables until each feature's ownership, data lifecycle, and access policy are reviewed.

## First Supabase phase

When implementing the first database migration, start with only:

1. `profiles` keyed to `auth.users.id`, with minimal public profile fields and account status.
2. `player_settings` owned by the same authenticated user.
3. House staff identity and role assignment in a separate private model, reviewed with server-side authorization.

Add RLS before exposing any table to browser clients. Default to deny. Never let a player update roles, account status, wallet balances, or House records. Keep service-role access server-only.

## Later domain schemas

Games/social, demonstration wallets, finance, sports, and Bolito each require a separate migration review. Financial records should use integer minor units, immutable journals, idempotency constraints, and atomic database functions. Demo credits must be stored and labelled distinctly from money-like balances.

## Documentation deliverables before migrations

For every table, document data owner, allowed operations, retention, indexes, foreign keys, constraints, RLS policies, service-role use, and test cases. Include an ER diagram after the first schema is actually implemented. Do not present this proposed model as a deployed database.
