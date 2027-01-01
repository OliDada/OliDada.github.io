// Miracles: a toy. Everything in town is the same kind of object, and every miracle works on every object.
// There are no special cases for "giant + alive + bread"; each miracle changes one property and the rest follows.
import { PAINT, ART } from './art.js?v=4';
const $ = (id) => document.getElementById(id), cv = $('c'), ctx = cv.getContext('2d');
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)), pick = (a) => a[Math.floor(Math.random() * a.length)], clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const INK = '#2b1d14', W = 1084, TOP = 300, BOTTOM = 470, CAP = 130, POND = { x: 130, d: 446, rx: 112, ry: 30 };

// ---- pictures: the same symbols as the page, turned into bitmaps once
const CSS = `.k{stroke:#1a120c;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}.t{stroke:#1a120c;stroke-width:1.3;fill:none;stroke-linecap:round;stroke-linejoin:round}.c{fill:var(--c,#a8352a)}.h{fill:var(--h,#3c4f6e)}.s{fill:var(--s,#f2d9bb)}symbol{overflow:visible}`;
const PAL = { red: '--c:#8e2a20;--h:#4a3a2c;--s:#e6bd94', blu: '--c:#2c4a78;--h:#7a2b22;--s:#ecc7a0', grn: '--c:#51683a;--h:#57402b;--s:#dfb288', gld: '--c:#b98a34;--h:#2c4468;--s:#ecc7a0', wht: '--c:#ddd0ae;--h:#5b4531;--s:#e6bd94', brn: '--c:#65492f;--h:#3c2a1c;--s:#c99c70', stl: '--c:#7d8a94;--h:#4b5760;--s:#e0b48c', pnk: '--c:#96504a;--h:#45603b;--s:#a5744e', ash: '--c:#3a312c;--h:#2b2320;--s:#4b403a' };
const defs = $('defs').innerHTML, sprites = {}; let loading = 0;
function sprite(name, vb, body, res = 3, plain = false) { // vb = [x, y, w, h] in drawing units
  const img = new Image(), pad = 14, b = [vb[0] - pad, vb[1] - pad, vb[2] + pad * 2, vb[3] + pad * 2]; loading++;
  const w = Math.round(b[2] * res), h = Math.round(b[3] * res); img.onerror = () => { loading--; };
  img.onload = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); sprites[name].img = c; img.src = ''; img.onload = img.onerror = null; loading--; }; sprites[name] = { img: { width: 0 }, pad, x: vb[0], y: vb[1], w: vb[2], h: vb[3] };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${b[2] * res}" height="${b[3] * res}" viewBox="${b.join(' ')}"><style>${CSS}</style><defs>${PAINT}${defs}</defs>${plain ? body : `<g filter="url(#${ART[name.replace('ash', '')] ? 'paint' : 'skin'})">${body}</g>`}</svg>`);
}
const U = (id, w, h) => `<use href="#${id}" width="${w}" height="${h}"/>`;
const CAST = [['Bertram', 'man', 'wht', 'cap'], ['Osric', 'man', 'stl', 'helm'], ['Wat', 'man', 'grn', 'straw'], ['Odo', 'robe', 'brn', 'tonsure'], ['Agnes', 'lady', 'blu'], ['Maud', 'lady', 'pnk'], ['Godfrey', 'man', 'gld', 'floppy'], ['The King', 'robe', 'red', 'crown'], ['Hilda', 'man', 'stl', 'helm'], ['Tom', 'man', 'red', null, 0.62], ['Joan', 'lady', 'grn', null, 0.62]];
CAST.forEach(([, look, pal, hat], i) => { for (const [suffix, p] of [['', pal], ['ash', 'ash']]) sprite(`person${i}${suffix}`, [0, 0, 80, 140], `<g style="${PAL[p]}">${U(look, 80, 140)}${hat ? U(hat, 80, 140) : ''}${U('arm', 80, 140)}</g>`, 4); });
sprite('goose', [0, 0, 90, 84], U('goose', 90, 84), 5); sprite('cow', [0, 0, 120, 84], U('cow', 120, 84), 4); sprite('loaf', [0, 0, 48, 28], U('loaf', 48, 28), 7); sprite('toast', [0, 0, 48, 28], U('toast', 48, 28), 6);
sprite('roast', [0, 0, 60, 40], U('roast', 60, 40), 6); sprite('egg', [0, 0, 40, 50], U('egg', 40, 50), 5); sprite('fish', [0, 0, 50, 26], U('fish', 50, 26), 4); sprite('cloud', [0, 0, 160, 80], U('cloud', 160, 80), 3);
const small = Math.min(innerWidth, innerHeight) < 700;
for (const n of ['church', 'bakery', 'house', 'cottage', 'mill', 'castle']) { sprite(n, ART[n][0], ART[n][1], small ? 2 : 2.6); sprite(n + 'ash', ART[n][0], `<g style="filter:grayscale(.85) brightness(.42)">${ART[n][1]}</g>`, 1.4); }
for (const n of ['tree0', 'tree1', 'tree2', 'stump', 'blades']) sprite(n, ART[n][0], ART[n][1], 3);
sprite('land', ART.land[0], ART.land[1], small ? 1.1 : 1.45, true);

// w/h in town units · m weight · v walking speed · dir which way the drawing faces · burns · eye where a face goes when it comes alive
const KIND = {
  person: { w: 62, h: 108.5, m: 1, v: 40, dir: 1, alive: true, burns: true }, goose: { w: 52, h: 48.5, m: 0.5, v: 30, dir: -1, alive: true }, cow: { w: 110, h: 77, m: 4, v: 17, dir: -1, alive: true },
  loaf: { w: 38, h: 22, m: 0.4, v: 46, dir: 1, burns: true, food: true, eye: 0.5 }, toast: { w: 38, h: 22, m: 0.4, v: 46, dir: 1, food: true, eye: 0.5 }, roast: { w: 58, h: 39, m: 0.5, v: 34, dir: 1, food: true, eye: 0.55 },
  egg: { w: 34, h: 42, m: 0.6, v: 30, dir: 1, eye: 0.55 }, tree: { w: 92, h: 131, art: 1, m: 5, v: 20, dir: 1, burns: true, eye: 0.66 }, stump: { w: 92, h: 86, art: 1, m: 3, v: 20, dir: 1, eye: 0.45 }, fish: { w: 44, h: 23, m: 0.3, v: 0, dir: -1, food: true, alive: true },
  church: { w: 196, h: 376, m: 30, v: 20, dir: 1, burns: true, big: true, eye: 0.27, ex: -56, art: 1 }, bakery: { w: 236, h: 221, m: 24, v: 24, dir: 1, burns: true, big: true, eye: 0.55, art: 1 }, house: { w: 180, h: 276, m: 24, v: 24, dir: 1, burns: true, big: true, eye: 0.5, art: 1 },
  cottage: { w: 142, h: 138, m: 15, v: 30, dir: 1, burns: true, big: true, eye: 0.5, art: 1 }, mill: { w: 104, h: 222, m: 18, v: 22, dir: 1, burns: true, big: true, eye: 0.62, art: 1 }, castle: { w: 306, h: 415, m: 60, v: 15, dir: 1, big: true, eye: 0.62, art: 1 },
};
let ents = [], bits = [], clouds = [], bolts = [], titles = [], T = 0, shake = 0, tool = 'hand', held = null, hover = null, ptr = { x: 0, y: 0, sx: 0, sy: 0, vx: 0, vy: 0, on: false }, cam = { x: 0, y: 0, s: 1, look: W / 2 }, wave = null, found = new Set(), id = 1;
try { found = new Set(JSON.parse(localStorage.getItem('miracles-found') || '[]')); } catch { /* private window */ }

function add(kind, x, d, o = {}) {
  if (ents.length >= CAP) { const old = ents.find((e) => e.copy && e !== held) || ents.find((e) => e.kind !== 'person' && !KIND[e.kind].big && e !== held); if (old) kill(old, true); }
  const K = KIND[kind], e = { id: id++, kind, v: rnd(3) | 0, x, d: clamp(d, TOP, BOTTOM), z: 0, vx: 0, vd: 0, vz: 0, size: 1, show: 1, sv: 0, alive: !!K.alive, face: 1, t: rnd(9), wait: rnd(2), spin: 0, vs: 0, flat: 0, hyper: 0, float: 0, fire: 0, ash: 0, awe: 0, scared: 0, fat: 0, wet: 0, ...o }; ents.push(e); return e;
}
function reset() {
  ents = []; clouds = []; bits = []; bolts = [];
  for (const [k, x, d, v] of [['tree', 292, 278, 2], ['mill', 46, 280], ['church', 196, 288], ['house', 548, 290], ['castle', 902, 294], ['tree', 462, 296, 1], ['bakery', 374, 306], ['cottage', 676, 308], ['tree', 752, 312, 0], ['tree', 1072, 304, 2], ['tree', 1034, 462, 1]]) { const e = add(k, x, d, v === undefined ? {} : { v }); e.d = e.lo = d; }
  CAST.forEach(([name, , , , s], i) => add('person', 210 + i * 70, 335 + rnd(110), { who: i, name, base: s || 1, size: s || 1, show: s || 1 }));
  for (let i = 0; i < 4; i++) add('goose', 80 + i * 34, 440 + rnd(20)); for (let i = 0; i < 2; i++) add('cow', 640 + i * 150, 440 - i * 40); for (let i = 0; i < 4; i++) add('loaf', 330 + i * 26, 318 + rnd(10));
}

// ---- sound: pitch follows size, so a big goose is a deep goose
let ac = null, noise = null;
const wake = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); if (!noise) { noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const a = noise.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } } catch { ac = null; } };
let voices = 0;
function tone(f, to, len, type = 'triangle', vol = 0.1, at = 0) { if (!ac || document.hidden || voices > 14) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; voices++; o.onended = () => voices--; o.type = type; o.frequency.setValueAtTime(Math.max(20, f), t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.03); }
function hiss(f, len, vol) { if (!ac || document.hidden) return; const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; s.buffer = noise; s.loop = true; b.type = 'lowpass'; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(60, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); s.connect(b).connect(g).connect(ac.destination); s.start(); s.stop(t + len); }
const voice = (e) => { const p = 1 / Math.pow(e.size, 0.75); if (e.kind === 'goose') { tone(420 * p, 300 * p, 0.13, 'sawtooth', 0.05); tone(360 * p, 240 * p, 0.2, 'sawtooth', 0.05, 0.13); } else if (e.kind === 'cow') tone(190 * p, 110 * p, 0.8, 'sawtooth', 0.05); else if (e.kind === 'person') tone(rnd(520, 760) * p, rnd(300, 420) * p, 0.35, 'triangle', 0.07); else tone(130 * p, 70 * p, 0.4, 'square', 0.04); };
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// ---- light: made once, then only stretched
function glow(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return c; }
const LIGHT = glow(256, 256, (c) => { const s = c.createRadialGradient(128, 128, 4, 128, 128, 128); s.addColorStop(0, 'rgba(255,196,110,.30)'); s.addColorStop(0.5, 'rgba(255,170,90,.10)'); s.addColorStop(1, 'rgba(255,160,80,0)'); c.fillStyle = s; c.fillRect(0, 0, 256, 256); });
const DARK = glow(256, 256, (c) => { const s = c.createRadialGradient(128, 118, 62, 128, 118, 178); s.addColorStop(0, 'rgba(10,7,12,0)'); s.addColorStop(1, 'rgba(10,7,12,.72)'); c.fillStyle = s; c.fillRect(0, 0, 256, 256); });
const MIST = glow(128, 32, (c) => { c.scale(1, 0.25); const s = c.createRadialGradient(64, 64, 2, 64, 64, 64); s.addColorStop(0, 'rgba(255,226,190,.34)'); s.addColorStop(1, 'rgba(255,226,190,0)'); c.fillStyle = s; c.fillRect(0, 0, 128, 128); });

// ---- small helpers
const say = (e, words, force) => { if (!force && e.sayT > T - 2.5) return; e.words = words; e.sayT = T; };
function burst(x, y, n, kind, speed = 160, scale = 1) { for (let i = 0; i < n && bits.length < 420; i++) { const a = rnd(Math.PI * 2), v = rnd(0.3, 1) * speed; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - speed * 0.5, t: 0, life: rnd(0.5, 1.2), kind, r: rnd(3, 7) * scale, a: rnd(6) }); } }
const mid = (e) => e.d - e.z - (KIND[e.kind].h * e.show) / 2, hgt = (e) => KIND[e.kind].h * e.size, wid = (e) => KIND[e.kind].w * e.size, mass = (e) => KIND[e.kind].m * e.size * e.size;
function kill(e, poof) { if (!ents.includes(e)) return; ents = ents.filter((q) => q !== e); if (held === e) held = null; if (poof) burst(e.x, mid(e), 8, 'puff', 90, e.size); }
const near = (e, f, R = 1e9) => { let b = null, m = R; for (const q of ents) if (q !== e && q !== held && f(q)) { const D = Math.hypot(q.x - e.x, (q.d - e.d) * 1.5); if (D < m) { m = D; b = q; } } return b; };
const count = (k) => ents.reduce((n, e) => n + (e.kind === k), 0);
const inPond = (e) => ((e.x - POND.x) / POND.rx) ** 2 + ((e.d - POND.d) / POND.ry) ** 2 < 1;
const WONDERS = { bigGoose: 'The Goose Has Grown', bigLoaf: 'Our Daily Bread', bigKid: 'A Growing Problem', bigCow: 'Holy Cow', bigHouse: 'Room to Grow', liveLoaf: 'Bread Walks Among Us', liveBigLoaf: 'The Bread Is Angry', liveHouse: 'House on the Move', liveCastle: 'The Castle Has Left', liveChurch: 'Follow the Church', liveTree: 'The Woods Are Coming', coffee: 'Far Too Awake', skyCow: 'Cow in the Sky', skyHouse: 'Moving House', skyMany: 'Lighter Than Air', rainWater: 'A Bit of Rain', rainGoose: 'Raining Geese', rainPerson: 'Raining Men', rainCow: 'Steak Out', rainLoaf: 'Bread From Heaven', rainHouse: 'Property Has Crashed', rainTree: 'Instant Forest', rainFish: 'Sushi Weather', many: 'Too Much of a Good Thing', stampede: 'Stampede!', roast: 'Dinner Is Served', toast: 'Toast', smite: 'Smitten', eaten: 'Swallowed Whole', hatch: 'Welcome Back', feast: 'The Feast', soggy: 'Soggy Bottom', quake: 'What Goes Up', fire: 'This Is Fine', twins: 'Two Kings', thrown: 'Return to Sender' };
function wonder(k) { if (found.has(k)) return; found.add(k); if (titles.length > 1) titles.length = 1; if (titles[0]) titles[0].t = Math.max(titles[0].t, 1.5); titles.push({ text: WONDERS[k], t: 0 }); try { localStorage.setItem('miracles-found', JSON.stringify([...found])); } catch { /* fine */ } counter(); [523, 659, 784].forEach((f, i) => tone(f, f, 0.35, 'triangle', 0.06, i * 0.07)); }
const counter = () => { $('count').textContent = `${found.size}/${Object.keys(WONDERS).length}`; };

// ---- the miracles. x, y is where you pointed; e is what was there, if anything
const people = () => ents.filter((e) => e.kind === 'person');
function witness(x) { for (const p of people()) if (Math.abs(p.x - x) < 260 && !p.scared && p.z < 2 && Math.random() < 0.35) { p.awe = rnd(1.2, 2.4); p.face = Math.sign(x - p.x) || 1; if (Math.random() < 0.3) say(p, pick(['A miracle!', 'Amen', 'Wow', 'Did you see that?'])); } }
const spill = (e) => { if (KIND[e.kind].big && !e.spilled) { e.spilled = true; for (const p of [rnd(11) | 0, rnd(11) | 0]) { const q = add('person', e.x + rnd(-30, 30), e.d + 20, { who: p, copy: true, name: 'Someone', base: CAST[p][4] || 1, size: CAST[p][4] || 1, vz: rnd(160, 280), vx: rnd(-140, 140) }); q.z = 40; q.scared = 3; say(q, pick(['My house!', 'I was asleep!', 'Not again']), true); } } };
const MIRACLES = {
  grow(e) {
    if (!e) return false; const max = KIND[e.kind].big ? 2.6 : 6.5; if (e.size >= max) { e.sv += 5; tone(90, 60, 0.3, 'square', 0.05); return true; }
    e.size = Math.min(max, e.size * 1.55); e.sv += 6; burst(e.x, mid(e), 12, 'star', 190); tone(180 / e.size, 520 / e.size, 0.35, 'triangle', 0.14); voice(e); shake = Math.max(shake, e.size * 0.05); spill(e);
    if (e.size > 2) wonder({ goose: 'bigGoose', loaf: e.alive ? 'liveBigLoaf' : 'bigLoaf', cow: 'bigCow', person: 'bigKid' }[e.kind] || (KIND[e.kind].big ? 'bigHouse' : 'bigLoaf')); else if (KIND[e.kind].big) wonder('bigHouse'); return true;
  },
  multiply(e) {
    if (!e) return false; const n = KIND[e.kind].big ? 1 : 2;
    for (let i = 0; i < n; i++) { const q = add(e.kind, e.x, e.d + rnd(-14, 14), { ...e, id: id++, copy: true, z: e.z + 6, vx: (i ? 1 : -1) * rnd(110, 210), vz: rnd(190, 320), sv: 4, words: null, held: false }); q.d = clamp(q.d, TOP, BOTTOM); }
    e.sv -= 4; burst(e.x, mid(e), 10, 'puff', 150); tone(300, 600, 0.08, 'square', 0.06); tone(380, 760, 0.1, 'square', 0.06, 0.08); if (ents.filter((q) => q.kind === e.kind).length >= 15) wonder('many'); if (e.who === 7) wonder('twins'); return true;
  },
  life(e) {
    if (!e) return false;
    if (e.alive) { e.hyper = 9; e.sv += 3; wonder('coffee'); say(e, e.kind === 'person' ? pick(['I CAN SEE SOUNDS', 'AAAAAAA', 'SO AWAKE']) : '!!!', true); tone(400, 1200, 0.25, 'square', 0.06); } else { e.alive = true; e.born = T; e.sv += 5; spill(e); voice(e); burst(e.x, mid(e), 12, 'heart', 140); say(e, pick(['Hello', 'What am I?', 'I have legs!', 'Ow, light']), true); wonder({ loaf: e.size > 1.8 ? 'liveBigLoaf' : 'liveLoaf', toast: 'liveLoaf', house: 'liveHouse', cottage: 'liveHouse', mill: 'liveHouse', bakery: 'liveHouse', castle: 'liveCastle', church: 'liveChurch', tree: 'liveTree', stump: 'liveTree' }[e.kind] || 'liveLoaf'); }
    return true;
  },
  float(e) {
    if (!e) return false; e.float = rnd(8, 11); e.vz = Math.max(e.vz, 70); e.vs = rnd(-0.6, 0.6); e.sv += 1.5; tone(260, 700, 0.6, 'sine', 0.12); burst(e.x, mid(e), 8, 'star', 80); spill(e); if (e.kind === 'person') say(e, pick(['I can fly?', 'Put me down', 'Mum?']), true); else if (e.alive) voice(e);
    if (e.kind === 'cow') wonder('skyCow'); if (KIND[e.kind].big) wonder('skyHouse'); if (ents.filter((q) => q.float > 0).length >= 6) wonder('skyMany'); return true;
  },
  smite(e, x, y) {
    const gy = e ? e.d - e.z : clamp(y, TOP, BOTTOM); bolts.push({ x: e ? e.x : x, y: e ? mid(e) - hgt(e) * 0.4 : gy, t: 0, pts: Array.from({ length: 9 }, () => rnd(-34, 34)) }); shake = 0.5; hiss(5000, 1.1, 0.35); tone(120, 35, 0.7, 'sawtooth', 0.12); burst(e ? e.x : x, gy, 16, 'spark', 330);
    for (const p of people()) if (Math.hypot(p.x - (e ? e.x : x), p.d - gy) < 170 && p !== e) p.scared = rnd(1.5, 3);
    if (!e) { const t = near({ x, d: gy }, (q) => KIND[q.kind].burns && q.kind !== 'person', 70); if (t) t.fire = 7; if (((x - POND.x) / POND.rx) ** 2 + ((gy - POND.d) / POND.ry) ** 2 < 1.3) for (let i = 0; i < 6; i++) add('fish', POND.x + rnd(-60, 60), POND.d, { copy: true, vz: rnd(380, 620), vx: rnd(-160, 260), z: 4 }); return true; }
    if (e.kind === 'goose' || e.kind === 'cow') { const s = e.size * (e.kind === 'cow' ? 1.6 : 1); kill(e); add('roast', e.x, e.d, { size: s, show: s, z: e.z, vz: 160, copy: true }); burst(e.x, mid(e), 18, 'feather', 220, e.size); wonder('roast'); return true; }
    if (e.kind === 'loaf') { e.kind = 'toast'; e.sv += 4; wonder('toast'); return true; }
    if (e.kind === 'person') { e.ash = 7; e.scared = 4; e.vz = 230; say(e, pick(['Ow', 'What did I do?', 'My eyebrows!', 'I said I was sorry']), true); voice(e); wonder('smite'); return true; }
    if (e.kind === 'egg') { hatch(e); return true; }
    if (KIND[e.kind].burns) { e.fire = 8; spill(e); } else e.sv += 5; if (e.alive && !KIND[e.kind].alive) { e.alive = false; say(e, 'Oh', true); } return true;
  },
  rain(e, x) {
    const what = e ? e.kind : 'water'; clouds.push({ x: clamp(e ? e.x : x, 60, W - 60), y: -150, ty: 26 + rnd(20), t: 0, life: what === 'water' ? 8 : 4.6, what, who: e?.who, size: e ? Math.max(KIND[e.kind].big ? 0.28 : 0.55, Math.min(e.size, 2.2) * (KIND[e.kind].big ? 0.32 : 0.8)) : 1, alive: e?.alive, next: 0.7 }); tone(90, 60, 0.8, 'triangle', 0.12); return true;
  },
};
function hatch(e) { const w = e.inside || { who: 9, name: 'Tom', base: 0.62 }; kill(e); burst(e.x, e.d - 20, 14, 'shell', 200); const p = add('person', e.x, e.d, { who: w.who, name: w.name, base: w.base, size: w.base, show: 0.2, vz: 260, copy: w.copy }); say(p, pick(['It was warm in there', 'I saw things', 'Never again']), true); wonder('hatch'); }

// ---- behaviour
const danger = (q) => (q.alive && !KIND[q.kind].alive && (KIND[q.kind].big ? q.kind !== 'church' : q.size > 1.7)) || (q.alive && q.size > 2 && q.kind !== 'person') || (q.kind === 'person' && q.size > 2.4) || q.fire > 0;
function walk(e, x, d, v, dt) { const dx = x - e.x, dd = d - e.d, D = Math.hypot(dx, dd); if (D < 5) return true; const s = Math.min(D, v * (e.hyper > 0 ? 3 : 1) * Math.pow(e.size, 0.35) * dt); e.x += (dx / D) * s; e.d = clamp(e.d + (dd / D) * s, Math.min(e.d, TOP), BOTTOM); if (Math.abs(dx) > 3) e.face = Math.sign(dx); e.step = (e.step || 0) + (s / (16 * Math.pow(e.size, 0.8))); e.moving = true; return D < s + 5; }
function roam(e, v, dt) { if (e.wait > 0) { e.wait -= dt * (e.hyper > 0 ? 9 : 1); return; } if (!e.to) e.to = { x: clamp(e.x + rnd(-260, 260), 30, W - 30), d: rnd(TOP + 14, BOTTOM) }; if (walk(e, e.to.x, e.to.d, v, dt)) { e.to = null; e.wait = rnd(0.4, 2.6); } }
function bump(e, q, f = 1) { const s = Math.sign(q.x - e.x) || 1; q.vx = s * rnd(120, 230) * f; q.vz = rnd(170, 300) * f; q.z = Math.max(q.z, 2); q.vs = s * rnd(4, 9); }
function brain(e, dt) {
  const K = KIND[e.kind], fast = e.hyper > 0 ? 3 : 1; e.moving = false;
  if (e.kind === 'person') {
    if (e.fire > 0) { if (e.sayT < T - 1.4 || !e.sayT) say(e, pick(['HOT', 'POND! POND!', 'AAAH']), true); walk(e, POND.x, POND.d, 150, dt); return; }
    if (e.size > 2.4) { const v = near(e, (q) => q.kind === 'loaf' || q.kind === 'cow' || q.kind === 'goose', 500); if (v) { if (walk(e, v.x, v.d, 60, dt) || Math.abs(v.x - e.x) < wid(e) * 0.4) { bump(e, v, 1.5); say(e, pick(['TOY', 'MINE', 'BIG NOW']), true); } } else roam(e, 50, dt); return; }
    const f = near(e, danger, 60 + 210); if (f && Math.abs(f.x - e.x) < 110 + wid(f) * 0.6) { e.scared = Math.max(e.scared, 1.2); e.awe = 0; e.from = f.x; }
    if (e.scared > 0) { if (e.x < 40 || e.x > W - 40) { e.turn = T + rnd(1.4, 2.6); e.dir = e.x < 100 ? 1 : -1; } const away = e.turn > T ? e.dir : Math.sign(e.x - (e.from ?? e.x - 1)) || 1; if (Math.random() < dt * 0.9) { say(e, pick(['AAAAH!', 'RUN!', 'Why?!', 'Help!', 'Not today!'])); if (Math.random() < 0.4) voice(e); } walk(e, clamp(e.x + away * 90, 10, W - 10), clamp(e.d + Math.sin(e.t * 1.3 + e.id * 2) * 60, TOP, BOTTOM), 118, dt); return; }
    if (e.awe > 0) return;
    const holy = near(e, (q) => q.kind === 'church' && q.alive, 700); if (holy) { if (Math.abs(holy.x - e.x) > 120) walk(e, holy.x, e.d, 60, dt); else e.awe = 1.6; return; }
    e.hungry = (e.hungry ?? rnd(-6, 8)) + dt; const food = e.hungry > 0 && near(e, (q) => KIND[q.kind].food && q.z < 4 && !(q.alive && q.size > 1.7), q900(e));
    if (food) {
      const reach = 16 + wid(food) * 0.42; if (Math.abs(food.x - e.x) > reach || Math.abs(food.d - e.d) > 10) { walk(e, food.x + (e.x < food.x ? -1 : 1) * (reach - 6), food.d + 1, food.alive && food.kind !== 'fish' ? 74 : 58, dt); if (food.alive && food.kind !== 'fish') say(e, pick(['Come back!', 'Lunch!', 'It has legs!'])); return; }
      e.face = Math.sign(food.x - e.x) || 1; e.munch = 0.25; if (food.size > 1.3) { food.size -= dt * 0.22; if (Math.random() < dt * 9) burst(food.x + rnd(-20, 20), mid(food), 1, 'crumb', 90); e.fat = Math.min(1.1, e.fat + dt * 0.09); if (ents.filter((q) => q.kind === 'person' && q.munch > 0).length >= 4) wonder('feast'); } else { kill(food); burst(food.x, food.d - 12, 7, 'crumb', 100); tone(200, 120, 0.08, 'square', 0.05); e.hungry = rnd(-16, -8); e.fat = Math.min(1.1, e.fat + 0.12); say(e, pick(['Mmm', 'Tasty', 'Crunchy'])); } return;
    }
    roam(e, K.v, dt); return;
  }
  if (e.kind === 'fish') { if (Math.random() < dt * 2.4) { e.vz = rnd(90, 190); e.vx = rnd(-60, 60); e.z = 1; } if (inPond(e)) kill(e); e.life = (e.life || 0) + dt; if (e.life > 14) kill(e, true); return; }
  if (e.kind === 'goose') {
    if (e.full && (e.full.t -= dt) <= 0) { const w = e.full; e.full = null; const g = add('egg', e.x - e.face * 20, e.d + 4, { inside: w, size: 1.1, show: 0.3, timer: 3.4, copy: true, vz: 120 }); g.z = 6; e.sv += 3; tone(500, 200, 0.2, 'sine', 0.12); say(e, '...', true); return; }
    if (e.size > 2 && !e.full) { const v = near(e, (q) => q.kind === 'person' && q.size < e.size * 0.75 && q.z < 40, 900); if (v) { if (walk(e, v.x, v.d, 62, dt) || Math.abs(v.x - e.x) < 26 + e.size * 14) { kill(v); e.full = { t: 3.2, who: v.who, name: v.name, base: v.base || 1, copy: v.copy }; e.sv += 5; say(e, 'GULP', true); tone(300, 60, 0.3, 'sine', 0.2); burst(v.x, v.d - 40, 6, 'puff', 90); wonder('eaten'); } if (Math.random() < dt * 0.8) { voice(e); say(e, 'HONK'); } return; } }
    const b = near(e, (q) => q.kind === 'loaf' && q.size <= e.size * 1.2 && !q.alive, 130); if (b) { if (walk(e, b.x, b.d, 48, dt)) { kill(b); burst(b.x, b.d - 8, 6, 'crumb', 90); voice(e); say(e, 'honk'); } return; }
    if (Math.random() < dt * 0.02 * fast) voice(e); roam(e, K.v, dt); return;
  }
  if (e.kind === 'cow') { if (stampede) { wonder('stampede'); const X = stampede > 0 ? W + 60 : -60; walk(e, X, e.d + Math.sin(e.t * 2) * 5, 190, dt); if (e.x > W + 30) e.x = -40; if (e.x < -45) e.x = W + 20; hit(e, 1.1); return; } if (Math.random() < dt * 0.03 * fast) { voice(e); say(e, e.size > 2 ? 'MOOOOO' : 'moo'); } roam(e, K.v, dt); return; }
  // Things that should not be alive.
  if (KIND[e.kind].food) { const v = near(e, (q) => q.kind === 'person' && q.z < 10, e.size > 1.7 ? 900 : 120); if (e.size > 1.7) { if (v) { if (walk(e, v.x, v.d, 62, dt) || Math.abs(v.x - e.x) < wid(e) * 0.4) { bump(e, v, 1.2); say(e, pick(['WHO IS THE LUNCH NOW', 'REMEMBER US', 'CRUMBS!']), true); tone(110, 50, 0.25, 'square', 0.08); } } else roam(e, 40, dt); } else if (v) walk(e, clamp(e.x + Math.sign(e.x - v.x || 1) * 80, 12, W - 12), e.d + rnd(-2, 2), 84, dt); else roam(e, K.v, dt); return; }
  if (e.kind === 'bakery' && Math.random() < dt * 0.5 && count('loaf') < 14) { const l = add('loaf', e.x, e.d + 4, { vz: 260, vx: rnd(-120, 120), copy: true }); l.z = 70; }
  if (K.big && Math.random() < dt * 0.06) say(e, pick({ church: ['Bless you', 'Dong'], bakery: ['Fresh bread!', 'Hot buns'], house: ['I need a bath', 'Nice view'], castle: ['MOVE', 'I am going out'], mill: ['Dizzy', 'Wheee'], cottage: ['Out of my way', 'I am small but free'] }[e.kind])); roam(e, K.v, dt);
}
const q900 = (e) => 420; let stampede = 0, stampT = 0;
function hit(e, f = 1) { for (const q of ents) if (q !== e && q !== held && q.z < 14 && mass(e) > mass(q) * 3 && !KIND[q.kind].big && Math.abs(q.x - e.x) < wid(e) * 0.34 && Math.abs(q.d - e.d) < 9 + e.size * 3) { bump(e, q, f); if (q.kind === 'person' && Math.random() < 0.5) say(q, pick(['Oof', 'Excuse me!', 'Hey!'])); } }
function land(e, v) {
  const force = mass(e) * v; e.z = 0; e.vs = 0; e.spin = 0; e.sv -= Math.min(7, v / 90);
  if (inPond(e) && !KIND[e.kind].big) { burst(e.x, e.d, 14, 'drop', 260, Math.min(2, e.size)); hiss(1400, 0.3, 0.12); e.fire = 0; e.wet = 6; if (e.kind === 'person') say(e, pick(['Blub', 'Refreshing', 'I cannot swim!'])); }
  if (v > 170) { burst(e.x, e.d, Math.min(14, 3 + e.size * 3), 'puff', 90 + v * 0.15, Math.min(2.4, Math.sqrt(e.size))); tone(110 / Math.sqrt(e.size), 40, 0.2, 'triangle', Math.min(0.28, 0.08 + force / 40000)); }
  if (force > 1700) { shake = Math.max(shake, Math.min(1, force / 9000)); const R = 60 + Math.min(300, force / 22); if (force > 3000) wonder('quake'); for (const q of ents) if (q !== e && q !== held && q.z < 5 && mass(q) < mass(e)) { const D = Math.hypot(q.x - e.x, (q.d - e.d) * 1.6); if (D < wid(e) * 0.36 && Math.abs(q.d - e.d) < 26 && !KIND[q.kind].big) { q.flat = 1.8; tone(300, 90, 0.15, 'square', 0.06); } else if (D < R) { q.vz = (1 - D / R) * Math.min(520, 150 + force / 30) / (KIND[q.kind].big ? 3 : 1); q.z = 1; q.scared = q.kind === 'person' ? 2 : 0; q.from = e.x; } } }
  if (v > 330 && e.kind === 'person') { e.flat = 1.2; say(e, pick(['Ow.', 'I am fine', 'That was high'])); }
  if (v > 200) e.vz = v * (e.kind === 'person' ? 0.25 : 0.32) / Math.max(1, e.size * 0.6); else e.vz = 0; if (e.vz > 40) e.z = 1; e.vx *= 0.55; if (e.kind === 'egg' && v > 420) hatch(e);
}
function update(dt) {
  T += dt; const cows = ents.filter((e) => e.kind === 'cow' && e.z < 2).length; stampT -= dt; if (cows >= 8 && stampT <= 0) { stampede = stampede ? 0 : pick([-1, 1]); stampT = stampede ? 7 : 8; } if (cows < 8) stampede = 0; if (stampede && Math.random() < dt * 14) shake = Math.max(shake, 0.12);
  for (const e of ents.slice()) {
    const K = KIND[e.kind]; e.t += dt; for (const k of ['hyper', 'ash', 'awe', 'scared', 'wet', 'munch', 'flat']) if (e[k] > 0) e[k] -= dt; if (e.fat > 0) e.fat -= dt * 0.02;
    e.sv += ((e.size - e.show) * 150 - e.sv * 9) * dt; e.show = Math.max(0.05, e.show + e.sv * dt);
    if (e.fire > 0) { e.fire -= dt; if (Math.random() < dt * 16) bits.push({ x: e.x + rnd(-0.4, 0.4) * wid(e), y: e.d - e.z - rnd(0.9) * hgt(e), vx: rnd(-14, 14), vy: rnd(-120, -60), t: 0, life: 0.6, kind: 'flame', r: rnd(5, 12) * Math.sqrt(e.size) * (K.big ? 1.5 : 1), a: 0 }); if (Math.random() < dt * 0.35) { const q = near(e, (o) => KIND[o.kind].burns && !(o.fire > 0) && !(o.wet > 0) && !(o.ash > 0), wid(e) * 0.6 + 40); if (q) { q.fire = q.kind === 'person' ? 5 : 7; spill(q); } } if (ents.filter((q) => q.fire > 0).length >= 6) wonder('fire');
      if (e.fire <= 0) { if (e.kind === 'loaf') e.kind = 'toast'; else if (e.kind === 'tree') e.kind = 'stump'; else e.ash = e.kind === 'person' ? 6 : 1e9; } }
    if (e === held) { const tx = ptr.x, tz = Math.max(0, e.d - ptr.y - hgt(e) * 0.5); if (ptr.y > e.d + 6) e.d = clamp(ptr.y, TOP, BOTTOM); e.x += (tx - e.x) * Math.min(1, dt * 20); e.z += (tz - e.z) * Math.min(1, dt * 20); e.spin += (clamp(-ptr.vx * 0.0009, -0.7, 0.7) - e.spin) * Math.min(1, dt * 8); e.moving = e.alive; e.step = (e.step || 0) + dt * 9; continue; }
    if (e.float > 0) { e.float -= dt; const goal = 150 + Math.sin(e.id) * 60; e.vz += ((goal + Math.sin(T * 1.6 + e.id) * 16 - e.z) * 1.3 - e.vz * 1.6) * dt; e.vx += (Math.sin(T * 0.4 + e.id) * 22 - e.vx) * dt; e.z = Math.max(1, e.z + e.vz * dt); e.x += e.vx * dt; e.spin += e.vs * dt; e.moving = e.alive; e.step = (e.step || 0) + dt * 7; }
    else if (e.z > 0 || e.vz > 0) { e.vz -= 900 * dt; e.z += e.vz * dt; e.x += e.vx * dt; e.spin += e.vs * dt; if (e.z <= 0) land(e, -e.vz); }
    else { e.vx *= 1 - Math.min(1, dt * 7); e.x += e.vx * dt; e.spin *= 1 - Math.min(1, dt * 10); if (e.alive && !(e.flat > 0)) { brain(e, dt); const heavy = mass(e); if (e.moving && heavy > 5) { hit(e); const n = Math.floor(e.step); if (n !== e.last) { e.last = n; if (heavy > 14) { shake = Math.max(shake, Math.min(0.32, heavy / 260)); tone(70, 38, 0.12, 'triangle', Math.min(0.16, heavy / 300)); burst(e.x, e.d, 2, 'puff', 60, 1.3); } } } } else if (e.kind === 'egg') { e.timer = (e.timer ?? 4) - dt; e.spin = Math.sin(T * 24) * Math.max(0, 1 - e.timer / 3) * 0.18; if (e.timer <= 0) hatch(e); } }
    if (e.x < 8) { e.x = 8; e.vx = Math.abs(e.vx) * 0.7; } if (e.x > W - 8) { e.x = W - 8; e.vx = -Math.abs(e.vx) * 0.7; }
    if (e.fire > 0 && inPond(e) && e.z < 3 && !K.big) { e.fire = 0; e.wet = 6; burst(e.x, e.d, 12, 'drop', 200); hiss(3000, 0.4, 0.1); if (e.kind === 'person') say(e, 'Ahhh', true); }
  }
  for (const [k, sx, sy] of [['bakery', 57, 222], ['house', 42, 264], ['cottage', -36, 138]]) if (Math.random() < dt * 3.2) { const e = ents.find((o) => o.kind === k && !(o.ash > 0)); if (e) bits.push({ x: e.x + sx * e.show, y: e.d - e.z - sy * e.show, vx: rnd(4, 16), vy: rnd(-34, -20), t: 0, life: rnd(2, 3.4), kind: 'smoke', r: rnd(5, 9) * e.show, a: 0, g: -2 }); }
  if (Math.random() < dt * 0.3 && count('loaf') < 4) { const b = ents.find((e) => e.kind === 'bakery' && !e.alive && e.z < 2 && !(e.ash > 0)); if (b) { const l = add('loaf', b.x + 34, b.d + 12, { vz: 150, vx: rnd(-50, 50) }); l.z = 30; } }
  for (const c of clouds) { c.t += dt; c.y += (c.ty - c.y) * Math.min(1, dt * 4); if (c.t > c.life) { c.y -= dt * 260 * (c.t - c.life + 0.4); continue; } c.next -= dt; if (c.next > 0) continue;
    if (c.what === 'water') { c.next = 0.022; bits.push({ x: c.x + rnd(-66, 66), y: c.y + 34, vx: 0, vy: rnd(420, 520), t: 0, life: 1, kind: 'rain', r: 7, a: 0, g: 0, floor: rnd(TOP, BOTTOM) }); wonder('rainWater');
      for (const e of ents) if (Math.abs(e.x - c.x) < 80 + wid(e) * 0.2) { if (e.fire > 0) { e.fire = 0; hiss(3000, 0.4, 0.06); burst(e.x, mid(e), 5, 'puff', 60); } e.wet = 3; if (e.ash > 9) e.ash = 0; if (e.kind === 'stump' && Math.random() < 0.03) { e.kind = 'tree'; e.show = 0.4; } if (e.kind === 'tree' && e.size < 2.6) e.size += 0.0045; if ((e.kind === 'loaf') && (e.size -= 0.005) < 0.45) { kill(e); burst(e.x, e.d, 8, 'crumb', 60); wonder('soggy'); } if (e.kind === 'person' && Math.random() < 0.004) say(e, pick(['Lovely weather', 'My hair', 'Typical'])); } }
    else { c.next = KIND[c.what].big ? 0.8 : 0.3; const o = { copy: true, size: c.size, show: c.size, vs: rnd(-7, 7), alive: c.alive || !!KIND[c.what].alive, spilled: true }; if (c.what === 'person') { o.who = rnd(11) | 0; o.name = CAST[o.who][0]; o.base = CAST[o.who][4] || 1; o.size = o.show = o.base; } const e = add(c.what, clamp(c.x + rnd(-150, 150), 20, W - 20), rnd(TOP + 14, BOTTOM), o); e.z = e.d - c.y - 40; e.vz = -40; if (e.alive) voice(e); wonder({ goose: 'rainGoose', person: 'rainPerson', cow: 'rainCow', loaf: 'rainLoaf', toast: 'rainLoaf', roast: 'rainLoaf', egg: 'rainGoose', fish: 'rainFish', tree: 'rainTree', stump: 'rainTree' }[c.what] || 'rainHouse'); } }
  clouds = clouds.filter((c) => c.y > -260); for (const b of bits) { b.t += dt; b.vy += (b.g ?? (b.kind === 'puff' || b.kind === 'flame' ? 0 : 480)) * dt; if (b.kind === 'puff') { b.vx *= 1 - dt * 3; b.vy *= 1 - dt * 3; } b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 4; if (b.floor && b.y > b.floor) b.t = 9; } bits = bits.filter((b) => b.t < b.life);
  for (const b of bolts) b.t += dt; bolts = bolts.filter((b) => b.t < 0.34); shake = Math.max(0, shake - dt * 1.3); if (titles[0]) { titles[0].t += dt; if (titles[0].t > 2.3) titles.shift(); }
  if (wave) { wave.x += dt * 1000; for (const e of ents) if (!e.washed && e.x < wave.x - 30) { e.washed = true; e.vx = rnd(300, 600); e.vz = rnd(200, 460); e.z = 2; e.vs = rnd(-9, 9); e.float = 0; } if (wave.x > W + 700) { wave = null; reset(); } }
}

// ---- drawing
const lx = () => cam.vw / cam.s;
function layout() { const r = Math.min(small ? 1.75 : 2, devicePixelRatio || 1), bar = $('bar').offsetHeight + 10; cam.vw = innerWidth; cam.vh = innerHeight; cv.width = cam.vw * r; cv.height = cam.vh * r; cam.r = r; const area = cam.vh - bar; cam.s = cam.vw > 760 ? Math.max(cam.vw / 1500, Math.min(area / 620, cam.vw / 1110)) : Math.min(area / 560, cam.vw / 520); cam.y = 488 - area / cam.s; look(cam.look); }
function look(x) { const w = lx(); cam.look = w >= W ? W / 2 : clamp(x, w / 2 - 14, W + 14 - w / 2); cam.x = cam.look - w / 2; }
function creature(e) { // legs, and a face for things that were never meant to have one
  const K = KIND[e.kind], w = K.w, h = K.h; if (!e.alive || K.alive) return; ctx.translate(K.ex || 0, 0); const n = K.big ? 26 : 9, l = K.big ? 34 : 13, a = Math.sin((e.step || 0) * Math.PI) * (e.moving || e.z > 3 ? 1 : 0);
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = K.big ? 9 : 4; ctx.save(); ctx.translate(-(K.ex || 0), 0); for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * w * 0.2, -4); ctx.lineTo(s * w * 0.2 + a * s * n, l); ctx.lineTo(s * w * 0.2 + a * s * n + n * 0.6, l); ctx.stroke(); } ctx.restore();
  const y = -h * (1 - K.eye), r = K.big ? (e.kind === 'castle' ? 17 : 12) : e.kind === 'tree' ? 9 : 5.2, g = K.big ? (e.kind === 'castle' ? 30 : 19) : e.kind === 'tree' ? 15 : 8, mad = e.size > 1.7 && !K.big, blink = Math.sin(e.t * 1.7) > 0.985; ctx.lineWidth = K.big ? 3.5 : 1.8;
  for (const s of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(s * g, y, r, blink ? 1 : r, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(s * g + r * 0.3, y + r * 0.1, r * 0.42, 0, 7); ctx.fill(); if (mad) { ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s * (g + r), y - r * 1.7); ctx.lineTo(s * (g - r), y - r * 0.8); ctx.stroke(); ctx.lineWidth = 1.8; } }
  ctx.beginPath(); if (mad) ctx.arc(0, y + r * 2.6, r * 0.9, Math.PI, 0); else ctx.arc(0, y + r * 1.1, r * 0.9, 0.2, Math.PI - 0.2); ctx.stroke();
}
function drawEnt(e) {
  const K = KIND[e.kind], legs = e.alive && !K.alive ? (K.big ? 34 : 13) * e.show : 0, sh = clamp(1 - e.z / 420, 0.25, 1); ctx.fillStyle = 'rgba(20,14,16,.38)'; ctx.beginPath(); ctx.ellipse(e.x + wid(e) * 0.14 * sh, e.d + 1, wid(e) * 0.52 * sh, Math.min(17, wid(e) * 0.11) * sh, 0, 0, 7); ctx.fill();
  let name = e.kind === 'person' ? `person${e.who}` : e.kind; if (e.kind === 'tree') name = 'tree' + (e.v % 3); if (e.ash > 0 && sprites[name + 'ash']) name += 'ash'; const s = sprites[name], k = K.w / (e.kind === 'tree' ? 92 : e.kind === 'stump' ? 92 : s.w);
  let sx = e.show, sy = e.show, rot = e.spin; const st = (e.step || 0) * Math.PI, hop = e.moving && e.z < 2 && K.alive ? Math.abs(Math.sin(st)) * (e.kind === 'cow' ? 3 : 7) * Math.sqrt(e.show) : 0;
  const sq = clamp(-e.sv * 0.045, -0.3, 0.35); sx *= 1 + sq; sy *= 1 - sq; if (e.flat > 0) { const f = Math.min(1, e.flat * 4); sy *= 1 - 0.86 * f; sx *= 1 + 0.55 * f; } if (e.awe > 0 && e.z < 2 && K.alive) { sy *= 0.74; rot += e.face * 0.3; } if (e.munch > 0) rot += Math.sin(T * 22) * 0.09; if (e.moving && e.z < 2) rot += Math.sin(st) * (K.big ? 0.05 : 0.09); else if (K.alive) rot += Math.sin(T * 1.5 + e.id) * 0.015; if (e.scared > 0 || (e.float > 0 && e.alive)) rot += Math.sin(T * 26 + e.id) * 0.06; if (e.hyper > 0) rot += Math.sin(T * 60) * 0.07; if (e.fat > 0) sx *= 1 + e.fat;
  if (e.full) sx *= 1.3; ctx.save(); ctx.translate(e.x, e.d - e.z - hop - legs); const cy = e.z > 2 ? hgt(e) * 0.45 : 0; ctx.translate(0, -cy); ctx.rotate(rot); ctx.translate(0, cy); const flip = (K.alive || e.kind === 'person') && e.face * K.dir < 0 ? -1 : 1; ctx.save(); ctx.scale(sx * flip * k, sy * k); if (hover === e && !held) { ctx.shadowColor = '#fff3c4'; ctx.shadowBlur = 22; } if (s.img.width) ctx.drawImage(s.img, (K.art ? s.x : -s.w / 2) - s.pad, (K.art ? s.y : -s.h + 1) - s.pad, s.w + s.pad * 2, s.h + s.pad * 2); if (e.kind === 'mill' && !(e.ash > 0)) { const b = sprites.blades; ctx.translate(0, -150); ctx.rotate(T * (e.alive ? 3 : 0.5) * (e.hyper > 0 ? 5 : 1) + (e.float > 0 ? T * 4 : 0)); if (b.img.width) ctx.drawImage(b.img, b.x - b.pad, b.y - b.pad, b.w + b.pad * 2, b.h + b.pad * 2); } ctx.restore(); ctx.scale(sx, sy); creature(e); ctx.restore();
}
const BIT = { smoke: '#d8c3ae', puff: '#c9b48c', star: '#f3c94b', feather: '#fffaf0', crumb: '#c98a3c', drop: '#5b86ad', rain: '#a9c8e2', spark: '#fff3c4', shell: '#fffaf0', heart: '#c9524a', flame: '#d9662a' };
function drawBit(b) { const f = 1 - b.t / b.life; ctx.fillStyle = BIT[b.kind]; ctx.strokeStyle = INK; ctx.lineWidth = 1.8; if (b.kind === 'rain') { ctx.strokeStyle = BIT.rain; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + 13); ctx.stroke(); return; }
  if (b.kind === 'smoke' || b.kind === 'puff') { ctx.globalAlpha = f * (b.kind === 'smoke' ? 0.3 : 0.55); ctx.beginPath(); ctx.arc(b.x, b.y, b.r * (1.2 + b.t * 1.1), 0, 7); ctx.fill(); ctx.globalAlpha = 1; return; }
  ctx.save(); ctx.translate(b.x, b.y); const r = b.r * (b.kind === 'puff' ? 1.4 + b.t : b.kind === 'flame' ? 0.4 + f : 0.5 + f * 0.7); ctx.globalAlpha = b.kind === 'puff' ? f : 1; ctx.beginPath(); if (b.kind === 'star' || b.kind === 'spark') { ctx.rotate(b.a); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.45 : r * 1.3; ctx.lineTo(Math.cos((i * Math.PI) / 4) * q, Math.sin((i * Math.PI) / 4) * q); } ctx.closePath(); } else if (b.kind === 'feather') { ctx.rotate(b.a); ctx.ellipse(0, 0, r * 1.5, r * 0.5, 0, 0, 7); } else if (b.kind === 'heart') { ctx.moveTo(0, r); ctx.bezierCurveTo(-r * 2, -r * 0.4, -r * 0.7, -r * 1.5, 0, -r * 0.4); ctx.bezierCurveTo(r * 0.7, -r * 1.5, r * 2, -r * 0.4, 0, r); } else if (b.kind === 'flame') { ctx.moveTo(0, -r * 2); ctx.quadraticCurveTo(r * 1.5, -r * 0.2, r * 0.8, r * 0.7); ctx.quadraticCurveTo(0, r * 1.3, -r * 0.8, r * 0.7); ctx.quadraticCurveTo(-r * 1.5, -r * 0.2, 0, -r * 2); } else ctx.arc(0, 0, r, 0, 7); ctx.fill(); if (b.r > 4.5) ctx.stroke(); if (b.kind === 'flame') { ctx.fillStyle = '#f3c94b'; ctx.beginPath(); ctx.arc(0, r * 0.3, r * 0.5, 0, 7); ctx.fill(); } ctx.restore(); }
const FONT = "'IM Fell English', Georgia, serif", BLACK = "700 1px Cinzel".slice(8) + ", 'IM Fell English', serif";
function draw() {
  const j = shake * 20, ox = rnd(-j, j), oy = rnd(-j, j), x = cam.x + ox, y = cam.y + oy, vw = cam.vw / cam.s, vh = cam.vh / cam.s, land = sprites.land;
  ctx.setTransform(cam.s * cam.r, 0, 0, cam.s * cam.r, -x * cam.s * cam.r, -y * cam.s * cam.r); ctx.fillStyle = '#2b3550'; ctx.fillRect(x, y, vw, vh); if (land.img.width) ctx.drawImage(land.img, land.x - land.pad, land.y - land.pad, land.w + land.pad * 2, land.h + land.pad * 2);
  for (let i = 0; i < 4; i++) ctx.drawImage(MIST, ((T * (5 + i * 2) + i * 520) % 2100) - 800, 188 + i * 13, 600, 52);
  for (const e of ents.slice().sort((a, b) => a.d - b.d)) drawEnt(e); for (const b of bits) drawBit(b);
  for (const c of clouds) { const s = sprites.cloud; if (s.img.width) ctx.drawImage(s.img, c.x - 94, c.y - 54, 188, 108); }
  for (const b of bolts) { for (const [w, col] of [[15, INK], [9, '#fff3c4']]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(b.x + b.pts[0], cam.y - 20); for (let i = 1; i < 8; i++) ctx.lineTo(b.x + b.pts[i], cam.y - 20 + ((b.y - cam.y + 20) * i) / 8); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
  if (wave) { ctx.fillStyle = '#5b86ad'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-900, 900); ctx.lineTo(-900, 150); for (let i = -900; i < wave.x; i += 40) ctx.quadraticCurveTo(i + 20, 128 + Math.sin(i + T * 9) * 9, i + 40, 150); ctx.quadraticCurveTo(wave.x + 130, 190, wave.x + 40, 300); ctx.quadraticCurveTo(wave.x + 10, 480, wave.x + 90, 900); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  // Low sun from the left, and dark corners.
  ctx.globalCompositeOperation = 'screen'; ctx.drawImage(LIGHT, -460, -700, 1520, 1520); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(DARK, x, y, vw, vh);
  const placed = []; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (const e of ents.filter((q) => q.words && T - q.sayT < 1.9).sort((a, b) => b.sayT - a.sayT).slice(0, 6)) { const fs = clamp(15 * Math.sqrt(e.show), 15, 34); ctx.font = `italic ${fs}px ${FONT}`; const w = ctx.measureText(e.words).width + fs * 1.1, h = fs * 1.65; let bx = clamp(e.x, cam.x + w / 2 + 8, cam.x + lx() - w / 2 - 8), by = Math.max(cam.y + h + 8, e.d - e.z - hgt(e) - h * 0.8 - (KIND[e.kind].big ? 34 : 6)); for (const o of placed) if (Math.abs(o.x - bx) < (o.w + w) / 2 && Math.abs(o.y - by) < (o.h + h) / 2) by = o.y - (o.h + h) / 2 - 2; placed.push({ x: bx, y: by, w, h }); ctx.fillStyle = 'rgba(24,17,13,.9)'; ctx.strokeStyle = '#b98f45'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(bx - w / 2, by - h / 2, w, h, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f3e3be'; ctx.fillText(e.words, bx, by + 1); }
  ctx.setTransform(cam.r, 0, 0, cam.r, 0, 0); const t = titles[0]; if (t) { const a = t.t < 0.16 ? 1.7 - t.t * 4.4 : 1, fs = Math.min(66, cam.vw / 9.5), fade = clamp((2.3 - t.t) * 4, 0, 1); ctx.globalAlpha = fade; ctx.save(); ctx.translate(cam.vw / 2, cam.vh * 0.17); ctx.scale(a, a); const cap = t.text.toUpperCase(); let f2 = fs * 0.72; ctx.font = `700 ${f2}px ${BLACK}`; const tw = ctx.measureText(cap).width, max = cam.vw * 0.86; if (tw > max) { f2 *= max / tw; ctx.font = `700 ${f2}px ${BLACK}`; } const w = Math.min(tw, max) + 170, band = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); for (const [p, a2] of [[0, 0], [0.2, 0.86], [0.8, 0.86], [1, 0]]) band.addColorStop(p, `rgba(18,12,10,${a2})`); ctx.fillStyle = band; ctx.fillRect(-w / 2, -f2, w, f2 * 2); const ln = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); ln.addColorStop(0, 'rgba(216,169,76,0)'); ln.addColorStop(0.5, 'rgba(236,196,106,1)'); ln.addColorStop(1, 'rgba(216,169,76,0)'); ctx.fillStyle = ln; ctx.fillRect(-w / 2, -f2, w, 2); ctx.fillRect(-w / 2, f2 - 2, w, 2); const gold = ctx.createLinearGradient(0, -f2 / 2, 0, f2 / 2); gold.addColorStop(0, '#fff0bf'); gold.addColorStop(0.55, '#e3b250'); gold.addColorStop(1, '#a8752b'); ctx.fillStyle = gold; ctx.fillText(cap, 0, f2 * 0.05); ctx.restore(); ctx.globalAlpha = 1; }
}

// ---- hands on
const world = (e) => ({ x: cam.x + e.clientX / cam.s, y: cam.y + e.clientY / cam.s });
function under(x, y) { let best = null, m = 1e9; for (const e of ents) { const legs = e.alive && !KIND[e.kind].alive ? (KIND[e.kind].big ? 34 : 13) : 0, w = Math.max(wid(e), 40) / 2 + 5, b = e.d - e.z + 8, t = b - Math.max(hgt(e) + legs, 36) - 12; if (x > e.x - w && x < e.x + w && y > t && y < b) { const v = wid(e) * hgt(e) - e.d * 6; if (v < m) { m = v; best = e; } } } return best; }
let pan = null;
function cast(e, x, y) { const ok = MIRACLES[tool](e, x, y); if (ok) { witness(e ? e.x : x); $('hint').hidden = true; } else tone(140, 110, 0.12, 'square', 0.04); }
cv.addEventListener('pointerdown', (ev) => {
  wake(); cv.setPointerCapture(ev.pointerId); const p = world(ev); Object.assign(ptr, p, { sx: ev.clientX, vx: 0, vy: 0, on: true, t: performance.now() }); const e = under(p.x, p.y);
  if (tool === 'hand') { if (e) { held = e; e.float = 0; e.vz = e.vx = 0; e.flat = 0; spill(e); $('hint').hidden = true; tone(300, 420, 0.08, 'sine', 0.1); if (e.kind === 'person') { say(e, pick(['Unhand me!', 'Wheee', 'Who is there?', 'Not the hat']), true); voice(e); } else if (e.alive) voice(e); } else pan = { x: ev.clientX, look: cam.look }; } else { if (!e && tool !== 'rain' && tool !== 'smite' && lx() < W) pan = { x: ev.clientX, look: cam.look }; cast(e, p.x, p.y); }
});
cv.addEventListener('pointermove', (ev) => { const p = world(ev), n = performance.now(), dt = Math.max(8, n - (ptr.t || n)) / 1000; ptr.vx = ptr.vx * 0.6 + ((p.x - ptr.x) / dt) * 0.4; ptr.vy = ptr.vy * 0.6 + ((p.y - ptr.y) / dt) * 0.4; ptr.x = p.x; ptr.y = p.y; ptr.t = n; hover = ev.pointerType === 'mouse' && !held ? under(p.x, p.y) : null; if (pan) { look(pan.look - (ev.clientX - pan.x) / cam.s); } });
const drop = () => { if (held) { const e = held; held = null; if (performance.now() - ptr.t > 90) ptr.vx = ptr.vy = 0; const k = 1 / Math.max(1, Math.sqrt(mass(e)) * 0.18); e.vx = clamp(ptr.vx * k, -900, 900); e.vz = clamp(-ptr.vy * k, -300, 900); e.vs = -e.vx * 0.008; e.z = Math.max(1, e.z); if (Math.abs(e.vx) + e.vz > 700) { wonder('thrown'); if (e.alive) voice(e); tone(500, 200, 0.3, 'sine', 0.08); } } pan = null; };
cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('pointerleave', () => { hover = null; });
const TOOLS = ['hand', 'grow', 'multiply', 'life', 'float', 'smite', 'rain'];
function choose(t) { tool = t; for (const b of document.querySelectorAll('[data-tool]')) { const on = b.dataset.tool === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); } cv.style.cursor = t === 'hand' ? 'grab' : 'crosshair'; }
document.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b) return; wake(); if (b.dataset.tool) { choose(b.dataset.tool); tone(520, 620, 0.06, 'triangle', 0.07); } else if (b.id === 'flood' && !wave) { wave = { x: -500 }; hiss(900, 1.8, 0.4); for (const p of people()) { p.scared = 3; say(p, 'FLOOD!', true); } } });
addEventListener('keydown', (ev) => { const n = +ev.key; if (n >= 1 && n <= 7) choose(TOOLS[n - 1]); });
addEventListener('message', (ev) => { if (ev.data && ev.data.type === 'focus') { try { window.focus(); } catch { /* fine */ } } });
addEventListener('resize', layout); if (document.fonts) document.fonts.load(`700 40px ${BLACK}`).catch(() => {});
let last = performance.now(); function frame(t) { requestAnimationFrame(frame); const dt = Math.min(0.034, (t - last) / 1000); last = t; if (document.hidden) return; if (loading > 0) return; if (!frame.on) { frame.on = true; $('load').remove(); } update(dt); draw(); }
reset(); layout(); choose('hand'); counter(); window.__m = { get ents() { return ents; }, cast: (t, e, x, y) => MIRACLES[t](e, x, y), step: update, found, cam }; requestAnimationFrame(frame);
