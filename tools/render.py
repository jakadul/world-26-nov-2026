"""Render page/index.html to entry.png (1024x1024 PNG) with headless Chromium, and a 300 px
preview for the read-back check. Usage: python3 tools/render.py"""
import http.server, os, socketserver, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", 8781), lambda *a, **k: Quiet(*a, directory=os.path.join(ROOT, "page"), **k))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch()
        page = b.new_page(viewport={"width": 1024, "height": 1024}, device_scale_factor=1)
        page.goto("http://127.0.0.1:8781/index.html")
        page.wait_for_selector("body[data-ready='1']")
        page.wait_for_timeout(300)
        overflow = page.evaluate("""() => {
          const out = [];
          for (const el of document.querySelectorAll('.card, .also, .foot, .num, .utc, .regions span'))
            if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) out.push(el.className + ': ' + el.textContent.trim().slice(0, 50));
          const also = document.querySelector('.also').getBoundingClientRect(), foot = document.querySelector('.foot').getBoundingClientRect();
          if (also.bottom > foot.top) out.push('briefs run into the footer by ' + Math.round(also.bottom - foot.top) + ' px');
          return out;
        }""")
        page.screenshot(path=os.path.join(ROOT, "entry.png"), type="png")
        page.set_viewport_size({"width": 1024, "height": 1024})
        b.close()
    httpd.shutdown()
    for o in overflow:
        print("OVERFLOW", o)
    print("entry.png", os.path.getsize(os.path.join(ROOT, "entry.png")), "bytes")


if __name__ == "__main__":
    main()
