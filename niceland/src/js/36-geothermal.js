/**
 * Geothermal and waterfalls
 *
 * Geysers, hot springs, steam plumes and waterfalls carved into the terrain (geo.txt).
 *
 * Functions: fetchGeo, initGeo, geoIn, gz, stepGeo, fallBase, drawGeo, fallGeom, riverBelow, nearRiver, segDist, springFalls, drawSprings, riverWidth,
 *     carveFalls, cutEdges, cutCliff, cutCanyon, placeFall, recarveLoadedTiles, drawFall, geoCard
 * State and constants: GEO, GEOB, GEO_BASE, GEOFACT, RNEXT, RPREV, ss01
 */

let GEO = [],
  GEOB = new Map(),
  GEO_BASE = 0;
async function fetchGeo() {
  try {
    const r = await dl('geo.txt');
    if (!r.ok) return null;
    const b = atob((await r.text()).trim());
    const u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return JSON.parse(
      await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
    );
  } catch (e) {
    console.warn('geo', e);
    return null;
  }
}
const GEOFACT = {
  'Strokkur':
    'Erupts every few minutes, usually 15–20 m high and sometimes up to 40 m. A blue dome of water bulges up just before it bursts.',
  'Stóri Geysir':
    'The geyser that gave all geysers their name. It is mostly quiet now and erupts only rarely, often after earthquakes; in its prime it reached about 70 m.',
  'Hverasvæði': 'The hot-spring park in Hveragerði, where the ground steams in the middle of town.',
  'Hellisheiðarvirkjun':
    "One of the world's largest geothermal power plants, giving Reykjavík electricity and hot water.",
  'Nesjavellir': 'Geothermal power plant by Þingvallavatn; its hot water is piped 27 km to Reykjavík.',
  'Svartsengisvirkjun': 'The geothermal plant beside the Blue Lagoon, whose milky-blue water comes from it.',
  'Reykjanesvirkjun': 'Geothermal plant at the tip of the Reykjanes peninsula.',
  'Kröflustöð': 'Geothermal plant at the Krafla volcano in the north.',
  'Þeistareykjavirkjun': 'Geothermal plant in the highlands of the north-east.'
};
function initGeo(raw) {
  if (!raw) return;
  GEO = [];
  for (const r of raw) {
    const g = { x: r[0], y: r[1], k: r[2], name: r[3] || '', geo: 1, id: GEO.length };
    if (g.k === 'fall') {
      g.H = r[4];
      g.W = r[5];
      g.dx = r[6];
      g.dy = r[7];
      if (!g.dx && !g.dy) {
        g.dx = 0;
        g.dy = 1;
      }
    }
    if (g.k === 'geyser') {
      g.pool = g.name === 'Stóri Geysir' ? 9 : g.name === 'Strokkur' ? 6 : 3;
      g.next = 10 + R() * 30;
      g.rare = g.name === 'Stóri Geysir';
    }
    if (g.k === 'hot') {
      g.pool = /Blesi|Bláhver|Konungshver/.test(g.name) ? 3.5 : 1.8 + h32(r[0] | 0, r[1] | 0, 3) * 1.5;
      g.blue = /Blesi|Bláhver|Grænihver/.test(g.name);
    }
    g.z = null;
    GEO.push(g);
    badd(GEOB, bkey(g.x, g.y), g);
  }
  console.log('geo features', GEO.length);
  GEO_BASE = GEO.length;
  recarveLoadedTiles();
  // river lines that cross a waterfall are drawn in two pieces: down to the lip, and on from the plunge pool
  let ns = 0;
  for (const g of GEO) {
    if (g.k !== 'fall' || g.H < 4 || inF(g.x, g.y)) continue;
    fallGeom(g);
    const nx = -g.dy,
      ny = g.dx;
    eachB2(SBUCK, g.x - 150, g.y - 150, g.x + 150, g.y + 150, (w, j) => {
      const wy = WAYS[w];
      if (wy.cl !== 10) return;
      const a = wy.nodes[j],
        b = wy.nodes[j + 1];
      const ua = (NX[a] - g.x) * g.dx + (NY[a] - g.y) * g.dy,
        ub = (NX[b] - g.x) * g.dx + (NY[b] - g.y) * g.dy;
      if (ua * ub >= 0) return;
      const t = ua / (ua - ub),
        cx = NX[a] + (NX[b] - NX[a]) * t,
        cy = NY[a] + (NY[b] - NY[a]) * t;
      if (Math.abs((cx - g.x) * nx + (cy - g.y) * ny) > g.Lc) return;
      if (!wy.fs) wy.fs = new Map();
      wy.fs.set(j, { g, up: ua < 0 ? a : b, cx, cy });
      ns++;
    });
  }
  if (ns) console.log('river lines split at falls', ns);
}
function geoIn(x0, y0, x1, y1, fn) {
  for (const g of GEO) if (g.x >= x0 && g.x <= x1 && g.y >= y0 && g.y <= y1) fn(g);
}
function gz(g) {
  if (g.z === null) g.z = hAt(g.x, g.y);
  return g.z;
}
function stepGeo(dt) {
  if (!GEO.length || !dt) return;
  const vr = viewRect(300),
    wx = WIND[0] * windS * 0.5,
    wy = WIND[1] * windS * 0.5,
    cold = Math.max(0.4, Math.min(1.5, (12 - TEMP) / 10));
  geoIn(vr[0], vr[1], vr[2], vr[3], g => {
    const z = gz(g);
    if (g.k === 'geyser') {
      g.next -= dt;
      if (g.dome > 0) {
        g.dome -= dt;
        if (g.dome <= 0) g.erupt = g.big ? 4 : 2.4;
      } else if (g.erupt > 0) {
        g.erupt -= dt;
        const big = g.big,
          n = big ? 26 : 18;
        for (let q = 0; q < n; q++) {
          const v = (big ? 28 : 16) + R() * (big ? 8 : 7) * (g.h40 ? 1.6 : 1);
          addP({
            t: 6,
            x: g.x + (R() - 0.5) * 2,
            y: g.y + (R() - 0.5) * 2,
            z: z + 0.5,
            vx: (R() - 0.5) * 2.2 + wx * 0.4,
            vy: (R() - 0.5) * 2.2 + wy * 0.4,
            vz: v,
            life: (v / 9.8) * 2,
            max: (v / 9.8) * 2,
            c: [230, 240, 250],
            s: 1.4
          });
        }
        for (let q = 0; q < 3; q++)
          addP({
            t: 1,
            x: g.x + (R() - 0.5) * 4,
            y: g.y + (R() - 0.5) * 4,
            z: z + R() * (big ? 50 : 18),
            vx: wx,
            vy: wy,
            vz: 3 + R() * 3,
            life: 6,
            max: 6,
            c: [244, 246, 250],
            s: big ? 9 : 6,
            a: 0.65
          });
      } else {
        if (R() < dt * (g.rare ? 3 : 1.5) * cold)
          addP({
            t: 1,
            x: g.x + (R() - 0.5) * g.pool,
            y: g.y + (R() - 0.5) * g.pool,
            z: z + 0.3,
            vx: wx,
            vy: wy,
            vz: 1.5 + R() * 1.5,
            life: 4,
            max: 4,
            c: [238, 242, 246],
            s: g.rare ? 5 : 3,
            a: 0.5
          });
        if (g.next <= 0) {
          if (g.rare) {
            g.next = 60 + R() * 120;
            if (h32(Math.floor(gameMin / 1440), g.id, 9) < 0.04 && (gameMin % 1440) / 60 > 12 && !g.done) {
              g.done = Math.floor(gameMin / 1440);
              g.big = 1;
              g.dome = 0.8;
              toast('Geysir is erupting!');
            }
          } else {
            g.next = 25 + R() * 45;
            g.big = 0;
            g.h40 = R() < 0.12;
            g.dome = 0.7;
          }
        }
      }
    } else if (g.k === 'hot') {
      if (R() < dt * (g.pool > 3 ? 3 : 1.2) * cold)
        addP({
          t: 1,
          x: g.x + (R() - 0.5) * g.pool,
          y: g.y + (R() - 0.5) * g.pool,
          z: z + 0.2,
          vx: wx,
          vy: wy,
          vz: 1.2 + R(),
          life: 3.5,
          max: 3.5,
          c: [238, 242, 246],
          s: 3,
          a: 0.45
        });
    } else if (g.k === 'fum') {
      if (R() < dt * 3 * cold)
        addP({
          t: 1,
          x: g.x + (R() - 0.5) * 2,
          y: g.y + (R() - 0.5) * 2,
          z: z + 0.3,
          vx: wx + (R() - 0.5),
          vy: wy + (R() - 0.5),
          vz: 4 + R() * 3,
          life: 4,
          max: 4,
          c: [240, 242, 244],
          s: 3.5,
          a: 0.55
        });
    } else if (g.k === 'plant') {
      for (let s = 0; s < 4; s++)
        if (R() < dt * 2.2) {
          const ox = (h32(g.id, s, 1) - 0.5) * 240,
            oy = (h32(g.id, s, 2) - 0.5) * 240;
          addP({
            t: 1,
            x: g.x + ox,
            y: g.y + oy,
            z: hAt(g.x + ox, g.y + oy) + 12,
            vx: wx * 1.4,
            vy: wy * 1.4,
            vz: 5 + R() * 4,
            life: 14,
            max: 14,
            c: [246, 248, 250],
            s: 30,
            a: 0.55
          });
        }
    } else if (g.k === 'fall' && K >= 0.25) {
      const rate = Math.min(10, (g.W * g.H) / 120 + 0.6);
      if (R() < dt * rate) {
        const s = (R() - 0.5) * g.W;
        addP({
          t: 1,
          x: g.x + g.dx * (2 + R() * 3) - g.dy * s,
          y: g.y + g.dy * (2 + R() * 3) + g.dx * s,
          z: fallBase(g) + 0.5,
          vx: wx * 0.5 + g.dx * 1.5,
          vy: wy * 0.5 + g.dy * 1.5,
          vz: 1.5 + R() * 2,
          life: 3,
          max: 3,
          c: [236, 242, 248],
          s: Math.min(8, 2 + g.H / 12),
          a: 0.5
        });
      }
    }
  });
}
function fallBase(g) {
  if (inF(g.x, g.y)) return hAt(g.x + g.dx * 6, g.y + g.dy * 6);
  fallGeom(g);
  return g.zb;
}
function drawGeo() {
  if (!GEO.length || K < 0.12) return;
  const vr = viewRect(200),
    k = K;
  const P = (x, y, z) => [PXw(x, y) * k - cx0, (PYw(x, y) - z) * k - cy0];
  const disc = (x, y, z, r, col, sq) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * 6.283;
      const p = P(x + Math.cos(a) * r, y + Math.sin(a) * r * (sq || 1), z);
      i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
    }
    ctx.closePath();
    ctx.fill();
  };
  const quad = (pts, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    pts.forEach((q, i) => {
      const p = P(q[0], q[1], q[2]);
      i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
    });
    ctx.closePath();
    ctx.fill();
  };
  geoIn(vr[0], vr[1], vr[2], vr[3], g => {
    const z = gz(g);
    if (g.k === 'geyser' || g.k === 'hot') {
      const r = g.pool;
      if (g.k === 'geyser') {
        disc(g.x, g.y, z + 0.02, r * 2.4, C_([196, 190, 170], 1));
        disc(g.x + r * 0.3, g.y - r * 0.2, z + 0.03, r * 1.5, C_([214, 206, 184], 1));
      } else disc(g.x, g.y, z + 0.02, r * 1.5, C_([200, 180, 140], 1));
      disc(g.x, g.y, z + 0.04, r, C_(g.k === 'geyser' || g.blue ? [54, 170, 200] : [120, 150, 140], 1));
      disc(g.x, g.y, z + 0.05, r * 0.45, C_(g.k === 'geyser' || g.blue ? [30, 120, 170] : [90, 120, 110], 1));
      if (g.dome > 0) {
        const h = (1 - g.dome / 0.8) * 2.2;
        disc(g.x, g.y, z + 0.05 + h, r * 0.8, 'rgba(70,170,220,.85)');
      }
      if (g.k === 'geyser' && g.erupt > 0 && k >= 0.4) {
        const hh = (g.big ? 50 : 16) * Math.min(1, (g.big ? 4 : 2.4) - g.erupt + 0.3);
        const a = P(g.x, g.y, z),
          b = P(g.x, g.y, z + hh);
        ctx.strokeStyle = 'rgba(236,244,250,.8)';
        ctx.lineWidth = Math.max(2, k * r * 0.6);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
    } else if (g.k === 'fall') {
      if (g.H * k < 3 && g.W * k < 3) return;
      drawFall(g, P, quad, disc);
    }
  });
}
/* waterfalls are cut into the terrain itself, in one of two ways:
   - over a slope or escarpment (Skógafoss, Seljalandsfoss): the slope that the 300 m heights smear out becomes one cliff,
     along the contour line through the falls, so it has the run of the real hillside;
   - in open country (Gullfoss, Dettifoss): the falls are the head of a canyon that follows the river downstream and gets
     shallower with distance. */
function fallGeom(g) {
  if (g.zt !== undefined) return;
  if (g.name === 'Hraunfossar') {
    springFalls(g);
    return;
  }
  {
    // rivers are mapped in the direction they run; without one near, water runs downhill
    const r = nearRiver(g, 120);
    let back;
    if (r) {
      const ns = WAYS[r[0]].nodes,
        a = ns[r[1]],
        b = ns[r[1] + 1];
      back = (NX[b] - NX[a]) * g.dx + (NY[b] - NY[a]) * g.dy < 0;
    } else
      back = hInterp(g.x + g.dx * 120, g.y + g.dy * 120) > hInterp(g.x - g.dx * 120, g.y - g.dy * 120) + 3;
    if (back) {
      g.dx = -g.dx;
      g.dy = -g.dy;
    }
  }
  const mid = hInterp(g.x, g.y),
    drop = hInterp(g.x - g.dx * 150, g.y - g.dy * 150) - hInterp(g.x + g.dx * 150, g.y + g.dy * 150);
  g.cliff = g.H >= 18 && drop > g.H * 0.5;
  g.Lc = g.W / 2 + 30;
  if (g.cliff) {
    // face the falls straight down the slope
    const sx = hInterp(g.x - 70, g.y) - hInterp(g.x + 70, g.y),
      sy = hInterp(g.x, g.y - 70) - hInterp(g.x, g.y + 70),
      s = Math.hypot(sx, sy);
    if (s > 4 && (sx * g.dx + sy * g.dy) / s > 0.2) {
      g.dx = sx / s;
      g.dy = sy / s;
    }
    g.zb = Math.max(1, mid - g.H / 2);
    g.zt = g.zb + g.H;
    g.mid = mid;
    g.R = Math.max(170, Math.min(520, g.H * 4 + 120));
    riverWidth(g);
  } else {
    riverWidth(g);
    g.zb = Math.max(1, mid - g.H);
    g.zt = g.zb + g.H;
    g.wc = g.W / 2 + 12 + g.H * 0.2;
    g.path = riverBelow(g, Math.max(320, Math.min(2400, g.H * 40)), 1);
    g.above = riverBelow(g, 700, -1);
    let r = 0;
    for (const p of g.path) r = Math.max(r, Math.hypot(p[0] - g.x, p[1] - g.y));
    g.R = r + g.wc + 170;
  }
}
/* Hraunfossar: no river falls here. Water that has run under the lava field comes out of its edge in hundreds of small
   springs, along the north bank of Hvítá */
function springFalls(g) {
  const wet = (x, y) => clsFast(Math.floor((x - C.OX) / DCS), Math.floor((y - C.OY) / DCS)) === 2;
  g.springs = [];
  g.dx = 0;
  g.dy = 1;
  g.R = g.Lc = 0;
  g.zt = g.zb = hInterp(g.x, g.y);
  for (let i = 0; i < 150; i++) {
    const x = g.x + 60 - i * 4.7 + h32(i, 3, 95) * 5;
    let y = g.y + 120;
    // from the south, over the water, to the far bank
    while (y > g.y - 260 && !wet(x, y)) y -= 4;
    if (y <= g.y - 260) continue;
    while (y > g.y - 260 && wet(x, y)) y -= 4;
    if (h32(i, 4, 95) > 0.25) g.springs.push([x, y, 1 + h32(i, 5, 95) * 2.6]);
  }
}
function drawSprings(g, P) {
  for (let i = 0; i < g.springs.length; i++) {
    const [x, y, w] = g.springs[i],
      zb = hAt(x, y + 9),
      zt = Math.max(hAt(x, y - 9), zb + 2 + h32(i, 6, 95) * 5);
    const a = P(x - w / 2, y - 5, zt),
      b = P(x + w / 2, y - 5, zt),
      c = P(x + w * 0.75, y + 7, zb),
      d = P(x - w * 0.75, y + 7, zb);
    ctx.fillStyle = C_([208, 228, 238], 1);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.lineTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fill();
    const t = (time * 0.9 + h32(i, 7, 95)) % 1;
    ctx.fillStyle = '#fff';
    ctx.fillRect(
      a[0] + (d[0] - a[0]) * t + (w * K) / 3,
      a[1] + (d[1] - a[1]) * t,
      Math.max(1, K),
      Math.max(1, K * 2)
    );
  }
}
/* falls take the full width of a river that is mapped as an area; g.cs is how far its middle lies to the side */
function riverWidth(g) {
  g.cs = 0;
  const wet = (s, o) =>
    clsFast(
      Math.floor((g.x - g.dy * s + g.dx * o - C.OX) / DCS),
      Math.floor((g.y + g.dx * s + g.dy * o - C.OY) / DCS)
    ) === 2;
  let best = null;
  for (const o of [-35, -25, -15, -5]) {
    let s0 = null;
    for (let d = 0; d <= 24 && s0 === null; d += 6) s0 = wet(d, o) ? d : wet(-d, o) ? -d : null;
    if (s0 === null) continue;
    let l = s0,
      r = s0;
    while (r - s0 < 130 && wet(r + 5, o)) r += 5;
    while (s0 - l < 130 && wet(l - 5, o)) l -= 5;
    if (r - s0 >= 130 || s0 - l >= 130) continue;
    if (!best || r - l < best[1] - best[0]) best = [l, r];
  }
  if (!best || best[1] - best[0] < g.W * 0.7) return;
  g.W = best[1] - best[0] + 6;
  g.cs = (best[0] + best[1]) / 2;
  g.Lc = g.W / 2 + 30 + Math.abs(g.cs);
}
/* the course of the river below (dir 1) or above (dir -1) a waterfall as [x, y, metres from the falls], up to len m */
let RNEXT = null, // first node of a river way -> the way
  RPREV = null; // last node -> the way
function riverBelow(g, len, dir) {
  const out = [[g.x, g.y, 0]];
  let L = 0;
  const add = (x, y) => {
    const p = out[out.length - 1],
      d = Math.hypot(x - p[0], y - p[1]);
    if (d < 1) return L < len;
    L += d;
    out.push([x, y, L]);
    return L < len;
  };
  const near = nearRiver(g, 120);
  if (!near) {
    add(g.x + g.dx * len * 0.5 * dir, g.y + g.dy * len * 0.5 * dir);
    return out;
  }
  if (!RNEXT) {
    RNEXT = new Map();
    RPREV = new Map();
    WAYS.forEach((wy, w) => {
      if (wy.cl !== 10) return;
      const last = wy.nodes[wy.nodes.length - 1];
      if (!RNEXT.has(wy.nodes[0])) RNEXT.set(wy.nodes[0], w);
      if (!RPREV.has(last)) RPREV.set(last, w);
    });
  }
  const j0 = near[1];
  let ns = WAYS[near[0]].nodes;
  const a = ns[j0],
    b = ns[j0 + 1],
    fwd = ((NX[b] - NX[a]) * g.dx + (NY[b] - NY[a]) * g.dy) * dir >= 0;
  for (let j = fwd ? j0 + 1 : j0, n = 0; n < 4000; n++, j += fwd ? 1 : -1) {
    if (j >= ns.length || j < 0) {
      const w = fwd ? RNEXT.get(ns[ns.length - 1]) : RPREV.get(ns[0]);
      if (w === undefined) break;
      ns = WAYS[w].nodes;
      j = fwd ? 1 : ns.length - 2;
    }
    if (!add(NX[ns[j]], NY[ns[j]])) break;
  }
  return out;
}
// the river segment nearest to a waterfall, as [way, segment], or null if none is within r metres
function nearRiver(g, r) {
  let out = null;
  eachB2(SBUCK, g.x - r, g.y - r, g.x + r, g.y + r, (w, j) => {
    const wy = WAYS[w];
    if (wy.cl !== 10) return;
    const a = wy.nodes[j],
      b = wy.nodes[j + 1],
      d = segDist(g.x, g.y, NX[a], NY[a], NX[b], NY[b]);
    if (d < r) {
      r = d;
      out = [w, j];
    }
  });
  return out;
}
function segDist(x, y, ax, ay, bx, by) {
  const ex = bx - ax,
    ey = by - ay,
    l = ex * ex + ey * ey,
    t = l ? Math.max(0, Math.min(1, ((x - ax) * ex + (y - ay) * ey) / l)) : 0;
  return Math.hypot(x - ax - ex * t, y - ay - ey * t);
}
const ss01 = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
function carveFalls(t) {
  const x0 = t.ox,
    y0 = t.oy,
    x1 = x0 + DT * DCS,
    y1 = y0 + DT * DCS;
  if (!t.cut) t.cut = new Set();
  let any = cutEdges(t);
  for (const g of GEO) {
    if (g.k !== 'fall' || g.H < 4 || t.cut.has(g)) continue;
    if (inF(g.x, g.y)) continue;
    fallGeom(g);
    if (g.springs) continue;
    if (g.x + g.R < x0 || g.x - g.R > x1 || g.y + g.R < y0 || g.y - g.R > y1) continue;
    t.cut.add(g);
    if (g.cliff ? cutCliff(t, g) : cutCanyon(t, g)) any = true;
  }
  return any;
}
/* cliffs that are mapped as lines (the low side is on the right): a step in the ground instead of a line on it */
function cutEdges(t) {
  if (t.edges || !CLIFFS.length) return false;
  t.edges = true;
  const R = 46,
    x0 = t.ox - R,
    y0 = t.oy - R,
    x1 = t.ox + DT * DCS + R,
    y1 = t.oy + DT * DCS + R;
  let D = null,
    any = false;
  for (const o of CLIFFS) {
    if (!o.bb) {
      o.bb = [1e9, 1e9, -1e9, -1e9];
      for (let i = 0; i < o.xs.length; i++) {
        o.bb[0] = Math.min(o.bb[0], o.xs[i]);
        o.bb[1] = Math.min(o.bb[1], o.ys[i]);
        o.bb[2] = Math.max(o.bb[2], o.xs[i]);
        o.bb[3] = Math.max(o.bb[3], o.ys[i]);
      }
    }
    if (o.bb[0] > x1 || o.bb[1] > y1 || o.bb[2] < x0 || o.bb[3] < y0) continue;
    if (!D) D = new Float32Array(DT * DT).fill(1e9);
    const last = o.xs.length - 1;
    for (let i = 0; i < last; i++) {
      const ax = o.xs[i],
        ay = o.ys[i],
        bx = o.xs[i + 1],
        by = o.ys[i + 1],
        L = Math.hypot(bx - ax, by - ay);
      if (!L) continue;
      const a0 = Math.max(0, Math.floor((Math.min(ax, bx) - R - t.ox) / DCS)),
        a1 = Math.min(DT - 1, Math.floor((Math.max(ax, bx) + R - t.ox) / DCS)),
        b0 = Math.max(0, Math.floor((Math.min(ay, by) - R - t.oy) / DCS)),
        b1 = Math.min(DT - 1, Math.floor((Math.max(ay, by) + R - t.oy) / DCS));
      for (let b = b0; b <= b1; b++)
        for (let a = a0; a <= a1; a++) {
          const x = t.ox + (a + 0.5) * DCS,
            y = t.oy + (b + 0.5) * DCS,
            u = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (L * L);
          if ((i === 0 && u < 0) || (i === last - 1 && u > 1)) continue;
          const d = segDist(x, y, ax, ay, bx, by);
          // y points south, so the right of the line is where this is positive
          if (d < Math.abs(D[a + b * DT]))
            D[a + b * DT] = ((bx - ax) * (y - ay) - (by - ay) * (x - ax) > 0 ? 1 : -1) * Math.max(0.01, d);
        }
    }
  }
  if (!D) return false;
  const falls = GEO.filter(
    g => g.k === 'fall' && g.H >= 4 && g.x > x0 - 400 && g.x < x1 + 400 && g.y > y0 - 400 && g.y < y1 + 400
  );
  for (let i = 0; i < D.length; i++) {
    const d = D[i];
    if (Math.abs(d) < R && falls.length) {
      // the cliff round a waterfall is cut with the falls
      const x = t.ox + ((i % DT) + 0.5) * DCS,
        y = t.oy + (Math.floor(i / DT) + 0.5) * DCS;
      if (falls.some(g => Math.hypot(x - g.x, y - g.y) < g.H * 2 + 60)) continue;
    }
    if (Math.abs(d) >= R || t.GT[i] === SEA || t.GT[i] === LAKE || t.GT[i] === GLACIER) continue;
    const f = 1 - Math.abs(d) / R;
    t.HT[i] = Math.round(Math.max(1, t.HT[i] - Math.sign(d) * 7 * f * Math.sqrt(f)));
    if (d > 0 && d < 11) t.GT[i] = SCREE;
    any = true;
  }
  return any;
}
function cutCliff(t, g) {
  let any = false;
  const a0 = Math.max(0, Math.floor((g.x - g.R - t.ox) / DCS)),
    a1 = Math.min(DT - 1, Math.floor((g.x + g.R - t.ox) / DCS)),
    b0 = Math.max(0, Math.floor((g.y - g.R - t.oy) / DCS)),
    b1 = Math.min(DT - 1, Math.floor((g.y + g.R - t.oy) / DCS));
  for (let b = b0; b <= b1; b++)
    for (let a = a0; a <= a1; a++) {
      const i = a + b * DT;
      if (t.GT[i] === SEA || t.GT[i] === GLACIER) continue;
      const x = t.ox + (a + 0.5) * DCS,
        y = t.oy + (b + 0.5) * DCS,
        d = Math.hypot(x - g.x, y - g.y),
        w = 1 - ss01((d - g.R * 0.4) / (g.R * 0.6));
      if (w <= 0) continue;
      // the cliff line wanders a little, except right at the falls
      const h = hInterp(x, y) + (vn(x / 45 + 2, y / 45) - 0.5) * Math.min(1, d / 90) * g.H * 0.5,
        up = h >= g.mid,
        want = up ? Math.max(h, g.zt + (h - g.mid) * 0.15) : Math.min(h, g.zb + (h - g.mid) * 0.12);
      t.HT[i] = Math.round(Math.max(1, t.HT[i] + (want - t.HT[i]) * w));
      if (t.GT[i] !== LAKE && Math.abs(h - g.mid) < g.H * 0.16) t.GT[i] = SCREE;
      any = true;
    }
  return any;
}
function cutCanyon(t, g) {
  let any = false;
  const wall = 14,
    out = g.wc + wall,
    far = out + 150,
    end = g.path[g.path.length - 1][2];
  const near = g.path.filter(
    p => p[0] > t.ox - 900 && p[1] > t.oy - 900 && p[0] < t.ox + 1620 && p[1] < t.oy + 1620
  );
  if (near.length < 1) return false;
  for (let b = 0; b < DT; b++)
    for (let a = 0; a < DT; a++) {
      const i = a + b * DT;
      if (t.GT[i] === SEA || t.GT[i] === GLACIER) continue;
      const x = t.ox + (a + 0.5) * DCS,
        y = t.oy + (b + 0.5) * DCS;
      if (Math.abs(x - g.x) > g.R || Math.abs(y - g.y) > g.R) continue;
      let d = 1e9,
        s = 0;
      for (let q = 1; q < g.path.length; q++) {
        const p = g.path[q - 1],
          r = g.path[q];
        if (Math.min(p[0], r[0]) - far > x || Math.max(p[0], r[0]) + far < x) continue;
        if (Math.min(p[1], r[1]) - far > y || Math.max(p[1], r[1]) + far < y) continue;
        const e = segDist(x, y, p[0], p[1], r[0], r[1]);
        if (e < d) {
          d = e;
          s = p[2];
        }
      }
      // a river wider than the canyon drops as a whole, never just a strip along its middle
      const wet = t.GT[i] === LAKE;
      if (d > (wet ? out + 150 : out)) continue;
      const u = (x - g.x) * g.dx + (y - g.y) * g.dy;
      if (u < 7 && s < out * 1.3) continue;
      let du = 1e9;
      for (let q = 1; q < g.above.length; q++)
        du = Math.min(du, segDist(x, y, g.above[q - 1][0], g.above[q - 1][1], g.above[q][0], g.above[q][1]));
      if (du < d) continue; // nearer to the river above the falls // the river above the lip
      const side = wet ? 1 : 1 - ss01((d + (vn(x / 30, y / 30 + 5) - 0.5) * 12 - g.wc) / wall),
        f = side * (1 - ss01((s / end - 0.45) / 0.55));
      if (f <= 0.02) continue;
      t.HT[i] = Math.round(Math.max(1, t.HT[i] - g.H * f));
      if (t.GT[i] !== LAKE) t.GT[i] = SCREE;
      any = true;
    }
  return any;
}
function placeFall(x, y) {
  if (inF(x, y)) {
    toast('Waterfalls can go anywhere outside the capital area');
    return;
  }
  let dx = hAt(x - 20, y) - hAt(x + 20, y),
    dy = hAt(x, y - 20) - hAt(x, y + 20);
  let L = Math.hypot(dx, dy);
  if (L < 0.5) {
    const a = R() * 6.283;
    dx = Math.cos(a);
    dy = Math.sin(a);
    L = 1;
  }
  const g = {
    x,
    y,
    k: 'fall',
    name: '',
    geo: 1,
    id: GEO.length,
    H: 25,
    W: 12,
    dx: dx / L,
    dy: dy / L,
    z: null
  };
  GEO.push(g);
  fallGeom(g);
  for (const t of TILES.values()) {
    if (carveFalls(t)) t.mod = true;
  }
  CACHE.clear();
  cachePx = 0;
  nearB(x, y, g.R + 60, b => {
    const nz = hAt(b.cx, b.cy);
    if (nz !== b.z) {
      b.z = nz;
      dirtyB(b);
    }
  });
  toast('Foss · a new waterfall');
}
function recarveLoadedTiles() {
  let n = 0;
  for (const t of TILES.values())
    if (!t.mod && carveFalls(t)) {
      n++;
      eachB(BBUCK, t.ox, t.oy, t.ox + DT * DCS, t.oy + DT * DCS, b => {
        if (!inF(b.cx, b.cy)) {
          b.z = dz(t, b.cx, b.cy);
          dirtyB(b);
        }
      });
    }
  if (n) {
    CACHE.clear();
    cachePx = 0;
  }
}
function drawFall(g, P, quad, disc) {
  const k = K;
  fallGeom(g);
  if (g.springs) {
    drawSprings(g, P);
    return;
  }
  const dx = g.dx,
    dy = g.dy,
    nx = -dy,
    ny = dx,
    hw = g.W / 2;
  let zt, zb;
  if (inF(g.x, g.y)) {
    zb = hAt(g.x + dx * 6, g.y + dy * 6);
    zt = zb + g.H;
  } else {
    const px = g.x + nx * (g.cs || 0),
      py = g.y + ny * (g.cs || 0);
    zt = hAt(px - dx * 14, py - dy * 14);
    zb = Math.min(hAt(px + dx * 16, py + dy * 16), zt - 1);
  }
  const cs = g.cs || 0,
    L = (s, o, z) => [g.x + nx * (s + cs) + dx * o, g.y + ny * (s + cs) + dy * o, z],
    oT = -6,
    oB = 9;
  const front = faces(dx, dy) > -0.2;
  // white water running up to the lip
  if (front || k > 0.5)
    quad(
      [
        L(-hw * 0.9, oT - 7, zt + 0.2),
        L(hw * 0.9, oT - 7, zt + 0.2),
        L(hw * 0.9, oT, zt),
        L(-hw * 0.9, oT, zt)
      ],
      front ? 'rgba(206,226,236,.85)' : 'rgba(206,226,236,.45)'
    );
  if (!front) return; // seen from behind: the falls are hidden by their own cliff
  // plunge pool and foam
  const pr = Math.min(hw + 4, 34),
    pn = Math.max(1, Math.round(hw / pr));
  for (let i = 0; i < pn; i++) {
    const s = pn === 1 ? 0 : -hw + pr + ((g.W - 2 * pr) * i) / (pn - 1),
      c = L(s, oB + 5, zb);
    disc(c[0], c[1], zb + 0.3, pr, 'rgba(86,140,162,.9)', 0.75);
    disc(c[0] - dx * 3, c[1] - dy * 3, zb + 0.5, pr * 0.8, 'rgba(236,244,248,.8)', 0.55);
  }
  // the falling water, hugging the rock face from the lip down to the pool
  quad([L(-hw, oB, zb), L(hw, oB, zb), L(hw * 0.9, oT, zt), L(-hw * 0.9, oT, zt)], 'rgba(214,232,242,.94)');
  const ns = Math.max(2, Math.min(34, Math.round((g.W * k) / 3)));
  ctx.lineWidth = Math.max(1, k * 0.5);
  for (let i = 0; i < ns; i++) {
    const ph = h32(g.id, i, 5),
      s = -hw + ((i + 0.2 + ph * 0.6) * g.W) / ns,
      sp = (1.1 + h32(g.id, i, 6) * 0.5) * Math.min(1.4, 5 / Math.sqrt(g.H));
    // a still, darker strand where the rock shows through, and bright water falling over it
    const q = t => P(...L(s * (1 - 0.1 * (1 - t)), oT + (oB - oT) * t, zt - (zt - zb) * t));
    if (ph < 0.35) {
      const a = q(0),
        b = q(0.55 + ph);
      ctx.strokeStyle = 'rgba(150,178,192,.55)';
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.95)';
    for (let j = 0; j < 2; j++) {
      const t1 = (time * sp + ph + j * 0.5) % 1,
        a = q(t1),
        b = q(Math.min(1, t1 + 0.18));
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.stroke();
    }
  }
}
function geoCard(g) {
  const T = {
    geyser: ['Goshver', 'Geyser'],
    hot: ['Hver', 'Hot spring'],
    fum: ['Gufuhver', 'Fumarole'],
    plant: ['Jarðvarmavirkjun', 'Geothermal power plant'],
    fall: ['Foss', 'Waterfall']
  }[g.k];
  const act =
    g.k === 'geyser'
      ? g.erupt > 0
        ? 'Erupting!'
        : g.dome > 0
          ? 'The water is bulging up…'
          : g.rare
            ? 'Steaming quietly'
            : 'Building up pressure'
      : g.k === 'fall'
        ? 'Falling ' + Math.round(g.H) + ' m'
        : g.k === 'plant'
          ? 'Making power and hot water'
          : 'Steaming';
  return {
    h:
      '<h3>' +
      (g.name || T[0]) +
      '</h3><div class="sub">' +
      T[0] +
      ' · ' +
      T[1] +
      '</div><div class="act">' +
      act +
      '</div>' +
      (g.k === 'fall'
        ? '<div class="row"><span>Height</span><span>' +
          Math.round(g.H) +
          ' m</span></div><div class="row"><span>Width</span><span>about ' +
          Math.round(g.W) +
          ' m</span></div>'
        : '') +
      '<div class="row"><span>Area</span><span>' +
      placeName(g.x, g.y) +
      '</span></div>' +
      (GEOFACT[g.name]
        ? '<p class="fact" style="margin:.5em 0 0;font-size:12px;opacity:.85">' + GEOFACT[g.name] + '</p>'
        : '') +
      (follow === g ? '' : '<button class="btn" id="dofollow">Look here</button>'),
    m: (g.name || T[1]) + ' · ' + act
  };
}
