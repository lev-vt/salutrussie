# Task 15 — Preliminary route screening (0.13)
Draft only. 132 input route records from five legal registries, 130 canonical records after resolving two aliases. Risk flags remain a separate triage registry, not migration programmes. All 130 canonical records are preserved in results; 4 promoted at most, other candidates and not-assessed/manual-review groups expandable. Priority is a deterministic UX ordering heuristic, not probability or legal eligibility. No positive or negative legal conclusions; release hard-disabled. No military/service recruitment recommendation.
## Logic
Reported matches use narrowly defined signals (country list, family status, education, work, existing permit, special status). Future options reflect preferences without claiming that conditions are met. Missing, declined or unrecognized values remain unassessed. Country recognition uses exact aliases and available Intl region display names for a limited code set; no substring, no inference from physical location, no legal visa table. UK territory and full country normalization remain pending. A reported 702 list match is not eligibility; show future repeat-application date and qualification caveat, not guaranteed duration. All legal predicates, source audit and reviewer approval remain release blockers. Existing urgent issue suppresses promotion but keeps alternatives accessible. Browser prototype remains isolated.
## Tests
- 132 input records: PASS
- 130 canonical records: PASS
- all inactive: PASS
- all remain accessible: PASS
- no automatic eligibility: PASS
- France match: PASS
- Nigeria no inferred exclusion: PASS
- permanent residence match: PASS
- dual citizenship match: PASS
- unrecognized country retained: PASS
- no substring matching: PASS
- direct VNZh for Kazakhstan ranked ahead of RVP: PASS
- education future not current: PASS
- completed honours despite no interest: PASS
- post RVPO canonical once: PASS
- invest budget no exclusion: PASS
- urgent suppresses promoted cards: PASS
- urgent retains alternatives: PASS
- military status not promoted: PASS
- risk uncertainty explicit: PASS
- repeat date labeled: PASS
- family change recomputes: PASS
- no top more than four: PASS
23 checks executed on generated data and the same factory function in development tool. Node regression suite provided (22 checks; generation input-count check performed separately). Not browser tests. Rank tuning and all prior regression suites remain pending. Task 15 is partial because legal eligibility filtering cannot be enabled before source audit and review; proceed to roadmap prototype with conditional states.

## Ordering refinement
General quota / ordinary residence / five-year citizenship fallbacks receive lower prospective priority than a specifically stated educational, employment or investment goal. One targeted arithmetic ordering check executed; one new end-to-end Node regression case added, full saved suite still pending execution. The weights are UX decisions, not legal assessment. For a study-to-citizenship goal the educational option should precede general fallback; ranking still requires scenario QA.
