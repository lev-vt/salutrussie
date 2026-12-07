# Task 26 — privacy and security (0.24)
Source review: free questionnaire, result, related materials, service referrals, synthetic guide and payment lab. The existing v3 privacy page is expressly a draft, not in force. No change to v3. Free assessment uses memory only, no server collection, uploads, analytics or persistent storage by lab code. This does not imply anonymity: free text, nationality/status/family combinations and IP/logs can identify a person. Local processing does not automatically remove legal obligations. Use synthetic test data only.
## Implemented
Clear assessment at every stage; clear memory, draft, rendered results and inputs, hide wizard and return home. Attempt reset on pagehide and persisted pageshow; cannot guarantee browser/device forensic erasure. Common accidental contact/identifier patterns blocked at submission, not comprehensive DLP; free text can still contain identifying or sensitive details. Explicit warnings, no spellcheck/autofill hints (browser may ignore). Medical-specific risk choice removed from free questionnaire, underlying legal risk registry preserved; generic/private choices remain. Static privacy notice, no consent form pretending production approval. CSP meta restricts connections/forms/scripts/assets, referrer policy no-referrer; inline CSS allowed, actual hosting/file scheme behavior and header-level policy require browser QA. CSP meta cannot enforce frame-ancestors; production HTTP headers needed. Links remain explicit user navigation; external sites may process technical data.
## Legal review as of 2026-12-06 (targeted, not final opinion)
152-FZ: arts 5/6 purpose limitation/minimization and lawful basis, art 9 separate consent where relied upon (operator proves basis; written form where required), art 10 special categories and separate rules on convictions (do not assume ordinary consent suffices), art 16 automated legal decisions (navigator is not such a decision), art 18(5) Russian-citizen data localization: since 2025-07-01, covered collection operations using foreign databases prohibited subject to statutory exceptions; Russian hosting alone does not establish full compliance. Art 12 separate prior notification and transfer conditions, including changes 2026-07-26; verify country list and restrictions. Arts 18.1/19 organization/security, 22 notification before processing unless exception; check actual operator registration and purposes, do not assume exemption. Arts 14/20/21 rights, termination/destruction and incident process: assess statutory triggers for 24h initial / 72h investigation notification, not unconditional time promises. Source links in data-policy.json. Actual provider details, operative law at release, special 2027 amendments and exact retention/notice obligations require final legal review.
GDPR arts 3, 5, 6, 9/10, 12–22, 27, 28, 32–35, 44–49. Assess EU targeting/monitoring rather than passport nationality; free services also relevant, no assumption every foreign visitor triggers GDPR. If applicable document lawful bases, transparency, processor arrangements, representative requirement/exceptions, DPIA and rights; assess Chapter V for any qualifying transfer from an exporter, no automatic adequacy or consent workaround. Russian localization and EU transfer rules both considered. Verify ePrivacy/cookie rules if enabling analytics; currently disabled in lab.
## Proposed paid architecture (not implemented)
Default Russian infrastructure for assessment/order data subject to approval. Separate assessment, order, consent evidence (purpose/version/time/action), client file, technical logs and fiscal records. Minimal allowlisted snapshot only after explicit user action; no sensitive data in free snapshot or URLs, no raw answers to foreign analytics/AI/payment systems. Purpose-specific basis; separate consent if applicable, no bundled marketing. Define actual operator contact and verify processors, jurisdictions and cross-border transfer restrictions; reject unapproved recipients. Authenticated owner access, TLS, encryption at rest, restricted roles, separate secrets, audit logs with redaction, backups and deletion, no public repo storage, secure channel for documents. Define retention per purpose and statutory exception, deletion evidence and rights handling, incident response; no invented retention periods. Minors/representatives and third-party data handled separately, no names or documents in free form. Never collect payment before approved legal content and data governance. No production endpoints or provider selected.
## Checks
- existing question suite passes: PASS
- country list text allowed: PASS
- email blocked: PASS
- phone blocked: PASS
- document number blocked: PASS
- url blocked: PASS
- private answer allowed: PASS
- duration allowed: PASS
- date allowed: PASS
- medical detail option removed: PASS
- legal risk flag data untouched: PASS
- manual clear reachable: PASS
- clear hides wizard: PASS
- clear resets answers and display: PASS
- page lifecycle best effort: PASS
- DOM references valid: PASS
- script order: PASS
- no connection and form submission: PASS
- no referrer: PASS
- privacy notice linked: PASS
- no obvious network or persistent storage API in UI: PASS
- syntax: PASS
- production processing disabled: PASS
32 existing questionnaire assertions passed with V8 CommonJS/strict assertion adapters on modified engine, plus 23 targeted/static checks. No browser, network capture, penetration test or provider audit. Task 26 is a partial milestone: source-level improvements complete, production privacy/security readiness blocked. Next task 27 legal scenario QA. Tasks 12/15/24 remain open.

## 0.62 — source-level security hardening and staging plan
See STAGING-SECURITY.md. Expanded multilingual accidental identifier checks and added network-method/body, marker, storage and DOM-clear browser assertions. No deployment, no legal approval, host details and actual headers pending. Do not mistake source review for production security audit.
