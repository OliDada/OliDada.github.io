/**
 * Frame rendering
 *
 * Which chunks are visible, prefetching, the chunk cache and draw(), which paints one frame.
 *
 * Functions: drawFallback, chunkLists, prefetchPan, prefetchIdle, prefetchLevel, chunkList, ensure, ensure0, draw,
 *     tintCol, litLayer, drawPoolSteam, drawLamps, lavaQuad, drawLava, drawFlood,
 *     drawLabels, drawCompass, drawCursor, itemHill
 * State and constants: pfLast, pfVel, pending, RT
 */

function drawFallback(k) {
  const sv = [li, K, camX, camY];
  oA.imageSmoothingEnabled = false;
  try {
    {
      const L2 = Math.max(0, li - 3),
        k2 = LEVELS[L2],
        f = k / k2;
      if (L2 < li) {
        li = L2;
        K = k2;
        camX = sv[2] / f;
        camY = sv[3] / f;
        const { cch, dch, fch } = chunkLists(k2);
        const dl = performance.now() + (ZM ? 9 : 5);
        for (const [lst, t] of [
          [cch, 3],
          [dch, 4],
          [fch, 0]
        ])
          for (const [i, j] of lst) {
            const e = ensure(L2, t, i, j, dl);
            if (e && !e.empty)
              oA.drawImage(
                e.cv,
                Math.round(e.ox * f - cx0),
                Math.round(e.oy * f - cy0),
                Math.ceil(e.w * f),
                Math.ceil(e.h * f)
              );
          }
        li = sv[0];
        K = sv[1];
        camX = sv[2];
        camY = sv[3];
      }
    }
    for (const L2 of [li + 1, li - 1, li + 2, li - 2, li + 3]) {
      if (L2 < 0 || L2 >= LEVELS.length) continue;
      const k2 = LEVELS[L2],
        f = k / k2;
      li = L2;
      K = k2;
      camX = sv[2] / f;
      camY = sv[3] / f;
      const { cch, dch, fch } = chunkLists(k2);
      let n = 0;
      for (const [lst, t] of [
        [cch, 3],
        [dch, 4],
        [fch, 0]
      ])
        for (const [i, j] of lst) {
          const e = getChunk(L2, t, i, j);
          if (e && !e.empty) {
            oA.drawImage(
              e.cv,
              Math.round(e.ox * f - cx0),
              Math.round(e.oy * f - cy0),
              Math.ceil(e.w * f),
              Math.ceil(e.h * f)
            );
            n++;
          }
        }
      li = sv[0];
      K = sv[1];
      camX = sv[2];
      camY = sv[3];
      if (n > (cch.length + dch.length + fch.length) * 0.85) break;
    }
  } finally {
    li = sv[0];
    K = sv[1];
    camX = sv[2];
    camY = sv[3];
  }
}
function chunkLists(k) {
  const vrBig = viewRect(0, 2100),
    vr0 = viewRect(0, 150);
  const useD = k >= DKMIN;
  const dch = useD
    ? chunkList(
        Math.max(C.OX, vrBig[0]),
        Math.max(C.OY, vrBig[1]),
        Math.min(C.x1, vrBig[2]),
        Math.min(C.y1, vrBig[3]),
        CCF(k) * DCS,
        C.OX,
        C.OY,
        t => zTop(C, t),
        k
      ).filter(([i, j]) => !chunkInF(i, j, CCF(k)))
    : [];
  const cch = !useD
    ? chunkList(
        Math.max(C.OX, vrBig[0]),
        Math.max(C.OY, vrBig[1]),
        Math.min(C.x1, vrBig[2]),
        Math.min(C.y1, vrBig[3]),
        CCC(k) * C.CS,
        C.OX,
        C.OY,
        t => zTop(C, t),
        k
      )
    : [];
  const fch =
    k >= FMIN
      ? chunkList(
          Math.max(F.OX, vr0[0]),
          Math.max(F.OY, vr0[1]),
          Math.min(F.x1 - 1, vr0[2]),
          Math.min(F.y1 - 1, vr0[3]),
          CCF(k) * F.CS,
          F.OX,
          F.OY,
          t => zTop(F, t),
          k
        )
      : [];
  const bch =
    k < BMIN
      ? chunkList(vrBig[0], vrBig[1], vrBig[2], vrBig[3], CCF(k) * 10, GOX, GOY, () => 900, k)
      : k < DIRECT
        ? chunkList(vr0[0], vr0[1], vr0[2], vr0[3], CCF(k) * 10, GOX, GOY, t => zTop(C, t) + 85, k)
        : [];
  const pch =
    k >= 0.4 ? chunkList(vr0[0], vr0[1], vr0[2], vr0[3], CCF(k) * 10, GOX, GOY, t => zTop(C, t) + 15, k) : [];
  return { cch, dch, fch, bch, pch };
}
/* while zooming in, render the next level's chunks ahead of time (camera as it will be when that level takes over) */
let pfLast = [0, 0],
  pfVel = [0, 0];
function prefetchPan(budget) {
  const dx = camX - pfLast[0],
    dy = camY - pfLast[1];
  pfLast = [camX, camY];
  pfVel = [pfVel[0] * 0.8 + dx * 0.2, pfVel[1] * 0.8 + dy * 0.2];
  const sp = Math.hypot(pfVel[0], pfVel[1]);
  if (sp < 0.5 || ZM || TR) return;
  const sv = [camX, camY],
    L = li,
    k = K;
  const ux = pfVel[0] / sp,
    uy = pfVel[1] / sp;
  camX += ux * VW * 0.6;
  camY += uy * VH * 0.6;
  try {
    if (window.__nopf) return;
    const { cch, dch, fch, bch, pch } = chunkLists(k);
    for (const [lst, t] of [
      [fch, 0],
      [dch, 4],
      [cch, 3],
      [bch, 1],
      [pch, 5]
    ])
      for (const [i, j] of lst) {
        if (getChunk(L, t, i, j)) continue;
        ensure(L, t, i, j, performance.now() + budget);
        return;
      }
  } finally {
    // one chunk per spare frame
    camX = sv[0];
    camY = sv[1];
  }
}
/* while nothing moves: quietly make the ground just outside the view, then the next zoom level in and out (round the
   pointer, where a scroll would zoom), one chunk every few frames, so that moving off or zooming finds it ready */
let idleAt = '',
  idleT = 0,
  idleDone = true,
  idleNext = 0,
  idleVer = -1;
function prefetchIdle() {
  const at = camX + '|' + camY + '|' + li + '|' + ROT;
  if (idleVer !== chunkVer) {
    // something was taken out of the cache: look again
    idleVer = chunkVer;
    idleDone = false;
  }
  if (at !== idleAt) {
    idleAt = at;
    idleT = performance.now();
    idleDone = false;
    return;
  }
  if (
    idleDone ||
    !sceneWhole ||
    ZM ||
    TR ||
    snapValid ||
    frameNo < idleNext ||
    performance.now() - idleT < 200
  )
    return;
  if (cachePx > CACHE_MAX * 0.75) {
    idleDone = true;
    return;
  }
  const sv = [li, K, camX, camY, VW, VH],
    ax = hoverMove ? hoverMove[0] : VW / 2,
    ay = hoverMove ? hoverMove[1] : VH / 2;
  const one = () => {
    const { cch, dch, fch, bch, pch } = chunkLists(K);
    for (const [lst, t] of [
      [fch, 0],
      [dch, 4],
      [cch, 3],
      [bch, 1],
      [pch, 5],
      [nightK > 0 ? bch : [], 2]
    ])
      for (const [i, j] of lst)
        if (!getChunk(li, t, i, j)) {
          const t0 = performance.now();
          ensure(li, t, i, j, Infinity);
          // a slow computer gets more frames of rest between chunks
          idleNext = frameNo + Math.min(4, Math.ceil((performance.now() - t0) / 7));
          return true;
        }
    return false;
  };
  // what is seen at level `seen` after zooming there, made from level n
  const level = (n, seen = n) => {
    if (n < 0 || seen < 0 || seen >= LEVELS.length) return false;
    const f = LEVELS[seen] / sv[1],
      g = LEVELS[n] / LEVELS[seen];
    li = n;
    K = LEVELS[n];
    camX = Math.round((f * (sv[2] + ax) - ax) * g);
    camY = Math.round((f * (sv[3] + ay) - ay) * g);
    VW = Math.ceil(sv[4] * g) + 2;
    VH = Math.ceil(sv[5] * g) + 2;
    const r = one();
    VW = sv[4];
    VH = sv[5];
    return r;
  };
  const ring = () => {
    const mx = Math.round(VW * 0.25),
      my = Math.round(VH * 0.25);
    [li, K, camX, camY] = [sv[0], sv[1], sv[2] - mx, sv[3] - my];
    VW += 2 * mx;
    VH += 2 * my;
    const r = one();
    VW = sv[4];
    VH = sv[5];
    return r;
  };
  try {
    // steps out first: they show new ground. The rough ones (standIn) are for the edges, see holdView
    const o = sv[0];
    if (
      level(standIn(o - 1), o - 1) ||
      level(standIn(o - 2), o - 2) ||
      level(standIn(o - 4), o - 4) ||
      level(o - 1) ||
      level(o - 2) ||
      ring() ||
      level(o + 1)
    )
      return;
    idleDone = true;
  } finally {
    [li, K, camX, camY, VW, VH] = sv;
  }
}
function prefetchLevel(n, budget) {
  if (n < 0 || n >= LEVELS.length || n === li || !ZM) return;
  const sv = [li, K, camX, camY];
  const f = LEVELS[n] / K;
  // camera at the end of the zoom: the world point under the anchor stays under it
  const cxF = f * (camX + (ZM.ax - ZS.tx) / ZS.s) - ZM.ax,
    cyF = f * (camY + (ZM.ay - ZS.ty) / ZS.s) - ZM.ay;
  li = n;
  K = LEVELS[n];
  camX = cxF;
  camY = cyF;
  try {
    const L = n,
      k = K;
    const { cch, dch, fch, bch, pch } = chunkLists(k);
    const dl = performance.now() + budget;
    for (const lst of [
      [cch, 3],
      [dch, 4],
      [fch, 0],
      [bch, 1],
      [nightK > 0 ? bch : [], 2],
      [pch, 5]
    ])
      for (const [i, j] of lst[0]) {
        if (performance.now() > dl) break;
        ensure(L, lst[1], i, j, dl);
      }
  } finally {
    li = sv[0];
    K = sv[1];
    camX = sv[2];
    camY = sv[3];
  }
}
/* the highest ground (m, a little generous) in a square [x, y, size] of the map: how far up the screen a chunk can
   reach. Without this every chunk counts as a mountain, and rows of ground below the screen are made for nothing. */
const ZTOP = new Map();
let zTopVer = -1;
function zTop(g, [x, y, S]) {
  if (zTopVer !== chunkVer) {
    // ground may have been raised by the player or a volcano
    ZTOP.clear();
    zTopVer = chunkVer;
  }
  const key = x * 4e6 + y + S / 4e4 + (g === F ? 0.5 : 0);
  let z = ZTOP.get(key);
  if (z !== undefined) return z;
  const top = (G, m) =>
    maxH(
      G,
      Math.max(0, Math.floor((x - G.OX) / G.CS) - m),
      Math.max(0, Math.floor((y - G.OY) / G.CS) - m),
      Math.min(G.W, Math.ceil((x + S - G.OX) / G.CS) + m),
      Math.min(G.H, Math.ceil((y + S - G.OY) / G.CS) + m)
    );
  z = 0;
  if (g === F) z = top(F, 2) + 8;
  else {
    z = Math.max(0, top(C, 2)) * 1.15 + 20; // the curve between 300 m cells can overshoot them
    if (x < F.x1 && y < F.y1 && x + S > F.OX && y + S > F.OY) z = Math.max(z, top(F, 2) + 8);
    if (S <= 720)
      for (let j = Math.floor((y - C.OY) / 720); j <= Math.floor((y + S - C.OY) / 720); j++)
        for (let i = Math.floor((x - C.OX) / 720); i <= Math.floor((x + S - C.OX) / 720); i++) {
          const t = TILES.get(i + j * DTW);
          if (t && t.mod) for (const h of t.HT) if (h + 8 > z) z = h + 8;
        }
  }
  ZTOP.set(key, z);
  return z;
}
function chunkList(x0, y0, x1, y1, S, ox, oy, zmax, k) {
  // chunks of world-size S anchored at (ox,oy), visible on screen, depth-sorted; zmax([x, y, S]) is a chunk's highest point
  const i0 = Math.floor((x0 - ox) / S),
    i1 = Math.floor((x1 - ox) / S),
    j0 = Math.floor((y0 - oy) / S),
    j1 = Math.floor((y1 - oy) / S),
    out = [];
  for (let j = j0; j <= j1; j++)
    for (let i = i0; i <= i1; i++) {
      const xa = ox + i * S,
        ya = oy + j * S,
        xb = xa + S,
        yb = ya + S;
      let a0 = 1e12,
        a1 = -1e12,
        b0 = 1e12,
        b1 = -1e12;
      for (const [x, y] of [
        [xa, ya],
        [xb, ya],
        [xa, yb],
        [xb, yb]
      ]) {
        const a = PXw(x, y) * k - camX,
          b = PYw(x, y) * k - camY;
        a0 = Math.min(a0, a);
        a1 = Math.max(a1, a);
        b0 = Math.min(b0, b);
        b1 = Math.max(b1, b);
      }
      if (a1 < -10 || a0 > VW + 10 || b1 < -10) continue;
      if (b0 > VH + 10 && b0 - zmax([xa, ya, S]) * k > VH + 10) continue;
      out.push([i, j, PYw(xa + S / 2, ya + S / 2)]);
    }
  out.sort((a, b) => a[2] - b[2]);
  return out;
}
let pending = 0,
  curtain = true, // is the loading screen still up?
  sceneWhole = false; // did the last frame have every chunk it wanted?
const RT = {};
window.__rt = RT;
function ensure(L, t, i, j, deadline) {
  let e = getChunk(L, t, i, j);
  if (e) return e;
  if (performance.now() > deadline) {
    pending++;
    return null;
  }
  const _t0 = performance.now();
  try {
    return ensure0(L, t, i, j);
  } finally {
    const d = performance.now() - _t0;
    window.__ens = (window.__ens || 0) + d;
    const kk = t + '@' + LEVELS[L];
    const r = RT[kk] || (RT[kk] = { n: 0, s: 0, m: 0 });
    r.n++;
    r.s += d;
    r.m = Math.max(r.m, d);
  }
}
function ensure0(L, t, i, j) {
  let v =
    t === 0
      ? renderFine(L, i, j)
      : t === 3
        ? renderCoarseSmooth(L, i, j)
        : t === 4
          ? renderDetail(L, i, j)
          : t === 5
            ? renderProps(L, i, j)
            : renderBld(L, i, j, t === 2);
  // outside the map: remember that, or it would count as missing every frame
  if (!v) v = { empty: 1 };
  putChunk(L, t, i, j, v);
  return v;
}
/* hills in front of a sorted draw item (see hillLine): 0 in view, 1 hidden, or where to clip */
function itemHill(it) {
  const t = it[1],
    o = it[2];
  if (t === 0) return hillBld(o);
  if (t === 1) {
    return hillTree(o, TREES.x[o], TREES.y[o]);
  }
  if (t === 2) {
    if (o === follow || (CTRL && CTRL.a === o) || o.hidden) return 0;
    return hillPt(o, o.x, o.y, hAt(o.x, o.y) + (o.dz || 0), o.car ? 2.5 : 1.9, 15);
  }
  if (t === 3) return hillPt(o, o.x, o.y, o.z || hAt(o.x, o.y), 1.5, 15);
  if (t === 4) return hillPt(o, o.x, o.y, hAt(o.x, o.y), 4, 600);
  if (t === 7) return hillPt(o, o.x, o.y, hAt(o.x, o.y), 12, 30);
  return 0;
}
function draw() {
  frameNo++;
  pending = 0;
  const sk = !RM && shake > 0 ? shake * 4 : 0;
  cx0 = Math.round(camX + (R() - 0.5) * sk);
  cy0 = Math.round(camY + (R() - 0.5) * sk);
  const L = li,
    k = K,
    direct = k >= DIRECT;
  const moving = Math.hypot(pfVel[0], pfVel[1]) > 0.5;
  const deadline =
    performance.now() +
    (curtain
      ? 120 // nobody can see stutter behind the loading screen
      : ZM
        ? 5
        : performance.now() - zoomEndT < 1500
          ? 8
          : TR && TR.type === 'rot' && TR.phase === 'prep'
            ? 10
            : moving
              ? 9
              : snapValid
                ? 14
                : 22);
  if (TR && TR.type === 'rot' && TR.phase === 'prep') {
    // the picture from before the turn covers the whole screen: spend the frame getting the new view ready instead
    const { cch, dch, fch, bch, pch } = chunkLists(k),
      dl = performance.now() + 16;
    if (direct) bsprWarm(k, performance.now() + 5);
    for (const [lst, t] of [
      [cch, 3],
      [dch, 4],
      [fch, 0],
      [pch, 5],
      [bch, 1],
      [nightK > 0 ? bch : [], 2]
    ])
      for (const [i, j] of lst) ensure(L, t, i, j, dl);
    drawTR((direct && !bsprWarm(k, dl)) || pending > 0);
    return;
  }
  if (snapValid && !snapT1) {
    if (holdView(L, k, direct)) return;
    snapT1 = performance.now();
  }
  const still = camIsStill();
  // nothing on the ground changes while the camera stands still, so it is put together once and then reused
  const reuse = still && flood <= 0 && GLAY.key === layKey();
  if (reuse && GLAY.fresh()) {
    ctx.drawImage(GLAY.cv, 0, 0);
    drawMoving(L, k, direct, chunkLists(k).bch, deadline, still, false);
    return;
  }
  drawOceanBG();
  const { cch, dch, fch, bch, pch } = chunkLists(k);
  if (!direct && bch.some(([i, j]) => !getChunk(L, 1, i, j))) {
    // houses before ground: missing ground has a blurry stand-in, missing houses are a hole in the town.
    const t = performance.now(),
      hd = t + Math.max(6, (deadline - t) * 0.7),
      s = CCF(k) * 5,
      far = ([i, j]) => {
        const x = GOX + i * 2 * s + s,
          y = GOY + j * 2 * s + s;
        return Math.hypot(PXw(x, y) * k - cx0 - VW / 2, (PYw(x, y) - 20) * k - cy0 - VH / 2);
      };
    for (const [i, j] of bch.slice().sort((a, b) => far(a) - far(b))) ensure(L, 1, i, j, hd);
  }
  let missing = false;
  for (const [i, j] of cch)
    if (!getChunk(L, 3, i, j)) {
      missing = true;
      break;
    }
  if (!missing)
    for (const [i, j] of fch)
      if (!getChunk(L, 0, i, j)) {
        missing = true;
        break;
      }
  if (!missing)
    for (const [i, j] of dch)
      if (!getChunk(L, 4, i, j)) {
        missing = true;
        break;
      }
  oA.clearRect(0, 0, VW, VH);
  const _tf = performance.now();
  if (missing) drawFallback(k);
  window.__tfb = (window.__tfb || 0) + performance.now() - _tf;
  for (const [i, j] of cch) {
    const e = ensure(L, 3, i, j, deadline);
    if (e && !e.empty) oA.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
  }
  for (const [i, j] of dch) {
    const e = ensure(L, 4, i, j, deadline);
    if (e && !e.empty) oA.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
  }
  for (const [i, j] of fch) {
    const e = ensure(L, 0, i, j, deadline);
    if (e && !e.empty) oA.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
  }
  drawFlood(oA);
  litLayer();
  ctx.drawImage(offA, 0, 0);
  if (pch.length) {
    oA.clearRect(0, 0, VW, VH);
    let any = 0;
    for (const [i, j] of pch) {
      let e = ensure(L, 5, i, j, deadline);
      if (e && e.stale && performance.now() < deadline) {
        const nv = renderProps(L, i, j);
        const kk = ckey(L, 5, i, j);
        if (CACHE.get(kk) === e) {
          CACHE.delete(kk);
          cachePx -= e.px;
        }
        putChunk(L, 5, i, j, nv);
        e = nv;
      }
      if (e && !e.empty) {
        oA.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
        any = 1;
      }
    }
    if (any) {
      litLayer();
      ctx.drawImage(offA, 0, 0);
    }
  }
  if (still && flood <= 0 && !missing && !pending) GLAY.keep(cv, [cch, 3, dch, 4, fch, 0, pch, 5]);
  drawMoving(L, k, direct, bch, deadline, still, missing);
}
/* A zoom level from further out, scaled up to the current view, houses included. Far fewer chunks than the real view:
   at three levels out a tenth. Returns whether every chunk was there by `until`, and
   draws nothing if not. */
function levelPicture(n, until) {
  const sv = [li, K, camX, camY, VW, VH],
    f = K / LEVELS[n];
  let lists;
  li = n;
  K = LEVELS[n];
  camX /= f;
  camY /= f;
  VW = Math.ceil(VW / f) + 2;
  VH = Math.ceil(VH / f) + 2;
  try {
    const { cch, dch, fch, bch } = chunkLists(K);
    lists = [
      [cch, 3],
      [dch, 4],
      [fch, 0],
      [bch, 1]
    ].map(([lst, t]) => lst.map(([i, j]) => (until ? ensure(n, t, i, j, until) : getChunk(n, t, i, j))));
  } finally {
    [li, K, camX, camY, VW, VH] = sv;
  }
  if (lists.some(l => l.some(e => !e))) return false;
  drawOceanBG();
  // put together at its own size and then scaled as one picture, softly, so it reads as out of focus and not as blocks
  const x = Math.floor(cx0 / f),
    y = Math.floor(cy0 / f),
    w = Math.min(VW, Math.ceil(VW / f) + 2),
    h = Math.min(VH, Math.ceil(VH / f) + 2);
  ctx.imageSmoothingEnabled = true;
  for (const part of [lists.slice(0, 3), lists.slice(3)]) {
    oA.clearRect(0, 0, VW, VH);
    for (const l of part) for (const e of l) if (!e.empty) oA.drawImage(e.cv, e.ox - x, e.oy - y);
    litLayer();
    ctx.drawImage(offA, 0, 0, w, h, x * f - cx0, y * f - cy0, w * f, h * f);
  }
  ctx.imageSmoothingEnabled = false;
  return true;
}
/* the last picture on the canvas, moved and scaled to where it belongs now */
const PREV = document.createElement('canvas');
let prevAt = [0, 0, 1];
function redrawScaled() {
  const f = K / prevAt[2];
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    PREV,
    Math.round(prevAt[0] * f - cx0),
    Math.round(prevAt[1] * f - cy0),
    Math.round(PREV.width * f),
    Math.round(PREV.height * f)
  );
}
/* While the picture from before a zoom covers the map: make the new view, all of it, without showing any until it is
   complete. Only the edges outside that picture are seen, so they get a stand-in from a level further out.
   Returns false when the new view is ready to be shown. */
/* the level that stands in for the edges when zooming out to level L: two to four levels further out, and the same one
   for several levels in a row, so a quick zoom does not start over at every step */
const standIn = L => Math.max(0, Math.floor((L - 2) / 3) * 3);
let holdKey = '',
  holdFrom = '',
  holdBase = 0,
  shownAt = [0, 0, 1]; // camera and scale of what is on the canvas
function holdView(L, k, direct) {
  const now = performance.now();
  pending = 0;
  const lists = chunkLists(k),
    want = [
      [lists.fch, 0],
      [lists.dch, 4],
      [lists.cch, 3],
      [lists.bch, 1],
      [nightK > 0 ? lists.bch : [], 2],
      [lists.pch, 5]
    ];
  let ready = want.every(([lst, t]) => lst.every(([i, j]) => getChunk(L, t, i, j)));
  const key = L + '|' + cx0 + '|' + cy0;
  const until = now + (ZM ? 9 : 24);
  if (!ready && key !== holdKey) {
    // the stand-in: the nearest level out that is already there, or else standIn(), made now
    let ok = false;
    for (let n = L - 1; n >= Math.max(0, L - 4) && !ok; n--) if (LEVELS[n] < DIRECT) ok = levelPicture(n, 0);
    const n3 = standIn(L);
    if (!ok && n3 < L && LEVELS[n3] < DIRECT) ok = levelPicture(n3, until);
    if (ok) {
      holdKey = key;
      drawLabels();
    } else {
      // not yet: a rough one from very far out (a handful of chunks), and the last picture in its right place
      if (holdFrom !== key) {
        PREV.width = cv.width;
        PREV.height = cv.height;
        PREV.getContext('2d').drawImage(cv, 0, 0);
        prevAt = shownAt;
        holdFrom = key;
        holdBase = Math.max(0, n3 - 3);
      }
      if (!(holdBase < L && LEVELS[holdBase] < DIRECT && levelPicture(holdBase, now + 50))) {
        // nothing at all to show there yet: the last picture, stretched out of focus
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(PREV, 0, 0, VW, VH);
      }
      redrawScaled();
    }
    shownAt = [cx0, cy0, k];
  }
  if (!ready) {
    for (const [lst, t] of want) for (const [i, j] of lst) ensure(L, t, i, j, until);
    ready = pending === 0;
  }
  if (ready && direct) ready = bsprWarm(k, until);
  // never hold on for long: someone may be steering a car, or the computer may be very slow
  const late = now - snapT0 > (CTRL || follow ? 900 : 4000);
  if (!ready && !late) {
    sceneWhole = false;
    return true;
  }
  if (holdKey === key || holdFrom === key) {
    const c = document.createElement('canvas');
    c.width = VW;
    c.height = VH;
    c.getContext('2d').drawImage(cv, 0, 0);
    snapBack = { cv: c, x: cx0, y: cy0, k };
  }
  holdKey = holdFrom = '';
  return false;
}
/* A full-screen picture of cached chunks that is reused while the camera, the light and the chunks stay the same.
   fresh() also marks those chunks as used, so the cache does not throw them out. */
class StillLayer {
  constructor() {
    this.cv = document.createElement('canvas');
    this.c = this.cv.getContext('2d');
    this.key = '';
    this.list = [];
  }
  size() {
    if (this.cv.width !== VW || this.cv.height !== VH) {
      this.cv.width = VW;
      this.cv.height = VH;
    } else this.c.clearRect(0, 0, VW, VH);
  }
  keep(src, lists) {
    this.size();
    this.c.drawImage(src, 0, 0);
    this.hold(lists);
  }
  hold(lists) {
    this.list = [];
    for (let q = 0; q < lists.length; q += 2)
      for (const [i, j] of lists[q]) {
        const e = getChunk(li, lists[q + 1], i, j);
        if (e) this.list.push(e);
      }
    this.key = layKey();
  }
  fresh() {
    for (const e of this.list) {
      if (e.stale) return false;
      e.last = frameNo;
    }
    return true;
  }
}
const GLAY = new StillLayer(), // ground, parked cars and lamp posts, lit
  BLAY = new StillLayer(), // buildings, lit (below DIRECT)
  WLAY = new StillLayer(); // their lit windows
const layKey = () =>
  tintCol() + '|' + chunkVer + '|' + li + '|' + ROT + '|' + cx0 + '|' + cy0 + '|' + VW + '|' + VH;
let stillAt = [NaN, 0, 0, 0];
function camIsStill() {
  const a = stillAt,
    s = a[0] === cx0 && a[1] === cy0 && a[2] === li && a[3] === ROT;
  stillAt = [cx0, cy0, li, ROT];
  return s;
}
/* the houses and trees in view, as sorted-draw items [depth, type, thing] */
function houseItems(vr, k) {
  const items = [];
  eachB(BBUCK, vr[0], vr[1], vr[2], vr[3], b => {
    if (b.state === 9) return;
    if (b.rr !== ROT) rotB(b);
    const sxa = b.sMin * k - cx0,
      sxb = b.sMax * k - cx0;
    if (sxb < -5 || sxa > VW + 5) return;
    const syb = (b.dMax - b.z) * k - cy0 + 4,
      sya = (b.dMin - b.z - b.base - b.h - 30) * k - cy0;
    if (syb < -5 || sya > VH + 5) return;
    items.push([b.key + b.base * 0.01, 0, b]);
  });
  eachB(TBUCK, vr[0], vr[1], vr[2], vr[3], t => {
    if (TREES.s[t] === 3) return;
    const x = TREES.x[t],
      y = TREES.y[t];
    const sx = PXw(x, y) * k - cx0;
    if (sx < -20 || sx > VW + 20) return;
    const sy = PYw(x, y) * k - cy0;
    if (sy < -40 || sy > VH + 600) return;
    items.push([PYw(x, y), 1, t]);
  });
  return items;
}
/* everything drawn on top of the ground */
function drawMoving(L, k, direct, bch, deadline, still, missing) {
  drawLava();
  drawBergs();
  drawBoats();
  drawGeo();
  drawLandLines();
  drawPistes();
  drawPipes();
  drawExtraGround();
  if (direct) {
    drawSignals();
    drawLamps();
    drawPoolSteam();
    const vr = viewRect(30);
    const items = houseItems(vr, k);
    const upper = [];
    for (const a of agents) {
      if (a.dead) continue;
      if ((a.dz || 0) > 1.2) {
        upper.push(a);
        continue;
      }
      items.push([PYw(a.x, a.y) + (a.car ? 0.9 : 0.35), 2, a]);
    }
    for (const a of animals) {
      if (a.dead || a.fly) continue;
      items.push([PYw(a.x, a.y) + 0.3, 3, a]);
    }
    if (PROPS_OK)
      ptsIn(vr[0], vr[1], vr[2], vr[3], p => {
        if (LIVE_PT.has(p.c)) items.push([PYw(p.x, p.y) + 0.2, 4, p]);
      });
    for (const p of planeAll())
      if (
        !p.fly &&
        p.x !== undefined &&
        p.x > vr[0] - 80 &&
        p.x < vr[2] + 80 &&
        p.y > vr[1] - 80 &&
        p.y < vr[3] + 80
      )
        items.push([PYw(p.x, p.y) + 2, 5, p]);
    if (CONCERT.on || CONCERT.fade) items.push([PYw(CONCERT.x, CONCERT.y) + 4, 6, null]);
    for (const e of ENTS) if (e.type === 'troll') items.push([PYw(e.x, e.y) + 3, 7, e]);
    pylonItems(vr, items);
    extraItems(vr, items);
    items.sort((a, b) => a[0] - b[0] || ((a[2] && a[2].base) || 0) - ((b[2] && b[2].base) || 0));
    DOX = cx0;
    DOY = cy0;
    DK = k;
    BAKE = true;
    bsprFrame(k);
    bsprBudget = performance.now() + 6;
    hlBudget = performance.now() + 4;
    for (const it of items) {
      // hills in front: leave out what is behind one, and cut off what is half behind a ridge
      const hl = itemHill(it);
      if (hl === 1) continue;
      if (hl) {
        if (it[1] === 0) clipAboveLine(ctx, hl, k, cx0, cy0);
        else clipAboveY(ctx, hl, k, cy0);
      }
      if (it[1] === 0) drawBldC(it[2], k);
      else if (it[1] === 1) drawTree(ctx, it[2], 1);
      else if (it[1] === 3) drawAnimal(it[2]);
      else if (it[1] === 4) drawPt(ctx, k, it[2], cx0, cy0, true);
      else if (it[1] === 5) drawPlane(it[2]);
      else if (it[1] === 6) drawStage();
      else if (it[1] === 7) drawTroll(it[2]);
      else if (it[1] === 8) drawPTower(it[2][0], it[2][1]);
      else if (it[1] === 9) drawExtraTall(it[2]);
      else drawAgent(it[2]);
      if (hl) ctx.restore();
      DOX = cx0;
      DOY = cy0;
      DK = k;
    }
    liveDecks();
    upper.sort((p, q) => PYw(p.x, p.y) - PYw(q.x, q.y));
    for (const a of upper) drawAgent(a);
    DOX = cx0;
    DOY = cy0;
    DK = k;
  } else {
    if (still && BLAY.key === layKey() && BLAY.fresh()) ctx.drawImage(BLAY.cv, 0, 0);
    else if (bch.length) {
      const p0 = pending;
      oA.clearRect(0, 0, VW, VH);
      for (const [i, j] of bch) {
        const e = ensure(L, 1, i, j, deadline);
        if (e && !e.empty) oA.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
      }
      litLayer();
      ctx.drawImage(offA, 0, 0);
      if (still && pending === p0) BLAY.keep(offA, [bch, 1]);
    }
    drawSignals();
    drawPylons();
    drawExtraTallAll();
    if (nightK > 0) {
      ctx.save();
      ctx.globalAlpha = nightK;
      ctx.globalCompositeOperation = 'lighter';
      if (still) {
        if (WLAY.key !== layKey() || !WLAY.fresh()) {
          const p0 = pending;
          WLAY.key = '';
          WLAY.size();
          WLAY.c.globalCompositeOperation = 'lighter';
          for (const [i, j] of bch) {
            const e = ensure(L, 2, i, j, deadline);
            if (e && !e.empty) WLAY.c.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
          }
          if (pending === p0) WLAY.hold([bch, 2]);
        }
        ctx.drawImage(WLAY.cv, 0, 0);
      } else
        for (const [i, j] of bch) {
          const e = ensure(L, 2, i, j, deadline);
          if (e && !e.empty) ctx.drawImage(e.cv, e.ox - cx0, e.oy - cy0);
        }
      ctx.restore();
      drawLamps();
    }
    for (const b of burning) {
      DOX = cx0;
      DOY = cy0;
      DK = k;
      flames(ctx, b, b.z + b.base + b.h);
    }
    hlBudget = performance.now() + 3;
    if (k >= 0.27)
      for (const a of agents) {
        if (a.dead || a.hidden || (a.intun && a !== follow)) continue;
        // the buildings are already drawn: leave out whoever is behind one (unless you are following them)
        const z = hAt(a.x, a.y) + (a.dz || 0),
          s = sp_(a.x, a.y, z);
        if (s[0] < -40 || s[0] > VW + 40 || s[1] < -60 || s[1] > VH + 40) continue;
        if (
          a !== follow &&
          !(CTRL && CTRL.a === a) &&
          (behindBld(a, a.x, a.y, z + (a.car ? 0.8 : 0.9)) || hillPt(a, a.x, a.y, z, 1.7, 15))
        )
          continue;
        if (a.car) drawCar(a, z);
        else {
          ctx.fillStyle = C_(a.shirt, 1);
          ctx.fillRect(Math.round(s[0]), Math.round(s[1] - 2), 1, 2);
        }
      }
    if (k >= 0.27)
      for (const a of animals) {
        if (a.dead || a.fly) continue;
        const z = a.z || hAt(a.x, a.y);
        if (behindBld(a, a.x, a.y, z + 0.3) || hillPt(a, a.x, a.y, z, 0.6, 15)) continue;
        anDot(a);
      }
  }
  drawLifts();
  drawSkiers();
  drawShut();
  drawWires();
  drawHoses();
  drawNightLights();
  if (k >= 0.27) for (const a of animals) if (!a.dead && a.fly) drawAnimal(a);
  for (const p of planeAll()) if (p.fly || !direct) drawPlane(p);
  drawParts();
  drawEnts();
  drawEventFlags();
  drawEvents();
  drawWeather();
  drawAurora();
  drawHilite();
  for (const b of bolts) {
    const s = sp_(b.x, b.y, b.z);
    ctx.strokeStyle = '#f4f8ff';
    ctx.lineWidth = Math.max(1, Math.round(k * 0.6));
    ctx.beginPath();
    let x = s[0] + (h32(b.x | 0, b.y | 0, 1) - 0.5) * 60,
      y = -4;
    ctx.moveTo(x, y);
    for (let q = 1; q <= 9; q++) {
      y = -4 + ((s[1] + 4) * q) / 9;
      x = x + (s[0] - x) / (10 - q) + (q < 9 ? (R() - 0.5) * 10 : 0);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(220,230,255,' + b.t * 0.9 + ')';
    ctx.fillRect(0, 0, VW, VH);
  }
  drawLabels();
  drawBubbles();
  drawCursor();
  drawCompass();
  shownAt = [cx0, cy0, k];
  sceneWhole = !missing && pending === 0;
  if (snapBack && snapValid) {
    // the stand-in for the edges dissolves together with the picture over it
    const f = K / snapBack.k;
    ctx.globalAlpha = snapAlpha();
    ctx.drawImage(
      snapBack.cv,
      Math.round(snapBack.x * f - cx0),
      Math.round(snapBack.y * f - cy0),
      Math.round(snapBack.cv.width * f),
      Math.round(snapBack.cv.height * f)
    );
    ctx.globalAlpha = 1;
  }
  if (TR) drawTR(missing);
}

function tintCol() {
  return (
    'rgb(' +
    ((255 * Math.min(1, LR)) | 0) +
    ',' +
    ((255 * Math.min(1, LG)) | 0) +
    ',' +
    ((255 * Math.min(1, LB)) | 0) +
    ')'
  );
}
function litLayer() {
  if (LR > 0.985 && LG > 0.985 && LB > 0.985) return;
  oB.clearRect(0, 0, VW, VH);
  oB.drawImage(offA, 0, 0);
  oA.globalCompositeOperation = 'multiply';
  oA.fillStyle = tintCol();
  oA.fillRect(0, 0, VW, VH);
  oA.globalCompositeOperation = 'destination-in';
  oA.drawImage(offB, 0, 0);
  oA.globalCompositeOperation = 'source-over';
}
/* steam off the geothermal pools and hot tubs: thicker in the cold, blown along by the wind */
function drawPoolSteam() {
  if (!PROPS_OK || K < 0.5) return;
  const vr = viewRect(20),
    cold = Math.max(0.25, Math.min(1.4, (14 - TEMP) / 12));
  let n = 0;
  areasIn(vr[0], vr[1], vr[2], vr[3], A => {
    if (A.c !== AK.POOL && A.c !== AK.WPARK) return;
    const hot = A.sub === 1 || A.area < 40;
    const m = Math.min(hot ? 26 : 44, Math.round((A.area / (hot ? 1.2 : 18)) * cold));
    const z0 = areaZ(A);
    for (let i = 0; i < m && n < 500; i++) {
      const u = A.u0 + h32(A.id, i, 31) * A.L,
        v = A.v0 + h32(A.id, i, 32) * A.W;
      const [x, y] = AU(A, u, v);
      if (!pip(A.poly, x, y)) continue;
      n++;
      const life = (time * 0.35 + h32(A.id, i, 33)) % 1,
        h = life * (hot ? 3.2 : 2.2),
        dx = WIND[0] * windS * 0.12 * life * 3,
        dy = WIND[1] * windS * 0.12 * life * 3;
      const s = sp_(x + dx, y + dy, z0 + 0.3 + h);
      const r = K * (0.7 + life * (hot ? 2.2 : 1.6));
      ctx.fillStyle = 'rgba(240,243,246,' + (1 - life) * (hot ? 0.42 : 0.26) * Math.min(1, cold) + ')';
      ctx.beginPath();
      ctx.arc(s[0], s[1], r, 0, 7);
      ctx.fill();
    }
  });
}
function drawLamps() {
  if (nightK <= 0 || K < 0.12) return;
  const k = K,
    vr = viewRect(10);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  eachB(LBUCK, vr[0], vr[1], vr[2], vr[3], l => {
    const x = LAMPX[l],
      y = LAMPY[l];
    const s = sp_(x, y, hAt(x, y));
    if (s[0] < -20 || s[0] > VW + 20 || s[1] < -20 || s[1] > VH + 40) return;
    ctx.fillStyle = 'rgba(255,170,80,' + 0.07 * nightK + ')';
    ctx.beginPath();
    ctx.ellipse(s[0], s[1], Math.max(2, k * 6), Math.max(1, k * 3), 0, 0, 7);
    ctx.fill();
    if (k >= 0.85) {
      ctx.fillStyle = 'rgba(255,230,170,' + nightK + ')';
      ctx.fillRect(
        Math.round(s[0]),
        Math.round(s[1] - 6 * k),
        Math.max(1, Math.round(k * 0.7)),
        Math.max(1, Math.round(k * 0.5))
      );
    } else {
      ctx.fillStyle = 'rgba(255,220,150,' + 0.8 * nightK + ')';
      ctx.fillRect(Math.round(s[0]), Math.round(s[1]), 1, 1);
    }
  });
  ctx.restore();
  if (K >= 0.85) {
    ctx.fillStyle = C_([70, 74, 80], 1);
    eachB(LBUCK, vr[0], vr[1], vr[2], vr[3], l => {
      const x = LAMPX[l],
        y = LAMPY[l];
      const s = sp_(x, y, hAt(x, y));
      if (s[0] < -5 || s[0] > VW + 5 || s[1] < -5 || s[1] > VH + 60) return;
      const pw = Math.max(1, Math.round(K * 0.22));
      ctx.fillRect(Math.round(s[0]), Math.round(s[1] - 6 * K), pw, Math.round(6 * K));
      if (K >= 1.6) {
        ctx.fillRect(
          Math.round(s[0] - K * 0.5),
          Math.round(s[1] - 6.1 * K),
          Math.max(2, Math.round(K * 1.1)),
          Math.max(1, Math.round(K * 0.3))
        );
      }
    });
  }
}
function lavaQuad(c, cl) {
  const [x, y] = cellCenter(c),
    z = gH(c),
    h = 5;
  const a = sp_(x - h, y - h, z),
    b = sp_(x + h, y - h, z),
    d = sp_(x + h, y + h, z),
    e = sp_(x - h, y + h, z);
  if (
    Math.max(a[0], b[0], d[0], e[0]) < 0 ||
    Math.min(a[0], b[0], d[0], e[0]) > VW ||
    Math.max(a[1], b[1], d[1], e[1]) < 0 ||
    Math.min(a[1], b[1], d[1], e[1]) > VH
  )
    return null;
  ctx.fillStyle = cl;
  ctx.beginPath();
  ctx.moveTo(a[0], a[1]);
  ctx.lineTo(b[0], b[1]);
  ctx.lineTo(d[0], d[1]);
  ctx.lineTo(e[0], e[1]);
  ctx.fill();
  return a;
}
function drawLava() {
  if (!lavaTiles.size) return;
  const k = K;
  for (const c of lavaTiles) {
    if (c < FN && k < FMIN) continue;
    const lh = gLH(c),
      hh = Math.min(1, lh / 22),
      f = 0.85 + Math.sin(time * 5 + (c % 9973) * 1.7) * 0.1;
    const a = lavaQuad(
      c,
      'rgb(' +
        (((70 + 185 * hh) * f) | 0) +
        ',' +
        (((24 + 80 * hh * hh) * f) | 0) +
        ',' +
        ((18 + 10 * hh) | 0) +
        ')'
    );
    if (a && k * 10 >= 4 && h32(c % 100003, 7, (time * 4) | 0) < 0.25) {
      ctx.fillStyle = '#ffd35a';
      ctx.fillRect(
        Math.round(a[0]),
        Math.round(a[1] + 4 * k),
        Math.max(1, Math.round(k)),
        Math.max(1, Math.round(k))
      );
    }
  }
}
function drawFlood(c2) {
  if (flood <= 0) return;
  const k = K;
  const vr = viewRect(20);
  c2.fillStyle = 'rgba(44,96,134,.86)';
  c2.beginPath();
  const quad = (xa, xb, y, y2, z) => {
    const P = (x, yy) => [PXw(x, yy) * k - cx0, (PYw(x, yy) - z) * k - cy0];
    const a = P(xa, y),
      b = P(xb, y),
      d = P(xb, y2),
      f = P(xa, y2);
    c2.moveTo(a[0], a[1]);
    c2.lineTo(b[0], b[1]);
    c2.lineTo(d[0], d[1]);
    c2.lineTo(f[0], f[1]);
    c2.closePath();
  };
  if (k >= FMIN) {
    const g = F;
    const i0 = Math.max(0, Math.floor((vr[0] - g.OX) / g.CS)),
      i1 = Math.min(g.W - 1, Math.floor((vr[2] - g.OX) / g.CS)),
      j0 = Math.max(0, Math.floor((vr[1] - g.OY) / g.CS)),
      j1 = Math.min(g.H - 1, Math.floor((vr[3] - g.OY) / g.CS));
    if (i0 <= i1 && j0 <= j1)
      for (let j = j0; j <= j1; j++) {
        let i = i0;
        const r = j * g.W;
        while (i <= i1) {
          const wet = ii => g.GT[r + ii] !== SEA && g.HT[r + ii] < flood;
          if (!wet(i)) {
            i++;
            continue;
          }
          let e = i;
          while (e <= i1 && wet(e)) e++;
          quad(g.OX + i * g.CS, g.OX + e * g.CS, g.OY + j * g.CS, g.OY + (j + 1) * g.CS, flood);
          i = e;
        }
      }
  }
  if (k >= DKMIN) {
    const gi0 = Math.max(0, Math.floor((vr[0] - C.OX) / DCS)),
      gi1 = Math.min(DGW - 1, Math.floor((vr[2] - C.OX) / DCS)),
      gj0 = Math.max(0, Math.floor((vr[1] - C.OY) / DCS)),
      gj1 = Math.min(DGH - 1, Math.floor((vr[3] - C.OY) / DCS));
    if ((gi1 - gi0) * (gj1 - gj0) < 600000)
      for (let gj = gj0; gj <= gj1; gj++) {
        let gi = gi0;
        while (gi <= gi1) {
          const wet = q => {
            const x = C.OX + (q + 0.5) * DCS,
              y = C.OY + (gj + 0.5) * DCS;
            if (inF(x, y)) return false;
            const t = getTile((q / DT) | 0, (gj / DT) | 0, false);
            if (!t) return false;
            const l = (q % DT) + (gj % DT) * DT;
            return t.GT[l] !== SEA && t.HT[l] < flood;
          };
          if (!wet(gi)) {
            gi++;
            continue;
          }
          let e = gi;
          while (e <= gi1 && wet(e)) e++;
          quad(C.OX + gi * DCS, C.OX + e * DCS, C.OY + gj * DCS, C.OY + (gj + 1) * DCS, flood);
          gi = e;
        }
      }
  } else {
    const g = C;
    const i0 = Math.max(0, Math.floor((vr[0] - g.OX) / g.CS)),
      i1 = Math.min(g.W - 1, Math.floor((vr[2] - g.OX) / g.CS)),
      j0 = Math.max(0, Math.floor((vr[1] - g.OY) / g.CS)),
      j1 = Math.min(g.H - 1, Math.floor((vr[3] - g.OY) / g.CS));
    if (i0 <= i1 && j0 <= j1)
      for (let j = j0; j <= j1; j++) {
        let i = i0;
        const r = j * g.W;
        while (i <= i1) {
          const wet = ii => g.GT[r + ii] !== SEA && g.HT[r + ii] < flood && !(k >= FMIN && cellInF(ii, j));
          if (!wet(i)) {
            i++;
            continue;
          }
          let e = i;
          while (e <= i1 && wet(e)) e++;
          quad(g.OX + i * g.CS, g.OX + e * g.CS, g.OY + j * g.CS, g.OY + (j + 1) * g.CS, flood);
          i = e;
        }
      }
  }
  c2.fill();
}
let LABELS = null; // places, most important first
function drawLabels() {
  const k = K;
  if (k >= 0.12) return;
  ctx.font = '8px "Pixelify Sans", monospace';
  ctx.textBaseline = 'bottom';
  ctx.textAlign = 'center';
  const placed = [];
  if (!LABELS) LABELS = PLACES.slice().sort((a, b) => (+b[4] || 0) - (+a[4] || 0));
  for (const p of LABELS) {
    const kind = p[3];
    const pop = +p[4] || 0;
    if (kind === 'peak' || kind === 'volcano') {
      if (k > 0.03 || (kind === 'peak' && pop < 1300 && k < 0.004)) continue;
    } else if (kind === 'village') {
      if (k < 0.0045) continue;
    } else if (kind === 'town' && k < 0.002 && pop < 5000) continue;
    const x = p[0] * 0.5,
      y = p[1] * 0.5;
    const sx = PXw(x, y) * k - cx0,
      sy = PYw(x, y) * k - cy0;
    if (sx < -40 || sx > VW + 40 || sy < -10 || sy > VH + 10 + 2200 * k) continue;
    const s = sp_(x, y, hAt(x, y));
    if (s[0] < -40 || s[0] > VW + 40 || s[1] < -10 || s[1] > VH + 10) continue;
    const w = ctx.measureText(p[2]).width + 4;
    if (placed.some(q => Math.abs(q[0] - s[0]) < (q[2] + w) / 2 && Math.abs(q[1] - s[1]) < 11)) continue;
    placed.push([s[0], s[1], w]);
    const isP = kind === 'peak' || kind === 'volcano';
    ctx.fillStyle = isP ? (kind === 'volcano' ? '#ff8a50' : '#e6e0d8') : '#ffffff';
    if (isP) {
      ctx.beginPath();
      ctx.moveTo(s[0], s[1] - 5);
      ctx.lineTo(s[0] - 3, s[1]);
      ctx.lineTo(s[0] + 3, s[1]);
      ctx.fill();
    } else ctx.fillRect(Math.round(s[0]) - 1, Math.round(s[1]) - 1, 3, 3);
    ctx.fillStyle = 'rgba(5,11,17,.85)';
    ctx.fillText(p[2], Math.round(s[0]) + 1, Math.round(s[1]) - 5);
    ctx.fillStyle = isP ? '#f4e6d4' : '#ffffff';
    ctx.fillText(p[2], Math.round(s[0]), Math.round(s[1]) - 6);
  }
  ctx.textAlign = 'left';
}
/* the compass has a canvas of its own, so it stays put while the map is scaled and shaken */
const CMP = $('#cmp');
let cmpKey = '';
function drawCompass() {
  const up = innerWidth <= 760 ? 150 : 118,
    key = ROT + '|' + PX + '|' + up + '|' + (document.fonts ? document.fonts.status : '');
  if (key === cmpKey) return;
  cmpKey = key;
  CMP.width = CMP.height = 44;
  CMP.style.width = CMP.style.height = 44 * PX + 'px';
  CMP.style.right = 2 * PX + 'px';
  CMP.style.bottom = (up - 22) * PX + 'px';
  const c = CMP.getContext('2d'),
    cx = 22,
    cy = 22;
  const L = Math.hypot(SXy, SYy) || 1,
    dx = (-SXy / L) * 10,
    dy = (-SYy / L) * 10;
  c.fillStyle = 'rgba(13,24,34,.8)';
  c.beginPath();
  c.arc(cx, cy, 14, 0, 7);
  c.fill();
  c.strokeStyle = '#2a3f52';
  c.lineWidth = 1;
  c.stroke();
  c.strokeStyle = '#ff7a3d';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(cx - dx * 0.6, cy - dy * 0.6);
  c.lineTo(cx + dx, cy + dy);
  c.stroke();
  c.fillStyle = '#eef3f6';
  c.font = '8px "Pixelify Sans", monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('N', cx + dx * 1.25, cy + dy * 1.25);
  c.textAlign = 'left';
}
function drawCursor() {
  if (!hover) return;
  const def = TOOL[tool];

  if (tool === 'inspect') {
    if (hoverB) {
      ctx.strokeStyle = 'rgba(238,243,246,.9)';
      ctx.lineWidth = 1;
      const b = hoverB,
        z1 = b.z + b.base + b.h;
      ctx.beginPath();
      for (let j = 0; j < b.n; j++) {
        const s = sp_(b.poly[2 * j], b.poly[2 * j + 1], z1);
        j ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]);
      }
      ctx.closePath();
      ctx.stroke();
    }
    return;
  }
  const r = def.brush ? BRUSH[brush] : def.r || 6;
  const [x, y] = hover;
  ctx.strokeStyle = def.danger ? '#ff9a5a' : '#c6b3ff';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let q = 0; q <= 32; q++) {
    const a = (q / 32) * 6.283,
      px = x + Math.cos(a) * r,
      py = y + Math.sin(a) * r;
    const s = sp_(px, py, hAt(px, py));
    q ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]);
  }
  ctx.stroke();
  if (tool === 'road' && dragFrom) {
    const a = sp_(dragFrom[0], dragFrom[1], hAt(dragFrom[0], dragFrom[1])),
      b = sp_(x, y, hAt(x, y));
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  }
}
