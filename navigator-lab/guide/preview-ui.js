"use strict";
const requested=new URLSearchParams(location.search).get("lang");
const LANG=["ru","fr","de","es","zh"].includes(requested)?requested:"en";
const T=s=>NavigatorGuideI18n.text(LANG,s);
document.documentElement.lang=LANG==="zh"?"zh-Hans":LANG;
if(LANG!=="en"){
 document.title=T(document.title);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("script,style")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 for(let n=walker.nextNode();n;n=walker.nextNode()){const v=n.nodeValue,t=v.trim();n.nodeValue=T(v)!==v?T(v):t?v.replace(t,T(t)):v;}
 document.querySelector('a[href="../index.html"]').href="../index.html?lang="+LANG;
}
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=T(text);if(cls)n.className=cls;return n};
function list(items){const ul=el("ul");for(const v of items)ul.append(el("li",v));return ul}
function render(){
 const a=NavigatorGuideSamples[$("scenario").value],screen=NavigatorRouteEngine.evaluate(a),roadmap=NavigatorRoadmapEngine.build(a,screen),result=NavigatorResultView.build(a,screen,roadmap),g=NavigatorGuideI18n.localize(LANG,NavigatorGuideEngine.build({result,roadmap,screen}),roadmap,result),doc=$("document");
 doc.replaceChildren(el("p","SALUTRUSSIE · "+T("DEVELOPMENT SAMPLE — NOT FOR SALE"),"mark"));
 $("print").disabled=!g.previewAllowed;
 if(!g.previewAllowed){doc.append(el("h1","Individual review / comparison required"),el("p",g.reason));return}
 doc.append(el("h1",g.title),el("p",T("Synthetic profile · Registry snapshot: ")+g.asOf,"muted"),el("p","Illustrative draft; no legal eligibility finding. All documentary and procedural requirements below require individual verification."));
 doc.append(el("h2","1. Starting profile"));const dl=el("dl",undefined,"facts");for(const [k,v] of g.profile)dl.append(el("dt",k),el("dd",v));doc.append(dl);
 doc.append(el("h2","2. Strategy to investigate"),el("h3",g.strategy.title),el("p",g.strategy.basis),el("p",g.strategy.reason),el("p",g.strategy.pending));
 doc.append(el("h2","3. Step-by-step action and document plan"));
 for(const s of g.stages){const d=el("section",undefined,"stage");d.append(el("h3",s.number+". "+s.title),el("p",s.purpose));const ul=el("ul");for(const c of s.checklist){const li=el("li");li.append(el("strong",T("To verify: ")+c.label),el("p",c.note));ul.append(li)}d.append(ul);const v=el("div",undefined,"verification");for(const label of ["Competent authority / place of filing","Application procedure","Applicable deadlines","Official fee","Other costs"])v.append(el("p",T(label)+T(": verification required")));d.append(v);doc.append(d)}
 if(g.documentAdvice){const d=g.documentAdvice;const section=el("section",undefined,"document-advice");section.append(el("h3",d.heading),list(d.notes));const names=typeof Intl!=="undefined"&&Intl.DisplayNames?new Intl.DisplayNames([LANG],{type:"region"}):null;const ul=el("ul");for(const c of d.countries){const li=el("li");li.append(el("strong",(names?.of(c.code)||c.code)+" ("+c.code+")"),el("p",c.note));ul.append(li)}if(d.countries.length)section.append(ul);if(d.incomplete)section.append(el("p",d.incompleteNote,"muted"));doc.append(section)}
 doc.append(el("h2","4. Alternative strategies"));if(!g.alternatives.length)doc.append(el("p","No composed alternatives in this sample. Further grounds remain unassessed."));else for(const a of g.alternatives)doc.append(el("h3",a.title),el("p",a.objective+" · "+a.basis,"muted"),el("p",a.pending));
 doc.append(el("h2","5. Cost and timing summary"),el("p","Not calculated: verified fees, procedural periods, translations, legalization, travel and professional expenses must be assessed separately. No zero-value or estimated total is implied."));
 doc.append(el("h2","6. Restrictions and ongoing obligations"),list(g.risks),el("p",T("Unassessed route records: ")+g.unassessedCount+T(". These are not excluded.")));
 doc.append(el("h2","7. Legal references requiring verification"));for(const s of g.sources)doc.append(el("h3",s.title),el("p",s.provision?(LANG==="fr"?"Référence originale du registre (non traduite) : "+s.provision:LANG==="de"?"Originalverweis des Registers (nicht übersetzt): "+s.provision:LANG==="es"?"Referencia original del registro (sin traducir): "+s.provision:LANG==="zh"?"登记库原始法律依据（未翻译）："+s.provision:s.provision):"Provision to verify"),el("p",T("Internal registry reference: ")+s.routeId+T(" · not legally approved."),"muted"));
 doc.append(el("h2","8. Before this guide can be issued"),list(g.releaseBlockers),el("footer",g.watermark+T(" · No purchase, no personal data, no legal advice.")));
}
$("scenario").addEventListener("change",render);$("print").addEventListener("click",()=>{if(!$("print").disabled)window.print()});render();
