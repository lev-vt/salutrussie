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
