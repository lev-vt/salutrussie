# Task 09 — citizenship inventory (0.7)
As of 2026-12-06. 41 draft records (including grouped statutory alternatives, special/manual-review categories and non-admission procedures; not 41 independently verified statutory grounds). Sources and conditions in citizenship-registry.json. No legal eligibility engine.
## UX
Reuse age, citizenship(s), prior residence, family, origin, education and work. Ask about former Russian citizenship or documents only when relevant; check birth/recognition before admission. Ask family with one broad screen; expand only relevant branches. A Russian spouse alone is not art.16(2)(5); common child required. Separate qualification for VNZh and citizenship. Compare direct routes, then VNZh without waiting, then five-year fallback. No citizenship promise from 702 repeat RVP, investor VNZh or decree 883. For age 70+ or disability group I, art.15(3) waives language/history/law, not residence requirement. Treat decree 821 as scoped overlay, not blanket condition. Existing military/veteran statuses only manual review. Ask whether already acquired citizenship before requesting new status.
## Source updates
Decree 330 (15.05.2026) special Transnistria procedure; decree 867 (24.11.2026) updates decree 889; distinguish document waiver from admission grounds. Article 43 one-year transition not active for new applications. Future article 18 amendment effective 01.02.2027 pending detailed audit.
## Verification
- unique IDs: PASS
- eight article16(2) entries: PASS
- all source IDs resolved: PASS
- five-year general: PASS
- education independent: PASS
- Kazakh/Moldovan language preserved: PASS
- 821 scoped: PASS
- recognition distinct: PASS
- no automated eligibility: PASS
- 2026 special decree present: PASS
- expired article43 excluded from active routes: PASS
- all routes have facts: PASS
12 structural checks executed on generated data. Full legal source/exception audit, executable predicates and browser QA pending. Next task 10: visa, work and temporary stay.
