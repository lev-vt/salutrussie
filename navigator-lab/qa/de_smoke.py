from playwright.sync_api import sync_playwright, expect
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={"width":390,"height":844})
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto("http://127.0.0.1:8765/navigator-lab/index.html?lang=de")
    expect(page.locator("html")).to_have_attribute("lang","de")
    expect(page.locator("#launchHeading")).to_have_text("Finden Sie Ihren Weg nach Russland")
    page.locator("#start").click()
    expect(page.locator("#question")).to_have_text("Was ist Ihr Hauptziel?")
    expect(page.locator("#options")).to_contain_text("Langfristig nach Russland ziehen")
    page.locator('#options input[value="settle"]').check()
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("Welche Staatsangehörigkeiten besitzen Sie?")
    page.locator("#options .field").fill("Deutschland")
    page.locator("#next").click()
    expect(page.locator("#question")).to_have_text("Wo befinden Sie sich derzeit?")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert not errors,errors
    browser.close()
