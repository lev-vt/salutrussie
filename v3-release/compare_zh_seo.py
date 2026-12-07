"""Compare locally generated five- and six-language indexable simulations. Never publish."""
import argparse
import json
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree
from validate_release import Page
from language_config import LANGUAGE_KEYS, language_tag

BASE = "https://salutrussie.ru/"
OLD_KEYS = ("ru", "en", "fr", "de", "es")
PAGE_TYPES = {"WebPage", "AboutPage", "ContactPage", "CollectionPage", "Article"}

class SEOPage(Page):
    def __init__(self, path):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.meta = {}
        self.feed(path.read_text(encoding="utf-8"))
        self.close()
    def handle_starttag(self, tag, attrs):
        super().handle_starttag(tag, attrs)
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta.setdefault(key, []).append(a.get("content", ""))
    def handle_data(self, data):
        super().handle_data(data)
        if self.in_title:
            self.title += data
    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        if tag == "title":
            self.in_title = False

def nodes(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from nodes(child)
    elif isinstance(value, list):
        for child in value:
            yield from nodes(child)

def normalized_schema(value):
    # Only the list of website content languages should change on the existing pages.
    if isinstance(value, dict):
        return {k: normalized_schema(v) for k,v in value.items()
                if not (value.get("@type") == "WebSite" and k == "inLanguage")}
    if isinstance(value, list):
        return [normalized_schema(v) for v in value]
    return value

def locs(root):
    return [n.text for n in ElementTree.parse(root/"sitemap.xml").findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--old", type=Path, required=True)
    parser.add_argument("--new", type=Path, required=True)
    args = parser.parse_args()
    manifest = json.loads(Path(__file__).with_name("v3-seo-manifest.json").read_text())
    routes = manifest["routes"]
    exclusions = set(manifest["excludedFromSitemap"])
    old_locs, new_locs = locs(args.old), locs(args.new)
    errors = []
    def check(condition, message):
        if not condition:
            errors.append(message)
    check(len(old_locs) == len(set(old_locs)) == 256, "baseline sitemap count")
    check(len(new_locs) == len(set(new_locs)) == 307, "new sitemap count")
    removed = sorted(set(old_locs)-set(new_locs))
    added = sorted(set(new_locs)-set(old_locs))
    check(not removed, "existing sitemap URLs removed: "+repr(removed))
    check(set(added) == {BASE+r for r in routes if r.startswith("zh/") and r[3:] not in exclusions}, "new sitemap URLs differ from Chinese indexable routes")
    by_language = Counter()
    schema_types = Counter()
    old_checked = article_count = alternate_count = 0
    org_id = BASE+"ru/#organization"
    person_id = BASE+"ru/about/#lev-vtiurin"
    for route in [""]+routes:
        p = SEOPage(args.new/route/"index.html")
        tag = language_tag(route.split("/")[0]) if route else "en"
        suffix = route.split("/",1)[1] if route else ""
        canonical = BASE+route
        check(p.canonical == [canonical], route+": self canonical")
        if route:
            check(p.meta.get("og:url") == [canonical], route+": og:url")
        alternate_count += len(p.alternates)
        schema = [json.loads(s) for s in p.schemas]
        if route and route.split("/")[0] in OLD_KEYS:
            old = SEOPage(args.old/route/"index.html")
            check(old.canonical == p.canonical, route+": canonical changed")
            check(old.robots == p.robots, route+": robots changed")
            check(old.lang == p.lang, route+": HTML language changed")
            check(old.title == p.title, route+": title changed")
            for key in ("description","og:title","og:description","og:type","og:url"):
                check(old.meta.get(key) == p.meta.get(key), route+": changed "+key)
            check(set(old.alternates).issubset(p.alternates), route+": old hreflang removed")
            check([normalized_schema(json.loads(s)) for s in old.schemas] == [normalized_schema(s) for s in schema], route+": prior semantic schema changed")
            old_checked += 1
        if not route.startswith("zh/"):
            continue
        by_language["Chinese pages"] += 1
        check(p.lang == tag == "zh-Hans", route+": wrong language tag")
        for key in ("description","og:title","og:description"):
            v=p.meta.get(key,[])
            check(len(v)==1 and any("\u3400" <= x <= "\u9fff" for x in v[0]), route+": missing Chinese "+key)
        if suffix in exclusions:
            check(not schema, route+": unexpected service-page schema")
            check(p.robots == ["noindex,follow"] and not p.alternates, route+": excluded service page")
            continue
        by_language["Chinese indexable pages"] += 1
        check(bool(schema), route+": missing JSON-LD")
        for n in nodes(schema):
            kind=n.get("@type")
            if not isinstance(kind,str):
                continue
            schema_types[kind]+=1
            if kind in PAGE_TYPES:
                check(n.get("inLanguage")=="zh-Hans", route+": incorrect "+kind+" language")
            if kind=="Article":
                article_count+=1
                check(n.get("@id")==canonical+"#article" and n.get("url")==canonical, route+": article identity")
                check(n.get("author",{}).get("@id") in {org_id,person_id}, route+": unknown author")
                check(n.get("publisher",{}).get("@id")==org_id, route+": publisher identity")
                check(n.get("dateModified")=="2026-11-24", route+": editorial date changed")
            if kind=="WebSite":
                check(n.get("inLanguage")==[language_tag(k) for k in LANGUAGE_KEYS], route+": website content languages")
            if kind=="ContactPoint":
                check("zh-Hans" not in n.get("availableLanguage",[]) and "zh" not in n.get("availableLanguage",[]), route+": unconfirmed Chinese-speaking service")
            if kind=="Service":
                check(n.get("@id")==BASE+"ru/"+suffix+"#service", route+": shared service ID")
                check(n.get("provider",{}).get("@id")==org_id, route+": provider ID")
    check(old_checked==270, "prior pages comparison count")
    check(article_count==12,"Chinese article count")
    check(by_language["Chinese pages"]==54 and by_language["Chinese indexable pages"]==51, "Chinese coverage")
    report={"baseline_sitemap":len(old_locs),"new_sitemap":len(new_locs),"preserved_urls":len(set(old_locs)&set(new_locs)),
            "new_chinese_urls":len(added),"removed":removed,"previous_pages_compared":old_checked,
            "chinese_articles":article_count,"hreflang_entries":alternate_count,
            "coverage":dict(by_language),"chinese_schema_types":dict(schema_types),"errors":errors,
            "scope":"Offline generated release comparison; no deployment, external crawler, rankings or legal verification."}
    Path("zh-seo-comparison.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(report,ensure_ascii=False))
    raise SystemExit(bool(errors))
if __name__=="__main__":
    main()
