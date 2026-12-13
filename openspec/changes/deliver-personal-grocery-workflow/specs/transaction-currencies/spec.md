## ADDED Requirements

### Requirement: Original currency and rate selection

Purchases and refunds SHALL retain valid ISO 4217 currencies and integer minor-unit amounts. When online, Vegi SHALL use the latest available ECB reference rate via Frankfurter on or before the transaction’s local date where covered. A refund SHALL use its own date. The shopper SHALL be able to enter a manual rate offline or for missing coverage.

#### Scenario: Weekend refund

- **WHEN** a refund is recorded on a date with no new publication
- **THEN** the latest covered rate on or before the refund date applies independently of the purchase rate

#### Scenario: No available rate

- **WHEN** a shopper records an offline foreign-currency purchase without a manual rate
- **THEN** checkout completes with the original amount and currency and the preferred-currency total is marked pending

### Requirement: Historical conversions

Vegi SHALL snapshot each conversion’s target currency, rate expressed as target per unit of original currency, source, and rate date. Conversion SHALL use decimals and round half-up to the target minor unit.

#### Scenario: Half-minor-unit boundary

- **WHEN** a conversion yields 10.125 in a target currency with two minor-unit digits
- **THEN** Vegi displays 10.13 and a later provider update preserves the recorded conversion
