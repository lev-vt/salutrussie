"""Chinese typography/layout review on a locally served non-indexable build."""
import argparse
import functools
import json
import re
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


SAMPLES = {
    "zh/", "zh/migration/decree-702/", "zh/migration/vnzh/",
    "zh/business/company-registration/", "zh/for-business/",
    "zh/consultations/", "zh/knowledge/",
    "zh/knowledge/articles/vnzh-annual-notification-2027/",
    "zh/knowledge/articles/ip-tax-regime-ausn-usn/", "zh/privacy/",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--width", required=True, type=int)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(Path("v3-release/v3-seo-manifest.json").read_text(encoding="utf-8"))
    routes = sorted(r for r in manifest["routes"] if r.startswith("zh/"))
    assert len(routes) == 54 and SAMPLES <= set(routes)
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(
        QuietHandler, directory=str(args.root.resolve())))
    origin = f"http://127.0.0.1:{server.server_port}/"
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors, results, captures = [], [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch()
            ctx = browser.new_context(locale="zh-CN", viewport={"width":args.width,"height":844 if args.width<600 else 900},
                                      device_scale_factor=1, reduced_motion="reduce")
            ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            page = ctx.new_page()
            cdp = ctx.new_cdp_session(page)
            cdp.send("DOM.enable")
            cdp.send("CSS.enable")
            for route in routes:
                try:
                    response = page.goto(origin+route, wait_until="load")
                    assert response and response.status==200 and page.url==origin+route
                    page.evaluate("document.fonts.ready")
                    info = page.evaluate("""() => {
                        const root=document.documentElement;
                        const heading=document.querySelector('main h1') || document.querySelector('h1');
                        const hr=heading.getBoundingClientRect();
                        const hs=getComputedStyle(heading);
                        const tables=[...document.querySelectorAll('main table')].map(t=>{
                            const r=t.getBoundingClientRect();
                            let a=t.parentElement, scroller=null;
                            while(a && a!==document.body) {
                                if (['auto','scroll'].includes(getComputedStyle(a).overflowX)) {scroller=a;break;}
                                a=a.parentElement;
                            }
                            const sr=scroller?.getBoundingClientRect();
                            return {width:Math.round(r.width), right:Math.round(r.right), left:Math.round(r.left),
                              scrollable:!!scroller, containerWidth:scroller?.clientWidth||0,
                              scrollWidth:scroller?.scrollWidth||0, containerLeft:sr?Math.round(sr.left):null,
                              containerRight:sr?Math.round(sr.right):null, rows:t.rows.length};
                        });
                        return {lang:root.lang, width:root.clientWidth, scroll:root.scrollWidth,
                          heading:heading.innerText, headingLeft:Math.round(hr.left), headingRight:Math.round(hr.right),
                          headingFont:hs.fontFamily, headingSize:hs.fontSize, lineBreak:hs.lineBreak,
                          bodyFont:getComputedStyle(document.body).fontFamily,tables};
                    }""")
                    assert info["lang"]=="zh-Hans"
                    assert info["scroll"]<=info["width"]+2, "Page-level overflow"
                    assert info["headingLeft"]>=-2 and info["headingRight"]<=info["width"]+2, "Heading overflow"
                    assert re.search(r"[\u3400-\u9fff]",info["heading"]), "No Chinese heading"
                    doc=cdp.send("DOM.getDocument")["root"]["nodeId"]
                    node=cdp.send("DOM.querySelector",{"nodeId":doc,"selector":"main h1"})["nodeId"]
                    if not node:
                        node=cdp.send("DOM.querySelector",{"nodeId":doc,"selector":"h1"})["nodeId"]
                    fonts=cdp.send("CSS.getPlatformFontsForNode",{"nodeId":node})["fonts"]
                    info["actualHeadingFonts"]=fonts
                    # Linux Chromium may select WenQuanYi even when Noto is installed.
                    # Identify actual Chinese-capable fonts, not a substring of their names.
                    chinese_fonts = [f for f in fonts if any(
                        family in f["familyName"].casefold()
                        for family in ("noto sans cjk", "noto serif cjk", "wenquanyi", "source han",
                                       "pingfang", "microsoft yahei", "simhei", "simsun"))]
                    info["chineseHeadingFonts"] = chinese_fonts
                    han_count = len(re.findall(r"[\u3400-\u9fff]", info["heading"]))
                    assert sum(f["glyphCount"] for f in chinese_fonts) >= han_count, (
                        "Insufficient Chinese heading glyph evidence", han_count, fonts)
                    for table in info["tables"]:
                        assert table["rows"]>0
                        if table["right"]>info["width"]+2 or table["left"]<-2:
                            assert table["scrollable"], ("Uncontained wide table",table)
                            assert table["containerLeft"]>=-2 and table["containerRight"]<=info["width"]+2, ("Table wrapper overflow",table)
                    results.append({"route":route,**info})
                    if route in SAMPLES:
                        name=route.strip("/").replace("/","-")
                        page.screenshot(path=str(args.output/(name+".png")),animations="disabled",full_page=False)
                        captures.append(name+".png")
                        if info["tables"]:
                            table=page.locator("main table").first
                            wrapper=table.locator("..")
                            wrapper.screenshot(path=str(args.output/(name+"-table.png")),animations="disabled")
                            captures.append(name+"-table.png")
                except Exception as exc:
                    errors.append({"route":route,"error":str(exc)})
            browser.close()
    except Exception as exc:
        errors.append({"route":"runner","error":str(exc)})
    finally:
        server.shutdown()
        server.server_close()
        report={"width":args.width,"expected":54,"checked":len(results),
                "tables":sum(len(r["tables"]) for r in results),"screenshots":captures,
                "errors":errors,"pages":results,
                "scope":"Chromium/Linux with Chinese fallback fonts installed; automated geometry and actual heading-font evidence. Screenshots require separate visual review."}
        (args.output/"report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        print(json.dumps({k:v for k,v in report.items() if k!="pages"},ensure_ascii=False,indent=2))
    raise SystemExit(bool(errors) or len(results)!=54)


if __name__=="__main__":
    main()
