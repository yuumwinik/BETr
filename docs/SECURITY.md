# Security foundation and review gates

## Current boundary

Email/password and Google Auth flows now use the Supabase SSR integration. Player routes require a valid signed-in user, and profile reads/updates are designed for per-user RLS. The first profile migration exists in `supabase/migrations/` but has not been applied to the hosted project. `/house/*` is still public placeholder UI and carries no confidential information; it does not provide access control and must not be used for real administration.

At the latest connection check, the publishable key in local `.env.local` received `401 Invalid API key` from both Supabase Auth and Data API health/table endpoints. Therefore live authentication and data connectivity are not verified. Re-copy the active publishable key from Settings → API Keys for the exact project URL and update the ignored local `.env.local`; never paste a secret/service-role key there under a `NEXT_PUBLIC_` name. Retest before inviting users.

## Required before player data

- Restore a valid project publishable key, apply the profile migration, configure redirect allowlists and SMTP, then complete real email, Google, recovery, and RLS verification.
- Validate every mutation server-side; never trust client role or ownership fields.
- Keep least-privilege PostgreSQL RLS policies and add automated isolation checks before shipping user data features.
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
