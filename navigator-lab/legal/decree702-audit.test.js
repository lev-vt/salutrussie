"use strict";
const assert=require("node:assert/strict");
const A=require("./source-audit.json").targetedAudits.decree702_20261207;
const R=require("./rvp-registry.json"),D=require("../questions/route-data.js");
const E=require("../questions/route-engine.js");
const route=R.routes.find(x=>x.id==="rvp.decree702");
const F=route.futureChanges[0];
assert.equal(A.approval,false);
assert.equal(A.releaseEnabled,false);
assert.equal(D.releaseEnabled,false);
assert.equal(route.approved,false);
assert.equal(route.executable,false);
assert.equal(F.approved,false);
assert.equal(F.executable,false);
assert.equal(A.countryList.entries.length,47);
assert.equal(new Set(A.countryList.entries).size,47);
assert.deepEqual(A.countryList.entries,R.decree702CountryList.codes);
assert.deepEqual(A.countryList.entries,D.sharedValuesCodes);
assert.equal(A.countryList.entries.includes("CN"),false);
assert.equal(A.countryList.entries.includes("TW"),true);
assert.equal(A.repeat.effectiveFrom,D.repeat702);
assert.equal(A.repeat.effectiveFrom,F.effectiveFrom);
assert.equal(A.repeat.priorPermitBasis,"decree702");
assert.equal(A.repeat.priorInvalidOnNewIssuance,true);
assert.equal(F.previousPermitInvalidatedOnNewIssuance,true);
assert.equal(A.repeat.explicitCountLimit,null);
assert.equal(A.repeat.guaranteedTotalYears,null);
assert.equal(F.guaranteedTotalYears,null);
assert.deepEqual(A.repeat.filingWindowMonthsBeforeExpiry,{earliest:6,latest:4});
assert.equal(F.filingWindowMonthsBeforeExpiry.boundariesInclusive,true);
assert.equal(A.sources.decree702.officialTextOpened,false);
assert.equal(A.sources.list2560.officialTextOpened,false);
assert.equal(A.sources.law314.officialTextOpened,false);
assert.equal(A.sources.dublin.officialTextOpened,true);
// Test-only reference for ordinary calendar dates. No browser deadline or legal eligibility logic.
function subtractOrdinaryMonths(iso,months){
 const [y,m,d]=iso.split("-").map(Number);
 const t=new Date(Date.UTC(y,m-1-months,d));
 if(t.getUTCDate()!==d)return null;
 return t.toISOString().slice(0,10);
}
function classifyFixture({expiry,filing,priorBasis}){
 if(!expiry||!filing||priorBasis==="unknown")return "manual_review";
 if(priorBasis!=="702")return "other_basis_review";
 if(filing<A.repeat.effectiveFrom)return "not_yet_effective";
 const first=subtractOrdinaryMonths(expiry,6),last=subtractOrdinaryMonths(expiry,4);
 if(!first||!last)return "manual_review_calendar_edge";
 if(filing<first)return "before_window";
 if(filing>last)return "after_window";
 return "within_window_only";
}
for(const f of A.repeat.dateCases)assert.equal(classifyFixture(f),f.expected,JSON.stringify(f));
for(const [a,expected] of [
 [{citizenships:"France"},"reported_match"],
 [{citizenships:"Nigeria",permanentResidence:"Germany"},"reported_match"],
 [{citizenships:"China"},"unassessed"],
 [{citizenships:"unknown"},"unassessed"]
]){
 const r=E.evaluate({primaryGoal:"settle",...a}).all.find(x=>x.id==="rvp.decree702");
 assert.equal(r.state,expected);
 assert.equal(r.approved,false);assert.equal(r.executable,false);assert.equal(r.legalConclusion,"not_assessed");
}
console.log("702 targeted audit fixtures passed; no production deadline calculation or eligibility approval");
