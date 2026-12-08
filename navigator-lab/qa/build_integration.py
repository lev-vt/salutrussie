#!/usr/bin/env python3
"""Build a LOCAL mock integration, never write to the source site or publish."""
import argparse, hashlib, html, json, posixpath, re, subprocess
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from build_staging import ROOT, RUNTIME, LINK_TARGETS, START

VERSION = "0.68.1"
PREFIX = "SalutRussie-Navigator-Integration-0.68.1/"
LABELS = {
  "ru": "Миграционный навигатор",
  "en": "Immigration navigator",
  "fr": "Navigateur d’immigration",
  "de": "Migrationsnavigator",
  "es": "Navegador migratorio",
  "zh": "俄罗斯移民导航"
}
BACK = {
  "ru": "Вернуться на сайт",
  "en": "Back to website",
  "fr": "Retour au site",
  "de": "Zurück zur Website",
  "es": "Volver al sitio",
  "zh": "返回网站（英文）"
}
NAV = re.compile(r'(<ul\b[^>]*\bid="navLinks"[^>]*>)(.*?)(</ul>)', re.S)
REWRITE = " menu.replaceChildren(service,item('migration',d.nav[1]),item('migration/decree-702',labels.decree,'sr-nav-decree'),item('for-business',d.nav[2]),item('knowledge',d.nav[3]),item('about',d.nav[4]),item('contacts',d.nav[5]),item('consultations',d.consult,'sr-mobile-consult'));"
GRID = "secondary.append(grid);menu.append(secondary);"
GUIDE = re.compile(r'<article id="guideOffer"[^>]*>.*?</article>', re.S)
GUIDE_LINK = re.compile(r"document\.querySelector\('a\[href=\"guide/preview\.html\"\]'\)\.href=\"guide/preview\.html\?lang=(?:ru|fr|es|zh|de)\";")
GUIDE_VIS = '$("guideOffer").hidden=!view.commercial.guideVisible;'

def once(s, old, new):
    if s.count(old) != 1:
        raise ValueError("Expected one patch anchor: " + old[:100])
    return s.replace(old, new, 1)

def menu_link(path, lang):
    href = posixpath.relpath("navigator/index.html", posixpath.dirname(path)) + "?lang=" + lang
    return '<li><a data-sr-navigator="true" href="' + href + '">' + html.escape(LABELS[lang]) + '</a></li>'

def patch_site_page(path, text, lang):
    if "data-sr-navigator" in text:
        raise ValueError("Already patched " + path)
    matches = list(NAV.finditer(text))
    if not matches:
        return text, False
    if len(matches) != 1:
        raise ValueError("Ambiguous menu: " + path)
    link = menu_link(path, lang)
    return NAV.sub(lambda m: m[1]+m[2]+link+m[3],text,count=1), True

def patch_platform(text):
    text = once(text, REWRITE, " const navigatorEntry=menu.querySelector('[data-sr-navigator]');\n"+REWRITE)
    text = once(text, GRID, GRID+"\n if(navigatorEntry){drop.append(navigatorEntry.cloneNode(true));grid.append(navigatorEntry.cloneNode(true));}")
    return text

def patch_runtime(path, text):
    if path == "navigator-lab/index.html":
        text,n = GUIDE.subn("",text)
        if n != 1:
            raise ValueError("Guide block not unique")
        text = once(text,'<span class="brand">SalutRussie</span>','<a id="siteBack" class="brand" href="../v3/en/" style="color:inherit;text-decoration:none">SalutRussie</a>')
        text = once(text,'DEVELOPMENT PROTOTYPE 0.64.','DEVELOPMENT PROTOTYPE 0.68.1.')
        text = once(text,"</style></head>",".result-support{grid-template-columns:minmax(0,1fr)}</style></head>")
    elif path == "navigator-lab/questions/question-ui.js":
        text,n = GUIDE_LINK.subn("",text)
        if n != 5:
            raise ValueError("Expected five guide locale assignments, found "+str(n))
        text = once(text,GUIDE_VIS,"")
        anchor='document.documentElement.lang=LANG==="zh"?"zh-Hans":LANG;'
        text = once(text,anchor,anchor+'\nconst backLabels='+json.dumps(BACK,ensure_ascii=False)+';\nconst siteBack=document.getElementById("siteBack");siteBack.href="../v3/"+(LANG==="zh"?"en":LANG)+"/";siteBack.setAttribute("aria-label",backLabels[LANG]);siteBack.title=backLabels[LANG];')
    elif path == "navigator-lab/i18n/i18n.js":
        anchor="const translateReleasePreviewBase=NavigatorI18n.translate;"
        text=once(text,anchor,'for(const translations of Object.values(releasePreviewLocalized))translations["DEVELOPMENT PROTOTYPE 0.68.1."]=translations["DEVELOPMENT PROTOTYPE 0.64."].replace("0.64","0.68.1");\n'+anchor)
    return text

def build(output):
    output=Path(output).resolve()
    if output.is_relative_to(ROOT/"v3") or output.is_relative_to(ROOT/"navigator"):
        raise ValueError("Never write into source site or a production destination")
    output.parent.mkdir(parents=True,exist_ok=True)
    files={}
    before={}
    counts={l:0 for l in LABELS}
    skipped=[]
    for p in sorted((ROOT/"v3").rglob("*")):
        if not p.is_file():
            continue
        if p.is_symlink():
            raise ValueError("Symlink "+str(p))
        rel=p.relative_to(ROOT).as_posix()
        data=p.read_bytes()
        before[rel]=hashlib.sha256(data).hexdigest()
        parts=rel.split("/")
        if len(parts)>=3 and parts[1] in LABELS and rel.endswith("/index.html"):
            text,changed=patch_site_page(rel,data.decode("utf-8"),parts[1])
            if changed:
                counts[parts[1]]+=1
                data=text.encode("utf-8")
            else:
                skipped.append(rel)
        elif rel=="v3/assets/platform.js":
            data=patch_platform(data.decode("utf-8")).encode("utf-8")
        files[rel]=data
    for lang in LABELS:
        home="v3/"+lang+"/index.html"
        if home in files and b'data-sr-navigator="true"' not in files[home]:
            raise ValueError("Home missing integration link: "+home)
    for rel in LINK_TARGETS:
        if rel not in files:
            raise ValueError("Missing linked material "+rel)
    for p in RUNTIME:
        if p.startswith("navigator-lab/guide/"):
            continue
        data=patch_runtime(p,(ROOT/p).read_text(encoding="utf-8")).encode("utf-8")
        files[p.replace("navigator-lab/","navigator/",1)]=data
    index=files["navigator/index.html"].decode()
    for src in re.findall(r'<script\b[^>]*\bsrc="([^"]+)"',index):
        if posixpath.normpath("navigator/"+src) not in files:
            raise ValueError("Missing runtime script "+src)
    assert 'id="guideOffer"' not in index and "guide/preview.html" not in index
    assert "guide/preview.html" not in files["navigator/questions/question-ui.js"].decode()
    assert not any(x.startswith("navigator/guide/") or "payment-lab" in x or x.endswith(".test.js") for x in files if x.startswith("navigator/"))
    # Future Chinese menu snippet, NOT a fabricated website or publication.
    files["ZH-MENU-TEMPLATE.txt"]=(menu_link("v3/zh/index.html","zh")+"\nOnly insert into actual verified Chinese pages, adjusting relative path for nested pages.\n").encode()
    files["start.py"]=START.replace("/navigator-lab/","/navigator/").replace("/navigator/index.html?lang=ru","/v3/ru/index.html",1).encode()
    files["START-HERE-RU.md"]=("""# SalutRussie — макет интеграции 0.68.1

Только локальная проверка. Не публиковать. Вымышленные данные.
Распакуйте архив, в Терминале перейдите в папку и выполните python3 start.py.
Откроется копия русской главной страницы. В меню «Услуги» выберите «Миграционный навигатор».
На мобильном откройте меню и раздел «Другие услуги». Навигатор можно открыть напрямую:
http://127.0.0.1:8765/navigator/index.html?lang=ru
Шесть языков навигатора; китайское меню основного сайта — отдельный шаблон, пока нет проверенных китайских страниц.
Гайд, оплата, аккаунты и загрузка документов не включены. Вся копия сайта — старый снимок из ветки разработки.
Остановить сервер: Control-C. Ссылки на внешние ресурсы могут выходить в интернет.
""").encode()
    revision=subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip()
    manifest={"version":VERSION,"sourceCommit":revision,"mode":"local_integration_mock","productionAuthorized":False,"stagingAuthorized":False,"guideIncluded":False,"menuCounts":counts,"skippedNoMenu":skipped,"sourceSiteUnchanged":True,"hashes":{k:hashlib.sha256(v).hexdigest() for k,v in files.items()}}
    for rel,digest in before.items():
        assert hashlib.sha256((ROOT/rel).read_bytes()).hexdigest()==digest
    with ZipFile(output,"w",compression=ZIP_DEFLATED,compresslevel=6) as z:
        for path,data in sorted(files.items()):
            z.writestr(PREFIX+path,data)
        z.writestr(PREFIX+"manifest.json",json.dumps(manifest,ensure_ascii=False,indent=2))
    with ZipFile(output) as z:
        assert z.testzip() is None
        assert set(z.namelist())=={PREFIX+p for p in files}|{PREFIX+"manifest.json"}
        for path,digest in manifest["hashes"].items():
            assert hashlib.sha256(z.read(PREFIX+path)).hexdigest()==digest
        for path in files:
            if path.startswith("v3/") and path.endswith("/index.html"):
                text=files[path].decode()
                for href in re.findall(r'data-sr-navigator="true" href="([^"]+)"',text):
                    assert posixpath.normpath(posixpath.join(posixpath.dirname(path),href.split("?")[0]))=="navigator/index.html"
    print("PASS local integration ZIP",json.dumps({"files":len(files),"menus":counts,"skipped":skipped,"bytes":output.stat().st_size,"revision":revision},ensure_ascii=False))
    return output

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--out",default="navigator-staging/SalutRussie-Navigator-Integration-0.68.1.zip")
    build(parser.parse_args().out)
