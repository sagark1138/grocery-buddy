## ADDED Requirements

### Requirement: Qualification before enablement

Each model-assisted capability SHALL define device and language support, consent, privacy, failure behavior, and measurable quality criteria before enablement. The feature SHALL enforce its support and consent conditions at use time.

#### Scenario: Unqualified language or device

- **WHEN** a shopper uses a capability outside its qualified device or language coverage
- **THEN** Vegi offers the established manual path and supported platform text recognition remains available for receipts

### Requirement: Model-assisted receipt review

Compatible on-device models SHALL be able to populate an editable receipt draft. The shopper SHALL retain the final approval decision and all receipt privacy and duplicate-review rules SHALL apply.

#### Scenario: Incorrect extracted amount

- **WHEN** the shopper corrects a model suggestion and leaves the draft unapproved
- **THEN** the edit is retained in the draft and spending changes only after explicit approval

#### Scenario: Extraction failure

- **WHEN** the selected model fails to produce usable lines
- **THEN** the shopper can continue manually or use supported platform recognition

### Requirement: Proposed lists and classifications

Vegi SHALL be able to propose master-list entries from notes, messages, and handwritten lists and suggest categories and aisles. The shopper SHALL be able to review, edit, accept, or dismiss suggestions before catalog changes are committed.

#### Scenario: Handwritten list with a wrong suggestion

- **WHEN** the shopper accepts milk, corrects its aisle, and dismisses an unwanted item
- **THEN** only milk and the reviewed aisle are applied to the workspace catalog
