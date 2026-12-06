"use strict";
const E=NavigatorQuestionEngine;
const $=id=>document.getElementById(id);
let answers={},cursor=0,draft=null;
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
function label(q,v){return Array.isArray(v)?v.map(x=>label(q,x)).join("; "):q.options.find(x=>x.id===v)?.en||({unknown:"Not sure",prefer_not:"Prefer to discuss privately",none:"None"}[v]||v);}
function appendMaterials(target,items,heading="Related resources"){
 if(!items.length)return;
 const box=el("div",undefined,"material-links");box.append(el("p",heading+" — general information, not a legal eligibility finding.","small"));
 const ul=el("ul");for(const m of items){const li=el("li"),a=el("a",m.label+" (opens in a new tab)");a.href=m.href;a.target="_blank";a.rel="noopener noreferrer";li.append(a,el("span",m.kind==="article"?" · Article":" · Service","small"));ul.append(li)}box.append(ul);target.append(box);
}
const routeSnapshots={topics:{},resultTopics:{}};
function renderRoutes(target){
 const active=E.activeAnswers(answers),result=NavigatorRouteEngine.evaluate(active);
 const view=NavigatorCardView.build(result,active,routeSnapshots[target]);routeSnapshots[target]=view.snapshot;
 const dest=$(target);dest.replaceChildren();
 const isPreview=target==="topics";
 const live=$(isPreview?"pathwayAnnouncement":"resultPathwayAnnouncement");live.textContent=view.message;
 if(view.urgent){dest.append(el("p","Address the current immigration problem first. Other options below remain conditional.","urgent"));appendMaterials(dest,NavigatorMaterialsEngine.forRisk(active),"Urgent legal review resources");}
 if(view.riskUnclear)dest.append(el("p","Previous or uncertain immigration issues may require individual review.","small"));
 const card=r=>{
  const d=el("article",undefined,"path-card path-"+r.tone);
  d.append(el("p",r.category,"path-category"),el("h4",r.title),el("p",r.status,"path-state"));
  if(r.state==="reported_match"||r.state==="future_option")d.append(el("p",r.reason,"path-reason"));
  const details=el("details",undefined,"path-more");details.append(el("summary","What to check"));
  details.append(el("p",r.pending));if(r.note)details.append(el("p",r.note));
  const m=NavigatorMaterialsEngine.forRoute(r.id);appendMaterials(details,m.items,m.level==="specific"?"Related resources":"General guidance / service");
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
 const progress=E.progress(answers,cursor);$("step").textContent="Question "+progress.number;$("answeredCount").textContent=progress.answered+" answered";$("phase").textContent=progress.phase===1?"Starting point":"Your plans and circumstances";$("phaseStart").classList.toggle("current",progress.phase===1);$("phaseStart").classList.toggle("done",progress.phase===2);$("phaseDetails").classList.toggle("current",progress.phase===2);$("back").textContent=cursor===0?"← Home":"← Back";$("next").textContent=E.present(answers,q.id)?"Continue →":"Continue →";
 $("question").textContent=q.en;$("hint").textContent=q.notes||"";$("options").replaceChildren();$("error").textContent="";$("error").hidden=true;
 draft=Array.isArray(answers[q.id])?[...answers[q.id]]:answers[q.id]??null;
 if(q.type==="single"||q.type==="multi"){
  const multi=q.type==="multi";const group=el("div",undefined,"options");group.setAttribute("role",multi?"group":"radiogroup");group.setAttribute("aria-labelledby","question");group.setAttribute("aria-describedby","hint");
  for(const o of q.options){const l=el("label",undefined,"option"),i=el("input");i.type=multi?"checkbox":"radio";i.name="answer";i.value=o.id;i.checked=multi?Array.isArray(draft)&&draft.includes(o.id):draft===o.id;
   i.addEventListener("change",()=>{if(!multi){draft=o.id;return}const prior=Array.isArray(draft)?draft:[];draft=i.checked?(E.exclusive.includes(o.id)?[o.id]:[...prior.filter(x=>!E.exclusive.includes(x)&&x!==o.id),o.id]):prior.filter(x=>x!==o.id);for(const node of group.querySelectorAll("input"))node.checked=draft.includes(node.value);});l.append(i,el("span",o.en));group.append(l);}
  $("options").append(group);
 }else{
  const field=el("input",undefined,"field");field.type=q.type==="date_optional"?"date":"text";field.maxLength=160;field.setAttribute("aria-label",q.en);field.setAttribute("aria-describedby","hint");field.autocomplete="off";field.value=typeof draft==="string"&&!E.exclusive.includes(draft)?draft:"";
  field.addEventListener("input",()=>{draft=field.value;for(const node of group.querySelectorAll("input"))node.checked=false;});
  const group=el("div",undefined,"options");for(const v of (q.sourceId==="permanentResidence"?["none","unknown","prefer_not"]:["unknown","prefer_not"])){const l=el("label",undefined,"option"),i=el("input");i.type="radio";i.name="alternative";i.value=v;i.checked=draft===v;i.addEventListener("change",()=>{draft=v;field.value=""});l.append(i,el("span",label(q,v)));group.append(l);}
  $("options").append(field,group);
 }
 status();topics();$("question").focus();
}
function renderRoadmap(){
 const result=NavigatorRoadmapEngine.build(E.activeAnswers(answers),NavigatorRouteEngine.evaluate(E.activeAnswers(answers))),dest=$("roadmap");dest.replaceChildren();
 dest.append(el("p",result.notice,"small"));
 const stage=s=>{const li=el("li");li.append(el("b",s.en),el("p",s.detail));appendMaterials(li,NavigatorMaterialsEngine.forStage(s));return li};
 const plan=p=>{const d=el("div",undefined,"roadmap-plan");d.append(el("h3",p.en),el("p",p.alternativeGoal?"Alternative objective — not a complete route to your stated goal.":"Conditional sequence — subject to legal review.","small"));const ol=el("ol",undefined,"roadmap-steps");ol.append(...p.steps.map(stage));d.append(ol);return d};
 if(result.primary)dest.append(plan(result.primary));else{const ol=el("ol",undefined,"roadmap-steps");ol.append(...result.nextActions.map(stage));dest.append(ol);}
 if(result.alternatives.length){const d=el("details",undefined,"route-details");d.append(el("summary","Alternative strategies ("+result.alternatives.length+")"));for(const p of result.alternatives)d.append(plan(p));dest.append(d);}
 if(result.unplanned.length)dest.append(el("p","Additional pathways without a composed strategy: "+result.unplanned.length+". See the full pathway list below.","small"));
}
function finish(){ $("wizard").hidden=true;$("result").hidden=false;status();$("summary").replaceChildren(...E.steps(answers).filter(q=>E.present(answers,q.id)).map((q,i)=>{const li=el("li"),edit=el("button","Edit","secondary");edit.type="button";edit.addEventListener("click",()=>{cursor=i;render()});li.append(el("strong",q.en),el("span",label(q,answers[q.id])),edit);return li}));renderRoadmap();renderRoutes("resultTopics");$("resultHeading").focus();}
$("start").addEventListener("click",()=>{cursor=E.nextPosition(answers);render()});
$("form").addEventListener("submit",e=>{e.preventDefault();const q=E.steps(answers)[cursor],r=E.edit(answers,q?.id,draft);if(!r.ok){$("error").hidden=false;$("error").textContent=r.reason;$("error").focus();return}answers=r.answers;cursor=E.nextPosition(answers);render()});
$("back").addEventListener("click",()=>{if(cursor>0){cursor--;render()}else{$("wizard").hidden=true;$("landing").hidden=false;$("start").firstChild.textContent=Object.keys(answers).length?"Resume my assessment ":"Find my immigration pathway ";$("start").focus()}});
$("edit").addEventListener("click",()=>{cursor=0;render()});
$("restart").addEventListener("click",()=>{answers={};cursor=0;draft=null;routeSnapshots.topics={};routeSnapshots.resultTopics={};$("result").hidden=true;$("landing").hidden=false;$("start").firstChild.textContent="Find my immigration pathway ";$("start").focus()});

// Enable the single launch action only after the questionnaire handlers are installed.
$("start").disabled=false;
