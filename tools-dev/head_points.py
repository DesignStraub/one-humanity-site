"""Turn Yusu's CAD head (assets/models/yusu-head.bin) into a small dot cloud for
the hero on the start page: points along the crisp facet edges of the
low-poly shell, so the head reads as dotted lines when it turns.

Output assets/models/yusu-head-dots.bin: per point 8 bytes
  x, y, z as uint16 quantised to 0..65535 over the bounding box (CAD axes, z up, face −y),
  kind as uint16 (0 shell edge, 1 visor edge, 2 shell surface, 3 visor surface, 4 face on the visor).

Usage: python3 tools-dev/head_points.py
"""
import json, math, struct, sys

SRC, DST = 'assets/models/yusu-head.bin', 'assets/models/yusu-head-dots.bin'
ANGLE = 9          # degrees between neighbouring faces that count as an edge
STEP = 1.7          # mm between dots along an edge
CELL = 1.5          # mm: dots closer than this are merged
PARTS = {'white': 0, 'white2': 0, 'visor': 1}
MIN_EDGE = 2.5     # mm: skip tiny edges (screw holes, fillets)
SURFACE = 1 / 70.0 # surface dots per mm² (a light cloud between the edges)
import random
random.seed(7)

b = open(SRC, 'rb').read()
n = struct.unpack_from('<I', b, 0)[0]
h = json.loads(b[4:4 + n])
lo, hi = h['min'], h['max']
span = [m - l for l, m in zip(lo, hi)]
off = 4 + n
pts = {}
for part in h['parts']:
    q = struct.unpack_from('<%dH' % (part['vertices'] * 3), b, off); off += part['posBytes']
    fmt = '<%d%s' % (part['indices'], 'I' if part['wide'] else 'H')
    idx = struct.unpack_from(fmt, b, off); off += part['indBytes']
    if part['name'] not in PARTS: continue
    kind = PARTS[part['name']]
    if part['name'] == 'visor': VISOR = None
    V = [tuple(lo[a] + q[i * 3 + a] / 65535 * span[a] for a in range(3)) for i in range(part['vertices'])]
    if part['name'] == 'visor': VIS_T = [(V[idx[f]], V[idx[f + 1]], V[idx[f + 2]]) for f in range(0, len(idx), 3)]
    normals, edges = [], {}
    for f in range(0, len(idx), 3):
        a, c, d = idx[f], idx[f + 1], idx[f + 2]
        A, B, C = V[a], V[c], V[d]
        u = [B[i] - A[i] for i in range(3)]; v = [C[i] - A[i] for i in range(3)]
        nx, ny, nz = u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0]
        L = math.sqrt(nx*nx+ny*ny+nz*nz) or 1
        normals.append((nx/L, ny/L, nz/L))
        for e in ((a, c), (c, d), (d, a)):
            edges.setdefault((min(e), max(e)), []).append(f // 3)
    # light surface cloud, area weighted
    for f in range(0, len(idx), 3):
        A, B, C = V[idx[f]], V[idx[f + 1]], V[idx[f + 2]]
        u = [B[i] - A[i] for i in range(3)]; v = [C[i] - A[i] for i in range(3)]
        cr = (u[1]*v[2]-u[2]*v[1], u[2]*v[0]-u[0]*v[2], u[0]*v[1]-u[1]*v[0])
        area = math.sqrt(sum(x*x for x in cr)) / 2
        m = area * SURFACE
        k = int(m) + (1 if random.random() < m - int(m) else 0)
        for _ in range(k):
            r1, r2 = random.random(), random.random()
            if r1 + r2 > 1: r1, r2 = 1 - r1, 1 - r2
            p = tuple(A[i] + u[i] * r1 + v[i] * r2 for i in range(3))
            key = tuple(int(p[i] // CELL) for i in range(3))
            if key not in pts: pts[key] = (p, kind + 2)    # 2 shell surface, 3 visor surface
    cosT = math.cos(math.radians(ANGLE))
    for (a, c), fs in edges.items():
        if len(fs) == 2:
            n1, n2 = normals[fs[0]], normals[fs[1]]
            if n1[0]*n2[0] + n1[1]*n2[1] + n1[2]*n2[2] > cosT: continue
        A, B = V[a], V[c]
        L = math.dist(A, B)
        if L < MIN_EDGE and kind == 0: continue
        k = max(1, int(L / STEP))
        for s in range(k + 1):
            t = s / k
            p = tuple(A[i] + (B[i] - A[i]) * t for i in range(3))
            key = tuple(int(p[i] // CELL) for i in range(3))
            if key not in pts or pts[key][1] >= 2 or kind < pts[key][1]:
                pts[key] = (p, kind)
# keep only the outside: drop screw bosses and inner ribs that would clutter the dots
cx = [sum(p[0][i] for p in pts.values()) / len(pts) for i in range(3)]
def polar(p):
    d = [p[i] - cx[i] for i in range(3)]
    r = math.sqrt(sum(x * x for x in d)) or 1e-6
    th = int((math.atan2(d[1], d[0]) + math.pi) / (2 * math.pi) * 72) % 72
    ph = min(35, int(math.acos(max(-1, min(1, d[2] / r))) / math.pi * 36))
    return (th, ph), r
far = {}
for p, k in pts.values():
    b, r = polar(p)
    far[b] = max(far.get(b, 0), r)
OUTER = 7.0        # mm below the outermost dot in the same direction
pts = {key: (p, k) for key, (p, k) in pts.items() if polar(p)[1] >= far[polar(p)[0]] - OUTER}

# Yusu's happy face on the visor (like the display, "freudig"): two eyes with an
# arch cut out from below and a smile, as filled dots on the front of the visor.
# Layout from the gallery: eyes at x ±19.5 mm, z 30 mm; mouth around z −41 mm.
def front_y(x, z):
    best = None
    for A, B, C in VIS_T:
        if min(A[0], B[0], C[0]) > x or max(A[0], B[0], C[0]) < x: continue
        if min(A[2], B[2], C[2]) > z or max(A[2], B[2], C[2]) < z: continue
        d = (B[2] - C[2]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[2] - C[2])
        if abs(d) < 1e-9: continue
        l1 = ((B[2] - C[2]) * (x - C[0]) + (C[0] - B[0]) * (z - C[2])) / d
        l2 = ((C[2] - A[2]) * (x - C[0]) + (A[0] - C[0]) * (z - C[2])) / d
        l3 = 1 - l1 - l2
        if min(l1, l2, l3) < -1e-6: continue
        y = l1 * A[1] + l2 * B[1] + l3 * C[1]
        if best is None or y < best: best = y
    return best
FACE_STEP = 1.25
def eye(x, z, cx):
    rx, rz, cz = 7.5, 11.0, 30.0
    if ((x - cx) / rx) ** 2 + ((z - cz) / rz) ** 2 > 1: return False
    return ((x - cx) / (rx * 0.8)) ** 2 + ((z - (cz - rz * 0.78)) / (rz * 0.72)) ** 2 >= 1
def smile(x, z):
    R, ox, oz = 15.0, 0.0, -28.0
    d = math.hypot(x - ox, z - oz)
    a = math.degrees(math.atan2(oz - z, x - ox))          # below the centre = 90°
    return 35 <= a <= 145 and abs(d - R) < 1.6
face_n = 0
zz = -50.0
while zz < 45:
    xx = -32.0
    while xx < 32:
        if eye(xx, zz, -19.5) or eye(xx, zz, 19.5) or smile(xx, zz):
            y = front_y(xx, zz)
            if y is not None:
                pts[('f', round(xx, 2), round(zz, 2))] = ((xx, y - 0.6, zz), 4)
                face_n += 1
        xx += FACE_STEP
    zz += FACE_STEP
print('face dots', face_n)
out = bytearray()
for p, kind in pts.values():
    out += struct.pack('<4H', *[min(65535, max(0, round((p[i] - lo[i]) / span[i] * 65535))) for i in range(3)], kind)
open(DST, 'wb').write(out)
print(len(pts), 'dots,', len(out), 'bytes', 'bbox', [round(x, 1) for x in lo], [round(x, 1) for x in hi])
