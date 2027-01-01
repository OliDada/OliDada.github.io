/**
 * Fields and ditches
 *
 * The real hayfields and drainage ditches of Iceland from OpenStreetMap (fields.txt): where they are on the ground,
 * their colours through the year, and how they look from close by and from far away.
 *
 * Functions: fetchFields, initFields, fieldAt, fieldIn, eachField, stampFields, hayPhase, fieldCol, drawFieldsFar,
 *     drawDitches
 * State and constants: FIELDS, FGRID, FGS, DITCHES, DGRID, HAYCUT, PAINTED
 */

/* A tún is a hayfield, not a ploughed one. It is fertilised, so from late May it is a much stronger green than the
   olive-brown land around it. It is mown from late June, lies pale with its bales for a few weeks, and greens again.
   Fields follow the land and the ditches, never a grid. */
let FIELDS = [], // {P: outer ring [x, y, …], H: holes, x0, y0, x1, y1, r: 0..1 for its own shade, ux, uy: along its longest side}
  DITCHES = [], // [x, y, …]
  FLAST = null;
const FGS = 250, // metres in a square of the two indexes below
  FGRID = new Map(),
  DGRID = new Map(),
  PAINTED = new Set(); // 10 m cells made into hayfield with the terrain tool, where there is no field on the map
const fkey = (i, j) => i * 100003 + j;

async function fetchFields() {
  try {
    const r = await dl('fields.txt');
    if (!r.ok) return null;
    const u = unb64(await r.text());
    return JSON.parse(
      await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
    );
  } catch (e) {
    console.warn('fields', e);
    return null;
  }
}
function initFields(d) {
  if (!d) return;
  const undelta = a => {
    const o = new Float32Array(a.length);
    let x = 0,
      y = 0;
    for (let i = 0; i < a.length; i += 2) {
      o[i] = x += a[i];
      o[i + 1] = y += a[i + 1];
    }
    return o;
  };
  const put = (m, x0, y0, x1, y1, v) => {
    for (let j = Math.floor(y0 / FGS); j <= Math.floor(y1 / FGS); j++)
      for (let i = Math.floor(x0 / FGS); i <= Math.floor(x1 / FGS); i++) {
        const k = fkey(i, j),
          a = m.get(k);
        if (a) a.push(v);
        else m.set(k, [v]);
      }
  };
  d.f.forEach((rings, id) => {
    const P = undelta(rings[0]),
      f = { P, H: rings.slice(1).map(undelta), x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, r: h32(id, 3, 82) };
    let best = 0;
    for (let i = 0; i < P.length; i += 2) {
      const x = P[i],
        y = P[i + 1],
        j = (i + 2) % P.length,
        dx = P[j] - x,
        dy = P[j + 1] - y,
        L = Math.hypot(dx, dy);
      if (x < f.x0) f.x0 = x;
      if (x > f.x1) f.x1 = x;
      if (y < f.y0) f.y0 = y;
      if (y > f.y1) f.y1 = y;
      if (L > best) {
        best = L;
        f.ux = dx / L;
        f.uy = dy / L;
      }
    }
    FIELDS.push(f);
    put(FGRID, f.x0, f.y0, f.x1, f.y1, f);
  });
  for (const q of d.d) {
    const P = undelta(q);
    DITCHES.push(P);
    const id = DITCHES.length - 1;
    for (let i = 0; i + 3 < P.length; i += 2)
      put(
        DGRID,
        Math.min(P[i], P[i + 2]),
        Math.min(P[i + 1], P[i + 3]),
        Math.max(P[i], P[i + 2]),
        Math.max(P[i + 1], P[i + 3]),
        id * 4096 + i / 2
      );
  }
  // the capital's own 10 m grid is ready-made, so its fields are put in here; everywhere else genTile does it
  stampFields(F.GT, F.OX, F.OY, F.W, F.H);
}
function fieldIn(f, x, y) {
  if (x < f.x0 || x > f.x1 || y < f.y0 || y > f.y1 || !pip(f.P, x, y)) return false;
  for (const h of f.H) if (pip(h, x, y)) return false;
  return true;
}
/* the field at a point, or null */
function fieldAt(x, y) {
  if (FLAST && fieldIn(FLAST, x, y)) return FLAST;
  const a = FGRID.get(fkey(Math.floor(x / FGS), Math.floor(y / FGS)));
  if (a) for (const f of a) if (f !== FLAST && fieldIn(f, x, y)) return (FLAST = f);
  return null;
}
function eachField(x0, y0, x1, y1, fn) {
  if (((x1 - x0) * (y1 - y0)) / FGS / FGS > FIELDS.length * 2) {
    for (const f of FIELDS) if (f.x1 >= x0 && f.x0 <= x1 && f.y1 >= y0 && f.y0 <= y1) fn(f);
    return;
  }
  const seen = new Set();
  for (let j = Math.floor(y0 / FGS); j <= Math.floor(y1 / FGS); j++)
    for (let i = Math.floor(x0 / FGS); i <= Math.floor(x1 / FGS); i++)
      for (const f of FGRID.get(fkey(i, j)) || [])
        if (!seen.has(f)) {
          seen.add(f);
          if (f.x1 >= x0 && f.x0 <= x1 && f.y1 >= y0 && f.y0 <= y1) fn(f);
        }
}
/* turn the grassy 10 m cells a field touches into HAY; the exact edge is then found for every pixel with fieldAt */
function stampFields(GT, ox, oy, W, H) {
  eachField(ox, oy, ox + W * 10, oy + H * 10, f => {
    const a0 = Math.max(0, Math.floor((f.x0 - ox) / 10)),
      a1 = Math.min(W - 1, Math.floor((f.x1 - ox) / 10)),
      b0 = Math.max(0, Math.floor((f.y0 - oy) / 10)),
      b1 = Math.min(H - 1, Math.floor((f.y1 - oy) / 10));
    for (let b = b0; b <= b1; b++)
      for (let a = a0; a <= a1; a++) {
        const i = a + b * W,
          t = GT[i];
        if (t !== GRASS && t !== WET && t !== SCRUB && t !== HIGH && t !== ROCK) continue;
        const x = ox + a * 10,
          y = oy + b * 10;
        if (
          fieldIn(f, x + 5, y + 5) ||
          fieldIn(f, x + 1, y + 1) ||
          fieldIn(f, x + 9, y + 1) ||
          fieldIn(f, x + 1, y + 9) ||
          fieldIn(f, x + 9, y + 9)
        )
          GT[i] = HAY;
      }
  });
}
/* where the hay year is: 0 growing, 1 first fields mown (from about 25 June), 2 high summer, 3 after the last bales */
function hayPhase() {
  const d = curDOY();
  return d < 175 || d >= 319 ? 0 : d < 196 ? 1 : d < 258 ? 2 : 3;
}
const HAYCUT = [0, 0.3, 0.6, 0];
const hayMown = f => f.r * 7.3 - Math.floor(f.r * 7.3) < HAYCUT[hayPhase()];
/* a field's colour before the season's own tint (SP.g) */
function fieldCol(f) {
  const r = f ? f.r : 0.5;
  if (f && hayMown(f)) return [150 + r * 16, 152 + r * 8, 88];
  if (SP.leaf === 3) return [128 + r * 16, 134 + r * 8, 66];
  if (SP.leaf === 1) return [104 + r * 20, 142 + r * 8, 70];
  return [96 + r * 20, 145 + r * 9, 60 + r * 8];
}
/* fields as flat shapes, for the levels where the ground is made from the 300 m grid */
function drawFieldsFar(c, k, x0, y0, x1, y1, ox, oy) {
  if (k < 0.004 || !FIELDS.length || SP.cover > 0) return;
  const sets = new Map();
  eachField(x0, y0, x1, y1, f => {
    if ((f.x1 - f.x0) * k < 0.8) return;
    const q = fieldCol(f).map(v => Math.round(v / 8) * 8),
      key = q.join();
    if (!sets.has(key)) sets.set(key, [q, []]);
    sets.get(key)[1].push(f);
  });
  c.save();
  c.globalAlpha = 0.72;
  for (const [q, fs] of sets.values()) {
    c.beginPath();
    for (const f of fs) {
      const P = f.P,
        n = P.length;
      let lx = 1e9,
        ly = 1e9;
      for (let i = 0; i < n; i += 2) {
        const sx = PXw(P[i], P[i + 1]) * k - ox,
          sy = (PYw(P[i], P[i + 1]) - hC(P[i], P[i + 1])) * k - oy;
        if (i && i + 2 < n && Math.abs(sx - lx) + Math.abs(sy - ly) < 0.8) continue;
        i ? c.lineTo(sx, sy) : c.moveTo(sx, sy);
        lx = sx;
        ly = sy;
      }
      c.closePath();
    }
    c.fillStyle = N_([q[0] * SP.g[0], q[1] * SP.g[1], q[2] * SP.g[2]], 1);
    c.fill();
  }
  c.restore();
}
/* drainage ditches: two or three metres of dark bank with a line of water at the bottom */
function drawDitches(c, k, x0, y0, x1, y1, ox, oy) {
  if (k < 0.06 || !DITCHES.length) return;
  const seen = new Set();
  c.save();
  c.lineCap = c.lineJoin = 'round';
  c.beginPath();
  for (let j = Math.floor((y0 - 20) / FGS); j <= Math.floor((y1 + 20) / FGS); j++)
    for (let i = Math.floor((x0 - 20) / FGS); i <= Math.floor((x1 + 20) / FGS); i++)
      for (const v of DGRID.get(fkey(i, j)) || []) {
        if (seen.has(v)) continue;
        seen.add(v);
        const P = DITCHES[Math.floor(v / 4096)],
          q = (v % 4096) * 2;
        if (
          Math.max(P[q], P[q + 2]) < x0 - 20 ||
          Math.min(P[q], P[q + 2]) > x1 + 20 ||
          Math.max(P[q + 1], P[q + 3]) < y0 - 20 ||
          Math.min(P[q + 1], P[q + 3]) > y1 + 20
        )
          continue;
        // in short steps, so that the line follows the ground
        const n = Math.max(1, Math.ceil(Math.hypot(P[q + 2] - P[q], P[q + 3] - P[q + 1]) / 30));
        for (let s = 0; s <= n; s++) {
          const x = P[q] + ((P[q + 2] - P[q]) * s) / n,
            y = P[q + 1] + ((P[q + 3] - P[q + 1]) * s) / n,
            sx = PXw(x, y) * k - ox,
            sy = (PYw(x, y) - hAt(x, y)) * k - oy;
          s ? c.lineTo(sx, sy) : c.moveTo(sx, sy);
        }
      }
  if (seen.size) {
    const snow = SP.cover > 0;
    c.globalAlpha = k < 0.3 ? 0.5 : 0.85;
    c.strokeStyle = N_(snow ? [150, 158, 166] : [74, 88, 52], 1);
    c.lineWidth = Math.max(1, k * 3);
    c.stroke();
    if (k >= 0.9) {
      c.globalAlpha = 0.9;
      c.strokeStyle = N_(snow ? [176, 196, 210] : [58, 82, 88], 1);
      c.lineWidth = Math.max(1, k * 1.1);
      c.stroke();
    }
  }
  c.restore();
}
