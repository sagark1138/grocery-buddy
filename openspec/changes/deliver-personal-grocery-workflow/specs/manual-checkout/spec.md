## ADDED Requirements

### Requirement: Offline checkout contents

Vegi SHALL record each checkout against its trip, offline, with optional store, date, currency, products, measured quantities and units, unit prices, item taxes or discounts, final line amounts, receipt-level adjustments, and final amount paid.

#### Scenario: Partial purchase

- **WHEN** one of two requested items is purchased
- **THEN** one remains outstanding after checkout

#### Scenario: Substitute at another price

- **WHEN** the shopper buys a different product in place of an unavailable requested item
- **THEN** the purchase stores the substitute’s identity, quantity and price, links the request, and leaves the unavailable requested quantity for carry-forward review

### Requirement: Atomic approval and reconciliation

Approval SHALL save the purchase, lines, receipt-level adjustments, and audit entry once as one operation. Vegi SHALL compare final line amounts plus receipt adjustments with the final amount paid and require correction or explicit confirmation of any difference.

#### Scenario: Mismatch at checkout

- **WHEN** lines plus adjustments sum to ₹198 and the entered paid amount is ₹200
- **THEN** approval waits for correction or explicit confirmation of the ₹2 difference and, if confirmed, spending is ₹200

#### Scenario: Failure and replay

- **WHEN** a save fails midway or a successful save is retried after a lost acknowledgement
- **THEN** a failed operation leaves no partial bill and a successful operation yields exactly one complete purchase and audit entry
