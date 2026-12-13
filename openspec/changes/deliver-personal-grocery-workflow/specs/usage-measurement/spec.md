## ADDED Requirements

### Requirement: Consent and event lifecycle

Usage measurement SHALL default off. After explicit opt-in only trip completion status, new or reused plan preparation time, purchase approval, and trip or monthly report views SHALL be queued or sent, with a random pseudonymous installation ID, event time, and consent-policy version. Settings SHALL show consent and policy version. Payloads SHALL exclude free text, grocery names and identifiers, prices, images, receipt text, and technical diagnostics.

#### Scenario: No consent

- **WHEN** a new installation completes a trip
- **THEN** no usage event is queued or transmitted

#### Scenario: Withdrawal with queued events

- **WHEN** the shopper withdraws consent with local and previously uploaded events
- **THEN** collection stops, queued events are cleared, and that installation’s stored events are deleted, completing the remote deletion on reconnection if necessary

#### Scenario: Retention

- **WHEN** the daily cleanup runs
- **THEN** events whose 90-day retention has elapsed are purged

### Requirement: Success measures

Vegi SHALL derive the share of trips with every planned item purchased or deliberately marked unavailable, skipped, or carried forward, median preparation time separately for new and reused plans, the share of shoppers reusing a plan on a later trip, and the share of completed trips with both an approved purchase and a viewed report.

For opted-in shoppers, preparation time SHALL start when the shopper creates or opens a plan to prepare it, pause when they leave the plan or the app becomes inactive, resume when they return to prepare it, and stop when the trip starts. Vegi SHALL report medians separately for new and reused plans.

The reuse percentage SHALL divide the number of distinct opted-in shoppers who used the same plan on a later trip by the number who took at least two trips in the measured cohort. Each eligible shopper SHALL count once, regardless of how often they reused a plan. If there are no eligible shoppers, the result SHALL be unavailable.

#### Scenario: Preparation interrupted

- **WHEN** a shopper prepares a plan for two minutes, leaves for an hour, returns for one minute, and starts the trip
- **THEN** the preparation time recorded for that plan is three minutes

#### Scenario: Repeat use among eligible shoppers

- **WHEN** ten shoppers opt in, six take at least two trips, and three of those six reuse a plan
- **THEN** the reuse percentage is 50%, including when one of those three shoppers reuses the plan several times

#### Scenario: Early-user baseline

- **WHEN** consented shoppers complete trips with different outcomes
- **THEN** the four measures can be calculated from permitted signals, and numeric targets are set only after baseline data is available
