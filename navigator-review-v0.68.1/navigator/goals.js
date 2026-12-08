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

const PRIMARY_GOALS=[
  {
    "id": "temporary",
    "en": "Visit or live in Russia temporarily",
    "ru": "Посетить Россию или временно пожить в ней",
    "defaultGoal": "temporary",
    "details": [
      [
        "visit",
        "Visit for tourism or personal reasons",
        "Туризм или личная поездка"
      ],
      [
        "temporary",
        "Live in Russia for a while",
        "Пожить в России некоторое время"
      ],
      [
        "family",
        "Visit or join family",
        "Посетить семью или переехать к ней"
      ],
      [
        "unsure",
        "Not sure yet",
        "Пока не определился"
      ]
    ]
  },
  {
    "id": "settle",
    "en": "Move to Russia long-term or join family",
    "ru": "Переехать в Россию надолго или к семье",
    "defaultGoal": "settle",
    "details": [
      [
        "settle",
        "Move long-term — show me the options",
        "Переехать надолго — покажите варианты"
      ],
      [
        "family",
        "Join family in Russia",
        "Переехать к семье"
      ],
      [
        "rvp",
        "I specifically want a temporary residence permit (RVP)",
        "Мне нужно именно РВП"
      ],
      [
        "vnzh",
        "I specifically want a permanent residence permit (VNZh)",
        "Мне нужен именно ВНЖ"
      ]
    ]
  },
  {
    "id": "citizenship",
    "en": "Obtain Russian citizenship",
    "ru": "Получить российское гражданство",
    "defaultGoal": "citizenship",
    "details": []
  },
  {
    "id": "workStudy",
    "en": "Work or study in Russia",
    "ru": "Работать или учиться в России",
    "defaultGoal": "unsure",
    "details": [
      [
        "work",
        "Work",
        "Работать"
      ],
      [
        "study",
        "Study",
        "Учиться"
      ],
      [
        "both",
        "Both / either is possible",
        "Оба варианта возможны"
      ]
    ]
  },
  {
    "id": "businessInvestment",
    "en": "Start a business or invest",
    "ru": "Открыть бизнес или инвестировать",
    "defaultGoal": "unsure",
    "details": [
      [
        "business",
        "Start or run a business",
        "Открыть или вести бизнес"
      ],
      [
        "investment",
        "Invest",
        "Инвестировать"
      ],
      [
        "both",
        "Both / either is possible",
        "Оба варианта возможны"
      ]
    ]
  },
  {
    "id": "status",
    "en": "Resolve my immigration status",
    "ru": "Решить вопрос с миграционным статусом",
    "defaultGoal": "status",
    "details": []
  },
  {
    "id": "unsure",
    "en": "Explore my options",
    "ru": "Изучить возможности — пока не определился",
    "defaultGoal": "unsure",
    "details": []
  }
];
function primaryInfo(id){return PRIMARY_GOALS.find(g=>g.id===id)||null}
function detailChoices(a){return primaryInfo(a.primaryGoal)?.details||[]}
function needsDetail(a){return detailChoices(a).length>0}
function resolveAnswers(a){
 if(!a.primaryGoal)return {...a};
 const g=primaryInfo(a.primaryGoal);
 if(!g)return {...a,goal:undefined};
 const valid=g.details.some(d=>d[0]===a.goalDetail);
 let goal=valid?a.goalDetail:g.defaultGoal;
 if(goal==="both")goal="unsure";
 return {...a,goal};
}
function primaryOutcome(a){return effectiveOutcome(resolveAnswers(a))}
function primaryNeedsHorizon(a){return needsHorizon(resolveAnswers(a))}
function primaryNeedsPreference(a,id){
 const resolved=resolveAnswers(a);
 if(a.primaryGoal==="workStudy"&&a.goalDetail==="both"&&["work","study"].includes(id))return true;
 if(a.primaryGoal==="businessInvestment"&&a.goalDetail==="both"&&id==="business")return true;
 return needsPreference(resolved,id);
}
function primaryTopics(a){
 const r=resolveAnswers(a), t=topicsFor(r);
 if(a.primaryGoal==="workStudy"&&(!a.goalDetail||a.goalDetail==="both")){
  if(!t.some(x=>x[0]==="Education"))t.push(["Education","Review study-related migration options."]);
  if(!t.some(x=>x[0]==="Employment"))t.push(["Employment","Review work-related migration options."]);
 }
 if(a.primaryGoal==="businessInvestment"&&(!a.goalDetail||a.goalDetail==="both")&&!t.some(x=>x[0]==="Business and investment"))t.push(["Business and investment","Review relevant investment and business requirements."]);
 return t;
}
function prunePrimaryAnswers(a,changed,previous){
 if(changed==="primaryGoal"&&previous!==a.primaryGoal){delete a.goalDetail;delete a.horizon;delete a.statusIntent}
 if(changed==="goalDetail"&&previous!==a.goalDetail)delete a.horizon;
 if(!needsDetail(a)||!detailChoices(a).some(d=>d[0]===a.goalDetail))delete a.goalDetail;
 if(!primaryNeedsHorizon(a))delete a.horizon;
 if(resolveAnswers(a).goal!=="status")delete a.statusIntent;
 if(a.location!=="yes")delete a.status;
 for(const id of ["study","work","business"])if(!primaryNeedsPreference(a,id))delete a[id];
 return a;
}
return {GOALS,HORIZONS,STATUS_INTENTS,goalInfo,needsHorizon,effectiveOutcome,longTerm,needsPreference,topicsFor,pruneAnswers,PRIMARY_GOALS,primaryInfo,detailChoices,needsDetail,resolveAnswers,primaryOutcome,primaryNeedsHorizon,primaryNeedsPreference,primaryTopics,prunePrimaryAnswers};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorGoals;
