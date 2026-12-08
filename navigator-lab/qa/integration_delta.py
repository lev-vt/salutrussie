#!/usr/bin/env python3
"""Build a guarded delta for a LOCAL site copy. No hosting or network operations."""
import argparse
import hashlib
import json
import re
import shutil
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory
from zipfile import ZipFile, ZIP_DEFLATED

from build_integration import build, PREFIX, ROOT, VERSION
from build_staging import LINK_TARGETS

def sha(data):
    return hashlib.sha256(data).hexdigest()

def allowed(path):
    p=PurePosixPath(path)
    if p.is_absolute() or ".." in p.parts or "\\" in path or p.as_posix()!=path:
        return False
    if path=="v3/assets/platform.js":
        return True
    if re.fullmatch(r"v3/(ru|en|fr|de|es|zh)/(?:[^/]+/)*index\.html",path):
        return True
    return path.startswith("navigator/") and path.endswith((".html",".js")) and not any(x in path for x in ("/guide/","/qa/","payment-lab",".test."))

def build_delta(output):
    output=Path(output).resolve()
    if any(output.is_relative_to(ROOT/p) for p in ("v3","navigator")):
        raise ValueError("Cannot write into site source")
    output.parent.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory() as temp:
        mock=build(Path(temp)/"mock.zip")
        with ZipFile(mock) as source:
            manifest=json.loads(source.read(PREFIX+"manifest.json"))
            rows=[]
            payload={}
            for rel,digest in sorted(manifest["hashes"].items()):
                if not rel.startswith(("v3/","navigator/")):
                    continue
                new=source.read(PREFIX+rel)
                if sha(new)!=digest:
                    raise ValueError("Mock hash mismatch")
                original=ROOT/rel
                old=original.read_bytes() if original.is_file() else None
                if old==new:
                    continue
                if not allowed(rel) or original.is_symlink():
                    raise ValueError("Unexpected changed path "+rel)
                if rel.startswith("v3/") and old is None:
                    raise ValueError("Unexpected new site file "+rel)
                if rel.startswith("navigator/") and old is not None:
                    raise ValueError("Existing navigator collision "+rel)
                rows.append({"path":rel,"before":sha(old) if old is not None else None,"after":sha(new)})
                payload["after/"+rel]=new
                if old is not None:
                    payload["before/"+rel]=old
            site_inventory=sorted(str(p.relative_to(ROOT).as_posix()) for p in (ROOT/"v3").rglob("index.html") if p.is_file())
            baseline={"version":VERSION,"sourceCommit":manifest["sourceCommit"],"mode":"local_review_only","productionAuthorized":False,"stagingAuthorized":False,"siteLayout":"v3-under-root","requiredLinks":LINK_TARGETS,"siteIndexInventory":site_inventory,"changes":rows}
            payload["delta.json"]=json.dumps(baseline,ensure_ascii=False,indent=2).encode()
            payload["README-RU.txt"]=("""Пакет изменений для локального сравнения, НЕ для загрузки на хостинг.
after/ содержит только изменённые или новые файлы, before/ — исходные версии изменённых страниц и JS для проверки и отката.
delta.json — контрольные суммы и перечень файлов.
Действующий сайт не подтверждён: структура v3/ под корнем обязательна для данного пакета.
Любое несовпадение исходных файлов или перечня страниц блокирует применение.
Проверка производится на отдельной копии посредством qa/integration_delta.py из ветки навигатора.
Не копировать after/ вручную. Не публиковать. Юридическое согласование отсутствует.
""").encode()
            with ZipFile(output,"w",ZIP_DEFLATED,compresslevel=6) as z:
                for name,data in sorted(payload.items()):
                    z.writestr(name,data)
    with ZipFile(output) as z:
        if z.testzip() is not None or len(z.namelist())!=len(set(z.namelist())):
            raise ValueError("Invalid archive")
    print("PASS guarded delta",json.dumps({"modified":sum(x["before"] is not None for x in rows),"new":sum(x["before"] is None for x in rows),"bytes":output.stat().st_size,"sourceCommit":baseline["sourceCommit"]}))
    return output

def load_delta(z):
    m=json.loads(z.read("delta.json"))
    if m.get("mode")!="local_review_only" or m.get("productionAuthorized") is not False or m.get("stagingAuthorized") is not False or m.get("siteLayout")!="v3-under-root":
        raise ValueError("Unexpected release metadata")
    seen=set()
    expected={"delta.json","README-RU.txt"}
    for r in m["changes"]:
        rel=r["path"]
        if rel in seen or not allowed(rel):
            raise ValueError("Unsafe path "+rel)
        seen.add(rel)
        if rel.startswith("navigator/") != (r["before"] is None):
            raise ValueError("Unexpected operation "+rel)
        expected.add("after/"+rel)
        if sha(z.read("after/"+rel))!=r["after"]:
            raise ValueError("After hash mismatch "+rel)
        if r["before"] is not None:
            expected.add("before/"+rel)
            if sha(z.read("before/"+rel))!=r["before"]:
                raise ValueError("Before hash mismatch "+rel)
    if set(z.namelist())!=expected or len(z.namelist())!=len(expected):
        raise ValueError("Unexpected archive members")
    return m

def check_base(base,m,reverse=False):
    if not (base/"v3").is_dir():
        raise ValueError("Expected v3 site layout")
    if any(p.is_symlink() for p in base.rglob("*")):
        raise ValueError("Symlink in local site copy")
    inventory=sorted(p.relative_to(base).as_posix() for p in (base/"v3").rglob("index.html") if p.is_file())
    if inventory!=m["siteIndexInventory"]:
        raise ValueError("Site page inventory differs; regenerate against correct snapshot")
    if any(not (base/p).is_file() for p in m["requiredLinks"]):
        raise ValueError("Missing linked pages")
    if not reverse and (base/"navigator").exists():
        raise ValueError("Navigator destination already exists")
    for r in m["changes"]:
        rel=r["path"]
        p=base/rel
        expected=r["after"] if reverse else r["before"]
        if expected is None:
            if p.exists():
                raise ValueError("Destination collision "+rel)
        elif not p.is_file() or sha(p.read_bytes())!=expected:
            raise ValueError("Source changed "+rel)
    if reverse:
        actual={p.relative_to(base).as_posix() for p in (base/"navigator").rglob("*") if p.is_file()}
        if actual!={r["path"] for r in m["changes"] if r["before"] is None}:
            raise ValueError("Navigator contains additional files; do not remove")

def copy_review(delta,source,output,reverse=False):
    source,output=Path(source).resolve(),Path(output).resolve()
    if not source.is_dir() or output.exists() or output.is_relative_to(source) or source.is_relative_to(output):
        raise ValueError("Use a new separate output folder")
    output.parent.mkdir(parents=True,exist_ok=True)
    with ZipFile(delta) as z:
        m=load_delta(z)
        check_base(source,m,reverse)
        with TemporaryDirectory(dir=output.parent) as tmp:
            candidate=Path(tmp)/"candidate"
            shutil.copytree(source,candidate)
            check_base(candidate,m,reverse)
            for r in m["changes"]:
                p=candidate/r["path"]
                if reverse and r["before"] is None:
                    p.unlink()
                else:
                    p.parent.mkdir(parents=True,exist_ok=True)
                    p.write_bytes(z.read(("before/" if reverse else "after/")+r["path"]))
            if reverse:
                shutil.rmtree(candidate/"navigator")
            check_base(candidate,m,not reverse)
            if output.exists():
                raise ValueError("Output already exists")
            candidate.rename(output)
    print("PASS local copy",str(output),"rollback" if reverse else "apply")
    return output

def self_test(delta):
    with TemporaryDirectory() as d:
        base=Path(d)/"base"
        base.mkdir()
        shutil.copytree(ROOT/"v3",base/"v3")
        (base/"unrelated.txt").write_text("preserve me")
        def hashes(p):
            return {x.relative_to(p).as_posix():sha(x.read_bytes()) for x in p.rglob("*") if x.is_file()}
        original=hashes(base)
        integrated=copy_review(delta,base,Path(d)/"integrated")
        assert hashes(base)==original
        assert (integrated/"unrelated.txt").read_text()=="preserve me"
        with ZipFile(delta) as z:
            m=load_delta(z)
        changed={r["path"] for r in m["changes"]}
        actual=hashes(integrated)
        assert {k for k in set(original)|set(actual) if original.get(k)!=actual.get(k)}==changed
        restored=copy_review(delta,integrated,Path(d)/"restored",reverse=True)
        assert hashes(restored)==original
        # Reject changed input rather than overwrite newer site text.
        target=base/next(r["path"] for r in m["changes"] if r["before"] is not None)
        target.write_bytes(target.read_bytes()+b"\n<!-- newer site revision -->")
        before=hashes(base)
        def rejects(source,output,reverse=False):
            try:
                copy_review(delta,source,output,reverse)
            except ValueError:
                assert not output.exists()
                return
            raise AssertionError("Expected conflict rejection")
        rejects(base,Path(d)/"blocked")
        assert hashes(base)==before
        clean=Path(d)/"clean"
        shutil.copytree(ROOT/"v3",clean/"v3")
        (clean/"navigator").mkdir()
        rejects(clean,Path(d)/"collision")
        (integrated/"navigator"/"extra.txt").write_text("new file")
        rejects(integrated,Path(d)/"blocked-rollback",True)
    print("PASS delta apply, untouched input, exact changed paths, rollback and three conflict rejections")

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--out",default="navigator-staging/SalutRussie-Navigator-Delta-0.68.1.zip")
    parser.add_argument("--self-test",action="store_true")
    args=parser.parse_args()
    delta=build_delta(args.out)
    if args.self_test:
        self_test(delta)
