## ADDED Requirements

### Requirement: Workspace catalog and master list

A shopper SHALL be able to search, add, and edit products with a name, positive default quantity, and unit, plus optional category, aisle, brand, and notes. Shoppers SHALL be able to manage categories, aisles, and stores including store location and notes.

#### Scenario: Incomplete product

- **WHEN** a shopper saves a product with a zero default quantity or missing unit
- **THEN** Vegi identifies the invalid field and keeps the entry editable

### Requirement: Promotion and historical references

Products created from plans, trips, or approved receipts SHALL belong to the workspace. Master listing SHALL require shopper approval. Catalog renames, archives, and removals SHALL preserve purchase-time names and protect referenced products and units.

#### Scenario: Unplanned purchase

- **WHEN** a shopper buys an unlisted product on a trip and declines master listing
- **THEN** the product is recorded in that workspace and trip while the reusable plan and master list retain their prior contents

#### Scenario: Rename and remove

- **WHEN** a shopper renames a purchased product and attempts removal
- **THEN** purchase history still displays its recorded name and all required product and unit references remain valid
