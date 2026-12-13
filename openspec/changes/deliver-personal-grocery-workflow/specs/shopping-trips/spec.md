## ADDED Requirements

### Requirement: Atomic trip start and resume

Vegi SHALL support a personal shopper recording a trip on one phone. A workspace SHALL have at most one active trip. Creating a trip and its checklist SHALL commit together. Shoppers SHALL be able to resume it across restarts and check out at multiple stores.

#### Scenario: Concurrent starts

- **WHEN** concurrent start requests reach the server for the same personal workspace
- **THEN** at most one active trip and one complete checklist are committed and the shopper can resume that trip

#### Scenario: Interrupted start

- **WHEN** a failure interrupts checklist creation
- **THEN** reopening the workspace shows either the complete trip or no new trip

### Requirement: Fulfillment and carry-forward

For each requested product Vegi SHALL track target and purchased quantity, show remaining as max(0, target − purchased), and flag excess. Closure SHALL support purchased, unavailable, skipped, and carried-forward outcomes. Before the next trip shoppers SHALL be able to review and edit unfinished and partial quantities.

#### Scenario: Late offline purchase

- **WHEN** a purchase syncs after the requested quantity was reduced
- **THEN** the purchase is retained, the remaining quantity is recalculated, and any excess is visible

#### Scenario: Partial trip closure

- **WHEN** a shopper buys two of three cartons, closes the trip, restarts and reuses the plan
- **THEN** one outstanding carton is available for carry-forward review and the shopper can edit the choice while fully purchased products remain in the plan
