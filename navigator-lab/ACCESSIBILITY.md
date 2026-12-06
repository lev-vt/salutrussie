# Task 22 — responsive and accessibility refinements (0.20)
Improved narrow-layout reflow, field and button boundaries, visible focus, touch targets, mobile jump to pathway preview, heading levels, errors linked to controls, forced colors and reduced motion. Fixed result screen hiding launch on resume and restart clearing hidden input DOM. No production changes. No WCAG conformance claim.
## Static and contrast checks
- unique IDs: PASS
- DOM references resolve: PASS
- no zoom lock: PASS
- one H1 per screen: PASS
- hidden screens: PASS
- mobile preview jump: PASS
- error association: PASS
- restart clears hidden inputs: PASS
- finish hides launch: PASS
- touch controls: PASS
- reduced motion: PASS
- forced colors: PASS
- narrow reflow styles: PASS
- contrast sample pairs: PASS
- UI syntax parses: PASS
- roadmap nested array corrected: PASS
- body: 16.46:1 (target 4.5:1)
- muted: 6.63:1 (target 4.5:1)
- CTA: 8.37:1 (target 4.5:1)
- focus: 10.22:1 (target 3:1)
- control border: 4.25:1 (target 3:1)
- link: 8.24:1 (target 4.5:1)
Contrast checked only for these sampled pairs, not all rendered states. Initial saved JS test run: six suites passed in V8 with strict assertion adapter and Git-tree-backed fs.existsSync; roadmap suite had an accidental nested array in test fixtures. Corrected the fixture and reran the roadmap suite against unchanged actual route and roadmap engines: 13 assertions passed. All seven saved suites now pass across the two runs (268 assertions total, including 130 material-path checks). No Node or browser execution claimed. Chromium and Node installed in separate local environment, but network DNS prevents checkout of repository there; actual DOM/viewport, keyboard and assistive-technology testing deferred to task 28. No claim that 320/390/768/1440 layouts rendered successfully. Task 12/15 legal blockers remain. Next: task 23 design paid guide.

## Regression suite results
- goals: 46
- questionnaire: 32
- route: 23
- roadmap (after test fixture correction): 13
- materials: 138
- card view: 8
- result view: 8
Total: 268 passed assertions in V8 with adapters; not 268 independent scenarios. The changed browser UI was syntax-checked, not exercised in a DOM.
