# Task 27 — legal scenario QA (0.25)
Targeted legal source review and model-level QA, not approval of legal content. Sources and scopes recorded in source-audit.json. Art 8(2)(4),(23),(24) distinguish Russian-child scenarios; child citizenship alone is insufficient to promote direct VNZh. Art 8(1.1),(2.1) prior RVPO and qualifying education, 3-year filing window does not grant lawful stay; art 8(2)(11) honours degree separate from RVPO; art 8(2)(18) KZ/MD/UA direct VNZh. Art 6(5.2) future from 2027-02-01 repeat 702 application, not automatic extension. 702 motives and connection still require review. Verified via Consultant/Garant texts, official publication not fully audited. No full check of 821 restrictions, all country lists, consular practice, refusals, citizenship or future-law transitions.
## Changes
Short visit and explicit RVP/VNZh/citizenship target matching; Russian citizenship and minor status block routine roadmap; Russian child alone and short marriage/no child move to manual review; past study alone does not suggest new enrolment; past work alone does not suggest currently employed qualified-profession route; investment and recognition prerequisites explicit. Unknown facts retained; no legal eligibility or exclusion. All 130 records remain accessible; legal release disabled. Existing status/family contexts still aggregate; no age-specific child route resolver or confirmed document/date eligibility logic.
## Executed scenario checks
- France long: PASS
- France short tourist: PASS
- Nigeria permanent residence Germany: PASS
- Nigeria only: PASS
- Kazakhstan direct: PASS
- Kazakhstan specifically RVP: PASS
- France specifically VNZh: PASS
- French with Russian citizenship: PASS
- reported citizen: PASS
- minor: PASS
- minor urgent: PASS
- Russian child alone: PASS
- Russian parent: PASS
- short marriage no child: PASS
- unknown marriage duration: PASS
- study to citizenship: PASS
- past study no new study interest: PASS
- honours no prior RVPO: PASS
- RVPO graduate: PASS
- existing VNZh: PASS
- existing RVP: PASS
- investment existing requires criterion: PASS
- past employment not current occupation ground: PASS
- appointment not acceptance: PASS
- urgent no sale: PASS
- unknown nationality not excluded: PASS
- no route lost or approved: PASS
27 scenario assertions and 36 previous route/roadmap assertions executed in V8 with CommonJS/assertion adapters. No browser execution, no full legal sign-off. Task 27 partial: full predicate review and complete real-questionnaire scenario paths remain pending. Next task 28 browser/mobile QA. Tasks 12/15/24/26 remain open.

## Cross-layer follow-up
Card view now honors the actual screening top list, including short-visit filters and individual review suppression; routine guide is hidden for reported Russian citizenship or minor status, and service referrals limited to individual strategy review. Re-executed the saved scenario suite: 34 assertions (27 scenario checks plus 7 cross-layer assertions), and 8 prior card assertions passed in V8. UI syntax checked only. Note: age is only known where asked; this is not a comprehensive minor detection mechanism. No legal approval.
