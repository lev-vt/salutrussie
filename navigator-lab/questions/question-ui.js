"use strict";
const E=NavigatorQuestionEngine;
const LANG=NavigatorI18n.locale(new URLSearchParams(location.search).get("lang"));
const T=s=>NavigatorI18n.translate(LANG,s);
const QL=q=>NavigatorI18n.question(LANG,q);
const H=q=>NavigatorI18n.hint(LANG,q);
document.documentElement.lang=LANG==="zh"?"zh-Hans":LANG;
if(LANG!=="en"){
 document.title=LANG==="ru"?"Найдите свой путь в Россию · SalutRussie — Прототип":LANG==="fr"?"Trouvez votre voie vers la Russie · SalutRussie — Prototype":LANG==="es"?"Encuentre su camino hacia Rusia · SalutRussie — Prototipo":LANG==="zh"?"寻找适合您的俄罗斯移民路径 · SalutRussie — 开发原型":"Finden Sie Ihren Weg nach Russland · SalutRussie — Prototyp";
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("script,style,.lab-languages a")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 for(let n=walker.nextNode();n;n=walker.nextNode())n.nodeValue=T(n.nodeValue);
 document.getElementById("languageNote").textContent=LANG==="ru"?"Смена языка начинает анкету заново.":T("Language change starts a new assessment.");
 document.getElementById("localeNotice").hidden=false;
 const privacy=document.querySelector('a[href="privacy/notice.html"]');if(LANG==="ru"){privacy.href="privacy/notice-ru.html";document.querySelector('a[href="guide/preview.html"]').href="guide/preview.html?lang=ru";}else if(LANG==="fr"){privacy.href="privacy/notice-fr.html";document.querySelector('a[href="guide/preview.html"]').href="guide/preview.html?lang=fr";document.getElementById("localeNotice").textContent="Prototype français. La vérification juridique n’est pas terminée.";}else if(LANG==="es"){privacy.href="privacy/notice-es.html";document.querySelector('a[href="guide/preview.html"]').href="guide/preview.html?lang=es";document.getElementById("localeNotice").textContent="Prototipo en español. La revisión jurídica no ha concluido.";}else if(LANG==="zh"){privacy.href="privacy/notice-zh.html";document.querySelector('a[href="guide/preview.html"]').href="guide/preview.html?lang=zh";document.getElementById("localeNotice").textContent="简体中文开发原型。链接指向的相关网站资料暂为英文。法律审查尚未完成。";}else {privacy.href="privacy/notice-de.html";document.querySelector('a[href="guide/preview.html"]').href="guide/preview.html?lang=de";document.getElementById("localeNotice").textContent="Deutscher Prototyp. Die rechtliche Prüfung ist nicht abgeschlossen.";}
}
document.querySelector('.lab-languages a[lang="'+LANG+'"]').setAttribute("aria-current","page");

const $=id=>document.getElementById(id);
let answers={},cursor=0,draft=null;
const el=(tag,txt,cls,raw=false)=>{let n=document.createElement(tag);if(txt!==undefined){n.textContent=raw?txt:T(txt);if(!raw&&((LANG==="ru"&&n.textContent===txt&&/[a-z]{3}/i.test(txt)&&!/[а-яё]/i.test(txt))||((LANG==="es"||LANG==="zh")&&n.textContent===txt&&/[a-z]{4}/i.test(txt))))n.lang="en";}if(cls)n.className=cls;return n};
function label(q,v){return Array.isArray(v)?v.map(x=>label(q,x)).join("; "):(q.options.find(x=>x.id===v)?(NavigatorI18n.option(LANG,q.options.find(x=>x.id===v))):T({unknown:"Not sure",prefer_not:"Prefer to discuss privately",none:"None"}[v]||"")||v);}
function appendMaterials(target,items,heading="Related resources"){
 if(!items.length)return;
 const box=el("div",undefined,"material-links");box.append(el("p",T(heading)+T(" — general information, not a legal eligibility finding."),"small",true));
 const ul=el("ul");for(const m of items){const li=el("li"),a=el("a",T(m.label)+(m.lang==="en"&&LANG!=="en"?T(" (English-language page)"):"")+T(" (opens in a new tab)"),undefined,true);a.href=m.href;a.hreflang=m.lang;a.target="_blank";a.rel="noopener noreferrer";li.append(a,el("span",m.kind==="article"?" · Article":" · Service","small"));ul.append(li)}box.append(ul);target.append(box);
}
function urgentChecklist(checks){
 const d=el("div",undefined,"urgent-checklist");d.append(el("h3","What to do first"));const ul=el("ul",undefined,"small");ul.append(...checks.notices.map(s=>el("li",s)));d.append(ul);
 if(checks.registerLink){const link=el("a","Official register of controlled persons (Ministry of Internal Affairs)");link.href="https://мвд.рф/rkl";link.hreflang="ru";link.target="_blank";link.rel="noopener noreferrer";d.append(link);}
 return d;
}
const routeSnapshots={topics:{},resultTopics:{}};
function renderRoutes(target){
 const active=E.activeAnswers(answers),result=NavigatorRouteEngine.evaluate(active);
 const view=NavigatorCardView.build(result,active,routeSnapshots[target]);routeSnapshots[target]=view.snapshot;
 const dest=$(target);dest.replaceChildren();
 const isPreview=target==="topics";
 const live=$(isPreview?"pathwayAnnouncement":"resultPathwayAnnouncement");live.textContent=T(view.message);
 if(view.urgent){dest.append(el("p","Address the current immigration problem first. Other options below remain conditional.","urgent"));if(isPreview)dest.append(urgentChecklist(NavigatorResultView.urgentChecks(active,true)));appendMaterials(dest,NavigatorMaterialsEngine.forRisk(active,LANG),"Urgent legal review resources");}
 if(result.reviewRequired&&!view.urgent)dest.append(el("p",(result.reviewReasons||[]).map(T).join(" "),"small"));
 if(result.pendingReview&&!view.urgent&&!result.reviewRequired&&isPreview)dest.append(el("p","You reported an officially accepted immigration application. Verify its type, acceptance, current status and lawful stay before deciding whether another application is appropriate. Acceptance alone does not guarantee approval, extension or employment rights.","small"));
 if(view.riskUnclear)dest.append(el("p","Previous or uncertain immigration issues may require individual review.","small"));
 const card=r=>{
  const d=el("article",undefined,"path-card path-"+r.tone);
  d.append(el("p",r.category,"path-category"),el("h3",NavigatorI18n.route(LANG,r.id,r.title)),el("p",r.status,"path-state"));
  if(r.state==="reported_match"||r.state==="future_option")d.append(el("p",r.reason,"path-reason"));
  const details=el("details",undefined,"path-more");details.append(el("summary","What to check"));
  details.append(el("p",r.pending));if(r.note)details.append(el("p",r.note));
  const m=NavigatorMaterialsEngine.forRoute(r.id,LANG);appendMaterials(details,m.items,m.level==="specific"?"Related resources":"General guidance / service");
  d.append(details);return d;
 };
 const grid=el("div",undefined,"path-list");
 for(const r of view.items)grid.append(card(r));dest.append(grid);
 if(!view.hasContext&&!view.urgent)dest.append(el("p","Your potential options will appear here as you answer. No route has been excluded.","path-empty"));
 // During questions collapse all non-highlighted records behind one disclosure.
 // On result screen retain every group and its count.
 const groups=el("div",undefined,"path-groups");
 for(const g of view.groups){const d=el("details",undefined,"route-details");d.append(el("summary",g.label+" ("+g.items.length+")"));d.addEventListener("toggle",()=>{if(d.open&&d.children.length===1){const list=el("div",undefined,"path-list");list.append(...g.items.map(card));d.append(list);}});groups.append(d);}
 if(isPreview){const more=el("details",undefined,"route-details");more.append(el("summary","Explore all other records ("+(view.total-view.items.length)+")"),groups);dest.append(more);}
 else dest.append(groups);
}
function topics(){renderRoutes("topics");}
function status(){const urgent=E.potentialUrgent(E.activeAnswers(answers));$("urgent").hidden=!urgent;$("resultUrgent").hidden=!urgent;}
function render(){const q=E.steps(answers)[cursor];if(!q){finish();return}
 $("landing").hidden=true;$("wizard").hidden=false;$("result").hidden=true;
 const progress=E.progress(answers,cursor);$("step").textContent=T("Question "+progress.number);$("answeredCount").textContent=T(progress.answered+" answered");$("phase").textContent=T(progress.phase===1?"Starting point":"Your plans and circumstances");$("phaseStart").classList.toggle("current",progress.phase===1);$("phaseStart").classList.toggle("done",progress.phase===2);$("phaseDetails").classList.toggle("current",progress.phase===2);$("back").textContent=T(cursor===0?"← Home":"← Back");$("next").textContent=T("Continue →");
 $("question").textContent=QL(q);$("hint").textContent=H(q)+(!["single","multi","date_optional"].includes(q.type)?(LANG==="ru"?" Указывайте только общие сведения, без имён, контактов, адресов и номеров документов.":" "+T("Enter only the requested general information. Do not enter names, contact details, addresses or document numbers.")):"");$("options").replaceChildren();$("error").textContent="";$("error").hidden=true;
 draft=Array.isArray(answers[q.id])?[...answers[q.id]]:answers[q.id]??null;
 if(q.type==="single"||q.type==="multi"){
  const multi=q.type==="multi";const group=el("div",undefined,"options");group.setAttribute("role",multi?"group":"radiogroup");group.setAttribute("aria-labelledby","question");group.setAttribute("aria-describedby","hint error");
  for(const o of q.options){const l=el("label",undefined,"option"),i=el("input");i.type=multi?"checkbox":"radio";i.name="answer";i.value=o.id;i.checked=multi?Array.isArray(draft)&&draft.includes(o.id):draft===o.id;
   i.addEventListener("change",()=>{$("error").hidden=true;$("error").textContent="";if(!multi){draft=o.id;return}const prior=Array.isArray(draft)?draft:[];draft=i.checked?(E.exclusive.includes(o.id)?[o.id]:[...prior.filter(x=>!E.exclusive.includes(x)&&x!==o.id),o.id]):prior.filter(x=>x!==o.id);for(const node of group.querySelectorAll("input"))node.checked=draft.includes(node.value);});l.append(i,el("span",NavigatorI18n.option(LANG,o),undefined,true));group.append(l);}
  $("options").append(group);
 }else{
  const field=el("input",undefined,"field");field.type=q.type==="date_optional"?"date":"text";field.maxLength=160;field.setAttribute("aria-label",QL(q));field.setAttribute("aria-describedby","hint error");field.autocomplete="off";field.spellcheck=false;field.setAttribute("autocapitalize","off");field.value=typeof draft==="string"&&!E.exclusive.includes(draft)?draft:"";
  field.addEventListener("input",()=>{$("error").hidden=true;$("error").textContent="";field.removeAttribute("aria-invalid");draft=field.value;for(const node of group.querySelectorAll("input"))node.checked=false;});
  const group=el("div",undefined,"options");for(const v of (q.sourceId==="permanentResidence"?["none","unknown","prefer_not"]:["unknown","prefer_not"])){const l=el("label",undefined,"option"),i=el("input");i.type="radio";i.name="alternative";i.value=v;i.checked=draft===v;i.addEventListener("change",()=>{$("error").hidden=true;$("error").textContent="";field.removeAttribute("aria-invalid");draft=v;field.value=""});l.append(i,el("span",label(q,v)));group.append(l);}
  $("options").append(field,group);
 }
 status();topics();$("question").focus();
}
function renderServices(active,screen,road){
 const v=NavigatorServiceEngine.build(active,screen,road,LANG),dest=$("serviceRecommendations");dest.replaceChildren();
 const heading=el("h3",v.mode==="urgent"?"Individual legal review":"Services relevant to your plans");dest.append(heading);
 for(const c of v.cards){const card=el("article",undefined,"support-option");card.append(el("h3",c.title),el("p",c.reason,"small"),el("p",c.description));const link=el("a","Explore service (new tab)","support-link");if(c.lang==="en"&&LANG!=="en")link.textContent+=T(" (English-language page)");link.href=c.href;link.hreflang=c.lang;link.target="_blank";link.rel="noopener noreferrer";card.append(link);dest.append(card);}
 const contact=el("a",T(v.contactLabel)+T(" (Telegram, new tab)"),"service-contact");contact.href=v.contactUrl;contact.target="_blank";contact.rel="noopener noreferrer";dest.append(contact,el("p",v.notice,"small"),el("p","Opening Telegram does not send your questionnaire answers. You choose what to share.","small"));
}
function renderResult(){
 const active=E.activeAnswers(answers),screen=NavigatorRouteEngine.evaluate(active),road=NavigatorRoadmapEngine.build(active,screen),view=NavigatorResultView.build(active,screen,road);
 renderServices(active,screen,road);
 $("resultHeading").textContent=T(view.heading);$("resultNotice").textContent=T(view.notice);
 $("resultUrgent").hidden=!view.urgent;$("urgentChecks").hidden=!view.urgent;$("urgentChecks").replaceChildren(...(view.urgent?[urgentChecklist(view.urgentChecks)]:[]));$("guideOffer").hidden=!view.commercial.guideVisible;$("strategyBlock").hidden=view.urgent||view.pendingReview;
 $("profileFacts").replaceChildren(...view.profile.flatMap(([k,v])=>[el("dt",k),el("dd",v,undefined,["Citizenship(s)","Permanent residence abroad"].includes(k)&&!["None reported","Not specified"].includes(v))]));
 const uncertainty=[];if(view.unresolved.length)uncertainty.push("Some country names could not be recognized. Review your country answers.");if(view.riskUnclear)uncertainty.push("Previous or uncertain immigration issues may require individual review.");
 $("resultUncertainty").hidden=!uncertainty.length;$("resultUncertainty").textContent=uncertainty.map(T).join(" ");
 const checks=$("stayWorkChecks");checks.hidden=!view.stayWorkNotices.length;$("stayWorkHeading").textContent=T("Checks relevant to your stay and work");$("stayWorkList").replaceChildren(...view.stayWorkNotices.map(s=>el("li",s)));
 $("procedureChecks").hidden=!view.procedureNotices.length;$("procedureHeading").textContent=T("Procedures to prepare for");$("procedureList").replaceChildren(...view.procedureNotices.map(s=>el("li",s)));
 const stage=s=>{const li=el("li");li.append(el("b",LANG==="ru"?s.ru||T(s.en):s.en),el("p",s.detail));appendMaterials(li,NavigatorMaterialsEngine.forStage(s,LANG));return li};
 const list=steps=>{const ol=el("ol",undefined,"roadmap-steps");ol.append(...steps.map(stage));return ol};
 $("nextActions").replaceChildren(list(view.next));
 const dest=$("roadmap");dest.replaceChildren();
 const plan=(p,primary=false)=>{const d=el("article",undefined,"result-plan"+(primary?" result-primary":""));d.append(el("p",primary?"First strategy to investigate":p.objective,"path-category"),el("h3",NavigatorI18n.plan(LANG,p,[road.primary,...road.alternatives].find(x=>x?.id===p.id))),el("p",p.basis,"path-state"),el("p",p.reason));const check=el("p",p.pending,"small");d.append(check);const steps=el("details",undefined,"path-more");steps.open=primary;steps.append(el("summary","Step-by-step roadmap"),list(p.steps));d.append(steps);return d};
 if(view.primary)dest.append(plan(view.primary,true));
 else if(!view.urgent)dest.append(el("p",view.mode==="compare"?"Compare these conditional options before choosing a strategy.":"More individual information is needed before a strategy can be suggested.","small"));
 if(view.alternatives.length){const d=el("details",undefined,"route-details");d.open=!view.primary;d.append(el("summary","Alternative strategies ("+view.alternatives.length+")"));const grid=el("div",undefined,"result-alternatives");grid.append(...view.alternatives.map(p=>plan(p)));d.append(grid);dest.append(d);}
 if(view.unplannedCount&&!view.urgent)dest.append(el("p","Other pathways without a composed strategy: "+view.unplannedCount+". See the full list below.","small"));
}
function finish(){ $("landing").hidden=true;$("wizard").hidden=true;$("result").hidden=false;status();$("summary").replaceChildren(...E.steps(answers).filter(q=>E.present(answers,q.id)).map((q,i)=>{const li=el("li"),edit=el("button","Edit","secondary");edit.type="button";edit.addEventListener("click",()=>{cursor=i;render()});li.append(el("strong",QL(q)),el("span",label(q,answers[q.id]),undefined,true),edit);return li}));renderResult();renderRoutes("resultTopics");$("resultHeading").focus();}
$("start").addEventListener("click",()=>{cursor=E.nextPosition(answers);render()});
$("form").addEventListener("submit",e=>{e.preventDefault();const q=E.steps(answers)[cursor],r=E.edit(answers,q?.id,draft);if(!r.ok){$("error").hidden=false;$("error").textContent=T(r.reason);const field=$("options").querySelector(".field");if(field)field.setAttribute("aria-invalid","true");$("error").focus();return}answers=r.answers;cursor=E.nextPosition(answers);render()});
$("back").addEventListener("click",()=>{if(cursor>0){cursor--;render()}else{$("wizard").hidden=true;$("landing").hidden=false;$("start").firstChild.textContent=T(Object.keys(answers).length?"Resume my assessment ":"Find my immigration pathway ");$("start").focus()}});
$("edit").addEventListener("click",()=>{cursor=0;render()});
function clearAssessment(focus=true){answers={};cursor=0;draft=null;routeSnapshots.topics={};routeSnapshots.resultTopics={};for(const id of ["summary","profileFacts","nextActions","roadmap","resultTopics","topics","options","serviceRecommendations","stayWorkList","procedureList","urgentChecks"])$(id).replaceChildren();$("resultUncertainty").textContent="";$("stayWorkChecks").hidden=true;$("procedureChecks").hidden=true;$("urgentChecks").hidden=true;$("error").textContent="";$("error").hidden=true;$("pathwayAnnouncement").textContent="";$("resultPathwayAnnouncement").textContent="";$("wizard").hidden=true;$("urgent").hidden=true;$("resultUrgent").hidden=true;$("question").textContent="";$("hint").textContent="";$("resultNotice").textContent="";$("result").hidden=true;$("landing").hidden=false;$("start").firstChild.textContent=T("Find my immigration pathway ");if(focus)$("start").focus()}
$("restart").addEventListener("click",()=>clearAssessment());
$("clearAssessment").addEventListener("click",()=>clearAssessment());
window.addEventListener("pagehide",()=>clearAssessment(false));
window.addEventListener("pageshow",e=>{if(e.persisted)clearAssessment(false)});

$("jumpPreview").addEventListener("click",e=>{e.preventDefault();$("topicsTitle").focus();});
// Enable the single launch action only after the questionnaire handlers are installed.
$("start").disabled=false;$("clearAssessment").disabled=false;
