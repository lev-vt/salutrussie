"use strict";
const assert=require("node:assert/strict");
const E=require("./route-engine.js");
const D=require("./route-data.js");
const ev=a=>E.evaluate(a);
const get=(a,id)=>ev(a).all.find(r=>r.id===id);
const cases=[
["study before general fallback",()=>ev({primaryGoal:"workStudy",goalDetail:"study",horizon:"citizenship",citizenships:"Nigeria"}).top[0]?.id==="rvpo.initial"],
["canonical count",()=>D.routes.length===130 && new Set(D.routes.map(r=>r.key)).size===130],
["all accessible",()=>ev({}).all.length===130],
["inactive",()=>D.routes.every(r=>!r.approved&&!r.executable)&&!D.sourceAuditEnabled&&!ev({}).releaseEnabled],
["no conclusions",()=>ev({citizenships:'France'}).all.every(r=>r.legalConclusion==='not_assessed')],
["France",()=>ev({citizenships:'France',primaryGoal:'settle'}).top.some(r=>r.id==='rvp.decree702')],
["Nigeria unknown",()=>get({citizenships:'Nigeria'},'rvp.decree702').state==='unassessed'],
["residence",()=>ev({citizenships:'Nigeria',permanentResidence:'Germany',primaryGoal:'settle'}).top.some(r=>r.id==='rvp.decree702')],
["dual",()=>ev({citizenships:'Nigeria, France',primaryGoal:'settle'}).top.some(r=>r.id==='rvp.decree702')],
["unknown token",()=>E.countryScreen('unknownland').unresolved.length===1],
["no substring",()=>!E.countryScreen('Franceville').codes.includes('FR')],
["direct before RVP",()=>ev({citizenships:'Kazakhstan',primaryGoal:'settle'}).all.findIndex(r=>r.id==='vnzh.kzmdua')<ev({citizenships:'Kazakhstan',primaryGoal:'settle'}).all.findIndex(r=>r.id==='rvp.kzmdua')],
["study prospective",()=>get({primaryGoal:'workStudy',goalDetail:'study'},'rvpo.initial').state==='future_option'],
["past honours",()=>get({primaryGoal:'citizenship',educationFacts:['completed'],'educationConditions:completed':['honours'],studyInterest:'no'},'vnzh.honours_degree').state==='reported_match'],
["canonical RVPO",()=>ev({}).all.filter(r=>r.id==='rvpo.to_vnzh'||r.id==='vnzh.after_rvpo').length===1],
["investment no exclusion",()=>get({primaryGoal:'businessInvestment',investmentBudget:'under15'},'vnzh.investor').state==='future_option'],
["urgent no promotion",()=>ev({citizenships:'France',riskScreen:'current'}).top.length===0],
["urgent retain",()=>ev({citizenships:'France',riskScreen:'current'}).remaining.some(r=>r.id==='rvp.decree702')],
["manual status",()=>ev({}).individualReview.some(r=>r.id==='rvp.military_existing')],
["unknown risk",()=>ev({riskScreen:'unknown'}).riskUnclear],
["future date",()=>get({citizenships:'France'},'rvp.decree702').repeatNote.includes('2027-02-01')],
["recompute family",()=>get({familyConnections:['none']},'rvp.marriage').state==='unassessed'],
["four max",()=>ev({primaryGoal:'citizenship',citizenships:'France, Kazakhstan',educationFacts:['completed'],'educationConditions:completed':['honours'],specialStatus:['883']}).top.length<=4]
];
for(const [name,fn] of cases){assert.ok(fn(),name);console.log("PASS",name)}
console.log(cases.length+" checks passed");
