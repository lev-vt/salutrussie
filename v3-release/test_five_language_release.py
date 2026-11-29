"""Regression checks for the five-language release contract."""
import json
import unittest
from collections import Counter
from pathlib import Path
from prepare_seo import complete_language_switch
from schema_entities import enrich_schema

HERE = Path(__file__).resolve().parent
LANGUAGES = ('ru', 'en', 'fr', 'de', 'es')
BASE = 'https://example.test/'

class FiveLanguageReleaseTests(unittest.TestCase):
    def test_manifest(self):
        manifest = json.loads((HERE / 'v3-seo-manifest.json').read_text(encoding='utf-8'))
        routes = manifest['routes']
        self.assertEqual(len(routes), len(set(routes)))
        self.assertEqual(Counter(r.split('/')[0] for r in routes),
                         Counter({lang: 54 for lang in LANGUAGES}))
        suffixes = [{r.split('/', 1)[1] for r in routes if r.startswith(lang + '/')}
                    for lang in LANGUAGES]
        self.assertTrue(all(s == suffixes[0] for s in suffixes))
        self.assertEqual(set(manifest['excludedFromSitemap']), {'offer/', 'privacy/', 'payment/'})
        self.assertEqual(len(routes) - 5 * len(manifest['excludedFromSitemap']) + 1, 256)

    def test_switch(self):
        routes = {lang + '/migration/rvp/' for lang in LANGUAGES}
        for route in routes:
            html = complete_language_switch('<div class="lang-switch"></div>', route, routes, LANGUAGES)
            self.assertEqual(html.count('hreflang='), 5)
            self.assertEqual(html.count('aria-current="page"'), 1)
            for lang in LANGUAGES:
                self.assertIn('href="../../../' + lang + '/migration/rvp/"', html)
            self.assertNotIn('hreflang="zh', html)

    def test_shared_website_languages(self):
        source = {'@type': 'WebSite', '@id': '../ru/#website', 'inLanguage': ['ru', 'en', 'fr', 'de']}
        result = enrich_schema(source, BASE, 'es/', LANGUAGES)
        self.assertEqual(result['inLanguage'], list(LANGUAGES))
        self.assertEqual(result['url'], BASE)
        self.assertNotIn('es', source['inLanguage'])

    def test_root_and_source_routes(self):
        source = HERE.parent / 'v3'
        manifest = json.loads((HERE / 'v3-seo-manifest.json').read_text(encoding='utf-8'))
        for route in manifest['routes']:
            self.assertTrue((source / route / 'index.html').is_file(), route)
        root = (source / 'index.html').read_text(encoding='utf-8')
        self.assertIn("supported=['ru','en','fr','de','es']", root)
        self.assertIn('href="es/" lang="es" hreflang="es"', root)
        self.assertIn('content="noindex,nofollow"', root)

if __name__ == '__main__':
    unittest.main()
