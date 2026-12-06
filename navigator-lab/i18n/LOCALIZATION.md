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
