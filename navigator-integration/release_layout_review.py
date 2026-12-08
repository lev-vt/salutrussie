#!/usr/bin/env python3
"""Local noindex review in actual root-level release layout; never deploy."""
import argparse
import json
import posixpath
import re
import runpy
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlparse

import six_locale_review as six

PREFIX = "SalutRussie-Navigator-ReleaseLayout-0.68.1/"
SITE_URL = "https://salutrussie.ru/"

def audit_release_diff(site, root, baseline, menu_counts):
    """Compare two non-indexable release copies; never infer host file equality."""
    release = site / "v3-release"
    subprocess.run([sys.executable,str(release/"prepare_seo.py"),"--source",str(site/"v3"),"--output",str(baseline),"--site-url",SITE_URL],check=True)
    subprocess.run([sys.executable,str(release/"validate_release.py"),"--root",str(baseline),"--site-url",SITE_URL],check=True)
    old = {p.relative_to(baseline).as_posix():p.read_bytes() for p in baseline.rglob("*") if p.is_file()}
    new = {p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob("*") if p.is_file()}
    assert set(old) <= set(new)
    assert all(p.startswith("navigator/") or p=="start.py" for p in set(new)-set(old))
    platform = "assets/platform.js"
    assert new[platform].decode("utf-8") == six.patch_platform(old[platform].decode("utf-8"))
    old_version, new_version = six.digest(old[platform])[:12], six.digest(new[platform])[:12]
    assert old_version != new_version
    changed = []
    removed_menus = dict.fromkeys(menu_counts,0)
    version_references = 0
    for p,data in old.items():
        if new[p] == data:
            continue
        changed.append(p)
        if p == platform:
            continue
        assert p.endswith(".html"), p
        doc = new[p].decode("utf-8")
        lang = p.split("/")[0]
        if lang in menu_counts and p.endswith("/index.html"):
            entry = six.original.menu_link(p,lang)
            if entry in doc:
                doc = six.original.once(doc,entry,"")
                removed_menus[lang] += 1
        # The release builder refreshes the query hash for platform.js.
        # Restore only that asset reference, not any unrelated query values.
        pattern = r'(\b(?:src|href)=["\'][^"\']*platform\.js\?[^"\']*?\bv=)' + re.escape(new_version) + r'(?=["\'&])'
        doc,n = re.subn(pattern,lambda m:m.group(1)+old_version,doc)
        version_references += n
        assert doc.encode("utf-8") == data, "Unexpected release difference: "+p
    assert removed_menus == menu_counts, removed_menus
    assert version_references >= sum(menu_counts.values()), version_references
    print("PASS exact release-copy diff; only menus, platform JS and its cache references changed",json.dumps({"siteFiles":len(old),"changed":len(changed),"menuCounts":removed_menus,"versionReferences":version_references}))
    return {"siteFiles":len(old),"changedSiteFiles":len(changed),"menuCounts":removed_menus,"platformVersionReferences":version_references,"exactReversibleSiteDiff":True}

def build(site, archive, dest):
    site, archive, dest = map(lambda p: Path(p).resolve(), (site, archive, dest))
    if dest.exists() or dest.is_relative_to(site) or dest.is_relative_to(six.ROOT / "v3"):
        raise ValueError("New local output outside site source required")
    if six.revision(site) != six.SITE_COMMIT:
        raise ValueError("Unexpected site source")
    before = six.snapshot(site)
    with TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        src, root = tmp / "source", tmp / "release"
        src.mkdir()
        runtime = {}
        with ZipFile(archive) as z:
            m = json.loads(z.read(six.PREFIX + "manifest.json"))
            assert m["siteCommit"] == six.SITE_COMMIT
            assert m["navigatorCommit"] == six.revision(six.ROOT)
            assert m["productionAuthorized"] is False and m["stagingAuthorized"] is False
            assert m["guideIncluded"] is False
            assert m["chineseLocalizedLinks"] == {"materials":26,"catalog":16}
            assert z.testzip() is None
            for path, digest in m["hashes"].items():
                data = z.read(six.PREFIX + path)
                assert six.digest(data) == digest
                if path.startswith("v3/"):
                    rel = path.removeprefix("v3/")
                    target = src / rel
                    assert target.resolve().is_relative_to(src)
                    if path in m["changedSitePaths"] and path.endswith("/index.html"):
                        lang = rel.split("/")[0]
                        doc = data.decode("utf-8")
                        doc = six.original.once(doc, six.original.menu_link(path,lang), six.original.menu_link(rel,lang))
                        data = doc.encode("utf-8")
                    target.parent.mkdir(parents=True,exist_ok=True)
                    target.write_bytes(data)
                elif path.startswith("navigator/"):
                    assert path.endswith((".html",".js"))
                    doc = data.decode("utf-8").replace("../v3/","../")
                    if path in ("navigator/questions/material-data.js","navigator/commerce/service-data.js"):
                        doc = doc.replace('"v3/','"')
                    assert "../v3/" not in doc
                    runtime[path] = doc.encode("utf-8")
                elif path == "start.py":
                    runtime[path] = data.replace(b"/v3/ru/index.html",b"/ru/index.html")
        # Use the site's existing release builder so SEO and cache versioning stay consistent.
        release = site / "v3-release"
        subprocess.run([sys.executable,str(release/"prepare_seo.py"),"--source",str(src),"--output",str(root),"--site-url",SITE_URL],check=True)
        for path,data in runtime.items():
            target=root/path
            assert target.resolve().is_relative_to(root)
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(data)
        subprocess.run([sys.executable,str(release/"validate_release.py"),"--root",str(root),"--site-url",SITE_URL],check=True)
        assert not (root/"v3").exists() and not (root/"sitemap.xml").exists()
        for lang,count in m["menuCounts"].items():
            pages=list((root/lang).rglob("index.html"))
            linked=[p for p in pages if 'data-sr-navigator="true"' in p.read_text(encoding="utf-8")]
            assert len(linked)==count
            for p in linked:
                rel=p.relative_to(root).as_posix()
                expected=six.original.menu_link(rel,lang)
                assert expected in p.read_text(encoding="utf-8")
        for path in ("navigator/questions/material-data.js","navigator/commerce/service-data.js"):
            doc=(root/path).read_text(encoding="utf-8")
            obj=json.loads(doc[doc.index("{"):doc.rindex("};")+1])
            for item in (obj.get("materials") or obj["catalog"]).values():
                for lang,rel in item["languagePaths"].items():
                    assert rel==lang+"/"+item["path"]+"/index.html" and (root/rel).is_file()
        assert 'content="noindex,nofollow"' in (root/"navigator/index.html").read_text(encoding="utf-8")
        assert (root/"assets/platform.css").read_bytes()==before["v3/assets/platform.css"]
        assert six.snapshot(site)==before
        diff_evidence = audit_release_diff(site, root, tmp/"baseline", m["menuCounts"])
        browser_check(root)
        (root/"START-HERE-RU.md").write_text(
            "# Локальная проверка структуры публикации\n\nНе публиковать. Вымышленные данные.\n"
            "Запуск: python3 start.py. Адреса /ru/, /zh/ и /navigator/ соответствуют структуре релизной копии.\n"
            "Индексация отключена. Это не снимок фактических файлов хостинга и не пакет для загрузки.\n",
            encoding="utf-8")
        files={p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob("*") if p.is_file()}
        manifest={"mode":"local_release_layout_review","productionAuthorized":False,"stagingAuthorized":False,
                  "siteCommit":six.SITE_COMMIT,"navigatorCommit":m["navigatorCommit"],"menuCounts":m["menuCounts"],
                  "indexing":False,"actualHostVerified":False,"releaseDiffAudit":diff_evidence,"hashes":{p:six.digest(v) for p,v in files.items()}}
        dest.parent.mkdir(parents=True,exist_ok=True)
        with ZipFile(dest,"x",ZIP_DEFLATED,compresslevel=6) as z:
            for p,data in sorted(files.items()):
                z.writestr(PREFIX+p,data)
            z.writestr(PREFIX+"manifest.json",json.dumps(manifest,ensure_ascii=False,indent=2))
        with ZipFile(dest) as z:
            assert z.testzip() is None
            assert set(z.namelist())=={PREFIX+p for p in files}|{PREFIX+"manifest.json"}
            assert all(six.digest(z.read(PREFIX+p))==h for p,h in manifest["hashes"].items())
    print("PASS local root-level release layout, original source unchanged, no indexing or deployment")

def browser_check(root):
    from playwright.sync_api import sync_playwright, expect
    from six_locale_end_to_end import walk, CASES
    handler=runpy.run_path(str(root/"start.py"))["Handler"]
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(handler,directory=str(root)))
    Thread(target=server.serve_forever,daemon=True).start()
    origin="http://127.0.0.1:"+str(server.server_port)
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch()
            for width in (390,1440):
                for lang in six.original.LABELS:
                    ctx=browser.new_context(viewport={"width":width,"height":844})
                    ctx.route("**/*",lambda r:r.continue_() if r.request.url.startswith(origin+"/") else r.abort())
                    page=ctx.new_page()
                    page.goto(origin+"/"+lang+"/",wait_until="domcontentloaded")
                    if width==390:
                        page.locator("#burger").click()
                    else:
                        page.locator("#service-drop").locator("..").locator("button").click()
                    link=page.locator("[data-sr-navigator]:visible")
                    expect(link).to_have_count(1)
                    expect(link).to_have_text(six.original.LABELS[lang])
                    if lang=="zh":
                        expect(page.locator("#navLinks .sr-nav-decree")).to_have_count(0)
                        expect(page.locator(".sr-mobile-quick .sr-quick-decree")).to_have_count(0)
                    link.click()
                    expect(page).to_have_url(origin+"/navigator/index.html?lang="+lang)
                    expect(page.locator("#start")).to_be_enabled()
                    expect(page.locator("#siteBack")).to_have_attribute("href","../"+lang+"/")
                    if width==390:
                        page.locator("#start").click()
                        walk(page,CASES[0][1])
                        expect(page.locator("#result")).to_be_visible()
                        links=page.locator("#result a[href^='../"+lang+"/']")
                        assert links.count()>0
                        for a in links.all():
                            rel=a.get_attribute("href").removeprefix("../")
                            assert (root/rel).is_file()
                            assert a.get_attribute("hreflang")==lang
                        assert page.evaluate("localStorage.length===0 && sessionStorage.length===0")
                        page.locator("#clearAssessment").click()
                        expect(page.locator("#landing")).to_be_visible()
                    page.locator("#siteBack").click()
                    expect(page).to_have_url(origin+"/"+lang+"/")
                    ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    print("PASS 12 menu/return checks and six completed questionnaires in root-level layout")

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--site",required=True)
    p.add_argument("--archive",required=True)
    p.add_argument("--out",required=True)
    args=p.parse_args()
    build(args.site,args.archive,args.out)
