# Task 19 — sequential question UI (0.17)
Replaced artificial percentage with a two-phase-in-progress / result visual indicator, question index and count of reachable answered questions. One question at a time; large mobile controls, visible keyboard focus, accessible error message, back to home and resume without resetting, explicit restart. No estimated duration. Current section adapts; the count can decrease after edits.
Selective reuse: answer-reuse.js retains independent reported facts, invalidates known dependent fields (family, education, work, investment, status, risk, origins and goal contexts), validates reached cached answers, hides answers beyond the first unresolved question from screening/roadmap, removes unreachable values at completion. Pending retained answers are session memory only. Existing question engine is unchanged in its legal scope. Unknown future IDs use conservative suffix removal. Context-specific data is not proven legally valid. No full per-person/program record support yet. No country selector yet. No changes to production.
## Checks
- removed family facts: PASS
- independent education/work retained: PASS
- no repeated independent questions: PASS
- new family followup required: PASS
- pending answers not exposed: PASS
- pending values retained: PASS
- second followup required: PASS
- independent answers restored when reachable: PASS
- same answer unchanged: PASS
- invalid input rejected: PASS
- phase initial: PASS
- phase detail: PASS
- all DOM refs exist: PASS
- no duplicate IDs: PASS
- no fake percentage: PASS
- screening uses active answers: PASS
- roadmap uses active answers: PASS
- start resume and restart reset: PASS
- dependency helper loaded first: PASS
19 checks executed: helper with miniature synthetic flow and static HTML/JS integration. Full actual-engine regression suite updated and supplied but not executed here; browser, mobile, accessibility and remaining dependency review required. Next task 20 dynamic pathway cards. Task 12/15 legal release blockers remain.
