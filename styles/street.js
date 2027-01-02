// The street: sky, weather, houses, the cat. Everything is measured in street pixels and drawn twice as fine (F),
// then scaled up by S. The houses are in houses.js.
Styles.add('street', (root, data) => {
  root.innerHTML = `<canvas id="scene" aria-hidden="true"></canvas><div id="walk"><div id="lots"><div id="row"><div id="slide"></div></div></div></div><button type="button" id="cat" aria-label="The cat. Press for a joke."></button><div id="say" lang="is" role="status" hidden></div><div id="road"><div><h2></h2><p></p></div><a href="#">Play</a></div>`;
  const $ = s => root.querySelector(s), calm = Styles.calm, { esc, link } = Styles, F = 2;
  const cv = $('#scene'), g = cv.getContext('2d'), sc = $('#walk'), lots = $('#lots'), slide = $('#slide'), catEl = $('#cat'), say = $('#say'), go = $('#road a');
  const M = 24, TALL = 210;                       // spare room round each house drawing
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w * F); c.height = Math.round(h * F); return c; };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), rgb = c => `rgb(${c.map(v => Math.round(Math.max(0, Math.min(255, v))))})`, hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const noise = (x, y) => { let n = (x * 374761393 + y * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
  let S = 4, W = 300, H = 220, ROAD = 40, GY = 180, width = 0, dark = 0, amb = [255, 255, 255], skyC, hillC, townC, active = 0, hover = -1, on = false, ready = false, raf = 0;
  let min = 0, month = 0, follow = true, snow = false, rain = false, opt = { much: 170, aurora: 1, cats: 1, cat: '#c98a4b', far: 0, moon: true }, mouse = { x: innerWidth * .5, y: innerHeight * .4, seen: false };

  // ---- where the sun really is over Reykjavík (64.1 N, 21.9 W), in degrees above the horizon
  function sunHeight() { const day = month * 30.4 + (follow ? new Date().getUTCDate() : 15), d = -23.44 * Math.cos((day + 10) / 365 * 2 * Math.PI) * Math.PI / 180, l = 64.1 * Math.PI / 180, ha = ((min - 21.9 * 4) / 1440 * 360 - 180) * Math.PI / 180; return Math.asin(Math.sin(l) * Math.sin(d) + Math.cos(l) * Math.cos(d) * Math.cos(ha)) * 180 / Math.PI; }
  const SKY = [[-18, '#070a1e', '#1b2350', '#6a74ae'], [-8, '#111a4e', '#4a4590', '#8286c4'], [-3, '#2b3a80', '#ee8a86', '#c4a4c4'], [2, '#4f86c6', '#ffcb92', '#ffe0c8'], [12, '#3a94dc', '#c4e8f4', '#ffffff'], [60, '#2c84d4', '#aee0f2', '#ffffff']].map(r => [r[0], ...r.slice(1).map(hex)]);

  // ---- wear and light: turns a flat drawing into something that stands in the weather. Light comes from the top left.
  // Every pixel looks at what is above and beside it: things under an edge fall into shadow, upper edges catch the light.
  function weather(c, skip) {
    const q = c.getContext('2d'), w = c.width, h = c.height, im = q.getImageData(0, 0, w, h), d = im.data, a = new Uint8ClampedArray(d), L = new Int16Array(w * h);
    for (let i = 0; i < w * h; i++) L[i] = a[i * 4 + 3] > 120 ? (a[i * 4] * 3 + a[i * 4 + 1] * 6 + a[i * 4 + 2]) / 10 : -1;
    for (let x = 0; x < w; x++) {
      let fall = 0, from = 0;
      for (let y = 0; y < h; y++) {
        const i = y * w + x, l = L[i]; if (l < 0) { fall = 0; continue; } if (skip && skip(x, y)) { fall = 0; continue; }
        const up = y ? L[i - w] : -1, left = x ? L[i - 1] : -1, right = x < w - 1 ? L[i + 1] : -1; let k = 1;
        if (up >= 0 && Math.abs(up - l) > 26) { fall = 7; from = Math.min(1, Math.abs(up - l) / 90); }
        if (fall > 0) { k -= .05 * fall * (.55 + from * .45); fall--; }
        if (up < 0) k += .22; if (left < 0) k += .14; else if (l - left > 26) k += .07; if (right < 0) k -= .22;
        const n = noise(x, y), blot = noise(x >> 4, y >> 3) * .5 + noise(x >> 5, y >> 5) * .5; k += (n - .5) * .07 + (blot - .5) * .1;
        k -= .2 * Math.max(0, 1 - (h - y) / 26) ** 2;                                   // splashed and dark near the ground
        if (noise(x, 7) > .9 && noise(x, y >> 4) > .4) k -= .05;                          // streaks where the rain runs
        for (let j = 0; j < 3; j++) d[i * 4 + j] = a[i * 4 + j] * k + (k > 1 ? (k - 1) * 40 : 0);
      }
    }
    q.putImageData(im, 0, 0);
  }

  function light() {
    const a = sunHeight(); let i = 0; while (i < SKY.length - 2 && a > SKY[i + 1][0]) i++;
    const t = clamp((a - SKY[i][0]) / (SKY[i + 1][0] - SKY[i][0]), 0, 1), [top, bot, am] = [1, 2, 3].map(k => mix(SKY[i][k], SKY[i + 1][k], t)), grey = rain ? .45 : 0;
    dark = clamp((3 - a) / 8, 0, 1); amb = mix(am, [150, 165, 190], grey * .5); for (const c of [top, bot]) { const m = mix(c, [112 - dark * 80, 124 - dark * 84, 146 - dark * 80], grey * 1.5); c[0] = m[0]; c[1] = m[1]; c[2] = m[2]; }
    const bands = 26, B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    skyC = mk(W, H); { const s = skyC.getContext('2d'), w = skyC.width, h = skyC.height, im = s.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = Math.min(1, y / F / (GY - 20)) ** 1.3 * bands, c = mix(top, bot, Math.min(1, Math.floor(v + B[(y & 3) * 4 + (x & 3)] / 16) / bands)), o = (y * w + x) * 4; im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = 255; } s.putImageData(im, 0, 0); }
    // Esja across the bay: ridges that fall away from the light, snow in the gullies
    const rock = mix(mix([64, 84, 122], bot, .32), [0, 0, 0], dark * .45), cap = mix(mix([255, 255, 255], bot, .22), [20, 28, 70], dark * .6);
    hillC = mk(W + 200, H); { const q = hillC.getContext('2d'); q.scale(F, F); for (let x = 0; x < W + 200; x += .5) {
      const y = 50 + Math.sin(x / 47) * 8 + Math.sin(x / 19 + 2) * 4 + Math.sin(x / 7) * 1.6 + noise(x * 2, 3) * 1.4 - Math.abs(x - W * .5) / 24, t0 = GY - 12 - y, gully = Math.sin(x / 4.6 + Math.sin(x / 13) * 3), line = y * (snow ? .74 : .3);
      for (let j = 0; j < y; j += .5) { const s = gully + Math.sin(j / 5 + x / 9) * .5, k = j / y, white = j < line * (.72 + s * .28) + noise(x * 2, j * 2 | 0) * 3; q.fillStyle = rgb(mix(white ? cap : rock, s > .2 ? [255, 255, 255] : [0, 0, 30], white ? (s > .2 ? .1 : .2) : (s > .2 ? .07 : .2)).map((v, n) => v + (bot[n] - v) * k * .35)); q.fillRect(x, t0 + j, .5, .5); }
    } q.fillStyle = rgb(mix(rock, bot, .45)); q.fillRect(0, GY - 14, W + 200, 16); q.fillStyle = rgb(mix(rock, bot, .75)); for (let i = 0; i < 260; i++) q.fillRect(noise(i, 1) * (W + 200), GY - 14 + noise(i, 2) * 5, 2 + noise(i, 3) * 7, .5); }
    // the old town behind, with the church
    townC = mk(1200, H); { const n = townC.getContext('2d'), P = ['#c8574a', '#e0dccf', '#4f86a8', '#6f9a62', '#d9a640', '#8b8fa3', '#b06a8a'], sh = (c, v = 0) => rgb(mix(hex(c).map((k, i) => (k + v) * amb[i] / 255), bot, .34)); n.scale(F, F); let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, late = [];
      n.fillStyle = sh('#d9d6cf'); const cx = 210, base = GY - 20; for (let j = 0; j < 112; j += .5) { const w = j < 40 ? 15 + (40 - j) ** 1.6 / 8 : j < 88 ? 13 : 13 - (j - 88) / 2, w2 = Math.max(1, Math.round(w * 2) / 2); n.fillStyle = sh('#d9d6cf'); n.fillRect(cx - w2 / 2, base - j, w2, .5); n.fillStyle = sh('#d9d6cf', -34); n.fillRect(cx + w2 * .12, base - j, w2 * .38, .5); } n.fillStyle = sh('#d9d6cf'); n.fillRect(cx - 2, base - 118, 5, 1); n.fillRect(cx, base - 121, 1, 10); for (let k = -24; k <= 24; k += 3) { n.fillStyle = sh('#c4c2bf', k > 0 ? -26 : 0); n.fillRect(cx + k, base - Math.max(8, 86 - Math.abs(k) * 4), 1.5, 90); } late.push([cx - 2, base - 84, 5, 7]);
      for (let x = -6; x < 1200;) { const w = 15 + r() * 15 | 0, hh = 24 + r() * 21 | 0, y = GY - hh, rf = 8 + r() * 6 | 0, c = P[r() * P.length | 0], rc = ['#7e3a34', '#4a4f60', '#39604a', '#5a4a40'][r() * 4 | 0]; n.fillStyle = sh(c); n.fillRect(x, y, w, hh); for (let k = 1.5; k < w; k += 2) { n.fillStyle = sh(c, -12); n.fillRect(x + k, y, .5, hh); } n.fillStyle = sh(c, -40); n.fillRect(x, y, w, 2); n.fillRect(x + w - 1.5, y, 1.5, hh);
        for (let j = 0; j < rf; j += .5) { const u = j * w / 2 / rf; n.fillStyle = snow && j > 1 ? rgb(mix(cap, [0, 0, 40], j % 2 < .5 ? .08 : 0)) : sh(rc, j % 2 < .5 ? -14 : 0); n.fillRect(x - 1.5 + u, y - j, w + 3 - 2 * u, .5); } if (r() < .6) { const q = x + w * (.25 + r() * .4); n.fillStyle = sh('#6b4a42'); n.fillRect(q, y - rf - 2, 3, rf); n.fillStyle = snow ? rgb(cap) : sh('#3a3030'); n.fillRect(q - .5, y - rf - 3, 4, 1); }
        for (let k = 3; k < w - 4; k += 6) for (let q = 5; q < hh; q += 9) { n.fillStyle = sh('#f0ede4'); n.fillRect(x + k - .5, y + q - .5, 4, 5); n.fillStyle = sh('#37435c'); n.fillRect(x + k, y + q, 3, 4); if (r() < .55) late.push([x + k, y + q, 3, 4]); n.fillStyle = sh('#f0ede4'); n.fillRect(x + k + 1.25, y + q, .5, 4); } x += w + (r() < .2 ? 7 : 0); }
      const haze = n.createLinearGradient(0, GY - 70, 0, GY); haze.addColorStop(0, 'rgba(0,0,0,0)'); haze.addColorStop(1, `rgba(${mix(bot, [0, 0, 0], dark * .4).map(Math.round)},.5)`); n.globalCompositeOperation = 'source-atop'; n.fillStyle = haze; n.fillRect(0, GY - 70, 1200, 70); n.globalCompositeOperation = 'source-over'; if (dark > .15) { n.globalAlpha = dark; for (const [x, y, w, h] of late) { n.fillStyle = '#ffcf7a'; n.fillRect(x, y, w, h); n.fillStyle = '#c98a3e'; n.fillRect(x + 1.25, y, .5, h); } n.globalAlpha = 1; } }
    things.forEach(compose); paveC = null;
  }

  // ---- houses and the things between them: painted once, then tinted for the time of day
  const list = data.places.map((gm, i) => ({ gm, h: houseFor(gm, i) })), props = []; let things = list;
  const pen = c => (x, y, a, b, col) => { c.fillStyle = col; c.fillRect(Math.round((x + M) * 2), Math.round((TALL - y - b) * 2), Math.max(1, Math.round(a * 2)), Math.max(1, Math.round(b * 2))); };
  function paint(l, winter) {
    const w = l.h.w + M * 2, c = mk(w, TALL), e = mk(w, TALL), cg = c.getContext('2d'), eg = e.getContext('2d'), R = pen(cg), L = pen(eg), p = { R, L, R2: (...a) => { R(...a); L(...a); } };
    if (winter && l.h.winter) l.h.winter(p); else l.h.draw(p);
    if (l.gm) { const s = l.h.sx, bg = l.h.sign[0], X = (s + M) * 2; R(s - 4, 4, SHOP.w + 8, 3, '#9a99a4');
      weather(c, null); // the shop window and the sign go on afterwards: glass and paint stay clean
      if (l.gm.id !== 'other') { p.R2(s - 2, SHOP.y - 2, SHOP.w + 4, SHOP.h + 4, '#15131c'); if (l.pic) for (const q of [cg, eg]) { q.imageSmoothingQuality = 'high'; const r = l.pic.width / l.pic.height, want = SHOP.w / SHOP.h, sw = r > want ? l.pic.height * want : l.pic.width, sh = r > want ? l.pic.height : l.pic.width / want; q.drawImage(l.pic, (l.pic.width - sw) / 2, (l.pic.height - sh) / 2, sw, sh, X, (TALL - SHOP.y - SHOP.h) * 2, SHOP.w * 2, SHOP.h * 2); } cg.fillStyle = 'rgba(255,255,255,.10)'; for (let j = 0; j < SHOP.h * 2; j++) { cg.fillRect(X + 18 + (SHOP.h * 2 - j) * .5, (TALL - SHOP.y - SHOP.h) * 2 + j, 13, 1); cg.fillRect(X + 38 + (SHOP.h * 2 - j) * .5, (TALL - SHOP.y - SHOP.h) * 2 + j, 4, 1); } cg.fillStyle = 'rgba(0,0,0,.35)'; cg.fillRect(X, (TALL - SHOP.y - SHOP.h) * 2, SHOP.w * 2, 3); }
      p.R2(s - 3, SHOP.signY, SHOP.w + 6, SHOP.signH, bg); p.R2(s - 3, SHOP.signY + SHOP.signH - .5, SHOP.w + 6, .5, shade(bg, 40)); p.R2(s - 3, SHOP.signY, SHOP.w + 6, .5, shade(bg, -40)); for (const q of [6, SHOP.w - 8]) { R(s + q, SHOP.signY + SHOP.signH, 1, 3, '#20242e'); R(s + q - 1.5, SHOP.signY + SHOP.signH + 2, 4, 1.5, '#20242e'); } } else weather(c, null);
    l.base = c; l.em = e;
  }
  function compose(l) {
    if (l.h.winter && l.winter !== snow) { l.winter = snow; paint(l, snow); } if (!l.base) return; const w = l.base.width, h = l.base.height, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(l.base, 0, 0); const d = x.getImageData(0, 0, w, h).data; l.sky = [];
    for (let i = 0; i < w; i++) { let y = 0; while (y < h && d[(y * w + i) * 4 + 3] < 200) y++; if (i % 2 === 0) l.sky.push((h - y) / 2); if (snow && y < h - 70 && !(l.h.winter && snow)) { const k = 6 + Math.round(noise(i >> 2, 5) * 4 + noise(i, 6) * 1.5); x.fillStyle = '#f6f9ff'; x.fillRect(i, y - 2, 1, k); x.fillStyle = '#d5e0f2'; x.fillRect(i, y + k - 4, 1, 2); x.fillStyle = '#aebfdd'; x.fillRect(i, y + k - 2, 1, 1); if (noise(i, 11) > .93) { const n = 3 + noise(i, 12) * 8; x.fillStyle = '#dbe9fb'; x.fillRect(i, y + k - 1, 1, n); } } }
    x.globalCompositeOperation = 'source-atop'; x.globalCompositeOperation = 'multiply'; x.fillStyle = rgb(amb); const mask = document.createElement('canvas'); mask.width = w; mask.height = h; mask.getContext('2d').drawImage(c, 0, 0); x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'destination-in'; x.drawImage(mask, 0, 0); x.globalCompositeOperation = 'source-over'; if (l.gm && l.pic && l.gm.id !== 'other') { const X = (l.h.sx + M) * 2, Y = (TALL - SHOP.y - SHOP.h) * 2; x.drawImage(l.base, X, Y, SHOP.w * 2, SHOP.h * 2, X, Y, SHOP.w * 2, SHOP.h * 2); } l.day = c;
  }

  function size() {
    if (!on) return; const keep = width ? sc.scrollLeft / S : 0, small = innerWidth < 641;
    S = Math.max(2, clamp(Math.floor(innerHeight / 205), 2, 6) + (opt.far || 0)); W = Math.ceil(innerWidth / S); H = Math.ceil(innerHeight / S); ROAD = Math.ceil((small ? 168 : 128) / S); GY = H - ROAD - 11; cv.width = W * F; cv.height = H * F;
    let x = Math.max(16, small ? (W - 98) / 2 : 22); slide.innerHTML = ''; props.length = 0; const GAP = small ? 26 : 30;
    list.forEach((l, i) => {
      l.x = Math.round(x); x += l.h.w + GAP; const P = PROPS[i % 2 ? 0 : 1 + (i / 2) % (PROPS.length - 1)]; props.push({ h: P, x: Math.round(l.x + l.h.w + GAP / 2 - P.w / 2), base: null });
      const a = document.createElement('div'); a.innerHTML = l.gm.path ? `<a ${link(l.gm)}></a>` : '<button type="button" data-other></button>'; const el = a.firstChild, px = v => v * S + 'px', top = 118; el.classList.add('lot'); el.draggable = false; el.setAttribute('aria-label', `${l.gm.name}. ${l.gm.text}`);
      el.style.cssText = `left:${px(l.x)};top:${px(GY - top)};width:${px(l.h.w)};height:${px(top)};position:absolute`;
      el.innerHTML = `<span class="sign" style="left:${px(l.h.sx - 3)};top:${px(top - SHOP.signY - SHOP.signH)};width:${px(SHOP.w + 6)};height:${px(SHOP.signH)};font-size:${px(l.gm.name.length > 13 ? Math.max(6, 125 / l.gm.name.length) : 11)};color:${l.h.sign[1]}">${esc(l.gm.name)}</span>` + (l.pic && l.gm.id !== 'other' ? `<img alt="" src="${esc(l.gm.thumb)}" style="left:${px(l.h.sx)};top:${px(top - SHOP.y - SHOP.h)};width:${px(SHOP.w)};height:${px(SHOP.h)}">` : '');
      el.onpointerenter = e => { if (e.pointerType === 'mouse') { hover = i; pick(i); } }; el.onpointerleave = () => { hover = -1; }; el.onfocus = () => { if (el.matches(':focus-visible')) { pick(i); centre(i); } };
      // a swipe is not a press, and on a phone the first press only walks over to the house
      el.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } else if (touch && active !== i) { e.preventDefault(); e.stopPropagation(); pick(i); centre(i); } }); slide.append(el); l.el = el;
    });
    props.forEach(p => paint(p, p.winter = snow)); things = [...list, ...props]; width = x + (small ? (W - 104) / 2 - GAP : 6); lots.style.width = Math.max(width, W) * S + 'px'; $('#road').style.height = ROAD * S + 'px'; catEl.style.cssText = `width:${24 * S}px;height:${16 * S}px;bottom:${(ROAD + 1) * S}px`; sc.scrollLeft = keep * S; light(); pick(active, true);
  }
  function pick(i, force) { if (i === active && !force) return; active = i; const l = list[i].gm; list.forEach((q, k) => q.el.classList.toggle('on', k === i)); $('#road h2').textContent = l.name; $('#road p').textContent = l.text; go.textContent = !l.path ? 'Look inside' : l.id === 'studio' ? 'Open' : 'Play'; go.href = l.path || '#'; }
  const centre = i => { const l = list[i]; sc.scrollTo({ left: (l.x + l.h.w / 2 - W / 2) * S, behavior: calm ? 'auto' : 'smooth' }); };
  go.addEventListener('click', e => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); Styles.open(list[active].gm); });

  // ---- getting about: wheel, drag, swipe, arrow keys
  let down = null, moved = false, touch = false;
  sc.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { sc.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  sc.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; moved = false; if (!touch && e.button === 0) down = { x: e.clientX, s: sc.scrollLeft }; });
  addEventListener('pointermove', e => { mouse = { x: e.clientX, y: e.clientY, seen: e.pointerType === 'mouse' }; if (down) { const d = e.clientX - down.x; if (Math.abs(d) > 6) { moved = true; sc.classList.add('drag'); } if (moved) sc.scrollLeft = down.s - d; } });
  addEventListener('pointerup', () => { down = null; sc.classList.remove('drag'); });
  sc.addEventListener('scroll', () => { say.hidden = true; if (hover < 0) { const m = sc.scrollLeft / S + W / 2, end = sc.scrollLeft < 4 ? 0 : sc.scrollLeft + innerWidth > sc.scrollWidth - 4 ? list.length - 1 : -1; let b = 0; list.forEach((l, i) => { if (Math.abs(l.x + l.h.w / 2 - m) < Math.abs(list[b].x + list[b].h.w / 2 - m)) b = i; }); pick(end >= 0 ? end : b); } });
  sc.addEventListener('click', e => { if (!moved && !e.target.closest('.lot') && e.clientY < GY * S) rocket(e.clientX / S, e.clientY / S); });
  addEventListener('keydown', e => { if (!on || !Styles.free(e)) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const i = clamp(active + d, 0, list.length - 1); hover = -1; list[i].el.focus({ preventScroll: true, focusVisible: true }); pick(i); centre(i); } });

  // ---- the cat is brandóttur, so the cat has the jokes
  const jokes = data.jokes.length ? data.jokes : ['...'], first = { x: 60, dir: 1, step: 0, joke: 0, go: false, lag: 0 }, cat = first;
  catEl.onclick = () => { say.textContent = jokes[cat.joke++ % jokes.length]; say.hidden = false; placeSay(); clearTimeout(cat.t); cat.t = setTimeout(() => say.hidden = true, 9000); };
  function placeSay() { const x = (cat.x + 8) * S - sc.scrollLeft, w = say.offsetWidth, l = clamp(x - w / 2, 8, innerWidth - w - 8); say.style.left = l + 'px'; say.style.bottom = (ROAD + 19) * S + 10 + 'px'; say.style.setProperty('--tip', clamp(x - l, 12, w - 20) + 'px'); }
  // its coats: the fur, darker, lighter, the stripes, and the white bits
  const COATS = { '#c98a4b': ['#a86d35', '#e0a869', '#5e3a20', '#f6efe2'], '#33313c': ['#22202a', '#4a4756', '#1a1820', '#33313c'], '#efe9dd': ['#cfc8ba', '#ffffff', '#d8b48a', '#ffffff'], '#8b93a3': ['#6d7484', '#aab2c2', '#4d5361', '#f2f4f8'], '#f08a2c': ['#cc6a14', '#ffb061', '#b4540c', '#fff3e0'], '#ff8ac4': ['#e0609e', '#ffb9dd', '#c93a7c', '#fff'] };
  // the others trail after the first one, each with its own coat and its own idea of where to sit
  const gang = Array.from({ length: 11 }, (_, i) => ({ x: -30 - i * 30, dir: 1, step: i, go: false, lag: (i % 2 ? 1 : -1) * (24 + i * 15), coat: Object.keys(COATS)[(i + 1) % 6] }));
  function drawCat(dt, t, off, cat = first) {
    const l = list[active], want = (mouse.seen ? sc.scrollLeft / S + mouse.x / S - 8 : l.x + l.h.w - 26) + cat.lag, d = want - cat.x, far = Math.abs(d); if (!say.hidden && cat === first) cat.go = false; else if (far > 26) cat.go = true; else if (far < 4) cat.go = false;
    if (cat.go) { const v = (far > 130 ? 130 : 38) * dt; cat.dir = Math.sign(d); cat.x += Math.sign(d) * Math.min(v, far); cat.step += v / 3; }
    const x0 = Math.round((cat.x - off) * 2) / 2, y0 = GY + 9, A = c => rgb(hex(c).map((v, i) => v * (amb[i] / 255 * .8 + .2))), q = (x, y, w, h, c) => { g.fillStyle = A(c); g.fillRect(x0 + (cat.dir > 0 ? x : 18 - x - w), y0 - y - h, w, h); }, o = COATS[cat.coat || opt.cat] ? cat.coat || opt.cat : '#c98a4b', [lo, hi, s, wh] = COATS[o];
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x0 + 2, y0 - .5, 14, 1); const oval = (x, y, rx, ry, c) => { for (let j = -ry; j < ry; j += .5) { const k = Math.round(Math.sqrt(1 - (j + .25) ** 2 / ry / ry) * rx * 2) / 2; if (k > 0) q(x - k, y + j, k * 2, .5, j > ry * .45 ? hi : j < -ry * .4 ? lo : c); } };
    let hx = 14, hy = 8.5; if (cat.go) { const p = cat.step, leg = (x, f) => { const u = Math.sin(p + f); q(x + u * 1.5, 0, 1.5, 3.5 + Math.max(0, -u) * .5, u > 0 ? o : lo); q(x + u * 1.5, 0, 2, .5, wh); }; leg(4, 0); leg(11, Math.PI); leg(5.5, Math.PI); leg(12.5, 0); oval(8.5, 5.5, 5.5, 2.5, o); for (const k of [5, 7, 9, 11]) q(k, 5.5, .5, 2.5, s); q(5, 3, 7, .5, wh); for (let i = 0; i < 9; i++) q(3.5 - i * .35 + Math.sin(i / 3 + t * 5) * .6, 6.5 + i * .5, 1.5, 1, i % 3 ? o : s); }
    else { hx = 12.5; hy = 9.5; oval(8.5, 3, 4, 3, o); oval(10, 5, 2.8, 3.6, o); for (const [x, y] of [[6, 4], [7.5, 5], [6.5, 2], [9, 6.5]]) q(x, y, 2, .5, s); q(10.5, 0, 2, 4, o); q(10.5, 0, 2.5, .5, wh); q(11.5, 3, 1.5, 3, wh); const u = Math.sin(t * 2); for (let i = 0; i < 9; i++) q(5 - i * .55, .2 + (i > 5 ? Math.max(0, u) * (i - 5) * .6 : 0), 1.5, 1, i % 3 ? o : s); }
    oval(hx, hy, 3.5, 2.8, o); for (const k of [-2.5, 1.5]) { q(hx + k, hy + 2, 1.5, 1.5, o); q(hx + k + (k < 0 ? 0 : .5), hy + 3.5, 1, .5, o); } q(hx - .5, hy + 1.5, .5, 1, s); q(hx + .5, hy + 1.5, .5, 1, s); q(hx - 1.5, hy + 1.5, .5, .5, s); q(hx + 1, hy - 2, 2.5, 1.5, wh); q(hx + 2.5, hy - .8, .5, .5, '#e88'); if (t % 4 > .15) { g.fillStyle = '#baf25a'; for (const k of [.5, 2.5]) g.fillRect(x0 + (cat.dir > 0 ? hx + k : 18 - hx - k - .5), y0 - hy - 1, .5, 1); }
    if (cat === first) catEl.style.transform = `translateX(${(x0 - 3) * S}px)`; if (!say.hidden && cat === first) placeSay();
  }

  // ---- fireworks: press the sky. Around New Year the neighbours join in.
  let sparks = [], rockets = [], flash = 0; const FC = ['#ff6fb1', '#ffd24a', '#7cf2b0', '#7cc9ff', '#ff8a4a', '#e6d4ff'], rocket = (x, y) => rockets.push({ x, y: GY - 20, ty: y, c: FC[Math.random() * 6 | 0] });
  function drawFire(dt) {
    rockets = rockets.filter(r => { r.y -= 170 * dt; g.fillStyle = '#ffe9a8'; g.fillRect(r.x, r.y, .5, 4); if (r.y > r.ty) return true; flash = 1; const two = FC[Math.random() * 6 | 0]; for (let i = 0; i < 130; i++) { const a = Math.random() * 6.283, v = (i % 3 ? 46 : 26) * (.82 + Math.random() * .25); sparks.push({ x: r.x, y: r.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: i % 3 ? r.c : two }); } return false; });
    sparks = sparks.filter(s => { s.vx *= 1 - 1.6 * dt; s.vy = s.vy * (1 - 1.6 * dt) + 16 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt * .62; if (s.l < .3 && Math.random() < .4) return s.l > 0; g.fillStyle = s.l > .8 ? '#fff' : s.c; g.fillRect(s.x, s.y, s.l > .5 ? 1 : .5, s.l > .5 ? 1 : .5); g.globalAlpha = .4; g.fillRect(s.x - s.vx * .04, s.y - s.vy * .04, .5, .5); g.fillRect(s.x - s.vx * .07, s.y - s.vy * .07, .5, .5); g.globalAlpha = 1; return s.l > 0; });
  }

  // ---- the Ó hangs in the sky and watches. It drifts along to wherever the roofs leave most room.
  let ox = 0, goal = 0, ot = 0;
  const roomAt = (x, R, off) => { let m = 0; for (const l of list) { const X = l.x - off - M; if (!l.sky || X > x + R || X + l.sky.length < x - R) continue; for (let i = Math.max(0, Math.round(x - R - X)); i < Math.min(l.sky.length, x + R - X); i += 2) m = Math.max(m, l.sky[i]); } return m; };
  function drawO(t) {
    const R = clamp(Math.round(H * .095), 15, 23), off = sc.scrollLeft / S; if (!(ot++ % 8)) { let best = 1e9; const now = goal || W * .4; for (let x = W * .24; x < W * .76; x += 5) { const c = roomAt(x, R, off) + Math.abs(x - now) * .12; if (c < best) { best = c; goal = x; } } if (!ox || calm) ox = goal; } ox += (goal - ox) * .06;
    const x = Math.round(ox * 2) / 2, y = Math.round((innerWidth < 641 ? 62 : 74) / S + R * 1.75 + 2), n = dark > .5, P = n ? ['#ff9dcb', '#ffc4e0', '#d9649f', '#c2508b'] : ['#ff6fb1', '#ffa3cf', '#e04a90', '#c93a7c'];
    if (dark > .1) { const q = g.createRadialGradient(x, y, R * .6, x, y, R * 3.4); q.addColorStop(0, `rgba(255,150,205,${.34 * dark})`); q.addColorStop(1, 'rgba(255,150,205,0)'); g.fillStyle = q; g.fillRect(x - R * 4, y - R * 4, R * 8, R * 8); }
    const disc = (r, c, dx = 0, dy = 0) => { g.fillStyle = c; for (let j = -r; j < r; j += .5) { const k = Math.round(Math.sqrt(Math.max(0, r * r - (j + .25) ** 2)) * 2) / 2; if (k) g.fillRect(x + dx - k, y + dy + j, k * 2, .5); } }, ir = Math.round(R * .46);
    disc(R, P[3]); disc(R - .5, P[2]); disc(R - 2, P[0], -1, -1); g.fillStyle = P[1]; for (let a = 3.5; a < 4.6; a += .02) g.fillRect(Math.round((x + Math.cos(a) * R * .76) * 2) / 2, Math.round((y + Math.sin(a) * R * .76) * 2) / 2, 2, 2); disc(ir + 1, P[2]); disc(ir, n ? '#1a2048' : '#fffaf0');
    for (let i = 0; i < R * .8; i += .5) { g.fillStyle = P[0]; g.fillRect(x - 1 + i, y - R - 3 - Math.round(i * 1.24) / 2, 4.5, 4.5); } g.fillStyle = P[1]; for (let i = 0; i < R * .5; i += .5) g.fillRect(x + 1 + i, y - R - 2 - Math.round(i * 1.24) / 2, 1, 1);
    const dx = mouse.x / S - x, dy = mouse.y / S - y, d = Math.hypot(dx, dy) || 1, m = Math.min(2.5, d / 30), ex = Math.round(dx / d * m * 2) / 2, ey = Math.round(dy / d * m * 2) / 2, shut = !calm && t % 5.3 < .13, eh = Math.round(ir * .8); for (const k of [-1, 1]) { const px = x + ex + k * ir * .4 - 1.5; g.fillStyle = n ? '#fff' : '#1d1a2b'; if (shut) { g.fillRect(px, y + ey, 3, .5); continue; } g.fillRect(px + .5, y + ey - eh / 2, 2, eh); g.fillRect(px, y + ey - eh / 2 + .5, 3, eh - 1); g.fillStyle = n ? '#1a2048' : '#fff'; g.fillRect(px + 1 + Math.sign(ex) * .5, y + ey - eh / 2 + 1.5, 1, 1.5); }
  }

  const stars = Array.from({ length: 190 }, () => [Math.random(), Math.random() ** 1.4, Math.random()]), flakes = Array.from({ length: 900 }, () => [Math.random() * 999, Math.random() * 999, .5 + Math.random()]);
  function aurora(t) {
    const a = Math.min(1.9, (dark - (opt.aurora > 1 ? .3 : .7)) / .3 * (rain ? 0 : 1) * opt.aurora); if (a <= 0) return;
    for (let x = 0; x < W; x += 1) for (let k = 0; k < 2; k++) { const u = x / 42 + k * 3 + t * .06, y = H * (.2 + k * .1) + Math.sin(u) * 15 + Math.sin(u * 2.3 + t * .11) * 7, s = (.5 + .5 * Math.sin(x / 5.3 + Math.sin(u * 3) * 4 + t * .7)) * (.5 + .5 * Math.sin(x / 31 - t * .17 + k * 2)), h = 24 + s * 34, al = Math.min(1, a * (.1 + s * .36)); g.globalAlpha = al; g.fillStyle = k ? '#58f0c0' : '#5cf29a'; g.fillRect(x, y, 1, 9); g.globalAlpha = al * .6; g.fillRect(x, y - h * .4, 1, h * .4); g.globalAlpha = al * .4; g.fillStyle = '#8a7af0'; g.fillRect(x, y - h, 1, h * .6); } g.globalAlpha = 1;
  }

  // ---- the ground
  let paveC = null;
  function pavement() { const c = mk(280, 12), q = c.getContext('2d'); q.scale(F, F); const base = snow ? [226, 234, 248] : [158, 156, 166], T = (k, v) => rgb(k.map((n, i) => (n + v) * amb[i] / 255)); for (let x = 0; x < 280; x += .5) for (let y = 0; y < 11; y += .5) { const row = y < 4.5 ? 0 : 1, slab = Math.floor((x + row * 7) / 14), joint = (x + row * 7) % 14 < .5 || y === 4.5, kerb = y >= 9, n = noise(x * 2, y * 2 + 40), v = kerb ? (y < 9.5 ? 16 : -44) : joint ? -32 : (noise(slab, row + 9) - .5) * 20 + (n - .5) * 10 - Math.max(0, 2.5 - y) * 14; q.fillStyle = T(base, snow && !kerb ? v * .45 : v); q.fillRect(x, y, .5, .5); } return c; }

  let last = 0, tick = 0, seen = -1;
  function frame(ms) {
    if (!on) return; raf = requestAnimationFrame(frame); if (ms - last < 30 && seen === sc.scrollLeft) return; seen = sc.scrollLeft; const dt = Math.min(.06, (ms - last) / 1000); last = ms; const t = calm ? 1 : ms / 1000, off = Math.round(seen / S * 2) / 2, img = (c, x, y) => g.drawImage(c, x, y, c.width / F, c.height / F);
    slide.style.transform = `translateX(${-off * S}px)`; // the names and pictures move in the same step as the drawing, never by themselves
    if (follow && (tick += dt) > 20) { tick = 0; const d = new Date(), m = d.getUTCHours() * 60 + d.getUTCMinutes(); if (m !== min) { min = m; light(); } } g.setTransform(F, 0, 0, F, 0, 0); g.imageSmoothingEnabled = false; img(skyC, 0, 0);
    if (dark > .5 && !rain) for (const [x, y, k] of stars) { g.globalAlpha = (dark - .5) * 2 * (.35 + .65 * Math.abs(Math.sin(k * 9 + t * k))); g.fillStyle = '#fff'; const z = k > .85 ? 1 : .5; g.fillRect(x * W, y * GY * .8, z, z); } g.globalAlpha = 1;
    aurora(t); if (opt.moon) drawO(t); img(hillC, -(off * .05 % 200), 0); drawFire(calm ? .03 : dt); const ty = Math.round(off * .6) / 2 % 1200; img(townC, -ty, 0); if (ty + W > 1200) img(townC, 1200 - ty, 0);
    const T = c => rgb(c.map((v, i) => v * amb[i] / 255)); g.fillStyle = T(snow ? [205, 216, 236] : [112, 132, 82]); g.fillRect(0, GY - 5, W, 6); g.fillStyle = T(snow ? [180, 194, 222] : [84, 104, 62]); g.fillRect(0, GY - 1, W, 2); if (!paveC) paveC = pavement(); for (let x = -(off % 280); x < W; x += 280) img(paveC, x, GY);
    g.fillStyle = dark > .5 ? '#171826' : '#2c2c37'; g.fillRect(0, GY + 11, W, H);
    for (const l of things) {
      const i = l.gm ? list.indexOf(l) : -1, X = l.x - off; l.glow = (l.glow || 0) + ((i === active && i >= 0 ? 1 : 0) - (l.glow || 0)) * .2; if (!l.day || X + l.h.w + 260 < 0 || X > W + 260) continue;
      if (X + l.h.w + M > 0 && X - M < W) { g.fillStyle = 'rgba(0,0,10,.2)'; g.fillRect(X + 1, GY, l.h.w + 2, 1); g.fillStyle = 'rgba(0,0,10,.1)'; g.fillRect(X + 2, GY + 1, l.h.w + 3, 1); img(l.day, X - M, GY - TALL); const a = clamp(dark * (.72 + l.glow * .28), 0, 1); if (a > .01) { g.globalAlpha = a; img(l.em, X - M, GY - TALL); g.globalAlpha = 1; }
        if (dark > .1 && l.gm) { const cx = X + l.h.sx + 32, q = g.createLinearGradient(0, GY, 0, GY + 13); q.addColorStop(0, `rgba(255,214,140,${dark * (.26 + l.glow * .4)})`); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; for (let j = 0; j < 13; j += .5) g.fillRect(cx - 32 - j, GY + j, 64 + j * 2, .5); } }
      const d = { ctx: g, dark, x: v => X + v, y: v => GY - v, box: (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round((X + x) * 2) / 2, Math.round((GY - y - h) * 2) / 2, Math.max(.5, Math.round(w * 2) / 2), Math.max(.5, Math.round(h * 2) / 2)); }, glow: (x, y, r, c, k = .38) => { if (dark < .1) return; const q = g.createRadialGradient(X + x, GY - y, 0, X + x, GY - y, r); q.addColorStop(0, `rgba(${c},${k * dark})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(X + x - r, GY - y - r, r * 2, r * 2); }, line: (a, b, c, x0, x1, y0, y1) => { const n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) * 2); g.fillStyle = c; for (let k = 0; k < n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; if (x > x0 && x < x1 && y > y0 && y < y1) g.fillRect(Math.round((X + x) * 2) / 2, Math.round((GY - y) * 2) / 2, .5, .5); } } };
      if (l.h.lamp) { const [x, y] = l.h.lamp; d.glow(x, y, 44, '255,224,160', .55); if (dark > .1) { const q = g.createRadialGradient(X + x, GY + 4, 0, X + x, GY + 4, 34); q.addColorStop(0, `rgba(255,220,150,${.34 * dark})`); q.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = q; g.fillRect(X + x - 34, GY, 68, 13); } }
      if (l.h.live) l.h.live(d, t, min); if (l.h.smoke) { const [sx, sy, c] = l.h.smoke; for (let k = 0; k < 9; k++) { const a = (t * .16 + k / 9) % 1, r = 1.5 + a * 6; g.globalAlpha = (1 - a) * .4; d.box(sx + a * 18 + Math.sin(a * 6 + k) * 3 - r, sy + a * 36, r * 2, r * 1.5, c); d.box(sx + a * 18 + Math.sin(a * 6 + k) * 3 - r * .6, sy + a * 36 + r * .8, r * 1.2, r, c); } g.globalAlpha = 1; }
    }
    for (let i = opt.cats - 2; i >= 0; i--) drawCat(calm ? .03 : dt, t + i * .7, off, gang[i]); drawCat(calm ? .03 : dt, t, off);
    // the wet road holds the street upside down, broken up by ripples
    { const y0 = GY + 11, n = Math.min(ROAD, 46); g.globalAlpha = .34; for (let j = 0; j < n; j += 1) { const from = y0 - 1 - j * 2.1, dx = Math.round(Math.sin(j * .9 + t * 1.6) * (1 + j * .06) * 2) / 2; if (from < 0) break; g.globalAlpha = (rain ? .5 : .32) * (1 - j / n * .75); g.drawImage(cv, 0, from * F, cv.width, F, dx, y0 + j, W, 1); } g.globalAlpha = 1; g.fillStyle = dark > .5 ? 'rgba(12,13,26,.42)' : 'rgba(34,34,44,.5)'; g.fillRect(0, y0, W, ROAD); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, y0, W, 1); }
    if (snow) { g.fillStyle = T([212, 222, 242]); for (let x = -(off % 90); x < W + 2; x += .5) { const k = 1 + noise(Math.round((x + off) * 2) >> 2, 21) * 2.5; g.fillRect(x, GY + 11, .5, k); } }
    if (snow) { g.fillStyle = dark > .5 ? '#dfe8ff' : '#fff'; for (let i = 0; i < opt.much; i++) { const f = flakes[i]; const x = ((f[0] + Math.sin(t * .8 + f[1]) * 6 + t * 5 * f[2] - off * f[2] * .7) % W + W) % W, y = (f[1] + t * 15 * f[2]) % (GY + 9), z = f[2] > 1.3 ? 1.5 : f[2] > .9 ? 1 : .5; g.fillRect(Math.round(x * 2) / 2, Math.round(y * 2) / 2, z, z); } }
    if (rain) { g.fillStyle = dark > .5 ? '#8fa6d8' : '#dbe8f4'; g.globalAlpha = .5; for (let i = 0; i < opt.much; i++) { const f = flakes[i], y = (f[1] + t * 190 * f[2]) % (GY + 9), x = ((f[0] - t * 34 * f[2] - off * f[2] * .5) % W + W) % W; g.fillRect(x, y, .5, 4); g.fillRect(x - .5, y + 4, .5, 3); } for (let i = 0; i < 14; i++) { const p = (t * 1.7 + i * .37) % 1, x = noise(i, Math.floor(t * 1.7 + i * .37)) * W; g.globalAlpha = (1 - p) * .5; g.fillRect(x - p * 4, GY + 14 + noise(i, 4) * (ROAD - 8), p * 8, .5); } g.globalAlpha = 1; }
    if (flash > 0) { g.globalAlpha = flash * .1; g.fillStyle = '#ffe2f0'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; flash -= dt * 3; }
    const n = new Date(), ny = (n.getMonth() === 11 && n.getDate() > 29) || (n.getMonth() === 0 && n.getDate() < 7); if (ny && !calm && dark > .6 && Math.random() < dt * .3) rocket(Math.random() * W, H * (.1 + Math.random() * .3));
  }

  function extra(n) { const was = opt; opt = Object.assign({}, opt, n); if (ready && on && was.far !== opt.far) size(); }
  const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], clock = m => String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  const loaded = Promise.all(list.map(async l => { if (l.gm.thumb) l.pic = await Styles.picture(l.gm.thumb); paint(l); })).then(() => { ready = true; }); addEventListener('resize', () => { if (ready) size(); });
  return {
    async on() { on = true; await loaded; if (!on) return; size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }, off() { on = false; },
    set(o) { follow = o.now; const d = new Date(); min = follow ? d.getUTCHours() * 60 + d.getUTCMinutes() : o.time; month = follow ? d.getUTCMonth() : o.month; snow = o.weather === 'snow' || (o.weather === 'season' && (month > 9 || month < 3)); rain = o.weather === 'rain'; extra(o); if (ready && on && skyC) light(); },
    controls: [
      { k: 'now', label: 'Same time as Reykjavík', type: 'toggle', def: true, p: .1 },
      { k: 'time', label: 'Time', type: 'range', min: 0, max: 1439, def: 1260, fmt: clock, also: { now: false }, live: () => min },
      { k: 'month', label: 'Month', type: 'range', min: 0, max: 11, def: 0, fmt: m => MN[m], also: { now: false }, live: () => month },
      { k: 'weather', label: 'Weather', type: 'pick', def: 'season', opts: [['season', 'By season', Styles.icon('M5 5h14v15H5zM5 10h14M9 3v4M15 3v4')], ['clear', 'Clear', Styles.icon('M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.500M17.5 17.500L19 19M19 5l-1.5 1.500M6.5 17.500L5 19')], ['snow', 'Snow', Styles.icon('M12 2v20M3.5 7l17 10M20.5 7l-17 10M9 4l3 3 3-3M9 20l3-3 3 3')], ['rain', 'Rain', Styles.icon('M7 14a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.500A3.5 3.5 0 0 1 17 14zM8 17l-1 4M12.5 17l-1 4M17 17l-1 4')]] },
      { k: 'much', label: 'How much falls', type: 'pick', def: 170, opts: [[60, 'A little', Styles.icon('M8 8v.1M16 15v.1')], [170, 'Normal', Styles.icon('M6 6v.1M13 9v.1M19 6v.1M8 15v.1M16 17v.1')], [900, 'Far too much', Styles.icon('M4 4v.1M9 6v.1M14 4v.1M19 6v.1M6 11v.1M11 12v.1M17 11v.1M4 17v.1M9 18v.1M14 17v.1M20 18v.1')]] },
      { k: 'aurora', label: 'Northern lights', type: 'pick', def: 1, opts: [[0, 'None', Styles.icon('M5 12h14')], [1, 'Normal', Styles.icon('M3 18c3-8 6 0 9-8s6 0 9-6')], [2, 'Wild', Styles.icon('M3 20c3-8 6 0 9-8s6 0 9-6M3 13c3-8 6 0 9-8s6 0 9-3M6 21v-4M12 14V8M18 9V4')]] },
      { k: 'cat', label: 'The cat', type: 'colour', def: '#c98a4b', opts: Object.keys(COATS) },
      { k: 'cats', label: 'Cats', type: 'pick', def: 1, opts: [1, 3, 12].map((n, i) => [n, ['One', 'Three', 'A dozen'][i], `<i class="v-loud">${n}</i>`]) },
      { k: 'far', label: 'How close', type: 'pick', def: 0, opts: [[0, 'Normal', Styles.icon('M5 20V10l7-6 7 6v10z')], [-1, 'Further away', Styles.icon('M2 19v-6l4-4 4 4v6zM14 19v-6l4-4 4 4v6z')]] },
      { k: 'moon', label: 'The Ó in the sky', type: 'toggle', def: true, p: .9 }
    ]
  };
});
