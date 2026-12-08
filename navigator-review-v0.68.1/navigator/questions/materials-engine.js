"use strict";
function makeMaterialsEngine(data){
 const langFor=lang=>data.sourceLanguages.includes(lang)?lang:"en";
 const get=(ids,lang,limit=3)=>{const l=langFor(lang);return [...new Set(ids)].filter(id=>data.materials[id]?.languagePaths[l]).slice(0,limit).map(id=>{const m=data.materials[id];return {id,kind:m.kind,label:l==="ru"?m.ru:m.en,lang:l,href:"../"+m.languagePaths[l],legalContentStatus:m.legalContentStatus};});};
 const forRoute=(id,lang="en")=>{const m=data.routeMap[id];return {level:m?.level||"none",items:get(m?.ids||[],lang)}};
 const forStage=(stage,lang="en")=>{const refs=Array.isArray(stage?.refs)?stage.refs:[];return get([...refs.flatMap(id=>data.routeMap[id]?.ids||[]),...(data.stageMap[stage?.id]||[])],lang,2)};
 const forRisk=(a,lang="en")=>{if(a.riskScreen!=="current"&&a.primaryGoal!=="status")return [];const ids=(Array.isArray(a.riskTypes)?a.riskTypes:[]).flatMap(k=>data.riskMap[k]||[]);return get(["disputes",...ids,"consult"],lang,3)};
 return {forRoute,forStage,forRisk};
}
const NavigatorMaterialsEngine=makeMaterialsEngine(typeof module!=="undefined"&&module.exports?require("./material-data.js"):NavigatorMaterialData);
if(typeof module!=="undefined"&&module.exports)module.exports=NavigatorMaterialsEngine;
