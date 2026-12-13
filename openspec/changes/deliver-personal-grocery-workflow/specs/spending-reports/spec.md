## ADDED Requirements

### Requirement: Totals and attribution

Vegi SHALL show trip and monthly totals, store and category breakdowns, item price history, and separately labeled expected and actual totals. Actuals SHALL reflect approved paid amounts, corrections, and adjustments. Purchases SHALL group by local date in the workspace time zone saved at trip start and refunds by their own effective local date.

#### Scenario: Item and receipt adjustments

- **WHEN** bananas cost ₹140 and milk ₹64 after item taxes or discounts, with a ₹4 receipt discount
- **THEN** the trip total is ₹200 and details expose ₹140, ₹64, and −₹4 separately, preserving paid item prices and category amounts

#### Scenario: Trip crosses month end

- **WHEN** a purchase falls on the last local day of the month in the trip’s saved time zone and workspace settings later change
- **THEN** it stays in that month’s actuals and can be reconciled separately from the plan budget

### Requirement: History and query limits

Vegi SHALL retain history until explicit deletion with no fixed cap. History SHALL use cursor pagination, initially 50 records per page and at most 200. A report SHALL load only the selected trip or period.

#### Scenario: Page boundary

- **WHEN** a shopper requests a second default history page with more than 100 records available
- **THEN** the cursor advances past the first 50 and the next 50 records can be loaded without duplicates

#### Scenario: Sustained monthly latency

- **WHEN** monthly report latency at the 95th percentile exceeds two seconds for seven consecutive production days
- **THEN** maintainers profile report queries and indexes before introducing stored summaries
