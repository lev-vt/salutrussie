#!/usr/bin/env python3
"""Read-only source audit of the 54 Simplified Chinese pages, before SEO integration."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
import posixpath
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "v3"
LANGS = ("ru", "en", "fr", "de", "es", "zh-Hans")
CYR = re.compile(r"[А-Яа-яЁё]+")
HAN = re.compile(r"[\u3400-\u9fff]")
ALLOWED = (
    "ООО «ИННОВАЦИОННЫЕ ПРАВОВЫЕ РЕШЕНИЯ»",
    "г. Москва, ул. Маршала Василевского, д. 17",
    "договор найма жилого помещения", "аренда", "Амина", "Александр",
    "Согласие", "депортация",
)

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__(convert_charrefs=True)
        self.path = path
        self.lang = ""
        self.body = False
        self.stack = []
        self.tags = Counter()
        self.ids = Counter()
        self.links = []
        self.assets = []
        self.meta = {}
        self.visible = []
        self.attrs = []
        self.schemas = []
        self.schema = None
        self.title = ""
        self.in_title = False
        self.in_script = False
        self.in_style = False
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, raw):
        a = dict(raw)
        if tag == "html":
            self.lang = a.get("lang", "")
        if tag == "body":
            self.body = True
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            self.meta[a.get("name") or a.get("property")] = a.get("content", "")
        if tag == "script":
            self.in_script = True
            if a.get("type") == "application/ld+json":
                self.schema = []
        if tag == "style":
            self.in_style = True
        if tag in ("script", "img") and a.get("src"):
            self.assets.append(a["src"])
        if tag == "link" and a.get("href") and a.get("rel") in ("stylesheet", "icon"):
            self.assets.append(a["href"])
        if not self.body:
            return
        self.tags[tag] += 1
        if a.get("id"):
            self.ids[a["id"]] += 1
        if tag == "a" and a.get("href") is not None:
            self.links.append(a)
        for key in ("aria-label", "alt", "title", "placeholder", "data-index"):
            if a.get(key):
                self.attrs.append((key, a[key]))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script":
            self.in_script = False
            if self.schema is not None:
                self.schemas.append("".join(self.schema))
                self.schema = None
        if tag == "style":
            self.in_style = False
        if tag == "body":
            self.body = False

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.schema is not None:
            self.schema.append(data)
        if self.body and not self.in_script and not self.in_style and data.strip():
            self.visible.append(data)

def cyrillic(text):
    for allowed in ALLOWED:
        text = text.replace(allowed, "")
    text = re.sub(r"(?<![А-Яа-яЁё])(?:ФЗ|НДФЛ|СД)(?![А-Яа-яЁё])|Р(?=\d)|(?<=\d)-р(?![А-Яа-яЁё])", "", text)
    return sorted(set(CYR.findall(text)))

def resolve(page, url):
    s = urlsplit(url)
    if s.scheme or s.netloc:
        return None, ""
    raw = unquote(s.path)
    if not raw:
        path = page.path
    elif raw.startswith("/"):
        path = SITE / raw.lstrip("/")
    else:
        path = page.path.parent / raw
    path = path.resolve()
    if path.is_dir() or raw.endswith("/"):
        path = path / "index.html"
    return path, unquote(s.fragment)

def iter_language(obj):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == "inLanguage":
                # A shared WebSite legitimately declares all supported languages.
                if obj.get("@type") == "WebSite" and isinstance(v, list) and set(v) == set(LANGS):
                    continue
                yield v
            elif isinstance(v, (dict, list)):
                yield from iter_language(v)
    elif isinstance(obj, list):
        for x in obj:
            yield from iter_language(x)

def external(page):
    return [a["href"] for a in page.links if urlsplit(a["href"]).scheme in ("http", "https", "mailto", "tel")]

def endpoint(url):
    # Localized pre-filled contact text and email subject may differ, but not the destination.
    s = urlsplit(url)
    return (s.scheme, s.netloc, s.path)

def main():
    manifest = json.loads((ROOT / "v3-release/v3-seo-manifest.json").read_text())
    routes = [x[3:] for x in manifest["routes"] if x.startswith("ru/")]
    expected = {SITE / "zh" / route / "index.html" for route in routes}
    actual = set((SITE / "zh").rglob("index.html"))
    global_errors = []
    if len(routes) != 54 or len(set(routes)) != 54:
        global_errors.append("RU manifest does not contain 54 distinct routes")
    if actual != expected:
        global_errors.append({"missing": sorted(str(p.relative_to(ROOT)) for p in expected-actual),
                              "unexpected": sorted(str(p.relative_to(ROOT)) for p in actual-expected)})
    pages = {p.resolve(): Page(p) for p in sorted(actual)}
    records = []
    for route in routes:
        path = (SITE / "zh" / route / "index.html").resolve()
        source = SITE / "ru" / route / "index.html"
        if path not in pages or not source.is_file():
            records.append({"route": "/zh/"+route, "errors": ["missing source or translation"]})
            continue
        p = pages[path]
        ru = Page(source)
        errors, review = [], []
        def check(value, label):
            if not value:
                errors.append(label)
        check(p.lang == "zh-Hans", "HTML language")
        check(p.meta.get("robots") == "noindex,nofollow", "source robots")
        check(p.tags["h1"] == 1, "exactly one H1")
        for key, value in (("title", p.title), *[(k, p.meta.get(k,"")) for k in ("description","og:title","og:description")]):
            check(bool(HAN.search(value)), "Chinese metadata: "+key)
        switches = [a for a in p.links if a.get("hreflang")]
        check(Counter(a["hreflang"] for a in switches) == Counter(LANGS), "six language switches")
        active = [a for a in switches if a.get("aria-current") == "page"]
        check(len(active) == 1 and active[0].get("hreflang") == "zh-Hans", "active Chinese language")
        duplicate = [k for k, v in p.ids.items() if v > 1]
        if duplicate:
            errors.append("duplicate ids: "+repr(duplicate))
        link_count, anchor_count = 0, 0
        for a in p.links:
            href = a["href"]
            try:
                target, fragment = resolve(p, href)
            except ValueError:
                errors.append("invalid href: "+href)
                continue
            if target is None:
                continue
            link_count += 1
            if not target.is_file():
                errors.append("missing internal destination: "+href)
                continue
            if not a.get("hreflang") and target.suffix == ".html":
                if not target.is_relative_to(SITE / "zh"):
                    review.append("non-Chinese internal destination: "+href)
            if fragment:
                anchor_count += 1
                tp = pages.get(target) or Page(target)
                if fragment not in tp.ids:
                    errors.append("missing anchor: "+href)
        for href in p.assets:
            target, _ = resolve(p, href)
            if target is not None and not target.is_file():
                errors.append("missing asset: "+href)
        for schema in p.schemas:
            try:
                obj = json.loads(schema)
                if any(v != "zh-Hans" for v in iter_language(obj)):
                    errors.append("non-Chinese inLanguage in JSON-LD")
            except json.JSONDecodeError:
                errors.append("invalid JSON-LD")
        for tag in ("h1","h2","h3","table","tr","li","img","details","form","input"):
            if p.tags[tag] != ru.tags[tag]:
                review.append(f"structure {tag}: RU={ru.tags[tag]}, ZH={p.tags[tag]}")
        residual = cyrillic(" ".join(p.visible))
        if residual:
            review.append("Cyrillic visible: "+repr(residual))
        for key, value in p.attrs:
            residual = cyrillic(value)
            if residual:
                review.append(f"Cyrillic {key}: {residual}")
        if Counter(map(endpoint, external(p))) != Counter(map(endpoint, external(ru))):
            review.append("external destination differences: "+repr(list((Counter(map(endpoint, external(p)))-Counter(map(endpoint, external(ru)))).elements())))
        # Wording checks are candidates for bilingual review, not automatic replacements.
        for term in ("您们", "预备合同", "认定停留不受欢迎", "复审（cassation）", "价值理念相关计划"):
            if term in "".join(p.visible):
                review.append("terminology candidate: "+term)
        records.append({"route":"/zh/"+route, "errors":list(dict.fromkeys(errors)), "review":list(dict.fromkeys(review)),
                        "links":link_count, "anchors":anchor_count, "schemas":len(p.schemas), "tables":p.tags["table"]})
    # Compare visible catalogue titles, searchable index, H1, title, OG and article schema.
    from html import unescape
    catalog = (SITE / "zh/knowledge/index.html").read_text(encoding="utf-8")
    cards = re.findall(r'<a\b([^>]*\bdata-index="[^"]*"[^>]*)>(.*?)</a>', catalog, re.S)
    catalogue_results = []
    def clean(s):
        return " ".join(unescape(re.sub(r"<[^>]*>", "", s)).split())
    for attrs, inner in cards:
        href = re.search(r'href="([^"]+)"', attrs)
        index = re.search(r'data-index="([^"]*)"', attrs)
        heading = re.search(r'<h3\b[^>]*>(.*?)</h3>', inner, re.S)
        if not (href and heading and index):
            global_errors.append("incomplete catalogue card")
            continue
        target, _ = resolve(pages[(SITE / "zh/knowledge/index.html").resolve()], href.group(1))
        if target not in pages:
            global_errors.append("catalogue target missing: "+href.group(1))
            continue
        article = pages[target]
        article_html = target.read_text(encoding="utf-8")
        h1 = re.search(r'<h1\b[^>]*>(.*?)</h1>', article_html, re.S)
        card_title = clean(heading.group(1))
        page_title = clean(h1.group(1)) if h1 else ""
        headlines = [obj.get("headline") for obj in map(json.loads, article.schemas) if obj.get("@type") == "Article"]
        issues = []
        if card_title != page_title:
            issues.append("catalogue H3 differs from article H1")
        if not clean(index.group(1)).startswith(card_title):
            issues.append("search index title mismatch")
        if not article.title.startswith(page_title):
            issues.append("HTML title mismatch")
        if article.meta.get("og:title") not in (page_title, page_title+" | SalutRussie", page_title+" · SalutRussie"):
            issues.append("OG title mismatch")
        if headlines != [page_title]:
            issues.append("Article headline mismatch")
        catalogue_results.append({"route": str(target.relative_to(SITE)), "card":card_title, "h1":page_title, "issues":issues})
    if len(catalogue_results) != 12 or len({x["route"] for x in catalogue_results}) != 12:
        global_errors.append("expected exactly 12 distinct article catalogue targets")
    for item in catalogue_results:
        if item["issues"]:
            global_errors.append(item)
    report = {
        "expected": len(expected), "actual": len(actual), "checked": len(records),
        "global_errors":global_errors,
        "error_pages":sum(bool(x["errors"]) for x in records),
        "review_pages":sum(bool(x.get("review")) for x in records),
        "totals": {k:sum(x.get(k,0) for x in records) for k in ("links","anchors","schemas","tables")},
        "records":records,
        "catalogue_titles_checked":len(catalogue_results),
        "catalogue_titles":catalogue_results,
        "scope": "Static source HTML, not native-speaker review, legal verification, runtime or deployment.",
    }
    out = ROOT / "zh-audit-report.json"
    out.write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(json.dumps({k:v for k,v in report.items() if k not in ("records", "catalogue_titles")}, ensure_ascii=False))
    for row in records:
        if row["errors"] or row.get("review"):
            print(json.dumps(row, ensure_ascii=False))
    return int(bool(global_errors or report["error_pages"]))

if __name__ == "__main__":
    sys.exit(main())
