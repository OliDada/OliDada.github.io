#!/usr/bin/env python3
"""Check and repair the lakes and wide rivers in world.txt and detail.txt against the water areas in OpenStreetMap.

    python3 tools/world/water_mask.py [--dry]        (then run world/ground_levels.py again)

Some river outlines were filled on the wrong side in older builds, so that land (the car park at Goðafoss, for one) lay
under water. This draws every water area again, with its islands, on the 10 m grid and corrects land and lake pixels;
sea and glacier pixels are left as they are. Rewrites both files in place.
"""
import math, os, struct, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import osmium
from PIL import Image, ImageDraw

import paths
from fix_coast_blocks import read_b64, world_arrays, write_b64

SEA, LAKE, GRASS, GLACIER = 0, 1, 2, 18
S = 30  # mask pixels across a 300 m cell
KX = 111320 * math.cos(math.radians(paths.LAT0))
KY = 110574


def water(co):
    """set of 1-bit pictures, one per 10 x 10 cells, of all water areas"""
    W, H = co['W'], co['H']
    full = np.zeros((H * S, W * S), bool)
    fp = osmium.FileProcessor(paths.PBF).with_areas().with_filter(osmium.filter.KeyFilter('natural', 'waterway', 'landuse'))
    n = 0
    for o in fp:
        if not o.is_area():
            continue
        t = o.tags
        if t.get('natural') != 'water' and t.get('waterway') != 'riverbank' and t.get('landuse') != 'reservoir':
            continue
        if t.get('intermittent') == 'yes':
            continue

        def px(ring):
            return [
                (((q.lon - paths.LON0) * KX - co['ox']) / 10 - 0.5, ((paths.LAT0 - q.lat) * KY - co['oy']) / 10 - 0.5)
                for q in ring
            ]

        for outer in o.outer_rings():
            try:
                p, holes = px(outer), [px(r) for r in o.inner_rings(outer)]
            except osmium.InvalidLocationError:
                continue
            xs, ys = [q[0] for q in p], [q[1] for q in p]
            x0, y0 = max(0, math.floor(min(xs))), max(0, math.floor(min(ys)))
            x1, y1 = min(W * S, math.ceil(max(xs)) + 2), min(H * S, math.ceil(max(ys)) + 2)
            if x1 <= x0 or y1 <= y0:
                continue
            m = Image.new('1', (x1 - x0, y1 - y0), 0)
            d = ImageDraw.Draw(m)
            d.polygon([(x - x0, y - y0) for x, y in p], fill=1)
            for h in holes:
                if len(h) > 2:
                    d.polygon([(x - x0, y - y0) for x, y in h], fill=0)
            full[y0:y1, x0:x1] |= np.array(m)
            n += 1
    print('water areas', n)
    return full


def main():
    wpath, dpath = paths.out('world.txt'), paths.out('detail.txt')
    wbuf, wgz = read_b64(wpath)
    wbuf = bytearray(wbuf)
    meta, arrs = world_arrays(wbuf)
    co = meta['coarse']
    W, H = co['W'], co['H']
    go, gn = arrs[3]
    gt = np.frombuffer(bytes(wbuf[go : go + gn]), np.uint8).reshape(H, W).copy()
    dbuf, dgz = read_b64(dpath)
    n = struct.unpack_from('<I', dbuf, 4)[0]
    MI = np.frombuffer(dbuf[12 : 12 + 4 * n], np.uint32)
    MB = np.frombuffer(dbuf[12 + 4 * n :], np.uint8).reshape(n, S * S // 4)
    old = {int(k): MB[i] for i, k in enumerate(MI)}
    full = water(co)
    cov = full.reshape(H, S, W, S).sum((1, 3))
    out, off, on, changed = {}, 0, 0, 0
    todo = set(old) | {int(k) for k in np.flatnonzero(((gt == LAKE) | (cov > 0)).ravel())}
    for key in sorted(todo):
        j, i = divmod(key, W)
        if key in old:
            b = old[key]
            c = np.stack([(b >> s) & 3 for s in (0, 2, 4, 6)], 1).ravel()
        else:
            t = gt[j, i]
            c = np.full(S * S, 1 if t == SEA else 2 if t == LAKE else 3 if t == GLACIER else 0, np.uint8)
        w = full[j * S : j * S + S, i * S : i * S + S].ravel()
        new = np.where(w & (c == 0), 2, np.where(~w & (c == 2), 0, c)).astype(np.uint8)
        off += int(((c == 2) & (new == 0)).sum())
        on += int(((c == 0) & (new == 2)).sum())
        changed += bool((c != new).any())
        # the coarse grid says lake where most of a cell is water
        lake = (new == 2).mean()
        if gt[j, i] == LAKE and lake < 0.5:
            gt[j, i] = GRASS  # ground_levels.py puts the right land type in
        elif gt[j, i] not in (SEA, LAKE, GLACIER) and lake >= 0.5:
            gt[j, i] = LAKE
        t = gt[j, i]
        plain = 1 if t == SEA else 2 if t == LAKE else 3 if t == GLACIER else 0
        if (new != plain).any():
            q = new.reshape(-1, 4)
            out[key] = q[:, 0] | q[:, 1] << 2 | q[:, 2] << 4 | q[:, 3] << 6
    print('10 m pixels: water to land', off, 'land to water', on, 'cells changed', changed, 'masks', n, '->', len(out))
    if '--dry' in sys.argv:
        return
    ks = sorted(out)
    buf = bytearray(dbuf[:12])
    struct.pack_into('<I', buf, 4, len(ks))
    buf += np.array(ks, '<u4').tobytes() + np.array([out[k] for k in ks], np.uint8).tobytes()
    write_b64(dpath, bytes(buf), dgz)
    wbuf[go : go + gn] = gt.tobytes()
    write_b64(wpath, bytes(wbuf), wgz)


if __name__ == '__main__':
    main()
