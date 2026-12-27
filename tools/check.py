"""Check the built site in a real browser: page errors, missing files, sideways scroll, and full-page pictures.

python3 tools/check.py [folder for pictures]        run after `npm run build`
"""
import functools
import http.server
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/aiss-sandbox-check")
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT / "out")))
threading.Thread(target=server.serve_forever, daemon=True).start()
bad = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (1440, 1024, 768, 390, 360):
        for view in ("", "inbox/", "invoices/", "ops/", "vault/"):
            name = view.strip("/") or "home"
            page = browser.new_page(viewport={"width": width, "height": 900})
            page.on("pageerror", lambda e, w=width, v=name: bad.append(f"{v} {w}: {e}"))
            page.on("response", lambda r, w=width, v=name: r.status >= 400 and bad.append(f"{v} {w}: missing {r.url}"))
            page.goto(f"http://127.0.0.1:{server.server_port}/{view}")
            page.wait_for_timeout(500)
            for y in range(0, page.evaluate("document.documentElement.scrollHeight"), 450):  # wake everything that waits to be seen
                page.evaluate(f"scrollTo(0,{y})")
                page.wait_for_timeout(120)
            over = page.evaluate("document.documentElement.scrollWidth - innerWidth")
            if over > 0:
                bad.append(f"{name} {width}: {over}px too wide")
            main = page.evaluate("document.querySelector('main').getBoundingClientRect().width")
            if main < width * 0.8:
                bad.append(f"{name} {width}: the page is only {main:.0f}px wide")
            page.wait_for_timeout(1700 if name == "home" else 100)
            page.evaluate("scrollTo(0,0)")
            page.wait_for_timeout(700)
            page.screenshot(path=str(OUT / f"{name}-{width}.png"), full_page=True)
            page.close()
    browser.close()

print("\n".join(bad) if bad else f"All clear. Pictures in {OUT}")
sys.exit(1 if bad else 0)
