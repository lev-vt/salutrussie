"""Focused shared-JavaScript smoke test on draft source pages, without publishing."""
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

def main():
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT / "v3")))
    origin = f"http://127.0.0.1:{server.server_port}/"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors = []
    checked = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(viewport={"width": 1440, "height": 1000}, locale="zh-CN", reduced_motion="reduce")
            ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            page = ctx.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            def visit(route):
                response = page.goto(origin+route, wait_until="load")
                assert response and response.status == 200 and page.url == origin+route, route
            def local_links(selector, lang):
                links = page.locator(selector).evaluate_all("(xs) => xs.map(x => x.href)")
                assert links, selector
                for link in links:
                    assert link.startswith(origin+lang+"/"), (selector, link, lang)
            visit("zh/")
            expect(page.locator("html")).to_have_attribute("lang", "zh-Hans")
            expect(page.locator("#navLinks")).to_contain_text("移居俄罗斯")
            expect(page.locator("#navLinks")).to_contain_text("第702号总统令")
            expect(page.locator("#burger")).to_have_attribute("aria-label", "菜单")
            local_links("#navLinks a[href], .sr-mobile-quick a[href]", "zh")
            local_links(".sr-footer a[href]", "zh")
            expect(page.locator(".lang-switch")).to_have_attribute("aria-label", "语言")
            expect(page.locator(".lang-switch a[hreflang]")).to_have_count(6)
            expect(page.locator(".sr-ui-benefits")).to_contain_text("自2005年起从事法律实务")
            checked.append("Chinese homepage, shared navigation and footer")
            opener = page.locator("main [data-sr-direct-contact]").first
            expect(opener).to_be_visible()
            expect(opener).to_have_attribute("href", origin+"zh/contacts/")
            opener.click()
            dialog = page.locator("dialog.sr-direct-contact")
            expect(dialog).to_be_visible()
            expect(dialog.locator("h2")).to_have_text("您希望如何联系我们？")
            expect(dialog.locator(".sr-direct-contact-option")).to_have_count(3)
            expect(dialog.locator(".sr-direct-contact-option").last).to_contain_text("电子邮件")
            assert dialog.locator(".sr-direct-contact-option").evaluate_all("(xs) => xs.map(x => x.getAttribute('href'))") == [
                "https://wa.me/79685341915", "https://t.me/RussiaLawLev", "mailto:salutrussie@salutrussie.ru"]
            dialog.locator(".sr-direct-contact-close").click()
            expect(dialog).not_to_be_visible()
            expect(opener).to_be_focused()
            checked.append("Chinese contact dialog, destinations and focus")
            for route, label in [
                ("migration", "选择居住依据"), ("for-business", "国际招聘"),
                ("real-estate", "房地产核查"), ("business", "选择经营结构"),
                ("investments", "项目核查"), ("legal", "情况分析"), ("relocation", "搬迁计划")]:
                visit("zh/"+route+"/")
                expect(page.locator(".sr-ui-benefits")).to_contain_text(label)
                expect(page.locator(".sr-ui-benefits")).to_have_attribute("aria-label", "我们的服务方式")
                local_links("#navLinks a[href]", "zh")
            checked.append("All seven localized service benefit groups")
            visit("zh/knowledge/")
            visible = page.locator(".sr-result:not(.sr-hidden)")
            search = page.locator("#sr-search")
            expect(visible).to_have_count(12)
            expect(page.locator("#sr-count")).to_have_text("共 12 项资料")
            for query, slug in [("702", "rvp-shared-values-702"), ("红色文凭", "vnzh-red-diploma"), ("年度申报", "vnzh-annual-notification-2027"), ("房东拒绝登记", "registration-foreigner-landlord"), ("AUSN", "ip-tax-regime-ausn-usn"), ("3-NDFL", "foreign-income-accounts-russia")]:
                search.fill(query)
                expect(visible.filter(has=page.locator("h3"))).not_to_have_count(0)
                expect(page.locator(f'.sr-result:not(.sr-hidden)[href$="/{slug}/"]')).to_have_count(1)
            search.fill("zzzxq-no-result-987654")
            expect(visible).to_have_count(0)
            expect(page.locator("#sr-count")).to_have_text("共 0 项资料")
            expect(page.locator("#sr-empty")).to_be_visible()
            search.fill("")
            for topic, count in [("migration",7),("real-estate",1),("business",4),("investments",0),("all",12)]:
                page.locator(f'[data-topic-filter="{topic}"]').click()
                expect(visible).to_have_count(count)
                expect(page.locator("#sr-count")).to_have_text(f"共 {count} 项资料")
            for fmt,count in [("guide",2),("article",10),("all",12)]:
                page.locator(f'[data-format-filter="{fmt}"]').click()
                expect(visible).to_have_count(count)
            checked.append("Chinese search, result counts, empty state and filters")
            visit("zh/knowledge/articles/vnzh-red-diploma/")
            expect(page.locator(".sr-ui-side summary")).to_have_text("目录")
            expect(page.locator(".sr-ui-author")).to_contain_text("SalutRussie 编辑部")
            assert page.locator(".sr-ui-author a").evaluate("(a) => a.href") == origin+"zh/about/"
            checked.append("Chinese article contents and author")
            visit("zh/migration/rvp/")
            expect(page.locator('#navLinks a[href$="/zh/migration/"]')).to_have_class("active")
            page.locator('.lang-switch a[hreflang="zh-Hans"]').click()
            page.wait_for_url(origin+"zh/migration/rvp/")
            assert page.evaluate("localStorage.getItem('salutrussie.language')") == "zh"
            page.locator('.lang-switch a[hreflang="en"]').click()
            page.wait_for_url(origin+"en/migration/rvp/")
            assert page.evaluate("localStorage.getItem('salutrussie.language')") == "en"
            visit("zh/migration/rvp/")
            assert page.evaluate("localStorage.getItem('salutrussie.language')") == "en"
            checked.append("Explicit language choice and unchanged direct URLs")
            for lang in ("ru", "en", "fr", "de", "es"):
                visit(lang+"/migration/")
                local_links("#navLinks a[href], .sr-mobile-quick a[href]", lang)
                local_links(".sr-footer a[href]", lang)
            checked.append("Five existing languages retain their route prefixes")
            page.set_viewport_size({"width":390,"height":844})
            visit("zh/")
            burger = page.locator("#burger")
            expect(burger).to_be_visible()
            burger.click()
            expect(burger).to_have_attribute("aria-expanded", "true")
            expect(page.locator("#navLinks")).to_contain_text("第702号总统令")
            page.keyboard.press("Escape")
            expect(burger).to_have_attribute("aria-expanded", "false")
            checked.append("Chinese mobile menu and Escape")
            browser.close()
    except Exception as exc:
        errors.append(str(exc))
    finally:
        server.shutdown()
        server.server_close()
        report={"groups":checked,"passed":len(checked),"expected":8,"errors":errors,"scope":"Source-page Chromium smoke test; not six-language release or full responsive matrix."}
        (ROOT/"zh-platform-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(json.dumps(report,ensure_ascii=False))
    raise SystemExit(bool(errors) or len(checked)!=8)
if __name__ == "__main__":
    main()
