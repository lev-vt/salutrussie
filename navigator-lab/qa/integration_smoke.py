"""Verify the generated local mock, not production hosting."""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from urllib.parse import urlparse
import json
from playwright.sync_api import sync_playwright, expect
from build_integration import build, PREFIX, LABELS

with TemporaryDirectory() as d:
    base=Path(d)
    z=build(base/"mock.zip")
    with ZipFile(z) as f:
        f.extractall(base)
    root=base/PREFIX
    manifest=json.loads((root/"manifest.json").read_text())
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root)))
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
            browser.close()
        print("PASS integration: five actual site locales × two viewports, Chinese navigator direct entry, no guide offer")
    finally:
        server.shutdown()
        server.server_close()
