"use strict";
function makeRoadmapEngine(data){
 const has=(a,k,...vs)=>Array.isArray(a[k])&&a[k].some(x=>vs.includes(x));
 const cit=a=>a.primaryGoal==="citizenship"||a.horizon==="citizenship";
 const long=a=>cit(a)||a.primaryGoal==="settle"||["multi","settle"].includes(a.horizon)||["rvp","vnzh"].includes(a.goalDetail);
 const routeIds=new Set(data.routes.map(r=>r.id));
 const warning821="Check whether Decree 821 applies: it sets additional requirements for certain applications by legally capable men aged 18–65, with an exception for Belarusian citizens. Individual review is required.";
 const covered821=new Set(["vnzh.general_rvp","vnzh.russian_family","vnzh.former_citizen","vnzh.russian_child_court","cit.general","cit.parent","cit.child","cit.marriage_child","cit.former_minor"]);
 const step=(id,en,ru,detail,refs=[],kind="conditional")=>({id,en,ru,detail:detail+(refs.some(x=>covered821.has(x))?" "+warning821:""),refs,kind});
 const verify=()=>step("verify","Check your legal starting position","Проверить исходный миграционный статус","Confirm documents, applicable law, admissibility and any existing restrictions. No status is assumed.",[],"review");
 const entry=(id="entry")=>step(id,"Confirm entry or lawful stay","Проверить законный въезд или пребывание","If abroad, verify the appropriate entry procedure before travel. If already in Russia, check current lawful stay and whether applying in Russia is possible.",[]);
 const permanent=(ref="vnzh.general_rvp")=>step("vnzh","Check and apply for permanent residence (VNZh)","Проверить основание и подать на ВНЖ","Confirm the independent or transition ground, applicable residence period, filing window and restrictions. Approval is not assumed.",[ref]);
 const permanentAfterStudy=()=>step("vnzh","Check and apply for permanent residence (VNZh)","Проверить основание и подать на ВНЖ","After qualifying graduation with RVPO, check the three-year application period and maintain a separate lawful basis for stay. An expired RVPO does not itself prevent this route; no automatic three-year stay.",["rvpo.to_vnzh"]);
 const professionalPermanent=(ref,detail)=>step("vnzh","Check and apply for permanent residence (VNZh)","Проверить основание и подать на ВНЖ",detail,[ref]);
 const professionalDetails={"vnzh.hqs":"Verify the HQS work permit and employer. The initial VNZh is linked to the permit. From 1 March 2027, the general remuneration threshold is RUB 717,000 per month; qualifying categories have a RUB 358,500 threshold. Check the applicable category, indexation and transition rules.","vnzh.hqs_indefinite":"Verify at least two years of work as HQS, residence under an HQS-based VNZh and statutory tax conditions. An existing VNZh and HQS status alone do not prove eligibility.","vnzh.qualified_profession":"Verify the operative profession list, at least one year of continuous qualifying work immediately before filing, current employment and accrued insurance contributions. From 23 January 2027 the list authority changes under Law 255-FZ; the November 2026 draft is not an operative list.","vnzh.it":"Verify specialist duties, the qualifying employment or services contract and employer accreditation. The technology-innovation special economic zone exception and post-termination or accreditation-loss rules require individual review."};
 const generalCit=()=>step("citizenship","Check citizenship requirements","Проверить условия получения гражданства","Compare any independent simplified grounds first. If none applies, assess the ordinary route, including the statutory residence period after VNZh.",["cit.general"]);
 const directCit=(ref)=>step("citizenship","Check the specific citizenship procedure","Проверить специальное основание гражданства","Confirm residence prerequisites, all statutory conditions and documentation; a residence permit alone does not establish this right.",[ref]);
 const rvp=(ref)=>step("rvp","Check and apply for temporary residence (RVP)","Проверить основание и подать на РВП","Verify the specific legal ground, documents, admissibility and applicable filing procedure.",[ref]);
 const finish=(steps,a)=>cit(a)?[...steps,generalCit()]:steps;
 const mk=(id,en,ru,anchor,steps,extra={})=>({id,en,ru,anchor,steps,status:"conditional",...extra});
 function build(a,screen){
  const all=Array.isArray(screen?.all)?screen.all:[],candidates=all.filter(r=>["reported_match","future_option"].includes(r.state));
  const get=id=>candidates.find(r=>r.id===id);
  const score=id=>get(id)?.relevance||0;
  const plans=[];
  const add=(id,en,ru,anchor,steps,extra={})=>{if(get(anchor))plans.push(mk(id,en,ru,anchor,steps,{priority:score(anchor),basisState:get(anchor).state,...extra}));};
  const existingVnzh=a.currentStatus==="vnzh",existingRvp=a.currentStatus==="rvp",existingRvpo=a.currentStatus==="rvpo";
  const urgent=!!screen?.urgent||a.riskScreen==="current"||a.primaryGoal==="status";
  const undecided=!a.primaryGoal||a.primaryGoal==="unsure";
  if(urgent)return {releaseEnabled:false,urgent:true,goal:a.primaryGoal||"unknown",primary:null,alternatives:[],nextActions:[step("urgent_review","Review the current immigration problem promptly","Срочно проверить текущую миграционную проблему","Obtain the decision and relevant dates where available; seek qualified legal review. Do not rely on this prototype for appeal or departure deadlines.",[],"urgent")],unplanned:candidates.map(r=>r.id),notice:"Other migration options remain conditional and accessible in the pathway list. No routine roadmap is promoted while the current problem is unresolved."};
  if(screen?.reviewRequired)return {releaseEnabled:false,urgent:false,goal:a.primaryGoal||"unknown",primary:null,alternatives:[],nextActions:[step("verify","Review status and applicant-specific requirements","Проверить статус и требования к заявителю",(screen.reviewReasons||[]).join(" "),[],"review")],unplanned:candidates.map(r=>r.id),notice:"Individual review is required before selecting a strategy."};
  if(screen?.pendingReview)return {releaseEnabled:false,urgent:false,pendingReview:true,goal:a.primaryGoal||"unknown",primary:null,alternatives:[],nextActions:[step("verify","Review your pending application first","Сначала проверьте уже принятое заявление","You reported an officially accepted immigration application. Verify its type, acceptance, current status and lawful stay before deciding whether another application is appropriate. Acceptance alone does not guarantee approval, extension or employment rights.",[],"review")],unplanned:candidates.map(r=>r.id),notice:"Other pathways are for comparison after review of the pending application. No routine filing plan is recommended yet."};
  if(existingVnzh){
   if(get("vnzh.hqs_indefinite"))add("existing_hqs_indefinite","Check indefinite VNZh after HQS status","Проверить бессрочный ВНЖ после статуса ВКС","vnzh.hqs_indefinite",[verify(),professionalPermanent("vnzh.hqs_indefinite",professionalDetails["vnzh.hqs_indefinite"])],{priority:score("vnzh.hqs_indefinite")-20,alternativeGoal:cit(a)});
   if(cit(a)){
    for(const id of ["cit.d962_by","cit.d962_kz_md","cit.parent","cit.child","cit.marriage_child","cit.honours","cit.education_work","cit.ancestry","cit.rsfsr","cit.compatriot","cit.treaty1999"])add("existing_vnzh_"+id,"Citizenship from your existing VNZh","Гражданство при уже имеющемся ВНЖ",id,[verify(),directCit(id)],{priority:score(id)+25});
    add("existing_vnzh_general","Citizenship through your existing VNZh","Гражданство на основании имеющегося ВНЖ","cit.general",[verify(),generalCit()]);
   }
   plans.push(mk("retain_vnzh","Review and maintain your existing VNZh","Проверить и сохранить имеющийся ВНЖ",null,[verify(),step("maintain","Check ongoing obligations","Проверить текущие обязанности","Confirm validity, applicable notifications, permitted absences and employment conditions. No new residence permit is assumed necessary.")],{priority:cit(a)?10:120,basisState:"reported_status"}));
  } else {
   const direct=["vnzh.kzmdua","vnzh.belarus","vnzh.russian_family","vnzh.sole_parent","vnzh.rsfsr","vnzh.honours_degree","rvpo.to_vnzh","vnzh.it","vnzh.hqs","vnzh.qualified_profession","vnzh.investor","vnzh.decree883_principal","vnzh.decree883_family","vnzh.repatriate","vnzh.repatriate_family","vnzh.ancestry"];
   for(const id of direct){
    const r=get(id);if(!r)continue;
    let prep=[];
    if(id==="vnzh.investor")prep=[step("investment","Assess a qualifying investment or business criterion","Проверить инвестиционный или предпринимательский критерий","Compare four alternative criteria: RUB 15 million in qualifying regional social projects; a qualifying own company with annual taxes and contributions of at least RUB 4 million; RUB 30 million in a qualifying existing company with prior-year taxes and contributions of at least RUB 6 million; or qualifying property with cadastral values of at least RUB 50 million in Moscow, RUB 20 million in the Far Eastern Federal District or RUB 25 million elsewhere. Verify time periods, ownership, encumbrances and official assessment; budget alone is insufficient.",[id])];
    if(id==="vnzh.decree883_principal"||id==="vnzh.decree883_family")prep=[step("recognition","Check the recognition procedure","Проверить процедуру признания",r.pending,[id])];
    if(["vnzh.repatriate","vnzh.repatriate_family"].includes(id))prep=[step("verify","Check your legal starting position","Проверить исходный миграционный статус",r.pending,[id],"review")];
    add("direct_"+id,"Direct permanent residence — "+r.en,"Прямой ВНЖ — "+r.ru,id,finish([verify(),entry(),...prep,(id==="rvpo.to_vnzh"?permanentAfterStudy():professionalDetails[id]?professionalPermanent(id,professionalDetails[id]):permanent(id))],a),{priority:score(id)+(long(a)?12:0)});
   }
   if(existingRvp){
    const basisUnknown=!["702","other"].includes(a.rvpBasis);
    const checkBasis=step("verify","Check the basis and expiry of your RVP","Проверить основание и срок действия РВП","Verify the issuance decision and actual permit expiry. Do not infer the basis from citizenship or registration.",["rvp.decree702"],"review");
    add("existing_rvp","Transition from your existing RVP","Переход с имеющегося РВП","vnzh.general_rvp",finish([verify(),...(basisUnknown?[checkBasis]:[]),permanent()],a),{priority:score("vnzh.general_rvp")+20});
    if(a.rvpBasis==="702"){
     const repeat=step("repeat702","Check a subsequent RVP application","Проверить повторное получение РВП","Enacted rule recorded from "+data.repeat702+". Verify filing-date law and the six-to-four-month window before expiry. The previous permit ends upon new issuance; about six years is illustrative, not guaranteed.",["rvp.decree702"]);
     const dates=step("verify","Review the planned application date","Проверить планируемую дату подачи","Compare the actual permit expiry with the planned filing date and verify the statutory window individually. No deadline or eligibility is calculated here.",["rvp.decree702"],"review");
     const knownDate=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
     const dateConflict=knownDate(a.repeatFilingDate)&&(a.repeatFilingDate<data.repeat702||knownDate(a.statusDates)&&a.repeatFilingDate>=a.statusDates);
     const preferRepeat=a.rvpPreference==="repeat"&&!cit(a)&&a.goalDetail!=="vnzh"&&!dateConflict;
     add("existing_702_repeat","Repeat RVP under Decree 702","Повторное получение РВП по Указу № 702","rvp.decree702",[checkBasis,dates,repeat],{priority:preferRepeat?score("vnzh.general_rvp")+35:score("vnzh.general_rvp")-5,basisState:"reported_status",reviewNote:dateConflict?"The reported filing date precedes the new rule or is on or after permit expiry. Verify dates and lawful status individually before relying on repeat issuance.":null,alternativeGoal:cit(a)||a.goalDetail==="vnzh"||dateConflict});
    }
   }
   if(!existingRvp&&!existingRvpo){
    if(get("rvp.decree702")){
     const steps=[verify(),entry("entry702"),rvp("rvp.decree702")];
     steps[1].refs=["entry.702"];steps[1].detail="Verify whether the special private visa is appropriate or whether another lawful entry/stay procedure applies. It is not mandatory in every case.";
     add("shared_values","Shared Values pathway — Decree 702","Программа разделения ценностей — Указ № 702","rvp.decree702",cit(a)||a.goalDetail==="vnzh"?finish([...steps,permanent()],a):steps,{priority:score("rvp.decree702")});
     if(long(a)&&!cit(a)&&a.goalDetail!=="vnzh")add("shared_values_vnzh","Decree 702 with possible transition to VNZh","Указ № 702 с возможным переходом на ВНЖ","rvp.decree702",[...steps,permanent()],{priority:score("rvp.decree702")-5});
     if(long(a)&&a.goalDetail!=="vnzh")add("shared_values_repeat","Multi-year stay through Decree 702","Многолетнее проживание по Указу № 702","rvp.decree702",[...steps,step("repeat702","Check a subsequent RVP application","Проверить повторное получение РВП","Enacted rule recorded from "+data.repeat702+". Verify filing-date law and the six-to-four-month window before expiry. The previous permit ends upon new issuance; about six years is illustrative, not guaranteed.",["rvp.decree702"])],{priority:score("rvp.decree702")+(cit(a)?-18:3),alternativeGoal:cit(a)});
    }
    for(const id of ["rvp.marriage","rvp.compatriot","rvp.kzmdua","rvp.ex_ussr_education","rvp.decree883_principal","rvp.decree883_family","rvp.quota"]){
     const r=get(id);if(!r)continue;
     // Prospective 883 requires prior recognition, not a direct application based on achievements.
     const prep=["rvp.decree883_principal","rvp.decree883_family"].includes(id)?[step("recognition","Check the recognition procedure","Проверить процедуру признания",r.pending,[id])]:[];
     add("temporary_"+id,"Temporary residence — "+r.en,"РВП — "+r.ru,id,id==="rvp.compatriot"&&cit(a)?[verify(),entry(),rvp(id),directCit("cit.compatriot")]:finish([verify(),entry(),...prep,rvp(id),...(cit(a)||a.goalDetail==="vnzh"?[permanent()]:[])],a));
    }
   }
   if(existingRvpo){
    plans.push(mk("existing_rvpo","Continue from your existing RVPO","Продолжить маршрут с имеющегося РВПО",null,finish([verify(),step("graduate","Check completion of qualifying education","Проверить окончание соответствующего обучения","Confirm programme, dates, current status and any change or transfer.",["rvpo.initial"]),permanentAfterStudy()],a),{priority:115,basisState:"reported_status"}));
   }else if(!existingRvp){
    if(get("rvpo.initial")){
     const steps=[verify()];
     if(!has(a,"educationFacts","current"))steps.push(step("admission","Select a qualifying programme and obtain admission","Выбрать подходящую программу и поступить","Confirm institution, programme, study form and admission requirements.",["entry.study"]),entry("student_entry"));
     steps.push(step("rvpo","Check and apply for RVPO","Проверить основание и подать на РВПО","Verify qualifying current enrolment and documents.",["rvpo.initial"]));
     if(long(a))steps.push(step("graduate","Complete qualifying education","Окончить соответствующее обучение","Check completion documents and maintain lawful status throughout.",["rvpo.initial"]),permanentAfterStudy());
     add("education","Education-based pathway","Образовательный маршрут","rvpo.initial",finish(steps,a),{priority:score("rvpo.initial")+8});
    }
   }
   if(cit(a))for(const id of ["cit.parent","cit.child","cit.marriage_child","cit.honours","cit.education_work","cit.ancestry","cit.rsfsr","cit.d962_by","cit.d962_kz_md","cit.treaty1999","cit.compatriot","cit.exceptional_interest"]){
    if(!get(id))continue;
    // Do not assume every simplified citizenship ground requires VNZh; inspect prerequisites explicitly.
    add("cit_check_"+id,"Check a special citizenship pathway","Проверить специальный маршрут к гражданству",id,[verify(),step("prerequisites","Establish the required residence or special status","Установить необходимый статус или основание",id==="cit.compatriot"?get(id).pending:"Verify whether this particular procedure requires VNZh, another status or no prior residence permit. Compare direct VNZh candidates if needed.",[id]),directCit(id)],{priority:score(id)+6});
   }
   if(!existingRvp&&!existingRvpo)for(const id of ["work.eaeu","work.permit","work.hqs","work.patent","entry.study","entry.tourist","entry.private","entry.private_family","stay.family","entry.business","business.ownership"]){
    const r=get(id);if(!r)continue;
    if(id==="entry.study"&&plans.some(x=>x.id==="education"))continue;
    add("stay_"+id,"Entry, stay or work — "+r.en,"Въезд, пребывание или работа — "+r.ru,id,[verify(),entry(),step("purpose","Check the specific entry, stay or work conditions","Проверить условия въезда, пребывания или работы",id==="business.ownership"?"Company registration or ownership alone does not grant a right to stay or work. Check the intended role, lawful stay and work authorization separately.":id==="work.hqs"?"Verify the HQS work permit and employer. The initial VNZh is linked to the permit. From 1 March 2027, the general remuneration threshold is RUB 717,000 per month; qualifying categories have a RUB 358,500 threshold. Check the applicable category, indexation and transition rules.":"Confirm the separate requirements for lawful stay and any intended employment. This does not by itself establish a residence or citizenship route.",[id])],{priority:score(id)-(long(a)?20:0),alternativeGoal:long(a)});
   }
  }
  plans.sort((x,y)=>y.priority-x.priority||x.id.localeCompare(y.id));
  const short=a.goalDetail==="visit"||a.primaryGoal==="temporary"&&a.horizon==="short";
  for(const plan of plans){
   const ids=plan.steps.map(s=>s.id);
   if(short&&!existingVnzh&&!existingRvp&&!existingRvpo&&!/^(entry|stay)\./.test(plan.anchor||""))plan.alternativeGoal=true;
   if(a.goalDetail==="vnzh"&&!existingVnzh&&!ids.includes("vnzh"))plan.alternativeGoal=true;
   if(a.goalDetail==="rvp"&&!existingRvp&&!ids.includes("rvp"))plan.alternativeGoal=true;
   if(cit(a)&&!ids.includes("citizenship"))plan.alternativeGoal=true;
  }
  // An explicit repeat-RVP preference must not silently become a VNZh recommendation when the reported date conflicts.
  const repeatConflict=existingRvp&&a.rvpBasis==="702"&&a.rvpPreference==="repeat"&&!cit(a)&&a.goalDetail!=="vnzh"?plans.find(p=>p.id==="existing_702_repeat"&&p.reviewNote):null;
  if(repeatConflict)for(const plan of plans)plan.alternativeGoal=true;
  const selected=plans.filter(x=>!x.alternativeGoal);
  const compareExisting=existingRvp&&a.rvpBasis==="702"&&a.rvpPreference==="compare"&&!cit(a)&&a.goalDetail!=="vnzh";
  const primary=undecided||compareExisting||repeatConflict?null:selected[0]||null;
  const represented=new Set(plans.flatMap(x=>[x.anchor,...x.steps.flatMap(s=>s.refs)].filter(Boolean)));
  const unplanned=candidates.filter(r=>!represented.has(r.id)).map(r=>r.id);
  return {releaseEnabled:false,urgent:false,goal:a.primaryGoal||"unknown",primary,alternatives:plans.filter(x=>x.id!==primary?.id),nextActions:repeatConflict?[step("verify","Review the planned application date","Проверить планируемую дату подачи",repeatConflict.reviewNote,["rvp.decree702"],"review")]:[verify()],unplanned,notice:undecided?"Your final goal is not yet fixed; compare options rather than choosing a single strategy.":"All steps are conditional. The order is a product heuristic, not a legal decision. Other routes remain accessible in the pathway list."};
 }
 return {build,routeIds};
}
const NavigatorRoadmapEngine=makeRoadmapEngine(typeof module!=="undefined"&&module.exports?require("./route-data.js"):NavigatorRouteData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorRoadmapEngine;
