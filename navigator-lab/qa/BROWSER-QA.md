# Task 28 — browser/mobile QA (0.26)
Local exact checkout attempted; DNS access to github.com unavailable in local environment. A branch-only CI workflow runs the existing Node test files and Playwright browser checks against the exact repository revision served over localhost. Uses the same Playwright pin (1.51.0) as existing site QA. No production dependencies or deployment, no secrets. Synthetic data only. Eight configurations: Chromium 320/390/768/1440, WebKit and Firefox 390/1440. Test keyboard start, required input, privacy validation, back/edit, short visit, urgent and education scenarios, reflow, no external calls before explicit navigation, storage/cookies, resource and JS errors, guide print output (Chromium). PDF artifacts and screenshots are synthetic and retained seven days. No real device or accessibility conformance claim. CI status/results must be recorded before claiming browser tests passed. File URLs not covered; use local HTTP server. No test of live site or third party. Task 28 remains partial until successful execution and review.

## Verified run: 6 December 2026
- Run: https://github.com/lev-vt/salutrussie/actions/runs/47684466689
- Tested revision: 58e2f50537357edf0ff2fac39116e44177c5cb25
- Node.js: 12/12 test files passed.
- Browser jobs with verified successful reports: 8/8; 500 successful checks across configurations, not distinct scenarios.
- Chromium 320, 390, 768, 1440: 63/63 each; synthetic PDF generated in all four.
- Firefox 390 and 1440: 62/62 each.
- WebKit 1440: 62/62.
- WebKit 390: 62/62 passed.
- Screenshots and synthetic PDF outputs are available in CI artifacts for seven days; visual inspection of screenshot/PDF contents not performed. No real-device or live-site testing; additional scenarios, manual accessibility review and localization regression required.
