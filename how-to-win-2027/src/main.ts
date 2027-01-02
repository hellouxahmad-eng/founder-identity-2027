import './style.css';
import { CONFIG } from './config';
import { TRACKS, STOPS, ALL, TOTAL, LESSONS } from './data';
import { GOALS } from './goals';
import { EXTRA } from './extra';
import ahmad from './assets/ahmad.jpg';

/* One calm page of type, then a flood of blue with a list in it. `view` is '' for home, or the id of a section, a problem or a skill. */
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
const doneIn = (items: any[]) => items.filter(i => S.done.has(i[1])).length;
const haul = () => `<p class="haul">Claimed so far <b>${money(claimed())}</b> of ${money(VALUE)}</p>`;

/* ---------- the blue sheet ---------- */
function sheet(): string {
  const v = S.view, q = S.q.trim().toLowerCase(), s = byId(v), g = GOALS.find(x => x.id === v), x = EXTRA[v];
  if (q) {
    const hits = STOPS.flatMap(st => st.items.filter(i => (i[0] + ' ' + i[2] + ' ' + i[3] + ' ' + i[4] + ' ' + st.name + ' ' + st.track.name).toLowerCase().includes(q)).map(i => ({ i, st })));
    return `<p class="lead">Search</p><h2>${hits.length} ${hits.length === 1 ? 'result' : 'results'} for \u201C${esc(S.q.trim())}\u201D</h2>${hits.length ? `<ol class="rows">${hits.slice(0, 80).map((h, k) => row(h.i, k + 1, tagFor(h.st))).join('')}</ol>` : '<p class="lead">Nothing matches. Try a tool such as Webflow, or a topic such as pricing.</p>'}`;
  }
  if (g) {   // a problem someone arrived with: the first lessons that fix it, in order
    const sk = g.skills.map(id => byId(id)!), its = sk.flatMap(st => st.items.filter(i => i[6] || isCourse(i) || isVideo(i)).slice(0, 4).map(i => ({ i, st })));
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
  el.innerHTML = `<button class="back" ${S.q ? 'data-clear' : `data-go="${parent(S.view)}"`}>${S.q ? 'Clear search' : byId(S.view) ? 'Back to skills' : 'Back'}</button><div class="in">${sheet()}</div>`;
  if ((flood || !wasOpen) && !still()) { el.classList.remove('flood'); void el.offsetWidth; el.classList.add('flood'); }
}
function go(id: string | null, push = true) {
  const was = S.view; S.view = valid(id) ? id! : ''; S.trk = 'all';
  if (S.q) { S.q = ''; $<HTMLInputElement>('.find input').value = ''; }
  if (push) history.replaceState(null, '', S.view ? '#' + S.view : location.pathname + location.search);
  render(!!S.view && was !== S.view && !was); $('.sheet').scrollTop = 0; if (!S.view) scrollTo(0, 0);
}

/* ---------- page ---------- */
$('#app').innerHTML = `<header class="head"><h1>How to <u>win</u> in 2027. <s>${money(VALUE)}</s> of courses, yours for <b>$0.</b></h1><button class="cta" data-go="courses">Grab the courses</button></header>
  <main class="home"><p class="ask">What are you stuck on?</p><ol class="big two">${PAINS.map(([id, text], k) => `<li><button data-go="${id}"><span class="no">${k + 1}.</span>${esc(text)}</button></li>`).join('')}</ol></main>
  <section class="sheet" aria-live="polite"></section>
  <footer class="foot"><nav class="nav" aria-label="Browse">${SECTIONS.map(([id, label, n]) => `<button data-go="${id}">${label}${n ? `<sup>${n}</sup>` : ''}</button>`).join('')}</nav>
    <p class="side"><span class="claim"></span><a href="${shareURL()}" ${ext}>Share on X</a><a href="${CONFIG.X_PROFILE}" ${ext}>by ${CONFIG.CREATOR_SHORT_NAME}</a></p>
    <label class="find"><span class="sr">Search all resources</span><input type="search" placeholder="Search ${TOTAL} free resources" autocomplete="off" spellcheck="false"></label></footer>`;

/* after someone opens their first resource, one small ask. It never blocks anything and it is shown once. */
const NUDGE = KEY + '-asked';
function nudge() {
  try { if (localStorage.getItem(NUDGE)) return; localStorage.setItem(NUDGE, '1'); } catch { return; }
  const el = document.createElement('div'); el.className = 'nudge'; el.setAttribute('role', 'status');
  el.innerHTML = `<p><b>Found something useful?</b> Follow for the next free drop.</p><div><a class="pill" href="${CONFIG.X_PROFILE}" ${ext} data-nudge>Follow @${CONFIG.X_USERNAME}</a><button data-nudge>Not now</button></div>`;
  document.body.append(el);
}
document.addEventListener('click', e => {
  const t = e.target as Element, g = t.closest<HTMLElement>('[data-go]');
  if (t.closest('[data-nudge]')) { document.querySelector('.nudge')?.remove(); if (t.closest('button')) return; }
  if (t.closest('.r a')) setTimeout(nudge, 700);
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
$<HTMLInputElement>('.find input').addEventListener('input', e => { S.q = (e.target as HTMLInputElement).value; render(); $('.sheet').scrollTop = 0; });
addEventListener('keydown', e => { if (e.key === '/' && !(e.target as Element).matches('input, textarea')) { e.preventDefault(); $<HTMLInputElement>('.find input').focus(); return; }
  if (e.key === 'Escape') { if (S.q) { S.q = ''; $<HTMLInputElement>('.find input').value = ''; render(); } else if (S.view) go(parent(S.view)); } });
addEventListener('hashchange', () => go(location.hash.slice(1) || null, false));
// Inside Claude's viewer a new version reloads the page: hand back the open view and the search so nothing is lost.
const hot = (window as any).claude?.hot;
const boot = (d: any = {}) => { go(d.view || location.hash.slice(1) || null, false); if (d.q) { S.q = d.q; $<HTMLInputElement>('.find input').value = d.q; render(); } };
try { hot?.snapshot?.(() => ({ view: S.view, q: S.q })); } catch { /* not in the viewer */ }
if (hot?.ready) hot.ready(boot); else boot(hot?.data ?? {});
(window as any).__sm = { TRACKS, STOPS, GOALS, EXTRA, TOTAL, LESSONS, COURSES, VIDEOS, VALUE, state: S };
