## ADDED Requirements

### Requirement: Immutable corrections

Vegi SHALL preserve original approved purchases and append immutable, duplicate-safe correction events with prior and new values, actor identity and display name, and time. Purchase views and reports SHALL use the latest approved values.

#### Scenario: Repeated correction

- **WHEN** a shopper corrects ₹240 to ₹204 and retries after losing acknowledgement
- **THEN** history contains the original and one attributed correction, and both the purchase view and report show ₹204

### Requirement: Dated refunds

Full or partial refunds SHALL be separate negative adjustments with date, currency, amount, and affected quantity when known. Vegi SHALL link identifiable purchases and accept unlinked refunds.

#### Scenario: Refund next month

- **WHEN** a ₹200 purchase is partly refunded ₹30 the next month
- **THEN** the receipt remains ₹200 and next month’s net spending falls by ₹30 with both events visible

#### Scenario: Unlinked refund

- **WHEN** the shopper records a refund with no identifiable purchase
- **THEN** it reduces net spending without changing individual product prices
