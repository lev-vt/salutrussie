"use strict";
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
function list(items){const ul=el("ul");for(const v of items)ul.append(el("li",v));return ul}
function render(){
 const a=NavigatorGuideSamples[$("scenario").value],screen=NavigatorRouteEngine.evaluate(a),roadmap=NavigatorRoadmapEngine.build(a,screen),result=NavigatorResultView.build(a,screen,roadmap),g=NavigatorGuideEngine.build({result,roadmap,screen}),doc=$("document");
 doc.replaceChildren(el("p","SALUTRUSSIE · DEVELOPMENT SAMPLE — NOT FOR SALE","mark"));
 $("print").disabled=!g.previewAllowed;
 if(!g.previewAllowed){doc.append(el("h1","Individual review / comparison required"),el("p",g.reason));return}
 doc.append(el("h1",g.title),el("p","Synthetic profile · Registry snapshot: "+g.asOf,"muted"),el("p","Illustrative draft; no legal eligibility finding. All documentary and procedural requirements below require individual verification."));
 doc.append(el("h2","1. Starting profile"));const dl=el("dl",undefined,"facts");for(const [k,v] of g.profile)dl.append(el("dt",k),el("dd",v));doc.append(dl);
 doc.append(el("h2","2. Strategy to investigate"),el("h3",g.strategy.title),el("p",g.strategy.basis),el("p",g.strategy.reason),el("p",g.strategy.pending));
 doc.append(el("h2","3. Step-by-step action and document plan"));
 for(const s of g.stages){const d=el("section",undefined,"stage");d.append(el("h3",s.number+". "+s.title),el("p",s.purpose));const ul=el("ul");for(const c of s.checklist){const li=el("li");li.append(el("strong","To verify: "+c.label),el("p",c.note));ul.append(li)}d.append(ul);const v=el("div",undefined,"verification");for(const label of ["Competent authority / place of filing","Application procedure","Applicable deadlines","Official fee","Other costs"])v.append(el("p",label+": verification required"));d.append(v);doc.append(d)}
 doc.append(el("h2","4. Alternative strategies"));if(!g.alternatives.length)doc.append(el("p","No composed alternatives in this sample. Further grounds remain unassessed."));else for(const a of g.alternatives)doc.append(el("h3",a.title),el("p",a.objective+" · "+a.basis,"muted"),el("p",a.pending));
 doc.append(el("h2","5. Cost and timing summary"),el("p","Not calculated: verified fees, procedural periods, translations, legalization, travel and professional expenses must be assessed separately. No zero-value or estimated total is implied."));
 doc.append(el("h2","6. Restrictions and ongoing obligations"),list(g.risks),el("p","Unassessed route records: "+g.unassessedCount+". These are not excluded."));
 doc.append(el("h2","7. Legal references requiring verification"));for(const s of g.sources)doc.append(el("h3",s.title),el("p",s.provision||"Provision to verify"),el("p","Internal registry reference: "+s.routeId+" · not legally approved.","muted"));
 doc.append(el("h2","8. Before this guide can be issued"),list(g.releaseBlockers),el("footer",g.watermark+" · No purchase, no personal data, no legal advice."));
}
$("scenario").addEventListener("change",render);$("print").addEventListener("click",()=>{if(!$("print").disabled)window.print()});render();
