/** Founder Identity 2027. The whole experience: opening, six questions, the pause before the reveal, the reveal, the result. */
import './style.css';
import gsap from 'gsap';
import { CONFIG } from './config';
import { IDENTITIES, ORDER, QUESTIONS, score, explain, totals, type Id } from './data';
import { drawMark, markSVG } from './art';
import { OTTI, SPRITE } from './offbeat';
import { drawCard, cardBlob, cardCanvas, cardFile, drawOG, exportCanvas, fontsReady, profile, type Format } from './cards';

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
/** Phones with few cores get still cards instead of animated ones. */
const lite = calm || (coarse && (navigator.hardwareConcurrency || 4) <= 4);

/* ---------- state, kept in the browser only ---------- */
type Stage = 'intro' | 'quiz' | 'gate' | 'result';
interface State { stage: Stage; q: number; a: number[]; link: string; followed: boolean; }
const KEY = 'founder-identity-2027';
const fresh = (): State => ({ stage: 'intro', q: 0, a: [], link: '', followed: false });
function load(): State { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && Array.isArray(s.a) && s.a.every((n: unknown) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < 4) && s.a.length <= QUESTIONS.length) { const st = { ...fresh(), ...s } as State; if ((st.stage === 'gate' || st.stage === 'result') && st.a.length < QUESTIONS.length) st.stage = 'quiz'; if (st.stage === 'result' && !st.followed) st.stage = 'gate'; st.q = Math.min(st.q, st.a.length, QUESTIONS.length - 1); return st; } } catch { /* private mode or bad data: start clean */ } return fresh(); }
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage unavailable: the quiz still works for this visit */ } };

/* ---------- links, all derived from the central config ---------- */
const HANDLE = CONFIG.CREATOR_X_HANDLE, LAUNCH = CONFIG.X_LAUNCH_POST_URL.trim();
const FOLLOW = `https://x.com/intent/follow?screen_name=${encodeURIComponent(HANDLE)}`;
const site = () => (CONFIG.WEBSITE_URL || location.origin).replace(/\/$/, '');
const caption = (id: Id) => `Apparently, I'm ${IDENTITIES[id].name}.\n\nWhat's your founder identity for 2027?\n\n${site()}`;
const shareURL = (id: Id) => `https://x.com/intent/post?text=${encodeURIComponent(caption(id))}`;
const isPost = (u: string) => /^https?:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+/.test(u.trim());
const compareURL = () => (isPost(S.link) ? S.link.trim() : LAUNCH);
/** Opens a reply to the announcement with the result already written. A real reply the visitor chooses to send. */
const replyURL = (id: Id) => `https://x.com/intent/post?in_reply_to=${(LAUNCH.match(/status\/(\d+)/) || [])[1] || ''}&text=${encodeURIComponent(`I'm ${IDENTITIES[id].name}. What are you?`)}`;
const ext = 'target="_blank" rel="noopener"';

const say = (m: string) => { $('#say').textContent = ''; requestAnimationFrame(() => $('#say').textContent = m); };
async function copy(text: string) { try { await navigator.clipboard.writeText(text); return true; } catch { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* nothing more to try */ } t.remove(); return ok; } }
const avatar = () => `<span class="av">${CONFIG.CREATOR_SHORT_NAME[0]}<img src="${CONFIG.CREATOR_PROFILE_IMAGE}" alt="" hidden onload="this.hidden=false;this.parentNode.firstChild.remove()" onerror="this.remove()"></span>`;
const footer = () => `<footer class="foot"><div><p class="f1">An independent digital experiment by ${CONFIG.CREATOR_NAME}.</p><p class="f2">I'm ${CONFIG.CREATOR_SHORT_NAME}, an independent designer and developer helping founders build memorable digital experiences.</p></div>
<nav aria-label="Creator"><a class="txt" href="${CONFIG.CREATOR_X_URL}" ${ext}>@${HANDLE}</a><a class="txt" href="${CONFIG.CALENDLY_URL}" ${ext}>Work with me</a><a class="txt" href="mailto:${CONFIG.CREATOR_EMAIL}">Email</a></nav><p class="f3">Made with Love by ${CONFIG.CREATOR_SHORT_NAME}.</p></footer>`;

/* ---------- shell ---------- */
$('#app').innerHTML = `
<header class="nav"><a class="logo" href="./" data-home aria-label="${CONFIG.PROJECT_NAME} home">${markSVG()}<span>${CONFIG.PROJECT_NAME}</span></a><span class="ed">${CONFIG.PROJECT_EDITION} edition</span><span class="sp"></span>
<button class="lnk" data-about>About</button><a class="lnk by" href="${CONFIG.CREATOR_X_URL}" ${ext}>by ${CONFIG.CREATOR_SHORT_NAME}</a></header>
<main id="stage"></main>
<dialog id="about" aria-labelledby="abh"><h2 id="abh">About this experiment</h2>
<p>Six questions, eight founder identities, one card to keep. Every answer adds weight to several identities and the heaviest one is yours.</p>
<p>It is a playful self reflection experiment, not a scientifically validated psychological assessment.</p>
<p>Your answers stay in this browser. There is no account, no email and no tracking of what you pick.</p>
<p>Made by ${CONFIG.CREATOR_NAME}, an independent designer and developer.</p>
<a class="txt" href="${CONFIG.CREATOR_X_URL}" ${ext}>@${HANDLE}</a><a class="txt" href="${CONFIG.CALENDLY_URL}" ${ext}>Work with me</a><button class="txt" data-close>Close</button></dialog>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SPRITE}</svg><div id="veil" aria-hidden="true"></div><div id="say" class="sr" role="status" aria-live="polite"></div>`;
const stage = $('#stage'), about = $<HTMLDialogElement>('#about');
let stop: (() => void) | null = null;   // cleans up whatever the current screen is animating

interface Pal { bg: string; fg: string; accent: string; }
/* Offbeat palette: coral, cream, lime, violet, ink. */
const CREAM: Pal = { bg: '#F9F0DA', fg: '#18263E', accent: '#FF6947' };
const DARK: Pal = { bg: '#18263E', fg: '#F9F0DA', accent: '#D9EC65' };
/** Each question gets its own room. */
const QPAL: Pal[] = [CREAM, { bg: '#D9EC65', fg: '#18263E', accent: '#FF6947' }, { bg: '#FF6947', fg: '#18263E', accent: '#D9EC65' }, { bg: '#7967E8', fg: '#FFFBEF', accent: '#D9EC65' }, { bg: '#FFFBEF', fg: '#18263E', accent: '#7967E8' }, DARK];
const otti = (cls: string) => `<svg class="otti ${cls}" viewBox="-30 -40 300 330" aria-hidden="true"><g>${OTTI}</g></svg>`;
const sticker = (id: string, cls: string) => `<svg class="stick ${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
function theme(p?: Pal) { const b = document.body.style; if (p) { b.setProperty('--bg', p.bg); b.setProperty('--fg', p.fg); b.setProperty('--ac', p.accent); } else ['--bg', '--fg', '--ac'].forEach(v => b.removeProperty(v)); document.querySelector('meta[name=theme-color]')?.setAttribute('content', p ? p.bg : '#efeadf'); }
/** A flat sheet of the next room's colour sweeps across, the content changes underneath, and the new screen steps in. */
const pt = { x: 0, y: 0, t: -1e9 };   // where the last press happened, so the next room can open from that spot
addEventListener('pointerdown', e => { pt.x = e.clientX; pt.y = e.clientY; pt.t = performance.now(); }, { passive: true });
function wipe(color: string, swap: () => void, x = innerWidth / 2, y = innerHeight / 2) {
  if (calm) return swap(); const v = $('#veil'), R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 24; v.innerHTML = ''; v.style.background = color;
  gsap.timeline().set(v, { display: 'block', clipPath: `circle(0px at ${x}px ${y}px)` }).to(v, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: .5, ease: 'power3.inOut' }).add(swap).set(v, { display: 'none', clipPath: 'none' }).add(() => {
    const q = stage.querySelector<HTMLElement>('.quiz');
    if (!q) { gsap.from($$('[data-in]', stage), { y: 40, opacity: 0, duration: .6, stagger: .06, ease: 'power3.out', clearProps: 'opacity,transform' }); return; }
    gsap.from($('.qnum', q), { scale: 0, rotate: -60, duration: .55, ease: 'back.out(2.4)', clearProps: 'transform' });
    gsap.from([$('.finger', q), $('.qtext', q)], { y: 36, opacity: 0, duration: .5, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' });
    gsap.from($$('.opt', q), { x: 110, opacity: 0, duration: .55, stagger: .065, ease: 'back.out(1.5)', clearProps: 'transform,opacity' });
    gsap.from($('.q-otti', q), { y: 150, duration: .65, delay: .1, ease: 'back.out(1.8)', clearProps: 'transform' });
  });
}
function show(html: string, pal: Pal | undefined, after: (root: HTMLElement) => void, animate = true) {
  const put = () => { stop?.(); stop = null; theme(pal); stage.innerHTML = html; scrollTo(0, 0); const root = stage.firstElementChild as HTMLElement; after(root); if (animate && !calm) gsap.from($$('[data-in]', root), { y: 26, opacity: 0, duration: .7, stagger: .055, ease: 'power3.out', clearProps: 'all' }); };
  const cur = stage.firstElementChild; if (cur && animate && !calm) gsap.to(cur, { opacity: 0, y: -14, duration: .24, ease: 'power2.in', onComplete: put }); else put();
}
const go = (st: Stage, animate = true) => { S.stage = st; save(); ({ intro, quiz, gate, result } as Record<Stage, (a?: boolean) => void>)[st](animate); };

/* ---------- 1. opening: one question, one button, and a parade of Ottis carrying the eight identity cards ---------- */
function intro(animate = true) {
  const resume = S.a.length > 0;
  show(`<section class="screen intro"><canvas class="crowd" aria-hidden="true"></canvas>
  <div class="mid"><h1 data-in>What kind of <em>founder</em> are you?</h1>
  <div class="cta" data-in><button class="btn primary big" data-start>${resume ? 'Continue' : 'Find out'}</button>${resume ? '<button class="txt" data-over>Start over</button>' : ''}</div>
  <p class="fine" data-in>Six questions. 60 seconds. No signup.</p></div>
  ${footer()}</section>`, CREAM, root => {
    const cv = $<HTMLCanvasElement>('.crowd', root), g = cv.getContext('2d')!; let alive = true, raf = 0, W = 0, H = 0, D = 1, mx = -999, my = -999, signs: HTMLCanvasElement[] = [];
    // Otti as a sprite in three body colours, drawn from the same vector as everywhere else
    const tint = (body: string) => { const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -40 300 330" width="180" height="198">${OTTI.replace(/var\(--ink\)/g, body).replace(/var\(--cream\)/g, '#F9F0DA').replace(/var\(--coral\)/g, body === '#FF6947' ? '#18263E' : '#FF6947').replace(/var\(--lime\)/g, '#D9EC65')}</svg>`); return im; };
    const ottis = ['#18263E', '#7967E8', '#18263E', '#FF6947'].map(tint), hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
    const size = () => { D = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; };
    const draw = (now: number) => {
      if (!alive) return; const t = lite ? 1.3 : now / 1000, small = W < 700, sx = small ? 78 : 112, sy = small ? 104 : 132, s = small ? 44 : 60;
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineWidth = 2.5; g.strokeStyle = '#18263E'; g.lineJoin = 'round';
      for (let j = 0, y = small ? 96 : 118; y < H + sy; j++, y += sy) {          // rows march in alternating directions
        const base = t * 17 * (j % 2 ? -1 : 1) + j * 41;
        for (let c = Math.floor((-sx - base) / sx); c * sx + base < W + sx; c++) {
          const x = c * sx + base, h = hash(c, j), near = Math.max(0, 1 - Math.hypot(x - mx, y - s * .6 - my) / 170), hop = Math.abs(Math.sin(t * 3.1 + h * 6.28)) * 5 + near * 30, im = ottis[(h * 4) | 0], top = y - s * 1.1 - hop;
          if (signs.length && hash(c + 9, j + 3) < .36) {                       // about a third of them carry a card
            const card = signs[(hash(c + 5, j) * 8) | 0], cw = s * .7, ch = cw * 1.25; g.save(); g.translate(x + s * .06, top + s * .2); g.rotate(Math.sin(t * 2 + h * 9) * .07 + (h - .5) * .2); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * .3); g.stroke(); g.drawImage(card, -cw / 2, -s * .3 - ch, cw, ch); g.strokeRect(-cw / 2, -s * .3 - ch, cw, ch); g.restore();
          }
          if (im.complete && im.naturalWidth) g.drawImage(im, x - s / 2, top, s, s * 1.1);
        }
      }
      const rx = Math.min(W * .62, Math.max(640, W * .46)), ry = Math.max(250, Math.min(H * .46, 480)), cl = g.createRadialGradient(0, 0, 0, 0, 0, rx);   // an oval clearing for the question
      cl.addColorStop(0, 'rgba(249,240,218,1)'); cl.addColorStop(.66, 'rgba(249,240,218,.97)'); cl.addColorStop(1, 'rgba(249,240,218,0)');
      g.save(); g.translate(W / 2, H * .47); g.scale(1, ry / rx); g.fillStyle = cl; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore();
      const tp = g.createLinearGradient(0, 0, 0, 96); tp.addColorStop(0, 'rgba(249,240,218,1)'); tp.addColorStop(.55, 'rgba(249,240,218,.9)'); tp.addColorStop(1, 'rgba(249,240,218,0)'); g.fillStyle = tp; g.fillRect(0, 0, W, 96);
      if (!lite) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, resize = () => { size(); if (lite) draw(0); };
    addEventListener('pointermove', move, { passive: true }); addEventListener('resize', resize); size(); raf = requestAnimationFrame(draw);
    fontsReady().then(() => { if (alive) { signs = ORDER.map(id => cardCanvas(id, 'portrait', 150)); if (lite) setTimeout(() => draw(0), 300); } });
    stop = () => { alive = false; cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('resize', resize); };
    $('[data-start]', root).onclick = () => go(S.a.length >= QUESTIONS.length ? (S.stage === 'result' ? 'result' : 'gate') : 'quiz');
    const over = root.querySelector<HTMLElement>('[data-over]'); if (over) over.onclick = () => { S = { ...fresh(), followed: S.followed }; go('quiz'); };
  }, animate);
}

/* ---------- 2. six questions, one at a time, no confirm button ---------- */
let locked = false;
function quiz(animate = true) {
  const i = S.q, Q = QUESTIONS[i]; locked = false;
  show(`<section class="screen quiz"><div class="qtop"><button class="txt" data-back>${i ? 'Back' : 'Exit'}</button><div class="prog" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${QUESTIONS.length}" aria-valuenow="${i}"><i style="width:${i / QUESTIONS.length * 100}%"></i></div><span class="mono">${i + 1} of ${QUESTIONS.length}</span></div>
  <div class="qmain"><div class="qleft"><div class="qnum" aria-hidden="true">0${i + 1}</div><div class="finger" data-in aria-hidden="true"><canvas width="256" height="256"></canvas><span class="mono">Your identity,<br>taking shape</span></div><h1 class="qtext" data-in id="qh" tabindex="-1">${Q.q}</h1></div>
  <div class="opts" role="group" aria-labelledby="qh">${Q.options.map((o, k) => `<button class="opt${S.a[i] === k ? ' on' : ''}" data-in data-k="${k}" aria-pressed="${S.a[i] === k}"><kbd aria-hidden="true">${'ABCD'[k]}</kbd><span>${o.text}</span></button>`).join('')}</div></div>${otti('q-otti')}</section>`, QPAL[i], root => {
    const fc = $<HTMLCanvasElement>('.finger canvas', root).getContext('2d')!, cur = profile('visionary', totals(S.a.slice(0, i)));
    const mark = (v: number[]) => { fc.clearRect(0, 0, 256, 256); drawMark(fc, 128, 128, 112, getComputedStyle(document.body).getPropertyValue('--fg').trim() || '#0c0c0e', i || S.a.length ? v : v.map(() => .45)); }; mark(cur);
    requestAnimationFrame(() => $('.prog i', root).style.width = (i + (S.a[i] !== undefined ? 1 : 0)) / QUESTIONS.length * 100 + '%');
    $$('.opt', root).forEach(b => b.onclick = () => choose(+b.dataset.k!, root, cur, mark));
    // a new question often lands under a resting cursor: hold hover styling back until the pointer actually moves
    const box = $('.opts', root), born = performance.now(), wake = () => { if (performance.now() - born > 700) { box.classList.remove('fresh'); removeEventListener('pointermove', wake); } };
    box.classList.add('fresh'); addEventListener('pointermove', wake); stop = () => removeEventListener('pointermove', wake);
    $('[data-back]', root).onclick = back;
  }, animate);
}
function choose(k: number, root: HTMLElement, cur: number[], mark: (v: number[]) => void) {
  if (locked || !QUESTIONS[S.q].options[k]) return; locked = true;
  const i = S.q; S.a = [...S.a.slice(0, i), k, ...(S.a[i] === k ? S.a.slice(i + 1) : [])]; save();   // changing an earlier answer clears what came after it
  $$('.opt', root).forEach(b => { const on = +b.dataset.k! === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); $('.opts', root).classList.add('done');
  $('.prog i', root).style.width = (i + 1) / QUESTIONS.length * 100 + '%';
  const to = profile('visionary', totals(S.a.slice(0, i + 1))), o = { p: 0 }; if (!calm) gsap.to(o, { p: 1, duration: .4, ease: 'power2.out', onUpdate: () => mark(cur.map((v, n) => v + (to[n] - v) * o.p)) });
  const on = $('.opt.on', root), r = on.getBoundingClientRect(), fresh = performance.now() - pt.t < 1500, ox = fresh ? pt.x : r.left + 44, oy = fresh ? pt.y : r.top + r.height / 2;
  if (!calm) {       // the pick stamps, the rest clear out, Otti hops, then the next room opens from the point you pressed
    gsap.fromTo('.q-otti', { y: 0 }, { y: -34, duration: .17, yoyo: true, repeat: 1, ease: 'power2.out' });
    gsap.fromTo(on, { scale: 1 }, { scale: 1.04, duration: .13, yoyo: true, repeat: 1, ease: 'power2.out' });
    gsap.to($$('.opt:not(.on)', root), { x: 80, opacity: 0, duration: .26, stagger: .045, ease: 'power2.in', delay: .1 });
    gsap.to($$('.qleft > *', root), { y: -28, opacity: 0, duration: .24, stagger: .035, ease: 'power2.in', delay: .12 });
  }
  setTimeout(() => { const last = i + 1 >= QUESTIONS.length; if (!last) S.q = i + 1; wipe(last ? DARK.bg : QPAL[i + 1].bg, () => go(last ? 'gate' : 'quiz', false), ox, oy); }, calm ? 0 : 330);
}
function back() { if (locked) return; if (S.q > 0) { S.q--; go('quiz'); } else go('intro'); }
addEventListener('keydown', e => {
  if (S.stage !== 'quiz' || about.open || e.metaKey || e.ctrlKey || e.altKey) return; const root = stage.firstElementChild as HTMLElement, opts = $$('.opt', root); if (!opts.length) return;
  const k = 'abcd'.indexOf(e.key.toLowerCase()), n = '1234'.indexOf(e.key), at = opts.indexOf(document.activeElement as HTMLElement);
  if (k >= 0 || n >= 0) { e.preventDefault(); opts[Math.max(k, n)].click(); }
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); opts[(at + (e.key === 'ArrowDown' ? 1 : opts.length - 1) + (at < 0 && e.key === 'ArrowUp' ? 1 : 0)) % opts.length].focus(); }
  else if (e.key === 'Backspace' || e.key === 'ArrowLeft') { e.preventDefault(); back(); }
});

/* ---------- 3. the pause before the reveal: support is offered, never required, never "verified" ---------- */
function gate(animate = true) {
  const { id, totals: tot } = score(S.a);
  show(`<section class="screen gate"><div class="holdwrap" data-in aria-hidden="true">${otti('g-otti')}<div class="hold"><canvas></canvas><div class="band">Sealed <em>until you follow</em></div><span>One of eight. Drawn from your six answers.</span></div></div>
  <div><h1 data-in class="gh">Your founder identity is ready.</h1><p class="gl" data-in>One step before the big reveal: follow the independent creator behind this experience.</p>
  <ol class="steps"><li data-in><span class="sn">Step 01</span><h3>Follow the creator</h3><div class="who">${avatar()}<div class="id"><b>${CONFIG.CREATOR_NAME}</b><span>@${HANDLE}</span></div><a class="btn primary" href="${FOLLOW}" ${ext}>Follow on X</a></div></li>
  ${LAUNCH ? `<li data-in><span class="sn">Step 02</span><h3>Join the conversation</h3><div class="post"><div class="who">${avatar()}<div class="id"><b>${CONFIG.CREATOR_NAME}</b><span>@${HANDLE}</span></div></div><p>The original Founder Identity 2027 announcement. Everyone compares results in the replies.</p><span class="u">${LAUNCH.replace(/^https?:\/\//, '')}</span></div>
  <div class="rowb"><a class="btn" href="${LAUNCH}" ${ext}>View original post</a><button class="btn" data-copy>Copy post link</button></div>
  <div class="paste"><input type="url" inputmode="url" autocomplete="off" spellcheck="false" aria-label="Announcement post link" placeholder="Paste the post link here" value="${S.link.replace(/"/g, '&quot;')}"><button class="btn" data-paste>Paste</button></div>
  <p class="fb" role="status" aria-live="polite">Keeps the post one tap away on your result page.</p></li>` : ''}</ol>
  <button class="btn primary big" data-in data-reveal ${S.followed ? '' : 'disabled'}>${S.followed ? 'Reveal my founder identity' : 'Follow first to unlock'}</button>
  <p class="fine lockn" data-in style="margin-top:14px">${S.followed ? 'Unlocked. Thanks for the follow.' : 'Tap Follow on X, come back to this tab, and your result unlocks.'}</p></div></section>`, DARK, root => {
    let alive = true, raf = 0, last = 0; stop = () => { alive = false; cancelAnimationFrame(raf); };
    fontsReady().then(() => {            // the real card, cut into strips that slide out of register, then blurred in CSS
      const src = cardCanvas(id, 'portrait', 480, tot), cv = $<HTMLCanvasElement>('.hold canvas', root); cv.width = 480; cv.height = 600; const g = cv.getContext('2d')!;
      const draw = (t: number) => { for (let y = 0; y < 600; y += 12) g.drawImage(src, 0, y, 480, 12, Math.sin(y * .05 + t * .9) * 46 + Math.sin(y * .013 - t * .5) * 30, y, 480, 12); };
      const loop = (now: number) => { if (!alive) return; if (now - last > 45) { last = now; draw(now / 1000); } raf = requestAnimationFrame(loop); }; draw(0); if (!lite) raf = requestAnimationFrame(loop);
    });
    const fb = root.querySelector<HTMLElement>('.fb'), input = root.querySelector<HTMLInputElement>('.paste input');
    const keep = () => { if (!input || !fb) return; const v = input.value.trim(); S.link = isPost(v) ? v : ''; save(); fb.textContent = !v ? 'Keeps the post one tap away on your result page.' : isPost(v) ? 'Link added.' : 'That does not look like a post link.'; };
    if (input) input.oninput = keep;
    const cp = root.querySelector<HTMLElement>('[data-copy]'); if (cp) cp.onclick = async () => { const ok = await copy(LAUNCH); fb!.textContent = ok ? 'Link copied.' : 'Copy was blocked. Select the link above and copy it by hand.'; };
    const ps = root.querySelector<HTMLElement>('[data-paste]'); if (ps) ps.onclick = async () => { try { const t = await navigator.clipboard.readText(); input!.value = t.trim(); keep(); } catch { input!.focus(); fb!.textContent = 'Your browser kept the clipboard private. Paste into the field yourself: long press, or Ctrl or Cmd with V.'; } };
    const rv = $<HTMLButtonElement>('[data-reveal]', root); rv.onclick = reveal;
    // Follow is the key. X gives a website no way to confirm a follow, so the lock opens when the Follow button is used.
    $('.who a.btn', root).addEventListener('click', () => { S.followed = true; save(); rv.disabled = false; rv.textContent = 'Reveal my founder identity'; $('.lockn', root).textContent = 'Unlocked. Thanks for the follow.'; });
  }, animate);
}

/* ---------- 4. the reveal: colour floods in, the name rises, the card turns to face you ---------- */
function reveal() {
  if (!S.followed) return;
  const { id } = score(S.a), I = IDENTITIES[id], veil = $('#veil');
  if (calm) return go('result', false);
  veil.style.background = I.bg; veil.style.color = I.fg; veil.innerHTML = `<div class="vname">${[...I.name].map(c => `<span>${c}</span>`).join('')}</div>`;
  gsap.timeline({ onComplete: () => { veil.style.display = 'none'; veil.innerHTML = ''; } })
    .set(veil, { display: 'grid', clipPath: 'inset(100% 0 0 0)' })
    .to(veil, { clipPath: 'inset(0% 0 0 0)', duration: .5, ease: 'power4.inOut' })
    .from($$('span', veil), { yPercent: 120, rotate: 7, duration: .6, stagger: .03, ease: 'power4.out' }, '-=.12')
    .add(() => go('result', false))
    .to($('.vname', veil), { yPercent: -18, opacity: 0, duration: .32, ease: 'power2.in' }, '+=.3')
    .to(veil, { clipPath: 'inset(0 0 100% 0)', duration: .5, ease: 'power4.inOut' }, '-=.08')
    .add(() => { gsap.from('.rcard .tilt', { rotateY: -160, rotateX: 14, scale: .62, opacity: 0, duration: 1.05, ease: 'power3.out', clearProps: 'all' }); gsap.from('.result [data-in]', { y: 30, opacity: 0, duration: .7, stagger: .06, ease: 'power3.out', clearProps: 'all' }); }, '-=.42');
}

/* ---------- 5. result ---------- */
function result(animate = true) {
  const { id, totals: tot } = score(S.a), I = IDENTITIES[id], cmp = compareURL(), serial = 'FI27-' + S.a.map(a => 'ABCD'[a]).join('');
  show(`<section class="screen result">
  <div class="rcard" data-in><div class="tilt"><canvas role="img" aria-label="${I.name} identity card. ${I.desc}"></canvas></div></div>
  <div class="rcopy"><p class="kick" data-in>Your founder identity for ${CONFIG.PROJECT_EDITION}</p><h1 class="rname f-${I.face}" data-in>${I.name}</h1>
  <p class="rdesc" data-in>${I.desc}</p><p class="rwhy" data-in>${explain(S.a, id)}</p>
  <dl class="facts" data-in><div><dt>Greatest strength</dt><dd>${I.strength}</dd></div><div><dt>Biggest blind spot</dt><dd>${I.blind}</dd></div><div><dt>Focus for 2027</dt><dd>${I.focus}</dd></div></dl>
  <div class="acts" data-in><button class="btn primary" data-dl="square">Download my identity card</button><a class="btn" href="${shareURL(id)}" ${ext}>Share my result on X</a>${cmp ? `<a class="btn" href="${cmp}" ${ext}>Compare with other founders</a>` : ''}${LAUNCH ? `<a class="btn" href="${replyURL(id)}" ${ext}>Reply with my identity</a>` : ''}</div>
  <p class="fine" data-in style="margin-top:12px">X cannot attach the image for you. Download the card, then add it to your post.</p>
  <div class="more" data-in><button class="txt" data-dl="portrait">Portrait card, 4:5</button><button class="txt" data-cap>Copy caption</button><a class="txt" href="${FOLLOW}" ${ext}>Follow ${CONFIG.CREATOR_SHORT_NAME} on X</a>${LAUNCH ? `<a class="txt" href="${LAUNCH}" ${ext}>View original announcement</a><button class="txt" data-cl>Copy announcement link</button>` : ''}<button class="txt" data-retake>Retake the quiz</button></div>
  <p class="disc" data-in>A playful self reflection experiment, not a validated psychological assessment.</p></div>${footer()}</section>`, I, root => {
    const cv = $<HTMLCanvasElement>('.rcard canvas', root), g = cv.getContext('2d')!, tilt = $('.tilt', root); let alive = true, raf = 0, last = 0;
    const px = Math.min(1120, Math.round(Math.min(560, innerWidth - 40) * Math.min(2, devicePixelRatio || 1))); cv.width = cv.height = px;
    const t0 = performance.now(), frame = (now: number) => { if (!alive) return; if (now - last > 40) { last = now; drawCard(g, id, px, px, tot, (now - t0) / 1000, serial); } raf = requestAnimationFrame(frame); };
    fontsReady().then(() => { if (!alive) return; drawCard(g, id, px, px, tot, 0, serial); if (!lite) raf = requestAnimationFrame(frame); });
    const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || calm) return; const r = tilt.getBoundingClientRect(); tilt.style.setProperty('--ty', (((e.clientX - r.left) / r.width - .5) * 14).toFixed(2) + 'deg'); tilt.style.setProperty('--tx', (((e.clientY - r.top) / r.height - .5) * -12).toFixed(2) + 'deg'); };
    addEventListener('pointermove', move); stop = () => { alive = false; cancelAnimationFrame(raf); removeEventListener('pointermove', move); };
    $$<HTMLButtonElement>('[data-dl]', root).forEach(b => b.onclick = async () => {
      const fmt = b.dataset.dl as Format, label = b.textContent!; b.disabled = true; b.textContent = 'Drawing your card';
      try { const blob = await cardBlob(id, fmt, tot, serial), file = new File([blob], cardFile(id, fmt), { type: 'image/png' }); let shared = false;
        if (coarse && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); shared = true; } catch (err) { if ((err as Error).name === 'AbortError') shared = true; } }
        if (!shared) { const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 8000); }
        say('Card ready.'); b.textContent = 'Saved. Download again';
      } catch { b.textContent = 'That failed. Try again'; }
      b.disabled = false; setTimeout(() => b.textContent = label, 2600);
    });
    const flash = (b: HTMLElement, ok: boolean, yes: string) => { const l = b.textContent!; b.textContent = ok ? yes : 'Copy was blocked'; say(b.textContent!); setTimeout(() => b.textContent = l, 2000); };
    $('[data-cap]', root).onclick = async e => flash(e.currentTarget as HTMLElement, await copy(caption(id)), 'Caption copied.');
    const cl = root.querySelector<HTMLElement>('[data-cl]'); if (cl) cl.onclick = async () => flash(cl, await copy(LAUNCH), 'Link copied.');
    $('[data-retake]', root).onclick = () => { S = { ...fresh(), link: S.link, followed: S.followed }; go('quiz'); };
  }, animate);
}

/* ---------- wiring ---------- */
document.addEventListener('click', e => {
  const t = e.target as HTMLElement;
  if (t.closest('[data-about]')) about.showModal(); else if (t.closest('[data-close]') || t === about) about.close();
  else if (t.closest('[data-home]')) { e.preventDefault(); if (S.stage !== 'intro') { S.stage = 'intro'; save(); intro(); } }
});
// Otti watches the pointer
if (!coarse) addEventListener('pointermove', e => document.querySelectorAll<SVGGElement>('.o-look').forEach(l => { const r = l.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 300); l.style.transform = `translate(${(dx / d * 7 * k).toFixed(1)}px,${(dy / d * 6 * k).toFixed(1)}px)`; }), { passive: true });
go(S.stage, false);

/** Used by tools/qa.py to render exports and check the scoring in a real browser. */
(window as any).__fi = {
  score, ORDER, state: () => S,
  card: async (id: Id, f: Format) => { await fontsReady(); return exportCanvas(id, f).toDataURL('image/png'); },
  og: async () => { await fontsReady(); const c = document.createElement('canvas'); c.width = 1200; c.height = 630; drawOG(c.getContext('2d')!); return c.toDataURL('image/png'); },
  avatar: async () => { await fontsReady(); const c = document.createElement('canvas'); c.width = c.height = 400; const g = c.getContext('2d')!; g.fillStyle = '#2540ff'; g.fillRect(0, 0, 400, 400); g.fillStyle = '#efeadf'; g.font = '400 250px "Instrument Serif"'; g.textAlign = 'center'; g.fillText(CONFIG.CREATOR_SHORT_NAME[0], 200, 285); return c.toDataURL('image/jpeg', .92); },
  icon: async (n: number) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d')!; g.fillStyle = '#0c0c0e'; g.fillRect(0, 0, n, n); drawMark(g, n / 2, n / 2, n * .34, '#efeadf', [1, .55, 1, 1, 1, 1, 1, 1], '#c8ff2e', 1); return c.toDataURL('image/png'); },
};
