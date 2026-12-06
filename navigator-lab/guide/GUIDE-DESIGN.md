# Task 23 — personalized paid guide design (0.21)
Implemented an isolated printable A4 HTML prototype with synthetic profiles, generated from the existing route, roadmap and result engines. No binary PDF generator or paid issuance is deployed. The sample print action uses the browser's print/save PDF function; actual pagination and visual PDF inspection remain pending. No client data is passed to the preview.

## Product scope
Free navigator remains useful: conditional options, summary, alternatives and general next steps. Proposed paid guide adds a verified per-stage documentary checklist with exceptions, authority and place of filing, application steps, deadlines and calculation triggers, itemized official fees and separately identified third-party/professional expenses, legal references and date/version, risk/obligation notes and individual alternatives. It is not simply a PDF copy of the free result. Pricing, automatic versus lawyer-reviewed tiers, refund and update policy are not approved.

The draft engine produces stage-specific **verification tasks**, not final lists. Any fee, authority, filing procedure or timing not verified remains null with explicit verification_required state. No fabricated zero, estimate or total. Source references are internal registry pointers, not verified citations. Urgent and undecided cases block routine guide preview. All legal and commercial issuance is hard-disabled. No upload, user data storage, checkout or API calls.

## Production contract (future tasks 24, 26, 27, 30)
Server receives a minimal consented assessment snapshot with stable version, selected strategy, legal rule version, locale and explicit unknowns. Do not store raw passport, medical/criminal or political information in the navigator. Recompute from approved rules on server; review route-specific evidence, law, official references, procedural details and applicable filing date. Require authoritative legal approval and a complete verified dataset before enabling sales for a strategy. Do not collect money where delivery cannot be assured. Server must verify payment with provider, match order/amount/currency, use idempotent fulfillment, enforce authorized download and avoid sending assessment data in URLs. Payment success alone must not bypass legal gate. Handle failures, refunds, updates and access policy; actual provider, prices, terms, retention and lawyer review model require approval. Generate final PDF server-side, test pagination/font embedding and accessible text, retain version and timestamp according to approved policy. No promise of approval or outcome.

## Executed integration checks
- French guide assembled: PASS
- education stages tailored: PASS
- direct VNZh no unnecessary RVP: PASS
- urgent blocked: PASS
- undecided blocked: PASS
- investment stage tailored: PASS
- no sale or issuance: PASS
- no fabricated fees: PASS
- no fabricated timeline or office: PASS
- all sources resolve: PASS
- all checklist items conditional: PASS
- profile allowlist: PASS
- alternative preserved: PASS
- sample explicitly dated and marked: PASS
- unknown country tracked: PASS
15 checks executed with exact saved route, roadmap and result engines in V8 and generated guide factory; no Node or browser run. Tests also saved in guide-engine.test.js. Sample preview uses fixed synthetic profiles. Task 23 design/prototype complete; actual verified paid guide, rendering, payment and release not complete. Task 12/15 remain open. Next task 24: server-side payment architecture and gated integration; don't activate live purchase until approval and secure delivery.
