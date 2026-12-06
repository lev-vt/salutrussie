# Task 24 — payment architecture and synthetic server-domain lab (0.22)
No live checkout, no provider chosen, no real payments, no approved price, no actual PDF issuance. Implemented an isolated CommonJS server-domain simulation using synthetic profiles and a fake provider. It is not a network server or production security implementation. The fixture price (12345 minor units) is arbitrary test data only. Production checkout and legal gates are disabled in payment-contract.json and unchanged in guide/ UI.
## Proposed order flow
1. Confirm coherent strategy and legally approved saleable guide; obtain consent and display final offer/price. Server independently recomputes assessment and authorizes product from a versioned catalog.
2. Create unique order with fixed amount and currency in integer minor units, owner-bound idempotency key and provider payment reference. Provider-hosted checkout; no card data stored by SalutRussie.
3. Return redirect is informational only. Authenticate provider notification according to its actual contract, deduplicate and fetch authoritative payment status server-to-server. Match merchant, order, payment ID, amount and currency. No issue on pending, mismatch or ambiguous result.
4. Only verified paid order and current legal release gate can start generation. Retry generation safely, keep one artifact per order. On paid but not issuable, route to manual resolution/refund, not silent failure. Never collect money for unapproved guides.
5. Owner-authorized private delivery. Refund/dispute/cancellation reconciled; block new downloads when entitlement ends. Already saved PDF cannot be remotely revoked.
## Production decisions still open
No provider recommendation or foreign-card coverage claim without merchant-specific verification. Domestic and international payment availability must be assessed separately; cannot assume a Russian SBP link accepts international cards or provides API/webhooks. User's existing payment link is not copied into public repository. Pricing, currency, commercial terms, receipts, taxes, consumer rights and provider jurisdiction require approval and current legal verification. Use official provider documentation when selected.
## Security and durability
The prototype is synchronous and in memory; no concurrent or crash-safety guarantee. The fixture controls are test-only, never expose them via HTTP. Real integration requires durable order/payment/event tables, unique provider and idempotency keys, transactions/locks and outbox, authenticated webhook validation (specific provider), authenticated owner context, CSRF protections, replay/rate controls, secure storage, worker retries/reconciliation, receipt/refund support, audit logs without personal data, and no secret in public repository. Provider API errors/mismatches quarantine, alert and reconcile; production state machine needs explicit partial refund, chargeback, expired order and manual resolution policy. Do not copy fixture approval to production. No client data is stored in this lab.
## Checks
- default deny: PASS
- reject unapproved assessment: PASS
- reject client price: PASS
- reject client paid state: PASS
- reject nonfixture principal: PASS
- server fixture price: PASS
- idempotency: PASS
- owner-scoped idempotency: PASS
- unpaid issuance rejected: PASS
- unpaid download rejected: PASS
- forged event not payment: PASS
- amount mismatch: PASS
- currency mismatch: PASS
- order binding mismatch: PASS
- merchant mismatch: PASS
- verified payment: PASS
- cross owner denied: PASS
- paid not yet issued: PASS
- generation failure: PASS
- retry successful: PASS
- duplicate fulfillment idempotent: PASS
- authorized placeholder: PASS
- refund revokes access: PASS
- stale success cannot revive refund: PASS
- legal gate blocks after payment: PASS
- legal gate blocks order: PASS
- resume only after gate restored: PASS
- global switch revokes download: PASS
- dispute revokes access: PASS
- unknown order rejected: PASS
- pending after issuance blocks download: PASS
31 synthetic checks executed against exact generated factory in V8. Node suite included but not executed here. No actual provider API, webhook signatures, HTTP auth, concurrency, storage or delivery tested. Task 24 remains partial; task 25 may proceed with consultation/service routing without activating payments. Task 12/15 and legal/commercial gates remain open.

Final saved test source rerun in V8 with CommonJS/assertion adapters: 31 assertions passed. A previously confirmed payment that becomes pending/unknown now blocks delivery and enters manual review. This remains a synthetic model only.
