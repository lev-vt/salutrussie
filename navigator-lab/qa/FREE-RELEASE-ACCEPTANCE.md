# 0.65 — Free navigator release decision
Date: 2026-12-08. Baseline 0.64 (c03930790c9ed41cea2fb8b365e38015ba6d2652); CI 47874172488, all nine jobs succeeded; artifact 16084361511 (4,290,452 bytes, seven-day retention).

**Decision: ready for local owner review; NOT ready for public release.** No approval inferred from repeated continuation messages. The 23/30 original task count remains unchanged. Prioritized source review is complete as a targeted-review milestone (61/61 references), not claim-level legal acceptance; 0/130 route records formally approved. No source or runtime changes in this increment.

## Proposed scope, subject to owner approval
Free adaptive assessment, conditional route comparison, warnings and links to consultation/services. No payment, personal account, document upload, server-side answers or real personalized PDF. Synthetic print sample remains in the local demonstration only. Proposal: omit commercial guide offer/sample from public free-only integration; do not make a purchase promise. Paid product task 24 is a separate release and does not by itself block free-only release.

## Release gates
| Gate | Original task | Status | Evidence | Required before release | Responsible reviewer |
|---|---|---|---|---|---|
| F01 | 12 | review_required | 130 route records; 73 targeted reviews; all 61 static priority references reviewed at least once; 33 notice strings mapped; 0 approved route records | Accept only the precise legal claims and conditions intended for release; verify operative authoritative texts, exceptions, transitional rules and actual displayed roadmap text; restrict unsupported claims to individual review. Preserve all records; no automatic eligibility determination. | legal reviewer |
| F02 | 15 | review_required | Conditional route ranking and safeguards implemented, 25 questionnaire scenarios and 1008 model combinations; no executable legal rules | Approve ranking policy for free preliminary navigation; verify conflicting facts, uncertainty, alternative objectives, 702/821 and existing applications. Do not equate reported match with eligibility. | legal reviewer and owner |
| F03 | 27 | review_required | 0.64 full CI successful; urgent, pending, comparison, minor and reported Russian-citizen safeguards tested | Accept synthetic cases and user-facing advice; verify legally material edge cases and reviewer decisions. Programmatic PASS is not legal approval. | legal reviewer |
| F04 | 29 | review_required | Six interface drafts; 210 local link references checked; automated browser checks passed; Chinese destination fallback explicitly English | Approve professional legal-language wording and manual device review; verify live final paths and links, resolve or explicitly accept labeled Chinese fallback. | owner and language reviewer |
| F05 | 26 | review_required | Client-side answers; no server collection, storage or telemetry in isolated code; request-marker and reset tests passed in CI | Confirm actual hosting provider/location/logs, operator and processors, approved privacy notice, required notifications and cross-border assessment as applicable; verify deployed security headers, network and no inherited analytics/service worker. No real data in test environment. | owner and privacy reviewer |
| F06 | 30 | owner_review_required | 0.64 downloadable local archive, full CI successful, no public deployment | Owner reviews local demonstration, chooses integration path and authorizes private staging only; then verify staging, rollback and separately authorize public release. | owner |
| F07 | 30 | not_started | No production merge, hosting or site navigation changes | After separate authorization, prepare isolated integration diff, build manifest, private staging and rollback from pinned production source; verify live destination paths and hosting; publish only after final explicit approval. | owner and deployment reviewer |

## Owner decisions (none recorded yet)
1. Review the existing local 0.64 demonstration and approve the proposed free-only scope or specify corrections. Use synthetic scenarios in qa/STAGING-ACCEPTANCE.md.
2. Choose private staging path and host; authorize isolated integration preparation, not publication.
3. Approve precise legal wording, ranking policy, language and privacy gates after evidence review. Record any restricted routes/claims explicitly.
4. Review staging evidence and rollback plan; only then give separate explicit authorization to publish.

## Next implementation
Prepare isolated integration only after scope/path approval. Pin actual production commit and actual site layout, ensure no unrelated changes, omit test/paid modules and synthetic sample offer from free public bundle, verify language paths, privacy notice and HTTP headers, use local/private staging; provide review diff and rollback procedure. No change to production branches or hosting in 0.65. If owner wants additional technical work before those decisions, prepare non-deployed integration checklist and mock deployment test instead.

Machine-readable decision: qa/free-release-gates.json. This document supersedes stale progress statements, not earlier legal limitations. No payment or production gate is opened.

0.66: mock integration preparation only, no owner approval inferred. New local builder and smoke check in qa/INTEGRATION-MOCK.md. Free-release gates unchanged.

0.68: candidate frozen at cea67ffbed0c6e83efcdf8662d7bafff4bff89f6; full 0.67 CI 47942535212 successful, integrated artifact 16115455894. See OWNER-REVIEW-RU.md. No new runtime features; no owner/legal/privacy approval or public deployment. Further changes only for concrete defects or approved scope.
