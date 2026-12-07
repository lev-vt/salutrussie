"use strict";
const assert=require("node:assert/strict");
const A=require("./source-audit.json").targetedAudits.law314_20261207;
const R=require("./risk-registry.json"),C=require("./citizenship-registry.json"),D=require("../questions/route-data.js");
assert.equal(A.approval,false);assert.equal(A.releaseEnabled,false);assert.equal(D.releaseEnabled,false);
assert.equal(A.effectiveFrom,"2027-02-01");assert.equal(A.sources.law314.officialTextOpened,false);
assert.equal(A.documents.format,"paper");assert.equal(A.documents.maxAgeCalendarMonths,3);assert.equal(A.documents.ageMinimumInclusive,14);
assert.deepEqual(A.documents.appliesTo,["rvp","rvpo","vnzh"]);assert.equal(A.documents.notCitizenshipChecklist,true);
assert.equal(A.documents.exceptions.length,5);assert.equal(A.documents.exceptions.find(x=>x.id==="previously_submitted").handling,"manual_review_not_automatic_waiver");
assert.equal(A.documents.ukraineTransition.waivedIssuerOnly,"UA");assert.equal(A.documents.ukraineTransition.durationYears,2);assert.equal(A.documents.ukraineTransition.otherIssuersStillReview,true);
assert.deepEqual(A.adverse.residence.retainedProtectionException.coversSubparagraphs,[5,6]);
assert.equal(A.adverse.citizenship.residenceProtectionExceptionNotImported,true);
assert.equal(A.adverse.citizenship.notRevocationOfAcquiredCitizenship,true);
assert.equal(A.adverse.noAutomaticRefusal,true);
assert.equal(A.transitions.existingResidents.onlyNewSubparagraph6,true);
assert.equal(A.transitions.existingResidents.notDateOfOffence,true);
assert.equal(A.transitions.existingResidents.newApplicationSeparateReview,true);
for(const o of [R.substantiveOverlays.find(x=>x.id==="risk.future_314_feb"),C.overlays.find(x=>x.id==="future314")]){assert.equal(o.approved,false);assert.equal(o.executable,false);assert.equal(o.effectiveFrom,A.effectiveFrom);assert.ok(o.auditRef.endsWith("law314_20261207"));}
// Synthetic fixtures only. Not a public deadline, exemption or legal-eligibility engine.
function documentPlanning(a){
 if(!a.filed||!a.status||a.age===undefined)return "manual_review";
 if(!A.documents.appliesTo.includes(a.status))return "separate_procedure";
 if(a.filed<A.effectiveFrom)return "filing_date_law_review";
 if(a.age<14)return "age_exception_review";
 if(a.protection==="retained")return "protection_exception_review";
 if(a.protection==="unknown"||a.specialService||a.priorCertificate)return "private_review";
 if(a.nationalities===undefined||a.residence===undefined)return "manual_review";
 if(a.stateless&&!a.issuer)return "manual_review";
 const all=[...new Set([...a.nationalities,...a.residence,...(a.stateless?[a.issuer]:[])])].sort();
 if(!all.length)return "manual_review";
 if(a.filed==="2029-02-01"&&all.includes("UA"))return "sunset_boundary_review";
 if(a.filed<"2029-02-01"&&[...a.nationalities,...a.residence].includes("UA"))return all.filter(x=>x!=="UA").join(",")||"UA_issuer_exception_review";
 return all.join(",");
}
const base={filed:"2027-02-01",status:"rvp",age:30,nationalities:["FR"],residence:[]};
const docCases=[
 [{}, "FR"],
 [{status:"rvpo"},"FR"],
 [{status:"vnzh"},"FR"],
 [{status:"citizenship"},"separate_procedure"],
 [{filed:"2027-01-31"},"filing_date_law_review"],
 [{age:13},"age_exception_review"],
 [{age:14},"FR"],
 [{age:undefined},"manual_review"],
 [{nationalities:["FR","CA"],residence:["DE"]},"CA,DE,FR"],
 [{nationalities:["FR","FR"],residence:["FR","DE","DE"]},"DE,FR"],
 [{residence:undefined},"manual_review"],
 [{nationalities:undefined},"manual_review"],
 [{nationalities:[],stateless:true,issuer:"DE"},"DE"],
 [{nationalities:[],stateless:true},"manual_review"],
 [{protection:"retained"},"protection_exception_review"],
 [{protection:"lost"},"FR"],
 [{protection:"unknown"},"private_review"],
 [{specialService:true},"private_review"],
 [{priorCertificate:true},"private_review"],
 [{nationalities:["UA","CA"],residence:["DE"]},"CA,DE"],
 [{nationalities:["UA"]},"UA_issuer_exception_review"],
 [{residence:["UA","DE"]},"DE,FR"],
 [{nationalities:["UA"],filed:"2029-02-01"},"sunset_boundary_review"],
 [{nationalities:["UA"],filed:"2029-02-02"},"UA"],
 [{filed:undefined},"manual_review"]
];
for(const [a,expected] of docCases)assert.equal(documentPlanning({...base,...a}),expected,JSON.stringify(a));
function filingTransition({status,actualDate,channel}){
 if(!actualDate)return "manual_review";
 if(actualDate>=A.effectiveFrom)return "new_law_review";
 if(status==="citizenship")return channel==="MVD"?"filing_date_law_review":"consular_citizenship_review";
 if(A.documents.appliesTo.includes(status)&&["MVD","authorized_consulate"].includes(channel))return "filing_date_law_review";
 return "manual_review";
}
for(const [status,actualDate,channel,expected] of [
 ["rvp","2027-01-31","MVD","filing_date_law_review"],
 ["rvpo","2027-01-31","MVD","filing_date_law_review"],
 ["vnzh","2027-01-31","authorized_consulate","filing_date_law_review"],
 ["vnzh","2027-01-31","appointment","manual_review"],
 ["citizenship","2027-01-31","MVD","filing_date_law_review"],
 ["citizenship","2027-01-31","authorized_consulate","consular_citizenship_review"],
 ["rvp","2027-02-01","MVD","new_law_review"],
 ["rvp",null,"MVD","manual_review"]
])assert.equal(filingTransition({status,actualDate,channel}),expected);
function existingResidentTransition({residentOnEffectiveDate,judgmentFinalDate}){
 if(residentOnEffectiveDate!==true||!judgmentFinalDate)return "manual_review";
 if(judgmentFinalDate<A.effectiveFrom)return "previous_rule_review";
 if(judgmentFinalDate===A.effectiveFrom)return "boundary_review";
 return "new_subparagraph6_review";
}
for(const [residentOnEffectiveDate,judgmentFinalDate,expected] of [
 [true,"2027-01-31","previous_rule_review"],[true,"2027-02-01","boundary_review"],[true,"2027-02-02","new_subparagraph6_review"],[false,"2027-02-02","manual_review"],[true,null,"manual_review"],[null,"2027-02-02","manual_review"]
])assert.equal(existingResidentTransition({residentOnEffectiveDate,judgmentFinalDate}),expected);
console.log("314-FZ audit fixtures passed; no actual eligibility, criminal-law decision or certificate exemption approved");
