"use strict";
const assert=require("node:assert/strict"),I=require("./i18n.js"),Z=require("./zh.js"),Q=require("../questions/question-data.js"),D=require("../questions/route-data.js"),G=require("../goals.js"),R=require("../questions/route-engine.js"),M=require("../questions/materials-engine.js");
for(const lang of ["en","ru","fr","de","es","zh"])assert.equal(I.locale(lang),lang);
for(const q of Q){assert.equal(I.question("zh",q),Z.questions[q.id]);assert.ok(I.hint("zh",q));for(const o of q.options){assert.ok(Z.options[o.en]);assert.equal(I.option("zh",o),Z.options[o.en]);}}
for(const g of G.PRIMARY_GOALS){assert.ok(Z.options[g.en]);for(const d of g.details)assert.ok(Z.options[d[1]]);}
for(const h of G.HORIZONS)assert.ok(Z.options[h[1]]);
for(const r of D.routes){assert.ok(Z.titles[r.id]);assert.equal(I.route("zh",r.id,r.en),Z.titles[r.id]);}
for(const [k,v] of Object.entries(Z.strings))assert.equal(I.translate("zh",k),v);
assert.equal(I.translate("zh","Question 3"),"第 3 题");
assert.equal(I.translate("zh","8 answered"),"已回答 8 题");
for(const [name,code] of [["中国","CN"],["法国","FR"],["哈萨克斯坦","KZ"],["俄罗斯","RU"]])assert.ok(R.countryScreen(name).codes.includes(code));
assert.deepEqual(R.countryScreen("中国, 法国").codes,["CN","FR"]);
const links=M.forRoute("rvp.decree702","zh").items;assert.ok(links.length&&links.every(x=>x.href.includes("/en/")));
console.log("Simplified Chinese partial localization checks passed");

const RM=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),C=require("../questions/card-view.js"),S=require("../commerce/service-engine.js"),SD=require("../commerce/service-data.js");
const profiles=[
 {primaryGoal:"settle",citizenships:"法国"},
 {primaryGoal:"settle",citizenships:"中国"},
 {primaryGoal:"settle",citizenships:"哈萨克斯坦"},
 {primaryGoal:"settle",citizenships:"白俄罗斯"},
 {primaryGoal:"settle",citizenships:"尼日利亚",permanentResidence:"德国"},
 {primaryGoal:"citizenship",currentStatus:"vnzh",citizenships:"法国"},
 {primaryGoal:"settle",currentStatus:"rvp",citizenships:"印度"},
 {primaryGoal:"settle",currentStatus:"rvpo",citizenships:"尼日利亚"},
 {primaryGoal:"workStudy",goalDetail:"study",horizon:"citizenship",citizenships:"中国"},
 {primaryGoal:"businessInvestment",goalDetail:"investment",horizon:"multi",investmentFacts:["invest"],citizenships:"中国"},
 {primaryGoal:"businessInvestment",goalDetail:"business",investmentFacts:["own"]},
 {primaryGoal:"temporary",goalDetail:"visit",horizon:"short",citizenships:"中国"},
 {primaryGoal:"settle",riskScreen:"current",citizenships:"法国"},
 {primaryGoal:"settle",riskScreen:"past",citizenships:"法国"},
 {primaryGoal:"settle",citizenships:"俄罗斯, 法国",ageBand:"14_17"},
 {primaryGoal:"settle",citizenships:"中国",educationFacts:["completed"],"educationConditions:completed":["rvpo","honours"]},
 {primaryGoal:"settle","familyStatus:spouse":["russian"],commonChild:"yes"},
 {primaryGoal:"settle","familyStatus:parent":["russian"]},
 {primaryGoal:"settle",specialStatus:["883"],achievements:"yes"},
 {primaryGoal:"unsure",citizenships:"unknown"}
];
const translated=s=>{if(s)assert.ok(/\p{Script=Han}/u.test(I.translate("zh",s)),s);};
for(const c of Object.values(SD.catalog)){translated(c.en);translated(c.description);}
for(const a of profiles){
 const r=R.evaluate(a),m=RM.build(a,r),v=V.build(a,r,m),c=C.build(r,a),s=S.build(a,r,m,"zh");
 for(const z of r.all){translated(z.reason);translated(z.pending);translated(z.repeatNote);}
 for(const z of [m.primary,...m.alternatives].filter(Boolean)){assert.match(I.plan("zh",{title:z.en},z),/\p{Script=Han}/u);for(const t of z.steps){translated(t.en);translated(t.detail);}}
 for(const t of m.nextActions){translated(t.en);translated(t.detail);}
 translated(m.notice);translated(v.heading);translated(v.notice);translated(c.message);
 for(const g of c.groups)translated(g.label);
 for(const x of s.cards){translated(x.description);translated(x.reason);assert.ok(x.href.startsWith("../v3/en/"));}
 translated(s.notice);translated(s.contactLabel);
 assert.equal(v.commercial.checkoutEnabled,false);assert.equal(s.checkoutEnabled,false);
}
console.log("Simplified Chinese detailed copy scenario checks passed");
