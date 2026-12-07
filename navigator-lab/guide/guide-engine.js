"use strict";
function makeGuideEngine(data){
 const advice=typeof module!=="undefined"&&module.exports?require("./document-advice.js"):NavigatorDocumentAdvice;
 const registry=new Map(data.routes.map(r=>[r.id,r]));
 const item=(label,note)=>({label,note,status:"to_verify"});
 const checks={
 verify:[item("Identity and immigration documents","Confirm applicable travel documents, citizenships, existing permits and lawful stay. Do not send originals or identifying details through the public navigator."),item("Restrictions and filing position","Review decisions, restrictions, legal capacity and any individual exceptions before committing to a route.")],
 entry:[item("Entry document and travel dates","Verify the appropriate visa or visa-free basis, passport validity, authorized stay and entry conditions.")],
 entry702:[item("Entry under the selected programme","Check whether a special private visa is appropriate, or another lawful entry/stay procedure applies.")],
 student_entry:[item("Student entry and stay","Confirm the educational institution's invitation and relevant immigration procedure.")],
 admission:[item("Programme and institution","Check admission requirements, study form, institution and programme status against the selected immigration route.")],
 rvp:[item("RVP application file","Verify application form, route evidence, identity documents, translation/legalization, medical and language requirements, criminal-record documents and exceptions as applicable.")],
 repeat702:[item("Existing RVP and future application window","Verify issue and expiry dates, applicable edition and repeat-application procedure; do not assume automatic extension.")],
 rvpo:[item("Enrolment and programme evidence","Check full-time status, institution, programme and official enrolment documentation; verify which supporting documents are required.")],
 graduate:[item("Completion documents and continued status","Verify graduation evidence, previous RVPO and status during any transition.")],
 vnzh:[item("Permanent residence application file","Confirm route-specific basis, prior residence where required, applicable supporting documents and any exemptions.")],
 citizenship:[item("Citizenship application file","Identify the exact procedure and its residence, language, documentary and other conditions before compiling the final checklist.")],
 recognition:[item("Official recognition procedure","Verify recognition status, authorized procedure, documents and dates; achievements alone do not confirm eligibility.")],
 investment:[item("Investment evidence and independent review","Verify which statutory criterion is relevant, ownership, valuation, tax or project documents as applicable; do not commit funds on this draft.")],
 maintain:[item("Ongoing obligations","Review applicable notification, residence, absence, employment and document-validity requirements.")],
 prerequisites:[item("Route-specific prerequisites","Confirm whether prior residence or another special status is required; compare independent alternatives.")],
 purpose:[item("Purpose of entry, stay and employment","Verify the correct authorization, contract or other route-specific documents and ongoing obligations.")],
 urgent_review:[item("Decision and relevant dates","Arrange prompt individual legal review. Do not use this draft to calculate appeal or departure deadlines.")]
 };
 const extra={
 "rvp.decree702":[item("Qualifying citizenship or permanent residence evidence","Confirm every relevant citizenship and right of permanent residence, the operative list and other programme conditions; do not collect political beliefs in this prototype.")],
 "rvpo.to_vnzh":[item("Earlier RVPO and graduation evidence","Review qualifying education, previous RVPO and the relevant filing window.")],
 "vnzh.honours_degree":[item("Honours degree evidence","Verify the diploma, programme, accreditation and study form.")],
 "vnzh.investor":[item("Criterion-specific investment evidence","Identify the relevant criterion before selecting evidence of assets, tax payments or qualifying investment.")],
 "vnzh.russian_family":[item("Family relationship and residence evidence","Verify exact legal relationship, relative's citizenship and residence, and applicable exceptions.")],
 "rvp.marriage":[item("Marriage and family evidence","Verify duration, residence, common-child circumstances where relevant, and filing region.")],
 "vnzh.kzmdua":[item("Nationality evidence","Verify current citizenship documents and the applicable direct-residence procedure.")],
 "vnzh.decree883_principal":[item("Recognition evidence","Verify the official recognition and relevant dates.")],
 "work.eaeu":[item("Contract and nationality evidence","Verify the applicable treaty conditions, contract and lawful stay.")]
 };
 const clean=v=>typeof v==="string"?v.slice(0,350):"";
 // Authored legal prose may contain a full route-specific caveat. Keep the existing shorter bound for reported profile values.
 const cleanLegal=v=>typeof v==="string"?v.slice(0,1000):"";
 function build({result,roadmap,screen}){
  if(!result||!roadmap||!screen)throw Error("Missing assessment input");
  if(result.urgent||roadmap.urgent||screen.urgent)return {mode:"urgent_review",previewAllowed:false,issuanceAllowed:false,checkoutAllowed:false,reason:"Current immigration problem requires individual review; no routine paid guide."};
  if(result.pendingReview||roadmap.pendingReview||screen.pendingReview)return {mode:"pending_review",previewAllowed:false,issuanceAllowed:false,checkoutAllowed:false,reason:"A pending immigration application requires individual review before a routine guide can be prepared."};
  if(!result.primary||!roadmap.primary||result.primary.id!==roadmap.primary.id||roadmap.primary.alternativeGoal)return {mode:"comparison_required",previewAllowed:false,issuanceAllowed:false,checkoutAllowed:false,reason:"No single coherent strategy selected; compare conditional options first."};
  const primary=roadmap.primary,used=new Set();
  const stages=primary.steps.map((s,i)=>{
   const refs=[...new Set(s.refs||[])];for(const id of refs)used.add(id);
   const tasks=[...(checks[s.id]||[item("Procedure-specific evidence","Confirm the actual requirements and documents with a legal reviewer.")]),...refs.flatMap(id=>extra[id]||[])];
   return {number:i+1,id:s.id,title:clean(s.en),purpose:cleanLegal(s.detail),refs,checklist:tasks,authority:{status:"verification_required",value:null},filingProcedure:{status:"verification_required",value:null},timing:{status:"verification_required",value:null},officialFee:{status:"verification_required",amount:null,currency:null},otherCosts:{status:"verification_required",amount:null,currency:null}};
  });
  if(primary.anchor)used.add(primary.anchor);
  const missingRefs=[...used].filter(id=>!registry.has(id));
  const sources=[...used].filter(id=>registry.has(id)).map(id=>{const r=registry.get(id);return {routeId:id,title:r.en,provision:r.provision,sourceIds:r.sourceIds||[],legalStatus:"unverified_registry_reference",reviewed:false}});
  const allowedFields=new Set(["Main goal","Citizenship(s)","Current location","Current Russian status","Permanent residence abroad"]);
  const profile=(result.profile||[]).filter(([k])=>allowedFields.has(k)).map(([k,v])=>[k,clean(v)]);
  const alternatives=(result.alternatives||[]).map(a=>({title:clean(a.title),objective:clean(a.objective),basis:clean(a.basis),pending:cleanLegal(a.pending)}));
  return {version:"0.1",mode:"draft",previewAllowed:true,issuanceAllowed:false,checkoutAllowed:false,language:"en",asOf:data.asOf,title:"Personal immigration guide",watermark:"DEVELOPMENT SAMPLE — NOT FOR SALE",profile,documentAdvice:advice.plan(roadmap,screen),strategy:{title:clean(result.primary.title),basis:clean(result.primary.basis),reason:clean(result.primary.reason),pending:cleanLegal(result.primary.pending)},stages,alternatives,sources,missingRefs,unassessedCount:(screen.all||[]).filter(r=>r.state==="unassessed").length,unresolvedCountries:(result.unresolved||[]).length,risks:["All information is based on reported facts, not verified documents.","Check applicable exceptions, current status and operative law before filing.","Re-check future-law changes at the actual filing date.",...(result.riskUnclear?["Past or uncertain immigration issues require individual review."]:[]),...(result.stayWorkNotices||[]),...(result.procedureNotices||[])],costSummary:{status:"verification_required",officialTotal:null,otherTotal:null,currency:null},releaseBlockers:["Legal source audit and predicate approval are incomplete.","Document lists, filing authorities, procedural requirements, official fees and applicable deadlines are not verified for issuance.","No payment, secure generation, delivery or reviewer approval workflow is connected.",...(missingRefs.length?["Unresolved route references."]:[]),...(result.unresolved?.length?["Unrecognized country input."]:[])]};
 }
 return {build};
}
const NavigatorGuideEngine=makeGuideEngine(typeof module!=="undefined"&&module.exports?require("../questions/route-data.js"):NavigatorRouteData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorGuideEngine;
