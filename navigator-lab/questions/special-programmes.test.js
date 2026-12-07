"use strict";
const A=require("node:assert/strict"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),V=require("./result-view.js"),I=require("../i18n/i18n.js"),Q=require("./question-data.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js");
const P=require("../legal/source-audit.json").targetedAudits.specialProgrammes_20261207;
A.equal(P.routes.length,8);A.equal(P.approval,false);A.equal(P.releaseEnabled,false);A.equal(P.implementation.newQuestions,0);
const base={primaryGoal:"settle",citizenships:"Nigeria",ageBand:"18_64",location:"abroad"};
const cases=[
 [{specialStatus:["883"]},"vnzh.decree883_principal","reported_match",true],
 [{specialStatus:["883"]},"vnzh.decree883_family","unassessed",false],
 [{specialStatus:["883_family"]},"vnzh.decree883_family","reported_match",true],
 [{specialStatus:["883_family"]},"rvp.decree883_family","reported_match",true],
 [{specialStatus:["883_family"]},"vnzh.decree883_principal","unassessed",false],
 [{achievements:"yes"},"vnzh.decree883_principal","future_option",true],
 [{achievements:"yes"},"vnzh.decree883_family","unassessed",false],
 [{specialStatus:["compatriot"]},"rvp.compatriot","reported_match",true],
 [{specialStatus:["compatriot"]},"vnzh.repatriate","unassessed",false],
 [{specialStatus:["repatriate"]},"vnzh.repatriate","reported_match",true],
 [{specialStatus:["repatriate"]},"vnzh.repatriate_family","unassessed",false],
 [{specialStatus:["repatriate_family"]},"vnzh.repatriate_family","reported_match",true],
 [{specialStatus:["repatriate_family"]},"rvp.compatriot","reported_match",true],
 [{russianRoots:["ancestor"]},"vnzh.repatriate","unassessed",false],
 [{primaryGoal:"citizenship",specialStatus:["compatriot"]},"cit.compatriot","reported_match",true],
 [{primaryGoal:"citizenship",specialStatus:["repatriate"]},"cit.compatriot","reported_match",true]
];
for(const [extra,id,state,hasPlan] of cases){
 const a={...base,...extra},screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),x=screen.all.find(r=>r.id===id);
 A.equal(x.state,state,id+JSON.stringify(extra));A.equal(x.approved,false);A.equal(x.executable,false);A.equal(x.legalConclusion,"not_assessed");
 A.equal([roadmap.primary,...roadmap.alternatives].filter(Boolean).some(p=>p.anchor===id),hasPlan,id);
 A.equal(screen.releaseEnabled,false);A.equal(result.commercial.checkoutEnabled,false);
 if(state!=="unassessed")for(const lang of ["ru","fr","de","es","zh"]){A.notEqual(I.translate(lang,x.reason),x.reason,lang+id);A.notEqual(I.translate(lang,x.pending),x.pending,lang+id);}
 if(id==="cit.compatriot"&&hasPlan){const r=[roadmap.primary,...roadmap.alternatives].find(p=>p?.id==="temporary_rvp.compatriot");A.ok(r);A.ok(!r.steps.some(s=>s.id==="vnzh"));A.ok(r.steps.some(s=>s.refs.includes("cit.compatriot")));}
}
A.equal(Q.length,44);
const q=Q.find(x=>x.id==="specialStatus");
for(const id of ["compatriot","883","883_family","repatriate","repatriate_family"]){const opt=q.options.find(x=>x.id===id);A.ok(opt);for(const lang of ["ru","fr","de","es","zh"])A.notEqual(I.option(lang,opt),opt.en,lang+id);}
const qd=Q.find(x=>x.id==="recognitionDate");A.ok(qd.en.includes("receive"));
for(const lang of ["ru","fr","de","es","zh"])A.notEqual(I.question(lang,qd),qd.en,lang);
for(const status of ["883","883_family","repatriate","repatriate_family"]){
 const a={...base,specialStatus:[status]},screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen});
 A.equal(g.previewAllowed,true);A.equal(g.issuanceAllowed,false);A.equal(g.checkoutAllowed,false);
 for(const lang of ["ru","fr","de","es","zh"]){const local=L.localize(lang,g,roadmap,result);A.notEqual(local.strategy.pending,g.strategy.pending,lang);A.ok(local.stages.every(s=>s.officialFee.amount===null));for(let i=0;i<g.stages.length;i++)A.notEqual(local.stages[i].purpose,g.stages[i].purpose,lang+" "+g.stages[i].purpose);}
}
console.log("Special programme checks passed");
