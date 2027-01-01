"""What the ground is made of, for the whole country -> ground.txt: one class per 100 m cell, from the land-cover areas
in OpenStreetMap (bare rock, scree, sand, shingle, grassland, heath, scrub, wood, wetland, lava fields).
In: iceland.osm.pbf

File: gzip + base64 of 'GRD1', W, H (uint32), then W x H cells of 4 bits (the first of each pair in the low bits),
row by row from the north-west corner of the map's country grid. Classes: 0 not mapped, 1 grass, 2 heath, 3 scrub, 4 wood, 5 wetland, 6 bare rock or gravel, 7 scree,
8 sand or shingle, 9 lava.
"""

import os, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import paths  # noqa: E402
import base64, gzip, math, struct
import numpy as np
import osmium
from PIL import Image, ImageDraw

KX = 111320 * math.cos(math.radians(paths.LAT0))
KY = 110574
OX, OY, CS = -132000, -274000, 100  # the country grid's corner; 100 m cells
W, H = 1830 * 3, 1235 * 3
NATURAL = {
    'grassland': 1,
    'heath': 2,
    'scrub': 3,
    'wood': 4,
    'wetland': 5,
    'bare_rock': 6,
    'scree': 7,
    'sand': 8,
    'beach': 8,
    'shingle': 8,
}
LANDUSE = {'forest': 4, 'meadow': 1, 'grass': 1}


def ground_class(t):
    if t.get('geological') == 'volcanic_lava_field':
        return 9
    return NATURAL.get(t.get('natural')) or LANDUSE.get(t.get('landuse'))


def cells(ring):
    return [
        (((n.lon - paths.LON0) * KX - OX) / CS - 0.5, ((paths.LAT0 - n.lat) * KY - OY) / CS - 0.5) for n in ring
    ]


areas = []
for o in osmium.FileProcessor(paths.PBF).with_areas().with_filter(osmium.filter.KeyFilter('natural', 'landuse', 'geological')):
    if not o.is_area():
        continue
    c = ground_class(o.tags)
    if not c:
        continue
    for outer in o.outer_rings():
        try:
            p = cells(outer)
            holes = [cells(r) for r in o.inner_rings(outer)]
        except osmium.InvalidLocationError:
            continue
        a = abs(sum(p[i - 1][0] * p[i][1] - p[i][0] * p[i - 1][1] for i in range(len(p)))) / 2
        areas.append((c != 9, -a, len(areas), c, p, holes))  # lava fields first: what grows on them is drawn on top

grid = Image.new('L', (W, H), 0)
for _, _, _, c, p, holes in sorted(areas, key=lambda r: r[:3]):
    xs, ys = [q[0] for q in p], [q[1] for q in p]
    x0, y0 = math.floor(min(xs)), math.floor(min(ys))
    m = Image.new('L', (math.ceil(max(xs)) - x0 + 2, math.ceil(max(ys)) - y0 + 2), 0)
    d = ImageDraw.Draw(m)
    d.polygon([(x - x0, y - y0) for x, y in p], fill=255)
    for h in holes:
        if len(h) > 2:
            d.polygon([(x - x0, y - y0) for x, y in h], fill=0)
    grid.paste(c, (x0, y0), m)
g = np.array(grid)
f = g.ravel()
raw = b'GRD1' + struct.pack('<II', W, H) + (f[::2] | f[1::2] << 4).tobytes()
open(paths.out('ground.txt'), 'w').write(base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode())
print('ground.txt', len(areas), 'areas', {k: int((g == k).sum()) for k in range(10)})
