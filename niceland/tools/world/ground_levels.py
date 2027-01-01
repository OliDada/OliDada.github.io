#!/usr/bin/env python3
"""Put the country grid's heights and land types right, from the elevation model and ground.txt. Rewrites world.txt.

    python3 tools/world/ground_levels.py [world.txt]       (after pack/ground.py)

- heights: older builds stored whole highland lakes, and the ground round them, at 1-2 m above the sea (Mývatn lies at
  277 m), which showed as deep pits and lumpy hills. Land gets its height from the elevation model again.
- lakes: one level for a real lake; a river that is mapped as an area keeps its slope.
- summits: a 300 m cell holds the average height, so mountains came out too low and blunt. Cells with a surveyed peak
  (natural=peak with ele in OpenStreetMap) get the real height, and the cells next to them a share of it.
- land types: the most common class of ground.txt in each cell; towns, lakes, glaciers and the sea stay as they are.

Only the coarse land-type and height arrays change, everything else is kept byte for byte. Running it twice gives the
same file.
"""
import math, os, struct, sys, base64, gzip

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import osmium
from scipy import ndimage

import paths
from fix_coast_blocks import read_b64, world_arrays, write_b64

SEA, LAKE, GRASS, WOOD, SCRUB, SAND, WET, LAVA, GLACIER, HIGH, URBAN = 0, 1, 2, 4, 5, 6, 7, 16, 18, 19, 20
TYPE = {1: GRASS, 2: SCRUB, 3: SCRUB, 4: WOOD, 5: WET, 6: HIGH, 7: HIGH, 8: SAND, 9: LAVA}
KX = 111320 * math.cos(math.radians(paths.LAT0))
KY = 110574


def read_ground(W, H):
    raw = gzip.decompress(base64.b64decode(open(paths.out('ground.txt')).read()))
    b = np.frombuffer(raw, np.uint8, offset=12)
    g = np.empty(b.size * 2, np.uint8)
    g[::2], g[1::2] = b & 15, b >> 4
    return g[: W * H * 9].reshape(H * 3, W * 3)


def main():
    wpath = sys.argv[1] if len(sys.argv) > 1 else paths.out('world.txt')
    buf, gz = read_b64(wpath)
    buf = bytearray(buf)
    meta, arrs = world_arrays(buf)
    co = meta['coarse']
    W, H = co['W'], co['H']
    (go, gn), (ho, hn) = arrs[3], arrs[4]
    gt = np.frombuffer(bytes(buf[go : go + gn]), np.uint8).reshape(H, W).copy()
    ht = np.frombuffer(bytes(buf[ho : ho + hn]), '<i2').reshape(H, W).astype(float)
    dem = np.fromfile(paths.data('iceland-dem.bin'), '<i2').reshape(H, W).astype(float)
    land, lake = gt != SEA, gt == LAKE
    new = np.where(land, np.maximum(1, dem), ht)

    # summits
    peaks = 0
    add = np.zeros((H, W))
    for o in osmium.FileProcessor(paths.PBF, osmium.osm.NODE).with_filter(osmium.filter.KeyFilter('natural')):
        if o.tags.get('natural') not in ('peak', 'volcano'):
            continue
        try:
            ele = float(o.tags.get('ele', '').replace(',', '.').replace('m', ''))
        except ValueError:
            continue
        x = ((o.location.lon - paths.LON0) * KX - co['ox']) / co['cs']
        y = ((paths.LAT0 - o.location.lat) * KY - co['oy']) / co['cs']
        i, j = int(x), int(y)
        if not (1 <= i < W - 1 and 1 <= j < H - 1) or not land[j, i] or lake[j, i]:
            continue
        d = ele - new[j, i]
        if not 3 < d < 220:  # far off: a wrong number in the map, or a pillar on a steep side
            continue
        peaks += 1
        for b in (-1, 0, 1):
            for a in (-1, 0, 1):
                # the closer a cell's middle is to the summit, the more it is lifted
                f = math.exp(-((i + a + 0.5 - x) ** 2 + (j + b + 0.5 - y) ** 2) * 1.5)
                add[j + b, i + a] = max(add[j + b, i + a], d * f)
    new = np.where(land & ~lake, new + add, new)

    # water
    lab, n = ndimage.label(lake)
    lo = np.where(lake, new, 1e9)
    lo = ndimage.minimum_filter(lo, 3)
    w = ndimage.uniform_filter(lake.astype(float), 3)
    slope = ndimage.uniform_filter(np.where(lake, lo, 0), 3) / np.maximum(w, 1e-6)
    flat = 0
    for k, sl in enumerate(ndimage.find_objects(lab), 1):
        m = lab[sl] == k
        v = new[sl][m]
        p10, p25, p75 = np.percentile(v, [10, 25, 75])
        if p75 - p10 <= 4 or v.size < 12:
            new[sl][m] = round(p25)
            flat += 1
        else:
            new[sl][m] = slope[sl][m]
    # ground beside water is never below it
    near = ndimage.maximum_filter(np.where(lake, new, -1), footprint=[[0, 1, 0], [1, 1, 1], [0, 1, 0]])
    new = np.where(land & ~lake & (near > 0), np.maximum(new, near + 1), new)

    # land types
    g = read_ground(W, H).reshape(H, 3, W, 3).transpose(0, 2, 1, 3).reshape(H, W, 9)
    cnt = np.stack([(g == c).sum(2) for c in range(1, 10)], 2)
    best = cnt.argmax(2) + 1
    typ = np.vectorize(TYPE.get)(best).astype(np.uint8)
    typ = np.where(cnt.max(2) > 0, typ, np.where(new > 520, HIGH, np.where(new > 320, SCRUB, GRASS)))
    free = land & ~lake & (gt != GLACIER) & (gt != URBAN)
    gt2 = np.where(free, typ, gt).astype(np.uint8)

    h2 = np.clip(np.round(new), -3000, 3000).astype('<i2')
    print('heights changed', int((h2 != ht).sum()), 'of them more than 20 m', int((abs(h2 - ht) > 20).sum()))
    print('peaks', peaks, 'lakes with one level', flat, 'of', n, 'land types changed', int((gt2 != gt).sum()))
    buf[go : go + gn] = gt2.tobytes()
    buf[ho : ho + hn] = h2.tobytes()
    write_b64(wpath, bytes(buf), gz)


if __name__ == '__main__':
    main()
