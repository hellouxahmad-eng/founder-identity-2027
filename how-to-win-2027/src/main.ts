import './style.css';
import { CONFIG } from './config';
import { TRACKS, STOPS, ALL, TOTAL, LESSONS } from './data';
import { GOALS } from './goals';
import { EXTRA } from './extra';
import ahmad from './assets/ahmad.jpg';

/* A landing page that sells the library, then white list screens under a blue header. `view` is '' for home, or the id of a section, a problem or a skill. */
type S = { view: string; trk: string; q: string; done: Set<string> };
const KEY = 'how-to-win-2027';
const load = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...S.done])); } catch { /* private mode: progress lasts for this visit */ } };
const known = new Set(ALL.map(i => i[1]));
const S: S = { view: '', trk: 'all', q: '', done: new Set(load().filter(u => known.has(u))) };

const esc = (t: string) => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const $ = <T extends Element = HTMLElement>(q: string, r: ParentNode = document) => r.querySelector<T>(q)!;
const byId = (id: string | null) => STOPS.find(s => s.id === id);
const ext = 'target="_blank" rel="noopener noreferrer"';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const site = () => CONFIG.WEBSITE_URL || (/^https?:/.test(location.origin) && !/localhost|127\.0\.0\.1/.test(location.host) ? location.origin : '');
const isCourse = (i: any[]) => i[3] === 'Course', isVideo = (i: any[]) => i[3] === 'Video', isRead = (i: any[]) => !isCourse(i) && !isVideo(i);
/** The estimate: full courses only, each at the average price of a paid online course. Videos and guides count as nothing. */
const COURSES = ALL.filter(isCourse).length, VIDEOS = ALL.filter(isVideo).length, READS = TOTAL - LESSONS, VALUE = COURSES * CONFIG.PAID_AVG;
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const claimed = () => ALL.filter(i => isCourse(i) && S.done.has(i[1])).length * CONFIG.PAID_AVG;
const post = (t: string) => `https://x.com/intent/post?text=${encodeURIComponent(t.trim())}`;
const shareURL = () => post(`Designers who need clients. Founders with no users.\n\n${COURSES} free courses and ${VIDEOS} free videos that fix both. Paid courses like these would cost about ${money(VALUE)}.\n\nHere it is $0, no signup.\n\n${site()}`);
const showURL = () => post(`What I am building:\n\n\n\n@${CONFIG.X_USERNAME} ${site()}`);

const SECTIONS: [id: string, label: string, n: number][] = [['courses', 'Courses', COURSES], ['videos', 'Videos', VIDEOS], ['guides', 'Guides', READS], ...Object.entries(EXTRA).map(([id, x]) => [id, x.label, x.items.length] as [string, string, number]), ['skills', 'Skills', STOPS.length], ['about', 'About', 0]];
const PAINS: [id: string, text: string][] = [...GOALS.map(g => [g.id, g.pain] as [string, string]), ['jobs', 'I want a remote job'], ['founders', 'I want to meet founders']];
const valid = (id: string | null) => !!id && (SECTIONS.some(s => s[0] === id) || GOALS.some(g => g.id === id) || !!byId(id));
const parent = (v: string) => byId(v) ? 'skills' : '';

/* ---------- rows ---------- */
const CTA: Record<string, string> = { Course: 'Start free', Video: 'Watch free' };
const tagFor = (st: any) => `<button class="tag" data-go="${st.id}">${esc(st.name)}</button>`;
const row = (i: any[], n: number, tag = '', pick = false) => `<li class="r${S.done.has(i[1]) ? ' is' : ''}"><span class="no">${n}.</span>
  <div><a class="rt" href="${esc(i[1])}" ${ext}>${esc(i[0])}</a><p class="rn">${esc(i[4])}</p><p class="rm">${pick && i[6] ? '<b>Start here</b>' : ''}<span class="kind">${i[3]}</span>${i[5] ? `<span>${esc(i[5])}</span>` : ''}<span>${esc(i[2])}</span>${i[7] ? `<span class="was">Used to cost <s>${money(i[7])}</s></span>` : ''}${tag}</p></div>
  <div class="ra"><a class="pill" href="${esc(i[1])}" ${ext} tabindex="-1" aria-hidden="true">${CTA[i[3]] || 'Open free'}</a><label class="ck"><input type="checkbox" data-url="${esc(i[1])}" ${S.done.has(i[1]) ? 'checked' : ''} aria-label="Mark ${esc(i[0])} as done"><span>Done</span></label></div></li>`;
const plain = (i: string[], n: number) => `<li class="r"><span class="no">${n}.</span><div><a class="rt" href="${esc(i[1])}" ${ext}>${esc(i[0])}</a><p class="rn">${esc(i[4])}</p><p class="rm"><span class="kind">${esc(i[3])}</span><span>${esc(i[2])}</span></p></div><div class="ra"><a class="pill" href="${esc(i[1])}" ${ext} tabindex="-1" aria-hidden="true">Open</a></div></li>`;
const goalItems = (g: { skills: string[] }) => g.skills.map(id => byId(id)!).flatMap(st => st.items.filter(i => i[6] || isCourse(i) || isVideo(i)).slice(0, 5).map(i => ({ i, st })));
const doneIn = (items: any[]) => items.filter(i => S.done.has(i[1])).length;
const haul = () => `<p class="haul">Claimed so far <b>${money(claimed())}</b> of ${money(VALUE)}</p>`;

/* ---------- a list screen: everything up to the first </h2> sits in the blue header, the rest on white ---------- */
function sheet(): string {
  const v = S.view, q = S.q.trim().toLowerCase(), s = byId(v), g = GOALS.find(x => x.id === v), x = EXTRA[v];
  if (q) {
    const hits = STOPS.flatMap(st => st.items.filter(i => (i[0] + ' ' + i[2] + ' ' + i[3] + ' ' + i[4] + ' ' + st.name + ' ' + st.track.name).toLowerCase().includes(q)).map(i => ({ i, st })));
    return `<p class="lead">Search</p><h2>${hits.length} ${hits.length === 1 ? 'result' : 'results'} for \u201C${esc(S.q.trim())}\u201D</h2>${hits.length ? `<ol class="rows">${hits.slice(0, 80).map((h, k) => row(h.i, k + 1, tagFor(h.st))).join('')}</ol>` : '<p class="lead">Nothing matches. Try a tool such as Webflow, or a topic such as pricing.</p>'}`;
  }
  if (g) {   // a problem someone arrived with: the first lessons that fix it, in order
    const sk = g.skills.map(id => byId(id)!), its = goalItems(g);
    return `<p class="lead">Fix this. ${esc(g.who)}.</p><h2>\u201C${esc(g.pain)}\u201D</h2><p class="lead">${esc(g.about)} ${its.length} free lessons, in order. ${doneIn(its.map(y => y.i))} done.</p>
      <ol class="rows">${its.map((y, k) => row(y.i, k + 1, tagFor(y.st), true)).join('')}</ol>
      <p class="lead more">Go deeper. Open a full skill.</p><ol class="big two">${sk.map((st, k) => `<li><button data-go="${st.id}"><span class="no">${k + 1}.</span>${esc(st.name)}</button></li>`).join('')}</ol>`;
  }
  if (s) {
    const t = s.track, k = s.n - 1, d = doneIn(s.items);
    return `<p class="lead">${esc(t.name)}. Skill ${s.n} of ${t.stops.length}.</p><h2>${esc(s.name)}</h2><p class="lead">${esc(s.about)} ${s.items.filter(i => !isRead(i)).length} courses and videos, ${s.items.filter(isRead).length} to read. ${d} of ${s.items.length} done.</p>
      <ol class="rows">${s.items.map((i, n) => row(i, n + 1, '', true)).join('')}</ol>
      <p class="steps">${k > 0 ? `<button data-go="${t.stops[k - 1].id}">Previous: ${esc(t.stops[k - 1].name)}</button>` : '<span></span>'}${k < t.stops.length - 1 ? `<button data-go="${t.stops[k + 1].id}">Next: ${esc(t.stops[k + 1].name)}</button>` : ''}</p>`;
  }
  if (x) return `<p class="lead">${esc(x.lead)}</p><h2>${esc(x.title)}</h2><ol class="rows">${x.items.map((i, n) => plain(i, n + 1)).join('')}</ol><p class="lead more">Know a better one? <a href="${CONFIG.X_PROFILE}" ${ext}>Send it to @${CONFIG.X_USERNAME} on X.</a></p>`;
  if (v === 'skills') return `<p class="lead">${STOPS.length} skills in ${TRACKS.length} tracks. Each one is a list that starts with the best free course.</p><h2>Pick a skill</h2>
    <div class="cols">${TRACKS.map(t => `<div><h3>${esc(t.name)}</h3><ol class="mid">${STOPS.filter(st => st.track.id === t.id).map(st => `<li><button data-go="${st.id}"><span class="no">${st.n}.</span><span>${esc(st.name)}<sup>${st.items.length}</sup></span></button></li>`).join('')}</ol></div>`).join('')}</div>`;
  if (v === 'about') return `<p class="lead">${CONFIG.ATTRIBUTION}</p><h2>How is ${money(VALUE)} worked out?</h2>
    <p class="say">${COURSES} full courses \u00D7 ${money(CONFIG.PAID_AVG)}. That is the average price of a paid online course in <a href="${CONFIG.PAID_SOURCE}" ${ext}>Podia\u2019s study of 132,009 course sales</a>. The ${VIDEOS} videos and ${READS} guides are not counted. It is an estimate of what similar paid courses cost, not a price these courses charge.</p>
    <p class="say me"><img src="${ahmad}" alt="" width="56" height="56">${esc(CONFIG.NOTE)}</p>
    <p class="lead">${S.done.size} of ${TOTAL} done. Your progress is saved in this browser. Collected by ${CONFIG.CREATOR_NAME}, ${CONFIG.LINKS_COLLECTED}. Every link goes to the original creator.</p>
    <ol class="big two"><li><a href="${shareURL()}" ${ext}><span class="no">1.</span>Share on X</a></li><li><a href="${CONFIG.X_PROFILE}" ${ext}><span class="no">2.</span>Follow @${CONFIG.X_USERNAME}</a></li><li><a href="${showURL()}" ${ext}><span class="no">3.</span>Show my product</a></li><li><a href="${CONFIG.CALENDLY}" ${ext}><span class="no">4.</span>Work with me</a></li><li><a href="mailto:${CONFIG.EMAIL}"><span class="no">5.</span>${CONFIG.EMAIL}</a></li></ol>`;
  const is = v === 'courses' ? isCourse : v === 'videos' ? isVideo : isRead;   // everything of one kind
  const groups = TRACKS.map(t => ({ t, its: STOPS.filter(st => st.track.id === t.id).flatMap(st => st.items.filter(is).map(i => ({ i, st }))) })).filter(y => y.its.length), n = groups.reduce((a, y) => a + y.its.length, 0), shown = groups.filter(y => S.trk === 'all' || S.trk === y.t.id).flatMap(y => y.its);
  const head = v === 'courses' ? [`${n} free courses`, `Full courses with lessons in order. Paid courses like these average ${money(CONFIG.PAID_AVG)} each. Here they cost nothing.`] : v === 'videos' ? [`${n} free videos`, 'Talks and lessons you can watch in one sitting.'] : [`${n} guides and templates`, 'Things to read, copy and reuse.'];
  return `<p class="lead">${head[1]}</p><h2>${head[0]}</h2>${v === 'courses' ? haul() : ''}
    <p class="filters" role="group" aria-label="Filter by track"><button class="${S.trk === 'all' ? 'on' : ''}" data-trk="all" aria-pressed="${S.trk === 'all'}">All</button>${groups.map(y => `<button class="${S.trk === y.t.id ? 'on' : ''}" data-trk="${y.t.id}" aria-pressed="${S.trk === y.t.id}">${esc(y.t.name)}<sup>${y.its.length}</sup></button>`).join('')}</p>
    <ol class="rows">${shown.map((y, k) => row(y.i, k + 1, tagFor(y.st))).join('')}</ol>`;
}

function render(flood = false) {
  const open = !!S.view || !!S.q.trim(), el = $('.sheet'), wasOpen = document.body.classList.contains('open');
  document.body.classList.toggle('open', open);
  document.querySelectorAll<HTMLElement>('.nav [data-go]').forEach(b => { const on = !S.q && b.dataset.go === S.view; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  $('.claim').innerHTML = claimed() ? `Claimed so far ${money(claimed())} of ${money(VALUE)}` : '';
  if (!open) { el.innerHTML = ''; return; }
  const html = sheet(), cut = html.indexOf('</h2>') + 5;
  el.innerHTML = `<div class="hd"><button class="back" ${S.q ? 'data-clear' : `data-go="${parent(S.view)}"`}>${S.q ? 'Clear search' : byId(S.view) ? 'Back to skills' : 'Back'}</button>${html.slice(0, cut)}</div><div class="in">${html.slice(cut)}</div>`;
  if ((flood || !wasOpen) && !still()) { el.classList.remove('flood'); void el.offsetWidth; el.classList.add('flood'); }
}
function go(id: string | null, push = true) {
  if (valid(id) && !unlocked()) { pending = id!; gate(); return; }
  const was = S.view; S.view = valid(id) ? id! : ''; S.trk = 'all';
  if (S.q) { S.q = ''; $<HTMLInputElement>('.find input').value = ''; }
  if (push) history.replaceState(null, '', S.view ? '#' + S.view : location.pathname + location.search);
  render(!!S.view && was !== S.view && !was); $('.sheet').scrollTop = 0;
}

/* ---------- page ---------- */
const deck = (() => { const seen = new Set<string>(), out: any[][] = []; for (const i of ALL) if (isCourse(i) && /hr/.test(i[5] || '') && !seen.has(i[2])) { seen.add(i[2]); out.push(i); } return out.slice(0, 6); })();
const makers = (() => { const n = new Map<string, number>(); ALL.filter(isCourse).forEach(i => n.set(i[2], (n.get(i[2]) || 0) + 1)); return [...n].sort((x, y) => y[1] - x[1]).slice(0, 14).map(x => x[0]); })();
const painCount = (id: string) => { const g = GOALS.find(x => x.id === id); return g ? `${goalItems(g).length} lessons` : `${EXTRA[id].items.length} places`; };
const TILES: [id: string, label: string, n: number, text: string][] = [['courses', 'Free courses', COURSES, 'Full courses with lessons in order.'], ['videos', 'Free videos', VIDEOS, 'Talks and lessons for one sitting.'], ['guides', 'Guides', READS, 'Read, copy, reuse.'], ['skills', 'Skills', STOPS.length, 'Each starts with the best course.'], ['jobs', 'Job places', EXTRA.jobs.items.length, 'Where remote work is posted.'], ['founders', 'Founder places', EXTRA.founders.items.length, 'Where founders hang out.']];
$('#app').innerHTML = `<header class="bar"><a class="brand" href="./">How to win in 2027</a><p class="side"><span class="claim"></span><a href="${shareURL()}" ${ext}>Share on X</a><a href="${CONFIG.X_PROFILE}" ${ext}>by ${CONFIG.CREATOR_SHORT_NAME}</a></p></header>
  <main class="home">
    <section class="hero"><div class="say1"><p class="eyebrow">Free for designers and founders. No signup.</p>
      <h1><span>How to win in 2027.</span> <span><s>${money(VALUE)}</s> of courses, <i>yours for <b>$0.</b></i></span></h1>
      <p class="sub">${COURSES} full courses and ${VIDEOS} videos on sales, marketing, web design and building a SaaS. Collected in one place so you stop paying to learn what is already free.</p>
      <p class="go"><button class="cta" data-go="courses">Grab the courses</button><button class="ghost" data-go="videos">Watch the videos</button></p></div>
      <button class="stack" data-go="courses" aria-label="Open the ${COURSES} free courses">${deck.map((i, k) => `<span class="card${k % 3 === 1 ? ' b' : ''}" style="--i:${k}"><small>${esc(i[2])}</small><strong>${esc(i[0])}</strong><em>${esc(i[4])}</em><span><i>${esc(i[5])}</i><u>$0</u></span></span>`).join('')}</button></section>
    <div class="tape" aria-label="Courses from ${makers.join(', ')}"><p aria-hidden="true">${[0, 1].map(() => makers.map(m => `<span>${esc(m)}</span>`).join('')).join('')}</p></div>
    <section class="stuck"><h2>What are you stuck on?</h2><p class="sub">Pick one. You get the free lessons that fix it, in order.</p>
      <ol class="pains">${PAINS.map(([id, text], k) => `<li><button data-go="${id}"><span class="no">${String(k + 1).padStart(2, '0')}</span><span>${esc(text)}</span><small>${painCount(id)}</small></button></li>`).join('')}</ol></section>
    <section class="inside"><h2>What is inside</h2><div class="tiles">${TILES.map(([id, label, n, text]) => `<button data-go="${id}"><b>${n}</b><span>${label}</span><small>${text}</small></button>`).join('')}</div></section>
    <section class="how"><h2>How is ${money(VALUE)} worked out?</h2><p>${COURSES} full courses \u00D7 ${money(CONFIG.PAID_AVG)}, the average price of a paid online course in Podia\u2019s study of 132,009 course sales. Videos and guides are counted as nothing. It is an estimate of what similar paid courses cost.</p><button class="ghost" data-go="about">Read the method</button></section>
    <footer class="end"><p>${CONFIG.ATTRIBUTION}</p><p><a href="${CONFIG.X_PROFILE}" ${ext}>@${CONFIG.X_USERNAME}</a><a href="${CONFIG.CALENDLY}" ${ext}>Work with me</a><a href="mailto:${CONFIG.EMAIL}">${CONFIG.EMAIL}</a></p></footer>
  </main>
  <section class="sheet" aria-live="polite"></section>
  <footer class="foot"><nav class="nav" aria-label="Browse">${SECTIONS.map(([id, label, n]) => `<button data-go="${id}">${label}${n ? `<sup>${n}</sup>` : ''}</button>`).join('')}</nav>
    <label class="find"><span class="sr">Search all resources</span><input type="search" placeholder="Search ${TOTAL} free resources" autocomplete="off" spellcheck="false"></label></footer>`;

/* the course cards in the hero take turns at the front */
const cards = [...document.querySelectorAll<HTMLElement>('.stack .card')]; let turn = 0;
const lay = () => cards.forEach((c, k) => { const i = (k - turn % cards.length + cards.length) % cards.length; c.style.setProperty('--i', String(i)); c.style.zIndex = String(cards.length - i); });
lay(); if (!still() && cards.length > 1) setInterval(() => { if (document.hidden || document.body.classList.contains('open')) return; const top = cards[turn % cards.length]; top.classList.add('out'); setTimeout(() => { turn++; lay(); top.classList.remove('out'); }, 360); }, 2800);

/* The gate Ahmad asked for: lists stay shut until a visitor has tapped Follow and pasted the link of an X post. It checks that the link is an X post link and nothing more. A site cannot see who follows whom, so it never says "verified". */
const OPEN = KEY + '-open'; let pending = '', followed = false, mem = false;
const unlocked = () => { try { return mem || !!localStorage.getItem(OPEN); } catch { return mem; } };
const isPost = (v: string) => /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d{5,}/.test(v.trim());
function sync() {
  const el = document.querySelector('.hello'); if (!el) return; const v = el.querySelector<HTMLInputElement>('input')!.value, ok = isPost(v);
  el.querySelector('.s1')!.classList.toggle('ok', followed); el.querySelector('.s2')!.classList.toggle('ok', ok);
  el.querySelector<HTMLElement>('.err')!.textContent = v.trim() && !ok ? 'That is not a link to an X post. It looks like x.com/name/status/123.' : '';
  el.querySelector<HTMLButtonElement>('[data-gate="open"]')!.disabled = !(followed && ok);
}
function gate() {
  if (document.querySelector('.hello')) return;
  const el = document.createElement('div'); el.className = 'hello'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Two steps to open the library');
  el.innerHTML = `<div><img src="${ahmad}" alt="" width="56" height="56"><h3>Two steps and it is all yours.</h3><p>${COURSES} courses and ${VIDEOS} videos, free. I am ${CONFIG.CREATOR_SHORT_NAME} and this is all I ask for them.</p>
    <div class="s1"><b>1</b><span>Follow me on X.</span><a class="cta" href="https://x.com/intent/follow?screen_name=${CONFIG.X_USERNAME}" ${ext} data-gate="follow">Follow @${CONFIG.X_USERNAME}</a></div>
    <div class="s2"><b>2</b><label for="gl">Go back to the post that brought you here, copy its link and paste it.</label><input id="gl" type="url" inputmode="url" placeholder="https://x.com/.../status/..." autocomplete="off" spellcheck="false"><small class="err" role="alert"></small></div>
    <button class="cta" data-gate="open" disabled>Open the library</button><button data-gate="close">Not now</button></div>`;
  document.body.append(el); el.querySelector('input')!.addEventListener('input', sync); sync(); el.querySelector<HTMLElement>('a')!.focus();
}
function unlock() { mem = true; try { localStorage.setItem(OPEN, '1'); } catch { /* private mode: open for this visit */ } bye(); const id = pending; pending = ''; go(id || 'courses'); }
const bye = () => { const el = document.querySelector('.hello'); el?.remove(); return !!el; };
document.addEventListener('click', e => {
  const t = e.target as Element, g = t.closest<HTMLElement>('[data-go]');
  const gt = t.closest<HTMLElement>('[data-gate]');
  if (gt) { const k = gt.dataset.gate; if (k === 'follow') { followed = true; sync(); } else { k === 'open' ? unlock() : bye(); return; } }
  if (t.classList.contains('hello')) { bye(); return; }
  if (g) return go(g.dataset.go!);
  if (t.closest('[data-clear]')) { S.q = ''; $<HTMLInputElement>('.find input').value = ''; render(); return; }
  const k = t.closest<HTMLElement>('[data-trk]'); if (k) { S.trk = k.dataset.trk!; const top = $('.sheet').scrollTop; render(); $('.sheet').scrollTop = top; }
});
document.addEventListener('change', e => {
  const t = e.target as HTMLInputElement; if (!t.matches('input[data-url]')) return;
  t.checked ? S.done.add(t.dataset.url!) : S.done.delete(t.dataset.url!); save();
  const top = $('.sheet').scrollTop; render(); $('.sheet').scrollTop = top;
  $<HTMLInputElement>(`input[data-url="${CSS.escape(t.dataset.url!)}"]`)?.focus();
});
$<HTMLInputElement>('.find input').addEventListener('input', e => { if (!unlocked()) { (e.target as HTMLInputElement).value = ''; pending = ''; gate(); return; } S.q = (e.target as HTMLInputElement).value; render(); $('.sheet').scrollTop = 0; });
addEventListener('keydown', e => { if (e.key === '/' && !(e.target as Element).matches('input, textarea')) { e.preventDefault(); $<HTMLInputElement>('.find input').focus(); return; }
  if (e.key === 'Escape') { if (bye()) return; if (S.q) { S.q = ''; $<HTMLInputElement>('.find input').value = ''; render(); } else if (S.view) go(parent(S.view)); } });
addEventListener('hashchange', () => go(location.hash.slice(1) || null, false));
// Inside Claude's viewer a new version reloads the page: hand back the open view and the search so nothing is lost.
const hot = (window as any).claude?.hot;
const boot = (d: any = {}) => { go(d.view || location.hash.slice(1) || null, false); if (d.q) { S.q = d.q; $<HTMLInputElement>('.find input').value = d.q; render(); } };
try { hot?.snapshot?.(() => ({ view: S.view, q: S.q })); } catch { /* not in the viewer */ }
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
(window as any).__sm = { TRACKS, STOPS, GOALS, EXTRA, TOTAL, LESSONS, COURSES, VIDEOS, VALUE, state: S };
