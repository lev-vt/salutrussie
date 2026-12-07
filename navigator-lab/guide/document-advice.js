"use strict";
// Small, source-backed reference for ordinary domestic public documents intended for Russia.
// Not a global treaty database; consular, special and territorial documents require review.
const NavigatorDocumentAdvice=(()=>{
 const sources={
  general:"https://www.kdmid.ru/cons/legalization-of-documents/frequently-asked-questions/",
  hcch:"https://www.hcch.net/en/instruments/conventions/status-table/?cid=41",
  kzTreaty:"https://base.garant.ru/1156956/b6e02e45ca70d110df0019b9fe339c70/",
  kzMid:"https://www.kdmid.ru/docs/kazakhstan/regulatory-framework-for-bilateral-consular-relations/",
  us:"https://travel.state.gov/en/replace-certify/authenticate-documents/apostille-certificate.html",
  usRussia:"https://travel.state.gov/en/international-travel/travel-advisories/russia.html",
  ca:"https://toronto.kdmid.ru/ru/consular-functions/legalizatsiya-and-apostil/apostil/",
  jp:"https://osaka.kdmid.ru/ru/consular-functions/legalization/",
  ng:"https://nigerianembassy.ru/consular-and-immigration/consular-matters-3/",
  law314:"https://www.kontur-extern.ru/info/normativ/document/1/507582-federalnyy-zakon-ot-04-08-2026-n-314-fz"
 };
 const reference={
  KZ:{mode:"treaty_exempt",sourceIds:["kzTreaty","kzMid"],scope:"Ordinary official documents within Chisinau Convention art.12; proper form and seal."},
  US:{mode:"apostille",sourceIds:["hcch","us","usRussia"]},
  CA:{mode:"apostille",sourceIds:["hcch","ca"]},
  JP:{mode:"apostille",sourceIds:["hcch","jp"]},
  NG:{mode:"consular",sourceIds:["hcch","ng"],scope:"Ordinary Nigerian-issued police certificates; verify the exact authentication chain."}
 };
 const labels={
  treaty_exempt:"No apostille or consular legalization normally needed under the applicable treaty, if the document meets its conditions.",
  apostille:"Normally obtain an apostille on the official document; verify any specific exemption.",
  consular:"Normally arrange consular legalization; verify the applicable authentication requirements.",
  review:"Check whether an apostille, consular legalization or a treaty exemption applies."
 };
 const get=code=>Object.hasOwn(reference,code)?{...reference[code],asOf:"2026-12-07",note:labels[reference[code].mode]}:{mode:"review",sourceIds:["general"],asOf:null,note:labels.review};
 function plan(roadmap,screen){
  if(!roadmap?.primary||!roadmap.primary.steps.some(s=>["rvp","rvpo","vnzh","repeat702"].includes(s.id)))return null;
  const c=screen?.countryScreen?.citizenships,p=screen?.countryScreen?.permanentResidence;
  const codes=[...new Set([...(c?.codes||[]),...(p?.codes||[])])].filter(x=>x!=="RU");
  return {heading:"Criminal record certificates — preliminary guidance",asOf:"2026-12-07",
   notes:["For RVP, RVPO or VNZh applications from 1 February 2027, generally prepare paper certificates issued within three months before filing, from each citizenship and foreign permanent-residence state. Verify exceptions and the law on the actual filing date.",
   "For applications before that date, verify the existing route-specific requirements. For applicants under 14, protected persons, previous certificates, stateless persons or Ukrainian documents, verify the applicable exceptions and special rules separately.",
   "Foreign official documents need an apostille or consular legalization unless exempt by treaty or law. Check the actual issuing authority and document type. If any text, seal or apostille is not in Russian, arrange an appropriately certified Russian translation.",
   "This is not a country-specific certificate procurement guide. Verify requirements before ordering documents."],
   countries:codes.map(code=>({code,...get(code)})),
   incomplete:!c||c.state!=="reported"||!c.codes?.length||!!c.unresolved?.length||!p||!["reported","reported_none"].includes(p.state)||!!p.unresolved?.length,
   incompleteNote:"Citizenship or permanent-residence information may be incomplete. Confirm all relevant issuing states; do not assume the list is exhaustive.",
   approval:false
  };
 }
 return {get,plan,reference,sources};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorDocumentAdvice;
