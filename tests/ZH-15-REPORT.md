# ZH 15 — browser review, 2026-12-07

- Branch: zh-development. Input commit for responsive matrix: b94db0447b1cc151cd49f79d0fc69c772f2a9793.
- GitHub Actions run 47839891039: all eight jobs and their browser check steps succeeded. 325 routes per configuration; 2,600 route checks total, 40 legacy ES functional groups, no reported failures. Matrix: Chromium 320/390/768/1024/1440, WebKit 390/1440, Firefox 1440. All non-indexable builds passed validation.
- Report source: https://github.com/lev-vt/salutrussie/actions/runs/47839891039
- Separate Chinese release interactions: tests/check_zh_release_interactions.py, workflow .github/workflows/zh-release-interactions.yml, commit c63daf1968d9dd66a75546a57ada7db99012a52a, run https://github.com/lev-vt/salutrussie/actions/runs/47840324600. Three engines, six scenario groups per engine; results not yet confirmed at the time of this note.
- No deployment, external messages, or indexing enabled. Engine-level tests are not physical-device Safari tests or visual screenshot review. Chinese visual/font review, interaction results, and any corrections remain before release.
