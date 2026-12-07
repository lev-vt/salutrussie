"use strict";
function makeResultView(){
 const goals={temporary:"Visit or live in Russia temporarily",settle:"Long-term move or family reunification",citizenship:"Russian citizenship",workStudy:"Work or study",businessInvestment:"Business or investment",status:"Current immigration status",unsure:"Explore options"};
 const statuses={visa:"Visa",visafree:"Visa-free stay",rvp:"RVP",rvpo:"RVPO",vnzh:"VNZh",protection:"Protection status",citizen:"Russian citizen",other:"Other status / pending application"};
 const missing=v=>v==null||["unknown","prefer_not",""].includes(v);
 const safe=v=>missing(v)?"Not specified":String(v);
 function build(a,screen,roadmap){
  const urgent=!!screen.urgent||!!roadmap.urgent||a.riskScreen==="current"||a.primaryGoal==="status";
  const primary=urgent||screen.reviewRequired?null:roadmap.primary&&!roadmap.primary.alternativeGoal?roadmap.primary:null;
  const alternatives=urgent||screen.reviewRequired?[]:[...new Map((roadmap.alternatives||[]).filter(p=>p.id!==primary?.id).map(p=>[p.id,p])).values()];
  if(!urgent&&!screen.reviewRequired&&roadmap.primary?.alternativeGoal&&!alternatives.some(p=>p.id===roadmap.primary.id))alternatives.unshift(roadmap.primary);
  const routes=new Map((screen.all||[]).map(r=>[r.id,r]));
  const plan=p=>({id:p.id,title:p.en,steps:p.steps||[],basis:p.basisState==="reported_status"?"Based on your reported existing status":p.basisState==="reported_match"?"Based on a reported circumstance":p.basisState==="future_option"?"Based on your stated plans":"Conditional strategy",objective:p.alternativeGoal&&!p.reviewNote?"Different or partial objective":"Strategy to check",reason:routes.get(p.anchor)?.reason||"Review your reported circumstances and documents.",pending:p.reviewNote||routes.get(p.anchor)?.pending||"Verify the applicable conditions and documents."});
  const profile=[["Main goal",goals[a.primaryGoal]||"Not specified"],["Citizenship(s)",safe(a.citizenships)],["Current location",a.location==="ru"?"In Russia":a.location==="abroad"?"Outside Russia":"Not specified"],["Current Russian status",statuses[a.currentStatus]||"Not specified"]];
  if(a.permanentResidence&&!missing(a.permanentResidence))profile.push(["Permanent residence abroad",a.permanentResidence==="none"?"None reported":safe(a.permanentResidence)]);
  if(a.currentStatus==="rvp"){
   profile.push(["Current RVP basis",a.rvpBasis==="702"?"Under Decree 702":a.rvpBasis==="other"?"On another basis":"Not specified"]);
   profile.push(["Current permit expiry",safe(a.statusDates)]);
   if(a.rvpBasis==="702"&&a.rvpPreference)profile.push(["Preferred next step",({repeat:"Apply for another RVP under Decree 702",vnzh:"Transition to VNZh",compare:"Compare both options"})[a.rvpPreference]||"Not specified"]);
   if(a.rvpBasis==="702"&&a.repeatFilingDate)profile.push(["Planned repeat application date",safe(a.repeatFilingDate)]);
  }
  const unresolved=[...new Set([...(screen.countryScreen?.citizenships?.unresolved||[]),...(screen.countryScreen?.permanentResidence?.unresolved||[])])];
  const next=urgent?(roadmap.nextActions||[]):primary?primary.steps.slice(0,2):(roadmap.nextActions||[]);
  const mode=urgent?"urgent":primary?"strategy":alternatives.length?"compare":"review";
  return {mode,urgent,stayWorkNotices:urgent||screen.reviewRequired?[]:[...(screen.stayWorkNotices||[])],heading:urgent?"Your next step: legal review":"Your personal immigration roadmap",profile,primary:primary?plan(primary):null,alternatives:alternatives.map(plan),next,unresolved,riskUnclear:!!screen.riskUnclear,unplannedCount:(roadmap.unplanned||[]).length,releaseEnabled:false,commercial:{guideVisible:!urgent&&!screen.reviewRequired,guideEnabled:false,consultationVisible:true,checkoutEnabled:false},notice:screen.reviewRequired&&!urgent?"Individual review is required before choosing a migration strategy.":urgent?"Resolve the current issue before relying on a routine immigration strategy. Other possibilities remain conditional.":"This free result is based on your reported answers. It is not a legal eligibility determination. No status, timing or outcome is guaranteed."};
 }
 return {build};
}
const NavigatorResultView=makeResultView();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorResultView;
