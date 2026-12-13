## 1. Workspace and storage foundations

- [ ] 1.1 Initialize a fresh Vegi workspace with an empty catalog. Verify that template Items never appear as grocery products or enter Vegi guest migration, sync, or export.
- [ ] 1.2 Select local persistence by demonstrating interrupted multi-record commits and cursor reads. Persist each local mutation and pending operation together.
- [ ] 1.3 Extend workspace provisioning for stable guest IDs and owner binding. Check authenticated ownership and same-workspace references at the server boundary.
- [ ] 1.4 Use additive migrations for each backend increment below, exercise the previous client format, and regenerate Supabase types from the linked project after schema changes.

## 2. Onboarding and navigation

- [ ] 2.1 Create and hydrate the guest workspace, onboarding completion, effective locale and sync state before showing user records. Wire the six workspace destinations and editable settings.
- [ ] 2.2 Build the offline illustrated sequence with accessible still, gyroscope, reduced-motion, background and low-power behavior.
- [ ] 2.3 Ship English, Japanese, Spanish, Arabic, and Hindi, register them on both platforms, and exercise device-language matching, English fallback, settings return, and the Arabic right-to-left layout.

## 3. Catalog and quantities

- [ ] 3.1 Implement workspace product search, editing, master-list promotion and historical reference protection. Add category, aisle and store management.
- [ ] 3.2 Seed built-in units for offline and synced use, fix global and custom unit ownership checks, and validate decimal conversions by product and dimension.
- [ ] 3.3 Persist package structure, measured grams and approximate per-product estimates. Verify the two-pack example across entry, import and sync.

## 4. Plans and trips

- [ ] 4.1 Implement plan creation, duplication, ordered line edits and expected amount/currency validation.
- [ ] 4.2 Start trips atomically with source-linked checklist and budget snapshots. Verify the existing active-trip index prevents concurrent start requests from creating two active trips and that replay resumes the committed trip.
- [ ] 4.3 Apply plan and trip-only edits with their specified scope. Verify removals and target reductions after purchases.
- [ ] 4.4 Implement closure dispositions and carry-forward review. Verify reuse after a partial multi-store trip and restart.

## 5. Checkout, history and reports

- [ ] 5.1 Implement the offline checkout form, partial fulfillment, substitute links, unplanned products and explicit discrepancy confirmation.
- [ ] 5.2 Commit checkout, lines, adjustments, audit and operation identity atomically. Verify interrupted commits and repeated submissions locally and on the server.
- [ ] 5.3 Protect approved rows and audit events from direct changes. Implement attributed append-only corrections and separate linked or unlinked refunds.
- [ ] 5.4 Implement ISO minor units, dated ECB lookup via Frankfurter, manual rates, pending totals, saved conversion metadata and decimal half-up rounding.
- [ ] 5.5 Build trip and monthly reports, item prices, store/category breakdowns, separate expected and actual totals and cursor history. Verify the ₹200 discount and next-month refund examples.

## 6. Receipt review

- [ ] 6.1 Add backup-excluded private capture storage, type/size/page validation, and configurable limits.
- [ ] 6.2 Detect the printed language on-device and gate recognition by runtime capability. Test a supported receipt whose language differs from the app’s on both platforms, plus manual fallback offline and when detection or recognition fails.
- [ ] 6.3 Implement both local keyed duplicate match rules, boundary tests and explicit second-purchase confirmation through the checkout approval path.
- [ ] 6.4 Implement cancellation, default deletion, optional retention, local viewing/sharing, startup cleanup and recapture when the source is missing. Verify outbound data exclusions.

## 7. Accounts and recovery

- [ ] 7.1 Extend guest migration with durable per-account checkpoints and content comparison. Interrupt before and after acknowledgement and verify resume.
- [ ] 7.2 Replay ordered batches with idempotency keys and bounded retry delays. Surface pending count, last success, failure cause and recovery in settings.
- [ ] 7.3 Implement version-checked edits and deletes, per-record conflict choices, and marker retention. Verify an unrelated queued edit proceeds during conflict resolution.

## 8. Transfer, deletion and measurement

- [ ] 8.1 Extend encrypted, biometric-gated transfer to allowlisted personal records. Stage full validation, mixed-record preview and per-ID choices before applying.
- [ ] 8.2 Implement online confirmation of destructive synced operations, the personal export offer, removal of local and remote records and associated events. Verify routine catalog cleanup preserves history.
- [ ] 8.3 Add consent settings, installation-scoped event deletion, allowlisted payloads and daily expiry. Test guest withdrawal offline followed by reconnect.
- [ ] 8.4 Calculate the four success measures from consented events. Verify the three-minute interrupted preparation example, separate new and reused medians, deduplication of report views, and the 3-of-6 plan reuse example. Keep technical service metrics separate.

## 9. Release acceptance

- [ ] 9.1 Exercise the full airplane-mode trip on iOS 18 and a supported Android device, including two stores, restart, carry-forward and independent reconciliation of both trips.
- [ ] 9.2 Run both platforms through supported receipt formats and limits, language and accessibility settings, theme warnings, and pending-state restoration.
- [ ] 9.3 Verify previous-format migration, lost acknowledgements and stale writes against a newer server version, owner isolation, scoped import/export, consent withdrawal and deletion.
- [ ] 9.4 Verify service failure, queue age and report latency measurements respect privacy limits. Run Expo lint, TypeScript typecheck and OpenSpec validation.
