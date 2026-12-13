## ADDED Requirements

### Requirement: Input and on-device recognition

Vegi SHALL accept JPEG, PNG, HEIC, and PDF with maintainer-configurable limits initially set to 10 MB per receipt and five pages per PDF. When connected, Vegi SHALL automatically detect the printed receipt language on-device, independently of the app language. It SHALL offer scanning on any iPhone or Android phone whose runtime recognition capabilities support the receipt and input, using Apple Vision on iOS or Google ML Kit text recognition on Android.

#### Scenario: Limits and unsupported formats

- **WHEN** the shopper selects an unsupported file, an 11 MB image, or a six-page PDF under the initial limits
- **THEN** Vegi explains the relevant limitation and offers manual entry

#### Scenario: Supported capture

- **WHEN** a connected supported device receives an eligible five-page PDF within the size limit
- **THEN** recognition runs on-device and returns editable fields

#### Scenario: Receipt language differs from the interface

- **WHEN** a shopper using Vegi in English scans a Japanese receipt on a connected phone capable of reading it
- **THEN** Vegi recognizes the Japanese receipt without a language selection and presents editable fields in the English interface

#### Scenario: Unavailable recognition

- **WHEN** the device is offline, the phone or input lacks recognition support, the receipt language cannot be detected or processed, or recognition yields no usable lines
- **THEN** manual entry is available and the editable draft is preserved

### Requirement: Review and duplicate confirmation

The shopper SHALL be able to correct merchant, store when known, date, currency, final total, and line descriptions, quantities, units, prices, discounts, taxes, and paid amounts. Vegi SHALL track recognition source and available confidence, support local draft save and cancellation, and create spending only on explicit approval. Before approval it SHALL check likely duplicates within the workspace using device-local keyed fingerprints.

#### Scenario: Saved draft

- **WHEN** a shopper edits the total and saves the draft without approval
- **THEN** the fields survive reopening and spending is unchanged

#### Scenario: Receipt number match

- **WHEN** a draft matches a previous purchase by normalized merchant and receipt number
- **THEN** Vegi warns before approval and allows the shopper to confirm a genuine second purchase

#### Scenario: Amount and date match

- **WHEN** merchant and currency match and the dates differ by at most one day and totals by at most one minor currency unit
- **THEN** Vegi warns even without a receipt number, including at both boundaries

### Requirement: Private capture lifecycle

Vegi SHALL store captures in app-private storage excluded from backups. It SHALL delete images on cancellation and by default after approval. The shopper SHALL be able to explicitly retain, view, share via the device share sheet, and delete an approved image. Raw recognition text SHALL stay in memory. Sync, exports, logs, and analytics SHALL exclude images, raw text, and fingerprints.

#### Scenario: Approve with retention

- **WHEN** the shopper explicitly retains an approved image
- **THEN** it can be viewed, shared on request, or deleted locally while the structured purchase remains available

#### Scenario: Interrupted review

- **WHEN** startup finds an abandoned unapproved image older than 24 hours
- **THEN** Vegi removes the image and retains only necessary structured draft fields

#### Scenario: Missing original

- **WHEN** the shopper reopens image-based review with its unapproved source image missing
- **THEN** Vegi requires recapture for image-based review or approval and still offers manual entry
