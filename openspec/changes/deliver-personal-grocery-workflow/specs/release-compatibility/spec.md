## ADDED Requirements

### Requirement: Mobile release acceptance

The personal workflow SHALL run on iOS and Android with an iOS 18 deployment minimum. Startup SHALL restore workspace, locale, and pending sync state before revealing user records. English and each shipped locale SHALL have equivalent labels, including legible pending, conflict, and financial warnings in each supported theme.

#### Scenario: Airplane-mode release check

- **WHEN** on each platform a guest creates a plan, shops at two stores, closes with an outstanding item, restarts, and reuses the plan
- **THEN** both original checkouts and totals survive, the new checklist reflects the plan, and carry-forward is an explicit review choice

### Requirement: Compatible rollout and operations

Schema and protocol changes SHALL deploy additively before dependent clients. Once a Vegi grocery data format has shipped, Vegi SHALL support that format for one release after it is superseded and preserve identifiers, pending edits, and deletion markers across upgrades. After user data is written, repairs SHALL move forward. Operational monitoring SHALL track service failures, queue age, and report latency within privacy limits.

#### Scenario: Upgrade with pending work

- **WHEN** a previous-format client has an offline edit and deletion marker when a new release deploys
- **THEN** the previous format remains usable for the compatibility release and upgrading preserves both operations and their identities through replay
