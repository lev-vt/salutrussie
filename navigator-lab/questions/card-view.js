"use strict";
function makeCardView(){
 const labels={
  reported_match:{label:"Reported fact to check",tone:"match",ru:"Есть обстоятельство для проверки"},
  future_option:{label:"Possible future option",tone:"future",ru:"Вариант на будущее"},
  individual_review:{label:"Individual legal review",tone:"review",ru:"Индивидуальная юридическая проверка"},
  unassessed:{label:"Not assessed",tone:"neutral",ru:"Пока не оценено"}
 };
 const categories={rvp:"Temporary residence · RVP",rvpo:"Education residence",vnzh:"Permanent residence · VNZh",citizenship:"Citizenship",entry:"Entry and visas",stay:"Lawful stay",work:"Employment",business:"Business"};
 function card(r){
  const status=labels[r.state]||labels.unassessed;
  const prefix=String(r.id).split(".")[0];
  const title=r.id==="rvp.direct_vnzh"?"Check direct permanent residence grounds":r.en;
  return {key:r.key||r.id,id:r.id,title,status:status.label,tone:status.tone,category:categories[r.registry]||categories[prefix]||"Migration pathway",reason:r.reason||"Further facts are needed.",pending:r.pending||"Check legal requirements and documents.",note:r.repeatNote||null,state:r.state,legalConclusion:"not_assessed"};
 }
 function build(result,answers,previous={}){
  const all=Array.isArray(result.all)?result.all:[];
  const hasContext=typeof answers.citizenships==="string"&&!["unknown","prefer_not","none",""].includes(answers.citizenships.trim().toLowerCase())||!!answers.location;
  const candidate=all.filter(r=>["reported_match","future_option"].includes(r.state));
  const top=!result.urgent&&!result.reviewRequired&&!result.pendingReview&&hasContext?(Array.isArray(result.top)?result.top:candidate).slice(0,4):[];
  const topKeys=new Set(top.map(r=>r.key||r.id));
  const remaining=candidate.filter(r=>!topKeys.has(r.key||r.id));
  const groups=[{id:"other",label:result.urgent||result.reviewRequired||result.pendingReview?"Conditional options after legal review":"Other potential pathways",items:remaining.map(card)},{id:"unassessed",label:"Not yet assessed",items:all.filter(r=>r.state==="unassessed").map(card)},{id:"review",label:"Individual legal review",items:all.filter(r=>r.state==="individual_review").map(card)}].filter(g=>g.items.length);
  const items=top.map(card),snapshot=Object.fromEntries(items.map(r=>[r.key,r.state]));
  const hadPrevious=Object.keys(previous).length>0;
  const added=items.filter(r=>!Object.prototype.hasOwnProperty.call(previous,r.key)).length;
  const changed=items.filter(r=>Object.prototype.hasOwnProperty.call(previous,r.key)&&previous[r.key]!==r.state).length;
  let message=result.urgent?"Current immigration issue needs attention first.":result.reviewRequired?"Individual status review is required before selecting a pathway.":result.pendingReview?"Review your pending application first":!hasContext?"Answer a few questions to explore relevant pathways.":items.length?items.length+" pathways highlighted for further checking.":"More information is needed before highlighting pathways.";
  if(hadPrevious&&!result.urgent&&(added||changed))message+=" Pathway suggestions updated.";
  return {items,groups,snapshot,message,urgent:!!result.urgent,riskUnclear:!!result.riskUnclear,hasContext,total:all.length,counts:{highlighted:items.length,other:remaining.length,unassessed:all.filter(r=>r.state==="unassessed").length,review:all.filter(r=>r.state==="individual_review").length}};
 }
 return {build,card};
}
const NavigatorCardView=makeCardView();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorCardView;
