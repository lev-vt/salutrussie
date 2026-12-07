"use strict";
const assert=require("node:assert/strict"),R=require("../questions/route-engine.js"),M=require("../questions/roadmap-engine.js"),V=require("../questions/result-view.js"),G=require("./guide-engine.js"),L=require("./guide-i18n.js"),S=require("./sample-data.js");
for(const [id,a] of Object.entries(S)){const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen}),ru=L.localize("ru",g,roadmap,result);assert.equal(L.localize("en",g,roadmap,result),g);assert.equal(ru.previewAllowed,g.previewAllowed);assert.equal(ru.issuanceAllowed,false);assert.equal(ru.checkoutAllowed,false);if(!ru.previewAllowed){assert.match(ru.reason,/[а-яё]/i);continue;}assert.equal(ru.language,"ru");assert.match(ru.watermark,/НЕ ДЛЯ ПРОДАЖИ/);for(const s of ru.stages){assert.match(s.title,/[а-яё]/i);assert.match(s.purpose,/[а-яё]/i);assert.equal(s.officialFee.amount,null);assert.equal(s.timing.value,null);for(const c of s.checklist){assert.match(c.label,/[а-яё]/i);assert.match(c.note,/[а-яё]/i);assert.equal(c.status,"to_verify");}}for(const a of ru.alternatives)assert.match(a.title,/[а-яё]/i);for(const s of ru.sources){assert.match(s.title,/[а-яё]/i);assert.equal(s.reviewed,false);}for(const s of [...ru.risks,...ru.releaseBlockers])assert.match(s,/[а-яё]/i);}
console.log("Russian synthetic guide localization checks passed");

for(const a of Object.values(S)){const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen}),fr=L.localize("fr",g,roadmap,result);assert.equal(fr.previewAllowed,g.previewAllowed);assert.equal(fr.issuanceAllowed,false);assert.equal(fr.checkoutAllowed,false);if(!fr.previewAllowed){assert.notEqual(fr.reason,g.reason);continue;}assert.equal(fr.language,"fr");assert.match(fr.watermark,/NON DESTINÉ À LA VENTE/);for(let i=0;i<fr.stages.length;i++){const s=fr.stages[i];assert.notEqual(s.title,g.stages[i].title);assert.notEqual(s.purpose,g.stages[i].purpose);assert.equal(s.officialFee.amount,null);assert.equal(s.timing.value,null);for(const c of s.checklist){assert.equal(c.status,"to_verify");}}}console.log("French synthetic guide checks passed");

for(const a of Object.values(S)){const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen}),de=L.localize("de",g,roadmap,result);assert.equal(de.previewAllowed,g.previewAllowed);assert.equal(de.issuanceAllowed,false);assert.equal(de.checkoutAllowed,false);if(!de.previewAllowed){assert.notEqual(de.reason,g.reason);continue;}assert.equal(de.language,"de");assert.match(de.watermark,/NICHT ZUM VERKAUF/);for(let i=0;i<de.stages.length;i++){const s=de.stages[i];assert.notEqual(s.title,g.stages[i].title);assert.notEqual(s.purpose,g.stages[i].purpose);assert.equal(s.officialFee.amount,null);assert.equal(s.timing.value,null);for(const c of s.checklist){assert.equal(c.status,"to_verify");}}}console.log("German synthetic guide checks passed");

for(const a of Object.values(S)){
 const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen}),es=L.localize("es",g,roadmap,result);
 assert.equal(es.previewAllowed,g.previewAllowed);assert.equal(es.issuanceAllowed,false);assert.equal(es.checkoutAllowed,false);
 if(!es.previewAllowed){assert.notEqual(es.reason,g.reason);continue;}
 assert.equal(es.language,"es");assert.match(es.watermark,/NO DESTINADO A LA VENTA/);
 for(let i=0;i<es.stages.length;i++){const s=es.stages[i];assert.notEqual(s.title,g.stages[i].title);assert.notEqual(s.purpose,g.stages[i].purpose);assert.equal(s.officialFee.amount,null);assert.equal(s.timing.value,null);for(let j=0;j<s.checklist.length;j++){const c=s.checklist[j];assert.notEqual(c.label,g.stages[i].checklist[j].label);assert.notEqual(c.note,g.stages[i].checklist[j].note);assert.equal(c.status,"to_verify");}}
 for(let i=0;i<es.sources.length;i++){assert.notEqual(es.sources[i].title,g.sources[i].title);assert.equal(es.sources[i].provision,g.sources[i].provision);assert.equal(es.sources[i].reviewed,false);}
 for(const key of ["risks","releaseBlockers"])es[key].forEach((v,i)=>assert.notEqual(v,g[key][i]));
}
console.log("Spanish synthetic guide checks passed");

for(const a of Object.values(S)){
 const screen=R.evaluate(a),roadmap=M.build(a,screen),result=V.build(a,screen,roadmap),g=G.build({result,roadmap,screen}),zh=L.localize("zh",g,roadmap,result);
 assert.equal(zh.previewAllowed,g.previewAllowed);assert.equal(zh.issuanceAllowed,false);assert.equal(zh.checkoutAllowed,false);
 if(!zh.previewAllowed){assert.match(zh.reason,/\p{Script=Han}/u);continue;}
 assert.equal(zh.language,"zh");assert.match(zh.watermark,/非卖品/);
 for(let i=0;i<zh.stages.length;i++){const s=zh.stages[i];assert.match(s.title,/\p{Script=Han}/u);assert.match(s.purpose,/\p{Script=Han}/u);assert.equal(s.officialFee.amount,null);assert.equal(s.timing.value,null);for(const c of s.checklist){assert.match(c.label,/\p{Script=Han}/u);assert.match(c.note,/\p{Script=Han}/u);assert.equal(c.status,"to_verify");}}
 for(let i=0;i<zh.sources.length;i++){assert.match(zh.sources[i].title,/\p{Script=Han}/u);assert.equal(zh.sources[i].provision,g.sources[i].provision);assert.equal(zh.sources[i].reviewed,false);}
 for(const key of ["risks","releaseBlockers"])zh[key].forEach(v=>assert.match(v,/\p{Script=Han}/u));
}
console.log("Simplified Chinese synthetic guide checks passed");
