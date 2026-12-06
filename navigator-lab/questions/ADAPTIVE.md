# Task 14 — adaptive questionnaire prototype (0.12)
Implemented a browser-side question engine and connected the existing isolated HTML. Data is generated from the existing 41-question registry. No external calls, no persistence, no eligibility. Explicit unknown/private alternatives, multi-select exclusive choices, progressive topics, early risk branch, answer validation, individual edit links and restart. Changes to an existing answer invalidate subsequent answers conservatively; unchanged answers preserve subsequent answers. This favors avoiding stale data over minimizing repeat questions during edits. Improve dependency-level reuse in task 15/28. No exact dates/deadline calculation or country-code validation. Country fields are text only pending data import. Family statuses grouped by relationship, not linked to specific individuals; education grouped into current/completed, not all individual programmes. Additional detailed records require manual review; no legal inference.
## Executed tests
- first question: PASS
- seven goals: PASS
- visitor short path: PASS
- visitor no education or investment: PASS
- unknown risk not no: PASS
- urgent stops ordinary questionnaire: PASS
- critical prompt: PASS
- multiple education contexts: PASS
- graduate facts preserved: PASS
- no redundant study question for current student: PASS
- family contexts distinct: PASS
- child multiple statuses allowed: PASS
- change prunes later dependent answers: PASS
- change preserves earlier answers: PASS
- next question recalculated: PASS
- same answer preserves later answers: PASS
- reject mixed unknown: PASS
- reject invalid enum: PASS
- multiple citizenship text preserved: PASS
- no false legal labels: PASS
- completion: PASS
- no loop: PASS
22 pure-function checks executed in development tool with the same factory and registry data. Reproducible Node suite: node navigator-lab/questions/question-engine.test.js. Prior goals suite not executed. Browser DOM, mobile and assistive-technology QA pending; do not claim browser tested.
## Scenario lengths (synthetic answers)
- Short visitor: 9
- Long-term citizenship screen, no special facts: 16
- Current removal problem: 8
- Current and completed education: 20
- Family with spouse and child: 24
Counts are actual engine simulations, not guaranteed maximum or actual user analytics. All omitted legal grounds remain unassessed, not excluded.
Next: task 15 rule-based screening/ranking behind release gate; task 12 legal audit remains open.
