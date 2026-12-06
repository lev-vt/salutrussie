"use strict";
const assert=require("node:assert/strict"),R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),G=require("../guide/guide-engine.js");
const run=a=>{const s=R.evaluate(a),m=M.build(a,s),v=V.build(a,s,m),g=G.build({result:v,roadmap:m,screen:s});return {s,m,v,g}};
const cases=[
["France long",{"primaryGoal":"settle","citizenships":"France"},x=>x.m.primary?.id==="shared_values_repeat"],
["France short tourist",{"primaryGoal":"temporary","goalDetail":"visit","horizon":"short","citizenships":"France"},x=>x.m.primary?.anchor==="entry.tourist"&&x.s.top.every(y=>/^(entry|stay)\./.test(y.id))],
["Nigeria permanent residence Germany",{"primaryGoal":"settle","citizenships":"Nigeria","permanentResidence":"Germany"},x=>x.m.primary?.id==="shared_values_repeat"],
["Nigeria only",{"primaryGoal":"settle","citizenships":"Nigeria"},x=>x.s.all.find(y=>y.id==="rvp.decree702").state==="unassessed"],
["Kazakhstan direct",{"primaryGoal":"settle","citizenships":"Kazakhstan"},x=>x.m.primary?.anchor==="vnzh.kzmdua"],
["Kazakhstan specifically RVP",{"primaryGoal":"settle","goalDetail":"rvp","citizenships":"Kazakhstan"},x=>x.m.primary?.steps.some(y=>y.id==="rvp")],
["France specifically VNZh",{"primaryGoal":"settle","goalDetail":"vnzh","citizenships":"France"},x=>x.m.primary?.steps.some(y=>y.id==="vnzh")],
["French with Russian citizenship",{"primaryGoal":"settle","citizenships":"France, Russia"},x=>x.s.reviewRequired&&!x.m.primary&&!x.g.previewAllowed],
["reported citizen",{"primaryGoal":"citizenship","currentStatus":"citizen"},x=>!x.m.primary&&x.s.reviewRequired],
["minor",{"primaryGoal":"settle","ageBand":"14_17","citizenships":"France"},x=>!x.m.primary&&x.s.reviewRequired],
["minor urgent",{"primaryGoal":"settle","ageBand":"under14","riskScreen":"current","citizenships":"France"},x=>x.m.urgent&&x.g.mode==="urgent_review"],
["Russian child alone",{"primaryGoal":"settle","familyStatus_dummy":"","familyStatus:child":["russian"]},x=>x.s.all.find(y=>y.id==="vnzh.russian_family").state==="individual_review"&&!x.m.primary?.anchor?.includes("russian_family")],
["Russian parent",{"primaryGoal":"settle","familyStatus:parent":["russian"]},x=>x.m.primary?.anchor==="vnzh.russian_family"],
["short marriage no child",{"primaryGoal":"settle","familyStatus:spouse":["russian"],"marriageDuration":"under3","commonChild":"no"},x=>x.s.all.find(y=>y.id==="rvp.marriage").state==="individual_review"],
["unknown marriage duration",{"primaryGoal":"settle","familyStatus:spouse":["russian"],"marriageDuration":"unknown"},x=>x.s.all.find(y=>y.id==="rvp.marriage").state==="reported_match"],
["study to citizenship",{"primaryGoal":"workStudy","goalDetail":"study","horizon":"citizenship","citizenships":"Nigeria"},x=>x.m.primary?.id==="education"&&x.m.primary.steps.some(y=>y.id==="citizenship")],
["past study no new study interest",{"primaryGoal":"settle","educationFacts":["completed"],"studyInterest":"no"},x=>x.s.all.find(y=>y.id==="rvpo.initial").state==="unassessed"],
["honours no prior RVPO",{"primaryGoal":"settle","educationFacts":["completed"],"educationConditions:completed":["honours"]},x=>x.m.primary?.anchor==="vnzh.honours_degree"&&!x.m.primary.steps.some(y=>y.id==="rvpo")],
["RVPO graduate",{"primaryGoal":"settle","educationFacts":["completed"],"educationConditions:completed":["rvpo"]},x=>x.m.primary?.anchor==="rvpo.to_vnzh"],
["existing VNZh",{"primaryGoal":"citizenship","currentStatus":"vnzh","citizenships":"France"},x=>x.m.primary?.id==="existing_vnzh_general"&&!x.m.primary.steps.some(y=>y.id==="rvp")],
["existing RVP",{"primaryGoal":"citizenship","currentStatus":"rvp","citizenships":"France"},x=>x.m.primary?.id==="existing_rvp"],
["investment existing requires criterion",{"primaryGoal":"settle","investmentFacts":["existing"]},x=>x.m.primary?.steps.some(y=>y.id==="investment")],
["past employment not current occupation ground",{"primaryGoal":"settle","workFacts":["past"],"occupation":"engineer"},x=>x.s.all.find(y=>y.id==="vnzh.qualified_profession").state==="unassessed"],
["appointment not acceptance",{"primaryGoal":"status","pendingApplication":"appointment"},x=>x.s.all.find(y=>y.id==="stay.pending_residence").state==="unassessed"],
["urgent no sale",{"primaryGoal":"settle","citizenships":"France","riskScreen":"current"},x=>x.s.top.length===0&&x.g.mode==="urgent_review"],
["unknown nationality not excluded",{"primaryGoal":"unsure","citizenships":"unknown"},x=>!x.m.primary&&x.s.all.length===130],
["no route lost or approved",{},x=>x.s.all.length===130&&x.s.all.every(y=>!y.approved&&!y.executable&&y.legalConclusion==="not_assessed")]
];
for(const [n,a,fn] of cases){assert.ok(fn(run(a)),n);console.log("PASS",n)}

const C=require("../questions/card-view.js"),S=require("../commerce/service-engine.js");
for(const a of [{primaryGoal:"settle",citizenships:"France, Russia"},{primaryGoal:"settle",citizenships:"France",ageBand:"14_17"}]){const x=run(a);assert.ok(C.build(x.s,a).items.length===0);assert.ok(!x.v.commercial.guideVisible);assert.ok(S.build(a,x.s,x.m).cards.length===1&&S.build(a,x.s,x.m).cards[0].id==="strategy");}
const visit={primaryGoal:"temporary",goalDetail:"visit",horizon:"short",citizenships:"France"};assert.ok(C.build(run(visit).s,visit).items.every(r=>/^(entry|stay)\./.test(r.id)));console.log("PASS cross-layer promotion and guide suppression");
