"use strict";
const assert=require("node:assert/strict"),P=require("./privacy-guard.js"),E=require("../questions/question-engine.js");
const q=E.steps({primaryGoal:"settle"}).at(-1);
for(const v of ["test@example.com","+7 999 123 45 67","1234 567890","https://example.com"])assert.ok(!E.validate(q,v).ok);
for(const v of ["France, Canada","prefer_not"])assert.ok(E.validate(q,v).ok);
assert.ok(P.checkText({type:"short_text_optional"},"2 years total; 1 year uninterrupted"));
assert.ok(P.checkText({type:"date_optional"},"2026-12-06"));
const risk=E.steps({primaryGoal:"status",citizenships:"France",location:"ru",riskScreen:"current"}).at(-1);assert.equal(risk.id,"riskTypes");assert.ok(!risk.options.some(o=>o.id==="medical"));
console.log("Privacy guard checks passed");

// Accidental identifiers across locales; not a comprehensive identifier detector.
for(const v of ["١٢٣٤٥٦٧٨","１２３４５６７８","passeport: ABCDEF","Reisepass: ABCDEF","pasaporte: ABCDEF","护照：ABCDEF","France\u202eCanada"])assert.equal(P.checkText({type:"short_text_optional"},v),false,v);
for(const v of ["France, Canada","中国","2 years total; 1 year uninterrupted","São Paulo","Deutschland","2026-12-07"])assert.equal(P.checkText({type:v==="2026-12-07"?"date_optional":"short_text_optional"},v),true,v);
