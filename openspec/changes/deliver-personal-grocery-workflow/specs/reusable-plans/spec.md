## ADDED Requirements

### Requirement: Plan editing and reuse

Shoppers SHALL be able to create, name, duplicate, reorder lines in, edit, and reuse a plan. Each line SHALL have a product, positive quantity, and unit. An optional expected price SHALL retain both amount and currency for budgeting.

#### Scenario: Duplicate for a different shop

- **WHEN** the shopper duplicates a plan with reordered lines and expected prices
- **THEN** the copy preserves the order, quantities, units and prices and can be edited independently

### Requirement: Scope of checklist changes

Starting a trip SHALL copy plan lines. Trip-only edits SHALL affect only that checklist. Underlying plan edits SHALL update its active checklist immediately while preserving closed trips and purchases.

#### Scenario: Reduction below quantity bought

- **WHEN** the shopper lowers a plan target from three cartons to one after buying two
- **THEN** the active checklist shows zero outstanding and one excess, and purchase history still accounts for both cartons

#### Scenario: Removal after partial purchase

- **WHEN** a shopper removes a partially purchased plan line
- **THEN** the active checklist clears the outstanding target and retains the purchased quantity

#### Scenario: One-trip change

- **WHEN** a shopper adds a trip-only line and later reuses the plan
- **THEN** the fresh checklist contains only the saved plan lines plus any carry-forward the shopper accepts
