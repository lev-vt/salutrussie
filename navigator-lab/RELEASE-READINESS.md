# Release readiness — 0.57 (2026-12-07)
Decision: keep free conditional navigation and paid individualized guide as separate release gates. Proposed staging only, subject to owner approval. Neither is authorized for production. 0.56 full CI passed (47852042834); 0.57 checks pending.

## Closed engineering gap
Known accepted applications (RVP, RVPO, VNZh, citizenship or other reported accepted procedure) now pause routine filing and commercial guide suggestions. Route inventory remains available for conditional comparison; urgency and applicant-specific review take precedence. Existing pendingApplication question also appears for routine RVP/RVPO/VNZh holders in Russia. No new question definitions (44), no automatic inference of lawful stay, approval or employment. Appointments, unknown and declined answers are not accepted filings. Consular pending cases without a reachable status question still require separate review. No deployment.

## Remaining work, ordered by dependency
| ID | Owner decision / implementation | Gate |
|---|---|---|
| 12 | Source ledger: verify official originals and operative provisions, future dates, country/treaty exceptions, legal procedure scope. Prioritize rules actually displayed/promoted. Unverified paths stay review-only, not silently excluded. | Legal reviewer approval per displayed rule |
| 15 | Separate reported match from legal eligibility. Review route priorities, contradictory facts and unknowns, never promise entitlement. Keep unapproved routes conditional. | Approved decision policy and tests |
| 27 | Repeat cross-layer, native CI/browser checks; reviewer signs off selected real-world synthetic cases and edge cases. | Signed legal and engineering acceptance |
| 29 | Native/professional review in six languages; check site links, mobile/desktop and Chinese materials. | No misleading or broken user-facing content |
| 26 | Separate anonymous/free client-side assessment from commercial processing. Verify hosting, logs, privacy notices, consent, data-flow, retention/deletion, access, applicable localization and security. No sensitive collection by default. | Production privacy/security sign-off |
| 24 | Paid product only: agree price, payment provider, server-side verification, idempotency, guide creation, reviewer approval, delivery, refunds and data handling. No live payments until these pass. | Verified commercial end-to-end flow |
| 30 | Owner reviews staging demo, expressly approves scope, integration, domain/paths, rollback and monitoring. | Written release approval; no automatic deployment |

## Proposed staged product
A: Free navigator with preliminary routes, legal-review warnings and consultation links. Can be considered independently of paid automation only after its own legal/privacy/language/technical gates and explicit owner approval.
B: Paid individualized guide. Separate backend/payment/review/delivery gates; disabled until separately approved.
C: Optional enhancements after initial release: broader jurisdiction/visa reference, richer automation. Do not equate this with permission to omit legally material exceptions in A/B.
No task marked complete merely by planning. 23/30 remains a task count, not launch readiness.

## Next increment
0.58: create source-to-user-output acceptance matrix for prioritized free pathways; explicitly mark unverified legal coverage and reviewer decisions. Then language/link and privacy staging review. No production release without approval.

0.58: source-to-output acceptance matrix created; see legal/ACCEPTANCE-MATRIX.md. 0.57 CI passed (47854325802). Review remains pending; next 0.59 close prioritized source gaps, then staging review.

0.59: 12 priority residence/citizenship sources reviewed; nine priority entry/work/stay references remain. No release or reviewer approval.

0.60: all 21 original priority inventory-only references have recorded targeted reviews. Zero inventory-only priority gaps is not final legal acceptance; user-facing claim, localization, authoritative-source, privacy and approval gates remain. Next 0.61 wording/localization/link review.

0.61: language and local source-link acceptance reviewed; 210 references resolve in branch. Chinese site targets, live HTTP checks, legal proofreading and manual visual review remain open. Next 0.62 privacy/security staging audit; no deployment.

0.62: source-level privacy/security review, guard and browser regression hardening, staging requirements documented. Actual host, processor/log policy, production notice and headers not verified. Next 0.63 local staging package/acceptance checklist. No publication.

0.63: local-only staging package builder and owner acceptance checklist. GitHub CI artifact generation after Node tests; not a public release. See qa/STAGING-ACCEPTANCE.md. Next owner review and targeted fixes, then separate release authorization.

0.64: automated practical scenario review confirms baseline 0.63 full CI (47864361490), staging artifact 16080120879. Guide offer now requires a coherent primary strategy; user acceptance and final legal/host/privacy/language decisions remain open. Next 0.65 acceptance checklist. No release.

0.65 (2026-12-08): 0.64 full CI successful (47874172488), local archive 16084361511 verified. Free-only acceptance decision and seven gates recorded in qa/FREE-RELEASE-ACCEPTANCE.md. Local review ready; public release NO-GO. Paid workflow is a separate product. Owner, legal, host, language and privacy approvals pending. No runtime or production changes.

0.66: prepared a non-deployed local integration mock, not private or public staging authorization. Source site remains unchanged. Five site languages in checked snapshot; Chinese template pending actual pages. See qa/INTEGRATION-MOCK.md. Legal, owner, host and live-link gates remain closed.

0.67: integration artifact 0.66 verified, 270 source-copy menu entries, five site locales desktop/mobile and direct Chinese entry passed. Expanded integrated smoke to completed assessments and local handler security checks. Actual public-host, legal and owner gates remain closed. No site changes.

0.68: freeze tested integrated 0.67 candidate at cea67ffbed0c6e83efcdf8662d7bafff4bff89f6 for owner review (CI 47942535212, artifact 16115455894). All approval gates remain closed, 23/30 original tasks unchanged. Next: owner review and specific approved corrections/private staging decision, not an automatic new feature version.

0.68.1: specific post-freeze repeat-RVP goal conflict fixed; 883 wording confirmed, no change. Candidate 0.67 remains last verified until new CI. No approval or deployment.

0.68.1 follow-up: full CI confirmed; candidate baseline refreshed. Guarded delta generation for the repository's v3-under-root layout includes only changed/new paths plus originals for rollback. Checks reject stale source, page inventory mismatch and existing navigator; operates on new local copy only. CI of delta pending. Actual hosting source, owner/legal/privacy gates remain open.
