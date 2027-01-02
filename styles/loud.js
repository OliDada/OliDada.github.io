// Loud. One word per screen, stretched to fill it, and it moves like its game.
// COL and MOVE go by the game's id (see styles/games.json). A game without one gets a colour pair and a gentle wave.
Styles.add('loud', (root, data) => {
  const GAMES = data.places, calm = Styles.calm, esc = Styles.esc, S = Math.sin, abs = Math.abs;
  const COL = { tallow: ['#2a0d2e', '#ffb020'], valley: ['#b9e07a', '#8c1c13'], elsewhere: ['#0a0a2a', '#d9d2ff'], niceland: ['#ffffff', '#1447a0'], daily: ['#ffe600', '#000000'], crucible: ['#0f3d3e', '#ff7a1a'], ever: ['#ff9ecb', '#7a0f3d'], studio: ['#5b2be0', '#7dffb0'], neon: ['#000000', '#39ff6a'], still: ['#b7e8d2', '#0f2622'], higher: ['#7fb2ff', '#c41410'], farm: ['#167a2b', '#fff3b0'], deep: ['#0f2a14', '#ff7a2a'], other: ['#e9dcc8', '#1b1bd6'] };
  const rnd = (i, t) => { const x = S(i * 127.1 + t * 311.7) * 43758.5; return x - Math.floor(x); };
  // letter number i of n, at time t, with strength a. Returns [transform, transform-origin]
  const MOVE = {
    tallow: (i, n, t, a) => [`scaleY(${1 + a * (.13 + .13 * S(t * .7 + i * 2.1))}) skewX(${a * S(t * .5 + i) * 3}deg)`, '50% 10%'],
    valley: (i, n, t, a) => { const k = Math.floor(t / 2.2), m = Math.floor(rnd(3, k) * n); return [i === m ? (k % 3 ? 'scaleX(-1)' : 'rotate(180deg)') : '', '50% 52%']; },
    elsewhere: (i, n, t, a) => [`translate(${a * S(t * .31 + i * 1.7) * 16}%,${a * S(t * .43 + i * 2.6) * 13}%) rotate(${a * S(t * .27 + i * 4) * 16}deg)`, '50% 50%'],
    niceland: (i, n, t, a) => [`scaleY(${1 - a * .42 * (.5 + .5 * S(t * .6 + i * 1.9))})`, '50% 82%'],
    daily: (i, n, t, a) => [`rotate(${a * 6 * Math.round(S(Math.floor(t * 2) * Math.PI / 2 + i))}deg)`, '50% 82%'],
    ever: (i, n, t, a) => [`translateY(${a * S(t * 2 - i * .7) * 10}%)`, '50% 50%'],
    studio: (i, n, t, a) => [`scaleY(${1 - a * .62 * rnd(i, Math.floor(t * 7)) * (.5 + .5 * abs(S(t * 3.6)))})`, '50% 82%'],
    neon: (i, n, t, a) => ['', ''],
    still: (i, n, t, a) => ['', ''],
    higher: (i, n, t, a) => [`translateY(${a * S(t * 1.1) * (i - (n - 1) / 2) * 5.5}%) rotate(${a * S(t * 1.1) * 7}deg)`, '50% 50%'],
    farm: (i, n, t, a) => { const k = (t * 1.1 + rnd(i, 1) * 3) % 3; return [k < 1 ? `translateY(${-a * 34 * S(k * Math.PI)}%) rotate(${a * 10 * S(k * 6.28)}deg)` : `scaleY(${k < 1.15 ? .88 : 1})`, '50% 82%']; },
    deep: (i, n, t, a) => [`skewX(${a * S(t * .8 + i * .5) * 7}deg) scaleY(${1 + .1 * S(i * 2.3)})`, '50% 82%'],
    other: (i, n, t, a) => [`rotate(${(rnd(i, 4) - .5) * 44 * a + S(t + i * 3) * 2 * a}deg) translateY(${(rnd(i, 9) - .5) * 20 * a}%)`, '50% 50%'],
    crucible: () => ['', '']
  };
  const ruler = document.createElement('canvas').getContext('2d'), ROOM = { tallow: [.74, .02], elsewhere: [.8, .1], higher: [.74, .14], other: [.8, .1], ever: [.84, .08], farm: [.8, .18], daily: [.9, .05], deep: [.9, .07], neon: [.86, .07] };
  const SPARE = [['#ff5436', '#fff3b0'], ['#38b6ff', '#1e1645'], ['#1e1645', '#ffe14d'], ['#ffc8dd', '#a01545']]; GAMES.forEach((x, i) => { if (!COL[x.id]) COL[x.id] = SPARE[i % 4]; if (!MOVE[x.id]) MOVE[x.id] = MOVE.ever; });
  let o = {}, on = false, secs = [], raf = 0;
  const lines = n => innerWidth / innerHeight < 1.05 && n.includes(' ') ? n.split(' ') : n.length > 12 ? n.split(' ').reduce((a, x, i, l) => (i < l.length - 1 ? a[0] = (a[0] + ' ' + x).trim() : a.push(x), a), ['']) : [n];
  GAMES.forEach(x => { const s = document.createElement('section'), go = x.id === 'studio' ? 'Open' : 'Play', l = Styles.link(x); s.innerHTML = x.path ? `<a ${l.replace('class="', 'class="word ')} ${l.startsWith('class') ? '' : 'class="word"'} aria-label="${esc(x.name)}"></a><div class="foot"><p>${esc(x.text)}</p><a ${l}>${go}</a></div>` : `<button type="button" class="word" data-other aria-label="${esc(x.name)}"></button><div class="foot"><p>${esc(x.text)}</p><button type="button" data-other>Look inside</button></div>`; root.append(s); secs.push({ x, s, word: s.querySelector('.word') }); });
  function fit() {
    if (!on) return; const fw = o.fat; secs.forEach(q => {
      const L = lines(o.caps === 'big' ? q.x.name.toUpperCase() : o.caps === 'small' ? q.x.name.toLowerCase() : q.x.name), W = q.word.clientWidth, H = q.word.clientHeight, still = q.x.id === 'still'; q.word.innerHTML = ''; q.L = [];
      const rows = still ? [L.join(' '), L.join(' ')] : L;
      rows.forEach((txt, r) => { const e = document.createElement('span'); e.className = 'ln'; e.setAttribute('aria-hidden', 'true'); e.style.fontVariationSettings = `"wght" ${fw},"wdth" ${o.wide}`; e.innerHTML = [...txt].map(c => c === ' ' ? ' ' : `<i>${c}</i>`).join(''); q.word.append(e);
        // measure the ink, so the letters fill the space exactly, with room left for how they move
        ruler.font = '900 200px Anybody'; const m = ruler.measureText(txt), lineA = (200 - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent, top = (lineA - m.actualBoundingBoxAscent) / 200, ink = (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 200, [room, drop] = ROOM[q.x.id] || [.97, 0], sx = W / e.offsetWidth, rh = H * room / rows.length, sy = rh * (still ? .96 : .95) / (200 * ink), y = H * drop + r * rh - top * 200 * sy; const flip = still && r === 1; e.base = flip ? `translate(0,${H * .9 + top * 200 * sy * .8}px) scale(${sx},${-sy * .8})` : `translate(0,${y}px) scale(${sx},${sy})`; if (flip) e.style.opacity = .35; e.style.transform = e.base; q.L.push({ e, flip, it: [...e.children] }); });
      if (q.x.id === 'tallow') for (let k = 0; k < 9; k++) { const d = document.createElement('span'); d.style.cssText = `position:absolute;background:currentColor;width:${.7 + rnd(k, 2) * .9}vw;left:${4 + k * 10.5 + rnd(k, 5) * 4}%;top:${70 + rnd(k, 8) * 5}%;border-radius:0 0 99px 99px`; d.className = 'drip'; q.word.append(d); }
      if (q.x.id === 'neon') for (let k = 0; k < 3; k++) { const c = q.L[0].e.cloneNode(true); c.style.color = 'transparent'; c.style.webkitTextStroke = '1.5px #39ff6a'; if (o.pair !== 'own') c.style.webkitTextStroke = '1.5px var(--f)'; q.word.append(c); c.base = q.L[0].e.base; (q.ghost ||= [])[k] = c; }
      if (q.x.id === 'crucible') q.L.forEach(l => l.e.classList.add('pour'));
    });
  }
  // the header is the colour of the letters under it
  const head = () => { const q = secs.find(x => { const r = x.s.getBoundingClientRect(); return r.top <= 42 && r.bottom > 42; }); if (q) document.documentElement.style.setProperty('--head', q.s.style.getPropertyValue('--f')); }; root.addEventListener('scroll', head, { passive: true });
  function colours() { let s = o.seed || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647, P = Object.values(COL), one = P[r() * P.length | 0]; secs.forEach(({ x, s: e }, i) => { let [b, f] = COL[x.id]; if (o.pair === 'bw') [b, f] = i % 2 ? ['#ffffff', '#000000'] : ['#000000', '#ffffff']; if (o.pair === 'flip') [b, f] = [f, b]; if (o.pair === 'swap') [b, f] = P[r() * P.length | 0]; if (o.pair === 'one') [b, f] = one; e.style.setProperty('--b', b); e.style.setProperty('--f', f); }); head(); }
  function frame(ms) {
    if (!on) return; raf = requestAnimationFrame(frame); const t = ms / 1000 * (o.move > 1 ? 1.9 : 1) * (o.pace || 1), a = o.move, top = root.scrollTop, H = root.clientHeight;
    secs.forEach((q, k) => { if (abs(k * H - top) > H || !q.L) return; const id = q.x.id; let base = 0; const n = q.L.reduce((c, l) => c + l.it.length, 0);
      q.L.forEach(l => { l.it.forEach((e, i) => { const [m, or] = a ? MOVE[id](i + base, n, t, a) : ['', '']; e.style.transform = m; if (or) e.style.transformOrigin = or; }); base += l.it.length;
        if (id === 'still' && a) l.it.forEach((e, i) => e.style.transform = l.flip ? `skewX(${S(t * 1.6 + i * .8) * 9 * a}deg) translateX(${S(t * 2.3 + i) * 5 * a}%)` : `translateY(${S(t * 1.1 + i * .4) * 1.5}%)`);
        if (id === 'crucible') { l.it.forEach((e, i) => { const lv = 50 + (a ? S(t * .6) * 24 + S(t * 1.9 + i * .9) * 6 * a : 0); e.style.willChange = 'auto'; e.style.webkitBackgroundClip = e.style.backgroundClip = 'text'; e.style.color = 'transparent'; e.style.backgroundImage = `linear-gradient(color-mix(in srgb,var(--f) 30%,var(--b)) ${lv}%,var(--f) ${lv}%)`; }); } });
      if (id === 'tallow') q.word.querySelectorAll('.drip').forEach((d, i) => { const c = a ? (t * (.06 + rnd(i, 3) * .07) * a + rnd(i, 6)) % 1 : .4; d.style.height = q.word.clientHeight * (.04 + c * c * .2) + 'px'; d.style.opacity = c > .92 ? (1 - c) * 12 : 1; });
      if (q.ghost) q.ghost.forEach((c, i) => { const z = a ? (t * .45 + i / 3) % 1 : i / 3 * .5, s = 1 + z * z * 2.6 * (a || 1); c.style.transform = `translate(${q.word.clientWidth * (1 - s) / 2}px,${q.word.clientHeight * (1 - s) / 2}px) scale(${s}) ${c.base}`; c.style.opacity = 1 - z; });
    });
  }
  addEventListener('keydown', e => { if (!on || !Styles.free(e)) return; const d = { ArrowDown: 1, ArrowRight: 1, ' ': 1, PageDown: 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); root.scrollTo({ top: (Math.round(root.scrollTop / root.clientHeight) + d) * root.clientHeight, behavior: calm ? 'auto' : 'smooth' }); } });
  addEventListener('resize', fit);
  return {
    on() { on = true; document.fonts.load('900 40px Anybody').then(() => { fit(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }); }, off() { on = false; }, stage(g) { const s = secs.find(q => q.x.raw === g.raw); return s ? { bar: s.s.style.getPropertyValue('--b'), ink: s.s.style.getPropertyValue('--f') } : null; },
    set(n) { o = { ...n }; if (calm) o.move = 0; root.dataset.fill = o.fill; root.dataset.lean = o.lean; for (const q of secs) q.s.dataset.pattern = o.back; colours(); fit(); },
    controls: [
      { k: 'pair', label: 'Colours', type: 'pick', def: 'own', opts: [['own', 'Each its own', Styles.chip('#ffae1f', '#2c0c30')], ['flip', 'Swapped over', Styles.chip('#2c0c30', '#ffae1f')], ['bw', 'Black and white', Styles.chip('#fff', '#111')], ['one', 'Just two', Styles.chip('#ff6fb1', '#1f3fe0')], ['swap', 'Mixed up', `<i class="v-chip" style="background:conic-gradient(#ffae1f 25%,#1f3fe0 0 50%,#ff6fb1 0 75%,#0e7a4a 0)"></i>`]] },
      { k: 'move', label: 'Movement', type: 'pick', def: 1, opts: [[0, 'Still', Styles.icon('M5 12h14')], [1, 'Normal', Styles.icon('M3 12c3-7 6-7 9 0s6 7 9 0')], [2.2, 'Too much', Styles.icon('M2 12L5 3l4 18 4-18 4 18 3-9h2')]] },
      { k: 'fat', label: 'Weight', type: 'range', min: 100, max: 900, def: 900, fmt: v => v < 300 ? 'Thin' : v < 600 ? 'Medium' : 'Fat' },
      { k: 'wide', label: 'Letter shape', type: 'range', min: 50, max: 150, def: 100, fmt: v => v < 80 ? 'Narrow' : v < 120 ? 'Normal' : 'Wide' },
      { k: 'fill', label: 'Letters', type: 'pick', def: 'solid', opts: [['solid', 'Solid'], ['line', 'Outline'], ['bars', 'Striped'], ['deep', 'Shadow']].map(x => [...x, `<i class="v-loud" data-fill="${x[0]}">A</i>`]) },
      { k: 'lean', label: 'Lean', type: 'pick', def: 'no', opts: [['no', 'Straight', `<i class="v-loud">A</i>`], ['yes', 'Leaning', `<i class="v-loud" style="transform:skewX(-16deg)">A</i>`]] },
      { k: 'caps', label: 'Spelling', type: 'pick', def: 'own', opts: [['own', 'As usual', `<i class="v-loud">Aa</i>`], ['big', 'All big', `<i class="v-loud">AA</i>`], ['small', 'All small', `<i class="v-loud">aa</i>`]] },
      { k: 'back', label: 'Background', type: 'pick', look: 'bare', def: 'plain', opts: [['plain', 'Plain'], ['dots', 'Dots'], ['checks', 'Checks'], ['stripes', 'Stripes'], ['rays', 'Rays']].map(x => [...x, `<i class="v-pat" data-pattern="${x[0]}"></i>`]) },
      { k: 'pace', label: 'Speed', type: 'range', min: 1, max: 4, def: 1, fmt: v => ['', 'Normal', 'Fast', 'Faster', 'Silly'][v] },
      { k: 'seed', type: 'hidden', def: 1 }
    ]
  };
});
