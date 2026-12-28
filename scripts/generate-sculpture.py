"""Generate the original, projected metal sculpture used in the portfolio hero."""
import math
from pathlib import Path


def project(p):
    x, y, z = p
    return (380 + (x - y) * .84, 348 + (x + y) * .39 - z)


def depth(p):
    return p[0] + p[1] + .78 * p[2]


def ring(radius, z, angle, offset):
    return [(radius * math.cos(angle + i * math.tau / 6) + offset,
             radius * math.sin(angle + i * math.tau / 6), z) for i in range(6)]


def points(vertices):
    return ' '.join(f'{x:.2f},{y:.2f}' for x, y in map(project, vertices))


faces = []
for level in range(5):
    z = level * 42
    radius = 174 - level * 7
    angle = math.pi / 6 + level * .095
    offset = (level - 2) * 8
    outer = ring(radius, z + 12, angle, offset)
    inner = ring(radius - 25, z + 12, angle, offset)
    low_outer = ring(radius, z, angle, offset)
    low_inner = ring(radius - 25, z, angle, offset)
    for i in range(6):
        j = (i + 1) % 6
        for vertices, finish in [
            ([low_outer[i], low_outer[j], outer[j], outer[i]], 'side' + str(i % 3)),
            ([low_inner[i], inner[i], inner[j], low_inner[j]], 'inner'),
            ([outer[i], outer[j], inner[j], inner[i]], 'top' + str(i % 3)),
        ]:
            faces.append((sum(map(depth, vertices)) / 4, vertices, finish))

definitions = '''<defs>
<linearGradient id="top0" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff3ce"/><stop offset=".24" stop-color="#b79a65"/><stop offset=".48" stop-color="#f4dfaa"/><stop offset=".74" stop-color="#8e7143"/><stop offset="1" stop-color="#ddc58d"/></linearGradient>
<linearGradient id="top1" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#715735"/><stop offset=".35" stop-color="#d9bd81"/><stop offset=".52" stop-color="#fff1c5"/><stop offset=".7" stop-color="#a88a51"/><stop offset="1" stop-color="#e4cd94"/></linearGradient>
<linearGradient id="top2" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#e9d39e"/><stop offset=".45" stop-color="#9c7a44"/><stop offset=".62" stop-color="#d7ba7b"/><stop offset="1" stop-color="#6d512e"/></linearGradient>
<linearGradient id="side0" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#4e3923"/><stop offset=".4" stop-color="#a88952"/><stop offset=".57" stop-color="#e1c88f"/><stop offset="1" stop-color="#5a4229"/></linearGradient>
<linearGradient id="side1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a88b57"/><stop offset=".5" stop-color="#624829"/><stop offset="1" stop-color="#352719"/></linearGradient>
<linearGradient id="side2" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#463321"/><stop offset=".55" stop-color="#b3945a"/><stop offset="1" stop-color="#705335"/></linearGradient>
<linearGradient id="inner" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3e2e1c"/><stop offset=".55" stop-color="#80633a"/><stop offset="1" stop-color="#4a3621"/></linearGradient>
<radialGradient id="shadow"><stop stop-color="#000" stop-opacity=".62"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
</defs>'''
shapes = ['<ellipse cx="380" cy="520" rx="242" ry="53" fill="url(#shadow)"/>']
for _, vertices, finish in sorted(faces, key=lambda f: f[0]):
    shapes.append(f'<polygon points="{points(vertices)}" fill="url(#{finish})" stroke="#d7b97c" stroke-opacity=".42" stroke-width=".65" stroke-linejoin="round"/>')
    if finish.startswith('top'):
        a, b, c, d = vertices
        for k in range(1, 8):
            t = k / 8
            p = tuple(a[n] * (1-t) + d[n] * t for n in range(3))
            q = tuple(b[n] * (1-t) + c[n] * t for n in range(3))
            x1, y1 = project(p)
            x2, y2 = project(q)
            shapes.append(f'<path d="M{x1:.2f} {y1:.2f}L{x2:.2f} {y2:.2f}" stroke="#fff3cf" stroke-opacity=".13" stroke-width=".5"/>')
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 640">' + definitions + ''.join(shapes) + '</svg>'
Path(__file__).resolve().parents[1].joinpath('assets/sculpture.svg').write_text(svg, encoding='utf-8')
