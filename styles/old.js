// Older versions of olid.is, taken from the git history and put back as they were. Each is a style of its own with
// nothing to set in Customise, only what it had at the time. The looks are in styles.css, under "Older versions".
//   school    March 2021      (66daab7)  a school page for Skapandi forritun
//   dolphins  September 2025  (d29ac59)  two dolphins, tiles and a drawing board
//   arcade    October 2025    (e35cab3)  dark cabinets
(() => {
  const { esc, link } = Styles, still = { on() { }, off() { }, set() { }, controls: [] };
  const cls = (g, c) => { const l = link(g); return l.startsWith('class') ? l.replace('class="', `class="${c} `) : `class="${c}" ${l}`; };
  const all = d => [...d.games, ...d.daily, ...d.other], lucky = d => { const a = all(d); Styles.open(a[Math.random() * a.length | 0]); };
  // the button that changed the background colour to something random, and the one that changed it back
  const colour = (root, c) => { root.style.background = c || ''; }, any = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

  Styles.add('school', (root, data) => {
    const P = [['Verkefni 00 - Halló heimur', 'Verkefni00-HalloHeimur'], ['Verkefni 01 - Mondrain', 'Verkefni01-Mondrain'], ['Verkefni 02 - Lifandi mynd', 'Verkefni02-Lifandi mynd'], ['Verkefni 03 - Fígúra', 'Verkefni03-Fígúra 2'], ['Verkefni 04 - Lykkju Áskorun', [1, 2, 3, 4].map(n => ['Áskorun ' + n, 'V04-Askorun ' + n])], ['Verkefni 05 - Lykkjulist', 'Verkefni05-Lykkjulist'], ['Verkefni 06 - Skjáskipting', 'Verkefni06-Skjáskipting 2'], ['Verkefni 07 - Skopp', 'Verkefni07-Skopp'], ['Verkefni 07 - Skopp 2.0', 'Verkefni07-Skopp2.0'], ['Snake', 'Snake']];
    const li = ([t, f]) => Array.isArray(f) ? `<li>${t}</li><ul>${f.map(li).join('')}</ul>` : `<li><a class="play-link" href="/${encodeURI(f)}/index.html" data-path="/${esc(f)}/index.html">${t}</a></li>`;
    root.innerHTML = `<div class="header"><h1>Skapandi forritun</h1><p>Vefsíða gerð af mér.</p></div>
      <div class="navbar"><button type="button" data-l>Link</button><button type="button" data-l>Link</button><button type="button" data-l>Link</button></div>
      <div class="row"><div class="side"><h2>Verkefni</h2><p>Hér eru verkefnin mín:</p><ul>${P.map(li).join('')}</ul><p>Og það sem kom á eftir:</p><ul>${all(data).map(g => `<li><a ${link(g)}>${esc(g.name)}</a></li>`).join('')}</ul></div>
      <div class="main"><h2>Heimasíðan mín</h2><p>Þetta er heimasíðan mín í skapandi forritun</p><p>Ég heiti Ólafur Daðason.</p><p>Þessi síða er enn í vinnslu.</p><p>Hér á ég eftir að breyta öllu útlitinu og bæta við a.m.k. einni mynd.</p></div></div>`;
    root.lang = 'is'; root.addEventListener('click', e => { if (e.target.closest('[data-l]')) lucky(data); });
    return still;
  });

  Styles.add('dolphins', (root, data) => {
    const T = [['Programs', '/programs.html'], ['Jokes', '/jokes.html'], ['Snake Game', '/Snake/index.html'], ['Magic 8 Ball', '/magic8ball.html'], ['AI Chat', '/aichat.html'], ['Game of Life', '/simulations/Game_of_Life/gol.html'], ['Physics Simulation', '/embeds/physics_simulation.html'], ['Gravity Dash', '/gravity_dash.html'], ['Dungeon Crawler', '/dungeon-crawler-game/index.html'], ['RPG Game', '/zelda-game/index.html'], ['Solar System', '/solar-system/index.html'], ['Neon Rush', '/worm-hole/index.html']];
    const list = all(data), by = new Map(list.map(g => [g.path, g])), had = new Set(T.map(t => t[1]));
    const tile = (n, p) => `<a ${by.has(p) ? cls(by.get(p), 'nav-tile') : `class="nav-tile" href="${esc(p)}"`}><span>${esc(n)}</span></a>`;
    root.innerHTML = `<div class="header"><img class="dolphin" src="/images/dolphin2.png" alt=""><div><h1>Oli.is</h1><p class="sub">Hello :)</p></div><img class="dolphin" src="/images/dolphin1.png" alt=""></div>
      <div class="navbar-grid"><button type="button" class="nav-tile active" data-home><span>Home</span></button>${T.map(t => tile(...t)).join('')}<button type="button" class="nav-tile" data-bg><span>Change Background Color</span></button>${list.filter(g => !had.has(g.path)).map(g => tile(g.name, g.path)).join('')}</div>
      <div class="main-content"><h2>My website</h2><p>This is my website :)</p><p>Please draw something cool</p><canvas width="600" height="350" aria-label="Somewhere to draw"></canvas>
      <div class="canvas-tools"><button type="button" class="clear">Clear</button><input type="color" value="#000000" aria-label="Brush colour"><label>Brush Size <input type="range" min="1" max="20" value="5"></label></div></div>`;
    const cv = root.querySelector('canvas'), g = cv.getContext('2d'); let p = null;
    const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left - cv.clientLeft) * 600 / cv.clientWidth, (e.clientY - r.top - cv.clientTop) * 350 / cv.clientHeight]; };
    const draw = e => { if (!p) return; const q = at(e); g.strokeStyle = root.querySelector('[type=color]').value; g.lineWidth = root.querySelector('[type=range]').value; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); p = q; };
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); p = at(e); draw(e); }); cv.addEventListener('pointermove', draw); for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => p = null);
    root.querySelector('.clear').onclick = () => g.clearRect(0, 0, 600, 350);
    root.querySelector('[data-bg]').onclick = () => colour(root, any()); root.querySelector('[data-home]').onclick = () => { colour(root); root.scrollTo({ top: 0 }); };
    return still;
  });

  Styles.add('arcade', (root, data) => {
    // two big cabinets and then a small one, the way the page used to lay them out
    const big = data.games.slice(), small = [...data.other], row = []; while (big.length) { row.push(...big.splice(0, 2).map(g => [g, 1])); if (small.length) row.push([small.shift(), 0]); } row.push(...small.map(g => [g, 0]), ...data.daily.map(g => [g, 0]));
    const raw = fetch('/data/projects.json').then(r => r.json()).then(a => new Map(a.map(p => [p.path, (p.tags || []).join(', ')]))).catch(() => new Map());
    root.innerHTML = `<header><div class="brand"><img src="/images/dolphin1.png" alt=""><div><h1>Oli.is</h1><p>Games and stuff</p></div></div><div class="mid"><button type="button" class="btn" data-home>Home</button><a class="btn" href="/jokes.html">Jokes</a></div>
      <div class="bg"><span>Change background color</span><label><input type="color" value="#ffa500" aria-label="Background colour"></label><button type="button" class="btn" data-bg>Random</button><button type="button" class="btn" data-home>Revert</button></div></header>
      <h2>Games</h2><p class="sub">Welcome :)</p><div class="cabinet-grid">${row.map(([g, f]) => `<article class="cabinet${f ? ' featured' : ''}"><div class="screen"><img src="${esc(g.thumb)}" alt="" loading="lazy"></div><div class="label">${esc(g.name)}</div><div class="tags" data-t="${esc(g.raw)}"></div><a ${cls(g, 'play')} aria-label="Play ${esc(g.name)}">Play</a></article>`).join('')}</div>`;
    raw.then(m => root.querySelectorAll('[data-t]').forEach(e => e.textContent = m.get(e.dataset.t) || ''));
    const pick = root.querySelector('[type=color]'); pick.oninput = () => colour(root, pick.value);
    root.addEventListener('click', e => { if (e.target.closest('[data-bg]')) colour(root, pick.value = any()); else if (e.target.closest('[data-home]')) { colour(root); pick.value = '#ffa500'; root.scrollTo({ top: 0 }); } });
    return still;
  });
})();
