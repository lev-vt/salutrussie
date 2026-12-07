"use strict";
function makeServiceEngine(data){
 const arr=(a,k)=>Array.isArray(a[k])?a[k]:[];
 const has=(a,k,...v)=>arr(a,k).some(x=>v.includes(x));
 function build(a,screen,roadmap,lang="en"){
  const l=data.languages.includes(lang)?lang:"en";
  const urgent=!!screen.urgent||!!roadmap.urgent||a.riskScreen==="current"||a.primaryGoal==="status";
  const card=(id,reason)=>{const s=data.catalog[id];return {id,title:l==="ru"?s.ru:s.en,description:s.description,reason,href:"../"+s.languagePaths[l],lang:l,price:null,action:"Explore service",scopeStatus:s.scopeStatus}};
  if(urgent)return {mode:"urgent",cards:[card("disputes","A current immigration issue or status question needs individual review.")],contactUrl:data.contactUrl,contactLabel:"Contact a lawyer about your situation",notice:"If a decision, detention or deadline is involved, seek prompt qualified legal help. No response time or outcome is guaranteed.",checkoutEnabled:false,bookingEnabled:false};
  if(screen.reviewRequired)return {mode:"review",cards:[card("strategy","Verify the reported citizenship or applicant-specific requirements before choosing a migration procedure.")],contactUrl:data.contactUrl,contactLabel:"Contact SalutRussie",notice:"Individual review is optional; no purchase, eligibility or response time is guaranteed. Your answers are not transmitted by these links.",checkoutEnabled:false,bookingEnabled:false};
  if(screen.pendingReview||roadmap.pendingReview)return {mode:"review",cards:[card("strategy","Review the pending immigration application before choosing another procedure.")],contactUrl:data.contactUrl,contactLabel:"Contact SalutRussie",notice:"Individual review is optional; no purchase, eligibility or response time is guaranteed. Your answers are not transmitted by these links.",checkoutEnabled:false,bookingEnabled:false};
  const primary=roadmap.primary&&!roadmap.primary.alternativeGoal?roadmap.primary:null;
  const refs=new Set(primary?[primary.anchor,...primary.steps.flatMap(s=>s.refs||[])].filter(Boolean):[]);
  const primaryRef=primary?.anchor||"";
  const candidates=(screen.all||[]).filter(r=>["reported_match","future_option"].includes(r.state));
  const hasRisk=!!screen.riskUnclear;
  const isBusiness=a.primaryGoal==="businessInvestment"||has(a,"investmentFacts","existing","own","invest")||refs.has("vnzh.investor");
  const consultation=hasRisk||isBusiness||a.primaryGoal==="citizenship"||a.horizon==="citizenship"||!primary?"strategy":a.primaryGoal==="temporary"?"specific":"comprehensive";
  const selected=[card(consultation,"Review the reported circumstances and verify which legal options apply.")];
  const suggested=[];
  const add=(id,why)=>{if(!suggested.some(x=>x.id===id))suggested.push(card(id,why));};
  if(hasRisk)add("disputes","You reported a past or uncertain migration issue; assess its consequences individually.");
  if(refs.has("rvp.decree702"))add("702","Your conditional strategy includes Decree 702.");
  if(refs.has("rvpo.initial")||refs.has("rvpo.to_vnzh")||a.currentStatus==="rvpo")add("students","Education or education residence is relevant to your reported circumstances.");
  if(primaryRef.startsWith("cit."))add("citizenship","The selected strategy involves a citizenship procedure.");
  if(primaryRef.startsWith("vnzh.")&&!refs.has("vnzh.investor"))add("vnzh","The selected strategy involves permanent residence.");
  if(primaryRef.startsWith("rvp.")&&!refs.has("rvp.decree702"))add("rvp","The selected strategy involves temporary residence.");
  if(isBusiness){
   if(refs.has("vnzh.investor")||has(a,"investmentFacts","existing","invest")||a.goalDetail==="investment")add("invest","You reported investment plans or existing assets; criteria and risks require separate verification.");
   if(a.goalDetail==="business"||has(a,"investmentFacts","own")||refs.has("business.ownership"))add("business","You reported business plans; company ownership and immigration status are separate matters.");
   if(refs.has("vnzh.investor")||has(a,"investmentFacts","existing","invest"))add("due","Independent review may be relevant before undertaking a specific investment.");
   if(!suggested.some(x=>["business","invest"].includes(x.id)))add("business","Your stated goal includes business or investment.");
  }
  if(a.goalDetail==="study"||has(a,"educationFacts","current","completed"))add("students","Your education plans or prior studies may need individual review.");
  if([...refs].some(r=>/family|marriage|cit\.parent|cit\.child/.test(r)))add("family","Your conditional strategy involves family circumstances.");
  if(a.primaryGoal==="temporary"||a.goalDetail==="work"||[...refs].some(r=>/^(entry|stay|work)\./.test(r)))add("visas","Entry, employment or lawful stay may require separate advice.");
  if(a.primaryGoal==="citizenship"||a.horizon==="citizenship")add("citizenship","Your stated goal includes citizenship, subject to all prerequisites.");
  if(primary&&suggested.length===0)add("docs","Review documents needed for the proposed strategy.");
  if(!primary&&!suggested.length&&candidates.length===0)add("docs","A lawyer can identify which evidence is relevant; no document package is assumed necessary.");
  return {mode:"routine",cards:[...selected,...suggested.slice(0,2)],contactUrl:data.contactUrl,contactLabel:"Contact SalutRussie",notice:"Optional services. Scope, fees and availability are agreed individually. Your free result does not require a purchase. No answers are sent by these links.",checkoutEnabled:false,bookingEnabled:false};
 }
 return {build};
}
const NavigatorServiceEngine=makeServiceEngine(typeof module!=="undefined"&&module.exports?require("./service-data.js"):NavigatorServiceData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorServiceEngine;
