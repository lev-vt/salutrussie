"use strict";
const assert=require("node:assert/strict");
const {GOALS,goalInfo,needsHorizon,effectiveOutcome,longTerm,needsPreference,topicsFor,pruneAnswers}=require("./goals.js");
const cases=[
["unique ids",()=>new Set(GOALS.map(x=>x.id)).size===GOALS.length],
["all bilingual",()=>GOALS.every(x=>x.en&&x.ru)],
["permanent",()=>effectiveOutcome({goal:"settle"})==="settlement"],
["citizenship",()=>effectiveOutcome({goal:"citizenship"})==="citizenship"],
["direct VNZh",()=>effectiveOutcome({goal:"vnzh"})==="permanent_residence"],
["direct RVP",()=>effectiveOutcome({goal:"rvp"})==="temporary_residence"],
["work requires horizon",()=>needsHorizon({goal:"work"})],
["citizenship skips horizon",()=>!needsHorizon({goal:"citizenship"})],
["business + citizenship",()=>effectiveOutcome({goal:"business",horizon:"citizenship"})==="citizenship"],
["study undecided",()=>effectiveOutcome({goal:"study",horizon:"unknown"})==="unknown"],
["investment no automatic status",()=>effectiveOutcome({goal:"investment"})==="unknown"],
["visit short",()=>effectiveOutcome({goal:"visit",horizon:"short"})==="temporary"],
["multi-year",()=>effectiveOutcome({goal:"family",horizon:"multi"})==="multi_year"],
["status review not routine",()=>topicsFor({goal:"status",statusIntent:"challenge",study:"yes"}).length===2],
["status skips preferences",()=>!needsPreference({goal:"status"},"work")],
["long term includes preferences",()=>["study","work","business"].every(k=>needsPreference({goal:"citizenship"},k))],
["temporary visit skips work",()=>!needsPreference({goal:"visit",horizon:"short"},"work")],
["work remains activity",()=>needsPreference({goal:"work",horizon:"year"},"work")],
["change clears horizon",()=>!Object.hasOwn(pruneAnswers({goal:"family",horizon:"citizenship"},"goal","work"),"horizon")],
["change clears status intent",()=>!Object.hasOwn(pruneAnswers({goal:"settle",statusIntent:"challenge"},"goal","status"),"statusIntent")],
["unknown location clears stale status",()=>!Object.hasOwn(pruneAnswers({goal:"settle",location:"unknown",status:"rvp"},"location","yes"),"status")],
["no fabricated route",()=>topicsFor({goal:"citizenship",citizenship:"France"}).every(x=>!x[0].includes("702"))],
["citizenship topic via work",()=>topicsFor({goal:"work",horizon:"citizenship"}).some(x=>x[0]==="Citizenship pathways")],
["investment topic separate",()=>topicsFor({goal:"investment",horizon:"year"}).some(x=>x[0]==="Business and investment")]
];
for(const [name,fn] of cases){assert.ok(fn(),name);console.log("PASS",name)}
console.log(cases.length+" checks passed");
