## 1. Qualification

- [ ] 1.1 For each capability, agree on consent and privacy terms, device and language coverage, failure behavior, and measurable acceptance thresholds.
- [ ] 1.2 Evaluate representative inputs against those thresholds and implement per-capability runtime gates. Verify unsupported and declined cases.

## 2. Review workflows

- [ ] 2.1 Map on-device receipt extraction to editable fields and test incorrect totals, duplicate review, correction, approval and fallback.
- [ ] 2.2 Produce editable list candidates from notes, messages and handwriting. Test selective approval and dismissal against the master list.
- [ ] 2.3 Present category and aisle suggestions for review. Verify edits and declines preserve shopper intent.

## 3. Release checks

- [ ] 3.1 Exercise qualified and unsupported combinations on iOS and Android, including disabled models and interrupted drafts. Confirm manual entry and supported platform recognition remain usable.
- [ ] 3.2 Verify privacy exclusions and independent disablement before enabling qualifying capabilities. Run lint, typecheck and OpenSpec validation.
