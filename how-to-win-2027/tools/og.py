"""Makes public/og.jpg, the 1200 x 630 picture X shows with the link. Run after `npm run build` whenever the numbers change,
then build again so the new picture is copied into dist:  python3 tools/og.py && npm run build"""
import os, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=os.path.join(ROOT, 'dist'))); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
    p = b.new_context(viewport={'width': 1200, 'height': 630}, device_scale_factor=1, reduced_motion='reduce').new_page()
    p.goto('http://127.0.0.1:%d/' % srv.server_address[1]); p.wait_for_timeout(1200)
    p.add_style_tag(content='.top,.panel,.crumb,.tip,.hand{display:none!important}.title .sub{font-size:46px!important;transform:translateY(12px)}.strike{transform:translateY(4px);stroke-width:4.5px!important}.now{font-size:66px!important}.stage{inset:0!important}')
    p.evaluate("() => { document.querySelector('.map').setAttribute('viewBox', '0 30 1600 840'); __sm.pen(); }"); p.wait_for_timeout(400)
    p.screenshot(path=os.path.join(ROOT, 'public', 'og.jpg'), type='jpeg', quality=90); b.close()
print('wrote public/og.jpg')
