## ADDED Requirements

### Requirement: Canonical quantities and unit ownership

Vegi SHALL provide read-only, locale-aware built-in mass, volume, and count units including a dozen as 12 items. It SHALL store canonical quantities using decimal arithmetic with up to three fractional places. Entry, import, and server sync SHALL enforce compatible dimensions, workspace ownership of custom units, and positive product-specific conversion factors.

#### Scenario: Display conversion

- **WHEN** a shopper switches the display for one dozen items to individual items
- **THEN** the display shows 12 and the stored canonical quantity is unchanged

#### Scenario: Invalid conversion

- **WHEN** an import or synced write references another workspace’s custom unit, another product’s factor, an incompatible dimension, or a nonpositive factor
- **THEN** the invalid conversion is rejected before the record is committed

### Requirement: Packaging and measured weight

Vegi SHALL preserve package counts, contents per package, and the resulting canonical quantity. It SHALL record actual vegetable weight in grams and distinguish measured weight from an optional product-specific estimate for a named quantity.

#### Scenario: Multipack

- **WHEN** the shopper records two packs of six 330 mL cans
- **THEN** the record retains both pack counts and can size and yields 3,960 mL

#### Scenario: Estimated bunch

- **WHEN** a bunch estimated at 250 g weighs 280 g at checkout
- **THEN** the record shows 280 g measured and labels the separate 250 g estimate as approximate
