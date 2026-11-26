"""Turn Natural Earth's 1:110m land polygons (public domain) into one SVG path for the page's
locator map: equirectangular, longitude -170..190, latitude 78..-58, on a 360x136 canvas.
Usage: python3 tools/make_map.py <ne_110m_land.geojson>  (writes page/landpath.js)"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LON0, LAT_TOP, LAT_BOTTOM = -170.0, 78.0, -58.0


def xy(lon, lat):
    if lon < LON0:
        lon += 360
    return round(lon - LON0, 1), round(LAT_TOP - max(min(lat, LAT_TOP), LAT_BOTTOM), 1)


def ring_path(ring):
    pts = [xy(lon, lat) for lon, lat in ring]
    out, last = [], None
    for p in pts:
        if p != last:
            out.append(p)
            last = p
    if len(out) < 3:
        return ''
    # A ring that crosses the map's seam (a jump of over half the width) is split there.
    d, start = [], True
    for i, (x, y) in enumerate(out):
        if i and abs(x - out[i - 1][0]) > 180:
            start = True
        d.append(('M' if start else 'L') + f'{x} {y}')
        start = False
    return ''.join(d) + 'Z'


def main():
    data = json.load(open(sys.argv[1]))
    parts = []
    for f in data['features']:
        g = f['geometry']
        polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        for poly in polys:
            parts.append(ring_path(poly[0]))
    path = ''.join(p for p in parts if p)
    with open(os.path.join(ROOT, 'page', 'landpath.js'), 'w') as fh:
        fh.write('// Land outlines from Natural Earth 1:110m (public domain), made by tools/make_map.py.\n')
        fh.write(f'export const LAND = "{path}";\n')
    print(len(path), 'characters')


if __name__ == '__main__':
    main()
