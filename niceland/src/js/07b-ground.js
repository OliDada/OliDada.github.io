/**
 * Ground cover and relief
 *
 * What the ground is made of outside the capital (ground.txt, 100 m cells from OpenStreetMap: gravel, scree, black sand,
 * lava, grassland, heath, wetland, woods), and the shape of the mountains between the 300 m height samples: gullies that
 * run down the slope and the stacked lava layers that Icelandic mountains are built of.
 *
 * Functions: fetchGround, initGround, groundC, groundT, slopeGrid, gully, relief, lakeLevel
 * State and constants: GND, GNDW, GNDH, SCREE_S, LAYER, GRND
 */

let GND = null, // two 4-bit cells in each byte
  GNDW = 0,
  GNDH = 0;
const SCREE_S = 0.62, // rise per metre from which nothing much grows
  LAYER = 36, // thickness of a lava layer, metres
  GRND = Float32Array.from({ length: 128 * 128 * 2 }, (_, i) => h32(i, 3, 61)); // scattered points for the gullies
async function fetchGround() {
  try {
    const r = await dl('ground.txt');
    if (!r.ok) return null;
    const u = unb64(await r.text());
    return new Uint8Array(
      await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    );
  } catch (e) {
    console.warn('ground', e);
    return null;
  }
}
function initGround(u) {
  if (!u) return;
  const dv = new DataView(u.buffer);
  GNDW = dv.getUint32(4, true);
  GNDH = dv.getUint32(8, true);
  GND = u.subarray(12);
}
// class at a point: see tools/pack/ground.py
function groundC(x, y) {
  const i = Math.floor((x - C.OX) / 100),
    j = Math.floor((y - C.OY) / 100);
  if (!GND || i < 0 || j < 0 || i >= GNDW || j >= GNDH) return 0;
  const c = i + j * GNDW;
  return (GND[c >> 1] >> ((c & 1) * 4)) & 15;
}
/* the land type at a point of height h: the mapped ground, with its borders roughened and small patches of other ground */
function groundT(x, y, h) {
  const wx = x + (vn(x / 130 + 31, y / 130) - 0.5) * 150,
    wy = y + (vn(x / 130, y / 130 + 57) - 0.5) * 150,
    c = groundC(wx, wy) || groundC(x, y),
    pn = vn(x / 55 + 7, y / 55 + 3);
  switch (c) {
    case 1:
      return pn > 0.82 ? SCRUB : h > 430 && pn < 0.35 ? HIGH : GRASS;
    case 2:
      return h > 330 && pn < 0.35 ? HIGH : pn > 0.7 ? GRASS : SCRUB;
    case 3:
      return pn > 0.8 ? GRASS : SCRUB;
    case 4:
      return WOOD;
    case 5:
      return pn > 0.8 ? GRASS : WET;
    case 6:
      return pn < 0.07 ? SAND : pn > 0.9 ? ROCK : h < 200 && pn > 0.72 ? GRASS : HIGH;
    case 7:
      return pn > 0.86 ? HIGH : SCREE;
    case 8:
      return pn > 0.93 ? HIGH : SAND;
    case 9:
      return pn > 0.93 ? HIGH : ROCK;
  }
  let t = coarseLandT(
    x + (vn(x / 210 + 31, y / 210) - 0.5) * 280,
    y + (vn(x / 210, y / 210 + 57) - 0.5) * 280
  );
  if (t < 0) t = coarseLandT(x, y);
  if (t < 0) t = GRASS;
  // unmapped ground on the Reykjanes peninsula and the Hengill/Hellisheiði uplands is moss-grown lava, not meadow
  if (
    (t === GRASS || t === SCRUB || t === HIGH) &&
    x > -42000 &&
    x < 34000 &&
    y > -2000 &&
    y < 36000 &&
    h > 35 &&
    pn < 0.82
  )
    return ROCK;
  if (t === GRASS) return h > 380 && pn < 0.45 ? HIGH : pn > 0.78 ? SCRUB : GRASS;
  if (t === SCRUB) return h > 420 && pn < 0.45 ? HIGH : pn > 0.66 ? GRASS : SCRUB;
  if (t === HIGH && pn < 0.1) return SAND;
  return t;
}
/* slope of the broad shape of the land, sampled every 60 m on a grid that neighbouring tiles share:
   [gx, gy, gx, gy …], n × n points from (ox, oy) */
function slopeGrid(ox, oy, n) {
  const m = n + 2,
    Z = new Float32Array(m * m),
    G = new Float32Array(n * n * 2);
  for (let b = 0; b < m; b++)
    for (let a = 0; a < m; a++) Z[a + b * m] = hInterp(ox + (a - 1) * 60, oy + (b - 1) * 60);
  for (let b = 0; b < n; b++)
    for (let a = 0; a < n; a++) {
      const q = a + 1 + (b + 1) * m,
        o = (a + b * n) * 2;
      G[o] = (Z[q + 1] - Z[q - 1]) / 120;
      G[o + 1] = (Z[q + m] - Z[q - m]) / 120;
    }
  return G;
}
/* ridges and gullies that run down the slope (several times longer than wide): waves across it, started afresh around scattered points so that they
   fork and wander. (tx, ty) is the unit vector along the contour, L the distance between gullies. -1..1 */
function gully(x, y, tx, ty, L, s) {
  const S = L * 1.9,
    px = x / S,
    py = y / S,
    i0 = Math.floor(px),
    j0 = Math.floor(py);
  let sum = 0,
    wt = 0;
  for (let j = j0 - 1; j <= j0 + 1; j++)
    for (let i = i0 - 1; i <= i0 + 1; i++) {
      const q = (((i + s * 7) & 127) | ((j & 127) << 7)) * 2,
        dx = px - i - GRND[q],
        dy = py - j - GRND[q + 1],
        ac = dx * tx + dy * ty, // across the slope
        dn = dx * ty - dy * tx, // down it
        e = ac * ac * 4.5 + dn * dn * 1.6;
      if (e > 4.5) continue;
      const w = Math.exp(-e);
      sum += w * Math.cos(ac * 11.9);
      wt += w;
    }
  return wt > 0.02 ? sum / Math.max(wt, 0.3) : 0;
}
// height of the ground at a point, from the smooth height h and the slope of the land there
function relief(x, y, h, gx, gy) {
  const s = Math.hypot(gx, gy);
  let z = h + fbm(x, y) * (1.4 + Math.min(4, s * 12) + Math.min(1.6, h / 400));
  if (s < 0.2) return z;
  const f = Math.min(1, (s - 0.2) / 0.25),
    tx = -gy / s,
    ty = gx / s;
  // a steep face is cut by big gullies, and those by small ones
  z +=
    f *
    (0.45 + vn(x / 500, y / 500 + 6)) *
    (Math.min(15, s * 30) * gully(x, y, tx, ty, 170, 61) +
      Math.min(3.5, s * 8) * gully(x, y, tx, ty, 64, 63));
  // lava layers: short cliffs with slopes of loose rock between them
  const b = Math.min(0.62, (s - 0.3) * 1.8);
  if (b > 0) {
    const q = z / LAYER + vn(x / 420 + 3, y / 420 + 8) * 1.5,
      n = Math.floor(q),
      u = q - n,
      w = u < 0.58 ? u * 0.6 : 0.348 + (u - 0.58) * 1.552;
    z += (w - u) * LAYER * b * 1.5;
  }
  return z;
}
/* the level of the water at a point, from the lake cells round it: flat on a lake, sloping along a wide river.
   -1 where the country grid has no water near */
function lakeLevel(x, y) {
  const fx = (x - C.OX) / 300 - 0.5,
    fy = (y - C.OY) / 300 - 0.5,
    i = Math.floor(fx),
    j = Math.floor(fy);
  let s = 0,
    n = 0;
  for (let b = -1; b <= 2; b++)
    for (let a = -1; a <= 2; a++) {
      const ii = i + a,
        jj = j + b;
      if (ii < 0 || jj < 0 || ii >= C.W || jj >= C.H) continue;
      const c = ii + jj * C.W;
      if (C.GT[c] !== LAKE) continue;
      const d = Math.hypot(ii - fx, jj - fy);
      if (d >= 2) continue;
      const w = (2 - d) * (2 - d) * (2 - d);
      s += C.HT[c] * w;
      n += w;
    }
  return n > 0 ? s / n : -1;
}
