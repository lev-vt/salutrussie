"use strict";
const assert=require("node:assert/strict");
const es=require("./es.js"),de=require("./de.js"),i=require("./i18n.js");
for(const section of ["questions","notes","options","titles"]){
 assert.deepEqual(Object.keys(es[section]).sort(),Object.keys(de[section]).sort());
 for(const [key,value] of Object.entries(es[section])){
  assert.ok(value.trim(),section+" "+key);
  const actual=section==="questions"?i.question("es",{id:key,en:"fallback"}):section==="notes"?i.hint("es",{id:key}):section==="options"?i.option("es",{en:key}):i.route("es",key,"fallback");
  assert.equal(actual,value);
 }
}
for(const [key,value] of Object.entries(es.strings))assert.equal(i.translate("es",key),value);
for(const lang of ["en","ru","fr","de","es"])assert.equal(i.locale(lang),lang);
assert.equal(i.locale("invalid"),"en");
assert.equal(i.translate("es","Question 3"),"Pregunta 3");
assert.equal(i.translate("es","8 answered"),"Respondidas: 8");
assert.match(i.question("es",{id:"familyStatus:child"}),/^Hijo o hija/);
assert.match(i.plan("es",{title:"Temporary residence — test"},{anchor:"rvp.decree702"}),/Decreto/);
assert.equal(i.translate("en","Find your path to Russia"),"Find your path to Russia");
console.log("Spanish draft locale structural checks passed");
