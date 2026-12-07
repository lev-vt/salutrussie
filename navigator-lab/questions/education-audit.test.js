"use strict";
const A=require("node:assert/strict"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),V=require("./result-view.js"),I=require("../i18n/i18n.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js"),D=require("./route-data.js");
const audit=require("../legal/source-audit.json").targetedAudits.education_20261207;
const edu={primaryGoal:"settle",citizenships:"Armenia",location:"abroad",educationFacts:["completed"],"educationProgram:completed":"vocational","educationConditions:completed":["state","accredited"],studyInterest:"no"};
const get=(a,id)=>R.evaluate(a).all.find(x=>x.id===id);
const plans=a=>{const m=M.build(a,R.evaluate(a));return [m.primary,...m.alternatives].filter(Boolean)};
A.equal(audit.routes.length,6);A.equal(audit.approval,false);A.equal(audit.releaseEnabled,false);A.equal(audit.implementation.newQuestions,0);
for(const c of audit.implementation.formerUSSRForeignCodes){A.ok(R.countryScreen(c).codes.includes(c));A.equal(get({...edu,citizenships:c},"rvp.ex_ussr_education").state,"reported_match",c)}
for(const [country,code] of [["Uzbekistan","UZ"],["Tajikistan","TJ"],["Turkmenistan","TM"],["Georgia","GE"],["Azerbaijan","AZ"]])A.ok(R.countryScreen(country).codes.includes(code),country);
A.equal(get({...edu,citizenships:"France",permanentResidence:"Armenia"},"rvp.ex_ussr_education").state,"unassessed");
A.equal(get({...edu,educationFacts:["current"]},"rvp.ex_ussr_education").state,"unassessed");
A.equal(get({...edu,educationFacts:["none"]},"rvp.ex_ussr_education").state,"unassessed");
const er=plans(edu).find(x=>x.id==="temporary_rvp.ex_ussr_education");A.ok(er);A.ok(er.steps.some(s=>s.id==="rvp"&&s.refs.includes("rvp.ex_ussr_education")));
const graduate={...edu,citizenships:"Nigeria","educationProgram:completed":"master","educationConditions:completed":["fullTime","state","accredited","rvpo"]};
const post=plans(graduate).find(x=>x.anchor==="rvpo.to_vnzh");A.ok(post);A.ok(!post.steps.some(s=>s.id==="rvp"||s.id==="rvpo"));A.ok(post.steps.some(s=>s.detail.includes("no automatic three-year stay")));
A.equal(get(graduate,"vnzh.honours_degree").state,"unassessed");
const honours={...graduate,"educationConditions:completed":["fullTime","accredited","honours"]};
A.equal(get(honours,"vnzh.honours_degree").state,"reported_match");A.equal(get(honours,"rvpo.to_vnzh").state,"unassessed");
A.ok(plans(honours).some(x=>x.anchor==="vnzh.honours_degree"));
for(const p of ["vocational","other"]){
 const current={primaryGoal:"workStudy",goalDetail:"study",citizenships:"Nigeria",educationFacts:["current"],"educationProgram:current":p};
 A.equal(get(current,"rvpo.initial").state,"individual_review");A.ok(!plans(current).some(x=>x.anchor==="rvpo.initial"));
 A.equal(get({...graduate,"educationProgram:completed":p},"rvpo.to_vnzh").state,"individual_review");
}
A.equal(get({...honours,"educationProgram:completed":"vocational"},"vnzh.honours_degree").state,"individual_review");
A.equal(get({...honours,"educationProgram:completed":"vocational"},"cit.honours").state,"individual_review");
A.equal(get({...edu,primaryGoal:"citizenship",workConditions:["sameField"]},"cit.education_work").state,"reported_match");
A.equal(get({primaryGoal:"workStudy",goalDetail:"study",citizenships:"Nigeria",educationFacts:["none"]},"rvpo.initial").state,"future_option");
for(const a of [edu,graduate,honours,{...edu,primaryGoal:"citizenship",workConditions:["sameField"]},{...graduate,riskScreen:"current"}]){
 const r=R.evaluate(a),m=M.build(a,r),v=V.build(a,r,m),g=G.build({result:v,roadmap:m,screen:r});
 A.equal(r.releaseEnabled,false);A.equal(m.releaseEnabled,false);A.equal(v.commercial.checkoutEnabled,false);A.equal(g.issuanceAllowed,false);A.equal(g.checkoutAllowed,false);
 for(const id of audit.routes.map(x=>x.id)){const x=r.all.find(y=>y.id===id);A.equal(x.approved,false);A.equal(x.executable,false);A.equal(x.legalConclusion,"not_assessed");}
 if(a.riskScreen==="current")A.equal(m.primary,null);
 if(g.previewAllowed)for(const lang of ["en","ru","fr","de","es","zh"]){
  const local=L.localize(lang,g,m,v);A.equal(local.issuanceAllowed,false);A.equal(local.checkoutAllowed,false);
  for(const plan of [m.primary,...m.alternatives].filter(Boolean))for(const step of plan.steps)if(step.detail.includes("no automatic three-year stay")&&lang!=="en")A.notEqual(I.translate(lang,step.detail),step.detail,lang);
  const x=get(edu,"rvp.ex_ussr_education");if(lang!=="en"){A.notEqual(I.translate(lang,x.reason),x.reason,lang);A.notEqual(I.translate(lang,x.pending),x.pending,lang)}
 }
}
A.equal(D.routes.length,130);
console.log("Education route audit and conditional screening checks passed");
