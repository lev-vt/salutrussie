#!/usr/bin/env python3
"""Independent six-locale local review; never modify either checkout or deploy."""
import hashlib
import json
import posixpath
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "navigator-lab/qa"))
import build_integration as original
from build_staging import LINK_TARGETS

SITE_COMMIT = "eae5335261df84d0643dae70fabb6423092e1496"
PREFIX = "SalutRussie-Navigator-SixLocale-0.68.1/"
REWRITE = original.REWRITE.replace("'sr-nav-decree'", "promoteDecree?'sr-nav-decree':''")
CAPTURE = " const navigatorEntry=menu.querySelector('[data-sr-navigator]');\n"
INSERT = "\n if(navigatorEntry){drop.append(navigatorEntry.cloneNode(true));grid.append(navigatorEntry.cloneNode(true));}"

def digest(data):
    return hashlib.sha256(data).hexdigest()

def revision(root):
    return subprocess.check_output(["git", "-C", str(root), "rev-parse", "HEAD"], text=True).strip()

def snapshot(root):
    result = {}
    for p in sorted((root / "v3").rglob("*")):
        if p.is_symlink():
            raise ValueError("Symlink in site snapshot: " + str(p))
        if p.is_file():
            result[p.relative_to(root).as_posix()] = p.read_bytes()
    return result

def patch_platform(text):
    if "const promoteDecree=L!=='zh';" not in text:
        raise ValueError("Chinese decree emphasis policy not found")
    patched = original.once(text, REWRITE, CAPTURE + REWRITE)
    patched = original.once(patched, original.GRID, original.GRID + INSERT)
    assert patched.replace(CAPTURE, "", 1).replace(INSERT, "", 1) == text
    return patched

def localize_catalog(data, collection, languages, files):
    text = data.decode("utf-8")
    start, end = text.index("{"), text.rindex("};") + 1
    obj = json.loads(text[start:end])
    assert "zh" not in obj[languages]
    obj[languages].append("zh")
    for item in obj[collection].values():
        path = "v3/zh/" + item["path"] + "/index.html"
        assert path in files, path
        page = files[path].decode("utf-8")
        import re
        assert re.search(r'<html\b[^>]*\blang=["\']zh(?:-Hans|-CN)?["\']', page, re.I), path
        assert item["languagePaths"]["en"] == "v3/en/" + item["path"] + "/index.html"
        assert "zh" not in item["languagePaths"]
        item["languagePaths"]["zh"] = path
    updated = text[:start] + json.dumps(obj, ensure_ascii=False, indent=2) + text[end:]
    # Verify that the only semantic changes to the catalogs are the locale and link targets.
    restored = json.loads(updated[updated.index("{"):updated.rindex("};") + 1])
    restored[languages].remove("zh")
    for item in restored[collection].values():
        del item["languagePaths"]["zh"]
    assert restored == json.loads(text[start:end])
    return updated.encode("utf-8"), len(obj[collection])

def build(site, output):
    site, output = Path(site).resolve(), Path(output).resolve()
    if revision(site) != SITE_COMMIT:
        raise ValueError("Unexpected site revision")
    if subprocess.check_output(["git","-C",str(site),"status","--porcelain","--","v3"],text=True).strip():
        raise ValueError("Site checkout has local modifications")
    if any(output.is_relative_to(r / "v3") for r in (site, ROOT)):
        raise ValueError("Never write into site source")
    if output.exists():
        raise ValueError("Use a new archive path")
    source = snapshot(site)
    if len([p for p in source if p.startswith("v3/zh/") and p.endswith("/index.html")]) != 54:
        raise ValueError("Unexpected Chinese page inventory")
    counts = dict.fromkeys(original.LABELS, 0)
    skipped = []
    files = dict(source)
    for path, data in source.items():
        parts = path.split("/")
        if len(parts) >= 3 and parts[1] in counts and path.endswith("/index.html"):
            text, changed = original.patch_site_page(path, data.decode("utf-8"), parts[1])
            if changed:
                counts[parts[1]] += 1
                files[path] = text.encode("utf-8")
                assert text.replace(original.menu_link(path, parts[1]), "", 1).encode("utf-8") == data
            else:
                skipped.append(path)
        elif path == "v3/assets/platform.js":
            files[path] = patch_platform(data.decode("utf-8")).encode("utf-8")
    assert counts["zh"] == 54, counts
    for lang in counts:
        home = "v3/" + lang + "/index.html"
        assert b'data-sr-navigator="true"' in files[home], home
    assert all(p in files for p in LINK_TARGETS)
    assert files["v3/assets/platform.css"] == source["v3/assets/platform.css"]
    # Reuse the already-tested free-only runtime transformation, not old site files.
    with TemporaryDirectory() as temp:
        prior = original.build(Path(temp) / "baseline.zip")
        with ZipFile(prior) as z:
            for name in z.namelist():
                rel = name.removeprefix(original.PREFIX)
                if rel.startswith("navigator/") or rel == "start.py":
                    files[rel] = z.read(name)
    ui = "navigator/questions/question-ui.js"
    text = files[ui].decode("utf-8")
    text = original.once(text, '返回网站（英文）', '返回网站')
    text = original.once(text, '(LANG==="zh"?"en":LANG)+"/";siteBack', 'LANG+"/";siteBack')
    text = original.once(text, "简体中文开发原型。链接指向的相关网站资料暂为英文。法律审查尚未完成。", "简体中文开发原型。法律审查尚未完成。")
    files[ui] = text.encode("utf-8")
    link_counts = {}
    for path, collection, languages, expected in (
        ("navigator/questions/material-data.js", "materials", "sourceLanguages", 26),
        ("navigator/commerce/service-data.js", "catalog", "languages", 16),
    ):
        files[path], count = localize_catalog(files[path], collection, languages, files)
        assert count == expected
        link_counts[collection] = count
    files["START-HERE-RU.md"] = (
        "# Локальная шестиязычная демонстрация\n\n"
        "Не публиковать. Вымышленные данные. Запуск: python3 start.py.\n"
        "Навигатор доступен из меню всех шести языков. Китайский возврат ведёт на китайский сайт.\n"
        "Ссылки на справочные материалы и услуги ведут на соответствующие страницы на китайском языке.\n"
        "Платный гайд, платежи, аккаунты и загрузка документов не включены.\n"
        "Остановка: Control-C. Юридическое согласование и проверка хостинга не завершены.\n"
    ).encode()
    changed = sorted(p for p in source if source[p] != files[p])
    assert len(changed) == sum(counts.values()) + 1
    assert set(changed) == {"v3/assets/platform.js"} | {
        p for p in source if p.endswith("/index.html") and b'data-sr-navigator="true"' in files[p]
    }
    assert snapshot(site) == source
    manifest = {
        "version": original.VERSION, "mode": "local_six_locale_review",
        "productionAuthorized": False, "stagingAuthorized": False, "guideIncluded": False,
        "navigatorCommit": revision(ROOT), "siteCommit": SITE_COMMIT,
        "menuCounts": counts, "skippedNoMenu": skipped,
        "changedSitePaths": changed,
        "sourceSiteUnchanged": True,
        "chineseLegalMaterialFallbackRetained": False,
        "chineseLocalizedLinks": link_counts,
        "before": {p: digest(source[p]) for p in changed},
        "hashes": {p: digest(data) for p, data in files.items()},
    }
    for p in changed:
        if p.endswith("/index.html"):
            href = original.menu_link(p, p.split("/")[1]).split('href="')[1].split('"')[0]
            assert posixpath.normpath(posixpath.join(posixpath.dirname(p), href.split("?")[0])) == "navigator/index.html"
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, "x", ZIP_DEFLATED, compresslevel=6) as z:
        for path, data in sorted(files.items()):
            z.writestr(PREFIX + path, data)
        z.writestr(PREFIX + "manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
    with ZipFile(output) as z:
        assert z.testzip() is None
        assert set(z.namelist()) == {PREFIX + p for p in files} | {PREFIX + "manifest.json"}
        for path, sha in manifest["hashes"].items():
            assert digest(z.read(PREFIX + path)) == sha
    print("PASS six-locale isolated archive", json.dumps({"menus": counts, "changed": len(changed), "skipped": skipped, "siteCommit": SITE_COMMIT}, ensure_ascii=False))
    return output

def browser_check(archive):
    from functools import partial
    from http.server import ThreadingHTTPServer
    from threading import Thread
    import runpy
    from playwright.sync_api import sync_playwright, expect
    with TemporaryDirectory() as tmp:
        with ZipFile(archive) as z:
            z.extractall(tmp)
        root = Path(tmp) / PREFIX
        handler = runpy.run_path(str(root / "start.py"))["Handler"]
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(handler, directory=str(root)))
        Thread(target=server.serve_forever, daemon=True).start()
        origin = "http://127.0.0.1:" + str(server.server_port)
        try:
            with sync_playwright() as pw:
                for engine in ("chromium", "firefox", "webkit"):
                    browser = getattr(pw, engine).launch()
                    for width in (390, 1440):
                        for lang in original.LABELS:
                            ctx = browser.new_context(viewport={"width": width, "height": 900})
                            ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin + "/") else r.abort())
                            page = ctx.new_page()
                            page.goto(origin + "/v3/" + lang + "/", wait_until="domcontentloaded")
                            if lang == "zh":
                                expect(page.locator("#navLinks .sr-nav-decree")).to_have_count(0)
                                expect(page.locator(".sr-mobile-quick .sr-quick-decree")).to_have_count(0)
                                expect(page.locator("#navLinks a[href*='migration/decree-702']")).to_have_count(1)
                            if width == 390:
                                page.locator("#burger").click()
                            else:
                                page.locator("#service-drop").locator("..").locator("button").click()
                            link = page.locator("[data-sr-navigator]:visible")
                            expect(link).to_have_count(1)
                            expect(link).to_have_text(original.LABELS[lang])
                            link.click()
                            expect(page).to_have_url(origin + "/navigator/index.html?lang=" + lang)
                            expect(page.locator("#start")).to_be_enabled()
                            expect(page.locator("#guideOffer")).to_have_count(0)
                            page.locator("#start").click()
                            expect(page.locator("#wizard")).to_be_visible()
                            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
                            expect(page.locator("#siteBack")).to_have_attribute("href", "../v3/" + lang + "/")
                            page.locator("#siteBack").click()
                            expect(page).to_have_url(origin + "/v3/" + lang + "/")
                            ctx.close()
                        print("PASS", engine, width, "all six menus and return links")
                    if engine == "chromium":
                        ctx = browser.new_context(viewport={"width": 390, "height": 844})
                        ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(origin + "/") else r.abort())
                        page = ctx.new_page()
                        errors = []
                        page.on("pageerror", lambda e: errors.append(str(e)))
                        page.goto(origin + "/navigator/index.html?lang=zh")
                        assert page.evaluate("""() => {
                            const m=NavigatorMaterialData, s=NavigatorServiceData;
                            if(!m.sourceLanguages.includes("zh") || !s.languages.includes("zh")) return false;
                            const valid = x => x.languagePaths.zh === "v3/zh/"+x.path+"/index.html";
                            if(!Object.values(m.materials).every(valid) || !Object.values(s.catalog).every(valid)) return false;
                            const local = x => x.lang==="zh" && x.href.startsWith("../v3/zh/");
                            const routes=Object.keys(m.routeMap).flatMap(id=>NavigatorMaterialsEngine.forRoute(id,"zh").items);
                            const stages=Object.keys(m.stageMap).flatMap(id=>NavigatorMaterialsEngine.forStage({id},"zh"));
                            const risks=NavigatorMaterialsEngine.forRisk({primaryGoal:"status",riskTypes:Object.keys(m.riskMap)},"zh");
                            const services=NavigatorServiceEngine.build({primaryGoal:"status"},{urgent:true},{},"zh").cards;
                            const routine=NavigatorServiceEngine.build({primaryGoal:"temporary"},{all:[]},{},"zh").cards;
                            return routes.length>0 && stages.length>0 && risks.length>0 && services.length>0 && routine.length>0 &&
                                [...routes,...stages,...risks,...services,...routine].every(local);
                        }""")
                        assert "暂为英文" not in page.locator("#localeNotice").text_content()
                        assert not errors, errors
                        ctx.close()
                        print("PASS Chinese catalog and generated material/service paths")
                    browser.close()
        finally:
            server.shutdown()
            server.server_close()

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--site", required=True)
    parser.add_argument("--out", required=True)
    parser.add_argument("--browser", action="store_true")
    args = parser.parse_args()
    archive = build(args.site, args.out)
    if args.browser:
        browser_check(archive)
