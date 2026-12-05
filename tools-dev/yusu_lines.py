# Yusu als weiße Konturlinien auf Schwarz (Startseite, Robotics).
# sips -s format bmp img/yusu-body-full.jpg --out /tmp/yusu.bmp && python3 tools-dev/yusu_lines.py /tmp/yusu.bmp img/yusu-lines.png
import struct, zlib, sys, math
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
off = struct.unpack_from('<I', d, 10)[0]
w, h = struct.unpack_from('<ii', d, 18); bpp = struct.unpack_from('<H', d, 28)[0]
flip = h > 0; h = abs(h); bp = bpp // 8
row = (w * bp + 3) & ~3
g = [0.0] * (w * h)
blue = [0] * (w * h)   # how blue a pixel is: the glowing eyes and mouth
for y in range(h):
    sy = h - 1 - y if flip else y
    base = off + sy * row
    for x in range(w):
        i = base + x * bp
        b_, g_, r_ = d[i], d[i+1], d[i+2]
        g[y*w+x] = 0.299*r_ + 0.587*g_ + 0.114*b_
        blue[y*w+x] = b_ - r_
# light blur 3x3
bl = g[:]
for y in range(1, h-1):
    for x in range(1, w-1):
        i = y*w+x
        bl[i] = (g[i]*4 + (g[i-1]+g[i+1]+g[i-w]+g[i+w])*2 + g[i-w-1]+g[i-w+1]+g[i+w-1]+g[i+w+1]) / 16
out = bytearray(w*h)
for y in range(1, h-1):
    for x in range(1, w-1):
        i = y*w+x
        gx = (bl[i-w+1]+2*bl[i+1]+bl[i+w+1]) - (bl[i-w-1]+2*bl[i-1]+bl[i+w-1])
        gy = (bl[i+w-1]+2*bl[i+w]+bl[i+w+1]) - (bl[i-w-1]+2*bl[i-w]+bl[i-w+1])
        m = math.sqrt(gx*gx+gy*gy)
        v = (m - 6) / 40.0          # ignore soft shading, keep facet and seam edges
        v = 0 if v < 0 else (1 if v > 1 else v)
        v = v ** 0.8
        # brightness of the original adds a faint body so it reads as a figure
        body = max(0.0, (g[i] - 70) / 185.0) * 0.10
        o = min(1.0, v + body)
        out[i] = int(o * 255)

# --- visor: the edge filter turns the glowing eyes into rings, so inside the
# visor we drop the edges and draw the eyes and mouth as soft white light
# taken from the blue glow of the render.
# visor outline in image pixels (a little inside the real edge, so the edge stays)
VISOR = [(588, 202), (680, 196), (688, 238), (684, 318), (660, 374), (638, 385), (594, 371), (574, 338), (565, 290), (563, 236)]
GL0, GL1 = 45.0, 110.0
def inside(x, y, P=VISOR):
    c = False
    for k in range(len(P)):
        (x1, y1), (x2, y2) = P[k], P[k-1]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
inner = [(x, y) for y in range(180, 400) for x in range(550, 700) if inside(x, y)]
# blur the glow so the eyes become clean, soft shapes instead of a noisy blob
BX0, BX1, BY0, BY1 = 540, 710, 170, 410
G = {}
for y in range(BY0, BY1):
    for x in range(BX0, BX1):
        v = (blue[y*w+x] - GL0) / GL1
        G[(x, y)] = 0 if v < 0 else (1 if v > 1 else v)
for _ in range(3):
    H = {}
    for y in range(BY0, BY1):
        for x in range(BX0, BX1):
            t = n = 0
            for dy in range(-3, 4):
                for dx in range(-3, 4):
                    q = G.get((x+dx, y+dy))
                    if q is not None: t += q; n += 1
            H[(x, y)] = t / n
    G = H
def smooth(a, b, v):
    t = (v - a) / (b - a); t = 0 if t < 0 else (1 if t > 1 else t)
    return t * t * (3 - 2 * t)
for x, y in inner:
    v = G.get((x, y), 0)
    o = smooth(0.40, 0.62, v) + 0.30 * v       # clear shape plus a faint halo
    out[y*w+x] = int(255 * min(1.0, o))

def png(path, w, h, px):
    raw = b''.join(b'\x00' + bytes(px[y*w:(y+1)*w]) for y in range(h))
    def chunk(t, c): return struct.pack('>I', len(c)) + t + c + struct.pack('>I', zlib.crc32(t + c) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 0, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))
png(dst, w, h, out)
print(w, h)
