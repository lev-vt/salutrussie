"use strict";
const assert=require("node:assert/strict");
const M=require("./roadmap-engine.js");
const E=require("./route-engine.js");
const scenarios=[
[
  {
    "a": {
      "primaryGoal": "settle",
      "citizenships": "France"
    },
    "id": "shared_values_repeat"
  },
  {
    "a": {
      "primaryGoal": "workStudy",
      "goalDetail": "study",
      "horizon": "citizenship",
      "citizenships": "Nigeria"
    },
    "id": "education"
  },
  {
    "a": {
      "primaryGoal": "settle",
      "citizenships": "Kazakhstan"
    },
    "id": "direct_vnzh.kzmdua"
  },
  {
    "a": {
      "primaryGoal": "citizenship",
      "currentStatus": "vnzh"
    },
    "id": "existing_vnzh_general"
  },
  {
    "a": {
      "primaryGoal": "settle",
      "riskScreen": "current"
    },
    "id": null
  }
]];
for(const {a,id} of scenarios){const p=M.build(a,E.evaluate(a));assert.equal(p.primary?.id||null,id);assert.equal(p.releaseEnabled,false);console.log("PASS",id)}

const alt=M.build({primaryGoal:"settle",citizenships:"France"},E.evaluate({primaryGoal:"settle",citizenships:"France"}));assert.ok(alt.alternatives.some(p=>p.id==="shared_values_vnzh"));console.log("PASS 702 transition alternative");
const onlyWork={primaryGoal:"citizenship"};const onlyWorkPlan=M.build(onlyWork,{all:[{id:"work.eaeu",en:"EAEU employment",ru:"ЕАЭС",state:"reported_match",relevance:90}]});assert.equal(onlyWorkPlan.primary,null);assert.equal(onlyWorkPlan.alternatives.length,1);console.log("PASS partial objective is not primary");
