from playwright.sync_api import sync_playwright, expect
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={"width":390,"height":844})
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto("http://127.0.0.1:8765/navigator-lab/index.html?lang=es")
    expect(page.locator("html")).to_have_attribute("lang","es")
    expect(page.locator("#launchHeading")).to_have_text("Encuentre su camino hacia Rusia")
    expect(page.locator("#localeNotice")).to_contain_text("Prototipo parcial")
    expect(page.locator('.lab-languages a[lang="es"]')).to_have_attribute("aria-current","page")
    expect(page.locator("a[href='privacy/notice.html']")).to_contain_text("en inglés")
    page.locator("#start").click()
    expect(page.locator("#question")).to_have_text("¿Cuál es su objetivo principal?")
    expect(page.locator("#options")).to_contain_text("Trasladarme a Rusia a largo plazo")
    page.locator('#options input[value="settle"]').check()
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("¿Qué nacionalidades tiene?")
    page.locator("#options .field").fill("España")
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("¿Dónde se encuentra actualmente?")
    assert page.evaluate("NavigatorRouteEngine.countryScreen('España').codes.includes('ES')")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert page.evaluate("NavigatorMaterialsEngine.forRoute('rvp.decree702','es').items.every(x=>x.href.includes('/es/'))")
    for _ in range(90):
        if page.locator("#result").is_visible():
            break
        q=page.evaluate("(()=>{const q=E.steps(answers)[cursor];return {id:q.id,type:q.type,options:q.options.map(o=>o.id)}})()")
        preset={"location":"abroad","russiaHistory":"no","goalDetail":"settle","horizon":"multi","currentCountry":"España","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
        v=preset.get(q["id"])
        if v is None:
            v="none" if "none" in q["options"] else "unknown" if "unknown" in q["options"] else q["options"][0] if q["options"] else "unknown"
        if q["type"] in ("multi","single") or v in ("unknown","prefer_not","none"):
            for value in (v if isinstance(v,list) else [v]):
                page.locator('#options input[value="'+value+'"]').check()
        else:
            page.locator("#options .field").fill(v)
        page.locator("#next").click()
        expect(page.locator("#error")).to_be_hidden()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    expect(page.locator("#resultHeading")).to_have_text("Su hoja de ruta migratoria personal")
    expect(page.locator("#roadmap")).to_contain_text("Estancia de varios años mediante el Decreto n.º 702")
    expect(page.locator("#roadmap")).to_contain_text("Compruebe la posibilidad de una nueva solicitud de RVP")
    expect(page.locator("#serviceRecommendations")).to_contain_text("Asistencia jurídica sobre el Decreto n.º 702")
    links=page.locator("#result a").evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))")
    assert all("/es/" in x for x in links if x and x.startswith("../v3/"))
    assert "guide/preview.html" in links
    assert not errors,errors
    browser.close()
