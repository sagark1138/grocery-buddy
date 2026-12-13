## 1. Membership

- [ ] 1.1 Extend the existing workspace model with unique ownership, household capacity, scoped invitations and action grants. Verify simultaneous acceptance of the last place.
- [ ] 1.2 Add workspace selection, independent product copies, bounded workspace sync and recovery when access is lost. Exercise scoped reads and writes.

## 2. Shared shopping and review

- [ ] 2.1 Implement visible split claims and overrides on one active trip. Verify concurrent purchases, warnings, and preserved excess quantities.
- [ ] 2.2 Recheck grants on reconnect. Preserve newly disallowed edits in local drafts and verify different recovery choices for current and removed members.
- [ ] 2.3 Apply independent edits and implement version-checked owner review for contested fields, with visible decisions and actor snapshots.

## 3. Spending and departure

- [ ] 3.1 Add owner reporting preferences, personal-currency estimates, owner-only household export and shared-history deletion. Verify isolation from personal exports.
- [ ] 3.2 Implement handoff of ownership and reviews, member notifications and last-member cleanup. Exercise owner account deletion and historical name retention.
- [ ] 3.3 Verify bounded sync and content-free storage, latency, batch and conflict measurements on both platforms. Run lint, typecheck and OpenSpec validation.
