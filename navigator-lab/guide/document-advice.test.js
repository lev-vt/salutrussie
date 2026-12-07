"use strict";
const A=require("node:assert/strict"),D=require("./document-advice.js"),R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),G=require("./guide-engine.js"),L=require("./guide-i18n.js");
const run=a=>{const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap);return {screen,roadmap,result,g:G.build({result,roadmap,screen})}};
for(const [code,mode] of [["KZ","treaty_exempt"],["US","apostille"],["CA","apostille"],["JP","apostille"],["NG","consular"],["FR","review"],["XX","review"],["TW","review"]]){
 const x=D.get(code);A.equal(x.mode,mode);A.ok(x.note);A.ok(x.sourceIds.every(id=>D.sources[id]));
}
const base={primaryGoal:"settle",citizenships:"Kazakhstan, USA, Canada",permanentResidence:"Canada, Japan",location:"abroad",ageBand:"18_64"};
const x=run(base),p=x.g.documentAdvice;
A.equal(x.g.previewAllowed,true);A.equal(p.approval,false);
A.deepEqual(p.countries.map(c=>c.code),["KZ","US","CA","JP"]);A.equal(p.incomplete,false);
A.equal(p.countries.filter(c=>c.code==="CA").length,1);A.ok(p.notes[0].includes("1 February 2027"));A.ok(p.notes[0].includes("three months"));A.ok(p.notes[1].includes("before that date"));A.ok(p.notes[2].includes("translation"));
for(const a of [
 {...base,citizenships:"Kazakhstan, unknownland",permanentResidence:"none"},
 {...base,citizenships:"Kazakhstan",permanentResidence:"unknown"},
 {...base,citizenships:"Kazakhstan",permanentResidence:undefined}
]){const g=run(a).g;A.ok(g.documentAdvice.incomplete);A.ok(!JSON.stringify(g.documentAdvice).includes("unknownland"))}
const n=run({primaryGoal:"workStudy",goalDetail:"study",horizon:"citizenship",citizenships:"Nigeria",permanentResidence:"none"});
A.equal(n.g.documentAdvice.countries[0].mode,"consular");
const u=run({primaryGoal:"settle",citizenships:"France",riskScreen:"current"}).g;
A.equal(u.previewAllowed,false);A.equal(u.documentAdvice,undefined);
const compare=run({primaryGoal:"unsure",citizenships:"France"}).g;A.equal(compare.previewAllowed,false);
A.equal(D.plan({primary:{steps:[{id:"citizenship"}]}},x.screen),null);
A.equal(D.plan({primary:{steps:[{id:"entry"}]}},x.screen),null);
A.equal(D.plan({primary:{steps:[{id:"maintain"}]}},x.screen),null);
A.equal(D.plan({primary:{steps:[{id:"repeat702"}]}},x.screen).countries.length,4);
for(const lang of ["en","ru","fr","de","es","zh"]){
 const g=L.localize(lang,x.g,x.roadmap,x.result),a=g.documentAdvice;
 A.equal(g.issuanceAllowed,false);A.equal(g.checkoutAllowed,false);A.equal(a.approval,false);
 A.deepEqual(a.countries.map(c=>c.mode),p.countries.map(c=>c.mode));A.ok(a.notes.every(Boolean));
 if(lang!=="en"){
  A.notEqual(a.heading,p.heading);A.notEqual(a.incompleteNote,p.incompleteNote);
  for(let i=0;i<p.notes.length;i++)A.notEqual(a.notes[i],p.notes[i]);
  for(let i=0;i<p.countries.length;i++)A.notEqual(a.countries[i].note,p.countries[i].note);
  A.notEqual(L.text(lang,D.get("NG").note),D.get("NG").note);
  A.notEqual(L.text(lang,D.get("FR").note),D.get("FR").note);
 }
}
console.log("Compact certificate guidance and authentication reference checks passed");
