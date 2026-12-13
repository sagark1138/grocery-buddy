## ADDED Requirements

### Requirement: Workspace selection and copies

A shopper SHALL see personal and joined household workspaces. Selection SHALL scope all visible records and new writes. If access is lost Vegi SHALL explain why and prompt for another selection. Copying a personal product to a household SHALL create an independent product.

#### Scenario: Change workspace

- **WHEN** a member copies personal milk into a household and renames it there
- **THEN** the household copy shows the new name and the personal workspace still shows milk

### Requirement: Membership and invitations

Creation and joining SHALL require sign-in and connectivity. Each household SHALL have one owner who sets capacity from one to six people including the owner. Invitations SHALL be household-scoped, revocable, single-use, and expire after seven days. Acceptance SHALL recheck capacity.

#### Scenario: Last place

- **WHEN** two recipients try to accept invitations for one remaining place
- **THEN** only one joins and the other receives the capacity result

#### Scenario: Invalid invitation

- **WHEN** a recipient presents an expired, revoked, previously accepted, or wrong-household invitation
- **THEN** membership is unchanged

### Requirement: Server-enforced grants

Members SHALL by default be able to edit catalog and plans, shop, and view reports. Capture, correction, review, and approval of receipts SHALL require a separate receipt grant. The owner SHALL be able to change each permission at invitation or later. The server SHALL enforce current grants on writes and limit reads to data needed for enabled actions.

#### Scenario: Grant revoked mid-session

- **WHEN** the owner removes receipt permission while a member is reviewing a receipt
- **THEN** the server rejects approval and restricts further receipt access to what the member’s remaining grants require

### Requirement: Parallel shopping

Members SHALL be able to shop at different stores in one active trip. Claims SHALL be visible, splittable up to outstanding quantity, and visibly overridable. Synced purchases SHALL refresh remaining quantities, warn when demand is covered, and preserve and flag over-purchases.

#### Scenario: Split claim and late checkout

- **WHEN** two members split three units into claims of one and two but ultimately buy four
- **THEN** both checkouts remain visible, remaining is zero, and the trip flags one excess unit

### Requirement: Offline authorization and conflict review

Household records SHALL sync directly to authorized members in bounded batches with membership and permissions rechecked on reconnect. Independent edits SHALL apply immediately. Competing field values SHALL await owner review with base, current, and submitted values. Each decision SHALL record submitter, approver, decision, and time and show the outcome to members.

#### Scenario: Permission lost offline

- **WHEN** a member reconnects with a newly disallowed edit
- **THEN** the edit survives as a local draft that a current member can submit for owner review, while a removed member can copy or export their own draft and cannot submit it

#### Scenario: Stale review

- **WHEN** a field changes again before the owner accepts or rejects a contested value
- **THEN** review reopens with the latest current value and the stale decision cannot overwrite it

### Requirement: Household spending and data control

The owner SHALL control display units and report currency. Members SHALL be able to view these settings and request personal-currency estimates using current or manual rates. Reports SHALL show household spending without requiring payer attribution. Only the owner SHALL be able to export household records or delete shared spending history. Personal and household exports SHALL be separate. Shared history SHALL have no fixed cap. Operations SHALL measure storage, batch size, sync latency, conflict age and outcomes without grocery details.

#### Scenario: Member views an estimate

- **WHEN** a member requests a manual-rate estimate in their own currency
- **THEN** Vegi shows the estimate while preserving the owner’s reporting currency and source amounts

#### Scenario: Member attempts household export

- **WHEN** a member can view reports but requests an export of household records
- **THEN** the server denies the export and personal export excludes shared records

### Requirement: Departure and ownership handoff

Leave, removal, and personal account deletion SHALL preserve contributor names on past records and audit events. Before owner departure or account deletion, ownership and pending reviews SHALL transfer to a current member and remaining members SHALL be notified. If nobody else remains Vegi SHALL remove the household. Owner account deletion SHALL offer personal export without requiring a household export prompt.

#### Scenario: Owner leaves with pending reviews

- **WHEN** the owner selects a current successor before deleting their account
- **THEN** the successor receives ownership and pending reviews, remaining members are notified, and prior contributions retain the former owner’s name

#### Scenario: Last member leaves

- **WHEN** the sole owner confirms departure
- **THEN** the household is removed
