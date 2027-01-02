// Page 100: the same site as teletext. 40 columns, 8 colours, 2 x 3 blocks per character.
Styles.add('page100', (root, data) => {
  const { esc, link } = Styles, $ = s => root.querySelector(s), { games, daily: DAILY, other: OTHER, jokes: JOKES } = data; root.innerHTML = '<div class="pg" id="page"></div>'; const page = $('#page'), pics = {}; let on = false;
  const num = g => 201 + games.indexOf(g);
  let dot = 1, slow = false, cur = 100, typed = '', roll = null, joke = new Date().getDate();
  const PAL = [[0, 0, 0], [255, 0, 0], [0, 255, 0], [255, 255, 0], [0, 0, 255], [255, 0, 255], [0, 255, 255], [255, 255, 255]];
  // real teletext allowed two colours per character cell, so this does too
  function mosaic(draw, cols, rows, flat) {
    if (!flat) { cols = Math.round(cols * dot); rows = Math.round(rows * dot); }
    const w = cols * 2, h = rows * 3, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; draw(g, w, h);
    const im = g.getImageData(0, 0, w, h), d = im.data, B = [0, 2, 3, 1];
    for (let i = 0; i < d.length; i += 4) { const m = (d[i] + d[i + 1] + d[i + 2]) / 3; for (let k = 0; k < 3; k++) d[i + k] = m + (d[i + k] - m) * 1.7; }
    const near = (x, y, set) => { const o = (y * w + x) * 4, t = (B[(y & 1) * 2 + (x & 1)] - 1.5) * (flat ? 0 : 22); let b = 0, bd = 1e9; for (const k of set) { const p = PAL[k], e = (d[o] * 1.15 + t - p[0]) ** 2 + (d[o + 1] * 1.15 + t - p[1]) ** 2 * 1.2 + (d[o + 2] + t - p[2]) ** 2 * .7; if (e < bd) { bd = e; b = k; } } return b; };
    const out = new Uint8Array(w * h);
    for (let cy = 0; cy < rows; cy++) for (let cx = 0; cx < cols; cx++) { const n = Array(8).fill(0); for (let y = 0; y < 3; y++) for (let x = 0; x < 2; x++) n[near(cx * 2 + x, cy * 3 + y, flat ? [4, flat] : [0, 1, 2, 3, 4, 5, 6, 7])]++; const two = [0, 1, 2, 3, 4, 5, 6, 7].sort((a, b) => n[b] - n[a]).slice(0, 2); for (let y = 0; y < 3; y++) for (let x = 0; x < 2; x++) out[(cy * 3 + y) * w + cx * 2 + x] = near(cx * 2 + x, cy * 3 + y, two); }
    for (let i = 0; i < out.length; i++) { const p = PAL[out[i]]; d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0); return c;
  }
  const wrap = (s, n = 38) => s.split('\n').flatMap(l => { const o = ['']; for (const w of l.split(' ')) { if ((o.at(-1) + ' ' + w).trim().length > n) o.push(w); else o[o.length - 1] = (o.at(-1) + ' ' + w).trim(); } return o; });
  const line = (n, label, col = 'w') => `<button class="line ${col}" data-p="${n}"><span>${esc(label)} </span><i>${'.'.repeat(40)}</i><span class="y"> ${n}</span></button>`;
  const cls = (g, c) => { const l = link(g); return l.startsWith('class') ? l.replace('class="', `class="${c} `) : `class="${c}" ${l}`; };
  const title = (t, c = '#ff0') => ['art', (g, w, h) => { g.fillStyle = '#00f'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.font = `${h * (h > 18 ? 1.02 : 1.15)}px 'Jersey 15'`; g.letterSpacing = '1px'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h * .53); }, { '#ff0': 3, '#0ff': 6, '#0f0': 2, '#f0f': 5, '#fff': 7 }[c]];
  const body = { 100: () => [[title('OLID.IS'), 7], '\n' + line(200, 'Games', 'c') + line(300, 'Daily games', 'c') + line(400, 'Joke of the day', 'c') + line(500, 'Other stuff', 'c') + `\n<span class="g">New</span>` + games.slice(0, 2).map(g => line(num(g), g.name)).join('') + `\n<span class="m"> Type three numbers to change page,\n or click one.</span>`],
    200: () => [[title('GAMES', '#0ff'), 5], '\n' + games.map(g => line(num(g), g.name)).join('')],
    300: () => [[title('DAILY', '#0f0'), 5], '\n<span class="y"> A new set every day, the same for all.</span>\n' + DAILY.map(d => `<a ${cls(d, "line w")}><span>${esc(d.name)} </span><i>${'.'.repeat(40)}</i><span class="g"> Play</span></a>`).join('')],
    400: () => [[title('BRANDARI', '#f0f'), 5], '\n\n' + wrap(JOKES[joke % JOKES.length]).map((l, i) => `<span class="${l.startsWith('-') ? 'g' : 'w'}" lang="is"> ${esc(l)}</span>`).join('') + `\n\n<button class="y" id="more"> Annan! </button>`],
    500: () => [[title('OTHER', '#fff'), 5], '\n' + OTHER.map(d => `<a ${cls(d, "line w")}><span>${esc(d.name)} </span><i>${'.'.repeat(40)}</i><span class="g"> Play</span></a>`).join('')] };
  async function show(n) {
    cur = n; const g = games[n - 201]; if (g && !(g.id in pics)) pics[g.id] = await Styles.picture(g.thumb); if (cur !== n) return; const b = body[n] ? body[n]() : g ? [[['art', (c, w, h) => { const i = pics[g.id]; if (!i) return; const ih = i.width * h / w * 1.25; c.drawImage(i, 0, (i.height - Math.min(ih, i.height)) / 2, i.width, Math.min(ih, i.height), 0, 0, w, h); }], 14], `<span class="bar"> ${esc(g.name).padEnd(39)}</span>` + wrap(g.text).map(l => `<span> ${esc(l)}</span>`).join('') + `\n<a ${cls(g, "g")}> ${g.page ? "Open" : "Play"} ${esc(g.name)} </a>`] : [[title('?'), 5], `\n\n There is no page ${n}.\n\n` + line(100, ' Front page', 'c')];
    page.innerHTML = `<span id="hd"></span><span id="art"></span>${b[1]}<span class="keys"><button class="r" data-p="200">Games</button><button class="g" data-p="300">Daily</button><button class="y" data-p="400">Joke</button><button class="c" data-p="500">Other</button></span>`;
    const c = mosaic(b[0][0][1], 40, b[0][1], !g && b[0][0][2]); c.style.height = b[0][1] + 'em'; $('#art').append(c); head();
    const m = $('#more'); if (m) m.onclick = () => { joke++; show(400); };
  }
  function head(p) { const h = $('#hd'); if (!h) return; const d = new Date(), D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], a = ('P' + (p || cur)).padEnd(6), t = `${D[d.getDay()]} ${String(d.getDate()).padStart(2)} ${d.toTimeString().slice(0, 8)}`; h.innerHTML = `${a}<span class="g">OliD.is</span>${' '.repeat(40 - 13 - t.length)}<span class="y">${t}</span>`; }
  function seek(n) { clearInterval(roll); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return show(n); let k = 0; roll = setInterval(() => { if (k++ > (slow ? 60 : 5)) { clearInterval(roll); show(n); } else head(100 + Math.floor(Math.random() * 500)); }, 45); }
  setInterval(() => { if (on && !typed) head(); }, 1000);
  root.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) seek(+b.dataset.p); });
  addEventListener('keydown', e => { if (!on || !Styles.free(e) || !/^\d$/.test(e.key)) return; typed += e.key; head(typed.padEnd(3, '-')); if (typed.length === 3) { const n = +typed; typed = ''; seek(n); } });

  // reception: a few characters go wrong and then heal
  let bad = 0, hurt = [];
  setInterval(() => { for (const [n, v, w] of hurt) if (n.data === w) n.data = v; hurt = []; if (!bad || !on) return; const k = document.createTreeWalker(page, 4), all = []; while (k.nextNode()) if (k.currentNode.data.trim()) all.push(k.currentNode); for (let i = 0; i < bad * 5; i++) { const n = all[Math.random() * all.length | 0]; if (!n || hurt.some(h => h[0] === n)) continue; const v = n.data, w = [...v].map(c => c > ' ' && Math.random() < .1 * bad ? '█▌▀▄#%/=?'[Math.random() * 9 | 0] : c).join(''); n.data = w; hurt.push([n, v, w]); } page.style.transform = Math.random() < .12 * bad ? `translateX(${(Math.random() - .5) * 2 * bad}ch)` : ''; }, 220);
  const TINT = { '': ['', ''], amber: ['grayscale(1) brightness(1.5)', '#ffb000'], green: ['grayscale(1) brightness(1.5)', '#39ff6a'], ice: ['grayscale(1) brightness(1.5)', '#bfe6ff'], flip: ['invert(1)', ''] };
  return {
    on() { on = true; document.fonts.load("20px 'Jersey 15'").then(() => show(cur)); }, off() { on = false; },
    set(o) { bad = o.signal; slow = o.slow; const redraw = dot !== o.dots; dot = o.dots; if (redraw && on) show(cur); root.classList.toggle('blink', o.blink); root.classList.toggle('bulge', o.bulge); const [f, c] = TINT[o.colours]; page.style.filter = f; root.style.setProperty('--tint', c || 'transparent'); root.style.background = o.colours === 'flip' ? '#fff' : o.paper; root.classList.toggle('lines', o.lines); },
    controls: [
      { k: 'colours', label: 'Colours', type: 'pick', def: '', opts: [['', 'All eight', `<i class="v-chip" style="background:linear-gradient(90deg,#f00 25%,#0f0 0 50%,#ff0 0 75%,#0ff 0)"></i>`], ['amber', 'Amber', Styles.chip('#ffb000', '#1a0f00')], ['green', 'Green', Styles.chip('#33ff66', '#001a06')], ['ice', 'Ice', Styles.chip('#9fe8ff', '#001420')], ['flip', 'Inside out', Styles.chip('#fff', '#00f')]] },
      { k: 'signal', label: 'Reception', type: 'pick', def: 0, opts: [[0, 'Good', Styles.icon('M4 20v-4M10 20v-8M16 20V8M21 20V4')], [1, 'Windy', Styles.icon('M4 20v-4M10 20v-8M16 20v-2M21 20v-2')], [3, 'Storm', Styles.icon('M13 2L5 14h6l-1 8 9-13h-6z')]] },
      { k: 'paper', label: 'Page', type: 'colour', def: '#000', opts: ['#000', '#00007a', '#3d0050', '#003a1c', '#4a0000'] },
      { k: 'dots', label: 'Pictures', type: 'pick', def: 1, opts: [[.5, 'Huge blocks', Styles.icon('M4 4h16v16H4zM12 4v16M4 12h16')], [1, 'Blocks', Styles.icon('M4 4h16v16H4zM9.300 4v16M14.700 4v16M4 9.300h16M4 14.700h16')], [2.5, 'Fine', Styles.icon('M4 4h16v16H4zM7 4v16M10 4v16M13 4v16M16 4v16M4 7h16M4 10h16M4 13h16M4 16h16')]] },
      { k: 'lines', label: 'Lines on the screen', type: 'toggle', def: false },
      { k: 'bulge', label: 'Round old telly', type: 'toggle', def: false },
      { k: 'blink', label: 'Flashing headings', type: 'toggle', def: false, p: .25 },
      { k: 'slow', label: 'Slow pages, like the real thing', type: 'toggle', def: false, p: .1 }
    ]
  };
});
