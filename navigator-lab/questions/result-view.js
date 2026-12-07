"use strict";
function makeResultView(){
 const goals={temporary:"Visit or live in Russia temporarily",settle:"Long-term move or family reunification",citizenship:"Russian citizenship",workStudy:"Work or study",businessInvestment:"Business or investment",status:"Current immigration status",unsure:"Explore options"};
 const statuses={visa:"Visa",visafree:"Visa-free stay",rvp:"RVP",rvpo:"RVPO",vnzh:"VNZh",protection:"Protection status",citizen:"Russian citizen",other:"Other status / pending application"};
 const missing=v=>v==null||["unknown","prefer_not",""].includes(v);
 const safe=v=>missing(v)?"Not specified":String(v);
 const procedureNoticeText={
  "heading": "Procedures to prepare for",
  "registration": "Check migration registration at your actual place of stay with the host. The general notification period is seven working days; special accommodation, treaty and programme rules may differ. Registration alone does not extend lawful stay.",
  "residenceRegistration": "After receiving RVP, RVPO or VNZh, check residence registration if you have the right to use the dwelling. The general period is seven working days from receipt of the permit or arrival at the chosen residence. If residence registration is not available, check the separate stay-registration rules.",
  "moscow": "If you will stay in Moscow or Moscow Oblast, check whether the special migration-registration experiment and the Amina app apply to your visa-free stay. Certain non-work stays exceeding 90 days have been included since 1 September 2026. Category, exceptions and actual residence must be verified; location alone is not enough.",
  "medical": "For covered work arrivals or non-work arrivals for over 90 days, check medical examination and biometrics separately. Since 1 September 2026, the general initial medical deadline for covered arrivals is 30 calendar days from entry; the usual biometrics deadlines are 30 days for work and 90 days for the specified non-work stays. Check prior examinations, exemptions and any change of purpose; use an authorized clinic and request a paper extract if needed.",
  "repeat": "For covered temporary stays, verify repeat medical examination: normally within 30 calendar days after one year from the previous examination. Prior examinations and exemptions matter; highly qualified specialists and their families have a separate repeat-examination rule.",
  "hqs": "For highly qualified specialists and their families, check the special repeat-medical rule: generally 30 calendar days from the work-permit extension decision, or entry if abroad on that date. Verify the actual status and dates.",
  "permitMedical": "For RVP, RVPO or VNZh applications, verify the procedure-specific medical documents, authorized medical organization and fingerprinting requirements. The filing route determines the deadlines; do not reuse the temporary-stay deadline automatically.",
  "language": "Before paying for a language exam for RVP, VNZh, a patent or ordinary work permit, check the required level, statutory exemptions and whether an existing recognized education document or certificate is sufficient. The rules differ by procedure.",
  "decreeLanguage": "For the RVP route under Decree 702 or the qualifying RVP route under Decree 883, the language, history and law proof requirement is waived. Verify the exact basis; a later VNZh or citizenship application has separate rules.",
  "rvpoLanguage": "RVPO is not listed among the procedures requiring the migration language certificate under Article 15.1 of Law 115-FZ. Admission or study requirements and any later VNZh or citizenship procedure are separate.",
  "citLanguage": "Citizenship has its own language, history and law requirements and exemptions. Check the chosen citizenship basis and accepted evidence; do not carry over RVP or VNZh exemptions automatically."
};
 const procedureChecks=(a,screen,roadmap,N)=>{
 const out=[],add=k=>out.push(N[k]),has=(k,...vs)=>Array.isArray(a[k])&&a[k].some(x=>vs.includes(x));
 if(screen.urgent||screen.reviewRequired||roadmap.urgent||a.riskScreen==="current"||a.primaryGoal==="status")return out;
 const plan=roadmap.primary&&!roadmap.primary.alternativeGoal?roadmap.primary:null;
 const steps=plan?.steps||[],ids=new Set(steps.map(s=>s.id)),anchor=plan?.anchor||"";
 const resident=["rvp","rvpo","vnzh"].includes(a.currentStatus);
 const temporary=["visa","visafree"].includes(a.currentStatus);
 const trip=a.location==="ru"||a.location==="abroad"&&!!a.primaryGoal&&a.primaryGoal!=="unsure"||temporary;
 const work=has("workFacts","employed")||has("workConditions","contract","patent","permit","hqs")||a.primaryGoal==="workStudy"&&["work","both"].includes(a.goalDetail)||/^work\./.test(anchor);
 const long=["multi","settle","citizenship"].includes(a.horizon)||["settle","citizenship"].includes(a.primaryGoal)||has("educationFacts","current")||a.primaryGoal==="workStudy"&&["study","both"].includes(a.goalDetail);
 const rvp=ids.has("rvp")||ids.has("repeat702"),rvpo=ids.has("rvpo"),vnzh=ids.has("vnzh");
 const application=rvp||rvpo||vnzh;
 const decreeRvp=rvp&&steps.filter(s=>["rvp","repeat702"].includes(s.id)).every(s=>s.refs?.length&&s.refs.every(id=>["rvp.decree702","rvp.decree883_principal","rvp.decree883_family"].includes(id)));
 const hqs=has("workConditions","hqs");
 const moscow=/^(moscow|moskva|moscow oblast|moscow region|москва|московская область|московская обл\.?|подмосковье|moscou|oblast de moscou|moskau|oblast moskau|moscú|región de moscú|莫斯科|莫斯科市|莫斯科州)$/iu.test(String(a.targetRegion||"").normalize("NFKC").trim());
 if(trip&&!resident)add("registration");
 if(resident||application)add("residenceRegistration");
 if(moscow&&!resident&&a.currentStatus!=="visa"&&(a.currentStatus==="visafree"||a.location==="abroad"&&(work||long||a.horizon==="year")))add("moscow");
 const med=!resident&&(work||long||a.horizon==="year")&&(trip||!!plan);
 if(med){add("medical");if(hqs)add("hqs");else if(a.location==="ru"||temporary)add("repeat");}
 if(application)add("permitMedical");
 if((rvp&&!decreeRvp)||vnzh||!resident&&!hqs&&(has("workConditions","patent","permit")||anchor==="work.permit"||anchor==="work.patent"))add("language");
 if(decreeRvp)add("decreeLanguage");
 if(rvpo)add("rvpoLanguage");
 if(ids.has("citizenship")||a.primaryGoal==="citizenship")add("citLanguage");
 return out;
};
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
  return {mode,urgent,procedureNotices:procedureChecks(a,screen,roadmap,procedureNoticeText),stayWorkNotices:urgent||screen.reviewRequired?[]:[...(screen.stayWorkNotices||[])],heading:urgent?"Your next step: legal review":"Your personal immigration roadmap",profile,primary:primary?plan(primary):null,alternatives:alternatives.map(plan),next,unresolved,riskUnclear:!!screen.riskUnclear,unplannedCount:(roadmap.unplanned||[]).length,releaseEnabled:false,commercial:{guideVisible:!urgent&&!screen.reviewRequired,guideEnabled:false,consultationVisible:true,checkoutEnabled:false},notice:screen.reviewRequired&&!urgent?"Individual review is required before choosing a migration strategy.":urgent?"Resolve the current issue before relying on a routine immigration strategy. Other possibilities remain conditional.":"This free result is based on your reported answers. It is not a legal eligibility determination. No status, timing or outcome is guaranteed."};
 }
 return {build};
}
const NavigatorResultView=makeResultView();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorResultView;
