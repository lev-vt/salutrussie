import unittest
from schema_entities import enrich_schema
from language_config import LANGUAGE_KEYS, language_tag

BASE = 'https://example.test/site/'


class SchemaTests(unittest.TestCase):
    def test_service_identity_and_localized_page(self):
        for lang in LANGUAGE_KEYS:
            route = lang + '/migration/rvp/'
            source = {'@context': 'https://schema.org', '@graph': [
                {'@type': 'Service', 'name': lang, 'provider': {'@type': 'Organization',
                    '@id': '../../../ru/#organization', 'name': 'SalutRussie'}},
                {'@type': 'BreadcrumbList', 'itemListElement': [
                    {'@type': 'ListItem', 'position': 1, 'name': lang}]}]}
            graph = enrich_schema(source, BASE, route)['@graph']
            service, crumb, page = graph
            self.assertEqual(service['@id'], BASE + 'ru/migration/rvp/#service')
            self.assertEqual(service['provider']['@id'], BASE + 'ru/#organization')
            self.assertEqual(service['name'], lang)
            self.assertEqual(page['@id'], BASE + route + '#webpage')
            self.assertEqual(page['inLanguage'], language_tag(lang))
            self.assertEqual(page['mainEntity']['@id'], service['@id'])
            self.assertEqual(crumb['itemListElement'][-1]['item'], BASE + route)
            self.assertEqual(page['breadcrumb']['@id'], crumb['@id'])

    def test_article_preserves_attribution_and_dates(self):
        for kind, ref, target in [('Organization', '../../../../ru/#organization', 'ru/'),
                                  ('Person', '../../../../ru/about/#lev-vtiurin', 'ru/about/')]:
            source = {'@context': 'https://schema.org', '@type': 'Article', 'headline': 'Title',
                      'description': 'Description', 'inLanguage': 'de', 'dateModified': '2026-11-24',
                      'author': {'@type': kind, '@id': ref, 'name': 'Original'},
                      'publisher': {'@type': 'Organization', '@id': '../../../../ru/#organization'}}
            route = 'de/knowledge/articles/test/'
            result = enrich_schema(source, BASE, route)
            self.assertEqual(result['author']['@type'], kind)
            self.assertEqual(result['author']['name'], 'Original')
            self.assertEqual(result['author']['url'], BASE + target)
            self.assertEqual(result['publisher']['url'], BASE + 'ru/')
            self.assertEqual(result['dateModified'], source['dateModified'])
            self.assertEqual(result['headline'], source['headline'])
            self.assertEqual(result['description'], source['description'])
            self.assertEqual(result['@id'], BASE + route + '#article')
            self.assertEqual(result['mainEntityOfPage']['@id'], BASE + route + '#webpage')
            self.assertNotIn('reviewedBy', result)
            self.assertNotIn('url', source['author'])

    def test_chinese_article_page_language(self):
        source = {'@type': 'Article', 'headline': '中国语文章', 'inLanguage': 'zh-Hans', 'dateModified': '2026-11-24'}
        result = enrich_schema(source, BASE, 'zh/knowledge/articles/test/', LANGUAGE_KEYS)
        self.assertEqual(result['inLanguage'], 'zh-Hans')
        self.assertEqual(result['mainEntityOfPage']['inLanguage'], 'zh-Hans')
        self.assertEqual(result['dateModified'], source['dateModified'])

    def test_shared_entities_and_page(self):
        source = {'@graph': [{'@type': 'Organization', '@id': '../../ru/#organization', 'url': '../../de/'},
                             {'@type': 'Person', '@id': '../../ru/about/#lev-vtiurin', 'url': '../../de/about/'},
                             {'@type': 'AboutPage', 'mainEntity': {'@id': '../../ru/about/#lev-vtiurin'}}]}
        org, person, page = enrich_schema(source, BASE, 'de/about/')['@graph']
        self.assertEqual(org['url'], BASE + 'ru/')
        self.assertEqual(person['url'], BASE + 'ru/about/')
        self.assertEqual(page['mainEntity']['@id'], person['@id'])
        self.assertEqual(page['url'], BASE + 'de/about/')

    def test_idempotent_and_unknown_types(self):
        source = {'@graph': [{'@type': 'Service', 'name': 'X'}, {'@type': 'FAQPage', 'mainEntity': []}]}
        first = enrich_schema(source, BASE, 'de/migration/')
        self.assertEqual(first, enrich_schema(first, BASE, 'de/migration/'))
        self.assertEqual(first['@graph'][1], source['@graph'][1])


if __name__ == '__main__':
    unittest.main()
