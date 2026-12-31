/**
 * Original artwork for the eight identities. Everything is drawn with Canvas 2D from code:
 * no image files, no reference art. Each function fills the rectangle 0,0,w,h and takes a time
 * value so the same drawing serves the live site (animated) and the exports (t = 0).
 */
import type { Id } from './data';
type G = CanvasRenderingContext2D;

export const rng = (s: number) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const fbm = (x: number, y: number) => noise(x, y) * .5 + noise(x * 2.03 + 7, y * 2.03 + 3) * .25 + noise(x * 4.1 + 1, y * 4.1 + 9) * .125 + noise(x * 8.2, y * 8.2) * .0625;
const disc = (g: G, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 6.2832); g.fill(); };
const seg = (g: G, a: number, b: number, c: number, d: number) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };

let tile: HTMLCanvasElement | null = null;
/**
 * Print grain. One small tile of sparse specks, repeated and scaled in whole steps with no smoothing,
 * so a 2400 px export keeps the same tooth as the screen and still compresses to a PNG X will accept (under 5 MB).
 */
export function grain(g: G, w: number, h: number, amount = .1) {
  if (!tile) { tile = document.createElement('canvas'); tile.width = tile.height = 256; const tg = tile.getContext('2d')!, d = tg.createImageData(256, 256), r = rng(11); for (let i = 0; i < d.data.length; i += 4) { const v = r() < .5 ? 0 : 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() < .58 ? 0 : [110, 180, 255][(r() * 3) | 0]; } tg.putImageData(d, 0, 0); }
  const s = Math.max(1, Math.round(Math.min(w, h) / 620)); g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = Math.min(1, amount * 1.5); g.scale(s, s); g.fillStyle = g.createPattern(tile, 'repeat')!; g.fillRect(0, 0, w / s + 1, h / s + 1); g.restore();
}

/* 01 Visionary. Two ring systems drift against each other and interfere; a plain runs to the horizon. */
function visionary(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, hz = h * .63, cx = w * .6, cy = hz - u * 5, far = Math.hypot(w, h);
  g.fillStyle = '#2540ff'; g.fillRect(0, 0, w, h);
  const off = u * (5 + Math.sin(t * .35) * 2.4);
  for (const [ox, oy, col] of [[0, 0, '#f1ecdf'], [off, -off * .45, '#0a0a0d']] as [number, number, string][]) { g.strokeStyle = col; for (let r = u * 2.2; r < far; r += u * 2.05) { g.lineWidth = u * (.4 + .36 * (.5 + .5 * Math.sin(r / u * .19))); g.beginPath(); g.arc(cx + ox, cy + oy, r, 0, 6.2832); g.stroke(); } }
  g.fillStyle = '#c8ff2e'; disc(g, cx, cy, u * 12.5);
  g.fillStyle = '#0a0a0d'; g.fillRect(0, hz, w, h - hz);
  g.strokeStyle = '#c8ff2e'; g.lineWidth = u * .2;
  for (let i = -16; i <= 16; i++) seg(g, cx, hz, cx + i * w * .17, h);
  for (let k = 1; k <= 13; k++) { const y = hz + (h - hz) * Math.pow(((k + t * .12) % 13) / 13, 2.3); seg(g, 0, y, w, y); }
  g.fillStyle = '#c8ff2e'; for (let k = 0; k < 7; k++) { const y = hz + u * (1.2 + k * k * .55), hw = u * 12.5 * (1 - k / 8); g.fillRect(cx - hw, y, hw * 2, u * (.5 + k * .08)); }
  grain(g, w, h, .09);
}

/* 02 Architect. A modular block study in axonometric projection on a drawing grid. One colour. */
function architect(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, n = 7, s = Math.min(w / 15.5, h / 10.8), ox = w / 2, oy = h * .5 - n * s * .5 + s * 1.7;
  g.fillStyle = '#e9e5db'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(17,17,19,.1)'; g.lineWidth = Math.max(1, u * .1);
  for (let x = (w / 2) % (u * 5); x < w; x += u * 5) seg(g, x, 0, x, h); for (let y = (h / 2) % (u * 5); y < h; y += u * 5) seg(g, 0, y, w, y);
  g.lineJoin = 'round'; g.strokeStyle = '#111113'; g.lineWidth = u * .16;
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
    const v = noise(a * .83 + 3.1, b * .83 + 8.4), core = 1 - Math.hypot(a - 3, b - 3) / 4.6; if (v < .3 && core < .7) continue;
    const lv = Math.max(1, Math.round(1 + v * 4 + core * 2.4 + Math.sin(t * .5 + a * 1.3 + b * .7) * .35)), hgt = lv * s * .62, x = ox + (a - b) * s, y = oy + (a + b) * s * .5;
    const face = (pts: number[][], col: string) => { g.fillStyle = col; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke(); };
    face([[x - s, y + s * .5], [x, y + s], [x, y + s - hgt], [x - s, y + s * .5 - hgt]], '#96928a');
    face([[x + s, y + s * .5], [x, y + s], [x, y + s - hgt], [x + s, y + s * .5 - hgt]], '#1d1d20');
    face([[x, y - hgt], [x + s, y + s * .5 - hgt], [x, y + s - hgt], [x - s, y + s * .5 - hgt]], (a + b) % 5 === 0 ? '#111113' : '#f7f4ec');
    g.save(); g.lineWidth = u * .08;                      // floor lines, one per storey
    for (let l = 1; l < lv; l++) { const f = l / lv * hgt; g.strokeStyle = '#111113'; seg(g, x - s, y + s * .5 - f, x, y + s - f); g.strokeStyle = 'rgba(247,244,236,.45)'; seg(g, x, y + s - f, x + s, y + s * .5 - f); }
    g.restore();
  }
  grain(g, w, h, .05);
}

/* 03 Perfectionist. Three balanced stones, shaded by hand with stipple, and one measured circle. */
function perfectionist(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, r = rng(5), cx = w * .5, base = h * .8, bob = Math.sin(t * .8) * u * .35;
  const bgd = g.createRadialGradient(cx - u * 10, h * .3, 0, cx, h * .5, Math.max(w, h) * .8); bgd.addColorStop(0, '#f6f1e6'); bgd.addColorStop(1, '#e6decd'); g.fillStyle = bgd; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(27,24,20,.55)'; g.lineWidth = Math.max(1, u * .1); seg(g, cx - u * 34, base, cx + u * 34, base);
  g.setLineDash([u * .6, u * .9]); seg(g, cx, base - u * 62, cx, base + u * 5); g.setLineDash([]);
  g.beginPath(); g.arc(cx + u * 22, base - u * 52, u * 7, 0, 6.2832); g.stroke();
  const sh = g.createRadialGradient(cx, base, 0, cx, base, u * 26); sh.addColorStop(0, 'rgba(40,30,20,.34)'); sh.addColorStop(1, 'rgba(40,30,20,0)'); g.save(); g.translate(cx, base); g.scale(1, .16); g.translate(-cx, -base); g.fillStyle = sh; disc(g, cx, base, u * 26); g.restore();
  const stones: [number, number, number, number, string, string][] = [[0, 9.5, 22, 9.5, '#d8cdb8', '#877b68'], [-1.6, 25.5, 14.5, 6.6, '#cfc6b6', '#6f675b'], [1.2, 37.2 + bob / u, 8.6, 5.2, '#c9694c', '#7d3222']];
  for (const [dx, up, rx, ry, a, b] of stones) {
    const x = cx + dx * u, y = base - up * u, X = rx * u, Y = ry * u;
    const gr = g.createRadialGradient(x - X * .35, y - Y * .5, 0, x, y, X * 1.15); gr.addColorStop(0, a); gr.addColorStop(1, b);
    g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, X, Y, 0, 0, 6.2832); g.fill();
    for (let i = 0; i < X * Y / (u * u) * 26; i++) { const an = r() * 6.2832, d = Math.sqrt(r()), px = Math.cos(an) * d, py = Math.sin(an) * d, dark = (px * .55 + py * .75 + 1) / 2; if (r() < dark * dark) { g.fillStyle = `rgba(30,22,14,${.16 + dark * .3})`; disc(g, x + px * X, y + py * Y, u * (.09 + r() * .1)); } }
    g.fillStyle = 'rgba(255,252,244,.55)'; g.beginPath(); g.ellipse(x - X * .34, y - Y * .5, X * .26, Y * .13, -.2, 0, 6.2832); g.fill();
  }
  grain(g, w, h, .07);
}

/* 04 Rebel. The word is set once, then cut into strips and pushed around like wet ink. */
const inkCache = new Map<string, HTMLCanvasElement>();
function rebel(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, key = w + 'x' + h;
  g.fillStyle = '#c8ff2e'; g.fillRect(0, 0, w, h);
  const layer = (col: string) => {
    const k = key + col; let c = inkCache.get(k); if (c) return c; if (inkCache.size > 6) inkCache.clear();
    c = document.createElement('canvas'); c.width = w; c.height = h; const o = c.getContext('2d')!; o.fillStyle = col; o.textBaseline = 'alphabetic'; o.textAlign = 'center';
    const rows = Math.max(3, Math.round(h / w * 3.2)), rh = h / rows;
    for (let i = 0; i < rows; i++) { const word = i % 2 ? 'NO RULES' : 'REBEL'; o.font = `900 ${rh}px "Archivo Wide"`; const m = o.measureText(word).width; o.save(); o.translate(w / 2, rh * (i + .88)); o.scale(w * 1.04 / m, 1.16); o.fillText(word, 0, 0); o.restore(); }
    inkCache.set(k, c); return c;
  };
  const sl = Math.max(2, Math.round(h / 230));
  for (const [col, ph, amp] of [['#ff3b1f', 1.1, 1.25], ['#0a0a0d', 0, 1]] as [string, number, number][]) {
    const c = layer(col);
    for (let y = 0; y < h; y += sl) { const v = y / h, dx = (Math.sin(v * 9 + t * 1.2 + ph) * 5 + Math.sin(v * 23 - t * .7 + ph * 2) * 2.2 + (noise(v * 6, 3 + ph) - .5) * 9) * u * amp * (.35 + Math.sin(v * 3.1416)); g.drawImage(c, 0, y, w, sl, dx, y, w, sl); }
  }
  g.strokeStyle = '#0a0a0d'; g.lineWidth = u * 1.5; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); const r = rng(9); g.moveTo(w * .08, h * .62);
  for (let i = 1; i <= 11; i++) g.lineTo(w * (.08 + i * .08), h * (.6 + (i % 2 ? -.045 : .04) + (r() - .5) * .03)); g.stroke();
  grain(g, w, h, .2);
}

/* 05 Operator. A working system of modules on a strict grid: quarter turns, bars, counts. */
function operator(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, cols = w >= h * 1.25 ? 6 : 4, m = Math.min(w / cols, h / Math.round(cols * h / w)), rows = Math.max(1, Math.floor(h / m)), ox = (w - cols * m) / 2, oy = (h - rows * m) / 2, r = rng(17);
  const INK = '#0d0d0f', OR = '#ff5a1f', IV = '#ebe6da';
  g.fillStyle = IV; g.fillRect(0, 0, w, h);
  const live = Math.floor(t * .6) % (cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = ox + i * m, y = oy + j * m, k = Math.floor(r() * 7), rot = Math.floor(r() * 4), hot = r() < .2 || (t > 0 && j * cols + i === live), col = hot ? OR : INK;
    g.save(); g.translate(x + m / 2, y + m / 2); g.rotate(rot * Math.PI / 2); g.translate(-m / 2, -m / 2); g.fillStyle = col;
    if (k === 0) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, m, 0, Math.PI / 2); g.fill(); }
    else if (k === 1) { g.beginPath(); g.arc(m / 2, 0, m / 2, 0, Math.PI); g.fill(); g.fillRect(0, m * .78, m, m * .22); }
    else if (k === 2) { g.beginPath(); g.rect(0, 0, m, m); g.clip(); for (let d = -m; d < m * 2; d += m * .25) { g.beginPath(); g.moveTo(d, 0); g.lineTo(d + m * .125, 0); g.lineTo(d + m * .125 - m, m); g.lineTo(d - m, m); g.fill(); } }
    else if (k === 3) { g.fillRect(0, 0, m, m * .5); }
    else if (k === 4) { for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) disc(g, m * (.125 + a * .25), m * (.125 + b * .25), m * ((a + b) % 3 === 0 ? .1 : .045)); }
    else if (k === 5) { g.beginPath(); g.arc(m / 2, m / 2, m * .5, 0, 6.2832); g.arc(m / 2, m / 2, m * .25, 0, 6.2832, true); g.fill(); }
    else { g.fillRect(0, 0, m, m); g.fillStyle = IV; disc(g, m / 2, m / 2, m * .3); }
    g.restore();
  }
  g.strokeStyle = 'rgba(13,13,15,.35)'; g.lineWidth = Math.max(1, u * .1);
  for (let i = 0; i <= cols; i++) seg(g, ox + i * m, oy, ox + i * m, oy + rows * m); for (let j = 0; j <= rows; j++) seg(g, ox, oy + j * m, ox + cols * m, oy + j * m);
  grain(g, w, h, .07);
}

/* 06 Explorer. Invented terrain: contour lines traced from a height field, with one route across it. */
function explorer(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, nx = 64, ny = Math.max(8, Math.round(64 * h / w)), cw = w / nx, ch = h / ny, f: number[][] = [];
  for (let j = 0; j <= ny; j++) { f[j] = []; for (let i = 0; i <= nx; i++) f[j][i] = fbm(i * .055 + 2.3 + t * .01, j * .055 + 5.1); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = f[j][i], sl = (f[j][i + 1] - v) - (f[j + 1][i] - v), l = Math.max(0, Math.min(1, .5 + sl * 9)); g.fillStyle = `rgb(${10 + l * 22 + v * 20 | 0},${44 + l * 44 + v * 30 | 0},${42 + l * 36 + v * 22 | 0})`; g.fillRect(i * cw - .5, j * ch - .5, cw + 1, ch + 1); }
  g.lineCap = 'round';
  for (let L = 0; L < 17; L++) {
    const lev = .2 + L * .034; g.strokeStyle = L % 4 === 0 ? 'rgba(236,226,200,.95)' : 'rgba(236,226,200,.5)'; g.lineWidth = u * (L % 4 === 0 ? .26 : .13); g.beginPath();
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = f[j][i], b = f[j][i + 1], c = f[j + 1][i + 1], d = f[j + 1][i], p: number[][] = [];
      if ((a < lev) !== (b < lev)) p.push([i + (lev - a) / (b - a), j]); if ((b < lev) !== (c < lev)) p.push([i + 1, j + (lev - b) / (c - b)]);
      if ((d < lev) !== (c < lev)) p.push([i + (lev - d) / (c - d), j + 1]); if ((a < lev) !== (d < lev)) p.push([i, j + (lev - a) / (d - a)]);
      for (let k = 0; k + 1 < p.length; k += 2) { g.moveTo(p[k][0] * cw, p[k][1] * ch); g.lineTo(p[k + 1][0] * cw, p[k + 1][1] * ch); }
    }
    g.stroke();
  }
  const pts = [[.12, .8], [.3, .56], [.46, .66], [.62, .4], [.82, .3]].map(p => [p[0] * w, p[1] * h]);
  g.strokeStyle = '#ff8a3d'; g.lineWidth = u * .55; g.setLineDash([u * 1.6, u * 1.5]); g.lineDashOffset = -t * u * 2; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { const mx = (pts[i - 1][0] + pts[i][0]) / 2, my = (pts[i - 1][1] + pts[i][1]) / 2; g.quadraticCurveTo(pts[i - 1][0] + (i % 2 ? u * 6 : -u * 6), my, pts[i][0], pts[i][1]); void mx; } g.stroke(); g.setLineDash([]);
  pts.forEach((p, i) => { g.fillStyle = '#123f3b'; disc(g, p[0], p[1], u * 1.5); g.fillStyle = '#ff8a3d'; disc(g, p[0], p[1], u * (i === pts.length - 1 ? 1.5 : .85)); });
  g.fillStyle = g.strokeStyle = 'rgba(236,226,200,.85)'; g.lineWidth = u * .12; g.font = `400 ${u * 1.3}px "Space Mono"`; g.textAlign = 'left';   // sheet ticks and spot heights
  for (let i = 1; i * u * 8 < w; i++) { const l = u * (i % 2 ? .9 : 1.7); seg(g, i * u * 8, 0, i * u * 8, l); seg(g, i * u * 8, h, i * u * 8, h - l); }
  for (let j = 1; j * u * 8 < h; j++) { const l = u * (j % 2 ? .9 : 1.7); seg(g, 0, j * u * 8, l, j * u * 8); seg(g, w, j * u * 8, w - l, j * u * 8); }
  ([[1, '0860'], [3, '1415'], [4, '2027']] as [number, string][]).forEach(([k, s]) => g.fillText(s, pts[k][0] + u * 2.6, pts[k][1] - u * 1.4));
  const e = pts[pts.length - 1]; g.strokeStyle = '#ff8a3d'; g.lineWidth = u * .3; g.beginPath(); g.arc(e[0], e[1], u * (3.4 + Math.sin(t * 2) * .5), 0, 6.2832); g.stroke();
  grain(g, w, h, .14);
}

/* 07 Storyteller. Ink lines that behave like wind and hair, bending around a red sun. */
function storyteller(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, r = rng(31), sx = w * .62, sy = h * .36, sr = Math.min(w, h) * .19;
  g.fillStyle = '#f2e2d2'; g.fillRect(0, 0, w, h);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const line = (x: number, y: number, front: boolean) => {
    g.beginPath(); g.moveTo(x, y); const steps = 150, st = Math.max(w, h) / 105;
    for (let i = 0; i < steps; i++) {
      const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy), swirl = Math.max(0, 1 - (d - sr) / (sr * 2.4)), base = (fbm(x / w * 2.2 + 4, y / h * 2.2 + t * .04) - .47) * 5.2 - .5, tang = Math.atan2(dy, dx) + Math.PI / 2;
      const a = base * (1 - swirl) + tang * swirl; x += Math.cos(a) * st; y += Math.sin(a) * st; if (d < sr * 1.04 && !front) break; g.lineTo(x, y); if (x < -u * 4 || x > w + u * 4 || y < -u * 4 || y > h + u * 4) break;
    }
    g.stroke();
  };
  g.strokeStyle = '#1c1a3a';
  for (let i = 0; i < 150; i++) { g.lineWidth = u * (.12 + r() * r() * .75); g.globalAlpha = .55 + r() * .45; line(-u * 2 + r() * w * .5, h * (.25 + r() * .8), false); }
  g.globalAlpha = 1; g.fillStyle = '#c2362b'; disc(g, sx, sy, sr);
  g.strokeStyle = '#f2e2d2'; for (let i = 0; i < 9; i++) { g.lineWidth = u * (.16 + r() * .3); line(r() * w * .3, h * (.5 + r() * .45), true); }
  g.fillStyle = '#1c1a3a'; for (let i = 0; i < 9; i++) { const x = w * (.08 + r() * .84), y = h * (.05 + r() * .28), s = u * (.7 + r() * 1.5) * (1 + Math.sin(t * 2 + i) * .15); if (Math.hypot(x - sx, y - sy) < sr * 1.2) continue; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? s * .22 : s; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }
  grain(g, w, h, .12);
}

/* 08 Builder. Three meshing gears and a slotted beam, drawn like a toy you could take apart. */
function builder(g: G, w: number, h: number, t: number) {
  const u = Math.min(w, h) / 100, m = Math.min(w, h), INK = '#0b0b0d';
  g.fillStyle = '#ffcf1a'; g.fillRect(0, 0, w, h); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = u * .7;
  const gear = (x: number, y: number, R: number, n: number, rot: number, col: string) => {
    const d = R * .17; g.fillStyle = col; g.beginPath();
    for (let i = 0; i < n; i++) { const a = rot + i / n * 6.2832, s = 6.2832 / n; [[-.25, R - d], [-.14, R + d], [.14, R + d], [.25, R - d]].forEach(([k, rr], j) => { const an = a + k * s, px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr; i || j ? g.lineTo(px, py) : g.moveTo(px, py); }); }
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#ffcf1a'; for (let i = 0; i < 5; i++) { const a = rot + i / 5 * 6.2832; g.beginPath(); g.arc(x + Math.cos(a) * R * .52, y + Math.sin(a) * R * .52, R * .12, 0, 6.2832); g.fill(); g.stroke(); }
    g.fillStyle = INK; disc(g, x, y, R * .2); g.fillStyle = '#f4efe2'; disc(g, x, y, R * .07);
  };
  const a = t * .45, R1 = m * .2, R2 = m * .125, R3 = m * .085, c1 = [w * .665, h * .7], an2 = -2.35, an3 = .62, c2 = [c1[0] + Math.cos(an2) * (R1 + R2) * .985, c1[1] + Math.sin(an2) * (R1 + R2) * .985], c3 = [c1[0] + Math.cos(an3) * (R1 + R3) * .985, c1[1] + Math.sin(an3) * (R1 + R3) * .985];
  g.save(); g.translate(w * .43, h * .9); g.rotate(-.42); const bw = m * .56, bh = m * .075; g.fillStyle = '#f4efe2'; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fill(); g.stroke(); g.fillStyle = INK; for (let i = 0; i < 7; i++) disc(g, -bw / 2 + bh / 2 + i * (bw - bh) / 6, 0, bh * .2); g.restore();
  gear(c1[0], c1[1], R1, 16, a, '#2540ff'); gear(c2[0], c2[1], R2, 10, -a * 1.6 + an2 * 1.6 + Math.PI + .314, '#f4efe2'); gear(c3[0], c3[1], R3, 7, -a * 16 / 7 + .5, INK);
  g.fillStyle = INK; for (const [x, y] of [[w * .88, h * .36]]) { g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + Math.cos(k * 1.0472) * u * 2.2, y + Math.sin(k * 1.0472) * u * 2.2); g.fill(); }
  grain(g, w, h, .08);
}

const ART: Record<Id, (g: G, w: number, h: number, t: number) => void> = { visionary, architect, perfectionist, rebel, operator, explorer, storyteller, builder };
/** Draws one identity's artwork into the given rectangle, clipped. */
export function drawArt(g: G, id: Id, x: number, y: number, w: number, h: number, t = 0) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); g.lineCap = 'butt'; g.setLineDash([]); g.globalAlpha = 1; ART[id](g, Math.round(w), Math.round(h), t); g.restore();
}

/**
 * The mark: eight spokes, one per identity. Spoke length can follow a set of scores, so the mark
 * on each card is a small fingerprint of that person's answers.
 */
export function drawMark(g: G, cx: number, cy: number, r: number, color: string, v?: number[], accent?: string, hot = -1) {
  g.save(); g.lineCap = 'round'; g.lineWidth = r * .2;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, len = r * (.42 + .58 * (v ? v[i] : 1)); g.strokeStyle = i === hot && accent ? accent : color; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * .2, cy + Math.sin(a) * r * .2); g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); g.stroke(); }
  g.restore();
}
export const markSVG = (color = 'currentColor', size = 22) => `<svg width="${size}" height="${size}" viewBox="-12 -12 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), l = i === 1 ? 6.4 : 10.5; return `<path d="M${(c * 2.4).toFixed(2)} ${(s * 2.4).toFixed(2)}L${(c * l).toFixed(2)} ${(s * l).toFixed(2)}"/>`; }).join('')}</svg>`;
