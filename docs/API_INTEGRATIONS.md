# API integrations

No live provider is connected. Sports events, scores, Bolito results, payment confirmations, and account operations are not fabricated by this application.

## Planned adapter contracts

- Sports data adapter: source/provider ID, event/competition identifiers, participant data, timezone-aware start, event status, score/result, fetched-at time, source URL, and freshness state.
- Bolito source adapter: authorized source URL, retrieval/publication timestamps, draw identifier/date, result numbers, verification status, and import log. Never overwrite verified results silently.
- Payment provider: disabled until licensing, legal review, bank/provider approval, and a concrete authorized provider contract exist.

Use documented APIs or explicitly authorized public sources. Do not scrape around terms or access controls. If a provider is unavailable, show an unavailable state instead of sample live data. Keep credentials in environment variables, never source code.

## Environment

The root `.env.local` currently contains the supplied Supabase URL and publishable key. Other external integrations are not configured. Add variables only when implemented code reads them. Server secrets must not use a `NEXT_PUBLIC_` prefix.
