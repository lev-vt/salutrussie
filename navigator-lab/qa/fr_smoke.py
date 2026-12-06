from playwright.sync_api import sync_playwright, expect
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={"width":390,"height":844})
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto("http://127.0.0.1:8765/navigator-lab/index.html?lang=fr")
    expect(page.locator("html")).to_have_attribute("lang","fr")
    expect(page.locator("#launchHeading")).to_have_text("Trouvez votre voie vers la Russie")
    page.locator("#start").click()
    expect(page.locator("#question")).to_have_text("Quel est votre objectif principal ?")
    expect(page.locator("#options")).to_contain_text("S’installer durablement")
    page.locator('#options input[value="settle"]').check()
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("Quelles nationalités possédez-vous ?")
    page.locator("#options .field").fill("France")
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("Où vous trouvez-vous actuellement ?")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    for _ in range(90):
        if page.locator("#result").is_visible():
            break
        q=page.evaluate("(()=>{const q=E.steps(answers)[cursor];return {id:q.id,type:q.type,options:q.options.map(o=>o.id)}})()")
        preset={"location":"abroad","russiaHistory":"no","goalDetail":"settle","horizon":"multi","currentCountry":"France","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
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
    expect(page.locator("#resultHeading")).to_have_text("Votre stratégie d’immigration personnalisée")
    expect(page.locator("#roadmap")).to_contain_text("Séjour de plusieurs années au titre du décret n° 702")
    expect(page.locator("#roadmap")).to_contain_text("Vérifier la possibilité d’une nouvelle demande de RVP")
    expect(page.locator("#serviceRecommendations")).to_contain_text("Accompagnement juridique — décret n° 702")
    links=page.locator("#result a").evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))")
    assert all("/fr/" in x for x in links if x and x.startswith("../v3/"))
    assert not errors,errors
    browser.close()
