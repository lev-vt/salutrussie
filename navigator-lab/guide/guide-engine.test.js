"use strict";
const assert=require("node:assert/strict"),D=require("../questions/route-data.js"),R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),G=require("./guide-engine.js"),S=require("./sample-data.js");
function run(a){const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap);return G.build({result,roadmap,screen})}
const s=Object.fromEntries(Object.entries(S).map(([k,a])=>[k,run(a)]));
assert.ok(s.fr.stages.some(x=>x.id==="repeat702"));assert.ok(s.study.stages.some(x=>x.id==="rvpo"));assert.ok(s.kz.stages.some(x=>x.id==="vnzh"));assert.ok(!s.kz.stages.some(x=>x.id==="rvp"));assert.equal(s.urgent.mode,"urgent_review");assert.equal(s.unsure.mode,"comparison_required");assert.ok(s.invest.stages.some(x=>x.id==="investment"));
for(const x of Object.values(s)){assert.equal(x.issuanceAllowed,false);assert.equal(x.checkoutAllowed,false);if(x.mode==="draft"){assert.equal(x.costSummary.officialTotal,null);assert.equal(x.missingRefs.length,0);assert.ok(x.stages.every(y=>y.officialFee.amount===null&&y.timing.value===null&&y.checklist.every(c=>c.status==="to_verify")));}}
console.log("Guide draft integration checks passed");
