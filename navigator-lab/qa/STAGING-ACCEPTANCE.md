# 0.63 — local staging package and owner acceptance

No public deployment. The GitHub Actions unit job builds an isolated downloadable ZIP after passing the Node tests. The package uses the checked-out revision, includes 33 explicitly enumerated navigator runtime files and the existing v3 static snapshot (300 files at source review) so related pages and local assets resolve. No navigator tests, internal legal registries, payment lab, or client files in the package. Local Python server binds 127.0.0.1 only, no request logging, applies HTTP security headers to navigator pages. No production authorization. No host configuration changes.

## Owner acceptance (use invented profiles)
- Open Russian landing on desktop and phone-sized browser window; switch languages.
- French citizen abroad, long-term residence: compare 702 and alternatives.
- Kazakhstan citizen: compare direct VNZh.
- Current immigration issue/RKL: urgent review, no paid guide.
- Already accepted RVP application: pause new filing plan.
- Change an answer, go back, restart and clear; no old answers retained in visible UI.
- Check material and service navigation and Chinese English fallback.
- Review synthetic guide only, no actual checkout or individualized issuance.
- Identify any confusing questions, poor translations, excess text, incorrect advice or broken links.

Artifact is created in the existing isolated CI workflow, not published to a website. Browser QA still runs on branch; generated archive is not certified merely by creation. Production legal approval, host review, actual HTTP links, final localization and explicit release approval remain. Source archive fallback can be downloaded from GitHub and served from repository root with `python3 -m http.server 8765 --bind 127.0.0.1`; this fallback serves the whole checkout, so prefer the staging package.

Next 0.64: owner review and targeted corrections, then release acceptance decision. No deployment.

0.64: baseline 0.63 archive verified via completed CI; comparison-only/no-primary results now hide the planned guide offer. Updated package builder to 0.64. Owner acceptance remains pending. See PRACTICAL-REVIEW.md.

0.65: latest verified local archive is 0.64 (run 47874172488, artifact 16084361511; all nine jobs successful). Use this archive for owner review. See FREE-RELEASE-ACCEPTANCE.md for required decisions. No inferred approval.
