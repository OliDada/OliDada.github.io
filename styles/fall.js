// Down the Ó. You fall through the hole in the logo into a game's picture, and through something round in that
// picture into the next one. The holes are in styles/games.json. Everything is drawn by one small WebGL shader, so a
// frame costs the graphics card a few textured rectangles and the processor next to nothing.
Styles.add('fall', (root, data) => {
  root.innerHTML = `<canvas aria-hidden="true"></canvas>${Styles.nav}<div id="fallText" aria-live="polite"><h2></h2><p></p><a href="#">Play</a></div>`;
  const $ = s => root.querySelector(s), cv = $('canvas'), gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' }), text = $('#fallText'), calm = Styles.calm;
  if (!gl) throw new Error('no WebGL 2');
  const TOP = { top: true, name: 'Games and stuff', text: 'Scroll, swipe or press the hole to fall in.' }, games = data.places.filter(x => x.path);
  let pending = [];
  // pictures are decoded away from the page's own thread, and handed to the graphics card one per frame
  for (const x of games) Styles.picture(x.scene ? '/' + x.scene : x.thumb).then(async i => { if (!i) return; try { await i.decode(); } catch (e) { } let b = i; if (/\.svg/.test(i.src)) { b = document.createElement('canvas'); b.width = 1280; b.height = Math.round(1280 * i.height / i.width) || 800; b.getContext('2d').drawImage(i, 0, 0, b.width, b.height); } else try { b = await createImageBitmap(i); } catch (e) { } pending.push([x, b]); });
  let w = 0, h = 0, D = 1, on = false, z = 0, want = 0, idle = 0, dir = 1, mouse = [0, 0], levels = [], shown = null, o = {}, raf = 0, held = null, hole = [0, 0, 0];
  const mod = (a, n) => ((a % n) + n) % n, clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v));
  const holeOf = l => l.top ? [.5, .5, .2] : l.hole || [.5, .45, .1], size = l => l.top ? [1.6, 1] : l.img ? [l.img.width / l.img.height, 1] : [1.6, 1];
  function order() { const a = games.slice(); if (o.order === 'mixed') { let s = o.seed || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } } levels = [TOP, ...a]; }
  let fine = 1, slow = 0;   // fine drops below 1 on a computer that cannot keep up
  function resize() { w = innerWidth; h = innerHeight; D = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.2e6 / (w * h))) * fine; cv.width = Math.round(w * D); cv.height = Math.round(h * D); gl.viewport(0, 0, cv.width, cv.height); }
  // Picture l so that it exactly covers the rectangle x0..x1, y0..y1, with its hole well inside. Returns scale and corner.
  function cover(l, x0, y0, x1, y1) {
    const [a] = size(l), rw = x1 - x0, rh = y1 - y0, [fx, fy, fr] = holeOf(l);
    if (l.top) { const S = Math.min(rh, rw * 1.35) * 1.02; return [S, (x0 + x1) / 2 - S * a / 2, (y0 + y1) / 2 - S * (h > w ? .56 : .5)]; }
    const S = Math.max(rw / a, rh), W = S * a, m = Math.min(fr * S * 1.5 + rw * .05, rw * .45), n = Math.min(fr * S * 1.5 + rh * .05, rh * .45);
    let cx = W / 2, cy = S / 2; const hx = fx * W, hy = fy * S; cx = clamp(clamp(cx, hx + m - rw / 2, hx - m + rw / 2), rw / 2, W - rw / 2); cy = clamp(clamp(cy, hy + n - rh / 2, hy - n + rh / 2), rh / 2, S - rh / 2);
    return [S, (x0 + x1) / 2 - cx, (y0 + y1) / 2 - cy];
  }
  // ---------- drawing. One shader, four things: 0 a picture, 1 the wall at the top, 2 the edge of a hole, 3 the logo and its eyes
  const VS = `#version 300 es
  void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`, FS = `#version 300 es
  precision highp float; out vec4 O;
  uniform int mode, n, paint; uniform float rim; uniform vec3 clip[6]; uniform vec2 res, turn, mouse; uniform vec4 pic; uniform vec3 hole, col, pivot; uniform float D, a, pulse, shut; uniform sampler2D tex;
  const vec3 INK = vec3(.114, .102, .169);
  float disc(float d) { return clamp(.5 - d * D, 0., 1.); }
  float cap(vec2 p, vec2 s, vec2 e, float w) { p -= s; e -= s; return length(p - e * clamp(dot(p, e) / dot(e, e), 0., 1.)) - w; }
  float bow(vec2 p, float R, float s, float e, float w) { float m = (s + e) * .5, k = (e - s) * .5; p = mat2(cos(m), -sin(m), sin(m), cos(m)) * p; p.y = abs(p.y); return (atan(p.y, p.x) < k ? abs(length(p) - R) : length(p - R * vec2(cos(k), sin(k)))) - w; }
  void over(inout vec4 c, vec3 k, float f) { c = vec4(k * f, f) + c * (1. - f); }
  void main() {
    vec2 p = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / D; float keep = 1.; for (int i = 0; i < n; i++) keep *= disc(length(p - clip[i].xy) - clip[i].z); if (keep <= 0.) discard;
    vec4 c = vec4(0.);
    if (mode < 2) {
      vec2 q = p - pivot.xy; q = pivot.xy + vec2(turn.x * q.x + turn.y * q.y, turn.x * q.y - turn.y * q.x);
      if (mode == 0) c = vec4(texture(tex, (q - pic.xy) / pic.zw).rgb, 1.);
      else { float S = pic.w, d = length(q - pic.xy - vec2(.8, .5) * S) - .48 * S, s = S * .2, f = d / s; float b = d < -1. || s < 4. ? 0. : clamp((.25 - abs(fract(f) - .25)) * s * D + .5, 0., 1.); if (paint == 1) b = step(.5, fract(atan(p.y - pic.y - .5 * S, p.x - pic.x - .8 * S) / 6.28318 * 14.)); else if (paint == 2) { vec2 k = floor((p - pic.xy) / (S * .11)); b = mod(k.x + k.y, 2.); } else if (paint == 3) b = 0.; b *= clamp(d * D + .5, 0., 1.); c = vec4(col * (1. - .055 * b), 1.); }
    } else {
      float r = hole.z; vec2 q = p - hole.xy; float d = length(q);
      if (mode == 2) {
        if (d < r + 1.) over(c, vec3(0.), .55 * smoothstep(.72, 1., d / r) * disc(d - r));
        float w = col.r < 0. ? max(1., r * .025) : max(1.5, r * .045 * rim); over(c, col.r < 0. ? vec3(1.) : col, disc(abs(d - r - w * .5) - w * .5) * (col.r < 0. ? .55 : 1.));
        if (pulse >= 0.) over(c, vec3(1.), disc(abs(d - r - 4. - pulse * 26.) - 1.) * (1. - pulse) * .7);
      } else {
        over(c, col, max(disc(d - r * 1.5) * disc(r - d), disc(cap(q, vec2(.05, -1.86) * r, vec2(.66, -2.27) * r, r * .2))));
        over(c, vec3(0.), .14 * disc(bow(q, r * 1.38, .3, 2.2, r * .075))); over(c, vec3(1.), .6 * disc(bow(q, r * 1.28, 3.5, 4.4, r * .05))); over(c, vec3(1.), .6 * disc(cap(q, vec2(.08, -1.96) * r, vec2(.36, -2.15) * r, r * .035)));
        if (a > 0.) { vec2 m = mouse - hole.xy; float k = min(r * .2, length(m) * .1); vec2 t = length(m) > 0. ? normalize(m) : vec2(0.);
          for (float e = -1.; e < 2.; e += 2.) { vec2 g = q - vec2(e * r * .36, 0.) - t * k, R = vec2(.27, shut > 0. ? .03 : .37) * r; over(c, vec3(1.), a * disc((length(g / R) - 1.) * min(R.x, R.y))); if (shut <= 0.) { g -= t * vec2(.09, .13) * r; R = vec2(.14, .2) * r; over(c, INK, a * disc((length(g / R) - 1.) * R.x)); } } }
      }
    }
    O = c * keep;
  }`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
  let pr, U; function setup() {
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr) || 'shader');
    gl.useProgram(pr); gl.bindVertexArray(gl.createVertexArray()); U = Object.fromEntries(['mode', 'n', 'clip', 'res', 'turn', 'mouse', 'pic', 'hole', 'col', 'pivot', 'D', 'a', 'pulse', 'shut', 'paint', 'rim'].map(k => [k, gl.getUniformLocation(pr, k)]));
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.SCISSOR_TEST);
  }
  setup(); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { setup(); for (const x of games) if (x.img) { pending.push([x, x.img]); x.img = null; } });
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255), SMOOTH = ['elsewhere', 'studio', 'daily', 'higher'], clips = new Float32Array(18);
  function upload() {
    const near = pending.findIndex(([x]) => { const i = levels.indexOf(x) - mod(Math.floor(z), levels.length); return i >= 0 && i < 3; }), [x, b] = pending.splice(Math.max(0, near), 1)[0], t = x.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D); const P = (k, v) => gl.texParameteri(gl.TEXTURE_2D, k, v);
    P(gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); P(gl.TEXTURE_MAG_FILTER, x.scene || SMOOTH.includes(x.id) ? gl.LINEAR : gl.NEAREST); P(gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); P(gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); x.img = b;
  }
  // draw only inside the box x0..x1, y0..y1 (css pixels), and inside the first n circles
  function go3(mode, n, x0, y0, x1, y1) {
    x0 = Math.max(0, Math.floor(x0 * D) - 1); y0 = Math.max(0, Math.floor(y0 * D) - 1); x1 = Math.min(cv.width, Math.ceil(x1 * D) + 1); y1 = Math.min(cv.height, Math.ceil(y1 * D) + 1); if (x1 <= x0 || y1 <= y0) return;
    gl.scissor(x0, cv.height - y1, x1 - x0, y1 - y0); gl.uniform1i(U.mode, mode); gl.uniform1i(U.n, n); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function paint(l, S, x, y, n, box) {
    gl.uniform4f(U.pic, x, y, S * size(l)[0], S);
    if (!l.top && l.tex) { gl.bindTexture(gl.TEXTURE_2D, l.tex); go3(0, n, ...box); } else { const c = l.top ? o.wall : l.tint || '#333333'; gl.uniform3f(U.col, ...rgb(c)); if (!l.top) gl.uniform4f(U.pic, x, y, 1, 1); go3(1, n, ...box); }
  }
  let last = 0;
  function draw(ms) {
    if (!on) return; raf = requestAnimationFrame(draw); const n = levels.length, real = ms - last, dt = Math.min(.05, Math.max(.001, real / 1000)); last = ms;
    if (pending.length) upload(); else if (fine > .5 && real < 400) { slow = slow * .96 + (real > 24 ? .04 : 0); if (slow > .6) { slow = 0; fine *= .75; resize(); } }
    if (o.auto && !calm && !held && Styles.free() && z === want && ms - idle > 1500 / (o.pace || 1)) go(1);
    const rest = Math.pow(.5, dt * 60 / 2.4);   // the same pull on every screen, whether it draws 60 or 120 times a second
    if (!held && ms - idle > 120) { const r = Math.round(want), d = want - r; if (Math.abs(d) < .002) want = r; else if (Math.abs(d) > .06 && (d > 0) === (dir > 0)) want += dir * 3.4 * (o.pace || 1) * dt; else want = r + d * rest; if (Math.abs(want - Math.round(want)) < .05) want += (Math.round(want) - want) * (1 - rest); }
    { const d = (want - z) * (calm ? 1 : 1 - Math.exp(-dt * 11)); z += calm ? d : clamp(d, -3.2 * (o.pace || 1) * dt, 3.2 * (o.pace || 1) * dt); if (Math.abs(want - z) < .0008) z = want; }
    const k = Math.floor(z + 1e-4), f = Math.max(0, z - k), half = Math.hypot(w, h) / 2 * 1.04, all = [0, 0, w, h];
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform1i(U.paint, o.paint || 0); gl.uniform1f(U.rim, o.rim || 2); gl.uniform1f(U.D, D); gl.uniform2f(U.mouse, ...mouse); gl.uniform1f(U.shut, !calm && ms % 4700 < 130 ? 1 : 0);
    const spin = calm ? 0 : { none: 0, some: .35, lots: 2.2 }[o.spin] * Math.sin(Math.PI * f) ** 2 * (k & 1 ? -1 : 1);
    let i = mod(k, n), l = levels[i], [S, x, y] = cover(l, 0, 0, w, h); const c0 = holeOf(l), A = size(l)[0], r0 = c0[2] * S, X = x + c0[0] * A * S, Y = y + c0[1] * S, q = r0 / half, e = f < 1 ? Math.pow(1 / q, f) : 1 / q, px = (w / 2 - X / q) / (1 - 1 / q), py = (h / 2 - Y / q) / (1 - 1 / q);
    S *= e; x = px + (x - px) * e; y = py + (y - py) * e; gl.uniform3f(U.pivot, X * e + px * (1 - e), Y * e + py * (1 - e), 0); gl.uniform2f(U.turn, Math.cos(spin), Math.sin(spin)); paint(l, S, x, y, 0, all); gl.uniform2f(U.turn, 1, 0);
    for (let d = 0; d < 5; d++) {
      const c = holeOf(l), a = size(l)[0], hx = x + c[0] * a * S, hy = y + c[1] * S, hr = c[2] * S; if (!d) hole = [hx, hy, hr]; if (hr < .8) break;
      const next = levels[mod(i + 1, n)]; clips.set([hx, hy, hr], d * 3); gl.uniform3fv(U.clip, clips);
      // the next picture always covers just the part of the hole that is on the screen, so nothing has to be stretched or repeated
      const x0 = d ? hx - hr : Math.max(0, hx - hr), y0 = d ? hy - hr : Math.max(0, hy - hr), x1 = d ? hx + hr : Math.min(w, hx + hr), y1 = d ? hy + hr : Math.min(h, hy + hr), was = l; l = next; i = mod(i + 1, n);[S, x, y] = cover(l, x0, y0, Math.max(x0 + 1, x1), Math.max(y0 + 1, y1)); paint(l, S, x, y, d + 1, [x0, y0, x1, y1]);
      const eye = was.top && d < 2 ? d ? 1 : Math.max(0, 1 - f * 2.4) : 0;
      if (hr < half * 1.6) { gl.uniform3f(U.hole, hx, hy, hr); gl.uniform1f(U.a, eye); gl.uniform1f(U.pulse, hr < h * .2 && !was.top ? calm ? 0 : ms / 1400 % 1 : -1); gl.uniform3f(U.col, ...(o.ring === 'none' ? was.top ? rgb('#ff6fb1') : [-1, 0, 0] : rgb(o.ring))); const m = was.top ? hr * 2.6 : hr * 1.1 + 32; go3(was.top ? 3 : 2, d, hx - m, hy - m, hx + m, hy + m); }
    }
    const near = Math.round(z), off = Math.abs(z - near), lv = levels[mod(near, n)], see = off > .17 ? 0 : Math.round(Math.max(0, 1 - off * 6) * 50) / 50; if (see !== seen) { seen = see; text.style.opacity = see; text.style.visibility = see ? '' : 'hidden'; }
    if (lv !== shown) { shown = lv; const c = holeOf(lv); text.children[0].textContent = lv.name; text.children[1].textContent = lv.text; const a = text.children[2]; a.hidden = !lv.path; a.textContent = lv.id === 'studio' ? 'Open' : 'Play'; if (lv.path) a.href = lv.path; text.className = (c[1] > .7 ? 'top ' : '') + (c[0] < .45 ? 'right' : ''); root.classList.toggle('top0', !!lv.top); root.classList.toggle('pale', lv.id === 'daily'); }
  }
  let seen = -1;
  const push = d => { want += d; dir = Math.sign(d) || dir; idle = performance.now(); want = clamp(want, z - 1.5, z + 1.5); }, go = d => { dir = d; want = Math.round(z) + d; idle = performance.now(); };
  root.addEventListener('wheel', e => { e.preventDefault(); push(clamp(e.deltaY + e.deltaX, -120, 120) / 430); }, { passive: false });
  cv.addEventListener('pointerdown', e => { held = { y: e.clientY, far: 0 }; cv.setPointerCapture(e.pointerId); });
  const inHole = e => Math.hypot(e.clientX - hole[0], e.clientY - hole[1]) < Math.max(44, hole[2] * 1.5);
  root.addEventListener('pointermove', e => { mouse = [e.clientX, e.clientY]; if (held) { const d = held.y - e.clientY; held.far += Math.abs(d); held.y = e.clientY; if (d) push(d / (h * .45)); } else cv.style.cursor = inHole(e) ? 'pointer' : ''; });
  cv.addEventListener('pointerup', e => { if (held && held.far < 8 && inHole(e)) go(1); held = null; }); cv.addEventListener('pointercancel', () => held = null);
  text.children[2].addEventListener('click', e => { if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (shown && shown.path) Styles.open(shown); });
  addEventListener('keydown', e => { if (!on || !Styles.free(e) || (e.key === ' ' && e.target.closest('a,button'))) return; const d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ' ': 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); go(d); } });
  addEventListener('resize', () => { if (!root.hidden) { resize(); if (!on) { on = true; draw(performance.now()); on = false; cancelAnimationFrame(raf); } } });
  return {
    on() { on = true; last = performance.now(); resize(); cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }, off() { on = false; }, stage() { const c = o.ring === 'none' ? '#ff6fb1' : o.ring; return { bar: c, ink: Styles.ink(c) }; }, jump(n) { z = want = n; },
    set(n) { const was = o; o = Object.assign({}, n); if (!levels.length || was.order !== o.order || was.seed !== o.seed) { order(); shown = null; } },
    controls: [
      { k: 'wall', label: 'Colour at the top', type: 'colour', def: '#ffa500', opts: ['#ffa500', '#38b6ff', '#ff5436', '#7ed957', '#ffe14d', '#00b3a4', '#d5c2ff'] },
      { k: 'ring', label: 'Edge of the holes', type: 'colour', def: 'none', opts: [['none', 'Thin'], '#ff6fb1', '#ffd400', '#ffffff', '#111111', '#39ff6a'] },
      { k: 'spin', label: 'Spin on the way down', type: 'pick', def: 'some', opts: [['none', 'None', Styles.icon('M5 12h14')], ['some', 'Some', Styles.icon('M19 12a7 7 0 1 1-3-5.700M17 2v5h-5')], ['lots', 'Lots', Styles.icon('M12 12c0-2 3-2 3 1s-6 4-7-1 5-8 9-5 4 12-4 13-11-5-10-10')]] },
      { k: 'paint', label: 'Pattern at the top', type: 'pick', def: 0, opts: [[0, 'Rings', Styles.icon('M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z')], [1, 'Rays', Styles.icon('M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4')], [2, 'Checks', Styles.icon('M4 4h8v8H4zM12 12h8v8h-8z')], [3, 'Plain', Styles.icon('M4 4h16v16H4z')]] },
      { k: 'rim', label: 'How thick the edge is', type: 'range', min: 1, max: 6, def: 2, fmt: v => ['', 'Hair', 'Normal', 'Fat', 'Fatter', 'Doughnut', 'Tyre'][v] },
      { k: 'pace', label: 'How fast you fall', type: 'pick', def: 1, opts: [[.45, 'Like a feather', Styles.icon('M5 20C6 10 12 4 20 4c0 8-6 13-13 13M8 16l6-6')], [1, 'Normal', Styles.icon('M12 4v16M6 14l6 6 6-6')], [2.4, 'Like a stone', Styles.icon('M12 2v9M7 2v6M17 2v6M12 13l6 3-2 6H8l-2-6z')]] },
      { k: 'auto', label: 'Keep falling by itself', type: 'toggle', def: false, p: .25 },
      { k: 'order', label: 'Order', type: 'pick', def: 'site', opts: [['site', 'As on the site', Styles.icon('M4 6h16M4 12h16M4 18h16')], ['mixed', 'Mixed up', Styles.icon('M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3')]] },
      { k: 'seed', type: 'hidden', def: 1 }
    ]
  };
});
