"use strict";
const assert=require("node:assert/strict"),I=require("./i18n.js"),Q=require("../questions/question-data.js"),D=require("../questions/route-data.js");
assert.equal(I.locale("fr"),"fr");assert.equal(I.locale("de"),"de");assert.equal(I.locale("es"),"en");assert.equal(I.translate("en","Find your path to Russia"),"Find your path to Russia");assert.equal(I.translate("ru","Find your path to Russia"),"Найдите свой путь в Россию");assert.equal(I.translate("ru","Question 3"),"Вопрос 3");for(const q of Q){assert.ok(I.question("ru",q));assert.ok(I.hint("ru",q));}for(const r of D.routes)assert.equal(I.route("ru",r.id,r.en),r.id==="rvp.direct_vnzh"?"Проверить основания для прямого получения ВНЖ":r.ru);console.log("Russian localization dictionary checks passed");

const R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),C=require("../questions/card-view.js"),S=require("../commerce/service-engine.js"),SD=require("../commerce/service-data.js");
const scenarios=[
  {
    "primaryGoal": "settle",
    "citizenships": "Франция"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Казахстан"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Беларусь"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Нигерия",
    "permanentResidence": "Германия"
  },
  {
    "primaryGoal": "citizenship",
    "currentStatus": "vnzh",
    "citizenships": "Франция"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvp",
    "citizenships": "Индия"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvpo",
    "citizenships": "Нигерия"
  },
  {
    "primaryGoal": "workStudy",
    "goalDetail": "study",
    "horizon": "citizenship",
    "citizenships": "Нигерия"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "investment",
    "horizon": "multi",
    "investmentFacts": [
      "invest"
    ],
    "citizenships": "Индия"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "business",
    "investmentFacts": [
      "own"
    ]
  },
  {
    "primaryGoal": "temporary",
    "goalDetail": "visit",
    "horizon": "short",
    "citizenships": "Франция"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "current",
    "citizenships": "Франция"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "past",
    "citizenships": "Франция"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Россия, Франция",
    "ageBand": "14_17"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Нигерия",
    "educationFacts": [
      "completed"
    ],
    "educationConditions:completed": [
      "rvpo",
      "honours"
    ]
  },
  {
    "primaryGoal": "settle",
    "familyStatus:spouse": [
      "russian"
    ],
    "commonChild": "yes"
  },
  {
    "primaryGoal": "settle",
    "familyStatus:parent": [
      "russian"
    ]
  },
  {
    "primaryGoal": "settle",
    "specialStatus": [
      "883"
    ],
    "achievements": "yes"
  },
  {
    "primaryGoal": "unsure",
    "citizenships": "unknown"
  }
];
function translated(s){if(s)assert.match(I.translate("ru",s),/[а-яё]/i,s);}
for(const c of Object.values(SD.catalog))translated(c.description);
for(const a of scenarios){const r=R.evaluate(a),m=M.build(a,r),v=V.build(a,r,m),c=C.build(r,a),s=S.build(a,r,m,"ru");for(const z of r.all){translated(z.reason);translated(z.pending);translated(z.repeatNote);}for(const z of [m.primary,...m.alternatives].filter(Boolean)){assert.ok(z.ru);for(const t of z.steps){assert.ok(t.ru);translated(t.detail)}}for(const t of m.nextActions)translated(t.detail);translated(v.heading);translated(v.notice);translated(c.message);for(const g of c.groups)translated(g.label);for(const x of s.cards){translated(x.description);translated(x.reason);assert.ok(x.href.startsWith("../v3/ru/"));}translated(s.notice);translated(s.contactLabel);}
console.log("Russian detailed copy scenario checks passed");

const FR=require("./fr.js"),GG=require("../goals.js");for(const q of Q){assert.equal(I.question("fr",q),FR.questions[q.id]);assert.ok(I.hint("fr",q));for(const o of q.options){assert.ok(FR.options[o.en]);assert.equal(I.option("fr",o),FR.options[o.en]);}}for(const g of GG.PRIMARY_GOALS){assert.ok(FR.options[g.en]);for(const d of g.details)assert.ok(FR.options[d[1]]);}for(const h of GG.HORIZONS)assert.ok(FR.options[h[1]]);for(const r of D.routes){assert.ok(FR.titles[r.id]);assert.equal(I.route("fr",r.id,r.en),FR.titles[r.id]);}assert.equal(I.translate("fr","Alternative strategies (3)"),"Stratégies alternatives (3)");

const frenchProfiles=[
  {
    "primaryGoal": "settle",
    "citizenships": "France"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Kazakhstan"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Biélorussie"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Nigeria",
    "permanentResidence": "Allemagne"
  },
  {
    "primaryGoal": "citizenship",
    "currentStatus": "vnzh",
    "citizenships": "France"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvp",
    "citizenships": "Inde"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvpo",
    "citizenships": "Nigeria"
  },
  {
    "primaryGoal": "workStudy",
    "goalDetail": "study",
    "horizon": "citizenship",
    "citizenships": "Nigeria"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "investment",
    "horizon": "multi",
    "investmentFacts": [
      "invest"
    ],
    "citizenships": "Inde"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "business",
    "investmentFacts": [
      "own"
    ]
  },
  {
    "primaryGoal": "temporary",
    "goalDetail": "visit",
    "horizon": "short",
    "citizenships": "France"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "current",
    "citizenships": "France"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "past",
    "citizenships": "France"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Russie, France",
    "ageBand": "14_17"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Nigeria",
    "educationFacts": [
      "completed"
    ],
    "educationConditions:completed": [
      "rvpo",
      "honours"
    ]
  },
  {
    "primaryGoal": "settle",
    "familyStatus:spouse": [
      "russian"
    ],
    "commonChild": "yes"
  },
  {
    "primaryGoal": "settle",
    "familyStatus:parent": [
      "russian"
    ]
  },
  {
    "primaryGoal": "settle",
    "specialStatus": [
      "883"
    ],
    "achievements": "yes"
  },
  {
    "primaryGoal": "unsure",
    "citizenships": "unknown"
  }
];
function translatedFR(s){if(s)assert.ok(I.translate("fr",s)!==s||Object.hasOwn(FR.strings,s)||Object.hasOwn(FR.options,s),s);}
for(const c of Object.values(SD.catalog)){translatedFR(c.en);translatedFR(c.description);}for(const a of frenchProfiles){const r=R.evaluate(a),m=M.build(a,r),v=V.build(a,r,m),c=C.build(r,a),s=S.build(a,r,m,"fr");for(const z of r.all){translatedFR(z.reason);translatedFR(z.pending);translatedFR(z.repeatNote);}for(const z of [m.primary,...m.alternatives].filter(Boolean)){assert.notEqual(I.plan("fr",{title:z.en},z),z.en);for(const t of z.steps){translatedFR(t.en);translatedFR(t.detail);}}for(const t of m.nextActions){translatedFR(t.en);translatedFR(t.detail);}translatedFR(v.heading);translatedFR(v.notice);translatedFR(c.message);for(const g of c.groups)translatedFR(g.label);for(const x of s.cards){translatedFR(x.description);translatedFR(x.reason);assert.ok(x.href.startsWith("../v3/fr/"));}translatedFR(s.notice);translatedFR(s.contactLabel);}
console.log("French detailed copy checks passed");

const DE=require("./de.js");for(const q of Q){assert.equal(I.question("de",q),DE.questions[q.id]);assert.ok(I.hint("de",q));for(const o of q.options){assert.ok(DE.options[o.en]);assert.equal(I.option("de",o),DE.options[o.en]);}}for(const g of GG.PRIMARY_GOALS){assert.ok(DE.options[g.en]);for(const d of g.details)assert.ok(DE.options[d[1]]);}for(const h of GG.HORIZONS)assert.ok(DE.options[h[1]]);for(const r of D.routes){assert.ok(DE.titles[r.id]);assert.equal(I.route("de",r.id,r.en),DE.titles[r.id]);}assert.equal(I.translate("de","Alternative strategies (3)"),"Alternative Strategien (3)");

const germanProfiles=[
  {
    "primaryGoal": "settle",
    "citizenships": "Deutschland"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Kasachstan"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Belarus"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Nigeria",
    "permanentResidence": "Deutschland"
  },
  {
    "primaryGoal": "citizenship",
    "currentStatus": "vnzh",
    "citizenships": "Deutschland"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvp",
    "citizenships": "Indien"
  },
  {
    "primaryGoal": "settle",
    "currentStatus": "rvpo",
    "citizenships": "Nigeria"
  },
  {
    "primaryGoal": "workStudy",
    "goalDetail": "study",
    "horizon": "citizenship",
    "citizenships": "Nigeria"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "investment",
    "horizon": "multi",
    "investmentFacts": [
      "invest"
    ],
    "citizenships": "Indien"
  },
  {
    "primaryGoal": "businessInvestment",
    "goalDetail": "business",
    "investmentFacts": [
      "own"
    ]
  },
  {
    "primaryGoal": "temporary",
    "goalDetail": "visit",
    "horizon": "short",
    "citizenships": "Deutschland"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "current",
    "citizenships": "Deutschland"
  },
  {
    "primaryGoal": "settle",
    "riskScreen": "past",
    "citizenships": "Deutschland"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Russland, Deutschland",
    "ageBand": "14_17"
  },
  {
    "primaryGoal": "settle",
    "citizenships": "Nigeria",
    "educationFacts": [
      "completed"
    ],
    "educationConditions:completed": [
      "rvpo",
      "honours"
    ]
  },
  {
    "primaryGoal": "settle",
    "familyStatus:spouse": [
      "russian"
    ],
    "commonChild": "yes"
  },
  {
    "primaryGoal": "settle",
    "familyStatus:parent": [
      "russian"
    ]
  },
  {
    "primaryGoal": "settle",
    "specialStatus": [
      "883"
    ],
    "achievements": "yes"
  },
  {
    "primaryGoal": "unsure",
    "citizenships": "unknown"
  }
];
function translatedDE(s){if(s)assert.ok(I.translate("de",s)!==s||Object.hasOwn(DE.strings,s)||Object.hasOwn(DE.options,s),s);}
for(const c of Object.values(SD.catalog)){translatedDE(c.en);translatedDE(c.description);}for(const a of germanProfiles){const r=R.evaluate(a),m=M.build(a,r),v=V.build(a,r,m),c=C.build(r,a),s=S.build(a,r,m,"de");for(const z of r.all){translatedDE(z.reason);translatedDE(z.pending);translatedDE(z.repeatNote);}for(const z of [m.primary,...m.alternatives].filter(Boolean)){assert.notEqual(I.plan("de",{title:z.en},z),z.en);for(const t of z.steps){translatedDE(t.en);translatedDE(t.detail);}}for(const t of m.nextActions){translatedDE(t.en);translatedDE(t.detail);}translatedDE(v.heading);translatedDE(v.notice);translatedDE(c.message);for(const g of c.groups)translatedDE(g.label);for(const x of s.cards){translatedDE(x.description);translatedDE(x.reason);assert.ok(x.href.startsWith("../v3/de/"));}translatedDE(s.notice);translatedDE(s.contactLabel);}
console.log("German detailed copy checks passed");
