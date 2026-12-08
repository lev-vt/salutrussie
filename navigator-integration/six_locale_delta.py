#!/usr/bin/env python3
"""Build a guarded delta from a verified six-locale review archive. Local copies only."""
import argparse
import json
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED

import six_locale_review as six
from integration_delta import allowed, load_delta, copy_review, sha
from build_staging import LINK_TARGETS

def build_delta(site, archive, output):
    site, archive, output = map(lambda p: Path(p).resolve(), (site, archive, output))
    if six.revision(site) != six.SITE_COMMIT:
        raise ValueError("Wrong pinned site revision")
    if output.exists() or output.is_relative_to(site) or output.is_relative_to(six.ROOT / "v3"):
        raise ValueError("Use a new archive outside site source")
    source = six.snapshot(site)
    if (site / "navigator").exists():
        raise ValueError("Navigator destination collision")
    payload, changes = {}, []
    with ZipFile(archive) as z:
        m = json.loads(z.read(six.PREFIX + "manifest.json"))
        if (m["mode"] != "local_six_locale_review" or m["siteCommit"] != six.SITE_COMMIT
            or m["navigatorCommit"] != six.revision(six.ROOT)
            or m["productionAuthorized"] is not False or m["stagingAuthorized"] is not False
            or m["guideIncluded"] is not False or m["chineseLocalizedLinks"] != {"materials":26,"catalog":16}):
            raise ValueError("Wrong review candidate")
        expected = {six.PREFIX + p for p in m["hashes"]} | {six.PREFIX + "manifest.json"}
        if set(z.namelist()) != expected or len(z.namelist()) != len(expected) or z.testzip():
            raise ValueError("Unexpected archive inventory")
        if {p for p in m["hashes"] if p.startswith("v3/")} != set(source):
            raise ValueError("Site inventory mismatch")
        for p, h in sorted(m["hashes"].items()):
            new = z.read(six.PREFIX + p)
            if sha(new) != h:
                raise ValueError("Review archive hash mismatch: " + p)
            if not p.startswith(("v3/", "navigator/")):
                continue
            old = source.get(p)
            if old == new:
                continue
            if not allowed(p) or (p.startswith("v3/") != (old is not None)):
                raise ValueError("Unexpected change: " + p)
            changes.append({"path":p,"before":sha(old) if old is not None else None,"after":h})
            payload["after/" + p] = new
            if old is not None:
                payload["before/" + p] = old
        modified = {r["path"] for r in changes if r["before"] is not None}
        assert modified == set(m["changedSitePaths"]) == set(m["before"])
        assert all(m["before"][p] == sha(source[p]) for p in modified)
        assert len(modified) == sum(m["menuCounts"].values()) + 1
        assert m["menuCounts"]["zh"] == 54
        assert "v3/assets/platform.css" not in modified
        manifest = {
            "version":m["version"], "sourceCommit":six.SITE_COMMIT,
            "navigatorCommit":m["navigatorCommit"], "mode":"local_review_only",
            "productionAuthorized":False,"stagingAuthorized":False,"siteLayout":"v3-under-root",
            "requiredLinks":sorted(set(LINK_TARGETS + [p.replace("v3/en/","v3/zh/",1) for p in LINK_TARGETS if p.startswith("v3/en/")])),
            "siteIndexInventory":sorted(p for p in source if p.endswith("/index.html")),
            "changes":changes,"sourceSiteHashes":{p:sha(data) for p,data in source.items()},
            "chineseLocalizedLinks":m["chineseLocalizedLinks"],
        }
    assert all(p in source for p in manifest["requiredLinks"])
    payload["delta.json"] = json.dumps(manifest,ensure_ascii=False,indent=2).encode()
    payload["README-RU.txt"] = (
        "Шестиязычный пакет только для локального сравнения. НЕ публиковать.\n"
        "Исходник: " + six.SITE_COMMIT + "\n"
        "before/ и after/ — изменённые файлы и новые файлы навигатора.\n"
        "Применять и откатывать только посредством six_locale_delta.py в отдельную новую папку.\n"
        "Любое изменение состава или контрольных сумм v3 блокирует перенос. Хостинг не проверен.\n"
        "Юридическое согласование отсутствует. Платный продукт не включён.\n"
    ).encode()
    output.parent.mkdir(parents=True,exist_ok=True)
    with ZipFile(output,"x",ZIP_DEFLATED,compresslevel=6) as z:
        for p,data in sorted(payload.items()):
            z.writestr(p,data)
    with ZipFile(output) as z:
        assert load_delta(z) == manifest
    assert six.snapshot(site) == source
    print("PASS six-locale delta",json.dumps({"modified":len(modified),"new":len(changes)-len(modified),"bytes":output.stat().st_size}))
    return output

def expected_site(m, reverse):
    hashes = dict(m["sourceSiteHashes"])
    if reverse:
        for r in m["changes"]:
            if r["before"] is not None:
                assert hashes[r["path"]] == r["before"]
                hashes[r["path"]] = r["after"]
    return hashes

def verify_site(path, expected):
    actual = {p:sha(data) for p,data in six.snapshot(path).items()}
    if actual != expected:
        raise ValueError("Six-locale site files or hashes differ")

def guarded_copy(delta, source, output, reverse=False):
    source, output = Path(source).resolve(), Path(output).resolve()
    if not source.is_dir() or output.exists() or output.is_relative_to(source) or source.is_relative_to(output):
        raise ValueError("Use a new separate output folder")
    if output.is_relative_to(six.ROOT) or output.is_relative_to(source.parent / "v3"):
        raise ValueError("Use a local review folder outside the repository")
    with ZipFile(delta) as z:
        m = load_delta(z)
    if m.get("sourceCommit") != six.SITE_COMMIT or m.get("chineseLocalizedLinks") != {"materials":26,"catalog":16}:
        raise ValueError("Not a six-locale delta")
    before, after = expected_site(m,reverse), expected_site(m,not reverse)
    verify_site(source,before)
    output.parent.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=output.parent) as tmp:
        candidate = Path(tmp)/"candidate"
        copy_review(delta,source,candidate,reverse)
        verify_site(candidate,after)
        verify_site(source,before)
        if output.exists():
            raise ValueError("Output already exists")
        candidate.rename(output)
    return output

def self_test(site, archive, delta):
    with TemporaryDirectory() as d:
        root=Path(d)
        base=root/"base"
        shutil.copytree(Path(site)/"v3",base/"v3")
        (base/"unrelated.txt").write_text("preserve")
        def hashes(p):
            return {x.relative_to(p).as_posix():sha(x.read_bytes()) for x in p.rglob("*") if x.is_file()}
        before=hashes(base)
        integrated=guarded_copy(delta,base,root/"integrated")
        assert hashes(base)==before
        with ZipFile(archive) as z:
            m=json.loads(z.read(six.PREFIX+"manifest.json"))
        actual=hashes(integrated)
        assert {k:v for k,v in actual.items() if k.startswith(("v3/","navigator/"))} == {
            k:v for k,v in m["hashes"].items() if k.startswith(("v3/","navigator/"))
        }
        assert actual["unrelated.txt"]==before["unrelated.txt"]
        restored=guarded_copy(delta,integrated,root/"restored",True)
        assert hashes(restored)==before
        def reject(src,name,reverse=False,package=delta):
            old=hashes(src)
            dest=root/name
            try:
                guarded_copy(package,src,dest,reverse)
            except ValueError:
                assert not dest.exists() and hashes(src)==old
            else:
                raise AssertionError("Expected rejection: "+name)
        css=base/"v3/assets/platform.css"
        data=css.read_bytes()
        css.write_bytes(data+b"\n/* newer site */")
        reject(base,"new-css")
        css.write_bytes(data)
        page=base/"v3/zh/index.html"
        data=page.read_bytes()
        page.write_bytes(data+b"\n<!-- newer page -->")
        reject(base,"new-page")
        page.write_bytes(data)
        added=base/"v3/zh/new/index.html"
        added.parent.mkdir()
        added.write_text("new")
        reject(base,"new-inventory")
        shutil.rmtree(added.parent)
        (base/"navigator").mkdir()
        reject(base,"collision")
        (base/"navigator").rmdir()
        extra=integrated/"navigator/extra.txt"
        extra.write_text("preserve")
        reject(integrated,"extra-runtime",True)
        extra.unlink()
        tampered=root/"tampered.zip"
        with ZipFile(delta) as src, ZipFile(tampered,"w") as dst:
            for n in src.namelist():
                data=src.read(n)
                dst.writestr(n,data+b"x" if n=="after/v3/assets/platform.js" else data)
        reject(base,"tampered",package=tampered)
        assert hashes(base)==before and hashes(integrated)==actual
    print("PASS exact apply, complete rollback, unrelated file retained and six rejection cases")

if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--site",required=True)
    p.add_argument("--archive",required=True)
    p.add_argument("--out",required=True)
    p.add_argument("--self-test",action="store_true")
    args=p.parse_args()
    delta=build_delta(args.site,args.archive,args.out)
    if args.self_test:
        self_test(args.site,args.archive,delta)
