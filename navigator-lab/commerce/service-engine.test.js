"use strict";
const assert=require("node:assert/strict"),R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),S=require("./service-engine.js");
const scenarios={
  "fr": {
    "primaryGoal": "settle",
    "citizenships": "France",
    "location": "abroad"
  },
  "study": {
    "primaryGoal": "workStudy",
    "goalDetail": "study",
    "horizon": "citizenship",
    "citizenships": "Nigeria",
    "location": "abroad"
  },
  "kz": {
    "primaryGoal": "settle",
    "citizenships": "Kazakhstan",
    "location": "abroad"
  },
  "urgent": {
    "primaryGoal": "settle",
    "citizenships": "France",
    "riskScreen": "current"
  },
  "unsure": {
    "primaryGoal": "unsure",
    "citizenships": "France"
  },
  "invest": {
    "primaryGoal": "businessInvestment",
    "horizon": "multi",
    "citizenships": "India",
    "location": "abroad",
    "investmentFacts": [
      "invest"
    ]
  },
  "business": {
    "primaryGoal": "businessInvestment",
    "goalDetail": "business",
    "investmentFacts": [
      "own"
    ],
    "citizenships": "India"
  },
  "past": {
    "primaryGoal": "settle",
    "citizenships": "France",
    "riskScreen": "past"
  },
  "cit": {
    "primaryGoal": "citizenship",
    "currentStatus": "vnzh",
    "citizenships": "France"
  }
};
function run(a,lang){const s=R.evaluate(a);return S.build(a,s,M.build(a,s),lang)}
const expected={"fr":["comprehensive","702","visas"],"study":["strategy","students","visas"],"kz":["comprehensive","vnzh"],"urgent":["disputes"],"unsure":["strategy"],"invest":["strategy","invest","due"],"business":["strategy","business","visas"],"past":["strategy","disputes","702"],"cit":["strategy","citizenship"]};
for(const [k,a] of Object.entries(scenarios)){const v=run(a);assert.deepEqual(v.cards.map(x=>x.id),expected[k]);assert.equal(v.checkoutEnabled,false);assert.equal(v.bookingEnabled,false);assert.ok(v.cards.every(c=>c.price===null&&!/[?#]/.test(c.href)));}
console.log("Service routing integration checks passed");
