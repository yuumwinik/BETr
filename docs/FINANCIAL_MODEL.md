# Financial model and operating boundary

BETr is not currently authorized or configured for financial operations. The application contains no wallet data, payment processing, cash wager, purchase, withdrawal, or ledger workflow.

## Demonstration credits

If implemented later, initial credits must be simulated only, have no cash value or redemption rights, and cannot be purchased, transferred for value, or exchanged for prizes. Clearly label them in every player-facing context. Do not treat them as BZD.

## Future authorized accounting

Before any live monetary operation, obtain Belize-specific legal and regulatory advice, written authorization from the relevant authorities, and approval from banks and payment providers. Have a qualified accountant define accounting classifications. Then design a double-entry ledger using integer minor units, immutable journal records, atomic balance operations, unique idempotency keys, explicit reversals, reconciliation, and independent approvals. Never silently edit or delete posted financial records.

The owner's brief requires two-person approval for future withdrawals. Any implementation must prevent the same employee from preparing and approving the same request and must not let a player mark a transfer as settled.

## Reporting

Daily reports, if built later, use the `America/Belize` business day and authoritative settled records. Simulated data must be visibly separated from actual financial records. This phase produces no financial report.
