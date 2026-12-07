from playwright.sync_api import sync_playwright, expect
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={"width":390,"height":844})
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto("http://127.0.0.1:8765/navigator-lab/index.html?lang=zh")
    expect(page.locator("html")).to_have_attribute("lang","zh-Hans")
    expect(page.locator("#launchHeading")).to_have_text("寻找适合您的俄罗斯移民路径")
    expect(page.locator("#localeNotice")).to_contain_text("简体中文部分预览")
    expect(page.locator('.lab-languages a[lang="zh"]')).to_have_attribute("aria-current","page")
    expect(page.locator("a[href='privacy/notice.html']")).to_contain_text("英文")
    page.locator("#start").click()
    expect(page.locator("#question")).to_have_text("您的主要目标是什么？")
    expect(page.locator("#options")).to_contain_text("长期迁居俄罗斯或与家人团聚")
    page.locator('#options input[value="settle"]').check()
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("您拥有哪些国籍？")
    page.locator("#options .field").fill("中国")
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("您目前在哪里？")
    assert page.evaluate("NavigatorRouteEngine.countryScreen('中国').codes.includes('CN')")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert page.evaluate("NavigatorMaterialsEngine.forRoute('rvp.decree702','zh').items.every(x=>x.href.includes('/en/'))")
    # A Chinese-language user with French citizenship exercises Decree 702;
    # China itself is not assumed to be on the shared-values list.
    page.locator("#back").click()
    page.locator("#options .field").fill("法国")
    page.locator("#next").click()
    for _ in range(90):
        if page.locator("#result").is_visible():
            break
        q=page.evaluate("(()=>{const q=E.steps(answers)[cursor];return {id:q.id,type:q.type,options:q.options.map(o=>o.id)}})()")
        preset={"location":"abroad","russiaHistory":"no","goalDetail":"settle","horizon":"multi","currentCountry":"法国","permanentResidence":"none","ageBand":"18_64","familyConnections":["none"],"russianRoots":["none"],"educationFacts":["none"],"studyInterest":"no","workFacts":["none"],"investmentFacts":["none"],"specialStatus":["none"],"achievements":"no","filingDate":"unknown"}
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
    expect(page.locator("#resultHeading")).to_have_text("您的个性化移民行动计划")
    expect(page.locator("#roadmap")).to_contain_text("依据第702号总统令实现多年停留")
    expect(page.locator("#roadmap")).to_contain_text("核查再次申请RVP的可能性")
    expect(page.locator("#serviceRecommendations")).to_contain_text("第702号总统令法律协助")
    expect(page.locator("#serviceRecommendations")).to_contain_text("英文页面")
    links=page.locator("#result a").evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))")
    assert all("/en/" in x for x in links if x and x.startswith("../v3/"))
    assert "guide/preview.html" in links
    assert not errors,errors
    browser.close()
