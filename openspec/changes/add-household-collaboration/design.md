## Context

The workspace foundation migration defines personal and household types, workspace_members, and owner/editor/viewer role helpers. The personal-first migration grants broad membership reads and editor writes. These primitives can identify members but cannot express separate receipt or report grants. The template sync registry currently switches its items store by signed-in account. Household records require an additional workspace boundary.

## Goals / Non-Goals

Extend the personal trip, purchase and sync contracts after the personal release. Share records within a household while preserving the owner’s control of permissions, review, export, and historical deletion.

## Decisions

- Scope every visible query, queued operation, and grant to the selected workspace. Create independent IDs on personal-to-household copy. Recheck current membership and grants for server reads and writes and on reconnect. Separate a submitter's locally authored draft from the shared cache so loss of access can remove shared visibility while preserving draft recovery.
- Consume invitations and recheck expiry, revocation, remaining capacity, and household identity in one server transaction. An owner role alone cannot represent action-specific member grants. Store and enforce those grants at the server boundary.
- Represent a claim separately from an approved purchase. Validate claim quantities against current outstanding demand, publish overrides, and preserve actual purchases even when concurrent checkouts exceed demand.
- Compare edited fields to their base. Apply independent fields immediately and store contested fields for owner review with the reviewed version. Compare again on decision to prevent a stale approval. Snapshot actor names for history and transfer open reviews with ownership in one transaction.
- Use a separately authorized household export. Preserve the historical reporting currency and label a member's personal conversion as an estimate. Aggregate operational measurements without grocery content.

## Risks / Trade-offs

Concurrent invitation acceptance and owner departure can violate capacity or leave reviews unowned. Exercise both with simultaneous server requests. Cached grants can expire offline, so replay must surface a recoverable draft and explain revoked access.

## Migration Plan

After the personal APIs ship, add invitation, grant, claim, and review records and deploy scoped server policies first. Enable household routes only for qualified clients. Verify old personal clients cannot access shared records through legacy membership policies. Repair forward once shared data exists.

## Open Questions

Choose invitation delivery and remaining-member notification channels, and the household sync batch bound, before enabling the feature.
