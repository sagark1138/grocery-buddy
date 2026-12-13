## Why

Vegi’s first release lets a shopper take a reusable plan through multiple checkouts and reconcile the trip offline. Each new shopper starts with an empty grocery catalog in their personal workspace.

## What Changes

- Add a guest grocery workspace with reusable plans, store visits, checkout, receipt review, and spending reports on iOS and Android.
- Extend account sync and encrypted transfers to preserve relationships, approval history, and offline edits. Make measurement opt-in.
- Use the personal release acceptance criteria in `docs/requirements.md` §§1–13 and Release acceptance. Online price lookup, ordering, payments, subscriptions, and paywalls are outside this release.

## Capabilities

### New Capabilities

- `personal-workspace` — Offline welcome, language selection, and workspace preferences.
- `product-catalog` — Workspace products, master-list approval, and historical names.
- `grocery-quantities` — Units, packages, conversions, and measured weights.
- `reusable-plans` — Plan reuse and propagation of edits to an active checklist.
- `shopping-trips` — Atomic trip start, fulfillment, and carry-forward.
- `manual-checkout` — Offline purchases, substitutes, and reconciliation.
- `receipt-review` — Capture, recognition, approval, and local image lifetime.
- `purchase-history` — Audited corrections and dated refunds.
- `transaction-currencies` — Original money and dated exchange rates.
- `spending-reports` — Reproducible totals, breakdowns, and paged history.
- `personal-sync` — Migration, ordered replay, and conflict resolution.
- `personal-data-control` — Encrypted transfer, preview, and confirmed deletion.
- `usage-measurement` — Consent, limited event collection, expiry, and success measures.
- `release-compatibility` — Mobile acceptance, upgrade compatibility, and operational checks.

### Modified Capabilities

## Impact

Affects Expo Router startup and tabs, feature stores, sync and transfer services, local receipt storage, and Supabase policies and transactions. The later household and AI proposals can be reviewed independently.
