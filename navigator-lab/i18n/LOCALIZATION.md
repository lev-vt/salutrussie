# Task 29 — localization increment 1 (0.27)
English remains default. Explicit English/Russian links on landing; language switching starts a new session (no answers in URLs). Stable question and route IDs, legal predicates and screening logic unchanged. Russian labels reuse source text, with authored translations for interface, question hints, core warnings, selected screening/roadmap explanations and privacy notice. All 41 question definitions and 130 route titles have RU labels by ID; direct VNZh presentation override retained. Related links resolve to RU source paths. Remaining detailed explanations/service descriptions and guide preview still English, explicitly marked as partial RU preview. Untranslated generated prose is marked lang=en where detectable. No claim of complete localization. FR/DE/ES, detailed copy, guide and legal reference translation, missing-text audit and browser matrix remain. Chinese later. No changes to v3 or production.
## Executed checks
- locale allowlist: PASS
- all 41 questions translated: PASS
- all route titles keyed by ID: PASS
- all options have RU text: PASS
- english unchanged: PASS
- progress count: PASS
- dynamic review count: PASS
- education context: PASS
- locale service and resource links: PASS
- raw answer summary: PASS
- script dependency: PASS
- UI syntax: PASS
- CSP retained: PASS
- privacy RU: PASS
- partial locale explicit: PASS
15 structural/dictionary checks in V8. Node regression supplied; RU browser test pending. English existing CI triggers on this branch. Dictionary keys use English copy as transitional keys; route names use stable IDs to avoid collisions. No legal approval.

## Increment 2 — 0.28
Completed Russian draft translations of all explicit route screening reasons/checks, roadmap stage explanations and all 16 service descriptions, plus contextual service reasons and review notices. 279 common strings; stable route IDs remain unchanged. V8 executed 5658 coverage assertions (repeated fields across 19 synthetic profiles, not independent legal scenarios); no missing Russian text detected in checked fields. This is coverage, not linguistic/legal approval. Added Russian browser runs at width 390 for Chromium, Firefox, WebKit alongside original English runs. CI results not yet verified. Sample PDF guide remains English and explicitly labeled. Other language versions pending. No legal engine changes. No production deployment.

## Increment 3 — 0.29
Prior CI run 47687811477, revision 05993a3b6d9ce94a86eb1fbe223d3ab10ca0707e: all nine jobs succeeded; Russian 390px checks Chromium 68/68, WebKit 67/67, Firefox 67/67 (202 total). Translated the synthetic print guide including checklist, risk and verification labels, six sample cases (four draft and two blocked), using a presentation-only guide localization layer. English unchanged, all legal/commercial gates unchanged. 280 executed Cyrillic-presence coverage checks on checklist catalogue and generated samples in V8; no missing tested fields. 113 guide strings. Added browser tests for Russian guide and PDF generation; fresh run not yet verified. No actual final PDF or visual pagination review in this increment. French next. No production changes.

## Increment 4 — 0.30
French partial preview: 41 question definitions and hints, all 136 distinct question/goal/horizon choice labels, 130 route titles keyed by ID, 180 common strings. 13 structural/coverage checks executed in V8. Added Chromium mobile smoke test, not yet run. French material and service links use existing French paths; French headings translated, detailed prose, roadmap stage titles, privacy and guide remain English (notice on landing). No new legal rules, no public deployment. The prior CI run 47688179049 completed successfully including Russian guide tests; visual PDF review still outstanding. Next: French detailed prose and full localization QA.

## Increment 5 — 0.31
Previous run 47690211039 passed including initial French smoke test. French screening, roadmap and service prose translated; repeat-RVP date warning and composite strategy titles localized; plan titles use anchor IDs. 5693 coverage checks across 19 synthetic profiles and source fields, no missing tested prose; these are repeated checks, not independent legal scenarios. Full French questionnaire-to-result Chromium test added; results pending. Privacy and synthetic guide remain English and explicitly labeled. No legal predicates modified or legal approval. French guide/privacy next; then DE/ES.

## Increment 6 — 0.32
Previous run 47691812620 completed successfully, including full French questionnaire-to-result test. French print sample and draft privacy notice localized; six sample profiles; 112 guide strings and 406 executed coverage/gate checks in V8. Original legal provision strings retained, labeled as untranslated registry references. English unchanged, Russian rendering retains previous labels; removed malformed unused RU dictionary key. Added French privacy navigation and guide sample PDF generation and blocked-case checks to existing Chromium smoke script. New CI result pending. No new legal rules or production release, no actual client PDF issuance or legal review. German next.

## Increment 7 — 0.33
German partial preview: 41 question definitions and hints, all 136 distinct question/goal/horizon choice labels, 130 route titles keyed by ID, 184 common strings. 16 structural/coverage checks executed in V8. Added Chromium mobile smoke test, not yet run. German service and resource paths use existing language-aware engines. Detailed reasons and roadmap steps, service descriptions, privacy and guide remain English; explicit notice. No legal predicates modified. No production changes. French guide/privacy CI run 47693501778 was still in progress at initial check. Next: German detailed prose and full localization QA.

## Increment 8 — 0.34
Previous run 47693850075 completed successfully. German detailed screening explanations, roadmap stages, dynamic warnings, plan titles and service prose translated. 338 common strings; 5693 coverage checks across 19 synthetic profiles and source fields in V8. No missing tested text; these are repeated checks, not independent legal scenarios. Full German questionnaire-to-result Chromium test added; new CI results pending. German privacy and synthetic guide remain English and explicitly labeled. No legal predicates modified or legal approval. German guide/privacy next; then Spanish.

## Increment 9 — 0.35
Previous run 47694716836 completed successfully including German questionnaire-to-result. German printable sample and draft privacy notice translated; 112 guide strings and 406 executed coverage/gate checks in V8 across six samples. Original legal provisions retained, explicitly labeled untranslated. German browser test extended to privacy navigation, four printable sample scenarios and two blocked scenarios, A4 PDF generation and JavaScript error checks. New CI result pending. No new legal rules, no production release, no actual client PDF issuance or legal review. Spanish next.

## Increment 10 — 0.36
Spanish partial preview: 41 question definitions and hints, 137 option dictionary entries (including the generic None fallback), 130 route titles, 184 common strings. Neutral formal Spanish; Russian acronyms retained. 898 executed V8 structural and translation-function assertions (including existing locale allowlist, dynamic counters and scoped questions), not independent legal scenarios or linguistic review. Existing Spanish paths are selected by the language-aware material and service engines. Detailed reasons and roadmap stages, service descriptions, synthetic guide and privacy notice remain English and are explicitly identified on the landing screen. Added a Node regression file and Chromium mobile smoke script; browser execution/CI wiring pending. Prior German QA run 47696098076 succeeded. No change to legal predicates, payment gates, production or site deployment. Next: Spanish detailed prose and full localization QA.

## Increment 11 — 0.37
Added 155 missing German-reference source strings in Spanish plus version marker (340 common strings total). Detailed route reasons, pending checks, roadmap steps, service descriptions and dynamic repeat-RVP date warnings localized; no legal changes. Executed 11,845 V8 field/dictionary checks across 27 synthetic profiles including urgent, unknown and ordinary cases, no missing tested prose; these are repeated checks, not independent legal scenarios. The previous CI run 47698902578 failed: obsolete ES allowlist expectation and missing Spanish dictionary dependency in the guide preview; both corrected without disabling tests. Spanish mobile smoke extended through result, roadmap and language-aware links and wired into existing isolated CI. Fresh full CI result pending. English sample guide and privacy remain explicitly labeled. No actual legal approval, payment or deployment. Next: Spanish guide and privacy.

## Increment 12 — 0.38
Spanish printable sample guide and development privacy notice localized; 112 guide strings, original legal provisions kept and labeled untranslated. Executed 601 V8 translation, structure and gate checks over six synthetic samples; no failures. Four printable samples and two blocked samples; fees and timing remain null, no issuance or checkout allowed. Spanish browser smoke extended to privacy navigation, four printable and two blocked cases and A4 PDF generation; fresh CI result and manual visual pagination review pending. Previous full CI run 47701621290 succeeded. No production privacy approval, actual client PDF issuance, legal changes or deployment. Next: Simplified Chinese localization.

## Increment 13 — 0.39
Simplified Chinese partial preview: 41 question labels and hints, 137 option entries, 130 route titles, 186 UI strings. Chinese language selector, scoped questions, dynamic counters and composite route headings connected. Executed 902 V8 dictionary/integration checks and 732 source-registry checks with no failures (repeated structural checks, not independent legal scenarios or linguistic review). Recognized Chinese names for China, France, Kazakhstan and Russia; multiple countries tested with ASCII comma. Chinese source pages absent from isolated branch (v3/zh/index.html and decree-702 checked); existing English links retained with explicit language labels, no invented paths. Detailed legal explanations, sample guide and privacy notice remain English and visibly disclosed. Added Node structural regression and Chinese Chromium mobile smoke to isolated CI; new result pending. Previous 0.38 full CI run 47707407114 succeeded. No legal predicate, commercial release or production changes. Next: Chinese detailed prose and roadmap, then guide/privacy; verify Chinese site links before release.
