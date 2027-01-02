"""Makes public/og.jpg, the 1200 x 630 picture X shows with the link. It carries the dollar figure, so run it when courses change:
npm run build && python3 tools/og.py && npm run build"""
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
    p.add_style_tag(content='.cta,.side,.find{display:none!important}#app{padding:56px 60px!important;gap:34px!important}h1{font-size:92px!important}.big{font-size:38px!important}')
    p.wait_for_timeout(300); p.screenshot(path=os.path.join(ROOT, 'public', 'og.jpg'), type='jpeg', quality=92); b.close()
print('wrote public/og.jpg')
