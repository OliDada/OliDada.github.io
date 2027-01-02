// The styles of olid.is: which one is on, its settings, and the Customise panel. See styles/README.md.
// main and core are the ordinary page (index.html) with two different looks. The others are places of their
// own: each has a file here, which is only downloaded when somebody picks that style.
(() => {
  'use strict';
  const V = '20270102w', root = document.documentElement, $ = (s, r) => (r || document).querySelector(s);
  const home = !!$('#gameGrid') || /^\/(index\.html)?$/.test(location.pathname);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LIST = {
    main: { name: 'The main one', blurb: 'Pick a game and play.' },
    heap: { name: 'The heap', blurb: 'Dig, throw and shake.', files: ['matter.min.js', 'heap.js'] },
    loud: { name: 'Loud', blurb: 'One huge word per game.', files: ['loud.js'] },
    street: { name: 'The street', blurb: 'Every game is a house in Reykjavík.', files: ['houses.js', 'street.js'] },
    page100: { name: 'Page 100', blurb: 'The site as teletext.', files: ['page100.js'] },
    fall: { name: 'Down the Ó', blurb: 'Fall through the logo, forever.', files: ['fall.js'] },
    core: { name: 'Autumn 2026', blurb: 'The last one before this.', old: true },
    arcade: { name: 'Arcade, 2025', blurb: 'The dark cabinets.', files: ['old.js'], old: true },
    dolphins: { name: 'Dolphins, 2025', blurb: 'Two dolphins and somewhere to draw.', files: ['old.js'], old: true },
    school: { name: 'School, 2021', blurb: 'The very first one, in Icelandic.', files: ['old.js'], old: true }
  };
  const own = id => !!LIST[id].files;           // a place of its own, not the ordinary page
  const HEAD = ['heap', 'loud', 'street', 'fall']; // these have the site's ordinary header over them, in their own letters (wear.css)
  const worn = id => own(id) && !home;          // Jokes, Daily and the Studio keep their layout and put the style on (wear.css)

  // ---------- what is remembered: { style, set: { style: settings } }
  let mem = {}; try { mem = JSON.parse(localStorage.getItem('look') || '{}') || {}; } catch (e) { }
  mem.set = mem.set || {}; const save = () => { mem.wear = own(mem.style || 'main') ? wearing(mem.style) : undefined; try { localStorage.setItem('look', JSON.stringify(mem)); } catch (e) { } };
  const val = x => Array.isArray(x) ? x[0] : x, controls = id => LIST[id].controls || [];
  const get = id => Object.assign(Object.fromEntries(controls(id).map(c => [c.k, c.def])), mem.set[id]);
  const roll = id => Object.fromEntries(controls(id).map(c => [c.k, c.stay ? get(id)[c.k] : c.type === 'toggle' ? Math.random() < (c.p == null ? .5 : c.p) : c.type === 'range' ? c.min + Math.round(Math.random() * (c.max - c.min)) : c.type === 'hidden' ? 1 + Math.floor(Math.random() * 99999) : val(c.opts[Math.floor(Math.random() * c.opts.length)])]));

  // small pictures for the choices in Customise: a line drawing, or a dot in one or two colours
  const icon = d => `<svg class="v-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, chip = (a, b) => `<i class="v-chip" style="background:${b ? `linear-gradient(115deg, ${a} 50%, ${b} 50%)` : a}"></i>`;

  // ---------- the games, from data/projects.json and styles/games.json
  let dataP = null;
  const json = u => fetch(u, { cache: 'no-cache' }).then(r => r.json());
  function data() {
    return dataP || (dataP = Promise.all([json('/data/projects.json'), json('/styles/games.json').catch(() => ({})), json('/data/jokes.json').catch(() => [])]).then(([all, extra, jokes]) => {
      const one = p => Object.assign({ id: String(p.path).split('/').filter(Boolean)[0] || p.title, name: p.title, text: p.description || '', path: p.path[0] === '/' ? p.path : '/' + p.path, raw: p.path, thumb: '/' + String(p.thumbnail || '').replace(/^\//, ''), page: !!p.page }, extra[p.path]);
      const games = all.filter(p => p.featured && !p.daily).map(one), daily = all.filter(p => p.daily).map(one), other = all.filter(p => !p.featured && !p.daily).map(one);
      // the same list with the daily games and the other stuff as entries of their own
      const places = games.slice(); places.splice(Math.min(4, places.length), 0, { id: 'daily', name: 'Daily games', text: 'Short puzzles that change every day. Everyone gets the same set.', path: '/daily.html', thumb: '/data/thumbnails/whereabouts-thumbnail.png', hole: [.7625, .49, .32], link: true });
      places.push({ id: 'other', name: 'Other stuff', text: 'Smaller games and experiments. Have a rummage.', path: '' });
      return { games, daily, other, places, jokes };
    }));
  }
  const picture = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  // the attributes that make something open a game: inside the page's own player, or as a page of its own
  const link = g => g.link || g.page ? `href="${esc(g.path)}"` : `class="play-link" href="${esc(g.path)}" data-path="${esc(g.raw)}"`;
  function open(g) { if (!g.path) return openOther(); if (g.link || g.page) { location.href = g.path; return; } const a = document.createElement('a'); a.href = g.path; a.dataset.path = g.raw; window.playFromAnchor(a); }

  // ---------- switching
  let now = root.dataset.style && LIST[root.dataset.style] ? root.dataset.style : 'main', past = [], turn = 0;
  const script = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `/styles/${f}?v=${V}`; s.onload = ok; s.onerror = no; document.head.append(s); });
  const ready = id => LIST[id].ready || (LIST[id].ready = (async () => { if (!own(id) || LIST[id].made) return; for (const f of LIST[id].files) await script(f); const d = await data(); const el = document.createElement('div'); el.id = 'style-' + id; el.className = 'style-root'; el.hidden = true; document.body.append(el); Object.assign(LIST[id], LIST[id].make(el, d), { el, made: true }); })().catch(e => { LIST[id].ready = null; throw e; }));
  const playing = () => document.body.classList.contains('is-playing');
  function paint(id) { root.dataset.style = worn(id) ? 'main' : id; root.dataset.look = id === 'core' ? 'core' : 'main'; wear(id); }

  // ---------- the other pages in a style: its colours, letters and what it is known by. wear.css does the looks.
  // The colours come from what was chosen for that style on the front page. They are kept in `look` too, so the page has them from the start.
  const AMBER = { amber: ['#1a0f00', '#ffb000'], green: ['#001a06', '#33ff66'], ice: ['#001420', '#9fe8ff'], flip: ['#0000ff', '#ffffff'] };
  function wearing(id) {
    const s = mem.set[id] || {}, w = { id, pattern: 'plain', bg: '#ffa500' };
    if (id === 'heap') { w.bg = s.wall || '#1f3fe0'; w.pattern = s.pattern || 'plain'; }
    if (id === 'fall') w.bg = s.wall || '#ffa500';
    if (id === 'loud') { w.pattern = s.back || 'plain'; w.pair = s.pair || 'own'; w.bg = ''; }
    if (id === 'page100') { const a = AMBER[s.colours]; w.bg = a ? a[0] : s.paper && s.paper.length > 4 ? s.paper : '#000000'; if (a) w.one = a[1]; }
    if (id === 'street') { // the sun over Reykjavík, as in street.js
      const d = new Date(), live = s.now !== false, min = live ? d.getUTCHours() * 60 + d.getUTCMinutes() : s.time == null ? 1260 : s.time, month = live ? d.getUTCMonth() : s.month || 0, day = month * 30.4 + (live ? d.getUTCDate() : 15), R = Math.PI / 180;
      const dec = -23.44 * Math.cos((day + 10) / 365 * 2 * Math.PI) * R, l = 64.1 * R, ha = ((min - 21.9 * 4) / 4 - 180) * R, sun = Math.asin(Math.sin(l) * Math.sin(dec) + Math.cos(l) * Math.cos(dec) * Math.cos(ha)) / R;
      w.time = sun < -5 ? 'night' : sun < 1.5 ? 'dusk' : 'day'; w.snow = s.weather === 'snow' || (!s.weather || s.weather === 'season') && (month > 9 || month < 3); w.bg = { night: '#0d1230', dusk: '#3a3470', day: '#8cc4ee' }[w.time];
    }
    if (id === 'arcade' || id === 'dolphins') w.bg = '#ff9d3f'; if (id === 'school') w.bg = '#e1bf4c';
    w.ink = w.one || (w.bg ? ink(w.bg) : ''); return w;
  }
  let foot = null;
  function wear(id) {
    const on = home ? HEAD.includes(id) : own(id), was = root.dataset.wear, w = on ? wearing(id) : null, set = (k, v) => v ? root.dataset[k] = v : delete root.dataset[k];
    set('wear', on && id); set('time', w && w.time); set('snow', w && w.snow && 'yes'); set('pair', w && w.pair); set('one', w && w.one && 'yes');
    for (const [k, v] of [['--w-bg', w && w.bg], ['--w-ink', w && w.ink]]) v ? root.style.setProperty(k, v) : root.style.removeProperty(k);
    if (on) { root.dataset.pattern = w.pattern; if (w.ink) root.dataset.ink = w.ink === '#1d1a2b' ? 'dark' : 'light'; }
    if (was && !on) dispatchEvent(new Event('site-background')); // main.js puts its own ink back
    // the heap and the street go on at the bottom of the page
    if (!foot && on && !home) { foot = document.createElement('div'); foot.className = 'wear-foot'; foot.setAttribute('aria-hidden', 'true'); document.body.append(foot); }
  }
  function show() { for (const k in LIST) { const s = LIST[k]; if (!s.made) continue; const here = k === now, on = here && !playing(); s.el.hidden = !here; s.el.inert = here && !on; if (!!s.runs !== on) { s.runs = on; on ? s.on() : s.off(); } } stage(); if (LIST.main.on) LIST.main.on(now === 'main' && !playing()); }
  // while a game is open the style stands still behind it, and the bar over the game takes the style's colours
  async function stage() {
    const p = $('#playerArea'); if (!p || !playing()) return; const d = await data(), raw = document.body.dataset.game, g = [...d.games, ...d.daily, ...d.other].find(x => x.raw === raw) || { raw }, s = LIST[now].stage && LIST[now].stage(g) || {};
    p.style.setProperty('--bar', s.bar || ''); p.style.setProperty('--bar-ink', s.ink || '');
  }
  const ink = h => { const m = /^#([0-9a-f]{6})$/i.exec(h); if (!m) return '#1d1a2b'; const [r, g, b] = [0, 2, 4].map(i => parseInt(m[1].substr(i, 2), 16) / 255).map(v => v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b > .17 ? '#1d1a2b' : '#ffffff'; };
  async function use(id, settings) {
    if (!LIST[id]) id = 'main'; if (settings) mem.set[id] = settings; mem.style = id; save();
    const t = ++turn; if (own(id) && home) { root.classList.add('style-loading'); try { await ready(id); } catch (e) { console.warn('Could not load the style', id, e); id = mem.style = 'main'; save(); } root.classList.remove('style-loading'); if (t !== turn) return; }
    const was = now; now = id; if (LIST[id].set) LIST[id].set(get(id)); paint(id);
    if (home && own(id) !== own(was)) scrollTo({ top: 0, behavior: 'instant' });
    if (window.siteFloaties) window.siteFloaties(!own(id)); show(); draw();
  }
  function change(k, v, also) { mem.set[now] = Object.assign(get(now), also || {}, { [k]: v }); save(); if (LIST[now].set) LIST[now].set(get(now)); if (own(now)) wear(now); if (window.siteSync) window.siteSync(); }
  const note = () => { past.push([now, JSON.stringify(get(now)), window.siteLook ? window.siteLook.get() : null]); if (past.length > 40) past.shift(); };
  // several settings at once, for the themes in site.js
  function put(s) { mem.set[now] = Object.assign(get(now), s); save(); if (LIST[now].set) LIST[now].set(get(now)); draw(); }
  // main and core keep their colour, font and floaties where the site always has (site.js), so those are rolled there
  async function random(id) {
    if (!id) { const ids = Object.keys(LIST).filter(k => k !== now && !LIST[k].old); id = ids[Math.floor(Math.random() * ids.length)]; }
    note(); if (own(id) && home) { try { await ready(id); } catch (e) { } } if (!own(id) && window.siteLook) window.siteLook.random(id); return worn(id) ? use(id) : use(id, roll(id)); // away from the front page a style keeps what was chosen for it
  }
  function undo() { const p = past.pop(); if (!p) return; if (p[2] && !own(p[0])) window.siteLook.put(p[2]); use(p[0], JSON.parse(p[1])); }

  // ---------- the Customise panel. site.js makes it and fills in the parts for the ordinary page
  let panel = null;
  function mount(p) {
    panel = p; const top = document.createElement('div'); top.className = 'style-top';
    top.innerHTML = `<div class="style-do"><button type="button" class="style-rnd" data-one>Shuffle</button><button type="button" data-all>Random style</button><button type="button" data-undo disabled>Undo</button></div>
      ${[['Style', false], ['Older versions of the site', true]].map(([t, old]) => `<p class="label">${t}</p><div class="style-pick${old ? ' old' : ''}">${Object.entries(LIST).filter(([, s]) => !!s.old === old).map(([k, s]) => `<button type="button" data-style-id="${k}" aria-pressed="false" title="${s.blurb}"><img alt="" loading="lazy" src="/styles/previews/${k}.webp?v=${V}"><b>${s.name}</b></button>`).join('')}</div>`).join('')}`;
    const ctl = document.createElement('div'); ctl.className = 'style-ctl'; $('.panel-head', p).prepend($('.style-do', top));
    p.insertBefore(top, p.children[1]); p.insertBefore(ctl, p.querySelector('[data-after-ctl]'));
    const both = (type, fn) => { for (const el of [$('.panel-head', p), top, ctl]) el.addEventListener(type, fn); };
    both('click', e => {
      const b = e.target.closest('button'); if (!b || b.hasAttribute('data-close')) return; e.stopPropagation();
      if (b.hasAttribute('data-all')) random(); else if (b.hasAttribute('data-one')) random(now); else if (b.hasAttribute('data-undo')) undo();
      else if (b.dataset.styleId) { if (b.dataset.styleId !== now) { note(); use(b.dataset.styleId); } }
      else if (b.dataset.i) { const c = controls(now)[b.dataset.i]; note(); change(c.k, val(c.opts[b.dataset.j])); draw(); }
    });
    both('pointerdown', e => { if (e.target.type === 'range') note(); });
    both('input', e => { const c = controls(now)[e.target.dataset.i]; if (!c) return; if (e.target.type === 'range') { const s = get(now), live = c.also && s.now ? Object.fromEntries(controls(now).filter(q => q.live).map(q => [q.k, q.live()])) : {}; change(c.k, +e.target.value, Object.assign(live, c.also)); e.target.closest('.ctl').querySelector('output').textContent = c.fmt(+e.target.value); if (c.also) { const n = $('#c-now', ctl); if (n) n.checked = false; } $('[data-undo]', p).disabled = false; } else { note(); change(c.k, e.target.checked); draw(); } });
    draw();
  }
  function draw() {
    if (!panel || !panel.isConnected) return; const s = get(now), C = worn(now) ? [] : controls(now);
    $('[data-undo]', panel).disabled = !past.length; $('[data-one]', panel).hidden = own(now) && !C.length;
    panel.querySelectorAll('[data-style-id]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.styleId === now)));
    panel.querySelectorAll('[data-for]').forEach(b => { b.hidden = !b.dataset.for.split(' ').includes(now); });
    $('.style-ctl', panel).innerHTML = C.map((c, i) => {
      const v = c.live && s.now ? c.live() : s[c.k]; if (c.type === 'hidden') return '';
      if (c.type === 'toggle') return `<label class="ctl tick"><input type="checkbox" id="c-${c.k}" data-i="${i}" ${v ? 'checked' : ''}> ${c.label}</label>`;
      if (c.type === 'range') return `<div class="ctl"><span class="ctl-l"><label for="c-${c.k}">${c.label}</label><output>${esc(c.fmt(v))}</output></span><input type="range" id="c-${c.k}" data-i="${i}" min="${c.min}" max="${c.max}" value="${v}"></div>`;
      if (c.opts[0][2] && c.type === 'pick') return `<div class="ctl" role="group" aria-label="${c.label}"><span class="ctl-l">${c.label}</span><div class="vis${c.look ? ' ' + c.look : ''}">${c.opts.map((x, j) => `<button type="button" data-i="${i}" data-j="${j}" aria-pressed="${x[0] === v}" title="${esc(x[1])}" aria-label="${esc(x[1])}">${x[2]}<small>${esc(x[1])}</small></button>`).join('')}</div></div>`;
      return `<div class="ctl" role="group" aria-label="${c.label}"><span class="ctl-l">${c.label}</span><div class="ctl-o">${c.opts.map((x, j) => { const sw = c.type === 'colour' && !Array.isArray(x); return `<button type="button" data-i="${i}" data-j="${j}" aria-pressed="${val(x) === v}" ${sw ? `class="swatch" style="background:${x}" aria-label="${x}"` : ''}>${sw ? '' : esc(x[1])}</button>`; }).join('')}</div></div>`;
    }).join('') + (worn(now) && !LIST[now].old ? `<p class="wear-more">${LIST[now].name} has more to change on the <a href="/">front page</a>.</p>` : '');
  }

  // ---------- the smaller things, behind the last house, parcel or word
  async function openOther() {
    const d = await data(); let s = $('#otherStuff'); if (!s) { s = document.createElement('section'); s.id = 'otherStuff'; s.setAttribute('aria-label', 'Other stuff'); document.body.append(s); s.addEventListener('click', e => { if (e.target.closest('a,[data-x]')) s.hidden = true; }); }
    s.innerHTML = `<header><h2>Other stuff</h2><button type="button" data-x>Back</button></header><ul>${d.other.map(g => `<li><a ${link(g)}>${g.thumb && g.thumb !== '/' ? `<img src="${esc(g.thumb)}" alt="" loading="lazy">` : '<i></i>'}${esc(g.name)}</a></li>`).join('')}</ul>`; s.hidden = false; s.scrollTop = 0; $('[data-x]', s).focus({ preventScroll: true });
  }
  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-random],[data-other]'); if (!t) return; if (t.hasAttribute('data-random')) random(); else openOther(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const s = $('#otherStuff'); if (s) s.hidden = true; } });
  // when a game opens in the player the style steps aside, and comes back when it closes
  new MutationObserver(show).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  // keys belong to the style only when nothing else is open
  const free = e => !playing() && !(panel && !panel.hidden) && !($('#otherStuff') && !$('#otherStuff').hidden) && !(e && e.target.closest && e.target.closest('input,textarea,select,.bit'));

  window.Styles = { add: (id, make) => { LIST[id].make = make; }, main: m => { Object.assign(LIST.main, m); LIST.main.set(get('main')); if (!home) paint(now); if (window.siteSync) window.siteSync(); if (now === 'main') show(); draw(); }, mount, use, random, undo, put, icon, chip, note: () => { note(); draw(); }, get settings() { return get(now); }, data, picture, link, open, openOther, esc, calm, free, ink, get now() { return now; } };
  if (!home && LIST[mem.style]) now = mem.style; // the page itself says main (see the script in its head)
  const start = () => { if (own(now) && home) use(now); else paint(now); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
