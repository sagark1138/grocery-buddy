# Vegi product requirements

Vegi helps a shopper plan groceries, record what they bought, and see how much they spent. A **plan** is a reusable list of intended purchases. A **trip** is one use of that plan and can span several stores. A **purchase** records what the shopper actually paid at one checkout.

The proposed first release covers the full personal workflow on iOS and Android, from a first offline trip through optional account sync and data export. Household collaboration and AI assistance are planned for later releases. Automatic online price lookup, ordering, payments, subscriptions, and paywalls are outside the first release.

## Personal release

### 1. Onboarding and workspace settings

#### Welcome page

**Can a first-time shopper see how Vegi works and choose their language before getting started?**

- Show the welcome page on first launch, including offline. Use one illustrated grocery trip to introduce the core features. For example, a milk item on a reusable list becomes a checked-off purchase, then a reviewed receipt contributes its amount to the trip total.
- Animate the illustration and use the device gyroscope to shift its layers gently as the shopper tilts the phone. Keep captions and controls stationary. With reduced motion enabled or the sensor unavailable, show the same sequence as a still illustration with a screen-reader description.
- Keep **Language** and **Get started** available immediately. **Get started** opens the personal workspace, and subsequent launches resume the shopper’s work. A visit to device settings alone does not complete onboarding.

#### App language

**Can a shopper change Vegi’s language using the device’s settings and resume where they left off?**

- Show the effective app language beside **Language**, using its own name (for example, “English”). Register the languages Vegi ships with the operating system so its app-language picker offers supported translations.
- On iOS, open Vegi’s page in device Settings and guide the shopper to **Language** when available. On Android 13 and later, open Vegi’s per-app language settings directly when the device supports that destination. If only the app settings page is reachable, open it and give directions appropriate to the device. If the device has no per-app language control, explain that Vegi follows the device language and let the shopper continue.
- On return or relaunch, use the effective system-selected app language for the welcome page and subsequent screens. Restore onboarding progress whether the shopper chose a language or backed out.

#### Personal workspace

**Can a shopper finish a first trip without creating an account?**

- Create a personal workspace on first launch, including in airplane mode. Show its name and give the shopper access to products, plans, the active trip, receipt review, spending, and settings.
- Let the shopper set a workspace name, preferred currency, time zone, and unit system. Start with locale-appropriate display units. A signed-in shopper can edit their display name and personal preferences.
- Persist guest work across restarts. A shopper can create a plan, record a purchase manually, close the trip, and view its report entirely offline.

### 2. Product catalog

**When does an item become part of the reusable master list?**

- Let the shopper search, add, and edit products. A product needs a name, a positive default quantity, and a unit. Category, aisle, brand, and notes are optional. Support managing categories, aisles, and stores, including store location and notes.
- A product added directly to a plan, a trip, or an approved receipt belongs to that workspace. Add it to the reusable master list only when the shopper approves. An unplanned purchase belongs to the current trip and leaves the reusable plan intact.
- Preserve purchase history when catalog entries are renamed, archived, or removed. Keep the name recorded at purchase. Protect products and units that historical records still require.

### 3. Quantities, packages, and units

**How can shoppers compare quantities while preserving what they measured?**

- Support locale-aware built-in mass, volume, and count units, including a dozen as 12 items. Allow workspace-specific custom units with positive, product-specific conversion factors. Built-in definitions are read-only. Validate unit ownership and dimension compatibility during entry, import, and sync.
- Save quantities in canonical units using decimal arithmetic with up to three fractional places. A change of display unit converts the presentation and preserves the stored value.
- Record package count and contents per package together so two packs of six 330 mL cans retain both their packaging and total volume.
- Record actual vegetable weight in grams. A named quantity such as one bunch can have an optional estimated weight specific to that product. Label the estimate as approximate and keep it separate from the measured weight.

### 4. Reusable plans

**Which edits should affect the next trip, the active checklist, or both?**

- Let a shopper create, name, duplicate, edit, reorder, and reuse plans. Each line has a product, positive quantity, and unit. An optional expected price includes both amount and currency. Keep expected prices available for budgeting.
- Starting a trip copies the plan lines into a fresh checklist. A trip-only edit applies to that checklist. Editing the underlying plan updates its active trip immediately and preserves past trips and recorded purchases.
- Removing a plan line clears its outstanding target in the active trip. If the shopper has already bought some of it, keep the purchase. For example, reducing a target from three cartons to one after buying two leaves zero outstanding and flags one excess carton.

### 5. Shopping trips and carry-forward

**What happens when shopping spans stores or finishes with items outstanding?**

- Allow one active trip per workspace, including when two devices attempt to start one. Starting the trip and creating its checklist must succeed together. A shopper can resume the trip and visit several stores before closing it.
- Track target, purchased, and remaining quantities for each requested product. Remaining quantity is the greater of zero and target minus purchased. Retain a purchase that arrives after an offline edit and flag any excess.
- Let the shopper close a trip with items purchased, unavailable, skipped, or carried forward. Present unfinished and partial quantities for review and editing before the next trip. Fully purchased products remain available in the reusable plan.

### 6. Manual purchase entry

**How should checkout handle partial quantities, substitutes, and unplanned items?**

- Support offline entry of the store when known, purchase date, currency, products, measured quantities and units, unit prices, itemized taxes or discounts, final line amounts, and final amount paid. Keep each checkout associated with its trip.
- Buying one of two requested items leaves one outstanding. A substitute has its own product, quantity, and price and links to the requested item. Keep the unavailable requested quantity available for carry-forward review.
- Save the purchase, lines, receipt-level adjustments, and associated audit entry as one operation. A failed save leaves no partial bill. Repeating a successful save records a single purchase.
- Compare the sum of final line amounts and receipt-level adjustments with the final amount paid. Show any difference and require correction or explicit confirmation before approval. The confirmed amount paid determines checkout spending.

### 7. Receipt capture and review

**When may receipt data enter spending history, and what happens to the original image?**

- Accept JPEG, PNG, HEIC, and PDF. Start with limits of 10 MB per receipt and five pages per PDF, configurable by maintainers. Explain unsupported formats and exceeded limits and keep manual entry available.
- When connected, check device, language, and input support at runtime. Use Apple Vision on iOS or Google ML Kit text recognition on Android where supported. Recognition runs on-device. When offline, unsupported, or unable to recognize usable lines, offer manual entry and preserve the editable draft.
- Show merchant, store when known, date, currency, final total, and line descriptions, quantities, units, prices, discounts, taxes, and paid amounts for review. Track recognition source and confidence where available. Let the shopper correct the fields, save a local draft, cancel, or approve. Only explicit approval creates spending records.
- Before approval, warn about likely duplicates within the workspace. Match a normalized merchant and receipt number, or match merchant and currency with a purchase date within one day and total within one minor currency unit. Let the shopper confirm a genuine second purchase. Keep keyed matching fingerprints only on the device.
- Protect captures in app-private storage excluded from backups. Delete images on cancellation and by default after approval. A shopper may explicitly retain an approved image locally, view it, share it through the device share sheet, or delete it. Exclude images, raw recognized text, and matching fingerprints from sync, export, logs, and analytics.
- On startup, remove abandoned unapproved images older than 24 hours. If an unapproved image is missing, require recapture before image-based review or approval. Retain only the structured fields needed for the draft or approved purchase. Keep raw recognition text in memory only.

### 8. Corrections, returns, and refunds

**How should a correction or refund appear in history and in spending totals?**

- Show the latest approved values in the purchase view and reports. Append an immutable correction event containing the prior and new values, actor identity and display name, and time. Preserve the original purchase and make retries duplicate-safe.
- Record full or partial refunds as separate negative adjustments with their own date, currency, amount, and affected quantity when known. Link a refund to its original purchase when identifiable. An unlinked refund still reduces net spending and leaves individual product prices intact.
- For example, a ₹30 refund next month on a ₹200 purchase leaves the original receipt at ₹200 and reduces next month's net spending by ₹30. Detailed history shows both events.

### 9. Currencies and exchange rates

**How should a foreign-currency transaction appear while its rate is unavailable?**

- Accept valid ISO 4217 currencies. Save original amounts in integer minor units and preserve the original currency for each purchase and refund. A missing rate must allow the shopper to finish recording the transaction.
- When online, use the latest available ECB reference rate published on or before the transaction's local date through Frankfurter where coverage exists. Use the refund date for a refund, even when the original purchase used a different rate. Allow manual rate entry offline or when coverage is missing.
- Save the rate, its source and date, and target currency, with the rate expressed as target currency per unit of original currency. Use decimal arithmetic and round half-up to the target minor unit at conversion. A later rate update preserves historical conversions. Clearly mark preferred-currency totals pending while required rates are missing.

### 10. Spending reports and history

**Can shoppers reconcile a trip or month with the amounts they actually paid?**

- Show trip and monthly totals, store and category breakdowns, item price history, and separately labeled expected and actual totals. Build actuals from approved purchases, corrections, and adjustments. Group purchases by their local date in the workspace time zone saved at trip start. Group refunds by their own effective local date.
- Item-level taxes and discounts affect the paid item price and its category. Keep unallocated receipt-level adjustments separate from item and category prices. Summarize them in the total and reveal the details on request.
- For example, ₹140 of bananas and ₹64 of milk with a ₹4 receipt discount produce a ₹200 trip total. The detailed report must show both item amounts and the ₹4 discount so the shopper can reproduce the total.
- Keep history until explicit deletion, with no fixed history cap. Page history by cursor, initially 50 records per page with a maximum of 200. Load only the selected trip or period for a report. If monthly report latency exceeds two seconds at the 95th percentile for seven consecutive production days, profile the queries and indexes before adding stored summaries.

### 11. Personal account and sync

**Can a shopper move from guest use to two devices without losing or duplicating work?**

- Sign-in is optional. Authenticate access to the account's personal records and enforce workspace ownership on the server for every read and write. Keep records and relationships within the same workspace, including custom units, stores, and products.
- Migrate guest records using stable identifiers and durable checkpoints. Skip identical records, retain both versions of conflicting records for explicit resolution, and remove a guest copy only after server acknowledgement. Closing the app halfway through migration must allow it to resume.
- Save offline writes durably and replay them in order, in batches of up to 100 operations. Use unique operation IDs so a retry after a lost acknowledgement applies a purchase, refund, or correction exactly once. Show pending count, last successful sync, failures, and retry or recovery actions.
- Retry transient failures after 1, 2, 4, 8, and 16 seconds, then retain the work for manual retry. Surface authentication, permission, and validation failures with an action the shopper can take.
- Check the base version before applying an edit or deletion. Preserve both values on conflict and let the shopper keep the current value, apply the submitted value, or merge. Pause the affected record while unrelated work continues. Keep deletion markers until outstanding edits and conflicts are resolved.

### 12. Personal export, import, and deletion

**What choices does a shopper have when transferring or clearing their data?**

- Offer encrypted personal export and import, protected by biometric authentication. Include only the shopper's personal records. Keep local receipt images, raw recognition text, and duplicate fingerprints out of transfers.
- Validate the entire import and its format version before writing. Preview new records, identical records, and conflicts. Import new records, skip identical ones, and require the shopper to choose skip or replace for each differing record with the same ID.
- Explain the scope of deletion before confirmation. Clearing personal data removes local and synced personal records. Require online confirmation for destructive synced operations. Before account deletion offer an encrypted personal export, then delete the confirmed personal synced data and associated analytics events. Routine catalog cleanup preserves referenced purchase history.

### 13. Privacy and success measures

**Which events may Vegi collect, and how can the shopper withdraw consent?**

- Default measurement to off. Only after explicit opt-in may the app queue or send trip completion status, new or reused plan preparation time, purchase approval, and trip or monthly report views. Use a random pseudonymous installation ID, event time, and consent-policy version. Show the consent setting and policy version.
- Exclude free text, product, plan and store identifiers or names, prices, images, and receipt text. Personal-release usage analytics exclude technical diagnostics. Expire events after 90 days and run daily cleanup. Withdrawal stops collection, clears queued events, and deletes that installation's stored events.
- Measure the share of trips where every planned item was purchased or deliberately marked unavailable, skipped, or carried forward. Measure median plan preparation time separately for new and reused plans, the share of shoppers who reuse a plan on a later trip, and the share of completed trips with both an approved purchase and a viewed report. Set numeric targets after early-user baselines are available.

## Later releases

### 14. Household collaboration

**Who can act for a household, and what happens when members work offline or leave?**

| Capability | Household rule |
| --- | --- |
| Workspace selection | Show the personal workspace and each joined household. Selecting a workspace changes the visible records and where new work is saved. If access is lost, explain why and prompt for a selection. Copying a personal product into a household creates an independent household product. |
| Membership | Require an account and connectivity to create or join. Each household has one owner, who sets a limit of one to six people including themselves. Invitations are single-use, revocable, scoped to one household, and expire after seven days. Check capacity again on acceptance. |
| Permissions | By default, members can edit the catalog and plans, shop, and view reports. Receipt capture requires a separate grant that covers capture, correction, review, and approval. The owner can change each permission at invitation or later. Limit reads to data needed for enabled actions and enforce current permissions server-side. |
| Shared shopping | Members can shop in parallel at different stores within one active trip. Make claims visible and allow splitting them up to the outstanding quantity. A claim can be overridden visibly. Refresh remaining quantities as purchases sync, warn when an item is already covered, and preserve and flag actual over-purchases. |
| Offline edits | Sync household-owned records directly to authorized members in bounded batches. Recheck membership and permissions on reconnect. Preserve a newly disallowed edit as a local draft. A current member can submit it for owner review. A removed member can copy or export their local draft but cannot submit it to the household. |
| Conflict review | Apply independent edits immediately. Show competing field values as pending with their base, current, and submitted values. Only the owner accepts or rejects a contested value. Reopen review if the current value changes before the decision. Record submitter, approver, decision, and time and show the outcome to members. |
| Preferences and spending | The owner controls household display units and report currency. Members can view settings and request an estimate in their own currency using a current or manual rate. Report household spending without requiring payer attribution. |
| Data control | Only the owner can export household records or delete shared spending history. Keep household exports separate from personal exports. Retain shared history without a fixed cap. Track storage, batch size, sync latency, and conflict age and outcomes without collecting grocery details. |
| Departure and handoff | Leaving, removal, or personal account deletion preserves the member's name on prior contributions and audit history. Before the owner leaves or deletes their account, transfer ownership and pending reviews to a current member and notify remaining members. If nobody else remains, remove the household. Owner account deletion still offers personal export and needs no separate household export prompt. |

### 15. AI assistance

**What should model-based assistance add after the personal release?**

Support reviewable receipt extraction on compatible on-device models, building a proposed master list from notes, messages, or handwritten lists, and suggesting categories and aisles. Define device and language support, consent, privacy, failure handling, and quality criteria before enabling each capability. Keep manual entry and supported platform text recognition available. Receipt approval remains the shopper's decision whichever method fills the draft.

## Release acceptance

- **Welcome and language.** On a fresh offline install, verify the illustrated trip with device tilt, reduced motion, and no gyroscope. Open **Language** on iOS and Android, change to another shipped language, and confirm the welcome page resumes in it. Also test backing out, an unavailable language destination, and continuing directly into the workspace.
- **Platforms and navigation.** Build and exercise the personal workflow on iOS and Android, preserving the iOS 18 deployment minimum. Restore workspace, locale, and pending sync state before exposing user records. Provide English labels and equivalent labels in every shipped locale. Make pending states, conflicts, and financial warnings legible in all supported themes.
- **Data integrity and upgrades.** Validate quantities, currencies, relationships, and ownership at import and server boundaries. Protect approved financial records and audit history on the server. Deploy additive changes before clients depend on them, support the previous client format for one release, and preserve queued edits, deleted-record markers, and identifiers through migration. After user data has been written, repair forward.
- **End-to-end trip.** In airplane mode, create a plan and record purchases at two stores. Close the trip with an item outstanding, restart, and reuse the plan. Verify the previous trip's purchases, the new checklist, the carry-forward choice, and the spending totals independently.
- **Receipt support.** Exercise supported formats, sizes, page counts, languages, and device capabilities on both platforms. Verify offline and failed-recognition fallback, duplicate confirmation, correction before approval, image cleanup and retention choices, and recovery when the source image is missing.
- **Recovery and privacy.** Interrupt sign-in migration, replay checkout after a lost acknowledgement, and resolve an edit racing with a deletion on a second device. Verify scoped access, import conflict choices, export exclusions, consent withdrawal, expiry, and confirmed deletion. Track service-level failures, queue age, and report latency within the stated privacy limits.
