"use strict";
const A=require("node:assert/strict"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),V=require("./result-view.js"),I=require("../i18n/i18n.js"),G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js");
const audit=require("../legal/source-audit.json"),P=audit.targetedAudits.professionalInvestment_20261207,VR=require("../legal/vnzh-registry.json");
A.equal(P.approval,false);A.equal(P.releaseEnabled,false);A.equal(P.implementation.newQuestions,0);
A.equal(audit.amendments.find(x=>x.id==="255.professions_authority").source,"255");
A.equal(audit.amendments.some(x=>x.id==="241.professions_authority"),false);
A.equal(P.professional.qualified.draftOperative,false);
A.equal(P.professional.hqs.currentGeneralQuarterRub,750000);A.equal(P.professional.hqs.futureGeneralMonthRub,717000);A.equal(P.professional.hqs.futureSpecialMonthRub,358500);
A.equal(P.investment.founder.minAnnualTaxesFeesContributionsRub,4000000);A.equal(P.investment.company.minPriorYearTaxesFeesContributionsRub,6000000);
A.deepEqual(P.investment.property.minCadastralRub,VR.investment.criteria.find(x=>x.id==="invest.property").minCadastralRub);
const base={primaryGoal:"settle",citizenships:"Nigeria",ageBand:"18_64",location:"ru",workFacts:["employed"]};
const cases=[
 [{workConditions:["hqs"]},"vnzh.hqs","reported_match",true],
 [{workConditions:["hqs"],currentStatus:"vnzh"},"vnzh.hqs_indefinite","reported_match",true],
 [{workConditions:["hqs"]},"vnzh.hqs_indefinite","unassessed",false],
 [{currentStatus:"vnzh"},"vnzh.hqs_indefinite","unassessed",false],
 [{workConditions:["it"]},"vnzh.it","reported_match",true],
 [{occupation:"Engineer"},"vnzh.qualified_profession","reported_match",true],
 [{workFacts:["past"],occupation:"Engineer"},"vnzh.qualified_profession","unassessed",false],
 [{investmentFacts:["existing"]},"vnzh.investor","reported_match",true],
 [{investmentFacts:["invest"],investmentBudget:"under15"},"vnzh.investor","future_option",true],
 [{investmentFacts:["own"],investmentBudget:"unknown"},"vnzh.investor","future_option",true],
 [{primaryGoal:"businessInvestment",investmentFacts:["own"]},"business.ownership","future_option",true]
];
for(const [extra,id,state,hasPlan] of cases){
 const a={...base,...extra},screen=R.evaluate(a),m=M.build(a,screen),v=V.build(a,screen,m),x=screen.all.find(r=>r.id===id);
 A.equal(x.state,state,id);A.equal(x.approved,false);A.equal(x.executable,false);A.equal(x.legalConclusion,"not_assessed");
 A.equal([m.primary,...m.alternatives].filter(Boolean).some(p=>p.anchor===id),hasPlan,id);
 A.equal(screen.releaseEnabled,false);A.equal(v.commercial.checkoutEnabled,false);
 for(const lang of ["ru","fr","de","es","zh"]){A.notEqual(I.translate(lang,x.pending),x.pending,lang+" "+id);}
 if(id==="vnzh.hqs_indefinite"&&hasPlan){A.equal(m.primary.id,"retain_vnzh");A.ok(m.alternatives.some(p=>p.id==="existing_hqs_indefinite"&&p.steps.some(s=>s.detail.includes("alone do not prove eligibility"))));}
 if(id==="vnzh.investor"&&hasPlan){const plan=[m.primary,...m.alternatives].find(p=>p?.anchor===id);A.ok(plan.steps.some(s=>s.detail.includes("cadastral values")&&s.detail.includes("budget alone is insufficient")));}
}
for(const a of [{...base,workConditions:["hqs"]},{...base,workConditions:["it"]},{...base,occupation:"Engineer"},{...base,primaryGoal:"businessInvestment",investmentFacts:["existing"]}]){
 const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen});
 A.equal(g.previewAllowed,true);A.equal(g.issuanceAllowed,false);A.equal(g.checkoutAllowed,false);
 for(const lang of ["ru","fr","de","es","zh"]){const local=L.localize(lang,g,roadmap,result);A.notEqual(local.strategy.pending,g.strategy.pending,lang);for(let i=0;i<g.stages.length;i++){A.notEqual(local.stages[i].purpose,g.stages[i].purpose,lang+" "+g.stages[i].purpose);A.equal(local.stages[i].officialFee.amount,null);}}
}
console.log("Professional and investment audit checks passed");
