/**
 * Icebergs
 *
 * Ice broken off the glaciers that end in lagoons (Jökulsárlón, Fjallsárlón, Breiðárlón and smaller ones), and the blocks
 * of it that the sea throws up on the black beach at the lagoon's mouth (Breiðamerkursandur, the Diamond Beach).
 *
 * Functions: initBergs, drawBergs
 * State and constants: LAGOONS, BERGS
 */

// lat, lon, radius in metres, share of the spots that hold a berg
const LAGOONS = [
  [64.072, -16.215, 3600, 0.3],
  [64.017, -16.38, 1700, 0.26],
  [64.035, -16.31, 1300, 0.12],
  [64.29, -15.57, 1100, 0.2],
  [64.418, -15.4, 1000, 0.16],
  [63.99, -16.87, 600, 0.12],
  [63.53, -19.37, 500, 0.12]
];
let BERGS = null;
function initBergs() {
  BERGS = [];
  const wet = (x, y) => clsFast(Math.floor((x - C.OX) / DCS), Math.floor((y - C.OY) / DCS));
  LAGOONS.forEach((l, n) => {
    const [cx, cy] = LL(l[0], l[1]),
      R0 = l[2];
    for (let y = cy - R0; y < cy + R0; y += 62)
      for (let x = cx - R0; x < cx + R0; x += 62) {
        const i = Math.round(x),
          j = Math.round(y),
          px = x + (h32(i, j, 81) - 0.5) * 56,
          py = y + (h32(i, j, 82) - 0.5) * 56;
        // they lie in crowds, blown together by the wind, with open water between
        const crowd = vn(px / 420 + n * 7, py / 420) * 1.5 - 0.2;
        if (h32(i, j, 83) > l[3] * 2 * crowd || Math.hypot(px - cx, py - cy) > R0) continue;
        const r = 4 + Math.pow(h32(i, j, 84), 3) * 30;
        let ok = true;
        for (let q = 0; q < 8 && ok; q++)
          ok = wet(px + Math.cos(q * 0.785) * (r + 9), py + Math.sin(q * 0.785) * (r + 9)) === 2;
        if (ok) BERGS.push({ x: px, y: py, r, h: r * (0.3 + h32(i, j, 85) * 0.45), s: i * 31 + j, sea: 0 });
      }
  });
  // stranded ice on the beach, close to the water on both sides of the river mouth
  const [bx, by] = LL(64.0443, -16.1775);
  for (let n = 0; n < 2600; n++) {
    const x = bx + (h32(n, 1, 86) - 0.5) * 1900,
      y = by + (h32(n, 2, 86) - 0.5) * 1500;
    if (wet(x, y) !== 0 || Math.hypot(x - bx, y - by) > 950) continue;
    if (wet(x + 18, y + 26) !== 1 && wet(x - 10, y + 30) !== 1 && wet(x + 34, y + 6) !== 1) continue;
    const r = 0.7 + Math.pow(h32(n, 3, 86), 2) * 3.4;
    BERGS.push({ x, y, r, h: r * (0.7 + h32(n, 4, 86) * 0.7), s: n, sea: 1 });
  }
  BERGS.sort((a, b) => a.y - b.y);
}
function drawBergs() {
  const k = K;
  if (k < 0.05 || !MASKO) return;
  if (!BERGS) initBergs();
  const vr = viewRect(60),
    seen = [];
  for (const b of BERGS) {
    if (b.x < vr[0] || b.y < vr[1] || b.x > vr[2] || b.y > vr[3] || b.r * k < (b.sea ? 0.7 : 0.8)) continue;
    seen.push([PYw(b.x, b.y), b]);
  }
  seen.sort((a, b) => a[0] - b[0]);
  for (const [, b] of seen) {
    const drift = b.sea ? 0 : 2.5,
      x = b.x + Math.sin(time * 0.021 + b.s) * drift,
      y = b.y + Math.cos(time * 0.017 + b.s * 1.7) * drift,
      z = hAt(b.x, b.y) + 0.1,
      n = b.r * k < 4 ? 5 : 8,
      lo = [],
      hi = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + h32(b.s, 1, 88),
        r = b.r * (0.72 + h32(b.s, i, 89) * 0.5),
        u = 0.46 + h32(b.s, i, 90) * 0.34,
        c = Math.cos(a),
        s = Math.sin(a) * 0.8,
        px = x + c * r,
        py = y + s * r,
        tx = x + c * r * u,
        ty = y + s * r * u;
      lo.push([PXw(px, py) * k - cx0, (PYw(px, py) - z) * k - cy0]);
      hi.push([PXw(tx, ty) * k - cx0, (PYw(tx, ty) - z - b.h * (0.6 + h32(b.s, i, 91) * 0.6)) * k - cy0]);
    }
    const poly = (p, col) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
      ctx.closePath();
      ctx.fill();
    };
    if (!b.sea && b.r * k > 3)
      // ice under the surface
      poly(
        lo.map(q => [q[0], q[1] + b.r * k * 0.16]),
        'rgba(120,186,200,' + (0.34 * (1 - nightK * 0.7)).toFixed(2) + ')'
      );
    const blue = h32(b.s, 5, 92) > 0.72;
    for (let i = 0; i < n; i++) {
      // only the sides that face the viewer
      const j = (i + 1) % n,
        p = lo[i],
        q = lo[j];
      const front = (q[0] - p[0]) * (hi[i][1] - p[1]) - (q[1] - p[1]) * (hi[i][0] - p[0]);
      if (front > 0) continue;
      const sh = (q[0] - p[0]) / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1),
        m = 0.86 + 0.1 * Math.abs(sh) + (p[1] > q[1] ? 0.06 : -0.06);
      poly([p, q, hi[j], hi[i]], C_(blue ? [110 * m, 186 * m, 218 * m] : [172 * m, 208 * m, 224 * m], 1));
    }
    poly(hi, C_(blue ? [186, 226, 240] : [238, 246, 250], 1));
    if (!b.sea && b.r * k > 6 && h32(b.s, 7, 93) > 0.6) {
      // a band of volcanic ash from an old eruption
      ctx.strokeStyle = C_([128, 138, 146], 1);
      ctx.lineWidth = Math.max(1, b.r * k * 0.07);
      ctx.beginPath();
      const m1 = [(hi[0][0] + hi[1][0]) / 2, (hi[0][1] + hi[1][1]) / 2],
        q = n >> 1,
        m2 = [(hi[q][0] + hi[q + 1][0]) / 2, (hi[q][1] + hi[q + 1][1]) / 2];
      ctx.moveTo(m1[0], m1[1]);
      ctx.lineTo(m2[0], m2[1]);
      ctx.stroke();
    }
  }
}
