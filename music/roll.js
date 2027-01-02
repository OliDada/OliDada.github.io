// The notes of a song as one picture (used by play.js). Every instrument has its colour. With none picked you see them
// all; pick one and the picture closes in on its notes, and they can be dragged, added and taken away.
// The picture shows one window of the song at a time (two or four bars), and #map under it shows all of them.
import { SCALES, remapNote } from "./presets.js";
import { paint } from "./looks.js?v=3";

const KEYS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function createRoll(cv, map, on) {
    const g = cv.getContext("2d"), mg = map.getContext("2d");
    let base = null, song = null, wins = [], span = 64, index = 0, w = 0, h = 0, D = 1, raf = 0, drag = null, over = null, last = 0, pop = new Map(), bits = [], ghost = null;
    // what the picture is closed in on: the lowest and highest row, and how much of the height the drums have
    const view = { lo: 0, hi: 10, dh: .2, set: false };

    // ---------- pitch: a row is a step of the scale, so every row fits the song ----------
    const steps = () => (SCALES[song.scale] ?? SCALES.major).steps, root = () => Math.max(0, KEYS.indexOf(song.key));
    function rowOf(m) { const s = steps(), r = m - root(), o = Math.floor(r / 12), x = r - o * 12, i = s.indexOf(x); return o * s.length + (i >= 0 ? i : s.findLastIndex((v) => v < x) + .5); }
    function midiOf(row) { const s = steps(), o = Math.floor(row / s.length); return root() + o * 12 + s[row - o * s.length]; }
    // the same note in the original mood, which is where changes are kept
    function unmood(m) { if (base.scale === song.scale) return m; for (let d = 0; d < 4; d++) for (const b of d ? [m + d, m - d] : [m]) if (remapNote(b, base.key, base.scale, song.scale) === m) return b; return m; }

    const isDrum = (t) => song.instruments[t].type === "drum", win = () => wins[index] ?? wins[0];
    const groupOf = (t) => on.groups().find((x) => x.tracks.includes(t));
    const drumRows = () => on.groups().filter((x) => x.id === on.sel()).flatMap((x) => x.tracks).filter(isDrum);

    const sizeNow = () => (cv.clientWidth >= 640 ? 64 : 32) / (on.sel() ? 2 : 1);
    // ---------- the song, cut into windows, so the player can repeat exactly what is on the screen ----------
    const api = {
        playable: null,
        get index() { return index; }, get pattern() { return win().p; }, get part() { return win()?.key ?? null; },
        snap() { view.set = false; over = ghost = null; }, reset() { index = 0; wins = []; ghost = null; bits = []; view.set = false; drag = null; pop.clear(); },
        song(b, s) {
            const old = win(), pos = song && on.playing() ? on.player.position() : null, size = sizeNow(), at = old ? { ai: old.ai, step: old.a + (pos && pos.pattern === old.key ? pos.scheduled : 0) } : null, change = size !== span; base = b; song = s; span = size; wins = []; const cut = { ...s, patterns: {}, arrangement: [] }; let from = 0;
            s.arrangement.forEach((p, ai) => { if (ai === s.loopFrom) from = wins.length; const P = s.patterns[p]; for (let a = 0, k = 0; a < P.steps; a += size, k++) { const len = Math.min(size, P.steps - a), key = `${p}~${size}~${k}`; wins.push({ p, a, len, key, ai }); cut.arrangement.push(key); cut.patterns[key] ??= { steps: len, tracks: Object.fromEntries(Object.entries(P.tracks).map(([t, n]) => [t, n.filter((x) => x.step >= a && x.step < a + len).map((x) => ({ ...x, step: x.step - a }))])) }; } });
            cut.loopFrom = from; api.playable = cut; api.moved = null; index = clamp(index, 0, wins.length - 1);
            // the song goes on from the same spot when the windows change
            if (change && at) { let i = wins.findIndex((x) => x.ai === at.ai && at.step >= x.a && at.step < x.a + x.len), st = 0; if (i < 0) { i = wins.findLastIndex((x) => x.ai === at.ai); if (pos) i = i + 1 < wins.length ? i + 1 : from; } else st = at.step - wins[i].a; index = Math.max(0, i); api.moved = [index, st]; } wake();
        },
        // an instrument that is silent in this part: go to the next part where it plays
        show(tracks) {
            const has = (W) => tracks.some((t) => (song.patterns[W.p].tracks[t] ?? []).some((n) => n.step >= W.a && n.step < W.a + W.len)); if (has(win())) return;
            for (let k = 1; k < wins.length; k++) { const i = (index + k) % wins.length; if (has(wins[i])) { index = i; over = null; on.go(i); return wake(); } }
        },
        wake,
    };
    on.player.onStep((i) => { if (!i) return wake(); if (i.index >= 0 && i.index !== index && !drag) { index = i.index; over = null; } });

    // ---------- where things are ----------
    const X = (s) => 14 + (s - win().a) * ((w - 28) / win().len), stepAt = (x) => win().a + (x - 14) / ((w - 28) / win().len);
    const top = 14, bottom = 14, mid = () => h - bottom - (h - top - bottom) * view.dh, rowH = () => (mid() - top) / (view.hi - view.lo + 1), Y = (row) => mid() - (row - view.lo + .5) * rowH(), rowAt = (y) => view.lo + (mid() - y) / rowH() - .5;
    const drumH = (n) => (h - bottom - mid()) / Math.max(1, n);
    // worked out when an instrument is picked, and then only ever widened, so the picture never slides away under your hand
    let seen = null;
    function target() {
        const sel = on.groups().find((x) => x.id === on.sel()), rows = []; if (!sel) { seen = null; return view; }
        for (const p of Object.values(song.patterns)) for (const k of sel.tracks) if (!isDrum(k)) for (const n of p.tracks[k] ?? []) rows.push(rowOf(n.note));
        const drums = sel.tracks.some(isDrum), all = sel.tracks.every(isDrum); let lo = rows.length ? Math.floor(Math.min(...rows)) : 0, hi = rows.length ? Math.ceil(Math.max(...rows)) : 10;
        if (!all) { lo -= 2; hi += 2; const miss = 12 - (hi - lo + 1); if (miss > 0) { lo -= miss >> 1; hi += miss - (miss >> 1); } const key = sel.id + song.scale + song.title; if (seen?.key !== key) seen = { key, lo, hi }; else { lo = seen.lo = Math.min(seen.lo, lo + 2); hi = seen.hi = Math.max(seen.hi, hi - 2); } }
        return { lo, hi, dh: all ? 1 : drums ? .3 : 0 };
    }
    // with all of them showing: a row each, in the order of the names, high notes high in the row
    let lanes = [];
    function layLanes() {
        const ids = api.names(), by = new Map(on.groups().map((q) => [q.id, q])), lh = h / ids.length; lanes = ids.map((id, i) => {
            const q = by.get(id), rows = [], dr = q.tracks.filter(isDrum); for (const p of Object.values(song.patterns)) for (const k of q.tracks) if (!isDrum(k)) for (const n of p.tracks[k] ?? []) rows.push(rowOf(n.note));
            const lo = rows.length ? Math.min(...rows) : 0, hi = rows.length ? Math.max(...rows) : 0, pad = Math.min(9, lh * .2), part = !dr.length ? 0 : rows.length ? .4 : 1, inner = lh - pad * 2, room = inner * (1 - part), per = room / Math.max(6, hi - lo + 1); return { q, y: i * lh, h: lh, dr, lo, hi, per, hh: clamp(per * 1.5, 3, 7), base: i * lh + pad + room, room, dh: dr.length ? inner * part / dr.length : 0 };
        });
    }
    const laneY = (L, t, n) => (isDrum(t) ? L.base + (L.dr.indexOf(t) + .5) * L.dh : L.base - ((n.note == null ? 0 : rowOf(n.note)) - L.lo + .5) * L.per - (L.room - (L.hi - L.lo + 1) * L.per) / 2);

    // ---------- drawing ----------
    function wake() { if (!raf && song) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function frame(now) {
        raf = 0; if (!song || !cv.clientWidth) return; const dt = Math.min(.05, (now - last) / 1000); last = now; D = Math.min(2, devicePixelRatio || 1);
        if (cv.width !== Math.round(cv.clientWidth * D) || cv.height !== Math.round(cv.clientHeight * D)) { cv.width = Math.round(cv.clientWidth * D); cv.height = Math.round(cv.clientHeight * D);  if (sizeNow() !== span) { on.change(); } } w = cv.clientWidth; h = cv.clientHeight;
        if (!on.sel()) layLanes(); const to = drag ? { ...view } : target(), k = !view.set || on.calm ? 1 : 1 - Math.exp(-dt * 11); let moving = false; view.set = true; for (const q of ["lo", "hi", "dh"]) { view[q] += (to[q] - view[q]) * k; if (Math.abs(to[q] - view[q]) > .004) moving = true; else view[q] = to[q]; }
        const W = win(), pos = on.playing() ? on.player.position() : null, head = pos && pos.pattern === W.key ? W.a + clamp(pos.raw, 0, W.len) : null, P = song.patterns[W.p], sel = on.sel();
        g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, cv.clientWidth, cv.clientHeight);
        // everything there is to draw, worked out once; the look decides how (looks.js)
        const rows = drumRows(), dh = drumH(rows.length), cw = (w - 28) / W.len, rh = rowH(), list = [], pps = cw / (60 / song.bpm / (song.stepsPerBeat ?? 4));
        for (const L of sel ? [{ q: on.groups().find((x) => x.id === sel) }] : lanes) {
            const q = L.q, off = on.off().has(q.id); if (!q) continue;
            for (const t of q.tracks) { const dr = isDrum(t), di = rows.indexOf(t); for (const n of P.tracks[t] ?? []) {
                if (n.step >= W.a + W.len || n.step + n.length <= W.a || (n.step < W.a && dr)) continue;
                const since = head == null ? -1 : head - n.step, lit = since >= 0 && since < Math.max(n.length, 1.2), hit = lit && !on.calm ? Math.max(0, 1 - since / 2.2) : 0, id = t + n.step + "/" + n.note;
                let grow = 0; if (pop.has(id)) { const a = (now - pop.get(id)) / 260; if (a >= 1) pop.delete(id); else { grow = a < 0 || on.calm ? 0 : Math.sin(a * Math.PI); moving = true; } }
                const y = !sel ? laneY(L, t, n) : dr ? mid() + (di + .5) * dh : Y(rowOf(n.note)), x0 = X(Math.max(n.step, W.a)); list.push({ dr, off, lit, hit, grow, since, c: q.c, hov: !!sel && !!over && over.t === t && over.step === n.step && over.note === n.note, x0, x1: X(Math.min(n.step + n.length, W.a + W.len)), y, hh: !sel ? (dr ? Math.min(L.dh * .72, 9) : L.hh) : dr ? Math.min(dh * .5, 26) * (.7 + n.velocity * .3) : clamp(rh * .82, 8, 26) });
            } }
        }
        const grid = []; for (let s = W.a; s < W.a + W.len; s += 4) grid.push({ x: X(s), w: X(s + 4) - X(s), odd: (s / 4) % 2, bar: s % 16 === 0 && s > W.a });
        const lines = []; if (sel && view.dh < .9) for (let r = Math.ceil(view.lo); r <= view.hi; r++) lines.push({ y: Y(r), home: ((r % steps().length) + steps().length) % steps().length === 0 });
        let gh = null; if (ghost && sel && !drag && !over) { const q = on.groups().find((x) => x.id === sel), x0 = X(ghost.step); gh = { c: q.c, i: song.instruments[ghost.t], note: ghost.note, dr: ghost.note == null, x0, x1: X(ghost.step + 2), y: ghost.note == null ? mid() + (rows.indexOf(ghost.t) + .5) * dh : Y(rowOf(ghost.note)), hh: ghost.note == null ? Math.min(dh * .5, 26) : clamp(rh * .82, 8, 26) }; }
        if (paint({ g, w, h, list, grid, lines, lanes: sel ? [] : lanes.map((L) => ({ y: L.y, h: L.h, hov: over?.lane === L.q.id })), head, hx: head == null ? null : X(head), calm: on.calm, dt, bits, cw, pps, mid: mid(), dh, rows: sel && view.dh > .9 ? rows : null, ghost: gh })) moving = true;
        g.globalAlpha = 1;
        drawMap(head); if (on.playing() || moving || drag) raf = requestAnimationFrame(frame);
    }
    function drawMap(head) {
        const mw = map.clientWidth, mh = map.clientHeight; if (!mw) return; if (map.width !== Math.round(mw * D) || map.height !== Math.round(mh * D)) { map.width = Math.round(mw * D); map.height = Math.round(mh * D); }
        mg.setTransform(D, 0, 0, D, 0, 0); mg.clearRect(0, 0, mw, mh); const all = wins.reduce((a, x) => a + x.len, 0), gap = 3; let x = 0;
        wins.forEach((W, i) => {
            const ww = W.len / all * mw, now = i === index; W.x = x; W.w = ww; mg.fillStyle = "#fff"; mg.globalAlpha = now ? .22 : .08; mg.beginPath(); mg.roundRect(x + (i ? gap / 2 : 0), 0, ww - (i ? gap / 2 : 0) - gap / 2, mh, 7); mg.fill();
            const ids = api.names().map((id) => on.groups().find((q) => q.id === id)), rh = (mh - 10) / ids.length; ids.forEach((q, k) => { if (on.off().has(q.id)) return; mg.fillStyle = q.c; mg.globalAlpha = now ? 1 : .55; for (const t of q.tracks) for (const n of song.patterns[W.p].tracks[t] ?? []) if (n.step >= W.a && n.step < W.a + W.len) mg.fillRect(x + 6 + (n.step - W.a) / W.len * (ww - 12), 5 + (k + .5) * rh - 1.5, Math.max(1.5, Math.min(n.length, W.a + W.len - n.step) / W.len * (ww - 12) - .5), 3); });
            mg.globalAlpha = 1; if (now && head != null) { mg.fillStyle = "#fff"; mg.fillRect(x + 5 + (head - W.a) / W.len * (ww - 10), 3, 2, mh - 6); } x += ww;
        });
    }

    // ---------- changing notes ----------
    const at = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    // the empty spot under the pointer: which instrument, step and note a press there would add
    function spot(x, y) {
        const W = win(), q = on.groups().find((k) => k.id === on.sel()); if (!q) return null; const rows = drumRows(), inDrums = y > mid(), dt = inDrums ? rows[Math.floor((y - mid()) / drumH(rows.length))] : null; if (inDrums && !q.tracks.includes(dt)) return null;
        const tuned = q.tracks.filter((t) => !isDrum(t)), P = song.patterns[W.p], t = inDrums ? dt : tuned.find((k) => P.tracks[k]?.length) ?? tuned[0]; if (!t) return null;
        const step = clamp(Math.floor(stepAt(x)), W.a, W.a + W.len - 1), note = inDrums ? null : midiOf(Math.round(rowAt(y))); return note != null && (note < 24 || note > 108) ? null : { t, step, note };
    }
    function find(x, y, wide) {
        const W = win(), rows = drumRows(), dh = drumH(rows.length), cw = (w - 28) / W.len, sel = on.sel(); let best = null, bd = wide;
        for (const q of on.groups()) { if (on.off().has(q.id) || (sel && q.id !== sel)) continue; for (const t of q.tracks) (song.patterns[W.p].tracks[t] ?? []).forEach((n, i) => {
            if (n.step < W.a || n.step >= W.a + W.len) return; const dr = isDrum(t), x0 = X(n.step), x1 = dr ? x0 + cw : X(n.step + n.length), yy = dr ? mid() + (rows.indexOf(t) + .5) * dh : Y(rowOf(n.note)), hh = dr ? dh / 2 : Math.max(rowH() / 2, 4);
            const d = Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(Math.abs(y - yy) - hh, 0)); if (d < bd) { bd = d; best = { q, t, i, n, x0, x1, dr }; } }); }
        return best;
    }
    const say = (t, note, len, v = .9) => on.player.preview(song, t, note ?? 60, Math.min(len, 6), v), flash = (t, n) => pop.set(t + n.step + "/" + n.note, performance.now());
    cv.addEventListener("pointerdown", (e) => {
        if (!song || e.button) return; const [x, y] = at(e), sel = on.sel(), f = sel ? find(x, y, 5) : null;
        if (!sel) { const L = lanes.find((k) => y >= k.y && y < k.y + k.h); if (L) { over = null; on.pick(L.q.id); } return; }
        cv.setPointerCapture(e.pointerId); const W = win();
        if (f) { const edge = !f.dr && f.x1 - f.x0 > 20 && x > f.x1 - 9; drag = { kind: edge ? "length" : "move", t: f.t, i: f.i, dr: f.dr, p: W.p, x, y, n0: { ...f.n }, row0: f.dr ? 0 : rowOf(f.n.note), moved: false }; say(f.t, f.n.note, f.n.length); return; }
        // an empty spot: a new note, which grows while you pull it to the right
        const s = spot(x, y); if (!s) return; const { t, step, note } = s, inDrums = note == null;
        on.begin(); const a = on.notes(W.p, t); a.push({ step, note: note == null ? null : unmood(note), length: inDrums ? 1 : 2, velocity: .85 }); on.change(); flash(t, { step, note }); say(t, note, 2); drag = { kind: "new", t, i: a.length - 1, dr: inDrums, p: W.p, x, y, n0: { step, note, length: 2 }, moved: true };
    });
    cv.addEventListener("pointermove", (e) => {
        if (!song) return; const [x, y] = at(e);
        if (!drag) { if (e.pointerType !== "mouse") return; if (!on.sel()) { const L = lanes.find((k) => y >= k.y && y < k.y + k.h); over = L ? { lane: L.q.id } : null; cv.style.cursor = "pointer"; return wake(); } const f = find(x, y, 5), edge = f && on.sel() && !f.dr && f.x1 - f.x0 > 20 && x > f.x1 - 9; over = f ? { t: f.t, step: f.n.step, note: f.n.note } : null; ghost = f ? null : spot(x, y); cv.style.cursor = f ? (on.sel() ? (edge ? "ew-resize" : f.dr ? "pointer" : "grab") : "pointer") : on.sel() ? "crosshair" : "default"; return wake(); }
        const cw = (w - 28) / win().len, ds = Math.round((x - drag.x) / cw), dr = drag.dr ? 0 : Math.round((drag.y - y) / rowH()), W = win(); if (drag.kind === "new" && drag.dr) return;
        let step = drag.n0.step, note = drag.n0.note, length = drag.n0.length;
        if (drag.kind === "move") { step = clamp(step + ds, W.a, W.a + W.len - 1); if (dr) note = midiOf(clamp(Math.round(drag.row0 + dr), rowOf(24), rowOf(108))); } else length = clamp(length + ds, 1, W.a + W.len - step);
        const c = song.patterns[drag.p].tracks[drag.t][drag.i]; if (!c || (c.step === step && c.note === note && c.length === length)) return;
        if (!drag.moved) { drag.moved = true; on.begin(); } const n = on.notes(drag.p, drag.t)[drag.i], pitch = c.note !== note; n.step = step; n.length = length; if (pitch) n.note = unmood(note); on.change(); if (pitch) say(drag.t, note, length); over = { t: drag.t, step, note }; cv.style.cursor = drag.kind === "move" ? "grabbing" : "ew-resize";
    });
    const end = (e) => { if (!drag) return; const d = drag; drag = null; if (!d.moved && e.type === "pointerup") { on.begin(); on.notes(d.p, d.t).splice(d.i, 1); over = null; on.change(); } on.done(); wake(); };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end); cv.addEventListener("pointerleave", () => { if (!drag) { over = ghost = null; wake(); } });
    map.addEventListener("click", (e) => { const x = e.clientX - map.getBoundingClientRect().left, i = wins.findIndex((W) => x >= W.x && x < W.x + W.w); if (i < 0) return; index = i; over = null; on.go(i); wake(); });
    // where each instrument's name goes: beside its notes, and never on top of another
    api.names = () => {
        const all = on.groups(), rows = all.map((q) => { const y = []; for (const p of Object.values(song.patterns)) for (const t of q.tracks) if (!isDrum(t)) for (const n of p.tracks[t] ?? []) y.push(rowOf(n.note)); return { id: q.id, v: y.length ? y.reduce((a, b) => a + b, 0) / y.length : -Infinity }; });
        return rows.sort((a, b) => b.v - a.v).map((x) => x.id);
    };
    new ResizeObserver(wake).observe(cv);
    return api;
}
