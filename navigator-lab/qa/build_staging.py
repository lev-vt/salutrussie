#!/usr/bin/env python3
"""Build a local-only, non-production staging ZIP from a checked-out revision."""
from pathlib import Path, PurePosixPath
from zipfile import ZipFile, ZIP_DEFLATED
import argparse, json, hashlib, subprocess

ROOT = Path(__file__).resolve().parents[2]
RUNTIME = [
  "navigator-lab/commerce/service-data.js",
  "navigator-lab/commerce/service-engine.js",
  "navigator-lab/goals.js",
  "navigator-lab/guide/document-advice.js",
  "navigator-lab/guide/guide-engine.js",
  "navigator-lab/guide/guide-i18n.js",
  "navigator-lab/guide/preview-ui.js",
  "navigator-lab/guide/preview.html",
  "navigator-lab/guide/sample-data.js",
  "navigator-lab/i18n/de.js",
  "navigator-lab/i18n/es.js",
  "navigator-lab/i18n/fr.js",
  "navigator-lab/i18n/i18n.js",
  "navigator-lab/i18n/zh.js",
  "navigator-lab/index.html",
  "navigator-lab/privacy/notice-de.html",
  "navigator-lab/privacy/notice-es.html",
  "navigator-lab/privacy/notice-fr.html",
  "navigator-lab/privacy/notice-ru.html",
  "navigator-lab/privacy/notice-zh.html",
  "navigator-lab/privacy/notice.html",
  "navigator-lab/privacy/privacy-guard.js",
  "navigator-lab/questions/answer-reuse.js",
  "navigator-lab/questions/card-view.js",
  "navigator-lab/questions/material-data.js",
  "navigator-lab/questions/materials-engine.js",
  "navigator-lab/questions/question-data.js",
  "navigator-lab/questions/question-engine.js",
  "navigator-lab/questions/question-ui.js",
  "navigator-lab/questions/result-view.js",
  "navigator-lab/questions/roadmap-engine.js",
  "navigator-lab/questions/route-data.js",
  "navigator-lab/questions/route-engine.js"
]
LINK_TARGETS = [
  "v3/de/business/company-registration/index.html",
  "v3/de/business/index.html",
  "v3/de/consultations/index.html",
  "v3/de/for-business/employers/index.html",
  "v3/de/investments/index.html",
  "v3/de/investments/legal-due-diligence/index.html",
  "v3/de/knowledge/articles/foreign-citizen-register-ip/index.html",
  "v3/de/knowledge/articles/how-to-choose-residence/index.html",
  "v3/de/knowledge/articles/hqs-dismissal-visa/index.html",
  "v3/de/knowledge/articles/registration-foreigner-landlord/index.html",
  "v3/de/knowledge/articles/rvp-shared-values-702/index.html",
  "v3/de/knowledge/articles/starting-a-business/index.html",
  "v3/de/knowledge/articles/visa-expires-after-rvp-vnzh-filing/index.html",
  "v3/de/knowledge/articles/vnzh-annual-notification-2027/index.html",
  "v3/de/knowledge/articles/vnzh-red-diploma/index.html",
  "v3/de/legal/document-preparation/index.html",
  "v3/de/migration/citizenship/index.html",
  "v3/de/migration/decree-702/index.html",
  "v3/de/migration/disputes/index.html",
  "v3/de/migration/family/index.html",
  "v3/de/migration/rvp/index.html",
  "v3/de/migration/students/index.html",
  "v3/de/migration/visas/index.html",
  "v3/de/migration/vnzh/index.html",
  "v3/de/real-estate/buy/index.html",
  "v3/de/relocation/administrative-procedures/index.html",
  "v3/en/business/company-registration/index.html",
  "v3/en/business/index.html",
  "v3/en/consultations/index.html",
  "v3/en/for-business/employers/index.html",
  "v3/en/investments/index.html",
  "v3/en/investments/legal-due-diligence/index.html",
  "v3/en/knowledge/articles/foreign-citizen-register-ip/index.html",
  "v3/en/knowledge/articles/how-to-choose-residence/index.html",
  "v3/en/knowledge/articles/hqs-dismissal-visa/index.html",
  "v3/en/knowledge/articles/registration-foreigner-landlord/index.html",
  "v3/en/knowledge/articles/rvp-shared-values-702/index.html",
  "v3/en/knowledge/articles/starting-a-business/index.html",
  "v3/en/knowledge/articles/visa-expires-after-rvp-vnzh-filing/index.html",
  "v3/en/knowledge/articles/vnzh-annual-notification-2027/index.html",
  "v3/en/knowledge/articles/vnzh-red-diploma/index.html",
  "v3/en/legal/document-preparation/index.html",
  "v3/en/migration/citizenship/index.html",
  "v3/en/migration/decree-702/index.html",
  "v3/en/migration/disputes/index.html",
  "v3/en/migration/family/index.html",
  "v3/en/migration/rvp/index.html",
  "v3/en/migration/students/index.html",
  "v3/en/migration/visas/index.html",
  "v3/en/migration/vnzh/index.html",
  "v3/en/real-estate/buy/index.html",
  "v3/en/relocation/administrative-procedures/index.html",
  "v3/es/business/company-registration/index.html",
  "v3/es/business/index.html",
  "v3/es/consultations/index.html",
  "v3/es/for-business/employers/index.html",
  "v3/es/investments/index.html",
  "v3/es/investments/legal-due-diligence/index.html",
  "v3/es/knowledge/articles/foreign-citizen-register-ip/index.html",
  "v3/es/knowledge/articles/how-to-choose-residence/index.html",
  "v3/es/knowledge/articles/hqs-dismissal-visa/index.html",
  "v3/es/knowledge/articles/registration-foreigner-landlord/index.html",
  "v3/es/knowledge/articles/rvp-shared-values-702/index.html",
  "v3/es/knowledge/articles/starting-a-business/index.html",
  "v3/es/knowledge/articles/visa-expires-after-rvp-vnzh-filing/index.html",
  "v3/es/knowledge/articles/vnzh-annual-notification-2027/index.html",
  "v3/es/knowledge/articles/vnzh-red-diploma/index.html",
  "v3/es/legal/document-preparation/index.html",
  "v3/es/migration/citizenship/index.html",
  "v3/es/migration/decree-702/index.html",
  "v3/es/migration/disputes/index.html",
  "v3/es/migration/family/index.html",
  "v3/es/migration/rvp/index.html",
  "v3/es/migration/students/index.html",
  "v3/es/migration/visas/index.html",
  "v3/es/migration/vnzh/index.html",
  "v3/es/real-estate/buy/index.html",
  "v3/es/relocation/administrative-procedures/index.html",
  "v3/fr/business/company-registration/index.html",
  "v3/fr/business/index.html",
  "v3/fr/consultations/index.html",
  "v3/fr/for-business/employers/index.html",
  "v3/fr/investments/index.html",
  "v3/fr/investments/legal-due-diligence/index.html",
  "v3/fr/knowledge/articles/foreign-citizen-register-ip/index.html",
  "v3/fr/knowledge/articles/how-to-choose-residence/index.html",
  "v3/fr/knowledge/articles/hqs-dismissal-visa/index.html",
  "v3/fr/knowledge/articles/registration-foreigner-landlord/index.html",
  "v3/fr/knowledge/articles/rvp-shared-values-702/index.html",
  "v3/fr/knowledge/articles/starting-a-business/index.html",
  "v3/fr/knowledge/articles/visa-expires-after-rvp-vnzh-filing/index.html",
  "v3/fr/knowledge/articles/vnzh-annual-notification-2027/index.html",
  "v3/fr/knowledge/articles/vnzh-red-diploma/index.html",
  "v3/fr/legal/document-preparation/index.html",
  "v3/fr/migration/citizenship/index.html",
  "v3/fr/migration/decree-702/index.html",
  "v3/fr/migration/disputes/index.html",
  "v3/fr/migration/family/index.html",
  "v3/fr/migration/rvp/index.html",
  "v3/fr/migration/students/index.html",
  "v3/fr/migration/visas/index.html",
  "v3/fr/migration/vnzh/index.html",
  "v3/fr/real-estate/buy/index.html",
  "v3/fr/relocation/administrative-procedures/index.html",
  "v3/ru/business/company-registration/index.html",
  "v3/ru/business/index.html",
  "v3/ru/consultations/index.html",
  "v3/ru/for-business/employers/index.html",
  "v3/ru/investments/index.html",
  "v3/ru/investments/legal-due-diligence/index.html",
  "v3/ru/knowledge/articles/foreign-citizen-register-ip/index.html",
  "v3/ru/knowledge/articles/how-to-choose-residence/index.html",
  "v3/ru/knowledge/articles/hqs-dismissal-visa/index.html",
  "v3/ru/knowledge/articles/registration-foreigner-landlord/index.html",
  "v3/ru/knowledge/articles/rvp-shared-values-702/index.html",
  "v3/ru/knowledge/articles/starting-a-business/index.html",
  "v3/ru/knowledge/articles/visa-expires-after-rvp-vnzh-filing/index.html",
  "v3/ru/knowledge/articles/vnzh-annual-notification-2027/index.html",
  "v3/ru/knowledge/articles/vnzh-red-diploma/index.html",
  "v3/ru/legal/document-preparation/index.html",
  "v3/ru/migration/citizenship/index.html",
  "v3/ru/migration/decree-702/index.html",
  "v3/ru/migration/disputes/index.html",
  "v3/ru/migration/family/index.html",
  "v3/ru/migration/rvp/index.html",
  "v3/ru/migration/students/index.html",
  "v3/ru/migration/visas/index.html",
  "v3/ru/migration/vnzh/index.html",
  "v3/ru/real-estate/buy/index.html",
  "v3/ru/relocation/administrative-procedures/index.html"
]
START = "#!/usr/bin/env python3\n\"\"\"Local-only review server; stop with Control-C.\"\"\"\nfrom http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler\nfrom pathlib import Path\nfrom functools import partial\nfrom urllib.parse import urlsplit\nimport webbrowser\n\nROOT = Path(__file__).resolve().parent\nPORT = 8765\nURL = f\"http://127.0.0.1:{PORT}/navigator-lab/index.html?lang=ru\"\nCSP = \"default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'; worker-src 'none'; frame-ancestors 'none'\"\n\nclass Handler(SimpleHTTPRequestHandler):\n    def end_headers(self):\n        self.send_header(\"Referrer-Policy\", \"no-referrer\")\n        self.send_header(\"X-Content-Type-Options\", \"nosniff\")\n        self.send_header(\"Cache-Control\", \"no-store\")\n        self.send_header(\"Permissions-Policy\", \"camera=(), microphone=(), geolocation=()\")\n        if urlsplit(self.path).path.startswith(\"/navigator-lab/\"):\n            self.send_header(\"Content-Security-Policy\", CSP)\n        super().end_headers()\n\n    def list_directory(self, path):\n        self.send_error(403)\n        return None\n\n    def log_message(self, fmt, *args):\n        pass  # No persistent request logs for the local demo.\n\nif __name__ == \"__main__\":\n    with ThreadingHTTPServer((\"127.0.0.1\", PORT), partial(Handler, directory=str(ROOT))) as httpd:\n        print(\"Open:\", URL, flush=True)\n        print(\"Local review only. Stop with Ctrl+C.\", flush=True)\n        webbrowser.open(URL)\n        httpd.serve_forever()\n"
README = "# SalutRussie — локальная демонстрация миграционного навигатора 0.64\n\nЭто отдельная тестовая сборка, не опубликованный продукт. Используйте вымышленные данные. Юридическое согласование не завершено.\n\n## Mac\n1. Распакуйте ZIP.\n2. Откройте Терминал. Введите `cd ` (с пробелом), перетащите распакованную папку в Терминал и нажмите Enter.\n3. Выполните `python3 start.py`. Нужен Python 3. Браузер откроет русскую версию по адресу http://127.0.0.1:8765/navigator-lab/index.html?lang=ru.\n4. Для остановки нажмите Control-C в Терминале.\n\nНе загружайте этот архив на публичный хостинг. Сервер слушает только 127.0.0.1. Другие страницы сайта в папке v3 — исходный снимок для проверки ссылок, а не новая версия сайта. При переходе на Telegram или внешние страницы могут возникнуть внешние запросы. Анкета не отправляет ответы. Китайские ссылки ведут на английские материалы с соответствующей пометкой. Платёжный модуль не включён. Гайд — синтетический образец для просмотра и печати, не индивидуальный платный PDF.\n"
VERSION = "0.64"
PREFIX = "SalutRussie-Navigator-0.64/"

def build(output):
    output = Path(output).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    required = RUNTIME + LINK_TARGETS
    for p in required:
        if not (ROOT / p).is_file():
            raise FileNotFoundError(p)
    v3 = sorted(p for p in (ROOT / "v3").rglob("*") if p.is_file())
    included = [ROOT / p for p in RUNTIME] + v3
    if any(p.is_symlink() for p in included):
        raise ValueError("Symlinks not allowed")
    revision = subprocess.check_output(["git","rev-parse","HEAD"], cwd=ROOT, text=True).strip()
    manifest = {"version": VERSION, "sourceCommit": revision, "productionAuthorized": False,
                "mode": "local_synthetic_review", "files": {}}
    with ZipFile(output, "w", compression=ZIP_DEFLATED, compresslevel=6) as z:
        for p in included:
            rel = p.relative_to(ROOT).as_posix()
            data = p.read_bytes()
            z.writestr(PREFIX + rel, data)
            manifest["files"][rel] = hashlib.sha256(data).hexdigest()
        for rel, data in [("start.py",START.encode("utf-8")),("START-HERE-RU.md",README.encode("utf-8"))]:
            z.writestr(PREFIX + rel, data)
            manifest["files"][rel] = hashlib.sha256(data).hexdigest()
        z.writestr(PREFIX+"manifest.json",json.dumps(manifest,ensure_ascii=False,indent=2))
    with ZipFile(output) as z:
        assert z.testzip() is None
        assert set(z.namelist()) == {PREFIX+p for p in manifest["files"]} | {PREFIX+"manifest.json"}
        for p, digest in manifest["files"].items():
            assert hashlib.sha256(z.read(PREFIX+p)).hexdigest() == digest
        assert not any(n.startswith(PREFIX+"navigator-lab/") and (".test." in n or "/qa/" in n or "payment-lab" in n or "/legal/" in n) for n in z.namelist())
    print(f"PASS staging ZIP: {len(manifest['files'])} files; {len(RUNTIME)} navigator runtime files; {len(LINK_TARGETS)} distinct linked site destinations; revision {revision}; {output.stat().st_size} bytes")
    return output

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", default="navigator-staging/SalutRussie-Navigator-0.64.zip")
    args = parser.parse_args()
    build(args.out)
