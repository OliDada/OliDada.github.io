"""Hayfields and ditches -> fields.txt, in whole metres, simplified to 2 m and delta-encoded.
In: data/fields.json
"""

import os, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import paths  # noqa: E402
import json, gzip, base64
from shapely.geometry import Polygon, LineString

d = json.load(open(paths.data('fields.json')))


def delta(pts):
    o, px, py = [], 0, 0
    for x, y in pts:
        x, y = round(x), round(y)
        o += [x - px, y - py]
        px, py = x, y
    return o


fields, ditches = [], []
for rings in d['fields']:
    if len(rings[0]) < 4:
        continue
    p = Polygon(rings[0], [r for r in rings[1:] if len(r) > 3])
    p = (p if p.is_valid else p.buffer(0)).simplify(2)
    for g in getattr(p, 'geoms', [p]):
        if g.geom_type == 'Polygon' and g.area >= 400:
            fields.append([delta(list(r.coords)[:-1]) for r in [g.exterior, *g.interiors]])
for line in d['ditches']:
    if len(line) > 1:
        ditches.append(delta(LineString(line).simplify(2).coords))
raw = json.dumps({'f': fields, 'd': ditches}, separators=(',', ':')).encode()
open(paths.out('fields.txt'), 'w').write(base64.b64encode(gzip.compress(raw, 9, mtime=0)).decode())
print('fields.txt', len(fields), 'fields', len(ditches), 'ditches')
