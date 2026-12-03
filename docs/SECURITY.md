# Security foundation and review gates

## Current boundary

No authentication, database, server actions, API routes, user data, payment credentials, or external data integrations exist in this phase. The Supabase URL and publishable key are present only in local `.env.local`; no Supabase client uses them yet. `/house/*` is public placeholder UI and carries no confidential information. It does not provide access control and must not be used for real administration.

## Required before player data

- Configure Supabase Auth and secure cookie/session handling with the supported Next.js integration.
- Validate every mutation server-side; never trust client role or ownership fields.
- Add least-privilege PostgreSQL RLS policies and automated isolation checks before browser access.
- Keep the Supabase service-role key on the server only.
- Validate inputs and return generic client errors; log sensitive detail only in protected server logs.
- Add rate limiting and account/session revocation for sensitive actions.

## Required before House data or actions

- Authenticate staff independently from player UI concerns.
- Enforce staff role/permission checks in server code and RLS, not by hiding links.
- Record privileged changes in append-only audit events.
- Revoke staff access promptly and test direct-route/API access.
- Require independent approval for high-risk workflows as defined by the owner.

## Financial activity gate

Real-money deposits, wagers, purchases, withdrawals, and redeemable prizes remain disabled. Do not connect a payment provider or introduce a workaround before written legal, licensing, bank, and provider authorization. Review [FINANCIAL_MODEL.md](FINANCIAL_MODEL.md) before any related implementation.

## Secrets

Use local ignored environment files and deployment secret settings. Never commit `.env.local`, secret keys, banking credentials, OTPs, or private user data.
