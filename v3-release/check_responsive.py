"""Offline browser checks on a non-indexable release, without external contact requests."""
import argparse
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
from language_config import LANGUAGE_KEYS, language_tag


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_spanish_scenarios(page, origin):
    """Exercise actual UI without contacting external services."""
    from urllib.parse import parse_qs
    from playwright.sync_api import expect

    page.goto(origin + 'es/', wait_until='load')
    opener = page.locator('main [data-sr-direct-contact]').first
    expect(opener).to_be_visible()
    opener.click()
    dialog = page.locator('dialog.sr-direct-contact')
    expect(dialog).to_be_visible()
    expect(dialog.locator('h2')).to_have_text('¿Cómo prefiere ponerse en contacto con nosotros?')
    expect(dialog.locator('a.sr-direct-contact-option')).to_have_count(3)
    assert dialog.locator('a.sr-direct-contact-option').evaluate_all(
        "(links) => links.map(a => a.getAttribute('href'))") == [
            'https://wa.me/79685341915', 'https://t.me/RussiaLawLev',
            'mailto:salutrussie@salutrussie.ru']
    dialog.locator('button.sr-direct-contact-close').click()
    expect(dialog).not_to_be_visible()
    expect(opener).to_be_focused()
    opener.click()
    page.keyboard.press('Escape')
    expect(dialog).not_to_be_visible()

    page.goto(origin + 'es/consultations/', wait_until='load')
    details = page.locator('main details.sr-contact-details')
    expect(details).to_have_count(6)
    messages = set()
    for i in range(6):
        item = details.nth(i)
        if item.get_attribute('open') is None:
            item.locator('summary').click()
        links = item.locator('a[data-analytics-event="consultation_outbound"]')
        expect(links).to_have_count(3)
        hrefs = links.evaluate_all("(links) => links.map(a => a.getAttribute('href'))")
        wa, tg, mail = map(urlsplit, hrefs)
        assert (wa.netloc, wa.path) == ('wa.me', '/79685341915')
        assert (tg.netloc, tg.path) == ('t.me', '/RussiaLawLev')
        assert (mail.scheme, mail.path) == ('mailto', 'salutrussie@salutrussie.ru')
        msg = parse_qs(wa.query)['text'][0]
        assert msg.startswith('¡Hola!') and 'Quisiera solicitar una consulta' in msg
        assert parse_qs(tg.query)['text'][0] == msg
        assert parse_qs(mail.query)['body'][0] == msg
        assert parse_qs(mail.query)['subject'][0].startswith('Consulta')
        messages.add(msg)
    assert len(messages) == 6

    page.goto(origin + 'es/contacts/', wait_until='load')
    expect(page.locator('main a.sr-contacts-card')).to_have_count(3)
    assert page.locator('main a.sr-contacts-card').evaluate_all(
        "(links) => links.map(a => a.getAttribute('href'))") == [
            'https://wa.me/79685341915', 'https://t.me/RussiaLawLev',
            'mailto:salutrussie@salutrussie.ru']

    page.goto(origin + 'es/knowledge/', wait_until='load')
    search = page.locator('#sr-search')
    visible = page.locator('.sr-result:not(.sr-hidden)')
    expect(visible).to_have_count(12)
    search.fill('Decreto 702')
    assert visible.count() > 0
    expect(visible.filter(has=page.locator('h3', has_text='RVP conforme al Decreto 702'))).to_have_count(1)
    search.fill('zzzxq-no-result-987654')
    expect(visible).to_have_count(0)
    expect(page.locator('#sr-empty')).to_be_visible()
    search.fill('')
    for topic, count in [('migration', 7), ('real-estate', 1), ('business', 4), ('investments', 0), ('all', 12)]:
        page.locator(f'[data-topic-filter="{topic}"]').click()
        expect(visible).to_have_count(count)
    for fmt, count in [('guide', 2), ('article', 10), ('all', 12)]:
        page.locator(f'[data-format-filter="{fmt}"]').click()
        expect(visible).to_have_count(count)
    page.locator('[data-topic-filter="migration"]').click()
    page.locator('[data-format-filter="guide"]').click()
    expect(visible).to_have_count(1)

    page.goto(origin + 'es/migration/rvp/', wait_until='load')
    page.locator('.lang-switch a[hreflang="en"]').click()
    page.wait_for_url(origin + 'en/migration/rvp/')
    assert page.evaluate("localStorage.getItem('salutrussie.language')") == 'en'
    page.locator('.lang-switch a[hreflang="es"]').click()
    page.wait_for_url(origin + 'es/migration/rvp/')
    assert page.evaluate("localStorage.getItem('salutrussie.language')") == 'es'
    page.goto(origin, wait_until='load')
    page.wait_for_url(origin + 'es/')
    page.goto(origin + 'fr/migration/rvp/', wait_until='load')
    assert page.url == origin + 'fr/migration/rvp/'
    return 5


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', required=True, type=Path)
    parser.add_argument('--browser', choices=['chromium', 'webkit', 'firefox'], required=True)
    parser.add_argument('--width', type=int, required=True)
    parser.add_argument('--height', type=int, required=True)
    parser.add_argument('--report', required=True, type=Path)
    args = parser.parse_args()
    manifest = json.loads(Path(__file__).with_name('v3-seo-manifest.json').read_text(encoding='utf-8'))
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=str(args.root.resolve())))
    origin = f'http://127.0.0.1:{server.server_port}/'
    threading.Thread(target=server.serve_forever, daemon=True).start()
    failures = []
    tested = 0
    functional = 0
    try:
        with sync_playwright() as p:
            browser = getattr(p, args.browser).launch()
            context = browser.new_context(viewport={'width': args.width, 'height': args.height},
                                          device_scale_factor=1, locale='es-ES', reduced_motion='reduce')
            context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            page = context.new_page()
            for route in sorted(manifest['routes']):
                errors = []
                def on_response(response):
                    if response.url.startswith(origin) and response.status >= 400:
                        errors.append(f'HTTP {response.status}: {response.url}')
                def on_error(error):
                    errors.append(f'JavaScript: {error}')
                page.on('response', on_response)
                page.on('pageerror', on_error)
                try:
                    response = page.goto(origin + route, wait_until='load', timeout=20000)
                    if response is None or response.status != 200:
                        errors.append('Page did not return HTTP 200')
                    if urlsplit(page.url).path != '/' + route:
                        errors.append(f'Unexpected navigation: {page.url}')
                    page.evaluate('document.fonts.ready')
                    result = page.evaluate("""() => {
                        const root = document.documentElement;
                        const heading = document.querySelector('h1');
                        const rect = heading?.getBoundingClientRect();
                        return {width: root.clientWidth, scroll: root.scrollWidth,
                                lang: root.lang, heading: !!rect && rect.width > 0 && rect.height > 0,
                                links: [...document.querySelectorAll('a[hreflang]')].length};
                    }""")
                    if result['scroll'] > result['width'] + 2:
                        errors.append(f"Horizontal overflow: {result['scroll']} > {result['width']}")
                        offenders = page.evaluate("""() => [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); const style = getComputedStyle(el); return r.width > 0 && r.right > document.documentElement.clientWidth + 2 && style.position !== 'fixed'; }).slice(0, 12).map(el => ({tag: el.tagName, classes: String(el.className?.baseVal ?? el.className), right: Math.round(el.getBoundingClientRect().right), text: (el.textContent || '').trim().slice(0, 100)}))""")
                        errors.append(f"Overflow candidates: {offenders}")
                    if result['lang'] != language_tag(route.split('/')[0]) or not result['heading'] or result['links'] != len(LANGUAGE_KEYS):
                        errors.append(f'Language/heading/switch issue: {result}')
                    if route in tuple(lang+'/' for lang in LANGUAGE_KEYS):
                        burger = page.locator('#burger')
                        if burger.count() == 1 and burger.is_visible():
                            burger.click()
                            if burger.get_attribute('aria-expanded') != 'true':
                                errors.append('Mobile menu does not open')
                            burger.click()
                            if burger.get_attribute('aria-expanded') != 'false':
                                errors.append('Mobile menu does not close')
                    tested += 1
                except Exception as exc:
                    errors.append(str(exc))
                finally:
                    page.remove_listener('response', on_response)
                    page.remove_listener('pageerror', on_error)
                if errors:
                    failures.append({'route': route, 'errors': errors})
            try:
                functional = check_spanish_scenarios(page, origin)
            except Exception as exc:
                failures.append({'route': 'ES functional scenarios', 'errors': [str(exc)]})
            context.close()
            # The root is a language chooser/redirect. Check its static fallback separately.
            root_context = browser.new_context(viewport={'width': args.width, 'height': args.height}, java_script_enabled=False)
            root_context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            root_page = root_context.new_page()
            root_page.goto(origin, wait_until='load', timeout=20000)
            root_links = root_page.locator('a[hreflang]').count()
            if root_links != len(LANGUAGE_KEYS):
                failures.append({'route': '/', 'errors': [f'Expected {len(LANGUAGE_KEYS)} fallback language links, got {root_links}']})
            tested += 1
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    report = {'browser': args.browser, 'viewport': [args.width, args.height], 'tested': tested,
              'expected': len(manifest['routes']) + 1, 'functional_groups': functional, 'failures': failures}
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(report, ensure_ascii=False, indent=2))
    raise SystemExit(bool(failures) or tested != report['expected'] or functional != 5)


if __name__ == '__main__':
    main()
