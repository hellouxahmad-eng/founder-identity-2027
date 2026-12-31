"""
Browser QA and exports for Founder Identity 2027. Serves the built site (dist/), drives it in Chrome with
Playwright and writes the PNG deliverables.
  python3 tools/qa.py export     cards, social image, icons, screenshots, gallery
  python3 tools/qa.py test       every flow and layout check, prints a pass or fail line for each
Needs: npm run build first, pip install playwright pillow, and Chrome or Chromium.
"""
import sys, os, base64, json, itertools, threading, http.server, socketserver, functools, shutil, io
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); DIST = os.environ.get('FI_DIST') or os.path.join(ROOT, 'dist'); OUT = os.path.join(ROOT, 'exports')
IDS = ['visionary', 'architect', 'perfectionist', 'rebel', 'operator', 'explorer', 'storyteller', 'builder']
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=DIST)); threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = 'http://127.0.0.1:%d/' % srv.server_address[1]
chrome = shutil.which('google-chrome') or shutil.which('chromium') or shutil.which('chromium-browser')
def save(data_url, path):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'wb').write(base64.b64decode(data_url.split(',', 1)[1]))
def answers_for(page):
    """One answer set per identity, found by asking the page's own scoring function."""
    found = {}
    for combo in itertools.product(range(4), repeat=6):
        r = page.evaluate('a => window.__fi.score(a).id', list(combo)); found.setdefault(r, list(combo))
        if len(found) == 8: break
    return found
def seed(page, a, stage='result'):
    page.evaluate('([a,s]) => localStorage.setItem("founder-identity-2027", JSON.stringify({stage:s,q:Math.min(a.length,5),a:a,link:"",followed:true}))', [a, stage]); page.reload(); page.wait_for_timeout(900)

def export(b):
    pg = b.new_page(viewport={'width': 1440, 'height': 900}); pg.goto(BASE); pg.wait_for_timeout(1200)
    for i in IDS:
        for f in ('square', 'portrait'): save(pg.evaluate('([i,f]) => window.__fi.card(i,f)', [i, f]), os.path.join(OUT, 'cards-' + f, 'founder-identity-2027-%s-%s.png' % (i, f)))
    save(pg.evaluate('window.__fi.og()'), os.path.join(ROOT, 'public', 'og.png')); save(pg.evaluate('window.__fi.icon(180)'), os.path.join(ROOT, 'public', 'apple-touch-icon.png'))
    if not os.path.exists(os.path.join(ROOT, 'public', 'creator.jpg')): save(pg.evaluate('window.__fi.avatar()'), os.path.join(ROOT, 'public', 'creator.jpg'))   # placeholder initial, never overwrites a real photo
    combos = answers_for(pg); pg.close()
    for name, w, h, mob in [('desktop', 1440, 900, False), ('mobile', 390, 844, True)]:
        pg = b.new_page(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=mob, has_touch=mob); pg.goto(BASE); pg.wait_for_timeout(2600)
        d = os.path.join(OUT, 'screenshots-' + name); os.makedirs(d, exist_ok=True)
        pg.screenshot(path=os.path.join(d, '01-opening.png'))
        seed(pg, [0, 1], 'quiz'); pg.screenshot(path=os.path.join(d, '02-question.png'))
        seed(pg, combos['storyteller'], 'gate'); pg.screenshot(path=os.path.join(d, '03-before-the-reveal.png'), full_page=mob)
        for n, i in enumerate(['storyteller', 'rebel', 'architect']):
            seed(pg, combos[i]); pg.wait_for_timeout(500); pg.screenshot(path=os.path.join(d, '0%d-result-%s.png' % (4 + n, i)), full_page=mob)
        pg.close()
    from PIL import Image
    for f, cols, cw, ch in [('square', 4, 600, 600), ('portrait', 4, 600, 750)]:
        g = 28; sheet = Image.new('RGB', (cols * cw + (cols + 1) * g, 2 * ch + 3 * g), '#0c0c0e')
        for n, i in enumerate(IDS): sheet.paste(Image.open(os.path.join(OUT, 'cards-' + f, 'founder-identity-2027-%s-%s.png' % (i, f))).convert('RGB').resize((cw, ch), Image.LANCZOS), (g + (n % cols) * (cw + g), g + (n // cols) * (ch + g)))
        sheet.save(os.path.join(OUT, 'gallery-eight-identities-%s.png' % f))
    print('exported to', OUT)

def test(b):
    res = []; ok = lambda name, cond, note='': (res.append(bool(cond)), print(('PASS  ' if cond else 'FAIL  ') + name + ('  ' + str(note) if note else '')))
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True, permissions=['clipboard-read', 'clipboard-write']); pg = ctx.new_page(); errs = []
    pg.on('console', lambda m: m.type == 'error' and errs.append(m.text)); pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e))); pg.on('requestfailed', lambda r: errs.append('REQ ' + r.url))
    pg.goto(BASE); pg.wait_for_timeout(1500)
    dist = {}
    for combo in itertools.product(range(4), repeat=6): r = pg.evaluate('a => window.__fi.score(a).id', list(combo)); dist[r] = dist.get(r, 0) + 1
    ok('all eight identities reachable', len(dist) == 8, {k: round(v / 40.96, 1) for k, v in dist.items()})
    ok('tie break is stable', all(pg.evaluate('a => window.__fi.score(a).id', [0, 1, 2, 3, 0, 1]) == pg.evaluate('a => window.__fi.score(a).id', [0, 1, 2, 3, 0, 1]) for _ in range(3)))
    ok('fonts loaded', pg.evaluate('["400 20px \\"Instrument Serif\\"","900 20px \\"Archivo Wide\\"","700 20px \\"Archivo Narrow\\"","400 20px \\"Host Grotesk\\"","400 20px \\"Space Mono\\""].every(f => document.fonts.check(f))'))
    ok('wide and narrow faces differ', pg.evaluate('(()=>{const g=document.createElement("canvas").getContext("2d");g.font="900 100px \\"Archivo Wide\\"";const a=g.measureText("Builder").width;g.font="900 100px \\"Archivo Narrow\\"";return a/g.measureText("Builder").width})()') > 1.5)
    pg.click('[data-start]'); pg.wait_for_timeout(900)
    ok('quiz opens on question 1', pg.inner_text('.qtext').startswith('You have a completely free Monday'))
    pg.keyboard.press('a'); pg.wait_for_timeout(1300); ok('keyboard A answers and advances', pg.inner_text('.mono').startswith('2 of 6'))
    pg.keyboard.press('Backspace'); pg.wait_for_timeout(1000); ok('back navigation returns to question 1 with the answer kept', pg.inner_text('.mono').startswith('1 of 6') and pg.get_attribute('.opt.on', 'data-k') == '0')
    pg.keyboard.press('ArrowDown'); ok('arrow keys move focus through answers', pg.evaluate('document.activeElement.classList.contains("opt")'))
    for k in ['1', '4', '4', '1', '1']: pg.keyboard.press(k); pg.wait_for_timeout(1250)
    pg.reload(); pg.wait_for_timeout(1000); ok('progress survives a refresh', pg.inner_text('.mono').startswith('6 of 6'))
    pg.keyboard.press('c'); pg.wait_for_timeout(1300); ok('sixth answer leads to the pre reveal, not the result', pg.locator('.gate').count() == 1 and pg.locator('.result').count() == 0)
    href = pg.get_attribute('.gate .who a.btn', 'href'); ok('follow uses the X follow intent in a new tab', href == 'https://x.com/intent/follow?screen_name=ahmad_Uxflow' and pg.get_attribute('.gate .who a.btn', 'target') == '_blank', href)
    ok('announcement step hidden while X_LAUNCH_POST_URL is empty', pg.locator('[data-copy]').count() == 0)
    ok('result is locked until Follow on X is used', pg.is_disabled('[data-reveal]') and 'Follow first' in pg.inner_text('[data-reveal]'))
    with ctx.expect_page() as pop: pg.click('.gate .who a.btn')
    pop.value.close(); pg.wait_for_timeout(200); ok('using Follow unlocks the reveal and is remembered', pg.is_enabled('[data-reveal]') and pg.evaluate('window.__fi.state().followed') is True)
    pg.click('[data-reveal]'); pg.wait_for_timeout(3600); expect = pg.evaluate('window.__fi.score(window.__fi.state().a).id')
    ok('reveal lands on the scored identity', pg.locator('.result').count() == 1 and expect in pg.inner_text('.rname').lower(), pg.inner_text('.rname'))
    ok('explanation quotes the answers', pg.inner_text('.rwhy').startswith('You '), pg.inner_text('.rwhy')[:90])
    share = pg.get_attribute('.acts a.btn', 'href'); ok('share intent carries the caption', share.startswith('https://x.com/intent/post?text=Apparently%2C%20I\'m%20The%20') and 'founder%20identity%20for%202027' in share)
    for fmt, size in [('square', (2400, 2400)), ('portrait', (2400, 3000))]:
        with pg.expect_download(timeout=30000) as d: pg.click('[data-dl="%s"]' % fmt)
        from PIL import Image
        im = Image.open(d.value.path()); mb = os.path.getsize(d.value.path()) / 1048576; ok('%s download is a real PNG at %dx%d and under 5 MB' % (fmt, *size), im.size == size and mb < 5 and d.value.suggested_filename.endswith(fmt + '.png'), '%s %.1f MB' % (d.value.suggested_filename, mb)); pg.wait_for_timeout(2800)
    pg.click('[data-cap]'); pg.wait_for_timeout(300); ok('copy caption reaches the clipboard', pg.evaluate('navigator.clipboard.readText()').startswith("Apparently, I'm The "))
    pg.reload(); pg.wait_for_timeout(1000); ok('result survives a refresh', pg.locator('.result').count() == 1)
    pg.click('[data-retake]'); pg.wait_for_timeout(900); ok('retake starts again at question 1', pg.inner_text('.mono').startswith('1 of 6') and pg.locator('.opt.on').count() == 0)
    combos = answers_for(pg); shown = {}
    for i, a in combos.items(): seed(pg, a); shown[i] = pg.inner_text('.rname')
    ok('each identity renders its own result page', all(i in shown[i].lower() for i in IDS), len(shown))
    pg.click('[data-about]'); ok('about dialog opens and states it is not a scientific test', 'not a scientifically validated' in pg.inner_text('#about')); pg.keyboard.press('Escape')
    ok('no console errors or failed requests on desktop', not errs, errs[:3]); ctx.close()
    for w, h in [(1920, 1080), (1440, 900), (430, 932), (393, 852), (390, 844)]:
        mob = w < 600; ctx = b.new_context(viewport={'width': w, 'height': h}, is_mobile=mob, has_touch=mob, device_scale_factor=2 if mob else 1); pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.goto(BASE); pg.wait_for_timeout(1300); bad = []
        for st, a in [('intro', []), ('quiz', [0, 1]), ('gate', combos['rebel']), ('result', combos['operator']), ('result', combos['builder'])]:
            seed(pg, a, st); sw, iw = pg.evaluate('[document.documentElement.scrollWidth, innerWidth]')
            small = pg.evaluate('[...document.querySelectorAll("button,a")].filter(e => e.offsetParent && (e.getBoundingClientRect().height < 40) && !e.closest(".nav .logo")).length') if mob else 0
            tiny = pg.evaluate('[...document.querySelectorAll("p,span,a,button,dd,dt,h1,h2,h3")].filter(e => e.offsetParent && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12.5).length')
            if sw > iw or small or tiny: bad.append((st, sw, iw, small, tiny))
        ok('%dx%d: no sideways overflow, no tiny text%s, no script errors' % (w, h, ', touch targets at least 40px' if mob else ''), not bad and not errs, bad or errs or ''); ctx.close()
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce'); pg = ctx.new_page(); pg.goto(BASE); pg.wait_for_timeout(800); seed(pg, combos['explorer'], 'gate'); pg.click('[data-reveal]'); pg.wait_for_timeout(400)
    ok('reduced motion: reveal goes straight to the result', pg.locator('.result').count() == 1 and 'explorer' in pg.inner_text('.rname').lower()); ctx.close()
    html = open(os.path.join(DIST, 'index.html')).read()
    ok('social metadata present', all(s in html for s in ['og:image', 'twitter:card" content="summary_large_image', 'Founder Identity 2027 — What Kind of Founder Are You?', 'apple-touch-icon']) and os.path.exists(os.path.join(DIST, 'robots.txt')) and os.path.exists(os.path.join(DIST, 'og.png')))
    js = sum(os.path.getsize(os.path.join(DIST, 'assets', f)) for f in os.listdir(os.path.join(DIST, 'assets')))
    print('note  built JS and CSS total %d KB before compression' % (js // 1024)); print('%d of %d checks passed' % (sum(res), len(res)))

def launch(b):
    """Run against a build made with VITE_X_LAUNCH_POST_URL and VITE_WEBSITE_URL set."""
    U = os.environ['VITE_X_LAUNCH_POST_URL']; ok = lambda n, c, x='': print(('PASS  ' if c else 'FAIL  ') + n, x)
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, permissions=['clipboard-read', 'clipboard-write']); pg = ctx.new_page(); pg.goto(BASE); pg.wait_for_timeout(800); seed(pg, [0, 3, 3, 0, 0, 2], 'gate')
    ok('announcement step appears from the environment variable', pg.get_attribute('.rowb a', 'href') == U)
    pg.click('[data-copy]'); pg.wait_for_timeout(200); ok('copy post link', pg.evaluate('navigator.clipboard.readText()') == U and pg.inner_text('.fb') == 'Link copied.')
    pg.click('[data-paste]'); pg.wait_for_timeout(300); ok('paste button', pg.input_value('.paste input') == U and pg.inner_text('.fb') == 'Link added.')
    pg.click('[data-reveal]'); pg.wait_for_timeout(3600); hrefs = pg.eval_on_selector_all('.acts a', 'e=>e.map(a=>a.href)'); ok('compare opens the announcement, caption carries the site', len(hrefs) == 3 and hrefs[1] == U and ('in_reply_to=' + U.split('/')[-1]) in hrefs[2] and os.environ['VITE_WEBSITE_URL'].split('//')[1] in hrefs[0])
    ctx.close(); ctx = b.new_context(viewport={'width': 1440, 'height': 900}); pg = ctx.new_page(); pg.goto(BASE); pg.wait_for_timeout(600); seed(pg, [0, 3, 3, 0, 0, 2], 'gate'); pg.click('[data-paste]'); pg.wait_for_timeout(400)
    ok('paste without clipboard permission falls back to manual paste', 'Paste into the field yourself' in pg.inner_text('.fb')); html = open(os.path.join(DIST, 'index.html')).read()
    ok('absolute canonical, social image and sitemap', ('href="%s/"' % os.environ['VITE_WEBSITE_URL']) in html and os.path.exists(os.path.join(DIST, 'sitemap.xml'))); ctx.close()

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
    {'export': export, 'test': test, 'launch': launch}[(sys.argv[1:] or ['export'])[0]](b); b.close()
