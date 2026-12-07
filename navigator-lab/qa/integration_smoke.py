"""Verify the generated local mock, not production hosting."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from urllib.parse import urlparse
import json
import runpy
from playwright.sync_api import sync_playwright, expect
from build_integration import build, PREFIX, LABELS

def walk(page,preset):
    for _ in range(90):
        if page.locator("#result").is_visible():
            return
        q=page.evaluate("(()=>{const q=E.steps(answers)[cursor];return q?{id:q.id,type:q.type,options:q.options.map(o=>o.id)}:null})()")
        assert q is not None, "No active question or result"
        v=preset.get(q["id"])
        if v is None:
            if q["type"]=="multi":
                v=["none" if "none" in q["options"] else "unknown"]
            elif q["type"]=="single":
                v="unknown" if "unknown" in q["options"] else q["options"][0]
            else:
                v="unknown"
        if q["type"] in ("multi","single"):
            for value in (v if isinstance(v,list) else [v]):
                page.locator('#options input[value="'+value+'"]').check()
        elif v in ("unknown","prefer_not","none"):
            page.locator('#options input[value="'+v+'"]').check()
        else:
            page.locator("#options .field").fill(v)
        page.locator("#next").click()
        expect(page.locator("#error")).to_be_hidden()
    raise AssertionError("Question loop")

def check_completed(browser,origin,lang,preset,expected_anchor,urgent=False,pending=False):
    ctx=browser.new_context(viewport={"width":390,"height":844})
    requests=[]
    errors=[]
    page=ctx.new_page()
    page.on("request",lambda req: requests.append((req.url,req.method,req.post_data)))
    page.on("pageerror",lambda e: errors.append(str(e)))
    ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin+"/") else r.abort())
    response=page.goto(origin+"/navigator/index.html?lang="+lang,wait_until="networkidle")
    headers=response.headers
    assert "frame-ancestors 'none'" in headers["content-security-policy"]
    assert "connect-src 'none'" in headers["content-security-policy"]
    assert headers["referrer-policy"]=="no-referrer"
    assert headers["x-content-type-options"]=="nosniff"
    assert headers["cache-control"]=="no-store"
    assert "geolocation=()" in headers["permissions-policy"]
    expect(page.locator("#start")).to_be_enabled()
    page.locator("#start").click()
    walk(page,preset)
    expect(page.locator("#result")).to_be_visible()
    expect(page.locator("#serviceRecommendations")).to_be_visible()
    expect(page.locator("#guideOffer")).to_have_count(0)
    assert page.locator('a[href*="guide/preview"]').count()==0
    state=page.evaluate("""()=>{const a=E.activeAnswers(answers),s=NavigatorRouteEngine.evaluate(a),m=NavigatorRoadmapEngine.build(a,s),v=NavigatorResultView.build(a,s,m);return {anchor:m.primary?.anchor||null,urgent:v.urgent,pending:!!v.pendingReview,checkout:v.commercial.checkoutEnabled}}""")
    assert state=={"anchor":expected_anchor,"urgent":urgent,"pending":pending,"checkout":False},state
    assert page.locator("#result a[href^='../v3/']").count()>0
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert not errors,errors
    assert all(u.startswith(origin+"/") and method=="GET" and body is None and (urlparse(u).path.startswith("/navigator/") or urlparse(u).path.startswith("/v3/assets/")) and urlparse(u).query in ("","lang="+lang) for u,method,body in requests),requests
    assert page.evaluate("localStorage.length===0 && sessionStorage.length===0")
    assert ctx.cookies()==[]
    page.locator("#clearAssessment").click()
    expect(page.locator("#landing")).to_be_visible()
    assert page.evaluate("Object.keys(answers).length===0 && draft===null")
    assert page.locator("#profileFacts").inner_text()==""
    page.locator("#siteBack").click()
    expect(page).to_have_url(origin+"/v3/"+("en" if lang=="zh" else lang)+"/")
    ctx.close()
    print("PASS complete integrated assessment",lang,expected_anchor or ("urgent" if urgent else "pending"))

with TemporaryDirectory() as d:
    base=Path(d)
    z=build(base/"mock.zip")
    with ZipFile(z) as f:
        f.extractall(base)
    root=base/PREFIX
    manifest=json.loads((root/"manifest.json").read_text())
    handler=runpy.run_path(str(root/"start.py"))["Handler"]
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(handler,directory=str(root)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin="http://127.0.0.1:"+str(server.server_port)
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            for width in [390,1440]:
                for lang in ["ru","en","fr","de","es"]:
                    ctx=browser.new_context(viewport={"width":width,"height":844})
                    ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin+"/") else r.abort())
                    page=ctx.new_page()
                    page.goto(origin+"/v3/"+lang+"/",wait_until="domcontentloaded")
                    if width==390:
                        page.locator("#burger").click()
                    else:
                        page.locator("#service-drop").locator("..").locator("button").click()
                    link=page.locator("[data-sr-navigator]:visible")
                    expect(link).to_have_count(1)
                    expect(link).to_have_text(LABELS[lang])
                    link.click()
                    expect(page).to_have_url(origin+"/navigator/index.html?lang="+lang)
                    expect(page.locator("#start")).to_be_enabled()
                    expect(page.locator("#guideOffer")).to_have_count(0)
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
                    page.locator("#start").click()
                    expect(page.locator("#wizard")).to_be_visible()
                    ctx.close()
            page=browser.new_page()
            page.goto(origin+"/navigator/index.html?lang=zh")
            expect(page.locator("#start")).to_be_enabled()
            expect(page.locator("html")).to_have_attribute("lang","zh-Hans")
            expect(page.locator("#siteBack")).to_have_attribute("href","../v3/en/")
            expect(page.locator("#guideOffer")).to_have_count(0)
            page.close()
            check_completed(browser,origin,"ru",{"primaryGoal":"temporary","citizenships":"France","location":"abroad","russiaHistory":"no","goalDetail":"visit","horizon":"short","currentCountry":"France","permanentResidence":"none","familyConnections":["none"]},"entry.tourist")
            check_completed(browser,origin,"en",{"primaryGoal":"settle","citizenships":"France","location":"ru","riskScreen":"current","riskTypes":["removal"],"riskNotice":"yes","currentStatus":"visa","statusDates":"unknown"},None,urgent=True)
            check_completed(browser,origin,"zh",{"primaryGoal":"settle","goalDetail":"settle","citizenships":"France","location":"ru","riskScreen":"no_known","currentStatus":"visa","pendingApplication":"rvp","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"},None,pending=True)
            browser.close()
        print("PASS integration: five actual site locales × two viewports, Chinese navigator direct entry, no guide offer")
    finally:
        server.shutdown()
        server.server_close()
