"use strict";
// Product taxonomy only. No eligibility rules.
const NavigatorGoals=(()=>{
const GOALS=[
  {
    "id": "temporary",
    "en": "Live in Russia temporarily",
    "ru": "Временно пожить в России",
    "kind": "outcome",
    "outcome": "temporary"
  },
  {
    "id": "settle",
    "en": "Move to Russia permanently",
    "ru": "Переехать в Россию на постоянное место жительства",
    "kind": "outcome",
    "outcome": "settlement"
  },
  {
    "id": "citizenship",
    "en": "Obtain Russian citizenship",
    "ru": "Получить гражданство России",
    "kind": "outcome",
    "outcome": "citizenship"
  },
  {
    "id": "rvp",
    "en": "Obtain a temporary residence permit (RVP)",
    "ru": "Получить РВП",
    "kind": "outcome",
    "outcome": "temporary_residence"
  },
  {
    "id": "vnzh",
    "en": "Obtain a permanent residence permit (VNZh)",
    "ru": "Получить ВНЖ",
    "kind": "outcome",
    "outcome": "permanent_residence"
  },
  {
    "id": "work",
    "en": "Work in Russia",
    "ru": "Работать в России",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "study",
    "en": "Study in Russia",
    "ru": "Учиться в России",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "business",
    "en": "Start or run a business in Russia",
    "ru": "Открыть или вести бизнес в России",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "investment",
    "en": "Invest in Russia",
    "ru": "Инвестировать в Россию",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "family",
    "en": "Join my family in Russia",
    "ru": "Переехать к семье в России",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "visit",
    "en": "Visit Russia for tourism or personal reasons",
    "ru": "Посетить Россию с туристической или личной целью",
    "kind": "activity",
    "outcome": null
  },
  {
    "id": "status",
    "en": "Extend, change or resolve my current immigration status",
    "ru": "Продлить, изменить или урегулировать миграционный статус",
    "kind": "status",
    "outcome": null
  },
  {
    "id": "unsure",
    "en": "Explore my options — I am not sure yet",
    "ru": "Изучить варианты — пока не определился",
    "kind": "explore",
    "outcome": null
  }
];
const HORIZONS=[
  [
    "short",
    "A short visit / a few weeks",
    "Короткая поездка / несколько недель"
  ],
  [
    "year",
    "Several months to about a year",
    "Несколько месяцев — около года"
  ],
  [
    "multi",
    "Several years, without a permanent decision",
    "Несколько лет, без решения о постоянном переезде"
  ],
  [
    "settle",
    "Permanent settlement",
    "Постоянное проживание"
  ],
  [
    "citizenship",
    "Russian citizenship eventually",
    "В перспективе гражданство России"
  ],
  [
    "unknown",
    "I have not decided",
    "Пока не решил"
  ]
];
const STATUS_INTENTS=[
  [
    "extend",
    "Extend my current stay or permit"
  ],
  [
    "switch",
    "Change to a different immigration status"
  ],
  [
    "restore",
    "Resolve an expired document or possible violation"
  ],
  [
    "challenge",
    "Challenge a refusal, entry ban or removal decision"
  ],
  [
    "unknown",
    "Other / not sure"
  ]
];
function goalInfo(id){return GOALS.find(g=>g.id===id)||null}
function needsHorizon(a){let g=goalInfo(a.goal);return !!g&&(g.kind==="activity"||g.kind==="explore"||a.goal==="temporary")}
function effectiveOutcome(a){let g=goalInfo(a.goal);if(!g)return "unknown";if(g.kind==="status")return "status_review";if(g.outcome&&a.goal!=="temporary")return g.outcome;if(a.horizon==="citizenship")return "citizenship";if(a.horizon==="settle")return "settlement";if(a.horizon==="multi")return "multi_year";if(["short","year"].includes(a.horizon))return "temporary";return g.outcome||"unknown"}
function longTerm(a){return ["settlement","citizenship","temporary_residence","permanent_residence","multi_year","unknown"].includes(effectiveOutcome(a))}
function needsPreference(a,id){if(!a.goal||a.goal==="status")return false;if(id==="study")return a.goal==="study"||longTerm(a);if(id==="work")return a.goal==="work"||longTerm(a);if(id==="business")return ["business","investment"].includes(a.goal)||longTerm(a);return false}
function topicsFor(a){const out=effectiveOutcome(a), t=[["Entry and current status","Review the legal basis for entering or staying in Russia."]];if(a.goal==="status"){t.push(["Individual status review","Review current documents, possible restrictions and deadlines with a lawyer."]);return t}if(!a.goal)return t;if(longTerm(a)||a.goal==="family")t.push(["Residence and family grounds","Check potential legal grounds, family circumstances and prerequisites."]);if(out==="citizenship")t.push(["Citizenship pathways","Review eligibility and stages separately."]);if(a.study==="yes"||a.goal==="study")t.push(["Education","Review study-related migration options."]);if(a.work==="yes"||a.goal==="work")t.push(["Employment","Review work-related migration options."]);if(a.business==="yes"||["business","investment"].includes(a.goal))t.push(["Business and investment","Review relevant investment and business requirements."]);if(a.goal==="visit"||out==="temporary")t.push(["Shorter stay options","Explore entry and permitted duration; no eligibility finding yet."]);return t}
function pruneAnswers(a,changed,previous){if(changed==="goal"&&previous!==a.goal){delete a.horizon;delete a.statusIntent}if(!needsHorizon(a))delete a.horizon;if(a.goal!=="status")delete a.statusIntent;if(a.location!=="yes")delete a.status;for(const id of ["study","work","business"])if(!needsPreference(a,id))delete a[id];return a}
return {GOALS,HORIZONS,STATUS_INTENTS,goalInfo,needsHorizon,effectiveOutcome,longTerm,needsPreference,topicsFor,pruneAnswers};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorGoals;
