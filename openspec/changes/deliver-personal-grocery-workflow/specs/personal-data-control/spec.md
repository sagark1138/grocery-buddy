## ADDED Requirements

### Requirement: Encrypted transfer and preview

Personal export and import SHALL require biometric authentication and use an encrypted, versioned format scoped to the shopper’s personal records. Transfers SHALL exclude receipt images, raw recognized text, and device matching fingerprints. Vegi SHALL validate the whole import including ownership, units, currencies, and relationships before writing.

#### Scenario: Preview mixed records

- **WHEN** a valid file has a new record, an identical record, and two differing records with existing IDs
- **THEN** the preview distinguishes all three groups, imports the new record, skips the identical one, and allows independent skip or replace choices for each conflict before applying

#### Scenario: Invalid file or denied authentication

- **WHEN** the final record has an invalid reference, the format version is unsupported, or biometric authentication fails
- **THEN** no records are written and Vegi identifies the reason

### Requirement: Confirmed deletion

Vegi SHALL explain deletion scope before confirmation. Clearing personal data SHALL remove local and synced personal records and require online confirmation for destructive synced operations. Before account deletion Vegi SHALL offer encrypted personal export and remove the confirmed synced records and associated analytics events.

#### Scenario: Offline account deletion

- **WHEN** the shopper attempts a destructive synced deletion offline
- **THEN** Vegi explains that online confirmation is required and retains the data

#### Scenario: Account deletion confirmed

- **WHEN** the shopper accepts or declines the export offer and confirms deletion online
- **THEN** the account’s confirmed personal data and associated measurement events are removed

#### Scenario: Catalog cleanup

- **WHEN** the shopper removes a product referenced by an approved checkout
- **THEN** the purchase and its historical product information remain accessible
