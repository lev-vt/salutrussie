"use strict";
function makeRouteEngine(data){
 const arr=(a,k)=>Array.isArray(a[k])?a[k]:[];
 const has=(a,k,...vs)=>arr(a,k).some(v=>vs.includes(v));
 const norm=s=>String(s||"").normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ");
 const countryNames={FR:["France","Франция"],DE:["Germany","Deutschland","Германия"],GB:["United Kingdom","UK","Great Britain","Великобритания"],US:["United States","United States of America","USA","США"],BY:["Belarus","Беларусь","Белоруссия"],KZ:["Kazakhstan","Казахстан"],MD:["Moldova","Молдова","Молдавия"],UA:["Ukraine","Украина"],AM:["Armenia","Армения"],KG:["Kyrgyzstan","Кыргызстан","Киргизия"],NG:["Nigeria","Нигерия"],CA:["Canada","Канада"],AU:["Australia","Австралия"],IT:["Italy","Италия"],ES:["Spain","Испания"],JP:["Japan","Япония"],IE:["Ireland","Ирландия"],NL:["Netherlands","Нидерланды"],NZ:["New Zealand","Новая Зеландия"],RU:["Russia","Russian Federation","Россия","Российская Федерация"],CN:["China","Китай"],IN:["India","Индия"],BR:["Brazil","Бразилия"],ZA:["South Africa","ЮАР"]};
 const formerUSSR=["AM","AZ","BY","EE","GE","KZ","KG","LV","LT","MD","TJ","TM","UA","UZ"];
 const codes=new Set([...data.sharedValuesCodes,...Object.keys(countryNames),...formerUSSR]);
 const lookup=new Map();
 for(const code of codes){
  lookup.set(norm(code),code);
  for(const name of countryNames[code]||[])lookup.set(norm(name),code);
  if(typeof Intl!=="undefined"&&Intl.DisplayNames){for(const lang of ["en","ru","fr","de","es","zh"]){try{let n=new Intl.DisplayNames([lang],{type:"region",fallback:"none"}).of(code);if(n)lookup.set(norm(n),code)}catch{}}}
 }
 function countryScreen(value){
  if(typeof value!=="string"||["unknown","prefer_not","none",""].includes(norm(value)))return {codes:[],unresolved:[],state:norm(value)==="none"?"reported_none":"unknown"};
  const items=value.split(/[,;\n]+/).map(norm).filter(Boolean);
  return {codes:[...new Set(items.map(x=>lookup.get(x)).filter(Boolean))],unresolved:items.filter(x=>!lookup.has(x)),state:"reported"};
 }
 const any=(c,vs)=>c.codes.some(x=>vs.includes(x));
 const family=(a,...states)=>Object.keys(a).some(k=>k.startsWith("familyStatus:")&&has(a,k,...states));
 const goalLong=a=>["settle","citizenship","unsure"].includes(a.primaryGoal)||["multi","settle","citizenship","unknown"].includes(a.horizon)||["rvp","vnzh"].includes(a.goalDetail);
 const goalCit=a=>a.primaryGoal==="citizenship"||a.horizon==="citizenship";
 const goalWork=a=>a.primaryGoal==="workStudy"&&["work","both",undefined].includes(a.goalDetail)||has(a,"workFacts","employed","past","offer","looking");
 const goalStudy=a=>a.primaryGoal==="workStudy"&&["study","both",undefined].includes(a.goalDetail)||a.studyInterest==="yes"||has(a,"educationFacts","current");
 const goalInvest=a=>a.primaryGoal==="businessInvestment"||has(a,"investmentFacts","existing","own","invest");
 const urgent=a=>a.riskScreen==="current"||a.primaryGoal==="status";
 const riskUnclear=a=>["unknown","prefer_not"].includes(a.riskScreen)||a.riskScreen==="past";

 const onlyAbroad=(a,rel)=>has(a,"familyResidence:"+rel,"abroad")&&!has(a,"familyResidence:"+rel,"permanent","temporary","moving","unknown","prefer_not");
 const noPermanent=(a,rel)=>has(a,"familyResidence:"+rel,"abroad","temporary")&&!has(a,"familyResidence:"+rel,"permanent","moving","unknown","prefer_not");
 const childOfRussian=a=>has(a,"familyStatus:child","russian");
 const marriedChild=a=>childOfRussian(a)&&has(a,"familyStatus:spouse","russian")&&a.commonChild!=="no"&&has(a,"familyDetail","child_in_marriage")&&!noPermanent(a,"spouse");
 const directChild=a=>childOfRussian(a)&&(has(a,"familyDetail","adult_child")||marriedChild(a));
 const formerSoviet=a=>has(a,"russianRoots","self")&&has(a,"formerCitizenship","ussr");
 const decree821Routes=new Set(["vnzh.general_rvp","vnzh.russian_family","vnzh.former_citizen","vnzh.russian_child_court","cit.general","cit.parent","cit.child","cit.marriage_child","cit.former_minor"]);
 const decree821Warning="Check whether Decree 821 applies: it sets additional requirements for certain applications by legally capable men aged 18–65, with an exception for Belarusian citizens. Individual review is required.";
 const R={
 "rvp.decree883_family":{test:a=>has(a,"specialStatus","883_family"),reason:"You reported a family connection to a recognized Decree 883 applicant.",pending:"Verify the family relationship under paragraph 6 of Decree 883 and the principal's valid recognition, receipt date and residence status. Annulment of the principal's permit may affect family permits.",priority:91},
 "vnzh.decree883_family":{test:a=>has(a,"specialStatus","883_family"),reason:"You reported a family connection to a recognized Decree 883 applicant.",pending:"Verify the family relationship under paragraph 6 of Decree 883 and the principal's valid recognition, receipt date and residence status. Annulment of the principal's permit may affect family permits.",priority:96},
 "vnzh.repatriate":{test:a=>has(a,"specialStatus","repatriate"),reason:"You reported official repatriate participant status.",pending:"Verify official repatriate status, not merely ancestry or ordinary programme participation. Direct VNZh is possible; check the chosen region and filing channel under article 8(5.2).",priority:96},
 "vnzh.repatriate_family":{test:a=>has(a,"specialStatus","repatriate_family"),reason:"You reported official family member status of a repatriate.",pending:"Verify official family member status of a repatriate. Direct VNZh is possible; check the chosen region and filing channel under article 8(5.2).",priority:96},
 "rvp.ex_ussr_education":{test:(a,c)=>any(c,formerUSSR)&&has(a,"educationFacts","completed"),reason:"You reported citizenship of a former Soviet republic and completed Russian education.",pending:"Verify professional education at a Russian state institution and the programme requirements; compare direct VNZh grounds.",priority:82},
 "rvp.decree702":{test:(a,c,p)=>(a.currentStatus==="rvp"&&a.rvpBasis==="702")||any(c,data.sharedValuesCodes)||any(p,data.sharedValuesCodes),reason:"A reported citizenship or permanent residence matches the screening list.",pending:"Verify nationality/residence documents, the country connection, programme conditions and admissibility.",priority:90},
 "rvp.kzmdua":{test:(a,c)=>any(c,["KZ","MD","UA"]),reason:"Reported citizenship matches a nationality-based screening ground.",pending:"Check the relevant law and documents; compare direct permanent residence.",priority:65},
 "vnzh.kzmdua":{test:(a,c)=>any(c,["KZ","MD","UA"]),reason:"Reported citizenship matches a direct residence screening ground.",pending:"Verify citizenship and all applicable conditions.",priority:95},
 "vnzh.belarus":{test:(a,c)=>any(c,["BY"]),reason:"Reported Belarusian citizenship.",pending:"Verify treaty applicability and documents.",priority:95},
 "cit.d962_by":{test:(a,c)=>any(c,["BY"]),reason:"Reported Belarusian citizenship may be relevant to the special citizenship procedure.",pending:"Check permanent residence and other conditions.",priority:97},
 "cit.d962_kz_md":{test:(a,c)=>any(c,["KZ","MD"]),reason:"Reported citizenship may be relevant to the special citizenship procedure.",pending:"Verify permanent residence, language requirements and other conditions.",priority:97},
 "cit.treaty1999":{test:(a,c)=>any(c,["BY","KZ","KG"]),reason:"Reported citizenship suggests checking the international agreement.",pending:"Verify additional historical or family grounds, permanent relocation and documents.",priority:83},
 "work.eaeu":{test:(a,c)=>any(c,["AM","BY","KZ","KG"]),reason:"Reported EAEU citizenship is relevant to employment screening.",pending:"Verify the contract, applicable treaty and stay conditions.",priority:89},
 "rvp.marriage":{test:a=>has(a,"familyStatus:spouse","russian"),reason:"You reported a Russian spouse.",pending:"Check permanent residence of the spouse, marriage duration, common child born/adopted in the marriage and region.",priority:84},
 "vnzh.russian_family":{test:a=>has(a,"familyStatus:parent","russian")||childOfRussian(a),reason:"You reported a Russian parent.",pending:"Verify that the qualifying relative is a Russian citizen permanently residing in Russia, and all other requirements.",priority:94},
 "vnzh.sole_parent":{test:a=>childOfRussian(a)&&has(a,"familyDetail","sole_parent"),reason:"You reported being the only legal parent of a Russian child.",pending:"Verify sole legal parent or adopter status and the child's permanent residence in Russia.",priority:94},
 "vnzh.russian_child_court":{test:a=>childOfRussian(a)&&has(a,"familyDetail","court"),reason:"You reported a Russian child and a relevant court decision.",pending:"Verify the other parent's Russian citizenship and the exact court-established facts under article 8(2)(23).",priority:90},
 "vnzh.rsfsr":{test:formerSoviet,reason:"You reported a personal connection with Russia or the former USSR and former Soviet citizenship.",pending:"Verify birth in the RSFSR and former Soviet citizenship; residence alone is not sufficient for this VNZh ground.",priority:89},
 "cit.rsfsr":{test:formerSoviet,reason:"You reported a personal connection with Russia or the former USSR and former Soviet citizenship.",pending:"Verify birth or permanent residence in the RSFSR, former Soviet citizenship and current permanent residence in Russia.",priority:89},
 "cit.parent":{test:a=>has(a,"familyStatus:parent","russian"),reason:"You reported a Russian parent.",pending:"Check their residence, your status and applicable exceptions.",priority:95},
 "cit.child":{test:a=>has(a,"familyStatus:child","russian"),reason:"You reported a Russian child.",pending:"Check their residence, your status and applicable exceptions.",priority:95},
 "cit.marriage_child":{test:a=>has(a,"familyStatus:spouse","russian")&&a.commonChild==="yes",reason:"You reported a Russian spouse and common child.",pending:"Verify both facts, residence and all relevant restrictions.",priority:95},
 "entry.private_family":{test:a=>family(a,"russian"),reason:"You reported a Russian family member.",pending:"Check statutory family definition, documents and consular procedure.",priority:83},
 "stay.family":{test:a=>family(a,"russian","vnzh"),reason:"You reported a Russian or permanent-resident family member.",pending:"Check visa-free entry, statutory family definition and residence.",priority:83},
 "rvpo.initial":{test:a=>has(a,"educationFacts","current"),reason:"You reported current study in Russia.",pending:"Verify programme, institution, study form and other requirements.",priority:88},
 "rvpo.to_vnzh":{test:a=>has(a,"educationFacts","completed")&&has(a,"educationConditions:completed","rvpo"),reason:"You reported completed education and prior RVPO.",pending:"Verify qualifying programme, graduation date and application window.",priority:96},
 "vnzh.honours_degree":{test:a=>has(a,"educationFacts","completed")&&has(a,"educationConditions:completed","honours"),reason:"You reported a Russian diploma with honours.",pending:"Verify qualifying programme, full-time study, accreditation and document.",priority:96},
 "cit.honours":{test:a=>has(a,"educationFacts","completed")&&has(a,"educationConditions:completed","honours"),reason:"You reported a Russian diploma with honours.",pending:"Verify programme, residence and citizenship requirements.",priority:95},
 "cit.education_work":{test:a=>has(a,"educationFacts","completed")&&has(a,"workConditions","sameField"),reason:"You reported Russian education and work in the same field.",pending:"Check programme, qualifying work duration and residence status.",priority:94},
 "vnzh.it":{test:a=>has(a,"workConditions","it"),reason:"You reported employment in an accredited IT company.",pending:"Verify specialist duties, the qualifying employment or services contract and employer accreditation. The technology-innovation special economic zone exception and post-termination or accreditation-loss rules require individual review.",priority:94},
 "vnzh.hqs":{test:a=>has(a,"workConditions","hqs"),reason:"You reported existing HQS status.",pending:"Verify the HQS work permit and employer. The initial VNZh is linked to the permit. From 1 March 2027, the general remuneration threshold is RUB 717,000 per month; qualifying categories have a RUB 358,500 threshold. Check the applicable category, indexation and transition rules.",priority:93},
 "vnzh.hqs_indefinite":{test:a=>a.currentStatus==="vnzh"&&has(a,"workConditions","hqs"),reason:"You reported existing HQS status and VNZh.",pending:"Verify at least two years of work as HQS, residence under an HQS-based VNZh and statutory tax conditions. An existing VNZh and HQS status alone do not prove eligibility.",priority:94},
 "work.hqs":{test:a=>has(a,"workConditions","hqs"),reason:"You reported existing HQS status.",pending:"Verify the HQS work permit and employer. The initial VNZh is linked to the permit. From 1 March 2027, the general remuneration threshold is RUB 717,000 per month; qualifying categories have a RUB 358,500 threshold. Check the applicable category, indexation and transition rules.",priority:87},
 "work.patent":{test:a=>has(a,"workConditions","patent"),reason:"You reported an existing work patent.",pending:"Verify validity, payments, region and legal stay.",priority:87},
 "vnzh.qualified_profession":{test:a=>has(a,"workFacts","employed")&&typeof a.occupation==="string"&&!["unknown","prefer_not"].includes(a.occupation),reason:"You reported Russian work experience and a profession.",pending:"Verify the operative profession list, at least one year of continuous qualifying work immediately before filing, current employment and accrued insurance contributions. From 23 January 2027 the list authority changes under Law 255-FZ; the November 2026 draft is not an operative list.",priority:76},
 "vnzh.investor":{test:a=>has(a,"investmentFacts","existing"),reason:"You reported existing business or investments.",pending:"Compare four alternative criteria: RUB 15 million in qualifying regional social projects; a qualifying own company with annual taxes and contributions of at least RUB 4 million; RUB 30 million in a qualifying existing company with prior-year taxes and contributions of at least RUB 6 million; or qualifying property with cadastral values of at least RUB 50 million in Moscow, RUB 20 million in the Far Eastern Federal District or RUB 25 million elsewhere. Verify time periods, ownership, encumbrances and official assessment; budget alone is insufficient.",priority:88},
 "rvp.decree883_principal":{test:a=>has(a,"specialStatus","883"),reason:"You reported official recognition under the programme.",pending:"Verify the principal's recognition letter from the Ministry of Internal Affairs and its receipt date. Apply before one year expires; a recommendation or achievements alone do not suffice. The 30-day residence decision period starts after filing the required documents. If checks concerning grounds for refusal or annulment are necessary, the period may be extended by up to 30 additional days.",priority:91},
 "vnzh.decree883_principal":{test:a=>has(a,"specialStatus","883"),reason:"You reported official recognition under the programme.",pending:"Verify the principal's recognition letter from the Ministry of Internal Affairs and its receipt date. Apply before one year expires; a recommendation or achievements alone do not suffice. The 30-day residence decision period starts after filing the required documents. If checks concerning grounds for refusal or annulment are necessary, the period may be extended by up to 30 additional days.",priority:96},
 "rvp.compatriot":{test:a=>has(a,"specialStatus","compatriot","repatriate","repatriate_family"),reason:"You reported participation in a resettlement programme.",pending:"Verify participant or family status and the applicable programme.",priority:86},
 "cit.compatriot":{test:a=>has(a,"specialStatus","compatriot","repatriate","repatriate_family"),reason:"You reported participation in a resettlement programme.",pending:"Verify official participant or family status and residence in Russia. Article 16(3) does not automatically require VNZh; language and other conditions remain unless separately exempt.",priority:90},
 "vnzh.ancestry":{test:a=>has(a,"russianRoots","ancestor"),reason:"You reported ancestors connected to Russia or the former USSR.",pending:"Verify direct lineage, historical territory and evidence.",priority:88},
 "cit.ancestry":{test:a=>has(a,"russianRoots","ancestor"),reason:"You reported ancestors connected to Russia or the former USSR.",pending:"Verify direct lineage, relevant territory and permanent residence.",priority:89},
 "vnzh.general_rvp":{test:a=>a.currentStatus==="rvp",reason:"You reported an existing temporary residence permit.",pending:"Verify residence period, filing window and applicable restrictions.",priority:88},
 "cit.general":{test:a=>a.currentStatus==="vnzh",reason:"You reported an existing permanent residence permit.",pending:"Verify residence period, language requirements and restrictions.",priority:83},
 "stay.pending_residence":{test:a=>["rvp","vnzh"].includes(a.pendingApplication),reason:"You reported an accepted residence application.",pending:"Verify formal acceptance, timing and documentation of lawful stay.",priority:90},
 "work.resident":{test:a=>["rvp","rvpo","vnzh"].includes(a.currentStatus),reason:"You reported a Russian residence permit.",pending:"Verify validity and work/region restrictions.",priority:86},
 "stay.visa":{test:a=>a.currentStatus==="visa",reason:"You reported a current visa.",pending:"Verify validity and authorized days of stay.",priority:85},
 "stay.visafree":{test:a=>a.currentStatus==="visafree",reason:"You reported visa-free stay.",pending:"Verify entry/exit history and exceptions.",priority:85}
 };
 const future={
 "rvpo.initial":a=>goalStudy(a),
 "entry.study":a=>goalStudy(a),
 "stay.study":a=>goalStudy(a),
 "entry.work":a=>goalWork(a),
 "work.permit":a=>goalWork(a),
 "work.hqs":a=>goalWork(a),
 "vnzh.investor":a=>goalInvest(a),
 "business.ownership":a=>goalInvest(a),
 "rvp.decree883_principal":a=>a.achievements==="yes",
 "vnzh.decree883_principal":a=>a.achievements==="yes",
 "cit.exceptional_interest":a=>a.achievements==="yes"&&goalCit(a),
 "entry.tourist":a=>a.goalDetail==="visit",
 "entry.business":a=>a.primaryGoal==="businessInvestment",
 "entry.private":a=>a.goalDetail==="family",
 "rvp.quota":a=>goalLong(a),
 "vnzh.general_rvp":a=>goalLong(a),
 "cit.general":a=>goalCit(a)
 };
 function reviewOnly(r){return /military|existing_service|existing_status|veteran|d821_existing|decree821_existing|d11_|d328|d330|decree307|recognition$|passport_|stateless_2002|stateless_child_2002|treaty_resettlement|transit_special|asylum|other_treaty|\.option$|incapable_|minor_institution/.test(r.id)}
 function prospectivePriority(id,a,goalLong,goalStudy,goalWork,goalInvest){
 if(["rvp.quota","vnzh.general_rvp","cit.general"].includes(id))return 20;
 if(goalStudy(a)&&["rvpo.initial","entry.study","stay.study"].includes(id))return id==="rvpo.initial"?(goalLong(a)?75:52):id==="entry.study"?65:60;
 if(goalWork(a)&&["entry.work","work.permit","work.hqs"].includes(id))return id==="work.hqs"?48:65;
 if(goalInvest(a)&&["vnzh.investor","business.ownership","entry.business"].includes(id))return id==="vnzh.investor"&&goalLong(a)?70:60;
 return 40;
}
 const stayWorkNoticeText={
  "heading": "Checks relevant to your stay and work",
  "visa": "Check both visa validity and the authorized period of stay. Migration registration alone does not extend lawful stay.",
  "visafree": "The general visa-free limit is 90 days per calendar year in total and 90 days continuously, subject to statutory or treaty exceptions and extensions. Leaving Russia does not reset the annual limit.",
  "accepted": "Verify that the competent authority accepted your RVP application and required documents or your VNZh application by the expiry of lawful stay. Confirm the extension procedure, visa and registration separately; acceptance alone does not establish work rights.",
  "appointment": "An appointment is not formal acceptance of a residence application and does not by itself extend lawful stay. Check your actual expiry date and another lawful basis if needed.",
  "student": "Check student stay with your institution. After qualifying studies, an extension of up to 30 calendar days may be available for admission to another qualifying education level; it is not automatic. Student family and employment rules are separate.",
  "patent": "Check patent validity, advance tax payments and region. From 1 January 2027, check additional advance payments for each dependent foreign child under 18 staying under the parent's patent and the separate income and departure rules. Other lawful grounds and statutory exceptions must be checked.",
  "permit": "For an ordinary work permit, check employer, region and validity. From 1 January 2027, separate income-based refusal or annulment provisions apply, with statutory exceptions and reporting periods starting in 2027; do not infer automatic loss of status.",
  "eaeu": "EAEU citizenship may allow work without a patent or work permit under the treaty. Verify the contract and lawful stay of the worker and family. If the contract ends early after 90 days from entry, the treaty provides 15 days to conclude a new one. Check the exact circumstances.",
  "exempt": "From 1 March 2027, check whether new income-related stay-reduction rules apply to work without a patent or work permit. Treaty interaction, Union State exceptions, dependent family and official verification matter. No automatic shortening or departure deadline is determined here.",
  "resident": "For an existing RVP or VNZh, check the annual residence notification, applicable income evidence and exceptions. From 1 January 2027, verify updated documentary and reporting requirements. Do not equate residence notification with employment-income checks.",
  "family": "For visa-free stay based on a Russian or qualifying permanent-resident family member, check the exact relationship, residence and extension procedure. Each extension may be up to one year; this does not automatically grant employment rights."
};
 const stayWorkChecks=(a,c,has,family,any,N)=>{const out=[];const add=k=>out.push(N[k]);const temp=["visa","visafree"].includes(a.currentStatus);const resident=["rvp","rvpo","vnzh"].includes(a.currentStatus);const working=has(a,"workFacts","employed")||has(a,"workConditions","contract","patent","permit","hqs");const eaeu=any(c,["AM","BY","KZ","KG"]);if(a.currentStatus==="visa")add("visa");if(a.currentStatus==="visafree")add("visafree");if(!resident&&["rvp","vnzh"].includes(a.pendingApplication))add("accepted");if(!resident&&a.pendingApplication==="appointment")add("appointment");if(!resident&&has(a,"educationFacts","current","completed")&&(a.currentStatus==="visa"||a.currentStatus==="visafree"||a.primaryGoal==="workStudy"&&["study","both"].includes(a.goalDetail)))add("student");if(has(a,"workConditions","patent")&&!resident)add("patent");if(has(a,"workConditions","permit")&&!has(a,"workConditions","hqs")&&!resident)add("permit");if(eaeu&&!resident&&(working||a.primaryGoal==="workStudy"&&["work","both"].includes(a.goalDetail))) {add("eaeu");if(working&&!has(a,"workConditions","patent","permit","hqs")&&!c.codes.every(x=>x==="BY"))add("exempt")}if(["rvp","vnzh"].includes(a.currentStatus))add("resident");if(a.currentStatus==="visafree"&&["spouse","parent","child","grandparent","grandchild"].some(rel=>has(a,"familyStatus:"+rel,"russian","vnzh")))add("family");return out;};
 function evaluate(a){
  const c=countryScreen(a.citizenships),p=countryScreen(a.permanentResidence);
  const reviewReasons=[];if(c.codes.includes("RU")||a.currentStatus==="citizen")reviewReasons.push("Reported Russian citizenship: verify status before any foreign-national route.");if(["under14","14_17"].includes(a.ageBand))reviewReasons.push("Minor applicant: verify representative and age-specific procedure.");
  const short=a.goalDetail==="visit"||a.primaryGoal==="temporary"&&a.horizon==="short";
  const items=data.routes.map(r=>{
   const rule=R[r.id],match=!!rule?.test(a,c,p),prospect=!!future[r.id]?.(a),manual=reviewOnly(r)||(r.id==="vnzh.russian_family"&&match&&((!has(a,"familyStatus:parent","russian")||noPermanent(a,"parent"))&&(!directChild(a)||noPermanent(a,"child"))))||(r.id==="vnzh.sole_parent"&&match&&noPermanent(a,"child"))||(r.id==="vnzh.russian_child_court"&&match)||(r.id==="rvp.marriage"&&match&&(noPermanent(a,"spouse")||a.marriageDuration==="under3"&&(a.commonChild==="no"||has(a,"familyDetail","none")&&a.commonChild==="yes")))||(r.id==="cit.parent"&&match&&onlyAbroad(a,"parent"))||(r.id==="cit.child"&&match&&onlyAbroad(a,"child"))||(r.id==="cit.marriage_child"&&match&&onlyAbroad(a,"spouse"));
   const educationProgramConflict=(r.id==="rvpo.initial"&&has(a,"educationFacts","current")&&["vocational","other"].includes(a["educationProgram:current"]))||(r.id==="rvpo.to_vnzh"&&match&&["vocational","other"].includes(a["educationProgram:completed"]))||(["vnzh.honours_degree","cit.honours"].includes(r.id)&&match&&a["educationProgram:completed"]==="vocational");
   const individual=manual||educationProgramConflict;
   let state=individual?"individual_review":match?"reported_match":prospect?"future_option":"unassessed";
   let relevance=match?rule.priority:prospect?prospectivePriority(r.id,a,goalLong,goalStudy,goalWork,goalInvest):0;
   if(r.registry==="citizenship")relevance+=goalCit(a)?15:goalLong(a)?-15:-30;
   if(r.id.startsWith("vnzh.")||r.id.startsWith("rvp.")||r.id.startsWith("rvpo."))relevance+=goalLong(a)?8:-12;
   if(r.id.startsWith("work."))relevance+=goalWork(a)?8:-8;
   if(r.id.startsWith("entry.")||r.id.startsWith("stay."))relevance+=goalLong(a)?-5:12;
   if(r.id==="rvp.decree702"&&match&&goalLong(a))relevance+=8;
   if(short&&/^(rvp|rvpo|vnzh|cit)\./.test(r.id))relevance-=120;
   if(individual)relevance=0;
   const pending=(rule?.pending||"Verify the applicable provision, facts, documents and exceptions.")+(decree821Routes.has(r.id)&&(match||prospect)?" "+decree821Warning:"");
   return {...r,state,relevance,reason:match?(r.id==="rvp.decree702"&&a.currentStatus==="rvp"&&a.rvpBasis==="702"?"You reported an existing RVP issued under Decree 702.":(r.id==="vnzh.russian_family"&&!has(a,"familyStatus:parent","russian")?"You reported a Russian child.":rule.reason)):prospect?"Relevant to your stated plans; prerequisites remain to be established.":"Not enough information to assess this route.",pending,legalConclusion:"not_assessed",repeatNote:r.id==="rvp.decree702"&&match&&(a.currentStatus!=="rvp"||a.rvpBasis==="702")?"A repeat-application rule is recorded from "+data.repeat702+"; verify the filing date and conditions. No guarantee of six years.":null};
  }).sort((a,b)=>b.relevance-a.relevance||a.key.localeCompare(b.key));
  const candidates=items.filter(x=>["reported_match","future_option"].includes(x.state));
  const pendingReview=["rvp","rvpo","vnzh","cit","other"].includes(a.pendingApplication);
  const top=urgent(a)||reviewReasons.length||pendingReview?[]:candidates.filter(x=>!short||/^(entry|stay)\./.test(x.id)).slice(0,4);
  return {releaseEnabled:false,pendingReview,stayWorkNotices:urgent(a)||reviewReasons.length?[]:stayWorkChecks(a,c,has,family,any,stayWorkNoticeText),reviewRequired:reviewReasons.length>0,reviewReasons,urgent:urgent(a),riskUnclear:riskUnclear(a),countryScreen:{citizenships:c,permanentResidence:p},top,remaining:candidates.filter(x=>!top.some(t=>t.key===x.key)),unassessed:items.filter(x=>x.state==="unassessed"),individualReview:items.filter(x=>x.state==="individual_review"),all:items};
 }
 return {evaluate,countryScreen};
}
const NavigatorRouteEngine=makeRouteEngine(typeof module!=="undefined"&&module.exports?require("./route-data.js"):NavigatorRouteData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorRouteEngine;
