"""Browser smoke tests against a local static copy; never contact production."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import unittest
import json
import os
import re

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class PagesHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            content = (ROOT / "404.html").read_bytes()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(content)
        else:
            super().send_error(code, message, explain)


class BrowserSmoke(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(
            ("127.0.0.1", 0), partial(PagesHandler, directory=str(ROOT))
        )
        cls.thread = Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.base = f"http://127.0.0.1:{cls.server.server_port}"
        cls.playwright = sync_playwright().start()
        cls.addClassCleanup(cls.playwright.stop)
        cls.browser = cls.playwright.chromium.launch()
        cls.addClassCleanup(cls.browser.close)

    def open_page(self, width=1280, height=800, reduced="no-preference",
                  javascript=True, path="/", status=200):
        context = self.browser.new_context(
            viewport={"width": width, "height": height},
            reduced_motion=reduced,
            java_script_enabled=javascript,
        )
        self.addCleanup(context.close)
        page = context.new_page()
        page.set_default_timeout(15000)
        errors, failed, external = [], [], []

        def guard(route):
            if route.request.url.startswith(self.base + "/"):
                route.continue_()
            else:
                external.append(route.request.url)
                route.abort()

        page.route("**/*", guard)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda response: failed.append(
            f"{response.status} {response.url}"
        ) if response.url.startswith(self.base + "/") and response.status >= 400
            and not (status == 404 and response.url == self.base + path) else None)
        page.on("requestfailed", lambda request: failed.append(
            f"request failed: {request.url}"
        ) if request.url.startswith(self.base + "/") else None)

        def check_errors():
            self.assertEqual(errors, [], "Uncaught page errors")
            self.assertEqual(failed, [], "Failed local asset requests")
            self.assertEqual(external, [], "Unexpected external requests")

        self.addCleanup(check_errors)
        response = page.goto(self.base + path, wait_until="load")
        self.assertIsNotNone(response)
        self.assertEqual(response.status, status)
        return page

    def assert_no_horizontal_overflow(self, page):
        self.assertTrue(page.evaluate(
            "document.documentElement.scrollWidth <= innerWidth + 1"
        ))

    def assert_section_clear(self, page, selector):
        expect(page.locator(selector)).to_be_focused(timeout=15000)
        geometry = page.evaluate("""selector => ({
            target: document.querySelector(selector).getBoundingClientRect().top,
            nav: Math.max(
                document.querySelector('.navbar').getBoundingClientRect().bottom,
                document.querySelector('.navbar-brand').getBoundingClientRect().bottom
            )
        })""", selector)
        self.assertGreaterEqual(geometry["target"] + 2, geometry["nav"], geometry)

    def test_desktop_navigation_and_rotation(self):
        page = self.open_page()
        expect(page.get_by_role("heading", level=1)).to_have_count(1)
        expect(page.locator("#ts-hero .hero-rotation-ready")).to_be_visible(timeout=20000)
        page.wait_for_function(
            "document.querySelector('.ts-title-rotate .active')?.textContent !== 'Engineer'",
            timeout=15000
        )
        self.assert_no_horizontal_overflow(page)
        page.get_by_role("link", name="About", exact=True).click()
        self.assert_section_clear(page, "#about-me")
        expect(page.get_by_role("heading", name="About Me")).to_be_visible()

    def test_mobile_menu_and_longest_title(self):
        page = self.open_page(width=360, height=740)
        page.wait_for_function(
            "document.querySelector('.ts-title-rotate .active')?.textContent === 'Technology Professional'",
            timeout=25000
        )
        self.assert_no_horizontal_overflow(page)
        geometry = page.evaluate("""() => ({
            title: document.querySelector('.ts-title-rotate .active').getBoundingClientRect().right,
            column: document.querySelector('#ts-hero .col-md-8').getBoundingClientRect().right
        })""")
        self.assertLessEqual(geometry["title"], geometry["column"] + 1, geometry)
        toggle = page.get_by_role("button", name="Toggle navigation")
        toggle.click()
        expect(toggle).to_have_attribute("aria-expanded", "true")
        page.get_by_role("link", name="About", exact=True).click()
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(page.locator("#navbarNavAltMarkup")).to_be_hidden()
        self.assert_section_clear(page, "#about-me")

    def test_short_landscape_and_reduced_motion(self):
        page = self.open_page(width=740, height=360, reduced="reduce")
        title = page.locator(".ts-title-rotate span").first
        expect(title).to_be_visible()
        expect(title).to_have_text("Engineer")
        expect(page.locator("#ts-hero .hero-rotation-ready")).to_have_count(0)
        geometry = page.evaluate("""() => ({
            heroHeight: document.querySelector('#ts-hero').getBoundingClientRect().height,
            titleBottom: document.querySelector('.ts-title-rotate span').getBoundingClientRect().bottom,
            exploreTop: document.querySelector('a[aria-label="Explore"]').getBoundingClientRect().top,
            innerHeight
        })""")
        self.assertGreaterEqual(geometry["heroHeight"] + 1, geometry["innerHeight"])
        self.assertLessEqual(geometry["titleBottom"], geometry["exploreTop"] + 1)
        self.assert_no_horizontal_overflow(page)

    def test_no_javascript_fallback(self):
        page = self.open_page(javascript=False)
        expect(page.locator(".ts-title-rotate span").first).to_be_visible()
        self.assertEqual(page.locator(".ts-title-rotate span").first.inner_text(), "Engineer")
        page.get_by_role("link", name="About", exact=True).click()
        expect(page).to_have_url(self.base + "/#about-me")
        expect(page.get_by_role("heading", name="About Me")).to_be_visible()

    def test_accessibility_audit(self):
        script = os.environ.get("AXE_SCRIPT")
        self.assertTrue(script and Path(script).is_file(),
                        "Set AXE_SCRIPT to the pinned axe-core script")
        reports = {}
        for name, width, height, path, status in (
            ("desktop", 1280, 800, "/", 200),
            ("mobile", 360, 740, "/", 200),
            ("mobile-expanded", 360, 740, "/", 200),
            ("not-found", 360, 740, "/__axe_missing__", 404),
        ):
            page = self.open_page(width=width, height=height, reduced="reduce",
                                  path=path, status=status)
            if name == "mobile-expanded":
                page.get_by_role("button", name="Toggle navigation").click()
                expect(page.locator("#navbarNavAltMarkup")).to_have_class(
                    re.compile(r"\\bshow\\b"))
            page.add_script_tag(path=script)
            result = page.evaluate("""async () => await axe.run(document, {
                runOnly: {type: 'tag', values: [
                    'wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'
                ]}
            })""")
            reports[name] = {key: result[key] for key in
                             ("violations", "incomplete", "passes")}
        print("Accessibility audit report:", json.dumps(reports), flush=True)
        blocking = [(name, item["id"], item["impact"],
                     [node["target"] for node in item["nodes"]])
                    for name, report in reports.items()
                    for item in report["violations"]
                    if item["impact"] in ("critical", "serious")]
        self.assertEqual(blocking, [], "Blocking accessibility violations")

    def test_custom_404(self):
        page = self.open_page(path="/__browser_smoke_missing__", status=404)
        expect(page.get_by_role("heading", name="Page not found")).to_be_visible()
        expect(page.locator('meta[name="robots"]')).to_have_attribute("content", "noindex")
        page.get_by_role("link", name="Return to the portfolio").click()
        expect(page.get_by_role("heading", level=1)).to_have_text(
            "Binesh Ellupurayil Balachandran"
        )


if __name__ == "__main__":
    unittest.main(verbosity=2)
