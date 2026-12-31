/**
 * The eight identity cards. Each one has its own composition, type treatment and artwork placement;
 * they share only the content they must carry. Cards are drawn on canvas so the PNG that gets
 * downloaded is the real thing at 2400 x 2400 (square) or 2400 x 3000 (portrait), never a screenshot.
 */
import { CONFIG } from './config';
import { IDENTITIES, ORDER, type Id, type Identity } from './data';
import { drawArt, drawMark } from './art';
type G = CanvasRenderingContext2D;
export type Format = 'square' | 'portrait';
export const SIZE: Record<Format, [number, number]> = { square: [2400, 2400], portrait: [2400, 3000] };

const SERIF = '"Instrument Serif"', SANS = '"Host Grotesk"', WIDE = '"Archivo Wide"', NARROW = '"Archivo Narrow"', MONO = '"Space Mono"';
export const FONT_SPECS = [`400 40px ${SERIF}`, `italic 400 40px ${SERIF}`, `400 40px ${SANS}`, `600 40px ${SANS}`, `900 40px ${WIDE}`, `700 40px ${NARROW}`, `800 40px ${NARROW}`, `400 40px ${MONO}`];
/** Canvas text only uses fonts that are already loaded, so every export waits for this. */
export const fontsReady = () => Promise.all(FONT_SPECS.map(f => document.fonts.load(f, 'The Founder 2027'))).then(() => document.fonts.ready);

interface O { w?: number; i?: boolean; a?: CanvasTextAlign; max?: number; lh?: number; ls?: number; }
function lines(g: G, s: string, max?: number) {
  const out: string[] = []; for (const para of s.split('\n')) { if (!max) { out.push(para); continue; } let cur = ''; for (const word of para.split(' ')) { const next = cur ? cur + ' ' + word : word; if (g.measureText(next).width > max && cur) { out.push(cur); cur = word; } else cur = next; } out.push(cur); } return out;
}
/** Draws text, wraps to `max` if given, returns the height used. */
function T(g: G, s: string, x: number, y: number, px: number, fam: string, col: string, o: O = {}) {
  g.font = `${o.i ? 'italic ' : ''}${o.w || 400} ${px}px ${fam}`; g.fillStyle = col; g.textAlign = o.a || 'left'; g.textBaseline = 'alphabetic'; (g as any).letterSpacing = ((o.ls || 0) * px).toFixed(2) + 'px';
  const ls = lines(g, s, o.max), lh = (o.lh || 1.12) * px; ls.forEach((l, i) => g.fillText(l, x, y + i * lh)); (g as any).letterSpacing = '0px'; return ls.length * lh;
}
const W_ = (g: G, s: string, px: number, fam: string, w = 400) => { g.font = `${w} ${px}px ${fam}`; return g.measureText(s).width; };

interface C { g: G; W: number; H: number; u: number; I: Identity; site: string; v: number[]; hot: number; t: number; }
const handle = '@' + CONFIG.CREATOR_X_HANDLE, love = `Made with Love by ${CONFIG.CREATOR_SHORT_NAME}.`;
const meta = (c: C) => [c.site, handle].filter(Boolean).join('   ');
/** Mark plus wordmark. The mark's spokes follow this person's scores. */
function brand(c: C, x: number, y: number, col: string, px = 3, accent?: string, stacked = false, right = false) {
  const { g, u } = c, s = px * u, name = CONFIG.PROJECT_NAME, w = stacked ? Math.max(W_(g, 'Founder', s, SERIF), W_(g, 'Identity', s, SERIF)) : W_(g, name, s, SERIF), mr = s * .62, tot = mr * 2 + s * .45 + w, x0 = right ? x - tot : x;
  drawMark(g, x0 + mr, y - s * .3 + (stacked ? s * .5 : 0), mr, col, c.v, accent, c.hot);
  if (stacked) { T(g, 'Founder', x0 + mr * 2 + s * .45, y, s, SERIF, col); T(g, 'Identity', x0 + mr * 2 + s * .45, y + s * .98, s, SERIF, col); } else T(g, name, x0 + mr * 2 + s * .45, y, s, SERIF, col);
  return tot;
}
function fact(c: C, label: string, text: string, x: number, y: number, lc: string, tc: string, max: number, px = 2.5, a: CanvasTextAlign = 'left') {
  const { g, u } = c; T(g, label, x, y, 1.5 * u, MONO, lc, { a }); return 2.6 * u + T(g, text, x, y + 3.5 * u, px * u, SANS, tc, { w: 500, max, lh: 1.2, a, ls: -.01 });
}
const ED = `Edition ${CONFIG.PROJECT_EDITION}`;

const LAYOUT: Record<Id, (c: C) => void> = {
  /* 01. Full bleed optics, the name sits on the dark plain like a title card. */
  visionary(c) {
    const { g, W, H, u, I } = c, IV = '#f1ecdf', AC = '#c8ff2e';
    drawArt(g, I.id, 0, 0, W, H, c.t);
    const gr = g.createLinearGradient(0, H - 46 * u, 0, H - 30 * u); gr.addColorStop(0, 'rgba(10,10,13,0)'); gr.addColorStop(1, 'rgba(10,10,13,.92)'); g.fillStyle = gr; g.fillRect(0, H - 46 * u, W, 46 * u);
    g.fillStyle = '#0a0a0d'; g.fillRect(5 * u, 5 * u, 34 * u, 7 * u); g.fillRect(77.5 * u, 5 * u, 17.5 * u, 7 * u);
    brand(c, 7 * u, 9.7 * u, IV, 3, AC); T(g, ED, 93 * u, 9.4 * u, 1.6 * u, MONO, AC, { a: 'right' });
    T(g, I.name, 6.6 * u, H - 23.5 * u, 15.5 * u, SERIF, IV, { i: true, ls: -.02 });
    T(g, I.desc, 7 * u, H - 15 * u, 2.9 * u, SANS, IV, { max: 38 * u, lh: 1.25 });
    fact(c, 'Strength', I.strength, 51 * u, H - 17.6 * u, AC, IV, 20 * u, 2.15); fact(c, '2027 focus', I.focus, 74 * u, H - 17.6 * u, AC, IV, 19 * u, 2.15);
    T(g, meta(c), 7 * u, H - 5 * u, 1.5 * u, MONO, AC); T(g, love, 93 * u, H - 5 * u, 1.7 * u, SANS, IV, { a: 'right' });
  },
  /* 02. A drawing sheet: the study runs the full width with grid references, the title block sits below. */
  architect(c) {
    const { g, W, H, u, I } = c, INK = '#111113', ax = 7 * u, ay = 16 * u, aw = 86 * u, ah = H - 55 * u;
    g.fillStyle = '#e9e5db'; g.fillRect(0, 0, W, H);
    drawArt(g, I.id, ax, ay, aw, ah, c.t); g.strokeStyle = INK; g.lineWidth = u * .14; g.strokeRect(ax, ay, aw, ah);
    'ABCDEFGH'.split('').forEach((l, i) => T(g, l, ax + aw * (i + .5) / 8, ay - 1.3 * u, 1.3 * u, MONO, INK, { a: 'center' }));
    brand(c, 7 * u, 9.7 * u, INK, 3); T(g, ED, 93 * u, 9.4 * u, 1.6 * u, MONO, INK, { a: 'right' });
    T(g, I.name, 6.5 * u, H - 24.5 * u, 11.6 * u, SANS, INK, { w: 600, ls: -.05 });
    T(g, I.desc, 7 * u, H - 16.6 * u, 3.1 * u, SERIF, INK, { max: 38 * u, lh: 1.14 });
    fact(c, 'Strength', I.strength, 51 * u, H - 17.6 * u, INK, INK, 20 * u, 2.15); fact(c, '2027 focus', I.focus, 74 * u, H - 17.6 * u, INK, INK, 19 * u, 2.15);
    g.fillStyle = INK; g.fillRect(7 * u, H - 8.4 * u, 86 * u, u * .1);
    T(g, meta(c), 7 * u, H - 5 * u, 1.5 * u, MONO, INK); T(g, love, 93 * u, H - 5 * u, 1.7 * u, SANS, INK, { a: 'right' });
  },
  /* 03. The object on its plinth above, a quiet caption panel below, like a museum label. */
  perfectionist(c) {
    const { g, W, H, u, I } = c, INK = '#1b1814', IV = '#efe8da', ph = 31 * u;
    drawArt(g, I.id, 0, 0, W, H - ph, c.t); g.fillStyle = INK; g.fillRect(0, H - ph, W, ph);
    brand(c, 7 * u, 9.7 * u, INK, 3, I.accent); T(g, ED, 93 * u, 9.4 * u, 1.6 * u, MONO, INK, { a: 'right' });
    T(g, meta(c), 7 * u, H - ph - 4 * u, 1.5 * u, MONO, INK); T(g, love, 93 * u, H - ph - 4 * u, 1.7 * u, SANS, INK, { a: 'right' });
    T(g, I.name, 50 * u, H - 18.6 * u, 11.5 * u, SERIF, IV, { a: 'center', ls: -.02 });
    T(g, I.desc, 50 * u, H - 13.4 * u, 3 * u, SERIF, '#cdbfa6', { a: 'center', i: true });
    g.fillStyle = 'rgba(239,232,218,.3)'; g.fillRect(7 * u, H - 9.9 * u, 86 * u, Math.max(1, u * .08));
    T(g, 'Strength', 7 * u, H - 5.4 * u, 1.45 * u, MONO, '#b9ab93'); T(g, I.strength, 18.5 * u, H - 5.4 * u, 2 * u, SANS, IV, { w: 500 });
    T(g, I.focus, 93 * u, H - 5.4 * u, 2 * u, SANS, IV, { w: 500, a: 'right' }); T(g, '2027 focus', 93 * u - W_(g, I.focus, 2 * u, SANS, 500) - 2 * u, H - 5.4 * u, 1.45 * u, MONO, '#b9ab93', { a: 'right' });
  },
  /* 04. A flyposter. Everything is a taped on plate at its own angle. */
  rebel(c) {
    const { g, W, H, u, I } = c, INK = '#0a0a0d', AC = '#c8ff2e', IV = '#f4efe2';
    drawArt(g, I.id, 0, 0, W, H, c.t);
    g.fillStyle = AC; g.fillRect(0, 0, W, 13 * u); g.fillRect(0, H - 9 * u, W, 9 * u);
    brand(c, 7 * u, 9.2 * u, INK, 3, '#ff3b1f'); T(g, ED, 93 * u, 8.9 * u, 1.6 * u, MONO, INK, { a: 'right' });
    const plate = (x: number, y: number, rot: number, w: number, h: number, col: string, fn: () => void) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = col; g.fillRect(0, 0, w, h); fn(); g.restore(); };
    const nw = W_(g, I.name, 9.4 * u, WIDE, 900);
    plate(6 * u, H - 51 * u, -.06, nw + 7 * u, 15 * u, INK, () => T(g, I.name, 3.5 * u, 11.2 * u, 9.4 * u, WIDE, AC, { w: 900 }));
    plate(10 * u, H - 33.5 * u, .028, 64 * u, 9.6 * u, IV, () => T(g, I.desc, 3 * u, 6.1 * u, 2.75 * u, SANS, INK, { w: 600 }));
    plate(7 * u, H - 21 * u, -.012, 40 * u, 10 * u, INK, () => { T(g, 'Strength', 2.5 * u, 3.6 * u, 1.4 * u, MONO, AC); T(g, I.strength, 2.5 * u, 7.3 * u, 2.05 * u, SANS, IV, { w: 500 }); });
    plate(49 * u, H - 20.4 * u, .014, 44.5 * u, 10 * u, INK, () => { T(g, '2027 focus', 2.5 * u, 3.6 * u, 1.4 * u, MONO, AC); T(g, I.focus, 2.5 * u, 7.3 * u, 2.05 * u, SANS, IV, { w: 500 }); });
    T(g, meta(c), 7 * u, H - 3.9 * u, 1.5 * u, MONO, INK); T(g, love, 93 * u, H - 3.9 * u, 1.7 * u, SANS, INK, { a: 'right', w: 600 });
  },
  /* 05. A spec plate: unit number and name on the header, the system in the middle, a table below. */
  operator(c) {
    const { g, W, H, u, I } = c, INK = '#0d0d0f', IV = '#ebe6da', OR = '#ff5a1f', top = 31 * u, bot = 32 * u;
    g.fillStyle = IV; g.fillRect(0, 0, W, H); g.fillStyle = INK; g.fillRect(0, 0, W, top);
    drawArt(g, I.id, 0, top, W, H - top - bot, c.t);
    brand(c, 7 * u, 9.7 * u, IV, 3, OR); T(g, ED, 93 * u, 9.4 * u, 1.6 * u, MONO, IV, { a: 'right' });
    T(g, I.n, 6.4 * u, 27 * u, 19 * u, NARROW, OR, { w: 800, ls: -.02 }); T(g, I.name, 27 * u, 27 * u, 12.6 * u, NARROW, IV, { w: 700, ls: -.01 });
    const rows: [string, string][] = [['Trait', I.desc], ['Strength', I.strength], ['2027 focus', I.focus]];
    rows.forEach(([l, v], i) => { const y = H - bot + 6.4 * u + i * 6.6 * u; g.fillStyle = INK; g.fillRect(7 * u, y - 4.2 * u, 86 * u, u * (i ? .08 : .3)); T(g, l, 7 * u, y, 1.5 * u, MONO, INK); T(g, v, 27 * u, y, 2.35 * u, SANS, INK, { w: 500 }); });
    g.fillStyle = INK; g.fillRect(7 * u, H - 9.2 * u, 86 * u, u * .08);
    T(g, meta(c), 7 * u, H - 5 * u, 1.5 * u, MONO, INK); T(g, love, 93 * u, H - 5 * u, 1.7 * u, SANS, INK, { a: 'right' });
  },
  /* 06. A map sheet with its legend in the corner and the title along the bottom edge. */
  explorer(c) {
    const { g, W, H, u, I } = c, IV = '#ece2c8', INK = '#0e2e2b', AC = '#ff8a3d', px = 6 * u, py = 6 * u, pw = 39 * u;
    drawArt(g, I.id, 0, 0, W, H, c.t);
    const gr = g.createLinearGradient(0, H - 44 * u, 0, H - 20 * u); gr.addColorStop(0, 'rgba(8,30,28,0)'); gr.addColorStop(1, 'rgba(8,30,28,.88)'); g.fillStyle = gr; g.fillRect(0, H - 44 * u, W, 44 * u);
    g.fillStyle = IV; g.fillRect(px, py, pw, 34.5 * u);
    brand(c, px + 3 * u, py + 5.6 * u, INK, 2.7, '#c2501a'); T(g, ED, px + 3 * u, py + 9.6 * u, 1.45 * u, MONO, INK);
    g.fillStyle = INK; g.fillRect(px + 3 * u, py + 12 * u, pw - 6 * u, u * .1);
    fact(c, 'Strength', I.strength, px + 3 * u, py + 16 * u, '#c2501a', INK, pw - 6 * u, 2.3); fact(c, '2027 focus', I.focus, px + 3 * u, py + 25.5 * u, '#c2501a', INK, pw - 6 * u, 2.3);
    T(g, I.name, 6.6 * u, H - 20 * u, 14.6 * u, SERIF, IV, { ls: -.02 });
    T(g, I.desc, 7 * u, H - 14 * u, 2.9 * u, SANS, IV, { max: 60 * u, lh: 1.25 });
    T(g, meta(c), 7 * u, H - 5 * u, 1.5 * u, MONO, AC); T(g, love, 93 * u, H - 5 * u, 1.7 * u, SANS, IV, { a: 'right' });
  },
  /* 07. A book plate: the picture in an arched window, the title set like a title page. */
  storyteller(c) {
    const { g, W, H, u, I } = c, INK = '#1c1a3a', RED = '#c2362b', ax = 22 * u, aw = 56 * u, top = 7 * u, bottom = H - 41 * u;
    g.fillStyle = '#f2e2d2'; g.fillRect(0, 0, W, H);
    g.save(); g.beginPath(); g.moveTo(ax, bottom); g.lineTo(ax, top + aw / 2); g.arc(ax + aw / 2, top + aw / 2, aw / 2, Math.PI, 0); g.lineTo(ax + aw, bottom); g.closePath(); g.clip(); drawArt(g, I.id, ax, top, aw, bottom - top, c.t); g.restore();
    g.strokeStyle = INK; g.lineWidth = u * .16; g.beginPath(); g.moveTo(ax, bottom); g.lineTo(ax, top + aw / 2); g.arc(ax + aw / 2, top + aw / 2, aw / 2, Math.PI, 0); g.lineTo(ax + aw, bottom); g.closePath(); g.stroke();
    brand(c, 6 * u, 9.6 * u, INK, 2.5, RED, true); T(g, ED, 94 * u, 9.4 * u, 1.45 * u, MONO, INK, { a: 'right' });
    T(g, I.name, 50 * u, H - 27.5 * u, 13 * u, SERIF, INK, { a: 'center', i: true, ls: -.02 });
    T(g, I.desc, 50 * u, H - 21.6 * u, 3.2 * u, SERIF, INK, { a: 'center', max: 78 * u });
    fact(c, 'Strength', I.strength, 7 * u, H - 15 * u, RED, INK, 40 * u, 2.2); fact(c, '2027 focus', I.focus, 93 * u, H - 15 * u, RED, INK, 40 * u, 2.2, 'right');
    T(g, love, 7 * u, H - 4.6 * u, 1.7 * u, SANS, INK); T(g, meta(c), 93 * u, H - 4.6 * u, 1.5 * u, MONO, INK, { a: 'right' });
  },
  /* 08. A toy box lid: stacked wide capitals, the machine spilling off the corner, a bolted plate. */
  builder(c) {
    const { g, W, H, u, I } = c, INK = '#0b0b0d', Y = '#ffcf1a', IV = '#f4efe2', px = 7 * u, pw = 47 * u, ph = 30.5 * u, py = H - 7 * u - ph;
    drawArt(g, I.id, 0, 0, W, H, c.t);
    T(g, 'The', 6.4 * u, 19.6 * u, 11.2 * u, WIDE, INK, { w: 900, ls: -.02 }); T(g, 'Builder', 6.4 * u, 30.6 * u, 11.2 * u, WIDE, INK, { w: 900, ls: -.02 });
    brand(c, 93 * u, 9.7 * u, INK, 3, '#2540ff', false, true); T(g, ED, 93 * u, 13.6 * u, 1.5 * u, MONO, INK, { a: 'right' });
    g.fillStyle = INK; g.fillRect(px, py, pw, ph); g.fillStyle = Y; for (const [a, b] of [[2, 2], [pw / u - 2, 2], [2, ph / u - 2], [pw / u - 2, ph / u - 2]]) { g.beginPath(); g.arc(px + a * u, py + b * u, u * .7, 0, 6.2832); g.fill(); }
    let y = py + 7 * u; y += T(g, I.desc, px + 4.5 * u, y, 2.6 * u, SANS, IV, { w: 600, max: pw - 9 * u, lh: 1.18 }) + 2.6 * u;
    T(g, 'Strength', px + 4.5 * u, y, 1.4 * u, MONO, Y); T(g, I.strength, px + 16.5 * u, y, 1.95 * u, SANS, IV, { w: 500 }); y += 3.7 * u;
    T(g, '2027 focus', px + 4.5 * u, y, 1.4 * u, MONO, Y); T(g, I.focus, px + 16.5 * u, y, 1.95 * u, SANS, IV, { w: 500 });
    T(g, meta(c), px + 4.5 * u, py + ph - 6.6 * u, 1.4 * u, MONO, Y); T(g, love, px + 4.5 * u, py + ph - 3.5 * u, 1.6 * u, SANS, IV);
  },
};

/** The address printed on cards: the configured site, or wherever this is served from. Nothing on a local machine. */
export function siteLabel() {
  const raw = CONFIG.WEBSITE_URL || (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) ? '' : location.origin);
  return raw.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
/** Scores to spoke lengths, in the fixed identity order. Without scores, a neutral profile with the result raised. */
export const profile = (id: Id, totals?: Record<Id, number>) => { const max = totals ? Math.max(1, ...ORDER.map(i => totals[i])) : 1; return ORDER.map(i => totals ? totals[i] / max : i === id ? 1 : .45); };

export function drawCard(g: G, id: Id, W: number, H: number, totals?: Record<Id, number>, t = 0, serial = '') {
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); (g as any).letterSpacing = '0px';
  LAYOUT[id]({ g, W, H, u: W / 100, I: IDENTITIES[id], site: siteLabel(), v: profile(id, totals), hot: ORDER.indexOf(id), t });
  // the collector's tab on the right edge: number in the set, and a serial spelled from this person's six answers
  const I = IDENTITIES[id], u = W / 100, tag = `No. ${I.n} of 08${serial ? '    ' + serial : ''}`; g.translate(W - 1.9 * u, H / 2); g.rotate(-Math.PI / 2); g.font = `400 ${1.3 * u}px ${MONO}`; g.textAlign = 'center';
  const tw = g.measureText(tag).width; g.fillStyle = I.bg; g.fillRect(-tw / 2 - 1.8 * u, -1.9 * u, tw + 3.6 * u, 3.1 * u); g.fillStyle = I.fg; g.fillText(tag, 0, 0); g.restore();
}
export function cardCanvas(id: Id, format: Format, width = SIZE[format][0], totals?: Record<Id, number>, serial = '') {
  const [w, h] = SIZE[format], c = document.createElement('canvas'); c.width = Math.round(width); c.height = Math.round(width * h / w); drawCard(c.getContext('2d')!, id, c.width, c.height, totals, 0, serial); return c;
}
/**
 * The canvas that becomes the PNG. X refuses images over 5 MB, and grain over soft gradients does not compress,
 * so the export drops the two lowest bits of each colour channel. The grain hides the step; the file shrinks a lot.
 */
export function exportCanvas(id: Id, format: Format, totals?: Record<Id, number>, serial = '') {
  const c = cardCanvas(id, format, SIZE[format][0], totals, serial), g = c.getContext('2d')!, d = g.getImageData(0, 0, c.width, c.height), p = new Uint32Array(d.data.buffer);
  for (let i = 0; i < p.length; i++) p[i] = (p[i] & 0xfffcfcfc) | ((p[i] >>> 6) & 0x00030303);
  g.putImageData(d, 0, 0); return c;
}
export async function cardBlob(id: Id, format: Format, totals?: Record<Id, number>, serial = ''): Promise<Blob> {
  await fontsReady(); const c = exportCanvas(id, format, totals, serial); return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('export failed')), 'image/png'));
}
export const cardFile = (id: Id, format: Format) => `founder-identity-2027-${id}-${format}.png`;

/** 1200 x 630 social preview, drawn with the same parts as the site. */
export function drawOG(g: G, W = 1200, H = 630) {
  g.fillStyle = '#efeadf'; g.fillRect(0, 0, W, H);
  ([['explorer', 905, 395, .13, 250], ['rebel', 1090, 300, .2, 270], ['visionary', 760, 300, -.1, 300]] as [Id, number, number, number, number][]).forEach(([id, x, y, r, w]) => { const c = cardCanvas(id, 'portrait', w * 2); g.save(); g.translate(x, y); g.rotate(r); g.shadowColor = 'rgba(12,12,14,.28)'; g.shadowBlur = 40; g.shadowOffsetY = 18; g.drawImage(c, -w / 2, -w * .625, w, w * 1.25); g.restore(); });
  const c = { g, W, H, u: 12, I: IDENTITIES.visionary, site: '', v: [1, .6, .8, .5, .9, .55, .75, .65], hot: 1, t: 0 } as C;
  brand(c, 64, 92, '#0c0c0e', 2.6, '#2540ff'); T(g, ED, 64, 128, 17, MONO, '#0c0c0e');
  T(g, 'What kind of\nfounder are you?', 60, 330, 92, SERIF, '#0c0c0e', { lh: .98, ls: -.02 });
  T(g, 'Six questions. Eight founder identities.', 64, 492, 25, SANS, '#0c0c0e', { w: 500 }); T(g, 'Free. 60 seconds. No signup.', 64, 528, 25, SANS, '#55524c');
  T(g, `Made with Love by ${CONFIG.CREATOR_SHORT_NAME}.   @${CONFIG.CREATOR_X_HANDLE}`, 64, 584, 16, MONO, '#0c0c0e');
}
