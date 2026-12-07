"""Chinese release interaction checks on an offline non-indexable build."""
import argparse
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import sync_playwright, expect


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True, type=Path)
    parser.add_argument("--browser", choices=["chromium", "webkit", "firefox"], required=True)
    parser.add_argument("--report", required=True, type=Path)
    args = parser.parse_args()
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(
        QuietHandler, directory=str(args.root.resolve())))
    origin = f"http://127.0.0.1:{server.server_port}/"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    passed, errors = [], []
    try:
        with sync_playwright() as pw:
            browser = getattr(pw, args.browser).launch()

            def context(locale="zh-CN", width=1440, height=900, js=True):
                ctx = browser.new_context(locale=locale, viewport={"width": width, "height": height},
                                          java_script_enabled=js, reduced_motion="reduce")
                ctx.route("**/*", lambda route: route.continue_()
                          if route.request.url.startswith(origin) else route.abort())
                return ctx

            def check(name, fn):
                try:
                    fn()
                    passed.append(name)
                except Exception as exc:
                    errors.append({"group": name, "error": str(exc)})

            def locale_redirects():
                for locale, lang in [("zh-CN","zh"),("zh-TW","zh"),("zh-HK","zh"),
                                     ("zh-SG","zh"),("en-US","en"),("ru-RU","ru"),
                                     ("fr-FR","fr"),("de-DE","de"),("es-ES","es"),
                                     ("ja-JP","en")]:
                    with context(locale) as ctx:
                        page = ctx.new_page()
                        page.goto(origin+"?test=1#test", wait_until="load")
                        page.wait_for_url(origin+lang+"/?test=1#test")
                        expect(page.locator("html")).to_have_attribute("lang", "zh-Hans" if lang=="zh" else lang)

            def explicit_preference():
                with context("zh-CN") as ctx:
                    page = ctx.new_page()
                    page.goto(origin+"zh/migration/rvp/")
                    for key, tag in [("ru","ru"),("fr","fr"),("de","de"),("es","es"),
                                     ("en","en"),("zh","zh-Hans")]:
                        page.locator(f'.lang-switch a[hreflang="{tag}"]').click()
                        page.wait_for_url(origin+key+"/migration/rvp/")
                        assert page.evaluate("localStorage.getItem('salutrussie.language')")==key
                    page.goto(origin+"en/migration/rvp/")
                    assert page.url==origin+"en/migration/rvp/"
                    assert page.evaluate("localStorage.getItem('salutrussie.language')")=="zh"
                    page.goto(origin)
                    page.wait_for_url(origin+"zh/")
                    page.locator('.lang-switch a[hreflang="en"]').click()
                    page.wait_for_url(origin+"en/")
                    page.goto(origin)
                    page.wait_for_url(origin+"en/")

            def static_switch():
                with context(js=False) as ctx:
                    page = ctx.new_page()
                    page.goto(origin)
                    expect(page.locator("a[hreflang]")).to_have_count(6)
                    page.locator('a[hreflang="zh-Hans"]').click()
                    page.wait_for_url(origin+"zh/")
                    page.goto(origin+"zh/migration/rvp/")
                    expect(page.locator(".lang-switch a[hreflang]")).to_have_count(6)
                    page.locator('.lang-switch a[hreflang="fr"]').click()
                    page.wait_for_url(origin+"fr/migration/rvp/")

            def contacts():
                with context() as ctx:
                    page = ctx.new_page()
                    page.goto(origin+"zh/")
                    opener = page.locator("main [data-sr-direct-contact]").first
                    opener.click()
                    dialog = page.locator("dialog.sr-direct-contact")
                    expect(dialog.locator("h2")).to_have_text("您希望如何联系我们？")
                    assert dialog.locator(".sr-direct-contact-option").evaluate_all(
                        "(xs)=>xs.map(x=>x.getAttribute('href'))")==[
                        "https://wa.me/79685341915","https://t.me/RussiaLawLev",
                        "mailto:salutrussie@salutrussie.ru"]
                    dialog.locator(".sr-direct-contact-close").click()
                    expect(dialog).not_to_be_visible()
                    expect(opener).to_be_focused()
                    opener.click()
                    page.keyboard.press("Escape")
                    expect(dialog).not_to_be_visible()
                    page.goto(origin+"zh/consultations/")
                    details = page.locator("main details.sr-contact-details")
                    expect(details).to_have_count(6)
                    messages, subjects = set(), set()
                    for i in range(6):
                        item = details.nth(i)
                        if item.get_attribute("open") is None:
                            item.locator("summary").click()
                        links = item.locator('a[data-analytics-event="consultation_outbound"]')
                        expect(links).to_have_count(3)
                        wa,tg,mail = map(urlsplit, links.evaluate_all("(xs)=>xs.map(x=>x.getAttribute('href'))"))
                        assert (wa.scheme,wa.netloc,wa.path)==("https","wa.me","/79685341915")
                        assert (tg.scheme,tg.netloc,tg.path)==("https","t.me","/RussiaLawLev")
                        assert (mail.scheme,mail.path)==("mailto","salutrussie@salutrussie.ru")
                        msg = parse_qs(wa.query)["text"][0]
                        subject = parse_qs(mail.query)["subject"][0]
                        assert msg.startswith("您好！") and "希望咨询" in msg
                        assert parse_qs(tg.query)["text"][0]==parse_qs(mail.query)["body"][0]==msg
                        assert subject.startswith("SalutRussie 网站咨询")
                        messages.add(msg)
                        subjects.add(subject)
                    assert len(messages)==len(subjects)==6
                    page.goto(origin+"zh/contacts/")
                    assert page.locator("main a.sr-contacts-card").evaluate_all(
                        "(xs)=>xs.map(x=>x.getAttribute('href'))")==[
                        "https://wa.me/79685341915","https://t.me/RussiaLawLev",
                        "mailto:salutrussie@salutrussie.ru"]

            def search_and_filters():
                with context() as ctx:
                    page = ctx.new_page()
                    page.goto(origin+"zh/knowledge/")
                    search = page.locator("#sr-search")
                    visible = page.locator(".sr-result:not(.sr-hidden)")
                    expect(visible).to_have_count(12)
                    for query,slug in [("702","rvp-shared-values-702"),("红色文凭","vnzh-red-diploma"),
                                       ("年度申报","vnzh-annual-notification-2027"),("房东拒绝登记","registration-foreigner-landlord"),
                                       ("AUSN","ip-tax-regime-ausn-usn"),("3-NDFL","foreign-income-accounts-russia")]:
                        search.fill(query)
                        expect(page.locator(f'.sr-result:not(.sr-hidden)[href$="/{slug}/"]')).to_have_count(1)
                    search.fill("zzzxq-no-result-987654")
                    expect(visible).to_have_count(0)
                    expect(page.locator("#sr-empty")).to_be_visible()
                    expect(page.locator("#sr-count")).to_have_text("共 0 项资料")
                    search.fill("")
                    for topic,count in [("migration",7),("real-estate",1),("business",4),("investments",0),("all",12)]:
                        page.locator(f'[data-topic-filter="{topic}"]').click()
                        expect(visible).to_have_count(count)
                    for fmt,count in [("guide",2),("article",10),("all",12)]:
                        page.locator(f'[data-format-filter="{fmt}"]').click()
                        expect(visible).to_have_count(count)
                    page.locator('[data-topic-filter="migration"]').click()
                    page.locator('[data-format-filter="guide"]').click()
                    expect(visible).to_have_count(1)

            def mobile():
                with context(width=390,height=844) as ctx:
                    page = ctx.new_page()
                    page.goto(origin+"zh/")
                    burger = page.locator("#burger")
                    expect(burger).to_be_visible()
                    burger.click()
                    expect(burger).to_have_attribute("aria-expanded","true")
                    expect(page.locator("#navLinks")).to_contain_text("第702号总统令")
                    page.keyboard.press("Escape")
                    expect(burger).to_have_attribute("aria-expanded","false")
                    page.goto(origin+"zh/knowledge/articles/vnzh-red-diploma/")
                    expect(page.locator(".sr-ui-side summary")).to_have_text("目录")
                    assert page.locator(".sr-ui-author a").evaluate("(a)=>a.href")==origin+"zh/about/"

            def decree_emphasis():
                for lang in ("ru","en","fr","de","es","zh"):
                    with context() as ctx:
                        page = ctx.new_page()
                        for width in (1440,390,320):
                            page.set_viewport_size({"width":width,"height":900})
                            page.goto(origin+lang+"/")
                            nav = page.locator("#navLinks")
                            item = nav.locator(f'a[href$="/{lang}/migration/decree-702/"]')
                            expect(item).to_have_count(1)
                            expect(nav.locator(".sr-nav-decree")).to_have_count(0 if lang=="zh" else 1)
                            expect(page.locator(".sr-mobile-quick .sr-quick-decree")).to_have_count(0 if lang=="zh" else 1)
                            assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2")
                            if width<1280:
                                expect(page.locator(".sr-quick-consult")).to_be_visible()
                                if lang=="zh":
                                    expect(page.locator(".sr-mobile-quick > a")).to_have_count(1)
                                page.locator("#burger").click()
                                expect(item).to_be_visible()
                                first = nav.locator(":scope > li:visible").first
                                if lang!="zh":
                                    expect(first).to_have_class("sr-nav-decree")
                                else:
                                    assert "sr-nav-decree" not in (first.get_attribute("class") or "")
                            item.click()
                            page.wait_for_url(origin+lang+"/migration/decree-702/")
                            expect(page.locator(f'#navLinks a[href$="/{lang}/migration/decree-702/"]')).to_have_attribute("aria-current","page")

            for name,fn in [("10 locale redirects including 4 Chinese locales",locale_redirects),
                            ("Six language choices, preference and direct URL",explicit_preference),
                            ("No-JavaScript language navigation",static_switch),
                            ("Contact dialog and 18 consultation links",contacts),
                            ("Chinese search and combined filters",search_and_filters),
                            ("Mobile menu and article navigation",mobile),
                            ("Decree 702 neutral Chinese navigation and unchanged five languages",decree_emphasis)]:
                check(name,fn)
            browser.close()
    except Exception as exc:
        errors.append({"group":"runner","error":str(exc)})
    finally:
        server.shutdown()
        server.server_close()
        report={"browser":args.browser,"passed":passed,"expected":7,"errors":errors,
                "scope":"Offline non-indexable release; no external messages sent"}
        args.report.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(json.dumps(report,ensure_ascii=False,indent=2))
    raise SystemExit(bool(errors) or len(passed)!=7)


if __name__=="__main__":
    main()
