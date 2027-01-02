// The main style: its settings, clips that play while you look at a game, and the music list.
// The page is always the colour the visitor chose. It never takes a colour from a game.
(async () => {
  'use strict';
  if (!window.Styles) return; const root = document.documentElement;
  // the settings that are only looks: attributes on <html>, and styles.css does the rest
  const LOOKS = ['letters', 'pattern', 'corners', 'size'], dress = o => { for (const k of LOOKS) root.dataset[k] = o[k]; };
  // the third part of a choice is its picture in Customise
  const pat = k => `<i class="v-pat" data-pattern="${k}"></i>`, Aa = k => `<i class="v-aa" data-letters="${k}">Aa</i>`, cor = k => `<i class="v-cor ${k}"></i>`, cells = a => `<svg viewBox="0 0 44 30" aria-hidden="true">${a.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5"/>`).join('')}</svg>`;
  const controls = [
    { k: 'pattern', label: 'Pattern', type: 'pick', look: 'bare', def: 'plain', opts: [['plain', 'Plain'], ['dots', 'Dots'], ['checks', 'Checks'], ['stripes', 'Stripes'], ['waves', 'Waves'], ['rays', 'Rays'], ['os', 'Ós'], ['fade', 'Fade'], ['lava', 'Lava']].map(x => [...x, pat(x[0])]) },
    { k: 'letters', label: 'Letters', type: 'pick', def: 'olid', opts: [['olid', 'Slim'], ['fat', 'Chubby'], ['pixel', 'Pixel'], ['heavy', 'Wide'], ['plain', 'Plain']].map(x => [...x, Aa(x[0])]) },
    { k: 'corners', label: 'Corners', type: 'pick', def: 'round', opts: [['sharp', 'Sharp'], ['round', 'Round'], ['soft', 'Rounder'], ['wonky', 'Wonky']].map(x => [...x, cor(x[0])]) },
    { k: 'size', label: 'Games', type: 'pick', def: 'normal', stay: true, opts: [['small', 'Small', cells([[0, 0, 9, 7], [11.5, 0, 9, 7], [23, 0, 9, 7], [34.5, 0, 9, 7], [0, 11, 9, 7], [11.5, 11, 9, 7], [23, 11, 9, 7], [34.5, 11, 9, 7], [0, 22, 9, 7], [11.5, 22, 9, 7], [23, 22, 9, 7], [34.5, 22, 9, 7]])], ['normal', 'Normal', cells([[0, 0, 13, 13], [15.5, 0, 13, 13], [31, 0, 13, 13], [0, 16, 13, 13], [15.5, 16, 13, 13], [31, 16, 13, 13]])], ['big', 'Big', cells([[0, 0, 20.5, 29], [23.5, 0, 20.5, 29]])]] },
    { k: 'clips', label: 'Pictures move when you look at them', type: 'toggle', def: true, stay: true }
  ];
  let playing = false, games = []; const ink = Styles.ink;
  // the resting colour is the site's ordinary background colour, chosen in Customise
  const rest = () => { let c = ''; try { c = localStorage.getItem('backgroundColor') || ''; } catch (e) { } return /^#[0-9a-f]{6}$/i.test(c) ? c : window.pipIsFree && window.pipIsFree() ? window.PIP_BACKGROUND : '#ffa500'; };
  function tint() { const c = rest(); root.style.setProperty('--flat', c); root.style.setProperty('--flat-ink', ink(c)); root.dataset.ink = ink(c) === '#1d1a2b' ? 'dark' : 'light'; }
  addEventListener('site-background', tint); tint();
  const grid = document.querySelector('#gameGrid'); if (!grid) return Styles.main({ set: dress, controls });
  const { calm, esc } = Styles, $ = s => document.querySelector(s), mouse = matchMedia('(hover: hover)').matches;
  let o = {}, on = false, hot = null, wait = 0, info = new Map(), queued = false;
  const measure = el => el.style.setProperty('--pic', el.querySelector('img').offsetHeight + 'px');
  addEventListener('resize', () => { for (const el of info.keys()) if (el.querySelector('video')) measure(el); });
  function stop(el) {
    if (hot) { hot.classList.remove('run', 'seen'); const v = hot.querySelector('video'); if (v) v.pause(); } hot = el; if (el) el.classList.add('seen');
    const g = el && info.get(el); if (!g || !g.clip || !o.clips) return; let v = el.querySelector('video');
    if (!v) { v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.className = 'clip'; v.src = `/styles/clips/${g.clip}.mp4?v=2`; const img = el.querySelector('img'); img.after(v); }
    measure(el);
    v.play().then(() => { if (hot === el) el.classList.add('run'); else v.pause(); }).catch(() => { });
  }
  function look(el) { clearTimeout(wait); if (el === hot) return; if (!el && hot) { wait = setTimeout(() => stop(null), 380); return; } stop(el); }
  const at = e => { const el = e.target.closest && e.target.closest('#feature,#gameGrid .card'); return el && info.has(el) ? el : null; };
  addEventListener('pointerover', e => { if (on && e.pointerType === 'mouse') look(at(e)); });
  addEventListener('focusin', e => { if (on && e.target.matches(':focus-visible')) look(at(e)); });
  // without a mouse, the game nearest the middle of the screen is the one you are looking at
  function middle() { queued = false; if (!on || mouse) return; let best = null, d = innerHeight * .34; for (const el of info.keys()) { const r = el.querySelector('img').getBoundingClientRect(), q = Math.abs(r.top + r.height / 2 - innerHeight * .46); if (q < d) { d = q; best = el; } } look(best); }
  addEventListener('scroll', () => { if (!queued) { queued = true; setTimeout(middle, 120); } }, { passive: true });

  const wire = d => { info = new Map(); const by = new Map(d.games.map(g => [g.raw, g])); for (const el of [$('#feature'), ...grid.querySelectorAll('.card')]) { const a = el && (el.matches('.play-link') ? el : el.querySelector('.play-link')), g = a && by.get(a.dataset.path); if (g) info.set(el, g); } middle(); };
  const d = await Styles.data(); games = [...d.games, ...d.other]; if (grid.children.length) wire(d); addEventListener('home-ready', () => wire(d));
  // the row of daily games comes from the daily page, so it is always the same list
  fetch('/daily.html').then(r => r.text()).then(t => { const doc = new DOMParser().parseFromString(t, 'text/html'); $('#dailyRow').innerHTML = [...doc.querySelectorAll('.dg-card')].map(c => `<a class="mini-link" href="${esc(c.getAttribute('href'))}"><img src="${esc(c.querySelector('img').getAttribute('src'))}" alt="" loading="lazy">${esc((c.getAttribute('aria-label') || '').split('.')[0])}</a>`).join(''); }).catch(() => { });

  // the music in the games, to listen to here and change in the Studio
  let player = null, sounding = null, turn = 0; const box = $('#studioSongs');
  function hush() { turn++; if (player) player.stop(); if (sounding) { sounding.setAttribute('aria-pressed', 'false'); sounding = null; } }
  if (box) fetch('/music/songs/index.json').then(r => r.json()).then(m => {
    const have = new Map(games.map(g => [g.path, g])), seen = new Set(), list = m.slots.filter(s => have.has(s.path) && !seen.has(s.path) && seen.add(s.path)), name = f => (m.songs.find(s => s.file === f) || {}).title || '';
    box.innerHTML = list.map(s => `<li><button type="button" data-song="${esc(s.default)}" aria-pressed="false" aria-label="Listen to ${esc(name(s.default))}"></button><img src="${esc(have.get(s.path).thumb)}" alt="" loading="lazy"><span><b>${esc(name(s.default))}</b>${esc(s.gameTitle)}</span><a href="/music/?game=${encodeURIComponent(s.id)}" aria-label="Change ${esc(name(s.default))}">Change it</a></li>`).join('');
    box.addEventListener('click', async e => {
      const b = e.target.closest('[data-song]'); if (!b) return; const same = b === sounding; hush(); if (same) return; sounding = b; b.setAttribute('aria-pressed', 'true'); const t = turn;
      try { const P = await import('/music/player.js'); player = player || P.createPlayer({ volume: .6 }); const song = await P.loadSong('/music/songs/' + b.dataset.song); if (t === turn) await player.play(song); } catch (x) { if (t === turn) hush(); }
    });
  }).catch(() => { });

  Styles.main({
    on(v) { on = v; playing = document.body.classList.contains('is-playing'); if (playing) hush(); if (v) middle(); else { clearTimeout(wait); stop(null); } },
    set(n) { o = Object.assign({}, n); if (calm) o.clips = false; dress(o); const h = hot; hot = null; if (h) h.classList.remove('run'); stop(h); },
    controls
  });
})();
