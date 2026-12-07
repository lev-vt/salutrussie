"use strict";
function makeQuestionEngine(G,data){
 const privacy=typeof module!=="undefined"&&module.exports?require("../privacy/privacy-guard.js"):NavigatorPrivacyGuard;
 const byId=Object.fromEntries(data.map(q=>[q.id,q]));
 const own=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
 const arr=(a,k)=>Array.isArray(a[k])?a[k]:[];
 const has=(a,k,...v)=>arr(a,k).some(x=>v.includes(x));
 const exclusive=["none","unknown","prefer_not"];
 const present=(a,k)=>own(a,k);
 const group=a=>G.PRIMARY_GOALS.find(g=>g.id===a.primaryGoal);
 const detail=a=>group(a)?.details.find(d=>d[0]===a.goalDetail)?.[0];
 const outcome=a=>detail(a)||group(a)?.defaultGoal||"unsure";
 const horizonNeeded=a=>["temporary","visit","family","work","study","business","investment","both","unsure"].includes(outcome(a));
 const long=a=>["settle","citizenship","rvp","vnzh"].includes(outcome(a))||["settle","citizenship","multi","unknown"].includes(a.horizon)||a.primaryGoal==="unsure";
 const statusGoal=a=>a.primaryGoal==="status";
 const riskRelevant=a=>a.location==="ru"||a.russiaHistory!=="no"||statusGoal(a)||["current","past"].includes(a.riskScreen);
 const hasConnection=a=>a.location==="ru"||a.russiaHistory==="yes"||statusGoal(a);
 const critical=a=>a.riskScreen==="current"&&has(a,"riskTypes","detained","removal","register","expiry","refusal","ban");
 const potentialUrgent=a=>a.riskScreen==="current"||statusGoal(a);
 const yesNo=(k)=>["yes","no"].includes(k);
 const showWork=a=>long(a)||a.primaryGoal==="workStudy"||a.primaryGoal==="businessInvestment";
 const showEducation=a=>long(a)||a.primaryGoal==="workStudy";
 const q=(id,extra={})=>({...byId[id],...extra,sourceId:id});
 const options=(triples)=>triples.map(([id,en,ru])=>({id,en,ru:ru||en}));
 function steps(a){
  const out=[];
  const add=(id,extra)=>out.push(q(id,extra));
  const require=(id,extra)=>{add(id,extra);return present(a,extra?.id||id);};
  if(!require("primaryGoal",{options:G.PRIMARY_GOALS.map(g=>({id:g.id,en:g.en,ru:g.ru}))}))return out;
  // Early safety screen for status cases; no redundant goal detail/horizon.
  if(!require("citizenships",{type:"country_text",notes:"Enter all citizenships, separated by commas, or choose an alternative below. Do not enter passport details."}))return out;
  if(!require("location"))return out;
  if(a.location!=="ru"&&!require("russiaHistory"))return out;
  if(riskRelevant(a)){
   if(!require("riskScreen"))return out;
   if(["current","past"].includes(a.riskScreen)){
    if(!require("riskTypes"))return out;
    if(has(a,"riskTypes","detained","removal","ban","refusal","expiry")&&!require("riskNotice"))return out;
   }
  }
  if(a.location==="ru"||statusGoal(a)){
   if(!require("currentStatus"))return out;
   if((statusGoal(a)||a.currentStatus==="other"||!potentialUrgent(a)&&["visa","visafree","rvp","rvpo","vnzh"].includes(a.currentStatus))&&!require("pendingApplication"))return out;
   if(a.location==="ru"&&["visa","visafree","rvp","rvpo","vnzh"].includes(a.currentStatus)&&!require("statusDates",{notes:"Optional. This is not a registration deadline."}))return out;
  }
  // Critical and current problem screens finish early, with other routes expressly pending.
  if(critical(a)||potentialUrgent(a))return out;
  if(a.currentStatus==="rvp"&&a.location==="ru"){
   if(!require("rvpBasis"))return out;
   if(a.rvpBasis==="702"){
    if(!require("rvpPreference"))return out;
    if(a.rvpPreference!=="vnzh"&&!require("repeatFilingDate"))return out;
   }
  }
  if(group(a)?.details.length&&!require("goalDetail",{options:options(group(a).details),notes:"Choose the closest option."}))return out;
  if(horizonNeeded(a)&&!require("horizon",{options:options(G.HORIZONS)}))return out;
  if(statusGoal(a))return out;
  if(a.location==="abroad"&&!require("currentCountry",{type:"country_text",notes:"Country only. No address."}))return out;
  if(!require("permanentResidence",{type:"country_text",notes:"Enter all relevant countries, or choose None. Do not include an address."}))return out;
  if(long(a)||a.primaryGoal==="workStudy"||a.primaryGoal==="businessInvestment"){
   if(!require("ageBand"))return out;
  }
  // For a short visit, ask only broad family screen; other grounds remain unassessed.
  if(!require("familyConnections"))return out;
  for(const relation of arr(a,"familyConnections").filter(x=>!exclusive.includes(x))){
   const rel=byId.familyConnections.options.find(x=>x.id===relation);
   if(!rel)continue;
   if(!require("familyStatus",{id:"familyStatus:"+relation,type:"multi",en:rel.en+": what immigration status applies?",ru:rel.ru+": какой миграционный статус?",notes:"Select all that apply if more than one person. Individual relationships and documents remain for review."}))return out;
   if(!require("familyResidence",{id:"familyResidence:"+relation,type:"multi",en:rel.en+": where do they live?",ru:rel.ru+": где проживают?",notes:"Select all that apply. Do not infer which status belongs to which person."}))return out;
  }
  if(long(a)&&has(a,"familyStatus:spouse","russian")){
   if(!require("marriageDuration"))return out;
   if(!require("commonChild"))return out;
  }
  if(long(a)&&(has(a,"familyConnections","child","other")||has(a,"familyStatus:spouse","russian")&&a.commonChild==="yes")&&!require("familyDetail"))return out;
  if(long(a)){
   if(!require("russianRoots"))return out;
   if(has(a,"russianRoots","formerCit","documents")&&!require("formerCitizenship"))return out;
   if(has(a,"russianRoots","self","ancestor")&&!require("rootsDetail",{type:"short_text_optional",notes:"Country or territory and relationship only; optional. No exact addresses."}))return out;
  }
  if(showEducation(a)){
   if(!require("educationFacts"))return out;
   for(const kind of ["current","completed"].filter(k=>has(a,"educationFacts",k))){
    const prefix=kind==="current"?"Current education":"Completed education";
    if(!require("educationProgram",{id:"educationProgram:"+kind,type:"single",en:prefix+": what type of programme?",notes:"If several programmes apply, select the most relevant; other programmes remain unassessed."}))return out;
    if(!require("educationConditions",{id:"educationConditions:"+kind,type:"multi",en:prefix+": which conditions apply?",notes:"Unselected conditions remain unconfirmed. Select all known facts."}))return out;
    if(kind==="completed"&&has(a,"educationConditions:completed","rvpo")&&!require("graduationDate",{id:"graduationDate:completed"}))return out;
   }
   if(!has(a,"educationFacts","current")&&detail(a)!=="study"&&!(a.primaryGoal==="workStudy"&&detail(a)==="both")&&!require("studyInterest"))return out;
  }
  if(showWork(a)){
   if(!require("workFacts"))return out;
   if(has(a,"workFacts","employed","past","offer","looking")||detail(a)==="work"){
    if(!require("occupation"))return out;
    if(has(a,"workFacts","employed","past","offer")&&!require("workConditions"))return out;
    if(has(a,"workFacts","employed","past")&&!require("workDuration",{type:"short_text_optional",notes:"Optional, e.g. 2 years total; 1 year uninterrupted. Do not enter employer details."}))return out;
   }
  }
  if(long(a)||a.primaryGoal==="businessInvestment"){
   if(!require("investmentFacts"))return out;
   if(has(a,"investmentFacts","existing","own","invest")&&!require("investmentType"))return out;
   if(has(a,"investmentFacts","invest")&&!require("investmentBudget"))return out;
  }
  if(long(a)){
   if(!require("specialStatus"))return out;
   if(has(a,"specialStatus","883","883_family")&&!require("recognitionDate"))return out;
   if(!require("achievements"))return out;
  }
  if((has(a,"familyStatus:spouse","russian")||has(a,"workFacts","employed","offer")||has(a,"investmentType","property"))&&!require("targetRegion",{type:"short_text_optional",notes:"Region or city only; optional."}))return out;
  if(long(a)&&!require("filingDate",{notes:"Approximate date if known. This does not determine legal eligibility."}))return out;
  return out;
 }
 function validate(q,value){
  if(!q)return {ok:false,reason:"No active question."};
  if(q.type==="multi"){
   if(!Array.isArray(value)||!value.length||new Set(value).size!==value.length||value.some(v=>!q.options.some(o=>o.id===v))||value.some(v=>exclusive.includes(v))&&value.length>1)return {ok:false,reason:"Select one or more compatible options."};
   return {ok:true,value:[...value]};
  }
  if(q.type==="single"){
   if(!q.options.some(o=>o.id===value))return {ok:false,reason:"Choose one option."};
   return {ok:true,value};
  }
  if(typeof value!=="string")return {ok:false,reason:"Enter a value or choose an alternative."};
  const v=value.trim();
  if(!v||v.length>160)return {ok:false,reason:"Enter a short answer or choose an alternative."};
  if(exclusive.includes(v)){
   if(v==="none"&&q.sourceId!=="permanentResidence")return {ok:false,reason:"This alternative is not available."};
   return {ok:true,value:v};
  }
  if(q.type==="date_optional"&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v))return {ok:false,reason:"Choose a date or Not sure."};
  if(!privacy.checkText(q,v))return {ok:false,reason:"Please use only the requested general information, without contact details or document numbers, or choose the private option."};
  return {ok:true,value:v};
 }
 const reuse=(typeof module!=="undefined"&&module.exports?require("./answer-reuse.js"):makeAnswerReuse)(steps,validate);
 function edit(a,id,value){return reuse.edit(a,id,value)}
 function nextQuestion(a){return steps(a).find(q=>!present(a,q.id))||null}
 function topics(a){
  const t=[["Entry and current status","Review the legal basis for entry and stay."]];
  if(potentialUrgent(a))t.unshift(["Prompt individual review","Your situation may involve legal deadlines. Other pathways remain unassessed."]);
  if(critical(a))return t;
  if(long(a)||a.primaryGoal==="settle"||a.primaryGoal==="citizenship")t.push(["Residence and citizenship grounds","Compare possible residence and citizenship options; legal checks pending."]);
  if(has(a,"familyConnections","spouse","parent","child","grandparent","grandchild","other"))t.push(["Family circumstances","Check relationship, residence and individual documents."]);
  if(showEducation(a)||has(a,"educationFacts","current","completed"))t.push(["Education","Explore relevant education-related options."]);
  if(showWork(a))t.push(["Employment and qualifications","Explore relevant work and professional options."]);
  if(long(a)||a.primaryGoal==="businessInvestment")t.push(["Business and investment","Explore business-related alternatives, not eligibility."]);
  if(long(a))t.push(["Special programmes","Check all relevant citizenships, residence rights and programme conditions; nothing is confirmed."]);
  return t;
 }
 return {steps,validate,edit,nextQuestion,topics,critical,potentialUrgent,exclusive,present,activeAnswers:reuse.active,nextPosition:reuse.position,progress:reuse.progress};
}
const NavigatorQuestionEngine=makeQuestionEngine(typeof module!=="undefined"&&module.exports?require("../goals.js"):NavigatorGoals,typeof module!=="undefined"&&module.exports?require("./question-data.js"):NavigatorQuestionData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorQuestionEngine;
