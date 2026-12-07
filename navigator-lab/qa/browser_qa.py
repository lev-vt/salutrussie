"""Browser QA for the isolated navigator. Synthetic input only."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--browser", choices=["chromium","webkit","firefox"], required=True)
parser.add_argument("--width", type=int, required=True)
parser.add_argument("--height", type=int, required=True)
parser.add_argument("--out", type=Path, required=True)
parser.add_argument("--lang", choices=["en","ru"], default="en")
args = parser.parse_args()
args.out.mkdir(parents=True, exist_ok=True)
origin = "http://127.0.0.1:8765"
url = origin + "/navigator-lab/index.html" + ("?lang=ru" if args.lang == "ru" else "")
report = {"browser":args.browser,"width":args.width,"height":args.height,"lang":args.lang,"checks":[],"errors":[]}
def check(name, passed):
    report["checks"].append({"name":name,"pass":bool(passed)})
    if not passed:
        raise AssertionError(name)
def visible(page, selector):
    expect(page.locator(selector)).to_be_visible(timeout=5000)
def reflow(page, label):
    check(label+" no horizontal overflow", page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"))
def shot(page,name):
    page.screenshot(path=str(args.out/(name+".png")), full_page=False, animations="disabled")
def start(page):
    page.locator("#start").click()
    visible(page,"#wizard")
def current(page):
    return page.evaluate("(()=>{const q=E.steps(answers)[cursor];return q?{id:q.id,type:q.type,options:q.options.map(o=>o.id)}:null})()")
def respond(page,q,v):
    if q["type"] in ("multi","single"):
        for value in (v if isinstance(v,list) else [v]):
            page.locator('#options input[value="'+value+'"]').check()
    elif v in ("unknown","prefer_not","none"):
        page.locator('#options input[value="'+v+'"]').check()
    else:
        page.locator("#options .field").fill(v)
    page.locator("#next").click()
    expect(page.locator("#error")).to_be_hidden()
def walk(page,preset):
    seq=[]
    for _ in range(90):
        if page.locator("#result").is_visible():
            return seq
        q=current(page)
        if q is None:
            raise AssertionError("no question or result")
        seq.append(q["id"])
        v=preset.get(q["id"])
        if v is None:
            if q["type"]=="multi": v=["none" if "none" in q["options"] else "unknown"]
            elif q["type"]=="single": v="unknown" if "unknown" in q["options"] else q["options"][0]
            else: v="unknown"
        respond(page,q,v)
        reflow(page,"question "+q["id"])
    raise AssertionError("question loop")
def clean(page):
    page.locator("#clearAssessment").click()
    visible(page,"#landing")
    check("answers and draft cleared",page.evaluate("Object.keys(answers).length===0 && draft===null"))
    check("rendered profile cleared",page.locator("#profileFacts").inner_text()=="")
    check("rendered answer containers cleared",page.evaluate("""["summary","profileFacts","nextActions","roadmap","resultTopics","topics","options","serviceRecommendations","stayWorkList","procedureList","urgentChecks"].every(id=>document.getElementById(id).childNodes.length===0)"""))
    check("wizard hidden after reset",not page.locator("#wizard").is_visible())
def main(browser):
    context=browser.new_context(viewport={"width":args.width,"height":args.height},device_scale_factor=1)
    page=context.new_page()
    errors=[]
    external=[]
    failed=[]
    requests=[]
    page.on("request",lambda req: requests.append((req.url,req.method,req.post_data)))
    context.route("**/*",lambda route: route.continue_() if route.request.url.startswith(origin+"/") else (external.append(route.request.url),route.abort()))
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.on("requestfailed",lambda req: failed.append(req.url))
    page.goto(url,wait_until="networkidle")
    expect(page.locator("#start")).to_be_enabled()
    check("approved heading",page.locator("#launchHeading").inner_text()==("Найдите свой путь в Россию" if args.lang=="ru" else "Find your path to Russia"))
    check("document language",page.locator("html").get_attribute("lang")==args.lang)
    reflow(page,"landing")
    shot(page,"landing")
    page.locator("#start").focus()
    page.keyboard.press("Enter")
    visible(page,"#wizard")
    check("keyboard focus question",page.evaluate("document.activeElement.id === 'question'"))
    page.locator("#next").click()
    visible(page,"#error")
    check("invalid answer does not advance",current(page)["id"]=="primaryGoal")
    respond(page,current(page),"temporary")
    page.locator("#options .field").fill("test@example.com")
    page.locator("#next").click()
    visible(page,"#error")
    check("identifier rejected",current(page)["id"]=="citizenships")
    respond(page,current(page),"Франция" if args.lang=="ru" else "France")
    page.locator("#back").click()
    check("back restores citizenship",page.locator("#options .field").input_value()==("Франция" if args.lang=="ru" else "France"))
    respond(page,current(page),"France")
    visitor={"location":"abroad","russiaHistory":"no","goalDetail":"visit","horizon":"short","currentCountry":"France","permanentResidence":"none","familyConnections":["none"]}
    walk(page,visitor)
    visible(page,"#result")
    check("routine guide sample visible",page.locator("#guideOffer").is_visible())
    check("tourist result", ("турист" if args.lang=="ru" else "tourist") in page.locator("#roadmap").inner_text().lower())
    reflow(page,"visitor result")
    shot(page,"visitor-result")
    page.locator("#summary").locator("..").locator("summary").click()
    page.locator("#summary li").nth(1).locator("button").click()
    check("summary edit field",current(page)["id"]=="citizenships")
    respond(page,current(page),"Канада" if args.lang=="ru" else "Canada")
    walk(page,visitor)
    check("edited profile", ("Канада" if args.lang=="ru" else "Canada") in page.locator("#profileFacts").inner_text())
    clean(page)
    start(page)
    urgent={"primaryGoal":"settle","citizenships":"France","location":"ru","riskScreen":"current","riskTypes":["removal"],"riskNotice":"yes","currentStatus":"visa","statusDates":"unknown"}
    walk(page,urgent)
    visible(page,"#resultUrgent")
    check("urgent guide hidden",not page.locator("#guideOffer").is_visible())
    check("urgent strategy hidden",not page.locator("#strategyBlock").is_visible())
    visible(page,"#urgentChecks")
    check("urgent contextual checks",page.locator("#urgentChecks li").count()==3)
    check("no register link for removal",page.locator("#urgentChecks a").count()==0)
    shot(page,"urgent-result")
    clean(page)
    start(page)
    pending={"primaryGoal":"settle","goalDetail":"settle","citizenships":"France","location":"ru","riskScreen":"no_known","currentStatus":"visa","pendingApplication":"rvp","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
    seq=walk(page,pending)
    check("pending application asked","pendingApplication" in seq)
    check("pending strategy hidden",not page.locator("#strategyBlock").is_visible())
    check("pending guide hidden",not page.locator("#guideOffer").is_visible())
    visible(page,"#nextActions")
    check("pending recommendation visible",("Сначала проверьте уже принятое заявление" if args.lang=="ru" else "Review your pending application first") in page.locator("#nextActions").inner_text())
    check("pending accepted stay notice visible",page.locator("#stayWorkChecks").is_visible())
    check("service link has locale",page.locator("#serviceRecommendations a[href^='../v3/']").first.get_attribute("hreflang")==args.lang)
    shot(page,"pending-result")
    clean(page)
    start(page)
    compare={"primaryGoal":"unsure","citizenships":"France","location":"abroad","russiaHistory":"no","currentCountry":"France","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
    walk(page,compare)
    check("comparison no selected strategy",page.evaluate("!NavigatorRoadmapEngine.build(E.activeAnswers(answers),NavigatorRouteEngine.evaluate(E.activeAnswers(answers))).primary"))
    check("comparison guide hidden",not page.locator("#guideOffer").is_visible())
    visible(page,"#serviceRecommendations")
    shot(page,"comparison-result")
    clean(page)
    start(page)
    study={"primaryGoal":"workStudy","goalDetail":"study","horizon":"citizenship","citizenships":"Nigeria","location":"abroad","russiaHistory":"no","currentCountry":"Nigeria","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"yes","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
    walk(page,study)
    check("study result", ("образовательн" if args.lang=="ru" else "education") in page.locator("#roadmap").inner_text().lower())
    shot(page,"study-result")
    # Existing RVP under Decree 702, then edit its basis and ensure dependent answers disappear.
    clean(page)
    start(page)
    repeat={"primaryGoal":"settle","citizenships":"France","location":"ru","riskScreen":"no_known","currentStatus":"rvp","statusDates":"2027-10-15","rvpBasis":"702","rvpPreference":"repeat","repeatFilingDate":"2027-05-15","goalDetail":"rvp","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
    seq=walk(page,repeat)
    check("existing RVP questions",all(x in seq for x in ["statusDates","rvpBasis","rvpPreference","repeatFilingDate"]))
    check("repeat RVP primary",page.evaluate("NavigatorRoadmapEngine.build(E.activeAnswers(answers),NavigatorRouteEngine.evaluate(E.activeAnswers(answers))).primary.id === 'existing_702_repeat'"))
    check("repeat RVP localized",("Повторное получение РВП по Указу № 702" if args.lang=="ru" else "Repeat RVP under Decree 702") in page.locator("#roadmap").inner_text())
    check("RVP expiry shown","2027-10-15" in page.locator("#profileFacts").inner_text())
    reflow(page,"repeat RVP result")
    shot(page,"repeat-702-result")
    if not page.locator("#summary").is_visible():
        page.locator("#summary").locator("..").locator("summary").click()
    edit_index=page.evaluate("E.steps(answers).findIndex(q=>q.id==='rvpBasis')")
    page.locator("#summary li").nth(edit_index).locator("button").click()
    check("edit RVP basis",current(page)["id"]=="rvpBasis")
    respond(page,current(page),"other")
    walk(page,{**repeat,"rvpBasis":"other"})
    check("removed dependent RVP answers",page.evaluate("!Object.hasOwn(answers,'rvpPreference') && !Object.hasOwn(answers,'repeatFilingDate')"))
    check("no repeat RVP for another basis",page.evaluate("(()=>{const a=E.activeAnswers(answers),m=NavigatorRoadmapEngine.build(a,NavigatorRouteEngine.evaluate(a));return ![m.primary,...m.alternatives].filter(Boolean).some(p=>p.id==='existing_702_repeat')})()"))
    clean(page)
    start(page)
    walk(page,study)
    check("no external requests before navigation",not external)
    check("no failed resource requests",not failed)
    check("no JS errors",not errors)
    check("no browser storage written",page.evaluate("localStorage.length===0 && sessionStorage.length===0"))
    check("no cookies written",context.cookies()==[])
    check("no IndexedDB databases or Cache Storage entries",page.evaluate("""async()=> (!indexedDB.databases || (await indexedDB.databases()).length===0) && (!window.caches || (await caches.keys()).length===0)"""))
    check("no service worker registered",page.evaluate("async()=>!navigator.serviceWorker || (await navigator.serviceWorker.getRegistrations()).length===0"))
    check("only expected static GET requests",all(method=="GET" and body is None and (urlparse(u).path.startswith("/navigator-lab/") or urlparse(u).path.startswith("/v3/assets/")) and urlparse(u).query in ("","lang=ru") for u,method,body in requests))
    # Inspect rendered link values, without visiting external destinations or sending data.
    links=page.locator("#result a").evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))")
    check("no assessment in link query",all(("?" not in x and "#" not in x) or x=="guide/preview.html?lang=ru" for x in links if x))
    if args.lang=="ru":
        check("Russian result heading","миграционная стратегия" in page.locator("#resultHeading").inner_text().lower())
        check("Russian related service links",all("/ru/" in x for x in links if x and x.startswith("../v3/")))
        check("no unlocalized roadmap or service prose",page.locator("#roadmap [lang=en], #nextActions [lang=en], #serviceRecommendations [lang=en]").count()==0)
        check("Russian privacy link",page.locator("a[href='privacy/notice-ru.html']").count()==1)
    clean(page)
    start(page)
    respond(page,current(page),"temporary")
    marker="QA-SYNTHETIC-MARKER"
    respond(page,current(page),"France, "+marker)
    walk(page,visitor)
    check("synthetic marker appears locally",marker in page.locator("#profileFacts").inner_text())
    check("marker not in links",page.evaluate("(m)=>Array.from(document.querySelectorAll('a[href]')).every(a=>!a.href.includes(m))",marker))
    check("marker not in network",all(marker not in u and marker not in (body or "") for u,method,body in requests))
    clean(page)
    check("marker removed from DOM",marker not in page.locator("body").inner_text() and marker not in page.content())
    page.goto(origin+"/navigator-lab/guide/preview.html"+("?lang=ru" if args.lang=="ru" else ""),wait_until="networkidle")
    expect(page.locator("#print")).to_be_enabled()
    check("guide sample marked", ("НЕ ДЛЯ ПРОДАЖИ" if args.lang=="ru" else "NOT FOR SALE") in page.locator("#document").inner_text())
    check("guide language",page.locator("html").get_attribute("lang")==args.lang)
    if args.lang=="ru":
        check("Russian guide sections", "Пошаговый план" in page.locator("#document").inner_text() and "требуется проверка" in page.locator("#document").inner_text())
        check("Russian guide back link",page.locator("a[href='../index.html?lang=ru']").count()==1)
    check("one certificate advice block",page.locator("#document .document-advice").count()==1)
    check("future certificate law qualified",("1 февраля 2027" if args.lang=="ru" else "1 February 2027") in page.locator(".document-advice").inner_text())
    page.locator("#scenario").select_option("kz")
    check("Kazakhstan treaty advice",("Апостиль и консульская легализация по общему правилу не требуются" if args.lang=="ru" else "No apostille or consular legalization normally needed") in page.locator(".document-advice").inner_text())
    reflow(page,"Kazakhstan certificate advice")
    page.locator("#scenario").select_option("study")
    check("Nigeria consular advice",("По общему правилу требуется консульская легализация" if args.lang=="ru" else "Normally arrange consular legalization") in page.locator(".document-advice").inner_text())
    page.locator("#scenario").select_option("fr")
    check("unverified country fallback",("Уточните, требуется ли апостиль" if args.lang=="ru" else "Check whether an apostille") in page.locator(".document-advice").inner_text())
    reflow(page,"guide")
    shot(page,"guide")
    if args.browser=="chromium":
        page.pdf(path=str(args.out/"synthetic-guide.pdf"),format="A4",prefer_css_page_size=True)
        check("PDF generated", (args.out/"synthetic-guide.pdf").read_bytes().startswith(b"%PDF-"))
    page.locator("#scenario").select_option("urgent")
    expect(page.locator("#print")).to_be_disabled()
    check("urgent sample blocked",("проверк" if args.lang=="ru" else "review") in page.locator("#document").inner_text().lower())
    check("guide no JS errors",not errors)
    check("guide no unexpected network",not external and not failed)
    check("guide only static GET requests",all(method=="GET" and body is None and (urlparse(u).path.startswith("/navigator-lab/") or urlparse(u).path.startswith("/v3/assets/")) and urlparse(u).query in ("","lang=ru") for u,method,body in requests))
    context.close()

try:
    with sync_playwright() as pw:
        browser=getattr(pw,args.browser).launch()
        main(browser)
        browser.close()
except Exception as exc:
    report["errors"].append(str(exc))
    raise
finally:
    (args.out/"report.json").write_text(json.dumps(report,indent=2),encoding="utf-8")
    print(json.dumps(report,ensure_ascii=False))
