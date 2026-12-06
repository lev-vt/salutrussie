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
