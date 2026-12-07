# SalutRussie Immigration Navigator — isolated development lab

Status: 0.40 Simplified Chinese detailed localization, Simplified Chinese partial interface localization, Spanish guide and privacy localization, Spanish detailed localization, Spanish partial interface localization, German guide and privacy localization, browser QA harness, targeted legal scenario QA, privacy hardening and governance draft, contextual service referrals, synthetic payment domain, guide design and printable sample, responsive/accessibility refinements, final result prototype, dynamic pathway cards, sequential question UI and selective reuse, launch screen, contextual material links, conditional roadmap prototype, preliminary route screening, adaptive questionnaire prototype, shared question registry, partial source audit, risk model and core RVP/RVPO/VNZh/citizenship/entry/work/stay legal inventory plus simplified UI scaffold. NOT a legal assessment or production release.
Base: es-zh-development @ bcbdbda9565646e2f614045c2866bbc41064cbba (2026-11-29); verified five-language source code 51b7d72598c7bd6b1c5061c25efdf601f9003152.
Branch: feature/immigration-navigator. Repository is public; no client or confidential data. No deployment, no merges, no changes to main, gh-pages, es-zh-development, v3, REG.RU, DNS, mail or SEO.
All files of this lab live outside v3 in navigator-lab/. The existing production packaging is not extended. Open navigator-lab/index.html locally from a checkout. The HTML has no external service calls; font CSS is from the checked-out website. noindex is not access control.

## Product
First screen: Find your path to Russia / Find my immigration pathway / Free assessment · Personalized results.
Core UX principle: minimize visible choices and questions without reducing legal coverage. Seven plain-language first-screen groups retain all 13 internal goal IDs; only ask clarifications when they change the outcome or route evaluation. Never equate unknown with no; never eliminate a legally possible route just to simplify the UI.
Start with goal, then adapt questions; show candidate routes progressively with explanations and reasons. Re-evaluate when a previous answer changes. The final free result should explain conditions, not promise status; optional paid individual guide, legal consultation and packages. Payment is not implemented and pricing is not approved.
Design: reuse site navy #131B2E, burgundy #79172B, gold #A9803E, cream #F7F0E4, light #FCFAF6, display/body fonts. Navigator-specific CTA green #24564B per approved concept. Mobile first; keyboard accessible.

## Master plan (30 tasks)
- [x] 01 Locate current five-language source and pin commit.
- [x] 02 Review source homepage, CSS and responsive approach.
- [x] 03 Create isolated development branch.
- [x] 04 Initialize isolated technical scaffold and documentation.
- [x] 05 Define goals and user intents.
- [x] 06 Inventory RVP core legal grounds (draft; follow-up audits in tasks 08, 11, 12, 27).
- [x] 07 Inventory RVPO grounds (draft; follow-up audits in tasks 08, 10–12, 27).
- [x] 08 Inventory core VNZh grounds (draft; follow-up audits in tasks 09, 11, 12, 27).
- [x] 09 Inventory core citizenship grounds (draft; follow-up audits tasks 11, 12, 27).
- [x] 10 Inventory core visa, work and temporary-stay routes (draft; follow-up audits tasks 11, 12, 27).
- [x] 11 Model core exceptions, restrictions and urgency flags (draft; detailed legal audit tasks 12, 27).
- [ ] 12 Verify official legal sources, effective dates and amendments (partial audit milestone; release blockers tracked in legal/source-audit.json).
- [x] 13 Define shared question and answer registry (design only; legal approval pending).
- [x] 14 Implement adaptive questioning with reversible answers (prototype; browser QA and detailed record handling pending).
- [ ] 15 Implement rule-based filtering and ranking (preliminary screening implemented; legal eligibility filtering blocked by task 12).
- [x] 16 Build conditional roadmap and alternative routes (prototype; full legal and browser QA pending).
- [x] 17 Connect explanations and site materials (source preview; live links and legal content audit pending).
- [x] 18 Implement launch screen and CTA (prototype; browser/mobile QA pending).
- [x] 19 Implement sequential question UI and selective reuse (prototype; full regression and browser QA pending).
- [x] 20 Implement dynamic route cards (prototype; full browser and legal QA pending).
- [x] 21 Implement final personalized result (prototype; commercial implementation and full QA pending).
- [x] 22 Responsive and accessibility refinements (source changes; browser and assistive technology QA pending).
- [x] 23 Design paid individual PDF guide (printable synthetic prototype; verified content and production rendering pending).
- [ ] 24 Integrate payment with server-side verification (synthetic server-domain prototype; live provider, storage and legal/commercial gates pending).
- [x] 25 Connect consultation and service referrals (prototype; package terms and booking pending).
- [ ] 26 Review personal data, consent, storage and security (source hardening and draft governance; production audit pending).
- [ ] 27 Legal scenario QA including adverse/unknown cases (targeted scenario tests and spot-checks; full legal approval pending).
- [x] 28 Browser and mobile QA (automated matrix passed; manual visual and device review pending).
- [ ] 29 Localize RU/EN/FR/DE/ES (RU/EN navigator and synthetic guide; FR interface, detailed copy, guide and privacy; DE interface, detailed copy, guide and privacy; ES interface, questions, route titles, detailed copy, guide, privacy and links; ZH interface, questions, route titles and detailed copy; guide, privacy, Chinese site links and language QA pending).
- [ ] 30 User approval and isolated integration/release planning.

## Engineering guardrails
Separate legal rules, question definitions, translations, route output and UI in subsequent iterations. Each rule has stable id, jurisdiction, legal source URL, provision, effective date, reviewed date, conditions, exclusions, unknown-state behavior, and reviewer approval. Three-valued logic: true / false / unknown. Never infer eligibility solely from citizenship, financial willingness, age, or a single answer. Distinguish current eligibility, future prerequisites, excluded routes, and lawyer-review cases. Unknown answers must not silently eliminate potentially valid routes. No fabricated fees, deadlines, probabilities, citations or outcome guarantees. Urgent status and adverse cases need explicit review, not routine recommendations. No generative AI needed for eligibility decisions.
Start with a client-side HTML/CSS/JS shell, no backend, no storage or collection; retain only transient in-memory answers. Later paid features need separate server-side implementation, payment confirmation, privacy and review. Use unit tests for legal predicates and scenario fixtures, browser tests at 320/390/768/1440 widths, WebKit/Chromium/Firefox, keyboard/focus/back/edit/restart/long labels.

## Next increment
Task 29 continued: Simplified Chinese guide and privacy localization next. Chinese detailed-copy coverage passed, full Chinese questionnaire/result smoke added to CI; fresh result pending. Previous 0.39 CI run 47717411029 succeeded. Chinese site pages absent in this isolated branch, so material and service links use the existing English paths with visible language labels. Previous 0.38 CI run 47707407114 succeeded, including Spanish guide/privacy QA. Previous 0.37 CI run 47701621290 succeeded. Version 0.36 CI failure investigated: outdated locale allowlist test and missing ES script in guide preview corrected in 0.37. German guide/privacy QA run 47696098076 succeeded. See i18n/LOCALIZATION.md. Tasks 12/15/24/26/27 remain open.
0.40 includes Simplified Chinese detailed route explanations, roadmap stages, service descriptions and dynamic repeat-RVP warnings; PDF sample, privacy and linked resources remain English. 0.39 includes Simplified Chinese partial interface, 41 question labels and hints, 137 option entries, 130 route titles and 186 UI strings; detailed explanations, guide, privacy and linked resources remain English and explicitly labeled. 0.38 includes Spanish printable sample guide and development privacy notice; 0.37 includes Spanish detailed route reasons, roadmap stages, service descriptions and dynamic repeat-RVP warnings; PDF sample and privacy remained English in 0.37 and were localized in 0.38. 0.36 includes the Spanish partial interface, 41 question labels and hints, 137 option dictionary entries, 130 route titles, 184 UI strings and language-aware links; detailed explanations, guide and privacy remain English and explicitly labeled. 0.35 includes German guide and privacy localization, German detailed localization, French guide and privacy localization, French detailed localization, Russian synthetic guide localization, Russian UI and detailed copy, browser QA harness, targeted legal scenario QA, privacy hardening and governance draft, contextual service referrals, synthetic payment domain, guide design and printable sample, responsive/accessibility refinements, final result prototype, dynamic pathway cards, sequential question UI and selective reuse, refined launch screen and CTA, contextual site links, conditional roadmaps, preliminary route screening, adaptive questionnaire and shared question registry, partial source audit and draft risk model and RVP, RVPO, VNZh, citizenship and entry/work/stay legal inventories and simplified goal taxonomy, conditional horizon/status questions, sample onboarding and topic suggestions, explicitly not legal eligibility; no real advice, payment, submission, analytics or deployment. Browser QA: 8/8 automated configurations verified; manual review pending.
