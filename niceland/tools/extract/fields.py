"""Hayfields (landuse=farmland and meadow) and drainage ditches.
In: iceland.osm.pbf   Out: data/fields.json
"""

import os, sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import paths  # noqa: E402
import osmium, json, math

KX = 111320 * math.cos(math.radians(paths.LAT0))
KY = 110574


def xy(nodes):
    return [((n.lon - paths.LON0) * KX, (paths.LAT0 - n.lat) * KY) for n in nodes]


class H(osmium.SimpleHandler):
    def __init__(s):
        super().__init__()
        s.fields = []  # [outer ring, holes...]
        s.ditches = []

    def way(s, w):
        t = w.tags
        if t.get('waterway') in ('ditch', 'drain') or t.get('barrier') == 'ditch':
            if t.get('tunnel') in (None, 'no'):
                s.ditches.append(xy(w.nodes))

    def area(s, a):
        if a.tags.get('landuse') in ('farmland', 'meadow'):
            for o in a.outer_rings():
                s.fields.append([xy(o)] + [xy(i) for i in a.inner_rings(o)])


h = H()
h.apply_file(paths.PBF, locations=True)
json.dump({'fields': h.fields, 'ditches': h.ditches}, open(paths.data('fields.json'), 'w'))
print(len(h.fields), 'fields,', len(h.ditches), 'ditches')
