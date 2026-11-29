"""Offline browser checks on a non-indexable release, without external contact requests."""
import argparse
import functools
import json
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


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
                    if result['lang'] != route.split('/')[0] or not result['heading'] or result['links'] != 5:
                        errors.append(f'Language/heading/switch issue: {result}')
                    if route in ('ru/', 'en/', 'fr/', 'de/', 'es/'):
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
            context.close()
            # The root is a language chooser/redirect. Check its static fallback separately.
            root_context = browser.new_context(viewport={'width': args.width, 'height': args.height}, java_script_enabled=False)
            root_context.route('**/*', lambda route: route.continue_() if route.request.url.startswith(origin) else route.abort())
            root_page = root_context.new_page()
            root_page.goto(origin, wait_until='load', timeout=20000)
            root_links = root_page.locator('a[hreflang]').count()
            if root_links != 5:
                failures.append({'route': '/', 'errors': [f'Expected 5 fallback language links, got {root_links}']})
            tested += 1
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    report = {'browser': args.browser, 'viewport': [args.width, args.height], 'tested': tested,
              'expected': len(manifest['routes']) + 1, 'failures': failures}
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(report, ensure_ascii=False, indent=2))
    raise SystemExit(bool(failures) or tested != report['expected'])


if __name__ == '__main__':
    main()
