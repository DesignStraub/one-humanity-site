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
for y in range(h):
    sy = h - 1 - y if flip else y
    base = off + sy * row
    for x in range(w):
        i = base + x * bp
        b_, g_, r_ = d[i], d[i+1], d[i+2]
        g[y*w+x] = 0.299*r_ + 0.587*g_ + 0.114*b_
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
def png(path, w, h, px):
    raw = b''.join(b'\x00' + bytes(px[y*w:(y+1)*w]) for y in range(h))
    def chunk(t, c): return struct.pack('>I', len(c)) + t + c + struct.pack('>I', zlib.crc32(t + c) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 0, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))
png(dst, w, h, out)
print(w, h)
