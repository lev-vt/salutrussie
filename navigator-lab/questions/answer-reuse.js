"use strict";
function makeAnswerReuse(steps,validate){
 const own=(a,k)=>Object.prototype.hasOwnProperty.call(a,k);
 const same=(x,y)=>Array.isArray(x)&&Array.isArray(y)?x.length===y.length&&x.every(v=>y.includes(v)):x===y;
 const initial=new Set(["primaryGoal","citizenships","location","russiaHistory","riskScreen","riskTypes","riskNotice","currentStatus","pendingApplication","statusDates","rvpBasis","rvpPreference","repeatFilingDate"]);
 function active(a){return Object.fromEntries(steps(a).filter(q=>own(a,q.id)).map(q=>[q.id,a[q.id]]))}
 function invalidate(next,id,prior,value){
  const del=(...keys)=>keys.forEach(k=>delete next[k]);
  const prefix=(p)=>Object.keys(next).filter(k=>k.startsWith(p)).forEach(k=>delete next[k]);
  const relatedRegion=()=>del("targetRegion");
  if(id==="primaryGoal"){del("goalDetail","horizon","targetRegion","filingDate","studyInterest");}
  if(id==="goalDetail"){del("horizon","targetRegion","filingDate","studyInterest");}
  if(id==="horizon"){del("filingDate","targetRegion");}
  if(id==="citizenships"){del("currentStatus","pendingApplication","statusDates","rvpBasis","rvpPreference","repeatFilingDate");}
  if(id==="location"){del("russiaHistory","currentCountry","riskScreen","riskTypes","riskNotice","currentStatus","pendingApplication","statusDates","rvpBasis","rvpPreference","repeatFilingDate");}
  if(id==="russiaHistory")del("riskScreen","riskTypes","riskNotice");
  if(id==="riskScreen")del("riskTypes","riskNotice");
  if(id==="riskTypes")del("riskNotice");
  if(id==="currentStatus")del("pendingApplication","statusDates","rvpBasis","rvpPreference","repeatFilingDate");
  if(id==="rvpBasis")del("rvpPreference","repeatFilingDate");
  if(id==="rvpPreference"||id==="statusDates")del("repeatFilingDate");
  if(id==="familyConnections"){
   const keep=Array.isArray(value)?value:[];
   for(const k of Object.keys(next))if(/^family(Status|Residence):/.test(k)&&!keep.includes(k.split(":")[1]))delete next[k];
   if(!keep.includes("spouse"))del("marriageDuration","commonChild");
   del("familyDetail");relatedRegion();
  }
  if(id.startsWith("familyStatus:")||id.startsWith("familyResidence:")){
   if(id.endsWith(":spouse"))del("marriageDuration","commonChild");
   del("familyDetail");relatedRegion();
  }
  if(id==="commonChild"||id==="marriageDuration")del("familyDetail");
  if(id==="russianRoots")del("rootsDetail","formerCitizenship");
  if(id==="educationFacts"){
   const keep=Array.isArray(value)?value:[];
   for(const k of Object.keys(next))if(/^(educationProgram|educationConditions|graduationDate):/.test(k)&&!keep.includes(k.split(":")[1]))delete next[k];
   del("studyInterest","workConditions","workDuration");
  }
  if(id.startsWith("educationProgram:")){const k=id.split(":")[1];del("educationConditions:"+k,"graduationDate:"+k,"workConditions","workDuration");}
  if(id.startsWith("educationConditions:")){del("graduationDate:"+id.split(":")[1],"workConditions","workDuration");}
  if(id==="workFacts"){del("occupation","workConditions","workDuration");relatedRegion();}
  if(id==="occupation")del("workConditions","workDuration");
  if(id==="workConditions")del("workDuration");
  if(id==="investmentFacts"){del("investmentType","investmentBudget");relatedRegion();}
  if(id==="investmentType"){del("investmentBudget");relatedRegion();}
  if(id==="specialStatus")del("recognitionDate");
  // Unknown future question types default to conservative suffix invalidation.
  const known=new Set(["primaryGoal","goalDetail","horizon","citizenships","location","russiaHistory","riskScreen","riskTypes","riskNotice","currentStatus","pendingApplication","statusDates","rvpBasis","rvpPreference","repeatFilingDate","currentCountry","permanentResidence","ageBand","familyConnections","familyDetail","marriageDuration","commonChild","russianRoots","rootsDetail","formerCitizenship","educationFacts","studyInterest","workFacts","occupation","workConditions","workDuration","investmentFacts","investmentType","investmentBudget","specialStatus","recognitionDate","achievements","targetRegion","filingDate"]);
  if(!known.has(id)&&! /^(familyStatus|familyResidence|educationProgram|educationConditions|graduationDate):/.test(id)){
   const old=steps(prior),i=old.findIndex(q=>q.id===id);for(const q of old.slice(i+1))delete next[q.id];
  }
 }
 function edit(a,id,value){
  const old=steps(a),q=old.find(x=>x.id===id),v=validate(q,value);
  if(!v.ok)return {ok:false,reason:v.reason,answers:a};
  if(same(a[id],v.value))return {ok:true,answers:{...a},changed:false,removed:[]};
  const next={...a,[id]:v.value};
  if(own(a,id))invalidate(next,id,a,v.value);
  // Retained answers are tentative until reachable through the new prefix.
  // Validate all reached saved values; a changed option set must be answered again.
  for(let i=0;i<100;i++){
   const path=steps(next),invalid=path.find(q=>own(next,q.id)&&!validate(q,next[q.id]).ok);
   if(invalid){delete next[invalid.id];invalidate(next,invalid.id,a,undefined);continue;}
   if(path.every(q=>own(next,q.id))){const reachable=new Set(path.map(q=>q.id));for(const k of Object.keys(next))if(!reachable.has(k))delete next[k];}
   break;
  }
  return {ok:true,answers:next,changed:true,removed:Object.keys(a).filter(k=>!own(next,k))};
 }
 function position(a){const path=steps(a),i=path.findIndex(q=>!own(a,q.id));return i===-1?path.length:i}
 function progress(a,cursor){const path=steps(a),q=path[cursor];return {answered:path.filter(q=>own(a,q.id)).length,number:cursor+1,phase:q&&initial.has(q.id)?1:2,complete:!q}}
 return {active,edit,position,progress};
}
if(typeof module!=="undefined"&&module.exports)module.exports=makeAnswerReuse;
