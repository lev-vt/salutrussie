# Task 13 — shared questionnaire and fact registry (0.11)
Draft product specification, 2026-12-06. 41 possible question definitions, 229 unique legacy fact identifiers, 156 registry-qualified route/flag records. These are not a fixed-length questionnaire or executable legal rules. 181 fact identifiers have screening questions, 46 explicitly require private/manual verification, 2 are route dependencies. Screening never establishes a legal predicate; all route records remain review-only. Task 12 release blockers remain open.

## Question strategy
Use existing 7 goal groups; reuse goal, detail and horizon. Next establish citizenship(s), location, relevant permanent residence rights, age band, Russia connection and risk where applicable. Critical issues take priority, but other route candidates remain conditional. Ask broad family, origin, education, work, investment and special-status screens only where they materially affect the comparison. A negative preference is not a negative past fact. Multi-select where facts can coexist; distinguish none, unknown, declined and unanswered. No passport/medical/criminal/political details. No fixed 8-question promise; measure actual flow in tasks 14/28.

## Example scenarios (UX targets only, not legal conclusions)
- First-time French visitor: citizenship/location/purpose; additional country/visa facts only when needed. 702 candidate if relevant, not automatic eligibility.
- Nigerian applicant planning study: education facts and interest, prior qualifications, alternatives; do not hide family/origin/professional grounds.
- Applicant already in Russia with a refusal: risk/decision screen before routine planning, no payment gate for urgent prompt.
- Dual citizenship and permanent residence abroad: keep all three dimensions; do not repeat or silently infer one from another.
- Applicant already graduated but unwilling to study again: keep completed qualification in evaluation.
- Entrepreneur with existing assets: distinguish current holdings and future budget; do not exclude by budget alone.

## Data contract
Question IDs stable; English and Russian labels, existing goal choices reused; conditional descriptions are non-executable. Per-relative and per-programme records preserve context. Legacy requiredFacts are indexed rather than falsely converted to yes/no questions. All mappings are screening or manual or dependency; no legal true/false inference in this increment. Future rules from 2027 require filing-date verification. Task 14 will implement reversible state, skip logic and actual browser checks, task 15 implements approved predicates only. 

## Structural validation
- 156 route/flag records accounted for: PASS
- unique question ids: PASS
- every required fact mapped: PASS
- all question references valid: PASS
- route dependencies resolve: PASS
- all questions bilingual: PASS
- risk flags covered: PASS
- manual facts explicit: PASS
- facts and preferences distinct: PASS
- current vs permanent residence distinct: PASS
- no legal eligibility enabled: PASS
- unique option IDs: PASS
- all stored only in session: PASS
- no executable predicates: PASS
14 structural checks executed on generated data, not legal or browser tests. No production changes.
