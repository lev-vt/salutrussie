"use strict";
const assert=require("node:assert/strict"),V=require("./result-view.js"),R=require("./route-engine.js"),M=require("./roadmap-engine.js");
const run=a=>{const s=R.evaluate(a);return V.build(a,s,M.build(a,s))};
const a={primaryGoal:"settle",citizenships:"France",location:"abroad"},v=run(a);
assert.ok(v.primary);assert.equal(v.commercial.guideVisible,true);assert.ok(v.next.length<=2);assert.equal(v.releaseEnabled,false);assert.equal(v.commercial.checkoutEnabled,false);
const u=run({...a,riskScreen:"current"});assert.equal(u.primary,null);assert.equal(u.commercial.guideVisible,false);assert.ok(u.next.length);
const o=run({primaryGoal:"unsure",citizenships:"France"});assert.equal(o.primary,null);assert.equal(o.commercial.guideVisible,false);
console.log("Result integration checks passed");
