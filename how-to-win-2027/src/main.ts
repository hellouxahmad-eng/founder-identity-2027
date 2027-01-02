import './style.css';
import { CONFIG } from './config';
import { TRACKS, STOPS, TOTAL, type Kind } from './data';

type S = { stop: string | null; filter: Kind | 'All'; q: string; done: Set<string> };
const KEY = 'how-to-win-2027';
const load = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...S.done])); } catch { /* private mode: progress lasts for this visit */ } };
const known = new Set(STOPS.flatMap(s => s.items.map(i => i[1])));
const S: S = { stop: null, filter: 'All', q: '', done: new Set(load().filter(u => known.has(u))) };

const esc = (t: string) => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const byId = (id: string | null) => STOPS.find(s => s.id === id);
const doneIn = (items: any[]) => items.filter(i => S.done.has(i[1])).length;
const all = (t: typeof TRACKS[number]) => t.stops.flatMap(s => s.items);
const ext = 'target="_blank" rel="noopener noreferrer"';
const site = () => CONFIG.WEBSITE_URL || (/^https?:/.test(location.origin) && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin : '');
const shareURL = () => `https://x.com/intent/post?text=${encodeURIComponent(`How to win in 2027.\n\n${TOTAL} free courses, guides and templates for designers and founders: ${TRACKS.map(t => t.name.toLowerCase()).join(', ')}. All in one place, no signup.\n\n${site()}`.trim())}`;

/* ---------- the night scene: sky, four constellations, a ridge ---------- */
const rng = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ridge(seed: number, base: number, amp: number, step: number, summit = 0) {
  const r = rng(seed), p1 = r() * 9, p2 = r() * 9; let d = `M-1400,1500 `, top = 9999;
  for (let x = -1400; x <= 3000; x += step) {
    const y = base - amp * (.6 * Math.sin(x / 310 + p1) + .4 * Math.sin(x / 117 + p2)) - r() * amp * .4 - summit * Math.exp(-(((x - 800) / 150) ** 2));
    if (Math.abs(x - 800) < step) top = Math.min(top, y); d += `L${x},${y.toFixed(1)} `;
  }
  return { d: d + 'L3000,1500 Z', top };
}
function scene() {
  const r = rng(2027), sky = Array.from({ length: 300 }, (_, i) => { const x = -1200 + r() * 4000, y = -760 + r() * 1560, rad = .5 + r() * r() * 1.9, o = .2 + r() * .7; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(2)}" opacity="${o.toFixed(2)}"${i % 9 === 0 ? ` class="tw" style="--d:${(r() * 5).toFixed(1)}s"` : ''}/>`; }).join('');
  const far = ridge(11, 872, 34, 46), mid = ridge(5, 905, 30, 38, 92), near = ridge(23, 952, 26, 30);
  const track = (t: typeof TRACKS[number], ti: number) => {
    const n = all(t).length, first = t.stops[0];
    return `<g class="tr" data-track="${t.id}" style="--c:${t.color}">
    <path class="trail" d="M${first.x},${first.y + 22} V846"/>
    <polyline class="cl" points="${t.stops.map(s => `${s.x},${s.y}`).join(' ')}" pathLength="1"/>
    <g class="hd" data-go="${first.id}" tabindex="0" role="button" aria-label="Open ${esc(t.name)}, ${n} resources"><rect x="${t.cx - 130}" y="214" width="260" height="100" rx="14"/><text class="n" x="${t.cx}" y="266" text-anchor="middle">${n}</text><text class="t" x="${t.cx}" y="298" text-anchor="middle">${esc(t.name)}</text></g>
    ${t.stops.map((s, i) => { const core = 5 + Math.min(5, s.items.length / 2); return `<g class="st" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(t.name)}, ${s.items.length} resources" style="--i:${ti * 4 + i}">
      <circle class="hit" cx="${s.x}" cy="${s.y}" r="30"/><circle class="glow" cx="${s.x}" cy="${s.y}" r="${core * 4.2}" fill="url(#g-${t.id})"/>
      <circle class="ring" cx="${s.x}" cy="${s.y}" r="${core + 7}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 ${s.x} ${s.y})"/>
      <circle class="core" cx="${s.x}" cy="${s.y}" r="${core}"/><text class="lb" x="${s.x}" y="${s.y + core + 30}" text-anchor="middle">${esc(s.short)}<tspan class="c" dx="7">${s.items.length}</tspan></text></g>`; }).join('')}</g>`;
  };
  return `<svg class="map" viewBox="0 0 1600 1000" role="group" aria-label="Four constellations of skills over a mountain ridge">
  <defs><linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="1000"><stop offset="0" stop-color="#030712"/><stop offset=".55" stop-color="#061129"/><stop offset="1" stop-color="#0B2350"/></linearGradient>
  <radialGradient id="dawn" gradientUnits="userSpaceOnUse" cx="800" cy="930" r="1050" gradientTransform="translate(0 558) scale(1 .4)"><stop offset="0" stop-color="#58B6FF" stop-opacity=".55"/><stop offset=".45" stop-color="#2F7BFF" stop-opacity=".18"/><stop offset="1" stop-color="#2F7BFF" stop-opacity="0"/></radialGradient>
  ${TRACKS.map(t => `<radialGradient id="g-${t.id}"><stop offset="0" stop-color="${t.color}" stop-opacity=".5"/><stop offset=".4" stop-color="${t.color}" stop-opacity=".14"/><stop offset="1" stop-color="${t.color}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
  <rect x="-1400" y="-2000" width="4400" height="3600" fill="url(#sky)"/><rect x="-1400" y="300" width="4400" height="900" fill="url(#dawn)"/>
  <g class="sky" fill="#DCEBFF">${sky}</g>
  <path d="${far.d}" fill="#0C2450"/><path d="${mid.d}" fill="#08183A"/>
  <g class="flag"><path d="M800,${(mid.top + 2).toFixed(0)} v-30"/><path class="pen" d="M800,${(mid.top - 28).toFixed(0)} l19,6 l-19,6 z"/></g>
  <path d="${near.d}" fill="#050E22"/>
  <g class="title" aria-hidden="true"><text class="h" x="62" y="134">${esc(CONFIG.SITE_NAME)}</text><text class="sub" x="66" y="180">${TRACKS.map((t, i) => i ? t.name[0].toLowerCase() + t.name.slice(1) : t.name).join(', ').replace(/, ([^,]*)$/, ' and $1')}. Pick a star to start.</text></g>
  ${TRACKS.map(track).join('')}</svg>`;
}

/* ---------- the panel ---------- */
const row = (i: any[], tag = '') => `<li class="res${S.done.has(i[1]) ? ' is-done' : ''}"><label class="ck"><input type="checkbox" data-url="${esc(i[1])}" ${S.done.has(i[1]) ? 'checked' : ''} aria-label="Mark ${esc(i[0])} as learned"><span></span></label>
  <div><a href="${esc(i[1])}" ${ext}>${esc(i[0])}</a><p>${esc(i[4])}</p><p class="meta"><span>${esc(i[2])}</span><span class="kind">${i[3]}</span>${tag}</p></div></li>`;
const bar = (d: number, n: number, label = 'learned') => `<div class="prog"><div class="bar"><i style="width:${(d / n) * 100}%"></i></div><p class="mono">${d} of ${n} ${label}</p></div>`;

function panel() {
  const el = $('.panel'), q = S.q.trim().toLowerCase(), s = byId(S.stop);
  document.body.classList.toggle('has-stop', !!s || !!q);
  if (q) {
    const hits = STOPS.flatMap(st => st.items.filter(i => (i[0] + ' ' + i[2] + ' ' + i[3] + ' ' + i[4] + ' ' + st.name + ' ' + st.track.name).toLowerCase().includes(q)).map(i => ({ i, st })));
    el.innerHTML = `<div class="pin"><button class="txt" data-clear>Clear search</button><p class="eyebrow">Search</p><h2>${hits.length} ${hits.length === 1 ? 'result' : 'results'} for \u201C${esc(S.q.trim())}\u201D</h2>
      ${hits.length ? `<ul class="list">${hits.slice(0, 80).map(h => row(h.i, `<button class="tag" data-go="${h.st.id}" style="--c:${h.st.track.color}">${esc(h.st.name)}</button>`)).join('')}</ul>` : '<p class="lead">Nothing matches. Try a tool such as Webflow, or a topic such as pricing.</p>'}</div>`;
    return;
  }
  if (!s) {
    el.innerHTML = `<div class="pin intro"><p class="badge">Free for the community</p><h1>${esc(CONFIG.SITE_NAME)}</h1>
      <p class="lead">${TOTAL} free courses, guides and templates for designers and founders, in one place. No signup, no paywall.</p>
      ${bar(S.done.size, TOTAL)}
      <div class="tracks">${TRACKS.map(t => { const it = all(t), d = doneIn(it); return `<button class="trk" data-go="${t.stops[0].id}" style="--c:${t.color}"><span class="dot"></span><span class="nm"><b>${esc(t.name)}</b><small>${esc(t.about)}</small></span><span class="mono">${d}/${it.length}</span><span class="bar"><i style="width:${(d / it.length) * 100}%"></i></span></button>`; }).join('')}</div>
      <p class="note">Pick a track, or a star on the map. Tick what you finish and your progress is saved in this browser.</p>
      <div class="acts"><a class="btn primary" href="${shareURL()}" ${ext}>Share on X</a><a class="btn" href="${CONFIG.X_PROFILE}" ${ext}>Follow @${CONFIG.X_USERNAME}</a></div>
      <footer><p><strong>${CONFIG.ATTRIBUTION}</strong></p><p>Collected by ${CONFIG.CREATOR_NAME}, ${CONFIG.LINKS_COLLECTED}. Every link goes to the original creator. Found a dead one? Tell me on X.</p>
      <p class="links"><a href="${CONFIG.CALENDLY}" ${ext}>Work with me</a><a href="mailto:${CONFIG.EMAIL}">${CONFIG.EMAIL}</a></p></footer></div>`;
    return;
  }
  const t = s.track, kinds = [...new Set(s.items.map(i => i[3]))], items = s.items.filter(i => S.filter === 'All' || i[3] === S.filter), d = doneIn(s.items), k = s.n - 1, full = d === s.items.length;
  el.innerHTML = `<div class="pin" style="--c:${t.color}"><button class="txt" data-close>Back to all tracks</button>
    <p class="eyebrow"><span class="pill">${esc(t.name)}</span><span class="mono">Skill ${s.n} of ${t.stops.length}</span></p>
    <h2>${esc(s.name)}</h2><p class="lead">${esc(s.about)}</p>${bar(d, s.items.length)}
    ${kinds.length > 1 ? `<div class="chips" role="group" aria-label="Filter by type">${['All', ...kinds].map(x => `<button class="chip${S.filter === x ? ' on' : ''}" data-kind="${x}" aria-pressed="${S.filter === x}">${x}</button>`).join('')}</div>` : ''}
    <ul class="list">${items.map(i => row(i)).join('')}</ul>
    <button class="btn wide" data-all="${full ? 'off' : 'on'}">${full ? 'Clear this skill' : 'Mark all as learned'}</button>
    <nav class="steps">${k > 0 ? `<button class="btn" data-go="${t.stops[k - 1].id}"><small>Previous skill</small>${esc(t.stops[k - 1].name)}</button>` : '<span></span>'}${k < t.stops.length - 1 ? `<button class="btn" data-go="${t.stops[k + 1].id}"><small>Next skill</small>${esc(t.stops[k + 1].name)}</button>` : ''}</nav></div>`;
}

/* ---------- camera: the whole sky, or one constellation ---------- */
const svg = () => $<SVGSVGElement>('.map');
let vb = [0, 0, 1600, 1000], anim = 0;
function view(): number[] {
  const st = $('.stage').getBoundingClientRect(); if (st.width < 2 || st.height < 2) return vb.slice();   // hidden behind an open skill on phones
  const a = st.width / st.height, t = byId(S.stop)?.track, phone = matchMedia('(max-width: 900px)').matches;
  let [x, y, w, h] = t && !phone ? [t.cx - 215, 200, 430, 650] : phone ? [0, 330, 1600, 670] : [0, 0, 1600, 1000];
  if (w / h < a) { const nw = h * a; x -= (nw - w) / 2; w = nw; } else { const nh = w / a; y -= phone ? nh - h : (nh - h) / 2; h = nh; }
  return [x, y, w, h];
}
function camera(instant = false) {
  const to = view(), from = vb.slice(), t0 = performance.now(), still = instant || matchMedia('(prefers-reduced-motion: reduce)').matches;
  cancelAnimationFrame(anim);
  const step = (now: number) => { const p = still ? 1 : Math.min(1, (now - t0) / 620), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; vb = from.map((v, i) => v + (to[i] - v) * e); svg().setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); if (p < 1) anim = requestAnimationFrame(step); };
  step(t0);
}

/* ---------- keeping the map, the list and the panel in step ---------- */
function paint() {
  const sel = byId(S.stop);
  document.querySelectorAll<SVGGElement>('.st').forEach(g => { const s = byId(g.dataset.id!)!, f = doneIn(s.items) / s.items.length; g.classList.toggle('on', s.id === S.stop); g.classList.toggle('full', f === 1); $<SVGCircleElement>('.ring', g).setAttribute('stroke-dashoffset', (100 * (1 - f)).toFixed(1)); });
  document.querySelectorAll<SVGGElement>('.tr').forEach(g => g.classList.toggle('off', !!sel && g.dataset.track !== sel.track.id));
  svg().classList.toggle('zoom', !!sel);
  document.querySelectorAll<HTMLElement>('.ms').forEach(b => { const s = byId(b.dataset.go!)!; $('.mono', b).textContent = `${doneIn(s.items)}/${s.items.length}`; });
  $('.crumb').innerHTML = sel ? `<button data-close>Map</button><i>/</i><button data-go="${sel.track.stops[0].id}">${esc(sel.track.name)}</button><i>/</i><span>${esc(sel.name)}</span>` : '';
}
function go(id: string | null, push = true) {
  S.stop = byId(id) ? id : null; S.filter = 'All';
  if (S.q) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; }
  if (push) history.replaceState(null, '', S.stop ? '#' + S.stop : location.pathname + location.search);
  panel(); paint(); camera(); $('.panel').scrollTop = 0;
  if (S.stop && matchMedia('(max-width: 900px)').matches) scrollTo(0, 0);
}

/* ---------- page ---------- */
$('#app').innerHTML = `<header class="top"><a class="brand" href="./" aria-label="${CONFIG.SITE_NAME}, home"><svg viewBox="0 0 34 24" aria-hidden="true"><path d="M4 20 L12 12 L20 15 L29 4" fill="none" stroke="#6CCBFF" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="4" cy="20" r="2.4" fill="#6CCBFF"/><circle cx="12" cy="12" r="2.4" fill="#6CCBFF"/><circle cx="20" cy="15" r="2.4" fill="#6CCBFF"/><circle cx="29" cy="4" r="3.2" fill="#fff"/></svg><b>${esc(CONFIG.SITE_NAME)}</b></a>
  <label class="search"><span class="sr">Search all resources</span><input type="search" placeholder="Search ${TOTAL} free resources" autocomplete="off" spellcheck="false"></label>
  <a class="by" href="${CONFIG.X_PROFILE}" ${ext}>by ${CONFIG.CREATOR_SHORT_NAME}</a></header>
  <main><section class="stage" aria-label="Map"><nav class="crumb" aria-label="Where you are"></nav>${scene()}</section><aside class="panel" aria-live="polite"></aside>
  <section class="lines" aria-label="All skills">${TRACKS.map(t => `<div class="ml" style="--c:${t.color}"><h3>${esc(t.name)}<span class="mono">${all(t).length}</span></h3><ol>${t.stops.map(s => `<li><button class="ms" data-go="${s.id}"><span>${esc(s.name)}</span><span class="mono"></span></button></li>`).join('')}</ol></div>`).join('')}</section></main>`;

$('.map').addEventListener('click', e => { const g = (e.target as Element).closest<SVGGElement>('.st'); if (g) go(g.dataset.id!); });
$('.map').addEventListener('keydown', e => { const k = (e as KeyboardEvent).key; if (k !== 'Enter' && k !== ' ') return; const t = (e.target as Element).closest<SVGGElement>('.st,.hd'); if (t) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
document.addEventListener('click', e => {
  const t = e.target as Element, g = t.closest<HTMLElement>('[data-go]');
  if (g) return go(g.dataset.go!);
  if (t.closest('[data-close]')) return go(null);
  if (t.closest('[data-clear]')) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; panel(); return; }
  const c = t.closest<HTMLElement>('[data-kind]'); if (c) { S.filter = c.dataset.kind as any; panel(); return; }
  const a = t.closest<HTMLElement>('[data-all]'), s = byId(S.stop);
  if (a && s) { s.items.forEach(i => a.dataset.all === 'on' ? S.done.add(i[1]) : S.done.delete(i[1])); save(); const top = $('.panel').scrollTop; panel(); paint(); $('.panel').scrollTop = top; }
});
document.addEventListener('change', e => {
  const t = e.target as HTMLInputElement; if (!t.matches('input[data-url]')) return;
  t.checked ? S.done.add(t.dataset.url!) : S.done.delete(t.dataset.url!); save();
  const top = $('.panel').scrollTop; panel(); paint(); $('.panel').scrollTop = top;
  $<HTMLInputElement>(`input[data-url="${CSS.escape(t.dataset.url!)}"]`)?.focus();
});
$<HTMLInputElement>('.search input').addEventListener('input', e => { S.q = (e.target as HTMLInputElement).value; panel(); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (S.q) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; panel(); } else if (S.stop) go(null); } });
addEventListener('hashchange', () => go(location.hash.slice(1) || null, false));
addEventListener('resize', () => camera(true));
// Inside Claude's viewer a new version reloads the page: hand back the open skill and the search so nothing is lost.
const hot = (window as any).claude?.hot;
const boot = (d: any = {}) => { vb = view(); go(d.stop || location.hash.slice(1) || null, false); camera(true); if (d.q) { S.q = d.q; $<HTMLInputElement>('.search input').value = d.q; panel(); } };
try { hot?.snapshot?.(() => ({ stop: S.stop, q: S.q })); } catch { /* not in the viewer */ }
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
(window as any).__sm = { TRACKS, STOPS, TOTAL, state: S };
