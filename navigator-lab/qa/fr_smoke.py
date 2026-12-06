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
    assert not errors,errors
    browser.close()
