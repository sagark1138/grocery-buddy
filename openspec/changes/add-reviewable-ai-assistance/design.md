## Context

Section 15 builds on the personal receipt review and product catalog proposals. The indexed app currently routes to template items and settings. The proposed personal release supplies the editable receipt draft, manual checkout, platform text recognition, and explicit master-list promotion that assistance will use.

## Goals / Non-Goals

Reduce transcription and classification work after the personal release. Financial approval and catalog changes remain shopper actions.

## Decisions

- Give each capability its own support matrix and enablement decision. Qualify language, device, consent, privacy, failure handling and measured quality before exposing the action. Receipt extraction runs on a compatible on-device model.
- Map receipt output to the existing structured draft. Preserve recognition source, allow corrections, and reuse duplicate checks, local capture lifetime, and explicit approval. A failed attempt returns control to manual entry or supported platform recognition.
- Present list candidates and classification suggestions as editable proposals. Reuse the workspace catalog search and approval path so a suggestion can be matched to an existing product, edited, or dismissed before saving.

## Risks / Trade-offs

Incorrect totals and invented list entries can look plausible. Evaluate representative inputs, including unclear handwriting and unsupported languages, and test that rejection or dismissal creates no spending or product record.

## Migration Plan

Introduce capability gates disabled by default. Qualify and enable each capability separately. If quality regresses, disable the affected producer while preserving editable drafts and previously approved records.

## Open Questions

Select models, qualified languages and devices, per-capability consent wording, permitted handling of list inputs, evaluation datasets, and release thresholds before enablement.
