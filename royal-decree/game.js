// By Royal Decree: the screen. The town itself lives in sim.js.
import { Sim, THINGS, ROLES, YEARS, YEAR_SECONDS, CAKES, W, lawText, explain, refused } from './sim.js?v=6';

const $ = (id) => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const pic = $('pic'), actors = $('actors'), bubbles = $('bubbles'), balcony = $('balcony'), voice = $('voice');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const params = new URLSearchParams(location.search);
const ENDINGS = 11, ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
let S, phase = 'start', hand, sel, speed = 1, disputeT = 0, picked = null, cam = null, camTo = null, look = 560, dragT = -99, now = 0, chronT = 0, striking = false, spot = null, gapT = 0, shake = 0, floats = [], shown = 0, met = false;

// ---- sound: small, made on the spot, and silent when the tab is hidden
let ac = null;
const audio = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { ac = null; } };
function tone(f, at, len, type = 'square', vol = 0.05, to = f) {
  if (!ac || document.hidden) return; const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.02);
}
const sfx = {
  fanfare: () => [392, 392, 523, 659].forEach((f, i) => tone(f, i * 0.13, i === 3 ? 0.5 : 0.12, 'sawtooth', 0.04)), stamp: () => tone(120, 0, 0.18, 'triangle', 0.25, 50),
  honk: () => { tone(330, 0, 0.09, 'sawtooth', 0.05, 250); tone(290, 0.12, 0.14, 'sawtooth', 0.05, 200); }, jail: () => { tone(900, 0, 0.08, 'square', 0.03, 500); tone(220, 0.07, 0.2, 'triangle', 0.12, 90); },
  note: () => tone(740, 0, 0.12, 'triangle', 0.05), big: () => [294, 370, 440].forEach((f, i) => tone(f, i * 0.07, 0.3, 'triangle', 0.06)), splat: () => { tone(260, 0, 0.12, 'triangle', 0.2, 70); tone(880, 0.1, 0.1, 'triangle', 0.05, 1200); }, mad: () => tone(150, 0, 0.16, 'sawtooth', 0.05, 105),
  dispute: () => [440, 330].forEach((f, i) => tone(f, i * 0.12, 0.16, 'triangle', 0.09)), bad: () => [330, 294, 220].forEach((f, i) => tone(f, i * 0.16, 0.25, 'triangle', 0.08)),
};
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// ---- drawing
const PW = 62, PH = 108.5;
const open = (thing, kind) => S.rulings[`${thing}:${kind}`] === undefined; // signs are for things still being argued about
const use = (id, x, y, w, h, cls = '') => `<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}/>`;
const HAT = { helm: 'helm', cap: 'cap', straw: 'straw', floppy: 'floppy', bucket: 'h-bucket' }, HOLD = { bread: ['loaf', 'rock'], mud: ['lump', 'lump'] };
const sign = (t, x, y) => { const w = t.length * 7.4 + 12; return `<g transform="translate(${x} ${y})"><path class="k" fill="#f6ebcd" d="M${-w / 2}-10h${w}v18h${-w}z"/><text class="flip" text-anchor="middle" y="4" font-size="13" font-family="'IM Fell English',Georgia,serif" fill="#2b1d14">${t}</text></g>`; };
const els = new Map();
const dim = (n, id) => { const o = spot && spot.who.length && !spot.who.includes(id) ? 0.38 : 1; if (n.o !== o) { n.o = o; n.g.style.opacity = o; } };
function el(e, sig, html) {
  let n = els.get(e.id);
  if (!n) { const g = document.createElementNS(NS, 'g'); g.dataset.id = e.id; actors.appendChild(g); n = { g, sig: null }; els.set(e.id, n); }
  if (n.sig !== sig) { n.sig = sig; n.mk = null; n.g.innerHTML = html(); } n.seen = now; return n;
}
function personHTML(p) {
  const at = (id, dy = 0) => use(id, -PW / 2, -PH + 1 + dy, PW, PH); let h = '', tag = '';
  h += at(p.look); if (p.job === 'monk') h += at('tonsure');
  h += at('arm');
  p.hats.forEach((e, i) => { h += at(HAT[e.look] || 'straw', -i * 15); if (e.fake && open('hats', 'fake')) tag = 'HAT'; else if (e.dodge && open('hats', 'dodge')) tag = 'BOWL'; });
  p.bag.slice(0, 5).forEach((e, i) => { const [a, b] = HOLD[e.type]; h += use(e.fake ? b : a, 9 + (i % 2) * 3, -62 - i * 13, 36, 21); if (e.fake && open(e.type, 'fake')) tag = e.type === 'bread' ? 'BREAD' : 'MUD'; else if (e.dodge && open(e.type, 'dodge')) tag = THINGS[e.type].dodge.toUpperCase(); });
  if (p.claims === 'king') { h += at('crown', -Math.max(0, p.hats.length) * 15); tag = 'KING'; }
  if (p.claims === 'children') tag = 'CHILD'; if (p.dodge && open('children', 'dodge')) tag = 'ADULT';
  if (p.muddy > 0) h += use('mudpatch', -24, -16, 48, 18);
  if (tag) h += sign(tag, -2, -34);
  return `<g class="${p.colour}">${h}</g>`;
}
function badges(roles, y) { return roles.map((r, i) => use(`b-${r}`, -11 + (i - (roles.length - 1) / 2) * 24, y, 22, 22)).join(''); }
const rolesOf = (e) => (S.counts(e) ? S.laws.filter((l) => l.thing === e.type).map((l) => l.role) : []);
function draw() {
  now++;
  const put = (n, e, sx, extra = '') => { n.y = e.y; n.g.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) ${extra}`); };
  for (const m of S.mud) { const r = rolesOf(m); const n = el(m, r.join(), () => use('mudpatch', -42, -16, 84, 32) + badges(r, -38)); n.flat = true; put(n, m); }
  for (const i of S.items) { const n = el(i, `${i.dodge}`, () => use('loaf', -18, -19, 36, 21) + (i.dodge ? `<circle class="k" cx="0" cy="-20" r="4" fill="#a8352a"/>` : '')); put(n, i); }
  for (const g of S.geese) {
    const r = rolesOf(g), label = g.fake && open('geese', 'fake') ? 'GOOSE' : g.dodge && open('geese', 'dodge') ? 'SWAN' : ''; const n = el(g, `${label}${r}`, () => `<g class="body">${use('goose', -26, -47, 52, 48)}${g.fake ? '<path class="k" fill="#4f7340" d="M-14-41q8-4 10 6l-10 2z"/>' : ''}</g>${label ? sign(label, 2, -18) : ''}${g.fake ? '' : badges(r, -74)}`);
    const hop = g.moving ? Math.abs(Math.sin(S.t * 9 + g.id)) * 4 : 0; put(n, { x: g.x, y: g.y - hop }); dim(n, g.id); n.y = g.y; n.g.querySelector('.body').setAttribute('transform', `scale(${-g.face * (g.fake ? 0.8 : 1)} ${g.fake ? 0.8 : 1})`);
  }
  for (const p of S.people) {
    const sig = [p.hats.map((h) => h.look[0] + (h.fake ? 'f' : '') + (h.dodge ? 'd' : '')), p.bag.map((b) => b.type[0] + (b.fake ? 'f' : '') + (b.dodge ? 'd' : '')), p.claims, p.dodge, p.muddy > 0, Object.keys(S.rulings).length].join('|');
    const n = el(p, sig, () => `<ellipse class="ring" rx="25" ry="8" fill="none" stroke="#f6dc8c" stroke-width="4" opacity="0"/><g class="body">${personHTML(p)}</g><g class="mark"></g>`);
    const s = p.child ? 0.66 : 1, idle = Math.sin(performance.now() / 700 + p.id) * 1.2, hop = p.moving ? Math.abs(Math.sin(S.t * 8 + p.id)) * 6 : 0, tilt = p.kneel > 0 ? 16 : p.moving ? Math.sin(S.t * 8 + p.id) * 5 : idle;
    put(n, p); dim(n, p.id); const sq = p.kneel > 0 || p.claims === 'children' ? 0.72 : 1;
    n.g.children[1].setAttribute('transform', `translate(0 ${-hop}) scale(${(p.face < 0 ? -1 : 1) * s} ${s * sq}) rotate(${tilt})`);
    for (const t of n.g.children[1].querySelectorAll('.flip')) t.setAttribute('transform', p.face < 0 ? 'scale(-1 1)' : '');
    n.g.children[0].setAttribute('opacity', picked === p.id ? 1 : 0);
    const mk = p.jail ? `jail:${p.jailWhy}` : p.protest ? 'mad' : [p.job !== 'guard' && S.isGuard(p) ? 'guards' : '', S.wears(p, 'holy') ? 'holy' : '', S.offence(p) ? 'illegal' : ''].filter(Boolean).join();
    if (n.mk !== mk) { n.mk = mk; n.g.children[2].innerHTML = !mk ? '' : mk === 'mad' ? use('angry', -14, -PH - 40, 28, 38) : mk.startsWith('jail:') ? sign(mk.slice(5).toUpperCase(), 0, -PH * s - 14) : badges(mk.split(','), 6); }
  }
  const k = S.king, kr = rolesOf(k), kn = el(k, `${kr}${k.dodge}`, () => `<g class="red body">${use('robe', -PW / 2, -PH, PW, PH)}${use('crown', -PW / 2, -PH, PW, PH)}${use('arm', -PW / 2, -PH, PW, PH)}</g>${badges(kr, -140)}${k.dodge ? sign('SOME MAN', 0, -30) : ''}`);
  const home = k.home; if (kn.home !== home) { kn.home = home; (home ? $('kingtop') : actors).appendChild(kn.g); }
  put(kn, k, 1, home ? 'scale(.58)' : ''); kn.y = home ? -1 : k.y;
  for (const [id, n] of els) if (n.seen !== now) { n.g.remove(); els.delete(id); }
  if (now % 8 === 0) { const order = [...els.values()].filter((n) => n.g.parentNode === actors).sort((a, b) => (a.flat ? -1 : a.y) - (b.flat ? -1 : b.y)); let prev = null; for (const n of order) { if (prev ? prev.nextSibling !== n.g : actors.firstChild !== n.g) actors.insertBefore(n.g, prev ? prev.nextSibling : actors.firstChild); prev = n.g; } }
  // Speech: never more than four at once, newest first.
  const L = cam.x + 12, R = cam.x + cam.w - 12, talk = [...S.people, ...S.geese].filter((p) => p.words && S.t - p.sayT < 2.4 && p.x > L && p.x < R).sort((a, b) => b.sayT - a.sayT).filter((p) => !spot || !spot.who.length || spot.who.includes(p.id)).slice(0, spot ? 2 : 3);
  const placed = []; bubbles.innerHTML = talk.map((p) => { const w = p.words.length * 8 + 20, x = Math.max(L + w / 2, Math.min(R - w / 2, p.x)), y0 = Math.max(26, p.y - (p.kind === 'goose' ? 62 : (p.child ? 84 : 122) + (p.hats?.length > 1 ? p.hats.length * 15 : 0))); let y = y0; for (const o of placed) if (Math.abs(o.x - x) < (o.w + w) / 2 && Math.abs(o.y - y) < 34) y = o.y - 36; placed.push({ x, y, w }); return `<g transform="translate(${x} ${y})"><path class="k" fill="#f6ebcd" d="M${-w / 2}-18h${w}v26H8l-8 9-6-9H${-w / 2}z"/><text text-anchor="middle" y="1" font-size="17" font-style="italic" font-family="'IM Fell English',Georgia,serif" fill="#2b1d14">${esc(p.words)}</text></g>`; }).join('') + floats.map((f) => { const a = (performance.now() - f.t0) / f.ms, p = f.id && [...S.people].find((x) => x.id === f.id); if (p) { f.x = p.x; f.y = p.y; }
    if (f.kind === 'cake') { const x = f.sx + (f.x - f.sx) * a, y = f.sy + (f.y - 70 - f.sy) * a - Math.sin(a * Math.PI) * 130; return `<g transform="translate(${x} ${y}) rotate(${a * 540})">${use('cake', -22, -20, 44, 40)}</g>`; }
    if (f.kind === 'splat') return `<g opacity="${1 - a}" transform="translate(${f.x} ${f.y - 78}) scale(${0.6 + a})">${use('splat', -40, -40, 80, 80)}</g>`;
    return `<g opacity="${1 - a * a}" transform="translate(${f.x + 26} ${f.y - 96 - a * 44})">${use(f.kind, -13, -13, 26, 26)}</g>`; }).join(''); floats = floats.filter((f) => { const d = performance.now() - f.t0 >= f.ms; if (d && f.done) f.done(); return !d; });
}
// The camera keeps the whole town above the balcony, and slides when the balcony opens or closes.
function aim() {
  const vw = innerWidth, vh = innerHeight, low = balcony.offsetHeight + 24, top = vw <= 760 ? 64 : 34, area = Math.max(140, vh - low - top);
  let s = Math.min(area / 470, Math.max(vw / 1130, vw / 420)); if (vw > 760) s = Math.min(area / 470, vw / 1100);
  if (spot && spot.x) { const k = vw <= 760 ? 1.2 : 1.55, S2 = s * k, w = vw / S2, h = vh / S2, cy = Math.min(spot.y - 50, 482 - area / S2 / 2 + 10); return { x: spot.x - w / 2, y: cy - (top + area / 2) / S2, w, h }; }
  const w = vw / s, h = vh / s, half = w / 2, x = w >= W ? (W - w) / 2 : Math.max(-20, Math.min(W + 20 - w, look - half));
  return { x, y: 482 - (vh - low) / s, w, h };
}
function camera(dt) {
  const t = aim(); if (!cam || dt === undefined) cam = t; else { const k = Math.min(1, dt * 7); for (const q of ['x', 'y', 'w', 'h']) cam[q] += (t[q] - cam[q]) * k; }
  const j = shake > 0 ? (Math.random() - 0.5) * shake * 26 : 0; if (dt) shake = Math.max(0, shake - dt);
  pic.setAttribute('viewBox', `${(cam.x + j).toFixed(1)} ${cam.y.toFixed(1)} ${cam.w.toFixed(1)} ${cam.h.toFixed(1)}`); voice.style.bottom = `${balcony.offsetHeight + 12}px`;
}
const lookAt = (x) => { if (performance.now() - dragT > 4000) look = x; };
addEventListener('resize', () => camera());

// Drag to look around on a phone; tap somebody to see what they are up to.
let drag = null;
pic.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, look, moved: false }; });
addEventListener('pointermove', (e) => { if (!drag) return; const d = e.clientX - drag.x; if (Math.abs(d) > 6) drag.moved = true; if (drag.moved && cam.w < W) { look = Math.max(cam.w / 2 - 20, Math.min(W + 20 - cam.w / 2, drag.look - (d * cam.w) / innerWidth)); dragT = performance.now(); } });
addEventListener('pointerup', (e) => {
  if (drag && !drag.moved && S) {
    const r = pic.getBoundingClientRect(), x = cam.x + ((e.clientX - r.left) / r.width) * cam.w, y = cam.y + ((e.clientY - r.top) / r.height) * cam.h;
    const p = S.people.map((q) => [Math.hypot(q.x - x, (q.y - (q.child ? 34 : 52) - y) * 0.7), q]).sort((a, b) => a[0] - b[0])[0]; const hit = p && p[0] < 46 ? p[1] : null; picked = null; if (spot && !hit) spot.until = 0; else if (hit && phase === 'watch' && !hit.jail && S.cake > 0 && (hit.protest || hit.anger > 0.4)) cake(hit); else if (hit) { spot = null; picked = hit.id; showPerson(); }
  } drag = null;
});
addEventListener('pointercancel', () => { drag = null; });
function cake(p) {
  if (!S.throwCake(p)) return; low(); picked = null; if (spot) spot.until = 0; tone(300, 0, 0.3, 'triangle', 0.06, 900);
  floats.push({ kind: 'cake', sx: cam.x + cam.w / 2, sy: 500, x: p.x, y: p.y, id: p.id, t0: performance.now(), ms: 520, done: () => { sfx.splat(); shake = 0.25; floats.push({ kind: 'splat', x: p.x, y: p.y, id: p.id, t0: performance.now(), ms: 700 }); } });
}
function showPerson() {
  const p = S.people.find((q) => q.id === picked); if (!p) { picked = null; return; }
  const o = S.offence(p), a = p.plan, w = S.wealth(p), what = p.jail ? 'in jail' : p.kneel > 0 ? 'kneeling' : p.protest ? 'shouting at your castle' : p.prey ? `chasing ${p.prey.name || 'a goose'}` : !a ? 'wandering about' : { eat: 'looking for lunch', take: 'getting rich', steal: `about to rob ${a.target?.name}`, visit: 'going to worship', work: 'going to work', donate: 'giving to the church', kidnap: 'coming for the King', eatking: 'coming for the King, with a fork', unhat: 'hiding a hat' }[a.k];
  speak(`<b>${esc(p.name)}</b>, ${p.child ? 'child' : `${p.trait} ${p.job}`}: ${what}. ${p.hunger > 0.7 ? 'Hungry. ' : ''}${p.anger > 0.3 && p.reasons?.[0] ? `Angry, because ${p.fem ? 'she' : 'he'} ${p.reasons[0].why}. ` : ''}${w >= 3 ? 'Rich. ' : ''}${o && !p.jail ? `Wanted for ${THINGS[o.why] ? THINGS[o.why].name.toLowerCase() : o.why}.` : ''}`, '', 4500);
}

// ---- the screen around the town
const ART = { // each thing's picture, cropped from the same puppets that walk about
  bread: ['-4 -9 56 46', use('loaf', 0, 0, 48, 28)], geese: ['-10 -4 110 92', use('goose', 0, 0, 90, 84)], hats: ['4 -8 72 42', use('straw', 0, 0, 80, 140)],
  children: ['4 -8 72 72', `<g class="red">${use('man', 0, 0, 80, 140)}</g>`], mud: ['-6 -14 102 62', use('mudpatch', 0, 0, 90, 34)], king: ['6 -14 68 78', `<g class="red">${use('robe', 0, 0, 80, 140)}${use('crown', 0, 0, 80, 140)}</g>`],
};
const FIELD = { bread: '#7f97b8', geese: '#7d9a58', hats: '#c9796a', children: '#d9b660', mud: '#c9b98f', king: '#6f8fb8', money: '#4f7340', food: '#c9796a', guards: '#d9b660', holy: '#2f5488', illegal: '#b9a27a' };
const art = (id, cls = '') => (ART[id] ? `<svg class="${cls}" viewBox="${ART[id][0]}" aria-hidden="true">${ART[id][1]}</svg>` : `<svg class="${cls}" viewBox="-6 -10 112 104" aria-hidden="true">${use(`a-${id}`, 0, 0, 100, 90)}</svg>`);
const badge = (r) => `<svg class="ro" viewBox="0 0 24 24" aria-hidden="true">${use(`b-${r}`, 0, 0, 24, 24)}</svg>`;
const notice = (l, i, fresh) => `<button type="button" class="notice${fresh ? ' new' : ''}" data-law="${i}" aria-label="${lawText(l)}">${art(l.thing, 'th')}${badge(l.role)}</button>`;
const figure = (p) => `<div class="who"><svg viewBox="0 -18 80 140" aria-hidden="true">${p ? `<g class="${p.colour}">${use(p.look, 0, 0, 80, 140)}${p.job === 'monk' ? use('tonsure', 0, 0, 80, 140) : ''}${p.hats.slice(0, 1).map((h) => use(HAT[h.look], 0, 0, 80, 140)).join('')}${p.claims === 'king' ? use('crown', 0, 0, 80, 140) : ''}${use('arm', 0, 0, 80, 140)}</g>` : `<g style="--c:#3b4152">${use('robe', 0, 0, 80, 140)}${use('hood', 0, 0, 80, 140)}</g>`}</svg></div>`;
function hud(fresh) {
  $('year').innerHTML = `<svg viewBox="0 0 78 92" aria-hidden="true"><path class="k" fill="#a8352a" d="M4 6q35-8 70 0 4 56-35 82Q0 62 4 6z"/><path fill="none" stroke="#d9a62e" stroke-width="2.500" d="M9 11q30-6 60 0 2 46-30 70Q7 57 9 11z"/></svg><i>year</i><b class="black">${ROMAN[Math.min(S.year, 9)]}</b>`;
  $('laws').innerHTML = S.laws.map((l, i) => notice(l, i, fresh && i === S.laws.length - 1)).join(''); stats.h = ''; stats();
}
function stats() {
  const c = S.crowd().length, half = Math.ceil(S.people.length / 2), live = phase === 'watch' || phase === 'dispute', g = S.goal();
  const h = (live ? `${g.goal}<b class="black">${g.now(S)}</b>` : `<b class="black">${S.people.length}</b>people still live here`) + (c || live ? `<div id="mob" role="img" aria-label="${c} of ${half} angry people needed to overthrow you">${Array.from({ length: half }, (_, i) => `<svg class="${i < c ? 'on' : ''}" viewBox="0 0 22 30">${use('angry', 0, 0, 22, 30)}</svg>`).join('')}</div><em>${c >= half ? 'They are breaking in! Throw cake!' : c ? `${half - c} more and you lose the crown` : 'nobody is at your gate'}</em>` : '');
  if (h !== stats.h) { $('plaque').innerHTML = stats.h = h; } $('plaque').className = live && g.check(S) ? 'ok' : '';
}
function speak(html, cls = '', ms = 4000) { chronT = performance.now() + ms; const same = voice.innerHTML === html && !voice.hidden; voice.className = cls + (same ? '' : ' show'); voice.innerHTML = html; voice.hidden = false; }
const hush = () => { voice.hidden = true; };
const soft = (l) => { const t = lawText(l); return l.thing === 'king' ? `the${t.slice(3)}` : t[0].toLowerCase() + t.slice(1); };
const because = (by) => (by && by.length ? `<small>${by.map((l) => `<span class="mini">${art(l.thing, 'th')}${badge(l.role)}</span>`).join('')}Because ${by.map(soft).join(' and ')}</small>` : '');
function spotlight(s) {
  const ents = [...S.people, ...S.geese, S.king].filter((e) => s.who?.includes(e.id)), x = ents.length ? ents.reduce((a, e) => a + e.x, 0) / ents.length : s.x, y = ents.length ? Math.max(...ents.map((e) => e.y)) : s.y;
  const ms = Math.max(2300, Math.min(5200, s.text.length * 44)) / (speed === 4 ? 1.8 : speed === 2 ? 1.3 : 1); spot = { x, y: y < 200 ? 330 : y, who: s.who || [], until: performance.now() + ms }; picked = null;
  speak(`${because(s.by)}<span>${esc(s.text)}</span>`, s.big ? 'big' : '', ms); if (s.big) { sfx.big(); shake = 0.22; } else sfx.note();
  for (const n of $('laws').children) { const l = S.laws[n.dataset.law]; n.classList.remove('hit'); if (l && s.by?.some((b) => b.thing === l.thing && b.role === l.role)) { void n.offsetWidth; n.classList.add('hit'); } }
}
let queue = [];

function decree() { phase = 'decree'; hand = S.deal(); sel = { things: null, roles: null }; striking = false; hud(); paintDecree(); }
function paintDecree() {
  const g = S.goal(), th = sel.things && THINGS[sel.things], r = sel.roles && ROLES[sel.roles], no = th && r && refused(sel.things, sel.roles), dup = th && r && (no || S.has(sel.things, sel.roles)), be = th ? th.be : 'is'; balcony.className = '';
  if (striking) {
    hush(); balcony.innerHTML = `<div class="scene wide">${figure()}<div class="bubble"><h2 class="black">Take back a law?</h2><p>That is your move for this year. You also have to apologise from the balcony, and people do bring turnips.</p></div><div class="pick">${S.laws.map((l, i) => `<button class="btn black" data-strike="${i}">${lawText(l)}</button>`).join('')}<button class="link" data-back>Never mind</button></div></div>`; return;
  }
  const card = (kind, k) => `<button class="card${sel[kind] === k ? ' on' : ''}" style="--field:${FIELD[k]}" data-kind="${kind}" data-k="${k}" aria-pressed="${sel[kind] === k}">${art(k)}<b class="black">${kind === 'things' ? THINGS[k].name : ROLES[k].word[0].toUpperCase() + ROLES[k].word.slice(1)}</b></button>`;
  speak(`<u class="${th ? 'on' : ''}">${th ? th.name : '&nbsp;'}</u> ${be} <u class="${r ? 'on' : ''}">${r ? (be === 'is' && r.single ? r.single : r.word) : '&nbsp;'}</u>`, 'law black', 1e9); if (sel.things || sel.roles) voice.classList.remove('show');
  balcony.innerHTML = `<div class="scene">${figure()}<div class="bubble">${th && r && !dup ? `<h2 class="black">If ${soft({ thing: sel.things, role: sel.roles })}...</h2>${explain(sel.things, sel.roles).map((x) => `<p>${x}</p>`).join('')}<p class="goal">You need to: ${g.goal[0].toLowerCase() + g.goal.slice(1)}.</p>` : `<h2 class="black">${g.title}</h2><p>${g.text}</p><p class="goal">${no ? 'No. Absolutely not. Even you have limits.' : dup ? 'That is already the law, Your Majesty.' : g.goal + '.'}</p>`}</div>
    <div class="hand">${hand.things.map((k) => card('things', k)).join('')}<span class="verb black">${be}</span>${hand.roles.map((k) => card('roles', k)).join('')}</div>
    <div class="act"><button class="seal black" data-seal ${th && r && !dup ? '' : 'disabled'}>Make it<br>law</button>${S.laws.length ? '<button class="link" data-cancel>Take back an old law</button>' : ''}</div></div>`;
}
const low = () => { balcony.className = 'low'; balcony.innerHTML = `<div class="cakes" role="img" aria-label="${S.cake} cakes left">${Array.from({ length: CAKES }, (_, i) => `<svg class="${i < S.cake ? '' : 'gone'}" viewBox="0 0 44 40">${use('cake', 0, 0, 44, 40)}</svg>`).join('')}</div><span>${S.cake ? 'Tap an angry person to throw cake. Tap anyone else to see what they want.' : 'You are out of cake. Good luck.'}</span>`; };
function watch(fresh) { phase = 'watch'; queue = []; S.startYear(); hud(fresh); low(); hush(); chronT = 0; spot = null; gapT = performance.now() + (fresh ? 1500 : 300); if (fresh) speak(lawText(S.laws[S.laws.length - 1]), 'law black', 1500); }
function dispute() {
  phase = 'dispute'; spot = null; disputeT = 16; sfx.dispute(); hush(); const d = S.dispute; if (d.who?.x) lookAt(d.who.x); picked = d.who?.id || null; balcony.className = '';
  balcony.innerHTML = `<div class="scene wide">${figure(d.who)}<div class="bubble"><h2 class="black">Your Majesty, a question</h2><p>${esc(d.ask)}</p>${d.by?.length ? `<p class="goal">This matters because ${d.by.map(soft).join(' and ')}.</p>` : ''}<div class="timer"><i></i></div></div><div class="acts"><button class="btn black" data-rule="1">${esc(d.yes)}</button><button class="btn no black" data-rule="0">${esc(d.no)}</button></div></div>`;
}
function answer(yes, mumbled) { if (!S.dispute) return; S.rule(yes); picked = null; sfx.stamp(); phase = 'watch'; low(); hud(); chronT = 0; if (mumbled) queue.unshift({ text: `You took too long and mumbled something. They heard a ${yes ? 'yes' : 'no'}.` }); }
function verdict() {
  const got = S.log.filter((s) => s.year === S.year), best = got.filter((s) => s.big).concat(got.filter((s) => !s.big))[0], r = S.endYear(); if (S.over) return ending();
  phase = 'verdict'; spot = null; const mad = S.people.filter((p) => p.anger > 0.45 && p.reasons?.length).sort((a, b) => b.anger - a.anger).slice(0, 2); r.ok ? sfx.fanfare() : sfx.bad(); hush(); stats(); balcony.className = '';
  balcony.innerHTML = `<div class="scene wide">${figure()}<div class="bubble"><h2 class="black">${r.ok ? 'Solved! Technically' : 'That did not work'}</h2><p class="goal">${r.goal.goal}: ${r.now}. ${r.ok ? 'Everyone is a bit happier.' : 'Everyone is angrier with you.'}</p>${best ? `<p><i>${esc(best.text)}</i></p>` : ''}${mad.length ? `<p>Watch out for ${mad.map((p) => `${p.name}, who ${p.reasons[0].why}`).join(', and ')}.</p>` : ''}</div><div class="acts"><button class="btn black" data-next>Next year</button></div></div>`;
}
function ending() {
  phase = 'end'; spot = null; hush(); balcony.className = 'low'; balcony.innerHTML = '&nbsp;'; const o = S.over; let found = []; try { found = JSON.parse(localStorage.getItem('royal-decree-endings') || '[]'); if (!found.includes(o.id)) { found.push(o.id); localStorage.setItem('royal-decree-endings', JSON.stringify(found)); } } catch { found = [o.id]; }
  o.survived ? sfx.fanfare() : sfx.bad(); const best = [...S.stories.values()].filter((s) => s.big).slice(-3), yrs = o.survived ? YEARS : S.year + 1, e = $('end');
  e.innerHTML = `<div class="page">${art(o.id === 'goose' ? 'geese' : o.id === 'children' ? 'children' : 'king', 'hero')}<p>Here ends the reign of</p><h1 class="black">The King, ${o.name}</h1><p>${yrs} ${yrs === 1 ? 'year' : 'years'}, ${S.stories.size} stories, ${S.goalsMet} problems solved</p><h2 class="black">${esc(o.title)}</h2><p>${esc(o.text)}</p><p>Your dream was ${S.dream.text}. ${o.dream ? 'It came true.' : 'It did not come true.'}</p><div id="lawsEnd">${S.laws.map((l, i) => notice(l, i)).join('')}</div><ul>${best.map((s) => `<li>${esc(s.text)}</li>`).join('')}</ul><button class="btn black" data-again>Rule again</button><p><i>${found.length} of ${ENDINGS} endings found</i></p></div>`; e.hidden = false; e.scrollTop = 0;
}
function intro() {
  const chip = (t, r) => `<span class="notice">${art(t, 'th')}${badge(r)}</span>`;
  $('end').innerHTML = `<div class="page">${art('king', 'hero')}<h1 class="black">By Royal Decree</h1><p>You are the King now. Nobody checked if you were qualified.</p>
    <ol><li>${chip('geese', 'money')}<div><b class="black">Change what things are</b>Each year has a problem. Fix it with one new law, like "Geese are money".</div></li><li>${art('illegal', 'pic')}<div><b class="black">Live with it</b>People take your laws very seriously. Old laws stay, and they get tangled up with the new ones.</div></li><li><svg class="pic" viewBox="0 0 22 30">${use('angry', 0, 0, 22, 30)}</svg><div><b class="black">Keep your crown for ten years</b>If half the town is angry enough to come to your gate, you are finished. Throwing cake helps.</div></li></ol>
    <button class="btn black" data-begin>Start ruling</button></div>`; $('end').hidden = false;
}
function start() {
  S = new Sim(Number(params.get('seed')) || (Date.now() % 1e9)); for (const n of els.values()) n.g.remove(); els.clear(); picked = null; spot = null; floats = []; $('end').hidden = true; decree(); camera(); draw(); if (!met) intro(); window.__game = { get S() { return S; }, get phase() { return phase; }, get spot() { return spot; } };
}
document.addEventListener('click', (e) => {
  audio(); const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.kind) { sel[d.kind] = sel[d.kind] === d.k ? null : d.k; sfx.note(); paintDecree(); balcony.querySelector(`[data-k="${d.k}"]`)?.focus({ preventScroll: true }); }
  else if ('seal' in d) { if (S.pass(sel.things, sel.roles)) { sfx.stamp(); setTimeout(sfx.fanfare, 160); watch(true); } }
  else if ('cancel' in d) { striking = true; paintDecree(); } else if ('back' in d) { striking = false; paintDecree(); }
  else if (d.law && S.laws[d.law]) { if (phase === 'watch') speak(lawText(S.laws[d.law]), 'law black', 1600); }
  else if (d.strike) { S.cancel(+d.strike); sfx.bad(); watch(); queue.push({ text: 'You apologised from the balcony. Somebody threw a turnip.' }); }
  else if (d.rule) answer(d.rule === '1'); else if ('next' in d) decree(); else if ('again' in d) start(); else if ('begin' in d) { met = true; $('end').hidden = true; sfx.fanfare(); }
  else if (b.id === 'speed') { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; b.textContent = `${speed}x`; }
});
addEventListener('message', (e) => { if (e.data && e.data.type === 'focus') { try { window.focus(); } catch { /* not ours to focus */ } } });

let last = performance.now();
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(0.05, (t - last) / 1000); last = t; if (!S || document.hidden || phase === 'end') return;
  if (phase === 'watch' || phase === 'dispute') {
    const n = phase === 'dispute' || spot ? 1 : speed, k = phase === 'dispute' ? 0.2 : spot ? 0.1 : 1; for (let i = 0; i < n && !S.over && (phase !== 'watch' || !S.dispute || spot); i++) S.step(dt * k);
    for (const ev of S.events.splice(0)) { if (ev.type === 'story') { queue.push(ev.story); if (/goose|geese/.test(ev.story.key)) sfx.honk(); } else if (ev.type === 'arrest') sfx.jail(); else if (ev.type === 'mood') { const p = S.people.find((x) => x.id === ev.id); if (p && floats.length < 12) { floats.push({ kind: ev.up ? 'mad' : 'glad', x: p.x, y: p.y, id: p.id, t0: performance.now(), ms: 1300 }); if (ev.up) sfx.mad(); } } }
    shown = S.yearT < 1 ? 0 : shown; if (shown > 6) queue = queue.filter((x) => x.big || x.key?.startsWith('crowd')); if (queue.length > 2) { const i = queue.findIndex((s) => !s.big); queue.splice(i < 0 ? 0 : i, 1); }
    if (phase === 'dispute') { disputeT -= dt; const i = balcony.querySelector('.timer i'); if (i) i.style.width = `${Math.max(0, disputeT / 16) * 100}%`; if (disputeT <= 0) answer(Math.random() < 0.5, true); }
    else if (S.dispute && !spot && !queue.length) dispute();
    if (spot && t > spot.until) { spot = null; gapT = t + 700; hush(); }
    if (!spot && t > gapT && queue.length && phase === 'watch') { shown++; spotlight(queue.shift()); }
    if (t > chronT && phase === 'watch' && !spot) { if (false) ; else if (picked && phase === 'watch') showPerson(); else if (!voice.hidden) hush(); }
    stats();
    if (S.over && !spot && !queue.length) { ending(); return; } if (S.yearT >= YEAR_SECONDS && !S.dispute && !spot && !queue.length) verdict();
  }
  camera(dt);
  if (phase !== 'end') draw();
}
start(); requestAnimationFrame(frame);
