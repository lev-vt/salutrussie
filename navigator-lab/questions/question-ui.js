"use strict";
const E=NavigatorQuestionEngine;
const $=id=>document.getElementById(id);
let answers={},cursor=0,draft=null;
const el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n};
function label(q,v){return Array.isArray(v)?v.map(x=>label(q,x)).join("; "):q.options.find(x=>x.id===v)?.en||({unknown:"Not sure",prefer_not:"Prefer to discuss privately",none:"None"}[v]||v);}
function topics(){const t=E.topics(answers);$("topics").replaceChildren(...t.map(([name,desc])=>{let d=el("div",undefined,"topic");d.append(el("b",name),el("p",desc));return d}));}
function status(){const urgent=E.potentialUrgent(answers);$("urgent").hidden=!urgent;$("resultUrgent").hidden=!urgent;}
function render(){const q=E.steps(answers)[cursor];if(!q){finish();return}
 $("landing").hidden=true;$("wizard").hidden=false;$("result").hidden=true;
 $("step").textContent="Question "+(cursor+1);$("bar").style.width=Math.min(90,10+cursor*5)+"%";
 $("question").textContent=q.en;$("hint").textContent=q.notes||"";$("options").replaceChildren();$("error").textContent="";
 draft=Array.isArray(answers[q.id])?[...answers[q.id]]:answers[q.id]??null;
 if(q.type==="single"||q.type==="multi"){
  const multi=q.type==="multi";const group=el("div",undefined,"options");group.setAttribute("role",multi?"group":"radiogroup");group.setAttribute("aria-labelledby","question");
  for(const o of q.options){const l=el("label",undefined,"option"),i=el("input");i.type=multi?"checkbox":"radio";i.name="answer";i.value=o.id;i.checked=multi?Array.isArray(draft)&&draft.includes(o.id):draft===o.id;
   i.addEventListener("change",()=>{if(!multi){draft=o.id;return}const prior=Array.isArray(draft)?draft:[];draft=i.checked?(E.exclusive.includes(o.id)?[o.id]:[...prior.filter(x=>!E.exclusive.includes(x)&&x!==o.id),o.id]):prior.filter(x=>x!==o.id);for(const node of group.querySelectorAll("input"))node.checked=draft.includes(node.value);});l.append(i,el("span",o.en));group.append(l);}
  $("options").append(group);
 }else{
  const field=el("input",undefined,"field");field.type=q.type==="date_optional"?"date":"text";field.maxLength=160;field.setAttribute("aria-label",q.en);field.value=typeof draft==="string"&&!E.exclusive.includes(draft)?draft:"";
  field.addEventListener("input",()=>{draft=field.value;for(const node of group.querySelectorAll("input"))node.checked=false;});
  const group=el("div",undefined,"options");for(const v of (q.sourceId==="permanentResidence"?["none","unknown","prefer_not"]:["unknown","prefer_not"])){const l=el("label",undefined,"option"),i=el("input");i.type="radio";i.name="alternative";i.value=v;i.checked=draft===v;i.addEventListener("change",()=>{draft=v;field.value=""});l.append(i,el("span",label(q,v)));group.append(l);}
  $("options").append(field,group);
 }
 status();topics();$("question").focus();
}
function finish(){ $("wizard").hidden=true;$("result").hidden=false;status();$("summary").replaceChildren(...E.steps(answers).filter(q=>E.present(answers,q.id)).map((q,i)=>{const li=el("li"),edit=el("button","Edit","secondary");edit.type="button";edit.addEventListener("click",()=>{cursor=i;render()});li.append(el("strong",q.en),el("span",label(q,answers[q.id])),edit);return li}));$("resultTopics").replaceChildren(...E.topics(answers).map(([name,desc])=>{const d=el("div",undefined,"topic");d.append(el("b",name),el("p",desc));return d}));$("resultHeading").focus();}
$("start").addEventListener("click",()=>{answers={};cursor=0;render()});
$("form").addEventListener("submit",e=>{e.preventDefault();const q=E.steps(answers)[cursor],r=E.edit(answers,q?.id,draft);if(!r.ok){$("error").textContent=r.reason;return}answers=r.answers;cursor++;render()});
$("back").addEventListener("click",()=>{if(cursor>0){cursor--;render()}else{$("wizard").hidden=true;$("landing").hidden=false;$("start").focus()}});
$("edit").addEventListener("click",()=>{cursor=0;render()});
$("restart").addEventListener("click",()=>{answers={};cursor=0;draft=null;$("result").hidden=true;$("landing").hidden=false;$("start").focus()});
