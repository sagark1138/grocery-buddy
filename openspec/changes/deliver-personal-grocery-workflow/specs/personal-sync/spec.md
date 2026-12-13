## ADDED Requirements

### Requirement: Personal scope and guest migration

Sign-in SHALL be optional. The server SHALL authenticate and enforce workspace ownership on all personal reads and writes, including related products, stores, and custom units. Guest migration SHALL use stable identifiers, durable account-bound checkpoints, verified acknowledgements, identical-record skips, and explicit resolution of differing records.

#### Scenario: Interrupted sign-in

- **WHEN** migration stops after the server commits a record but before the device receives acknowledgement
- **THEN** the guest copy survives, the same account can resume without duplication, and a different account cannot acquire the pending data

#### Scenario: Conflicting guest and server versions

- **WHEN** two differing versions share an identifier
- **THEN** both values survive for resolution and the guest copy is removed only after acknowledged resolution

#### Scenario: Foreign relationship

- **WHEN** an otherwise owned purchase refers to another workspace’s store
- **THEN** the server rejects the write and disallows reads of the other workspace’s personal records

### Requirement: Ordered replay and recovery

Vegi SHALL persist offline operations with unique IDs, replay in order in batches of at most 100, and expose pending count, last successful sync, failures, and retry or recovery actions. Purchase, correction, and refund replay SHALL be idempotent.

#### Scenario: Backlog and lost acknowledgement

- **WHEN** 101 pending operations include a refund whose acknowledgement is lost
- **THEN** no batch exceeds 100, ordering is preserved, and replay records the refund only once

#### Scenario: Transient failure

- **WHEN** a transient failure persists
- **THEN** retries occur after 1, 2, 4, 8, and 16 seconds, then pending work survives for manual retry

#### Scenario: Permanent failure

- **WHEN** authentication, permission, or validation fails
- **THEN** the shopper sees the failure and the action needed to recover

### Requirement: Version conflicts and deletion markers

The server SHALL check base versions on edits and deletions. A conflict SHALL preserve both values, pause that record, and allow unrelated work to proceed. The shopper SHALL be able to keep current, apply submitted, or merge. Deletion markers SHALL survive until outstanding edits and conflicts are resolved.

#### Scenario: Edit races with deletion

- **WHEN** a queued offline edit reaches the server after a newer deletion of the same record
- **THEN** both the deletion and edit are visible for resolution, unrelated writes continue, and replay cannot silently resurrect the row
