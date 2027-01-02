// The houses on the street. Units are street pixels, and everything is drawn twice as fine as that, so halves count.
// y counts UP from the pavement. p.R(x, y, w, h, colour) draws a box, p.L(...) the same but glowing when it is dark,
// p.R2 does both. Every house has a shop window (sx, 64 x 40) with the game's picture, and a sign above it.
// live(d, t, minutes) draws what moves. The light, the shadows and the wear are added afterwards, in street.js.
const SHOP = { y: 9, w: 64, h: 40, signY: 51, signH: 12 };
const WARM = '#ffd98a', half = v => Math.round(v * 2) / 2;

const corr = (p, x, y, w, h, a, b) => { p.R(x, y, w, h, a); for (let i = 2; i < w; i += 3) { p.R(x + i, y, .5, h, b); p.R(x + i + .5, y, .5, h, shade(b, -12)); p.R(x + i - 1, y, .5, h, shade(a, 9)); } };
const planks = (p, x, y, w, h, a, b) => { p.R(x, y, w, h, a); for (let i = 3; i < h; i += 4) { p.R(x, y + i, w, .5, b); p.R(x, y + i - .5, w, .5, shade(a, 10)); } for (let i = 0; i < h; i += 4) p.R(x + 9 + (i * 37) % Math.max(1, w - 18), y + i, .5, 3, b); };
const stones = (p, x, y, w, h, a, b, c) => { p.R(x, y, w, h, b); for (let j = 0; j < h; j += 5) for (let i = -(j / 5 % 2) * 5; i < w; i += 10) { const x0 = Math.max(0, i), x1 = Math.min(w, i + 9.5), k = (i * 7 + j * 13 + 900) % 11, hh = Math.min(4.5, h - j); if (x1 - x0 < 1) continue; p.R(x + x0, y + j, x1 - x0, hh, k < 3 ? c : k > 8 ? shade(a, -9) : a); p.R(x + x0, y + j + hh - .5, x1 - x0, .5, shade(k < 3 ? c : a, 14)); } };
const shade = (h, v) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, parseInt(h.substr(i, 2), 16) + v)).toString(16).padStart(2, '0')).join('');
const gable = (p, x, y, w, h, a, b) => { for (let j = 0; j < h; j += .5) { const k = half(j * w / 2 / h); p.R(x + k, y + j, w - 2 * k, .5, a); } if (b) for (let i = 2; i < w; i += 3) { const hh = half(Math.min(i, w - i) * 2 * h / w); p.R(x + i, y, .5, hh, b); p.R(x + i + .5, y, .5, hh, shade(b, -12)); } };
// the two sloping edges of a gable
const eaves = (p, x, y, w, h, c, t = 3) => { for (let i = -3; i < w + 3; i += .5) { const hh = half(Math.min(i, w - .5 - i) * 2 * h / w); p.R(x + i, y + hh, .5, t, c); p.R(x + i, y + hh + t - 1, .5, 1, shade(c, 26)); p.R(x + i, y + hh, .5, .5, shade(c, -34)); } };
// a window: frame, sill, panes, a bit of sky in the glass, and somebody at home when it is dark
const win = (p, x, y, w = 11, h = 13, f = '#f4f1e8', lit = WARM) => {
  p.R(x - 1, y - 1, w + 2, h + 2, f); p.R(x - 2, y - 2, w + 4, 1, shade(f, -24)); p.R(x, y, w, h, '#2b3a54'); for (let i = 0; i < h; i += .5) p.R(x + half(i * .6), y + i, 2.5, .5, '#4a6283'); p.R(x, y + h - 1, w, 1, '#1b2537');
  p.L(x, y, w, h, lit); const k = (x * 7 + y * 13) % 5, d = shade(lit, -62); p.L(x, y, 1.5, h, d); p.L(x + w - 1.5, y, 1.5, h, d); p.L(x + 1.5, y + h - 1.5, w - 3, 1.5, d);
  if (k === 1) { p.L(x + 3, y, 3, 1.5, '#8a4b2a'); p.L(x + 4, y + 1.5, 1, 2.5, '#3f7a3a'); p.L(x + 3, y + 3, 3, 1.5, '#4f9a48'); } else if (k === 2) { p.L(x + w - 5, y, 2.5, 4.5, '#6b3d2a'); p.L(x + w - 4.5, y + 4.5, 1.5, 1.5, '#6b3d2a'); } else if (k === 3) { p.L(x + w / 2 - .5, y + h - 4, 1, 3, '#7a5a3a'); p.L(x + w / 2 - 1.5, y + h - 5, 3, 1.5, '#fff6d8'); }
  p.R2(x + half(w / 2) - .5, y, 1, h, f); p.R2(x, y + half(h * .6), w, 1, f);
};
const door = (p, x, c, f = '#f4f1e8', w = 14, h = 31) => { p.R(x - 1, 0, w + 2, h + 1, f); p.R(x - 2, h + 1, w + 4, 1.5, shade(f, -20)); p.R(x, 0, w, h, c); for (const [a, b] of [[2, 4.5], [w / 2 + .5, 4.5]]) { p.R(x + a, 4, b, 11, shade(c, -26)); p.R(x + a + .5, 4, b - .5, 10.5, shade(c, 10)); } p.R(x + 2, h - 11, w - 4, 8, '#2b3a54'); p.R(x + 3, h - 11, 2, 8, '#4a6283'); p.L(x + 2, h - 11, w - 4, 8, WARM); p.R2(x + w / 2 - .5, h - 11, 1, 8, f); p.R(x + w - 2.5, 15, 1, 2, '#ffd400'); p.R(x + 2, 17, w - 4, 1, shade(c, -40)); p.R(x - 2, 0, w + 4, 2, '#8d8c96'); p.R(x - 2, 1.5, w + 4, .5, '#b4b3bd'); };

// what stands between the houses
const PROPS = [
  { w: 10, lamp: [5, 52], draw(p) { p.R(4, 0, 2, 50, '#20242e'); p.R(2.5, 0, 5, 3, '#20242e'); p.R(3, 3, 4, 5, '#2b303d'); p.R(3.5, 30, 3, 1, '#3a4152'); p.R(1, 48, 8, 1.5, '#20242e'); p.R(2, 49.5, 6, 8, '#dfe6ee'); p.L(2, 49.5, 6, 8, '#fff1c0'); p.R(1, 57.5, 8, 1.5, '#20242e'); p.R(3, 59, 4, 1.5, '#20242e'); p.R2(4.5, 49.5, 1, 8, '#20242e'); } },
  { w: 22, draw(p) { for (const x of [5, 17]) for (let a = 0; a < 44; a++) p.R(x + half(Math.cos(a / 7) * 5) - .5, 5 + half(Math.sin(a / 7) * 5), 1, 1, '#1b1d26'); const L = (a, b, c, d, k) => { const n = 24; for (let i = 0; i <= n; i++) p.R(half(a + (c - a) * i / n), half(b + (d - b) * i / n), 1, 1, k); }; L(5, 5, 8, 12, '#e2574c'); L(8, 12, 15, 12, '#e2574c'); L(8, 12, 11, 5, '#e2574c'); L(11, 5, 15, 12, '#e2574c'); L(17, 5, 15, 14, '#e2574c'); p.R(6, 13, 4, 1.5, '#3a2a20'); p.R(13.5, 14.5, 4, 1, '#20242e'); p.R(14, 9, 6, 4, '#8a5a34'); } },
  { w: 13, draw(p) { p.R(1, 0, 11, 17, '#2f6b4a'); p.R(0, 15, 13, 3, '#24563b'); p.R(2, 8, 9, 2, '#1a3f2b'); p.R(2, 2, 3, 4, '#3d8a60'); p.R(4, 18, 5, 2, '#d8cfae'); p.R(7, 19, 4, 1.5, '#c9533f'); } },
  { w: 20, winter(p) { const b = (x, y, r, c) => { for (let j = -r; j <= r; j += .5) { const k = half(Math.sqrt(r * r - j * j)); p.R(x - k, y + j, k * 2, .5, j < -r * .3 ? '#c4d2ea' : c); } }; b(10, 6.5, 6.5, '#f4f8ff'); b(10, 16, 4.5, '#f4f8ff'); p.R(6, 19.5, 8, 1, '#22222c'); p.R(7.5, 20.5, 5, 5, '#22222c'); p.R(7.5, 21, 5, 1, '#d8447c'); p.R(8, 16.5, 1, 1, '#111'); p.R(11, 16.5, 1, 1, '#111'); p.R(9.5, 15, 4, 1, '#ff8a3a'); p.R(6, 11.5, 8, 1.5, '#d8362f'); p.R(12, 7, 1.5, 5, '#d8362f'); for (let i = 0; i < 6; i++) { p.R(3.5 - i, 9 + i * .7, 1, 1, '#5a3c24'); p.R(16 + i, 9 + i * .7, 1, 1, '#5a3c24'); } }, draw(p) { p.R(1, 0, 18, 7, '#8a5a34'); p.R(0, 6, 20, 2, '#a5713f'); for (let i = 0; i < 9; i++) { p.R(1.5 + i * 2, 8, .5, 4 + i * 3 % 4, '#3f7a3a'); p.R(.5 + i * 2, 11 + i * 3 % 4, 2.5, 2.5, ['#e2574c', '#ffd24a', '#ff8ac4'][i % 3]); } } },
  { w: 26, draw(p) { p.R(0, 7, 26, 2, '#9a6a3c'); p.R(0, 8.5, 26, .5, '#c08a54'); p.R(0, 12, 26, 2, '#9a6a3c'); p.R(0, 16, 26, 2, '#9a6a3c'); p.R(0, 17.5, 26, .5, '#c08a54'); for (const x of [2, 22]) { p.R(x, 0, 2, 18, '#20242e'); } } }
];

const HOUSES = {
  tallow: { w: 98, sx: 6, sign: ['#2a1630', '#ffb347'], draw(p) {
    planks(p, 0, 0, 98, 72, '#5b3457', '#47274a'); p.R(0, 0, 98, 4, '#2f1c36');
    for (const x of [0, 94]) p.R(x, 0, 4, 72, '#3a2040');
    for (let j = 0; j < 58; j += .5) { const k = half(j * .82 + Math.sin(j / 9) * 2); p.R(k - 4 + half(j / 8), 72 + j, Math.max(4, 106 - 2 * k), 1, Math.floor(j) % 5 < 1 ? '#22132c' : '#33203f'); }
    p.R(36, 76, 27, 27, '#1c0f24');
    for (let a = 0; a < 21; a++) { const q = Math.round(Math.sin(a / 20 * Math.PI) * 9); p.R(39 + a, 89 - q, 1, q * 2 + 1, '#f0a040'); p.L(39 + a, 89 - q, 1, q * 2 + 1, '#ffb347'); }
    p.R2(48, 82, 4, 15, '#1a0d20');
    p.R(78, 84, 13, 34, '#e9dcc0'); p.R(78, 84, 3, 34, '#cbb994'); p.R(76, 82, 17, 4, '#8a5a3a'); p.R(88, 104, 3, 16, '#f6ecd6'); p.R(80, 110, 2, 11, '#f6ecd6'); p.R(84, 118, 1, 4, '#222');
    door(p, 78, '#7c2f2a', '#3a2040');
  }, live(d, t) { const f = Math.sin(t * 11) * .8 + Math.sin(t * 17) * .6; d.box(82, 122, 5, 6, '#ff8a2a'); d.box(83 + Math.round(f * .5), 123, 3, 8 + Math.round(f), '#ffd24a'); d.box(84, 123, 1, 4, '#fff6c8'); d.glow(84, 126, 34, '255,160,60'); } },

  valley: { w: 102, sx: 32, sign: ['#3d2417', '#f6d9a0'], draw(p) {
    stones(p, 0, 0, 102, 66, '#a89a86', '#857a6c', '#b9ac98');
    p.R(-3, 66, 108, 32, '#efe2c4'); for (const x of [-3, 20, 48, 77, 101]) p.R(x, 66, 4, 32, '#553321'); p.R(-3, 66, 108, 3, '#553321'); p.R(-3, 95, 108, 3, '#553321');
    for (let i = 0; i < 20; i++) { p.R(1 + i, 70 + i, 3, 2, '#553321'); p.R(98 - i, 70 + i, 3, 2, '#553321'); }
    for (const x of [30, 59]) { win(p, x, 76, 12, 14, '#553321'); p.R(x - 2, 71, 16, 3, '#553321'); for (let i = 0; i < 7; i++) p.R(x - 2 + i * 2 + (i % 2), 74 + (i % 3 ? 0 : 1), 2, 2, i % 3 ? '#d4322c' : '#3f8f3a'); }
    for (let j = 0; j < 36; j += .5) { const k = half(j * 1.15); p.R(-8 + k, 98 + j, 118 - 2 * k, 1, Math.floor(j) % 4 ? '#8c4a34' : '#6f3828'); }
    p.R(18, 112, 11, 28, '#857a6c'); p.R(16, 139, 15, 3, '#6b6157');
    door(p, 9, '#5f3b23', '#3d2417');
  }, smoke: [23, 143, '#d8d4d0'] },

  elsewhere: { w: 100, sx: 6, sign: ['#0c1030', '#9fd8ff'], draw(p) {
    corr(p, 0, 0, 100, 76, '#2c3a78', '#243066'); p.R(-2, 76, 104, 5, '#c9d2e6'); p.R(-2, 76, 104, 1, '#8c97b5');
    for (let y = 0; y < 44; y += .5) { const r = half(Math.sqrt(44 * 44 - y * y)); p.R(50 - r, 81 + y, r * 2, 1, Math.floor(y) % 11 ? '#dfe5f2' : '#b3bdd4'); p.R(50 + half(r * .45), 81 + y, Math.ceil(r * .55), 1, '#b9c3da'); }
    p.R(44, 84, 13, 40, '#141a3c'); p.L(46, 84, 9, 38, '#7cc9ff');
    for (let i = 0; i < 26; i++) p.R2(50 + i, 102 + i, 8, 7, i > 21 ? '#e8b44a' : i % 9 == 8 ? '#8893b0' : '#5f6a8c');
    win(p, 77, 54, 15, 15, '#c9d2e6', '#7cc9ff'); door(p, 78, '#e8b44a');
  } },

  niceland: { w: 104, sx: 34, sign: ['#ffffff', '#163a7a'], draw(p) {
    corr(p, 0, 0, 104, 92, '#f2c230', '#dca91f'); p.R(0, 0, 104, 6, '#7d7c86');
    gable(p, 0, 92, 104, 44, '#f2c230', '#dca91f'); eaves(p, 0, 92, 104, 44, '#b5281f', 5);
    for (const x of [10, 33, 59, 82]) win(p, x, 72, 12, 15);
    win(p, 40, 102, 10, 13); win(p, 54, 102, 10, 13);
    p.R(80, 118, 9, 20, '#b5281f'); p.R(79, 137, 11, 3, '#7e1a14');
    p.R(3, 92, 1, 46, '#eee');
    door(p, 10, '#1f5c9e');
  }, live(d, t) { for (let i = 0; i < 24; i++) { const o = Math.round(Math.sin(t * 5 - i / 4) * i / 11), x = -20 + i, c = (k => k >= 15 && k <= 16 ? '#d72828' : k >= 14 && k <= 17 ? '#fff' : 0)(i); d.box(x, 122 + o, 1, 15, c || '#1447a0'); if (c !== '#d72828') { d.box(x, 127 + o, 1, 5, '#fff'); d.box(x, 128 + o, 1, 3, '#d72828'); } } } },

  daily: { w: 104, sx: 34, sign: ['#0f4a38', '#ffffff'], draw(p) {
    planks(p, 30, 0, 74, 66, '#1f7a5c', '#1a684e'); p.R(26, 66, 82, 4, '#0f4a38');
    for (let i = 0; i < 82; i += 8) { p.R(26 + i, 70, 8, 6, i / 8 % 2 ? '#fff' : '#e8503a'); }
    p.R(4, 0, 20, 94, '#26463c'); p.R(7, 4, 14, 86, '#31594d'); p.R(0, 0, 28, 7, '#1b332b'); p.R(-2, 94, 32, 30, '#26463c'); p.R(-4, 124, 36, 4, '#1b332b'); p.R(4, 128, 20, 4, '#26463c'); p.R(12, 132, 4, 8, '#26463c');
    for (let y = -12; y < 13; y += .5) { const r = half(Math.sqrt(156 - y * y)); p.R(14 - r, 109 + y, r * 2 + 1, 1, '#f7f3e3'); p.L(14 - r, 109 + y, r * 2 + 1, 1, '#fff3c4'); }
    for (let i = 0; i < 3; i++) p.R(8, 20 + i * 22, 12, 15, ['#e8503a', '#f2c230', '#9fd8ff'][i]);
  }, live(d, t, now) { const hand = (a, n) => { for (let i = 0; i < n; i++) d.box(14 + Math.round(Math.sin(a) * i), 109 + Math.round(Math.cos(a) * i), 1, 1, '#111'); }; hand(now / 60 * Math.PI * 2, 10); hand(now / 720 * Math.PI * 2, 6); } },

  crucible: { w: 100, sx: 6, sign: ['#1d1d22', '#ff9b3d'], draw(p) {
    stones(p, 0, 0, 100, 84, '#a24a38', '#86392b', '#b45a45'); p.R(-2, 84, 104, 5, '#3c3a42');
    for (let k = 0; k < 3; k++) for (let j = 0; j < 20; j += .5) p.R(2 + k * 24 + j, 89, 1, j + 2, '#59606e'); 
    for (let k = 0; k < 3; k++) { p.L(20 + k * 24, 91, 2, 17, '#ffb45c'); }
    stones(p, 78, 60, 16, 84, '#8b3d2e', '#6f2e22', '#9c4a38'); p.R(76, 144, 20, 5, '#3c3a42');
    for (const x of [8, 32, 56]) win(p, x, 67, 14, 11, '#3c3a42', '#ff9b3d');
    door(p, 78, '#3c3a42', '#6f2e22');
  }, live(d, t) { const C = ['#ff6fb1', '#ffd24a', '#6ee7a8', '#7cc9ff', '#c59bff']; for (let i = 0; i < 12; i++) { const a = (t * .28 + i / 12) % 1, r = 2 + a * 7; d.ctx.globalAlpha = (1 - a) * .75; d.box(86 + Math.sin(a * 7 + i) * 5 + a * 16 - r, 150 + a * 46, r * 2, r * 1.6, C[i % 5]); } d.ctx.globalAlpha = 1; } },

  ever: { w: 110, sx: 23, sign: ['#7a2048', '#ffe9a8'], draw(p) {
    stones(p, 0, 0, 110, 78, '#c9bfd6', '#aba0bd', '#d8cfe3'); for (let x = 20; x < 92; x += 10) p.R(x, 78, 6, 6, '#c9bfd6');
    for (const [x, h] of [[-4, 104], [94, 92]]) { stones(p, x, 0, 20, h, '#d6cde2', '#b3a8c6', '#e2dbec'); p.R(x - 2, h, 24, 4, '#aba0bd'); for (let j = 0; j < 30; j += .5) { const k = half(j * 13 / 30); p.R(x - 3 + k, h + 4 + j, 26 - 2 * k, 1, Math.floor(j) % 6 ? '#d8447c' : '#b93066'); } p.R(x + 9, h + 32, 1, 10, '#8a7a9c'); win(p, x + 6, h - 22, 7, 13, '#8a7a9c'); }
    p.R(48, 84, 16, 26, '#c9bfd6'); for (let j = 0; j < 18; j += .5) p.R(45 + half(j / 2), 110 + j, 22 - 2 * half(j / 2), 1, '#4a78c8'); win(p, 52, 91, 8, 12, '#8a7a9c');
    p.R(-1, 0, 14, 26, '#5f3b23'); p.R(1, 26, 10, 3, '#5f3b23'); p.R(4, 0, 1, 28, '#452a18'); p.R(8, 0, 1, 28, '#452a18');
  }, live(d, t) { for (const [x, y, c] of [[5, 140, '#ffd24a'], [103, 128, '#7cc9ff']]) for (let i = 0; i < 12; i++) d.box(x + 1 + i, y + Math.round(Math.sin(t * 6 - i / 2) * i / 8) - (5 - i / 2.4) / 2, 1, 5 - i / 2.4 + 1, c); } },

  studio: { w: 104, sx: 20, sign: ['#21184a', '#ff8ac4'], draw(p) {
    p.R(0, 0, 104, 78, '#6b52c8'); for (let i = 0; i < 104; i += 8) p.R(i, 64, 4, 14, '#7c64d6'); p.R(-3, 78, 110, 5, '#21184a');
    for (const x of [2, 88]) { p.R(x, 0, 14, 50, '#1b1730'); for (const [y, r] of [[13, 6], [31, 5], [42, 2]]) for (let j = -r; j <= r; j += .5) { const k = half(Math.sqrt(r * r - j * j)); p.R(x + 7 - k, y + j, k * 2, 1, Math.abs(j) < r / 2.5 ? '#4b4470' : '#8f88b8'); } }
    p.R(40, 83, 2, 30, '#21184a'); p.R(62, 83, 2, 30, '#21184a');
  }, live(d, t) { const on = ['#ff6fb1', '#ffd24a', '#7cc9ff', '#6ee7a8', '#c59bff']; for (let i = 0; i < 14; i++) d.box(2 + i * 7.6, 77 - Math.round(Math.sin(i / 13 * Math.PI * 3) ** 2 * 5), 2, 3, on[(i + Math.floor(t * 2)) % 5]);
    const c = d.dark > .2 ? '#ff8ac4' : '#d84a8e', b = Math.round(Math.abs(Math.sin(t * 3)) * 2); d.box(40, 92 + b, 9, 7, c); d.box(60, 95 + b, 9, 7, c); d.box(46, 94 + b, 3, 26, c); d.box(66, 97 + b, 3, 26, c); d.box(46, 117 + b, 23, 6, c); d.glow(55, 106, 40, '255,110,180'); } },

  neon: { w: 100, sx: 6, sign: ['#06120a', '#39ff6a'], draw(p) {
    p.R(0, 0, 100, 104, '#15171f'); p.R(-2, 104, 104, 4, '#272b38'); for (let y = 68; y < 104; y += 9) p.R(0, y, 100, 1, '#1f222e');
    p.R(77, 0, 16, 33, '#39ff6a'); p.R(79, 0, 12, 31, '#06120a'); p.L(77, 0, 2, 33, '#39ff6a'); p.L(91, 0, 2, 33, '#39ff6a'); p.L(77, 31, 16, 2, '#39ff6a');
  }, live(d, t) { const g = d.ctx; for (let k = 0; k < 5; k++) { const a = (k / 5 + t * .25) % 1, r = 3 + a * a * 46; g.globalAlpha = .35 + a * .65; const pts = []; for (let i = 0; i < 6; i++) { const q = i / 6 * 6.283 + t * .4 + k; pts.push([50 + Math.cos(q) * r, 86 + Math.sin(q) * r * .4]); } for (let i = 0; i < 6; i++) d.line(pts[i], pts[(i + 1) % 6], '#39ff6a', 1, 99, 67, 104); } g.globalAlpha = 1; d.glow(50, 84, 50, '57,255,106'); } },

  still: { w: 108, sx: 38, sign: ['#0f2622', '#b7e8d2'], draw(p) {
    planks(p, 32, 0, 76, 70, '#5f7a72', '#526b64'); for (let j = 0; j < 26; j += .5) p.R(27 + j, 70 + j, 86 - 2 * j, 1, Math.floor(j) % 4 ? '#1d3a35' : '#152c28');
    for (let j = 0; j < 118; j += .5) { const k = half(j / 17); p.R(-2 + k, j, 30 - 2 * k, 1, Math.floor(j / 20) % 2 ? '#22413b' : '#dcefe6'); p.R(18 - half(k / 2), j, 9 - half(k / 2), 1, Math.floor(j / 20) % 2 ? '#1a332e' : '#b4cfc3'); }
    p.R(1, 118, 24, 3, '#152c28'); p.R(6, 121, 14, 13, '#33435c'); p.L(6, 121, 14, 13, '#eafff4'); for (const x of [5, 12, 20]) p.R2(x, 121, 1, 13, '#152c28'); for (let j = 0; j < 8; j += .5) p.R(4 + j, 134 + j, 18 - 2 * j, 1, '#22413b');
    p.R(6, 0, 12, 24, '#152c28'); win(p, 9, 64, 7, 10, '#b4cfc3', '#b7e8d2');
  }, live(d, t) { if (d.dark < .25) return; const a = t * .5, s = Math.cos(a), g = d.ctx; for (const k of [1, -1]) { const len = 230 * s * k, grd = g.createLinearGradient(d.x(13), 0, d.x(13 + len), 0); grd.addColorStop(0, `rgba(220,255,240,${.55 * d.dark})`); grd.addColorStop(1, 'rgba(220,255,240,0)'); g.fillStyle = grd; g.beginPath(); g.moveTo(d.x(13), d.y(129)); g.lineTo(d.x(13 + len), d.y(127 + 26)); g.lineTo(d.x(13 + len), d.y(127 - 14)); g.lineTo(d.x(13), d.y(125)); g.fill(); } d.glow(13, 127, 26, '220,255,240'); } },

  higher: { w: 92, sx: 5, sign: ['#d8362f', '#ffffff'], draw(p) {
    const C = [['#7fa6e0', '#7096d2'], ['#f4f1e8', '#dedacd'], ['#e2574c', '#cb483e'], ['#7fa6e0', '#7096d2']];
    corr(p, 0, 0, 92, 68, ...C[0]); p.R(-2, 68, 96, 3, '#f4f1e8');
    [[9, 71, 62, 24, 1], [25, 97, 50, 22, 2], [18, 121, 38, 20, 3]].forEach(([x, y, w, h, c]) => { corr(p, x, y, w, h, ...C[c]); p.R(x - 3, y + h, w + 6, 2, '#33435c'); for (let i = 7; i < w - 11; i += 17) win(p, x + i, y + 6, 9, 11); });
    p.R(36, 143, 3, 9, '#33435c'); door(p, 74, '#d8362f');
  }, live(d, t) { const a = Math.sin(t * .9) * .22, b = Math.sin(t * .9 - .9) * 17; for (let i = -24; i <= 24; i++) d.box(37 + i, 153 + Math.round(i * a), 1, 3, '#f4f1e8'); const y = 156 + b * a; for (let j = 0; j < 9; j += .5) { const r = half(Math.sqrt(20 - (j - 4) ** 2)); d.box(37 + b - r, y + j, r * 2 + 1, 1, '#1f7dff'); } d.box(35 + b, y + 6, 2, 1, '#fff'); } },

  farm: { w: 122, sx: 29, sign: ['#4a2f1b', '#ffe9a8'], draw(p) {
    for (let j = 0; j < 70; j += .5) { const k = half(j < 50 ? j / 7 : 7 + (j - 50) * .9); p.R(-4 + k, j, 130 - 2 * k, 1, Math.floor(j) % 7 == 0 ? '#57432c' : Math.floor(j) % 7 > 4 ? '#6f8a3a' : '#6b5335'); }
    for (const [x, w, h] of [[-4, 42, 34], [84, 42, 34]]) { gable(p, x, 58, w, h, '#a8432f', '#953826'); p.R(x + 3, 14, w - 6, 44, '#a8432f'); eaves(p, x, 58, w, h, '#5f9a35', 6); }
    gable(p, 22, 64, 78, 44, '#a8432f', '#953826'); p.R(24, 0, 74, 64, '#a8432f'); for (let i = 26; i < 98; i += 3) p.R(i, 0, 1, 64, '#953826'); eaves(p, 22, 64, 78, 44, '#6fae3c', 8);
    for (let i = 0; i < 26; i++) p.R(20 + i * 3, 73 + half(Math.min(i * 3, 78 - i * 3) * 88 / 78), 1, 2 + i % 3, '#8cc94f');
    win(p, 55, 76, 12, 12); p.R(3, 0, 16, 28, '#4a2f1b'); for (let i = 0; i < 16; i++) { p.R(3 + i, 2 + i * 1.5, 1, 2, '#f4f1e8'); p.R(18 - i, 2 + i * 1.5, 1, 2, '#f4f1e8'); }
  }, live(d, t) { const b = Math.floor(t * 1.3) % 4 == 0 ? -1 : 0, x = 100; d.box(x, 6, 20, 10, '#f4f1e8'); d.box(x + 3, 9, 6, 6, '#8a4a2a'); d.box(x + 13, 11, 5, 5, '#8a4a2a'); for (const l of [1, 5, 14, 18]) d.box(x + l, 0, 2, 7, '#f4f1e8'); d.box(x + 18, 11 + b, 8, 7, '#8a4a2a'); d.box(x + 21, 11 + b, 2, 7, '#f4f1e8'); d.box(x + 24, 10 + b, 4, 4, '#ffb0b8'); d.box(x + 24, 15 + b, 1, 1, '#111'); d.box(x + 9, 4, 4, 2, '#ffb0b8'); } },

  deep: { w: 118, sx: 27, sign: ['#14240f', '#ffa04a'], draw(p) {
    const pine = (x, h, c, e) => { p.R(x - 2, 0, 4, 20, '#3c2717'); for (let k = 0; k < 4; k++) for (let j = 0; j < h / 3; j++) { const r = half((1 - j / (h / 3)) * (19 - k * 3.6)); p.R(x - r, 14 + k * h / 5 + j, r * 2 + 1, 1, j < 2 ? e : c); } };
    pine(2, 128, '#1f4a26', '#163a1c'); pine(112, 142, '#1f4a26', '#163a1c'); pine(94, 112, '#2a5c2e', '#1f4a26');
    for (let y = 0; y < 70; y += 6) { p.R(18, y, 82, 6, '#7a5230'); p.R(18, y, 82, 1, '#58391f'); p.R(18, y + 4, 82, 1, '#8f6540'); for (const x of [15, 99]) { p.R(x, y + 1, 4, 4, '#c79a63'); p.R(x + 1, y + 2, 2, 2, '#8f6540'); } }
    gable(p, 18, 70, 82, 32, '#6b4729'); eaves(p, 14, 68, 90, 34, '#2c4a22', 6); win(p, 53, 76, 12, 12, '#58391f'); pine(-14, 84, '#2a5c2e', '#1f4a26');
  }, live(d, t) { const b = Math.abs(Math.sin(t * 2.4)) * 16; for (let j = 0; j < 11; j += .5) { const r = half(Math.sqrt(30 - (j - 5) ** 2)); d.box(106 - r, b + j, r * 2 + 1, 1, j < 3 ? '#d9541a' : '#ff7a2a'); } } },

  other: { w: 104, sx: 20, sign: ['#14507a', '#ffffff'], draw(p) {
    corr(p, 0, 3, 104, 62, '#1f7ab0', '#1a6796'); p.R(0, 65, 104, 3, '#14507a'); p.R(0, 0, 104, 3, '#14507a'); p.R(18, 8, 68, 43, '#0b1a28');
    const C = ['#e2574c', '#f2c230', '#6ee7a8', '#c59bff', '#ff8ac4', '#7cc9ff', '#f4f1e8', '#b07a45']; let s = 5; const r = () => (s = (s * 73 + 41) % 997) / 997;
    for (let k = 0; k < 46; k++) { const w = 6 + r() * 10 | 0, h = 5 + r() * 8 | 0, x = 20 + r() * (64 - w) | 0, y = 9 + half(r() * r() * (40 - Math.abs(x + w / 2 - 52) * .6 - h)); if (y < 8) continue; const c = C[r() * 8 | 0]; p.R(x, y, w, h, c); p.L(x, y, w, h, c); p.R2(x, y, w, 1, '#0005'); p.R2(x + 2, y + 2, 2, 2, '#0007'); }
    corr(p, 12, 68, 76, 30, '#d8702a', '#bf5f20'); p.R(12, 97, 76, 3, '#96480f');
  } }
};
// a game without a house of its own gets an ordinary one, in a colour that follows from its name
const PAINT = [['#3f86b8', '#c7402f'], ['#5f9a62', '#3a3f52'], ['#c8574a', '#3a3f52'], ['#e0dccf', '#2f6b8a'], ['#8a6bb0', '#33405c'], ['#d98a3a', '#4a3a2a']];
const houseFor = (g, n) => HOUSES[g.id] || { w: 98, sx: 6, sign: ['#ffffff', '#1d1a2b'], draw(p) { const [a, r] = PAINT[[...g.name].reduce((s, c) => s + c.charCodeAt(0), 0) % PAINT.length]; corr(p, 0, 0, 98, 84, a, shade(a, -22)); p.R(0, 0, 98, 5, '#7d7c86'); gable(p, 0, 84, 98, 34, a, shade(a, -22)); eaves(p, 0, 84, 98, 34, r, 5); for (const x of [10, 30, 56, 76]) win(p, x, 67, 12, 14); win(p, 43, 92, 12, 13); p.R(72, 100, 8, 18, r); door(p, 78, r); } };
