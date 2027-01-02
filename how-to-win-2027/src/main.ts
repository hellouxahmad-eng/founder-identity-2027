import './style.css';
import { CONFIG } from './config';
import { TRACKS, STOPS, ALL, TOTAL, LESSONS, HOURS, type Kind } from './data';
import { GOALS } from './goals';
import { EXTRA } from './extra';
import { P } from './icons';
import ahmad from './assets/ahmad.jpg';

type S = { stop: string | null; goal: string | null; tab: string; trk: string; filter: Kind | 'All'; q: string; done: Set<string> };
const KEY = 'how-to-win-2027';
const load = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...S.done])); } catch { /* private mode: progress lasts for this visit */ } };
const known = new Set(STOPS.flatMap(s => s.items.map(i => i[1])));
const S: S = { stop: null, goal: null, tab: 'start', trk: 'all', filter: 'All', q: '', done: new Set(load().filter(u => known.has(u))) };

const esc = (t: string) => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const byId = (id: string | null) => STOPS.find(s => s.id === id);
const doneIn = (items: any[]) => items.filter(i => S.done.has(i[1])).length;
const all = (t: typeof TRACKS[number]) => t.stops.flatMap(s => s.items);
const ext = 'target="_blank" rel="noopener noreferrer"';
const site = () => CONFIG.WEBSITE_URL || (/^https?:/.test(location.origin) && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin : '');
const isCourse = (i: any[]) => i[3] === 'Course', isVideo = (i: any[]) => i[3] === 'Video';
/** The estimate: full courses only, each at the average price of a paid online course. Videos and guides count as nothing. */
const COURSES = ALL.filter(isCourse).length, VIDEOS = ALL.filter(isVideo).length, READS = TOTAL - LESSONS, VALUE = COURSES * CONFIG.PAID_AVG;
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const claimed = () => ALL.filter(i => isCourse(i) && S.done.has(i[1])).length * CONFIG.PAID_AVG;
const post = (t: string) => `https://x.com/intent/post?text=${encodeURIComponent(t.trim())}`;
const shareURL = () => post(`Designers who need clients. Founders with no users.\n\n${COURSES} free courses and ${VIDEOS} video lessons that fix both. Paid courses like these would cost about ${money(VALUE)}.\n\nHere it is $0, no signup.\n\n${site()}`);
const showURL = () => post(`What I am building:\n\n\n\n@${CONFIG.X_USERNAME} ${site()}`);

/* ---------- the night scene: moon, sky, four constellations, a moonlit range ---------- */
const rng = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function ridge(seed: number, base: number, amp: number, step: number, summit = 0) {
  const r = rng(seed), p1 = r() * 9, p2 = r() * 9, pts: number[][] = []; let top = 9999;
  for (let x = -1400; x <= 3000; x += step) {
    const y = base - amp * (.6 * Math.sin(x / 310 + p1) + .4 * Math.sin(x / 117 + p2)) - r() * amp * .4 - summit * Math.exp(-(((x - 800) / 150) ** 2));
    if (Math.abs(x - 800) < step) top = Math.min(top, y); pts.push([x, y]);
  }
  const line = pts.map(p => `L${p[0]},${p[1].toFixed(1)}`).join(' ');
  return { d: `M-1400,1700 ${line} L3000,1700 Z`, rim: 'M' + line.slice(1), top, at: (x: number) => { const k = Math.max(0, Math.min(pts.length - 2, Math.floor((x + 1400) / step))), a = pts[k], b = pts[k + 1]; return a[1] + (b[1] - a[1]) * ((x - a[0]) / step); } };
}
const icon = (id: string, cls = 'ico') => `<svg class="${cls}" viewBox="0 0 256 256" aria-hidden="true"><path d="${P[id]}"/></svg>`;
const lessons = (items: any[]) => items.filter(i => i[3] === 'Course' || i[3] === 'Video').length;
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const TITLE = (tag: string) => esc(CONFIG.SITE_NAME).replace(' win ', ` <${tag} class="it">win</${tag}> `);
function scene() {
  const r = rng(2027), sky = Array.from({ length: 340 }, (_, i) => { const x = -1200 + r() * 4000, y = -760 + r() * 1560, rad = .5 + r() * r() * 1.9, o = .2 + r() * .7; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(2)}" opacity="${o.toFixed(2)}"${i % 7 === 0 ? ` class="tw" style="--d:${(r() * 5).toFixed(1)}s"` : ''}/>`; }).join('');
  const haze = ridge(31, 846, 24, 64), far = ridge(11, 874, 34, 46), mid = ridge(5, 906, 30, 38, 96), near = ridge(23, 954, 26, 30);
  let pines = ''; const pr = rng(77);
  for (let x = -1350; x < 2950; x += 9 + pr() * 26) { if (Math.sin(x / 140 + 1.3) + Math.sin(x / 47) * .5 < -.25) continue; const y = near.at(x) + 3, h = 15 + pr() * 24; pines += `<path d="M${x.toFixed(0)},${(y - h).toFixed(1)} l${(-h * .24).toFixed(1)},${(h * .5).toFixed(1)} h${(h * .1).toFixed(1)} l${(-h * .22).toFixed(1)},${(h * .5).toFixed(1)} h${(h * .72).toFixed(1)} l${(-h * .22).toFixed(1)},${(-h * .5).toFixed(1)} h${(h * .1).toFixed(1)} z"/>`; }
  const mx = 1372, my = 98, mr = 66;
  const track = (t: typeof TRACKS[number], ti: number) => {
    const n = all(t).length, first = t.stops[0], pts = t.stops.map(s => `${s.x},${s.y}`).join(' ');
    return `<g class="tr" data-track="${t.id}" style="--c:${t.color}">
    <path class="trail" d="M${first.x},${first.y + 24} V846"/>
    <polyline class="cl" points="${pts}" pathLength="1"/><polyline class="flow" points="${pts}" pathLength="1" style="--d:${ti * 1.7}s"/>
    <g class="hd" data-go="${first.id}" tabindex="0" role="button" aria-label="Open ${esc(t.name)}, ${n} resources"><rect class="card" x="${t.cx - 135}" y="204" width="270" height="98" rx="22"/><rect class="shine" x="${t.cx - 135}" y="204" width="270" height="98" rx="22" fill="url(#shine)"/>
      <circle class="em" cx="${t.cx - 85}" cy="253" r="29"/><path class="ic" transform="translate(${t.cx - 85 - 17} ${253 - 17}) scale(.1328)" d="${P[t.id]}"/>
      <text class="n" x="${t.cx - 42}" y="251" data-n="${n}">${n}</text><text class="t" x="${t.cx - 41}" y="278">${esc(t.name)}</text></g>
    ${t.stops.map((s, i) => { const core = 5 + Math.min(5, s.items.length / 2), f = core * 2.9; return `<g class="st${i ? '' : ' first'}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}, ${esc(t.name)}, ${s.items.length} resources" style="--i:${ti * 4 + i}">
      <circle class="hit" cx="${s.x}" cy="${s.y}" r="30"/><circle class="glow" cx="${s.x}" cy="${s.y}" r="${core * 4.6}" fill="url(#g-${t.id})"/>
      <circle class="halo" cx="${s.x}" cy="${s.y}" r="${core + 7}"/>
      <path class="flare" d="M${s.x},${s.y - f} Q${s.x},${s.y} ${s.x + f},${s.y} Q${s.x},${s.y} ${s.x},${s.y + f} Q${s.x},${s.y} ${s.x - f},${s.y} Q${s.x},${s.y} ${s.x},${s.y - f} Z"/>
      <circle class="ring" cx="${s.x}" cy="${s.y}" r="${core + 7}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" transform="rotate(-90 ${s.x} ${s.y})"/>
      <circle class="core" cx="${s.x}" cy="${s.y}" r="${core}"/><text class="lb" x="${s.x}" y="${s.y + core + 31}" text-anchor="middle">${esc(s.short)}<tspan class="c" dx="7">${s.items.length}</tspan></text></g>`; }).join('')}</g>`;
  };
  return `<svg class="map fresh" viewBox="0 0 1600 1000" role="group" aria-label="Four constellations of skills above a moonlit mountain range">
  <defs><linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="1000"><stop offset="0" stop-color="#020611"/><stop offset=".5" stop-color="#051028"/><stop offset="1" stop-color="#0C2857"/></linearGradient>
  <radialGradient id="dawn" gradientUnits="userSpaceOnUse" cx="800" cy="930" r="1050" gradientTransform="translate(0 558) scale(1 .4)"><stop offset="0" stop-color="#58B6FF" stop-opacity=".6"/><stop offset=".45" stop-color="#2F7BFF" stop-opacity=".2"/><stop offset="1" stop-color="#2F7BFF" stop-opacity="0"/></radialGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#FFE9B8" stop-opacity=".46"/><stop offset=".28" stop-color="#7DBEFF" stop-opacity=".2"/><stop offset=".6" stop-color="#4C97FF" stop-opacity=".07"/><stop offset="1" stop-color="#4C97FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="moon" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#FFFEF6"/><stop offset=".45" stop-color="#FFF0CB"/><stop offset="1" stop-color="#E7C68A"/></radialGradient>
  <linearGradient id="dusk" x1=".2" y1=".1" x2=".95" y2=".95"><stop offset=".45" stop-color="#061230" stop-opacity="0"/><stop offset="1" stop-color="#061230" stop-opacity=".62"/></linearGradient>
  <clipPath id="disc"><circle cx="${mx}" cy="${my}" r="${mr}"/></clipPath>
  <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="tail" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient>
  <filter id="rough" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>
  <radialGradient id="mistg"><stop offset="0" stop-color="#BFE0FF" stop-opacity=".22"/><stop offset="1" stop-color="#BFE0FF" stop-opacity="0"/></radialGradient>
  ${[['r0', '#1A3F7E', '#0F2C5E', 800, 900], ['r1', '#16396F', '#0A2048', 820, 940], ['r2', '#153668', '#071633', 790, 980], ['r3', '#0A1C40', '#030916', 915, 1040]].map(g => `<linearGradient id="${g[0]}" gradientUnits="userSpaceOnUse" x1="0" y1="${g[3]}" x2="0" y2="${g[4]}"><stop offset="0" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient>`).join('')}
  ${TRACKS.map(t => `<radialGradient id="g-${t.id}"><stop offset="0" stop-color="${t.color}" stop-opacity=".55"/><stop offset=".4" stop-color="${t.color}" stop-opacity=".15"/><stop offset="1" stop-color="${t.color}" stop-opacity="0"/></radialGradient>`).join('')}</defs>
  <rect x="-1400" y="-2000" width="4400" height="3800" fill="url(#sky)"/><rect x="-1400" y="300" width="4400" height="900" fill="url(#dawn)"/>
  <g class="par" data-k="5"><g class="sky" fill="#DCEBFF">${sky}</g>
    ${[[980, -40, 0], [300, 250, 7], [1250, 330, 13]].map(s => `<g class="shoot" style="--d:${s[2]}s"><path d="M${s[0]},${s[1]} l-150,52" stroke="url(#tail)"/></g>`).join('')}</g>
  <g class="par" data-k="9"><g class="moon"><circle class="mh" cx="${mx}" cy="${my}" r="250" fill="url(#halo)"/><circle cx="${mx}" cy="${my}" r="${mr + 9}" fill="#FFE9B8" opacity=".16"/>
    <circle cx="${mx}" cy="${my}" r="${mr}" fill="url(#moon)"/><g clip-path="url(#disc)"><g fill="#C9A468" opacity=".42">${[[-18, -14, 11], [16, 8, 15], [-22, 22, 7], [24, -24, 6], [2, 34, 8], [-38, 2, 5], [34, 30, 5]].map(c => `<circle cx="${mx + c[0]}" cy="${my + c[1]}" r="${c[2]}"/>`).join('')}</g>
    <g fill="none" stroke="#FFFBEA" stroke-width="1.2" opacity=".55">${[[-18, -14, 11], [16, 8, 15], [-22, 22, 7]].map(c => `<path d="M${mx + c[0] - c[2] * .8},${my + c[1] + c[2] * .55} a${c[2]},${c[2]} 0 0 0 ${c[2] * 1.5},${c[2] * .3}"/>`).join('')}</g>
    <rect x="${mx - mr}" y="${my - mr}" width="${mr * 2}" height="${mr * 2}" fill="url(#dusk)"/></g></g></g>
  <g class="par" data-k="13"><path d="${haze.d}" fill="url(#r0)" opacity=".75"/><path d="${far.d}" fill="url(#r1)"/><path class="rim" d="${far.rim}"/></g>
  <ellipse class="mist" cx="420" cy="905" rx="760" ry="58" fill="url(#mistg)"/>
  <g class="par" data-k="20"><path d="${mid.d}" fill="url(#r2)"/><path class="rim strong" d="${mid.rim}"/>
    <g class="flag"><path d="M800,${(mid.top + 2).toFixed(0)} v-32"/><path class="pen" d="M800,${(mid.top - 30).toFixed(0)} l21,6.500 l-21,6.500 z"/></g></g>
  <ellipse class="mist b" cx="1180" cy="948" rx="820" ry="52" fill="url(#mistg)"/>
  <g class="par" data-k="30"><path d="${near.d}" fill="url(#r3)"/><g fill="#040B1D">${pines}</g></g>
  <g class="title" aria-hidden="true"><text class="h" x="62" y="126">${TITLE('tspan')}</text><path class="swash" d="M0,0"/><text class="sub" x="66" y="182"><tspan class="was2">${money(VALUE)}</tspan> of courses. Yours for <tspan class="now">$0.</tspan></text><path class="strike" d="M0,0"/></g>
  <g class="deco" aria-hidden="true">
    <g transform="translate(1012 100) rotate(-8)"><circle class="sd" r="61"/><circle class="sd2" r="33"/><g>${still() ? '' : '<animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/>'}<path id="sealp" d="M0,-43 a43,43 0 1 1 -0.010,0" fill="none"/><text class="stx"><textPath href="#sealp" textLength="262">FREE FOR THE COMMUNITY • NO SIGNUP • NO PAYWALL •</textPath></text></g><text class="z" y="15" text-anchor="middle">$0</text></g>
    <g class="hand" transform="rotate(-6 1150 150)"><text x="1100" y="158">yes, all of it</text><path d="M1094,150 q-13,-1 -20,-11 m0,0 l1,9 m-1,-9 l9,2"/></g>
    <g class="hand"><text x="862" y="696" text-anchor="end">start at</text><text x="862" y="721" text-anchor="end">the bottom</text><path d="M870,708 q11,-6 22,0 m0,0 l-4,-8 m4,8 l-9,1"/></g>
  </g>
  ${TRACKS.map(track).join('')}</svg>`;
}

/* ---------- the panel ---------- */
const CTA: Record<string, string> = { Course: 'Start free', Video: 'Watch free' };
const row = (i: any[], tag = '', pick = 'top pick') => `<li class="res${S.done.has(i[1]) ? ' is-done' : ''}${i[6] ? ' best' : ''}"><label class="ck"><input type="checkbox" data-url="${esc(i[1])}" ${S.done.has(i[1]) ? 'checked' : ''} aria-label="Mark ${esc(i[0])} as learned"><span></span></label>
  <div>${i[6] ? `<span class="pick">${pick}</span>` : ''}<a href="${esc(i[1])}" ${ext}>${esc(i[0])}</a><p>${esc(i[4])}</p>${i[7] ? `<p class="was">Used to cost <s>${money(i[7])}</s>. Free now.</p>` : ''}<p class="meta"><span class="kind k-${i[3].toLowerCase()}">${icon(isCourse(i) ? 'course' : isVideo(i) ? 'video' : 'read', 'ki')}${i[3]}</span>${i[5] ? `<span class="len">${esc(i[5])}</span>` : ''}<span>${esc(i[2])}</span>${tag}<a class="go" href="${esc(i[1])}" ${ext} tabindex="-1" aria-hidden="true">${CTA[i[3]] || 'Open free'}</a></p></div></li>`;
const bar = (d: number, n: number, label = 'learned') => `<div class="prog"><div class="bar"><i style="width:${(d / n) * 100}%"></i></div><p class="mono">${d} of ${n} ${label}</p></div>`;
const TABS: [string, string, number][] = [['start', 'Start', 0], ['courses', 'Courses', COURSES], ['videos', 'Videos', VIDEOS], ['guides', 'Guides', READS], ...Object.entries(EXTRA).map(([id, x]) => [id, x.label, x.items.length] as [string, string, number])];
const tabs = (on = '') => `<nav class="tabs" aria-label="Browse">${TABS.map(([id, label, n]) => `<button class="tab${on === id ? ' on' : ''}" data-go="${id}"${on === id ? ' aria-current="page"' : ''}>${label}${n ? `<i>${n}</i>` : ''}</button>`).join('')}</nav>`;
const tagFor = (st: any) => `<button class="tag" data-go="${st.id}" style="--c:${st.track.color}">${esc(st.name)}</button>`;
const haul = () => `<p class="haul"><span>Claimed so far</span><b>${money(claimed())}</b><span>of ${money(VALUE)}</span></p>`;
let counted = false;
/** The receipt total runs down from the estimate to zero, once. */
function countdown() {
  const el = document.querySelector<HTMLElement>('.rcpt.first .cnt'); if (!el || counted) return; counted = true; if (still()) return;
  const t0 = performance.now() + 700, tick = (now: number) => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (now - t0) / 1500)); el.textContent = '$' + (VALUE * Math.pow(1 - p, 3)).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); if (p < 1) requestAnimationFrame(tick); };
  el.textContent = money(VALUE) + '.00'; requestAnimationFrame(tick);
}

function panel() {
  const el = $('.panel'), q = S.q.trim().toLowerCase(), s = byId(S.stop), g = GOALS.find(x => x.id === S.goal);
  document.body.classList.toggle('has-stop', !!s || !!q || !!g || S.tab !== 'start');
  const back = `<button class="txt" data-close>${S.tab === 'start' ? 'Back to all tracks' : 'Back to ' + TABS.find(t => t[0] === S.tab)![1].toLowerCase()}</button>`;
  if (q) {
    const hits = STOPS.flatMap(st => st.items.filter(i => (i[0] + ' ' + i[2] + ' ' + i[3] + ' ' + i[4] + ' ' + st.name + ' ' + st.track.name).toLowerCase().includes(q)).map(i => ({ i, st })));
    el.innerHTML = `<div class="pin">${tabs()}<button class="txt" data-clear>Clear search</button><p class="eyebrow">Search</p><h2>${hits.length} ${hits.length === 1 ? 'result' : 'results'} for \u201C${esc(S.q.trim())}\u201D</h2>
      ${hits.length ? `<ul class="list">${hits.slice(0, 80).map(h => row(h.i, tagFor(h.st))).join('')}</ul>` : '<p class="lead">Nothing matches. Try a tool such as Webflow, or a topic such as pricing.</p>'}</div>`;
    return;
  }
  if (g) {   // a problem someone arrived with: the first lessons that fix it, in order
    const sk = g.skills.map(id => byId(id)!), its = sk.flatMap(st => st.items.filter(i => i[6] || isCourse(i) || isVideo(i)).slice(0, 4).map(i => ({ i, st })));
    el.innerHTML = `<div class="pin" style="--c:var(--gold)">${tabs()}${back}<p class="eyebrow"><span class="pill">Fix this</span><span class="mono">${esc(g.who)}</span></p>
      <h2>\u201C${esc(g.pain)}\u201D</h2><p class="lead">${esc(g.about)}</p><p class="mono sum">${its.length} free lessons, in order. Tick them off as you go.</p>${bar(doneIn(its.map(x => x.i)), its.length, 'done')}
      <ul class="list">${its.map(x => row(x.i, tagFor(x.st))).join('')}</ul>
      <p class="more">Want to go deeper? Open a full skill.</p><div class="chips">${sk.map(st => `<button class="chip" data-go="${st.id}">${esc(st.name)}</button>`).join('')}</div></div>`;
    return;
  }
  const x = EXTRA[S.tab];
  if (!s && x) {   // places to go, not lessons: no tick boxes here
    el.innerHTML = `<div class="pin">${tabs(S.tab)}<h2>${esc(x.title)}</h2><p class="lead">${esc(x.lead)}</p>
      <ul class="list">${x.items.map(i => `<li class="res plain"><div><a href="${esc(i[1])}" ${ext}>${esc(i[0])}</a><p>${esc(i[4])}</p><p class="meta"><span class="kind">${esc(i[3])}</span><span>${esc(i[2])}</span><a class="go" href="${esc(i[1])}" ${ext} tabindex="-1" aria-hidden="true">${x.cta}</a></p></div></li>`).join('')}</ul>
      <div class="show"><p><b>Know a better one?</b> Send it to me on X.</p><a class="btn" href="${CONFIG.X_PROFILE}" ${ext}>Message @${CONFIG.X_USERNAME}</a></div></div>`;
    return;
  }
  if (!s && S.tab !== 'start') {   // everything of one kind, in one list
    const is = S.tab === 'courses' ? isCourse : S.tab === 'videos' ? isVideo : (i: any[]) => !isCourse(i) && !isVideo(i);
    const groups = TRACKS.map(t => ({ t, its: STOPS.filter(st => st.track.id === t.id).flatMap(st => st.items.filter(is).map(i => ({ i, st }))) })).filter(x => x.its.length), n = groups.reduce((a, x) => a + x.its.length, 0);
    const head = S.tab === 'courses' ? [`${n} free courses`, `Full courses with lessons in order. Paid courses like these average ${money(CONFIG.PAID_AVG)} each. Here they cost nothing.`] : S.tab === 'videos' ? [`${n} free video lessons`, 'Talks and lessons you can watch in one sitting.'] : [`${n} guides, docs and templates`, 'Things to read, copy and reuse.'];
    el.innerHTML = `<div class="pin">${tabs(S.tab)}<h2>${head[0]}</h2><p class="lead">${head[1]}</p>${S.tab === 'courses' ? haul() : ''}
      <div class="chips" role="group" aria-label="Filter by track"><button class="chip${S.trk === 'all' ? ' on' : ''}" data-trk="all" aria-pressed="${S.trk === 'all'}">All</button>${groups.map(x => `<button class="chip${S.trk === x.t.id ? ' on' : ''}" data-trk="${x.t.id}" aria-pressed="${S.trk === x.t.id}">${esc(x.t.name)} ${x.its.length}</button>`).join('')}</div>
      ${groups.filter(x => S.trk === 'all' || S.trk === x.t.id).map(x => `<h3 class="grp" style="--c:${x.t.color}">${icon(x.t.id)}${esc(x.t.name)}<span class="mono">${doneIn(x.its.map(y => y.i))}/${x.its.length}</span></h3><ul class="list">${x.its.map(y => row(y.i, tagFor(y.st))).join('')}</ul>`).join('')}</div>`;
    return;
  }
  if (!s) {
    el.innerHTML = `<div class="pin intro">${tabs('start')}<h1>${TITLE('em')}</h1>
      <p class="hook"><s>${money(VALUE)}</s> of courses. Yours for <em>$0.</em></p>
      <div class="rc"><div class="rcpt${counted ? '' : ' first'}"><p class="rh"><span>${esc(CONFIG.SITE_NAME)}</span><span>No. 2027</span></p>
        <dl><div><dt><b>${COURSES}</b> courses \u00D7 ${money(CONFIG.PAID_AVG)} avg.</dt><dd>${money(VALUE)}.00</dd></div><div><dt><b>${VIDEOS}</b> video lessons</dt><dd>on the house</dd></div><div><dt><b>${READS}</b> guides and templates</dt><dd>on the house</dd></div><div class="off"><dt>Community discount</dt><dd>\u2212${money(VALUE)}.00</dd></div></dl>
        <p class="rt"><span>You pay</span><span class="tot"><span class="cnt">$0.00</span><svg class="circ" viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true"><path d="M10,25 C5,11 38,3 68,4 C98,5 117,14 113,27 C109,39 72,42 42,40 C17,38 3,31 11,17"/></svg></span></p>
        <p class="scrib" aria-hidden="true">yes, really.</p></div></div>
      <details class="how"><summary>How is ${money(VALUE)} worked out?</summary><p>${COURSES} full courses \u00D7 ${money(CONFIG.PAID_AVG)}, the average price of a paid online course in <a href="${CONFIG.PAID_SOURCE}" ${ext}>Podia\u2019s study of 132,009 course sales</a>. The ${VIDEOS} videos and ${READS} guides are not counted. It is an estimate of what similar paid courses cost, not a price these courses charge.</p></details>
      <div class="acts"><button class="btn primary" data-go="courses">Grab the courses</button><a class="btn" href="${shareURL()}" ${ext}>Share on X</a></div>
      <div class="pains"><p class="ph">What are you stuck on?</p><div class="pg">${GOALS.map(x => `<button class="pain" data-go="${x.id}"><b>${esc(x.pain)}</b><small>${esc(x.who)}</small></button>`).join('')}<button class="pain" data-go="jobs"><b>I want a remote job</b><small>Students, juniors</small></button><button class="pain" data-go="founders"><b>I want to meet founders</b><small>Designers, builders</small></button></div></div>
      <p class="ph">Or learn a whole track</p>
      <div class="tracks">${TRACKS.map(t => { const it = all(t), d = doneIn(it); return `<button class="trk" data-go="${t.stops[0].id}" style="--c:${t.color}"><span class="em">${icon(t.id)}</span><span class="nm"><b>${esc(t.name)}</b><small>${esc(t.about)}</small></span><span class="mono">${d}/${it.length}</span><span class="bar"><i style="width:${(d / it.length) * 100}%"></i></span></button>`; }).join('')}</div>
      ${bar(S.done.size, TOTAL)}${claimed() ? haul() : ''}
      <div class="show"><p><b>Building something?</b> Post it on X and tag @${CONFIG.X_USERNAME} so the rest of us can see it.</p><a class="btn" href="${showURL()}" ${ext}>Show my product</a></div>
      <div class="me"><img src="${ahmad}" alt="" width="48" height="48"><p>${esc(CONFIG.NOTE)} <a href="${CONFIG.X_PROFILE}" ${ext}>Follow @${CONFIG.X_USERNAME}</a></p><span class="sig" aria-hidden="true">${CONFIG.CREATOR_SHORT_NAME}</span></div>
      <footer><p><strong>${CONFIG.ATTRIBUTION}</strong></p><p>Tick what you finish and your progress is saved in this browser. Collected by ${CONFIG.CREATOR_NAME}, ${CONFIG.LINKS_COLLECTED}. Every link goes to the original creator.</p>
      <p class="links"><a href="${CONFIG.CALENDLY}" ${ext}>Work with me</a><a href="mailto:${CONFIG.EMAIL}">${CONFIG.EMAIL}</a></p></footer></div>`;
    countdown();
    return;
  }
  const t = s.track, kinds = [...new Set(s.items.map(i => i[3]))], items = s.items.filter(i => S.filter === 'All' || i[3] === S.filter), d = doneIn(s.items), k = s.n - 1, full = d === s.items.length;
  el.innerHTML = `<div class="pin" style="--c:${t.color}">${tabs()}${back}
    <p class="eyebrow"><span class="pill">${esc(t.name)}</span><span class="mono">Skill ${s.n} of ${t.stops.length}</span></p>
    <h2>${esc(s.name)}</h2><p class="lead">${esc(s.about)}</p><p class="mono sum">${lessons(s.items)} courses and videos, ${s.items.length - lessons(s.items)} to read. All free.</p>${bar(d, s.items.length)}
    ${kinds.length > 1 ? `<div class="chips" role="group" aria-label="Filter by type">${['All', ...kinds].map(x => `<button class="chip${S.filter === x ? ' on' : ''}" data-kind="${x}" aria-pressed="${S.filter === x}">${x}</button>`).join('')}</div>` : ''}
    <ul class="list">${items.map(i => row(i, '', 'start with this')).join('')}</ul>
    <button class="btn wide" data-all="${full ? 'off' : 'on'}">${full ? 'Clear this skill' : 'Mark all as learned'}</button>
    <nav class="steps">${k > 0 ? `<button class="btn" data-go="${t.stops[k - 1].id}"><small>Previous skill</small>${esc(t.stops[k - 1].name)}</button>` : '<span></span>'}${k < t.stops.length - 1 ? `<button class="btn" data-go="${t.stops[k + 1].id}"><small>Next skill</small>${esc(t.stops[k + 1].name)}</button>` : ''}</nav></div>`;
}

/* ---------- camera: the whole sky, or one constellation ---------- */
const svg = () => $<SVGSVGElement>('.map');
let vb = [0, 0, 1600, 1000], anim = 0;
function view(): number[] {
  const st = $('.stage').getBoundingClientRect(); if (st.width < 2 || st.height < 2) return vb.slice();   // hidden behind an open skill on phones
  const t = byId(S.stop)?.track, phone = matchMedia('(max-width: 900px)').matches;
  const padR = phone ? 0 : Math.max(0, st.right - $('.panel').getBoundingClientRect().left + 8), padT = phone ? 0 : 64, rw = Math.max(200, st.width - padR), rh = Math.max(200, st.height - padT), a = rw / rh;   // the area not covered by glass
  let [x, y, w, h] = t && !phone ? [t.cx - 215, 200, 430, 650] : phone ? [0, 330, 1600, 670] : [0, 0, 1600, 1000];
  if (w / h < a) { const nw = h * a; x -= (nw - w) / 2; w = nw; } else { const nh = w / a; y -= phone ? nh - h : (nh - h) / 2; h = nh; }
  const k = w / rw; return [x, y - padT * k, w + padR * k, h + padT * k];   // grow the view under the panel and the top bar
}
function camera(instant = false) {
  const to = view(), from = vb.slice(), t0 = performance.now(), hold = instant || still();
  cancelAnimationFrame(anim);
  const step = (now: number) => { const p = hold ? 1 : Math.min(1, (now - t0) / 620), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; vb = from.map((v, i) => v + (to[i] - v) * e); svg().setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); if (p < 1) anim = requestAnimationFrame(step); };
  step(t0);
}

/* ---------- keeping the map, the list and the panel in step ---------- */
let painted = false;
function paint() {
  const sel = byId(S.stop), goal = GOALS.find(x => x.id === S.goal);
  svg().classList.toggle('goal', !!goal);
  document.querySelectorAll<SVGGElement>('.st').forEach(g => { const s = byId(g.dataset.id!)!, f = doneIn(s.items) / s.items.length; g.classList.toggle('on', s.id === S.stop); g.classList.toggle('hl', !!goal && goal.skills.includes(s.id));
    if (f === 1 && !g.classList.contains('full') && painted) { g.classList.add('burst'); setTimeout(() => g.classList.remove('burst'), 1100); }   // a skill just got finished
    g.classList.toggle('full', f === 1); $<SVGCircleElement>('.ring', g).setAttribute('stroke-dashoffset', (100 * (1 - f)).toFixed(1)); });
  document.querySelectorAll<SVGGElement>('.tr').forEach(g => g.classList.toggle('off', !!sel && g.dataset.track !== sel.track.id));
  svg().classList.toggle('zoom', !!sel);
  document.querySelectorAll<HTMLElement>('.ms').forEach(b => { const s = byId(b.dataset.go!)!; $('.mono', b).textContent = `${doneIn(s.items)}/${s.items.length}`; });
  painted = true;
  $('.crumb').innerHTML = goal ? `<button data-go="start">Map</button><i>/</i><span>Fix this</span><i>/</i><span>${esc(goal.pain)}</span>` : sel ? `<button data-go="start">Map</button><i>/</i><button data-go="${sel.track.stops[0].id}">${esc(sel.track.name)}</button><i>/</i><span>${esc(sel.name)}</span>` : '';
}
function go(id: string | null, push = true) {
  if (TABS.some(t => t[0] === id)) { S.tab = id!; S.trk = 'all'; }   // a tab, a problem or a skill: they all come through here
  S.stop = byId(id) ? id : null; S.goal = GOALS.some(g => g.id === id) ? id : null; S.filter = 'All';
  if (S.q) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; }
  const h = S.stop || S.goal || (S.tab === 'start' ? '' : S.tab);
  if (push) history.replaceState(null, '', h ? '#' + h : location.pathname + location.search);
  if (S.stop) svg().classList.remove('fresh');
  panel(); paint(); camera(); $('.panel').scrollTop = 0; hideTip();
  const pin = $('.pin'); pin.classList.remove('enter'); void pin.offsetWidth; pin.classList.add('enter');
  if ((S.stop || S.goal || S.tab !== 'start') && matchMedia('(max-width: 900px)').matches) scrollTo(0, 0);
}

/* ---------- page ---------- */
$('#app').innerHTML = `<header class="top"><a class="brand" href="./" aria-label="${CONFIG.SITE_NAME}, home"><svg viewBox="0 0 34 24" aria-hidden="true"><path d="M4 20 L12 12 L20 15 L29 4" fill="none" stroke="#6CCBFF" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><circle cx="4" cy="20" r="2.4" fill="#6CCBFF"/><circle cx="12" cy="12" r="2.4" fill="#6CCBFF"/><circle cx="20" cy="15" r="2.4" fill="#6CCBFF"/><circle cx="29" cy="4" r="3.2" fill="#fff"/></svg><b>${esc(CONFIG.SITE_NAME)}</b></a>
  <label class="search"><span class="sr">Search all resources</span><input type="search" placeholder="Search ${TOTAL} free resources" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd></label>
  <a class="by" href="${CONFIG.X_PROFILE}" ${ext}><img src="${ahmad}" alt="" width="28" height="28">by ${CONFIG.CREATOR_SHORT_NAME}</a></header>
  <main><section class="stage" aria-label="Map"><nav class="crumb" aria-label="Where you are"></nav>${scene()}<div class="tip" role="tooltip" hidden></div></section><aside class="panel" aria-live="polite"></aside>
  <section class="lines" aria-label="All skills">${TRACKS.map(t => `<div class="ml" style="--c:${t.color}"><h3>${esc(t.name)}<span class="mono">${all(t).length}</span></h3><ol>${t.stops.map(s => `<li><button class="ms" data-go="${s.id}"><span>${esc(s.name)}</span><span class="mono"></span></button></li>`).join('')}</ol></div>`).join('')}</section></main>`;

/* a glass card that follows the star under the pointer */
const tip = () => $('.tip');
function hideTip() { tip().hidden = true; }
function showTip(g: SVGGElement) {
  const s = byId(g.dataset.id!)!, el = tip(), c = $('.core', g).getBoundingClientRect(), st = $('.stage').getBoundingClientRect(), d = doneIn(s.items);
  el.style.setProperty('--c', s.track.color);
  el.innerHTML = `<p class="eyebrow"><span class="pill">${esc(s.track.name)}</span></p><b>${esc(s.name)}</b><p>${esc(s.about)}</p><p class="mono">${lessons(s.items)} courses and videos, ${s.items.length} free in all${d ? `, ${d} learned` : ''}</p>`;
  el.hidden = false;
  const w = el.offsetWidth, h = el.offsetHeight, limit = $('.panel').getBoundingClientRect().left - st.left - 12;
  let x = c.right - st.left + 18, y = c.top - st.top - 18; if (x + w > limit) x = c.left - st.left - w - 18; y = Math.max(76, Math.min(st.height - h - 12, y));
  el.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
}
$('.map').addEventListener('pointerover', e => { if ((e as PointerEvent).pointerType === 'touch') return; const g = (e.target as Element).closest<SVGGElement>('.st'); if (g) showTip(g); });
$('.map').addEventListener('pointerout', e => { if ((e.target as Element).closest('.st')) hideTip(); });
$('.map').addEventListener('focusin', e => { const g = (e.target as Element).closest<SVGGElement>('.st'); if (g && g.matches(':focus-visible')) showTip(g); });
$('.map').addEventListener('focusout', hideTip);
/* the layers drift a little with the pointer, far ones least */
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const layers = [...document.querySelectorAll<SVGGElement>('.par')];
  $('.stage').addEventListener('pointermove', e => { const r = $('.stage').getBoundingClientRect(), dx = ((e as PointerEvent).clientX - r.left) / r.width - .5, dy = ((e as PointerEvent).clientY - r.top) / r.height - .5; layers.forEach(l => { const k = +l.dataset.k!; l.style.transform = `translate(${(-dx * k).toFixed(1)}px, ${(-dy * k * .5).toFixed(1)}px)`; }); });
}
/* the four totals count up once */
document.querySelectorAll<SVGTextElement>('.hd .n').forEach(t => { const n = +t.dataset.n!, t0 = performance.now() + 500; if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; t.textContent = '0'; const tick = (now: number) => { const p = Math.max(0, Math.min(1, (now - t0) / 1100)); t.textContent = String(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
$('.map').addEventListener('click', e => { const g = (e.target as Element).closest<SVGGElement>('.st'); if (g) go(g.dataset.id!); });
$('.map').addEventListener('keydown', e => { const k = (e as KeyboardEvent).key; if (k !== 'Enter' && k !== ' ') return; const t = (e.target as Element).closest<SVGGElement>('.st,.hd'); if (t) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); } });
/* after someone opens their first resource, one small ask. It never blocks anything and it is shown once. */
const NUDGE = KEY + '-asked';
function nudge() {
  try { if (localStorage.getItem(NUDGE)) return; localStorage.setItem(NUDGE, '1'); } catch { return; }
  const el = document.createElement('div'); el.className = 'nudge'; el.setAttribute('role', 'status');
  el.innerHTML = `<p><b>Found something useful?</b> Follow for the next free drop.</p><div><a class="btn primary" href="${CONFIG.X_PROFILE}" ${ext} data-nudge>Follow @${CONFIG.X_USERNAME}</a><button class="txt" data-nudge>Not now</button></div>`;
  $('main').append(el);
}
document.addEventListener('click', e => {
  const t = e.target as Element, g = t.closest<HTMLElement>('[data-go]');
  if (t.closest('[data-nudge]')) { document.querySelector('.nudge')?.remove(); if (t.closest('button')) return; }
  if (t.closest('.res a')) setTimeout(nudge, 700);
  if (g) return go(g.dataset.go!);
  if (t.closest('[data-close]')) return go(null);
  if (t.closest('[data-clear]')) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; panel(); return; }
  const c = t.closest<HTMLElement>('[data-kind]'); if (c) { S.filter = c.dataset.kind as any; panel(); return; }
  const k = t.closest<HTMLElement>('[data-trk]'); if (k) { S.trk = k.dataset.trk!; panel(); return; }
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
addEventListener('keydown', e => { if (e.key === '/' && !(e.target as Element).matches('input, textarea')) { e.preventDefault(); $<HTMLInputElement>('.search input').focus(); return; }
  if (e.key === 'Escape') { if (S.q) { S.q = ''; $<HTMLInputElement>('.search input').value = ''; panel(); } else if (S.stop || S.goal) go(null); else if (S.tab !== 'start') go('start'); } });
/* a pen stroke under the one word that matters, placed once the fonts have loaded */
const pen = () => { try { const h = $<SVGTextElement>('.title .h'), a = h.getStartPositionOfChar(7), b = h.getEndPositionOfChar(9), w = b.x - a.x; $('.swash').setAttribute('d', `M${(a.x - 4).toFixed(0)},${a.y + 15} q${(w * .3).toFixed(0)},-9 ${(w * .56).toFixed(0)},-4 t${(w * .5).toFixed(0)},-2 M${(a.x + w * .3).toFixed(0)},${a.y + 26} q${(w * .3).toFixed(0)},-6 ${(w * .6).toFixed(0)},-3`); const sb = $<SVGTextElement>('.title .sub'), p = sb.getStartPositionOfChar(0), e = sb.getEndPositionOfChar(money(VALUE).length - 1); $('.strike').setAttribute('d', `M${(p.x - 6).toFixed(0)},${p.y - 6} L${(e.x + 7).toFixed(0)},${e.y - 15} M${(p.x + 2).toFixed(0)},${p.y - 12} L${(e.x + 3).toFixed(0)},${e.y - 9}`); } catch { /* the title is not drawn on phones */ } };
(document as any).fonts?.ready.then(pen);
addEventListener('hashchange', () => go(location.hash.slice(1) || null, false));
addEventListener('resize', () => camera(true));
// Inside Claude's viewer a new version reloads the page: hand back the open skill and the search so nothing is lost.
const hot = (window as any).claude?.hot;
const boot = (d: any = {}) => { vb = view(); go(d.stop || location.hash.slice(1) || null, false); camera(true); if (d.q) { S.q = d.q; $<HTMLInputElement>('.search input').value = d.q; panel(); } };
try { hot?.snapshot?.(() => ({ stop: S.stop || S.goal || (S.tab === 'start' ? null : S.tab), q: S.q })); } catch { /* not in the viewer */ }
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
(window as any).__sm = { TRACKS, STOPS, GOALS, TOTAL, LESSONS, HOURS, COURSES, VIDEOS, VALUE, pen, state: S };
