# Task 05 — Goal taxonomy and onboarding logic (0.3)

Product specification; not legal eligibility or legal advice. User-facing EN prototype; RU labels supplied for review. Goal IDs are stable and independent from translations. The initial screen remains unchanged.

## First question: What is your main goal? — seven public groups

| ID | English | Russian |
| --- | --- | --- |
| temporary | Visit or live in Russia temporarily | Посетить Россию или временно пожить в ней |
| settle | Move to Russia long-term or join family | Переехать в Россию надолго или к семье |
| citizenship | Obtain Russian citizenship | Получить российское гражданство |
| workStudy | Work or study in Russia | Работать или учиться в России |
| businessInvestment | Start a business or invest | Открыть бизнес или инвестировать |
| status | Resolve my immigration status | Решить вопрос с миграционным статусом |
| unsure | Explore my options | Изучить возможности — пока не определился |

The 13 original goal IDs below remain the internal taxonomy. Group-specific clarification is shown only when useful; work/study and business/investment retain a both/either choice. Citizenship and status review bypass redundant horizon questions. Long-term/family group includes explicit RVP and VNZh as optional specific intentions. Temporary group includes tourism, temporary living and family visit. The uncertainty option does not imply ineligibility.

## Internal taxonomy (not shown as 13 first-screen choices)

| ID | English | Russian | Type |
| --- | --- | --- | --- |
| temporary | Live in Russia temporarily | Временно пожить в России | outcome |
| settle | Move to Russia permanently | Переехать в Россию на постоянное место жительства | outcome |
| citizenship | Obtain Russian citizenship | Получить гражданство России | outcome |
| rvp | Obtain a temporary residence permit (RVP) | Получить РВП | outcome |
| vnzh | Obtain a permanent residence permit (VNZh) | Получить ВНЖ | outcome |
| work | Work in Russia | Работать в России | activity |
| study | Study in Russia | Учиться в России | activity |
| business | Start or run a business in Russia | Открыть или вести бизнес в России | activity |
| investment | Invest in Russia | Инвестировать в Россию | activity |
| family | Join my family in Russia | Переехать к семье в России | activity |
| visit | Visit Russia for tourism or personal reasons | Посетить Россию с туристической или личной целью | activity |
| status | Extend, change or resolve my current immigration status | Продлить, изменить или урегулировать миграционный статус | status |
| unsure | Explore my options — I am not sure yet | Изучить варианты — пока не определился | explore |

## Distinct dimensions

- Outcome: temporary stay, multi-year stay, settlement, citizenship, explicit RVP or VNZh, status review, undecided.
- Activity: work, study, business, investment, family, visit. An activity may be a goal in its own right and/or a means of achieving an immigration outcome; it does not confer any status.
- Horizon: ask after activity/explore/temporary intent, not after an explicit settlement, citizenship or permit goal. Preserve the selected main intent; derive the longer-term outcome separately.
- Status issue: extension, change, possible violation/expired document, challenge, or unknown. Do not rank routine immigration options in this branch; send to individual review where necessary.
- Facts (citizenship(s), residence, location, status) and preferences (study, work, business) are not legal findings. Unknown is not no. Legal eligibility remains unimplemented.
- Future refinement: additional independent dimensions include age, family circumstances, current legal deadlines, region, language, qualifications, resources, urgency, tolerance for relocation, and preference for direct VNZh vs intermediate RVP. Never infer these from goal alone.

## Illustrative paths (not eligibility conclusions)

| Input | Derived outcome | Follow-up |
| --- | --- | --- |
| France, citizenship | Citizenship | Explore all relevant residence/citizenship grounds, including 702 only after legal checks |
| Nigeria, study, eventual citizenship | Citizenship | Education as activity; compare other grounds too |
| Investment, about a year | Temporary | Investment activity, not automatic residence |
| Work, permanent settlement | Settlement | Employment and other pathways |
| Visit, short | Temporary | Entry and stay options |
| Status, challenge decision | Status review | Individual review, not routine route recommendation |

Question display uses a provisional total because later answers change the set of questions. Backtracking prunes no-longer-applicable fields and resets dependent horizon/status intent when the goal changes. Unchanged common facts are retained. The demo currently shows topic categories; it does not exclude legal routes or determine 702 eligibility. No storage, external submissions or payment.

## Test evidence

24/24 pure-function checks executed against the same function definitions used to generate goals.js in the development tool. Reproducible Node test: `node navigator-lab/goals.test.js`. Version 0.3 adds 22 regression checks for grouping, reachability, backtracking and topic handling. They are provided in goals.test.js; execution of these new checks and full browser/accessibility QA remain pending. Next task 06: RVP legal inventory with official sources and effective dates. Do not publish.

