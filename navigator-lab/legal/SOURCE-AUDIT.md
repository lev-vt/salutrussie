# Task 12 — source and effective-date audit (0.10)
As of 2026-12-06. Partial substantive audit, complete structural review of 156 route/flag records; release blocked. See source-audit.json for evidence, amendments, coverage and open issues. Official portal direct fetch attempts for 314 and 702 failed; publication identifiers confirmed in secondary databases. Do not claim all official original texts checked. Targeted review of 702, 2560, 821, 883, 2573, 115-FZ arts 6.2/8, 138-FZ art 16, 241/314, official evisa page. No full line-by-line sign-off.

## Corrections
- 47 country entries for 702 match the published list; territory normalization pending. Repeat filing window 6–4 months from 01.02.2027; old RVP invalidated when new RVP issued, so 6 years not guaranteed. 
- New art 15.4: each citizenship/permanent residence state, paper document issued within three months; exemptions and transition article 3 must be respected. Separate criminal record documentation from refusal grounds. 
- 241-FZ general income covers dependent family in Russia, not only children. Regional coefficient, multi-region rule, ceiling and tax/period rules; do not equate income with salary. HQS dates checked against art 2 and FNS. 
- Canonical aliases prevent double-counting honours and post-RVPO VNZh. Preserve related but distinct legal routes.
- Fix mislabeled future-source URL in risk registry; use dated current Article 8 source and 241-FZ for future overlays.

## Structural checks
- 156 records: PASS
- all local source references resolve: PASS
- all routes inactive: PASS
- one known duplicate ID: PASS
- two canonical aliases: PASS
- 47 list entries matched: PASS
- future dates after review date: PASS
- all amendment sources resolve: PASS
- repeat window retained: PASS
- previous permit invalidated on new issuance: PASS
- new document age 3 months: PASS
- release blocked: PASS

Task 13 may proceed with a fact/question registry while remaining legal gates are tracked. Task 12 is a partial audit milestone, not complete source verification. No production, legal approval or public conclusions. Do not mark the overall task fully complete until outstanding blockers are addressed.

## Increment 0.42 — targeted 702 audit, 2026-12-07
Full decree 702 and order 2560-р texts reviewed in secondary legal copies, 47 entries cross-checked against the official Dublin consular page. Full 314-ФЗ amendments reviewed (art. 1 paras. 2, 3(d), 4(b), 7; art. 3). Official publication links/identifiers recorded; direct original pages remain inaccessible. See source-audit.json#targetedAudits.decree702_20261207 for exact references, findings and test fixtures.
- Initial RVP: nationality or permanent residence connection, relocation and statutory motives independently checked; quota and language/history/law document waiver only, art. 7 still applies. Visa optional as appropriate, not universal; decree specifies three months and Dublin guidance up to 90 days. Consular instructions are local, not a universal МВД checklist.
- Repeat RVP: from 01.02.2027, prior RVP issued under the relevant decree required, inclusive 6–4 month filing window, new issuance invalidates previous permit. No automatic extension or guaranteed six years. No express repeat-count limit in these provisions, not a guarantee of unlimited issuance. Refusal/annulment rule under art. 6(6) remains separate.
- Implementation gap: current RVP basis is not collected; repeat pathway for existing eligible RVP needs separate conditional questionnaire and roadmap. UK territories and calendar edge handling remain review items. Do not collect political beliefs or conviction contents.
- Added 11 ordinary/boundary date fixtures, tested 54 assertions via V8 harness including list and screening invariants. Test-only date classification is not production deadline calculation. Prior CI 0.41 succeeded (47723161023); new CI pending.
- Next: 314-ФЗ criminal-record documents, exemptions, refusal and transition rules; then repeat-RVP questionnaire and remaining audit. No legal approval, executable predicate or release enabled.

## Increment 0.43 — targeted 314-ФЗ criminal-document and transition audit, 2026-12-07
Reviewed art. 1 paras. 3(a–c), 4(a,c), 5–7; art. 2 and art. 3 in secondary legal copies; compared art. 15.4, art. 8(3) para. 7, art. 18 citizenship current and future texts; official prosecutor explanation dated 07.09.2026 corroborates broadening but abbreviates exemption (5). Original publication URL still inaccessible. See source-audit.json#targetedAudits.law314_20261207 for exact references.
- Art. 15.4 applies to RVP/RVPO/VNZh, including visa-free applicants; paper documents, three calendar months, all citizenship and permanent-residence states, stateless issuer separately. Five statutory exceptions; previous-certificate exception cross-reference to art. 8(3) para. 7 must not be generalized. Ukraine two-year issuer-specific waiver; sunset boundary requires review.
- Distinguish documentary obligations from substantive refusal/annulment. Residence severity threshold and citizenship intentionality threshold are distinct previous rules. New retained-protection exceptions are limited to residence subparagraphs 5–6; no automatic import to citizenship.
- Art. 3(2–5): actual filing date and authorized channel, not appointment; citizenship consular cases separate; existing residents transition limited to new subparagraph 6 and final judgment after effective day, not offence date. No blanket immunity.
- Privacy: no conviction contents, criminal judgments or certificate uploads in public assessment. Manual legal review only. Country-specific forms, translation/legalization, exact p.3(5) scope and boundary dates pending.
- Added 47 synthetic case fixtures (25 document planning, 8 filing transition, 6 existing resident, 8 certificate age/form) and structural invariants, 77 assertions passed in V8 harness. Test-only date logic, no production changes. Previous CI 0.42 succeeded (47780028227); fresh CI pending.
- Next: existing RVP basis/expiry and repeat-702 conditional questionnaire/roadmap, then non-sensitive certificate planning and remaining audit. All approval and production gates remain closed.

## Increment 0.44 — existing RVP conditional implementation
The 0.42 questionnaire gap is partially implemented: routine in-country RVP holders report basis, expiry, preference and optional planned repeat filing date. A confirmed reported 702 basis surfaces a separate repeat-issuance roadmap and VNZh comparison; other/unknown basis never treated as proof. Unknown basis triggers document review. Planned filing before the effective date or on/after reported expiry is flagged and not promoted as primary; no six-to-four-month statutory date calculation or eligibility. Current urgent/individual review gates unchanged. 650 targeted assertions passed in V8 harness; browser QA added for editing basis. 0.43 full CI succeeded (47780967410); 0.44 full CI pending. Remaining: official source originals, procedural and legal approval, calendar edges and broader UX for routine status-change/holders outside Russia. Next: non-sensitive document planning under 314-FZ.

## Increment 0.45 — concise document recommendations, approved product scope
No foreign procurement guides, no country-specific forms or fees, no new questionnaire items. One conditional checklist block in the residence sample guide, using already recognized citizenship/permanent-residence codes; duplicate states consolidated, missing or unresolved facts explicitly flagged. RVP, RVPO, VNZh and repeat702 stages only; no general citizenship or entry-only checklist. Article 15.4 from 01.02.2027, paper and three-month rule, general exceptions/manual review; pre-effective-date requirements not replaced. Legalization advice is conditional on actual issuing authority and document type, not a general worldwide conclusion. Russian translation of all non-Russian text/seals/apostille with proper certification. Small reusable reference in guide/document-advice.js: KZ treaty exception (Chisinau art.12 and Russian MFA Kazakhstan bilateral framework), US/CA/JP apostille (HCCH and official guidance), NG consular legalization (HCCH status and Nigerian embassy police-report instructions); all other jurisdictions default to manual verification, including France, rather than invent a rule. Source links and date retained in reference. No sensitive details, no extra data collection, no issue/checkout gates changed. 137 new V8 assertion checks and 991 previous guide checks passed. 0.44 full CI failed because answer summary was toggled shut by the new browser test; fix expands only if hidden. New browser checks added for KZ/NG/fallback; full CI not yet confirmed. Next resume core Russian migration-route audit; do not broaden document guidance into foreign law research.
