"""Check release completeness, German, Spanish and Chinese metadata and Telegram contacts; no network."""
import argparse
import json
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import ZipFile, ZIP_DEFLATED
from language_config import LANGUAGE_KEYS

class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.links = []
        self.title = ''
        self.inside_title = False
        self.schemas = []
        self.in_schema = False
        self.buffer = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'title':
            self.inside_title = True
        if tag == 'meta':
            key = a.get('name') or a.get('property')
            if key:
                self.meta.setdefault(key, []).append(a.get('content', ''))
        if tag == 'a' and a.get('href'):
            self.links.append(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.in_schema = True
            self.buffer = []
    def handle_endtag(self, tag):
        if tag == 'title':
            self.inside_title = False
        if tag == 'script' and self.in_schema:
            self.schemas.append(json.loads(''.join(self.buffer)))
            self.in_schema = False
    def handle_data(self, data):
        if self.inside_title:
            self.title += data
        if self.in_schema:
            self.buffer.append(data)

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root', required=True, type=Path)
    p.add_argument('--archive', required=True, type=Path)
    p.add_argument('--indexable', action='store_true', help='Package a separately requested indexable candidate; never deploy')
    args = p.parse_args()
    root = args.root.resolve()
    archive = args.archive.resolve()
    if root == archive or root in archive.parents or archive.exists():
        p.error('Archive must be new and outside the source directory')
    manifest = json.loads(Path(__file__).with_name('v3-seo-manifest.json').read_text(encoding='utf-8'))
    routes = manifest['routes']
    excluded = set(manifest['excludedFromSitemap'])
    errors = []
    counts = Counter()
    titles = Counter()
    descriptions = Counter()
    telegram = re.compile(r'https?://(?:t\.me|telegram\.me)/([A-Za-z0-9_]+)', re.I)
    for route in [''] + sorted(routes):
        path = root / route / 'index.html'
        source = path.read_text(encoding='utf-8')
        page = Page()
        page.feed(source)
        for href in page.links:
            match = telegram.search(href)
            if match and match.group(1) != 'RussiaLawLev':
                errors.append(f'{route}: unexpected Telegram link {href}')
        if not route:
            continue
        lang, suffix = route.split('/', 1)
        counts[lang] += 1
        if suffix in ('contacts/', 'consultations/'):
            channels = set()
            for href in page.links:
                target = urlsplit(href)
                if target.netloc == 't.me' and target.path == '/RussiaLawLev':
                    channels.add('telegram')
                if target.netloc == 'wa.me' and target.path == '/79685341915':
                    channels.add('whatsapp')
                if target.scheme == 'mailto' and target.path.lower() == 'salutrussie@salutrussie.ru':
                    channels.add('email')
            if channels != {'telegram', 'whatsapp', 'email'}:
                errors.append(f'{route}: missing contact channels {channels}')
        if lang in ('de', 'es', 'zh'):
            if not page.title.strip():
                errors.append(f'{route}: missing title')
            titles[(lang, page.title.strip())] += 1
            for key in ('description', 'og:title', 'og:description', 'og:type', 'og:url'):
                values = page.meta.get(key, [])
                if len(values) != 1 or not values[0].strip():
                    errors.append(f'{route}: missing or duplicate {key}')
            descriptions.update((lang, value) for value in page.meta.get('description', []))
            if suffix not in excluded and not page.schemas:
                errors.append(f'{route}: missing JSON-LD')
    for label, values in [('title', titles), ('description', descriptions)]:
        for (lang, value), count in values.items():
            if count > 1:
                errors.append(f'Duplicate {lang} {label}: {value}')
    for path in (root / 'assets').rglob('*.js'):
        for match in telegram.finditer(path.read_text(encoding='utf-8')):
            if match.group(1) != 'RussiaLawLev':
                errors.append(f'{path.name}: unexpected Telegram account {match.group(1)}')
    if counts != Counter({lang:54 for lang in LANGUAGE_KEYS}):
        errors.append(f'Unexpected language counts: {counts}')
    if len(excluded) != 3 or len(routes) - len(LANGUAGE_KEYS) * len(excluded) + 1 != 307:
        errors.append('Incorrect expected future sitemap count')
    if not (root / 'zh').is_dir():
        errors.append('Missing Chinese directory in six-language release')
    if args.indexable:
        if not (root / 'sitemap.xml').is_file():
            errors.append('Indexable candidate must contain sitemap.xml')
    elif (root / 'sitemap.xml').exists():
        errors.append('Review archive must not contain sitemap.xml')
    print(f'Routes by language: {dict(counts)}; expected future sitemap: 307; audit errors: {len(errors)}')
    for error in errors:
        print('ERROR:', error)
    if errors:
        raise SystemExit(1)
    with ZipFile(archive, 'w', ZIP_DEFLATED) as z:
        for path in sorted(root.rglob('*')):
            if path.is_file():
                z.write(path, path.relative_to(root).as_posix())
    with ZipFile(archive) as z:
        if z.testzip() is not None:
            raise ValueError('Corrupt archive')
        expected = {'index.html', 'robots.txt'} | {r + 'index.html' for r in routes}
        if args.indexable:
            expected.add('sitemap.xml')
        if not expected.issubset(z.namelist()):
            raise ValueError('Archive lacks required files')
        print(f'ZIP verified: {len(z.namelist())} files, {archive.stat().st_size} bytes; no publication')

if __name__ == '__main__':
    main()
