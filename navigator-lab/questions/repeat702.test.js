"use strict";
const A=require("node:assert/strict"),E=require("./question-engine.js"),Q=require("./question-data.js"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),V=require("./result-view.js"),I=require("../i18n/i18n.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js");
const base={primaryGoal:"settle",citizenships:"France",location:"ru",riskScreen:"no_known",currentStatus:"rvp",statusDates:"2027-10-15"};
function complete(preset){let a={},seq=[];for(let i=0;i<100;i++){const q=E.nextQuestion(a);if(!q)return {a,seq};let v=preset[q.id];if(v===undefined)v=q.type==="multi"?[q.options.some(o=>o.id==="none")?"none":"unknown"]:q.type==="single"?q.options.find(o=>o.id==="unknown")?.id||q.options[0]?.id:"unknown";const x=E.edit(a,q.id,v);A.ok(x.ok,q.id+":"+x.reason);a=x.answers;seq.push(q.id)}throw Error("loop")}
const pre={...base,riskScreen:"no_known",goalDetail:"rvp",rvpBasis:"702",rvpPreference:"repeat",repeatFilingDate:"2027-05-15",ageBand:"18_64"};
const x=complete(pre);
for(const id of ["rvpBasis","rvpPreference","repeatFilingDate","statusDates"])A.ok(x.seq.includes(id),id);
A.equal(E.nextQuestion(x.a),null);
const other=complete({...pre,rvpBasis:"other"});A.ok(other.seq.includes("rvpBasis"));A.ok(!other.seq.includes("rvpPreference"));A.ok(!other.seq.includes("repeatFilingDate"));
const unknown=complete({...pre,rvpBasis:"unknown"});A.ok(!unknown.seq.includes("rvpPreference"));
const vnzh=complete({...pre,rvpPreference:"vnzh"});A.ok(!vnzh.seq.includes("repeatFilingDate"));
const urgent=complete({...pre,riskScreen:"current",riskTypes:["removal"],riskNotice:"yes"});A.ok(!urgent.seq.includes("rvpBasis"));
const visa=complete({...pre,currentStatus:"visa"});A.ok(!visa.seq.includes("rvpBasis"));
const edited=E.edit(x.a,"rvpBasis","other");A.ok(edited.ok);A.ok(!Object.hasOwn(edited.answers,"rvpPreference"));A.ok(!Object.hasOwn(edited.answers,"repeatFilingDate"));A.equal(edited.answers.statusDates,pre.statusDates);
const changedDate=E.edit(x.a,"statusDates","2027-11-15");A.ok(changedDate.ok);A.equal(E.nextQuestion(changedDate.answers).id,"repeatFilingDate");
const date=Q.find(q=>q.id==="repeatFilingDate");for(const v of ["2027-02-29","2027-13-01","2027-04-31"])A.equal(E.validate(date,v).ok,false);
for(const v of ["2028-02-29","2027-04-30","unknown","prefer_not"])A.ok(E.validate(date,v).ok,v);
const cases=[
 [{}, "existing_702_repeat",true],
 [{rvpPreference:"vnzh"},"existing_rvp",true],
 [{rvpPreference:"compare"},null,true],
 [{rvpBasis:"other"},"existing_rvp",false],
 [{rvpBasis:"unknown"},"existing_rvp",false],
 [{rvpBasis:undefined},"existing_rvp",false],
 [{citizenships:"China"},"existing_702_repeat",true],
 [{citizenships:"unknown"},"existing_702_repeat",true],
 [{repeatFilingDate:"2027-01-31"},null,true],
 [{repeatFilingDate:"2027-10-15"},null,true],
 [{repeatFilingDate:"2027-11-01"},null,true],
 [{repeatFilingDate:"unknown"},"existing_702_repeat",true],
 [{primaryGoal:"citizenship",goalDetail:undefined},"existing_rvp",true],
 [{goalDetail:"vnzh"},"existing_rvp",true],
 [{riskScreen:"current"},null,false],
 [{ageBand:"14_17"},null,false],
 [{citizenships:"Russia, France"},null,false]
];
for(const [delta,id,hasRepeat] of cases){
 const a={...pre,...delta},r=R.evaluate(a),m=M.build(a,r),v=V.build(a,r,m),plans=[m.primary,...m.alternatives].filter(Boolean);
 A.equal(m.primary?.id||null,id,JSON.stringify(delta));A.equal(plans.some(p=>p.id==="existing_702_repeat"),hasRepeat,JSON.stringify(delta));A.equal(v.releaseEnabled,false);A.equal(v.commercial.checkoutEnabled,false);A.equal(r.releaseEnabled,false);
 const repeat=plans.find(p=>p.id==="existing_702_repeat");
 if(repeat){A.ok(repeat.steps.some(s=>s.id==="repeat702"));A.ok(!repeat.steps.some(s=>["rvp","entry702"].includes(s.id)));A.equal(repeat.status,"conditional")}
 if(delta.rvpBasis==="other"||delta.rvpBasis==="unknown")A.equal(r.all.find(x=>x.id==="rvp.decree702").repeatNote,null);
 if(delta.rvpPreference==="compare"){A.equal(v.mode,"compare");A.equal(v.primary,null);A.ok(v.alternatives.some(p=>p.id==="existing_rvp"));}
 if(delta.repeatFilingDate&&delta.repeatFilingDate!=="unknown"){A.equal(repeat.alternativeGoal,true);A.ok(repeat.reviewNote);const shown=v.alternatives.find(p=>p.id===repeat.id);A.equal(shown.pending,repeat.reviewNote);A.equal(v.primary,null);A.equal(v.commercial.guideVisible,false);A.equal(m.nextActions[0].detail,repeat.reviewNote);A.ok(m.alternatives.some(p=>p.id==="existing_rvp"));A.equal(G.build({result:v,roadmap:m,screen:r}).previewAllowed,false);for(const lang of ["ru","fr","de","es","zh"])A.notEqual(I.translate(lang,shown.pending),shown.pending);}
}
const r=R.evaluate(pre),m=M.build(pre,r),v=V.build(pre,r,m),g=G.build({result:v,roadmap:m,screen:r});
A.equal(g.previewAllowed,true);A.equal(g.issuanceAllowed,false);A.equal(g.checkoutAllowed,false);A.ok(g.stages.every(s=>s.timing.value===null&&s.officialFee.amount===null));
const newQs=Q.filter(q=>["rvpBasis","rvpPreference","repeatFilingDate"].includes(q.id));A.equal(newQs.length,3);
for(const lang of ["en","ru","fr","de","es","zh"]){
 for(const q of newQs){A.ok(I.question(lang,q));A.ok(I.hint(lang,q));if(lang!=="en")A.notEqual(I.question(lang,q),q.en);for(const o of q.options){A.ok(I.option(lang,o));if(lang!=="en")A.notEqual(I.option(lang,o),o.en)}}
 const localized=L.localize(lang,g,m,v);
 for(const p of [m.primary,...m.alternatives].filter(Boolean)){const title=I.plan(lang,{title:p.en},p);A.ok(title);if(lang!=="en")A.notEqual(title,p.en);for(const s of p.steps){A.ok(I.translate(lang,s.en));A.ok(I.translate(lang,s.detail));if(lang!=="en"){A.notEqual(I.translate(lang,s.en),s.en);A.notEqual(I.translate(lang,s.detail),s.detail)}}}
 for(const [k,val] of v.profile.filter(([k])=>["Current RVP basis","Current permit expiry","Preferred next step","Planned repeat application date"].includes(k))){A.ok(I.translate(lang,k));if(lang!=="en")A.notEqual(I.translate(lang,k),k);A.ok(val)}
 A.equal(localized.issuanceAllowed,false);A.equal(localized.checkoutAllowed,false);A.ok(localized.stages.every(s=>s.timing.value===null&&s.officialFee.amount===null));
}
console.log("Existing RVP basis and repeat application conditional comparison checks passed");
