"""Consistent identities for the existing multilingual JSON-LD at release time."""
from urllib.parse import urljoin
from language_config import language_tag


def enrich_schema(data, base, route, languages=None):
    """Keep editorial claims intact; change only machine-readable relationships."""
    canonical = urljoin(base, route)
    key, suffix = route.split('/', 1)
    lang = language_tag(key)
    org_id = urljoin(base, 'ru/#organization')
    person_id = urljoin(base, 'ru/about/#lev-vtiurin')
    website_id = urljoin(base, 'ru/#website')
    page_id = canonical + '#webpage'

    def walk(node):
        if isinstance(node, list):
            return [walk(value) for value in node]
        if not isinstance(node, dict):
            return node
        result = {key: (urljoin(canonical, value) if key in ('@id', 'url', 'image', 'item')
                        and isinstance(value, str) else walk(value)) for key, value in node.items()}
        identity = result.get('@id')
        if identity == org_id and result.get('@type') == 'Organization':
            result['url'] = urljoin(base, 'ru/')
        elif identity == person_id and result.get('@type') == 'Person':
            result['url'] = urljoin(base, 'ru/about/')
        elif identity == website_id and result.get('@type') == 'WebSite':
            result['url'] = base
            if languages is not None:
                result['inLanguage'] = [language_tag(key) for key in languages]
        kind = result.get('@type')
        if kind == 'Article':
            result['@id'] = canonical + '#article'
            result['url'] = canonical
            result['mainEntityOfPage'] = {'@type': 'WebPage', '@id': page_id, 'url': canonical,
                                          'inLanguage': lang, 'isPartOf': {'@id': website_id}}
            for role in ('author', 'publisher'):
                entity = result.get(role)
                if isinstance(entity, dict):
                    if entity.get('@id') == org_id:
                        entity['url'] = urljoin(base, 'ru/')
                    elif entity.get('@id') == person_id:
                        entity['url'] = urljoin(base, 'ru/about/')
        elif kind == 'Service':
            result['@id'] = urljoin(base, 'ru/' + suffix) + '#service'
            result['url'] = urljoin(base, 'ru/' + suffix)
            result['mainEntityOfPage'] = {'@id': page_id}
        elif kind in ('WebPage', 'AboutPage', 'ContactPage', 'CollectionPage'):
            result.setdefault('@id', page_id)
            result.setdefault('url', canonical)
            result.setdefault('inLanguage', lang)
            result.setdefault('isPartOf', {'@id': website_id})
        elif kind == 'BreadcrumbList':
            result.setdefault('@id', canonical + '#breadcrumb')
            items = result.get('itemListElement', [])
            if items and isinstance(items[-1], dict):
                items[-1].setdefault('item', canonical)
        return result

    result = walk(data)
    if isinstance(result, dict) and isinstance(result.get('@graph'), list):
        nodes = result['@graph']
        services = [n for n in nodes if isinstance(n, dict) and n.get('@type') == 'Service']
        pages = [n for n in nodes if isinstance(n, dict) and n.get('@id') == page_id]
        if len(services) == 1 and not pages:
            page = {'@type': 'WebPage', '@id': page_id, 'url': canonical,
                    'inLanguage': lang, 'isPartOf': {'@id': website_id},
                    'mainEntity': {'@id': services[0]['@id']}}
            if any(isinstance(n, dict) and n.get('@type') == 'BreadcrumbList' for n in nodes):
                page['breadcrumb'] = {'@id': canonical + '#breadcrumb'}
            nodes.append(page)
    return result
