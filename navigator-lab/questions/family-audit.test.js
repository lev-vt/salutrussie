"use strict";
const A=require("node:assert/strict"),R=require("./route-engine.js"),M=require("./roadmap-engine.js"),I=require("../i18n/i18n.js"),V=require("./result-view.js");
const audit=require("../legal/source-audit.json").targetedAudits.family_20261207;
const base={primaryGoal:"settle",citizenships:"France",ageBand:"18_64",location:"abroad"};
const get=(a,id)=>R.evaluate({...base,...a}).all.find(x=>x.id===id);
const cases=[
["rvp.marriage",{ "familyStatus:spouse":["russian"],marriageDuration:"3plus",commonChild:"no"},"reported_match"],
["rvp.marriage",{"familyStatus:spouse":["russian"],marriageDuration:"under3",commonChild:"no"},"individual_review"],
["rvp.marriage",{"familyStatus:spouse":["russian"],"familyResidence:spouse":["temporary"],marriageDuration:"3plus"},"individual_review"],
["rvp.marriage",{"familyStatus:spouse":["russian"],marriageDuration:"under3",commonChild:"yes",familyDetail:["child_in_marriage"]},"reported_match"],
["vnzh.russian_family",{"familyStatus:parent":["russian"],"familyResidence:parent":["permanent"]},"reported_match"],
["vnzh.russian_family",{"familyStatus:parent":["russian"],"familyResidence:parent":["abroad"]},"individual_review"],
["vnzh.russian_family",{"familyStatus:child":["russian"],familyDetail:["adult_child"]},"reported_match"],
["vnzh.russian_family",{"familyStatus:child":["russian"],familyDetail:["none"]},"individual_review"],
["vnzh.russian_family",{"familyStatus:child":["russian"],"familyStatus:spouse":["russian"],commonChild:"yes",familyDetail:["child_in_marriage"]},"reported_match"],
["vnzh.sole_parent",{"familyStatus:child":["russian"],familyDetail:["sole_parent"]},"reported_match"],
["vnzh.sole_parent",{"familyStatus:child":["russian"],"familyResidence:child":["abroad"],familyDetail:["sole_parent"]},"individual_review"],
["vnzh.russian_child_court",{"familyStatus:child":["russian"],familyDetail:["court"]},"individual_review"],
["cit.marriage_child",{"familyStatus:spouse":["russian"],marriageDuration:"under3",commonChild:"yes"},"reported_match"],
["cit.marriage_child",{"familyStatus:spouse":["russian"],marriageDuration:"3plus",commonChild:"no"},"unassessed"],
["cit.parent",{"familyStatus:parent":["russian"],"familyResidence:parent":["abroad"]},"individual_review"],
["cit.child",{"familyStatus:child":["russian"],"familyResidence:child":["temporary"]},"reported_match"],
["vnzh.rsfsr",{russianRoots:["self","formerCit"],formerCitizenship:["ussr"]},"reported_match"],
["cit.rsfsr",{russianRoots:["self","formerCit"],formerCitizenship:["ussr"]},"reported_match"],
["vnzh.rsfsr",{russianRoots:["self"]},"unassessed"],
["vnzh.ancestry",{russianRoots:["ancestor"]},"reported_match"]];
A.equal(audit.routes.length,15);A.equal(audit.approval,false);
for(const [id,a,state] of cases){
 const x=get(a,id);A.equal(x.state,state,id+JSON.stringify(a));A.equal(x.approved,false);A.equal(x.executable,false);A.equal(x.legalConclusion,"not_assessed");
 if(state==="reported_match"||state==="individual_review")for(const lang of ["ru","fr","de","es","zh"]){A.notEqual(I.translate(lang,x.reason),x.reason,lang+id+" reason");A.notEqual(I.translate(lang,x.pending),x.pending,lang+id+" pending");}
 const screen=R.evaluate({...base,...a}),m=M.build({...base,...a},screen),v=V.build({...base,...a},screen,m);
 A.equal(v.commercial.checkoutEnabled,false);A.equal(m.releaseEnabled,false);
}
const p=get({"familyStatus:parent":["russian"]},"vnzh.russian_family");
A.ok(p.pending.includes("Decree 821"));
A.ok(!get({"familyStatus:child":["russian"],familyDetail:["sole_parent"]},"vnzh.sole_parent").pending.includes("Decree 821"));
A.ok(!get({russianRoots:["ancestor"]},"vnzh.ancestry").pending.includes("Decree 821"));
const a={...base,"familyStatus:child":["russian"],familyDetail:["sole_parent"]},screen=R.evaluate(a),m=M.build(a,screen);
A.ok([m.primary,...m.alternatives].some(x=>x?.anchor==="vnzh.sole_parent"));
A.equal(R.evaluate({...a,ageBand:"14_17"}).reviewRequired,true);
const G=require("../guide/guide-engine.js"),L=require("../guide/guide-i18n.js");
const familyProfile={...base,primaryGoal:"citizenship",currentStatus:"vnzh","familyStatus:parent":["russian"],"familyResidence:parent":["permanent"]};
const rs=R.evaluate(familyProfile),rm=M.build(familyProfile,rs),rv=V.build(familyProfile,rs,rm),g=G.build({result:rv,roadmap:rm,screen:rs});
A.equal(g.previewAllowed,true);A.ok(g.strategy.pending.endsWith("Individual review is required."));A.ok(g.stages.some(x=>x.purpose.includes("Decree 821")&&x.purpose.endsWith("Individual review is required.")));A.equal(g.issuanceAllowed,false);
for(const lang of ["ru","fr","de","es","zh"]){const local=L.localize(lang,g,rm,rv);A.notEqual(local.strategy.pending,g.strategy.pending);A.ok(!local.strategy.pending.includes("Individual review is required."));A.ok(local.stages.every(x=>!x.purpose.includes("Individual review is required.")));}
console.log("Family and origin targeted checks passed");
