"""Generate the original metallic ribbon illustration used on the cover."""
import math
from pathlib import Path

def add(a, b): return tuple(x+y for x,y in zip(a,b))
def sub(a, b): return tuple(x-y for x,y in zip(a,b))
def mul(a, n): return tuple(x*n for x in a)
def dot(a, b): return sum(x*y for x,y in zip(a,b))
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def unit(a): return mul(a, 1 / math.sqrt(dot(a,a)))

def rotate(p):
    x,y,z = p
    a,b,c = .75,-.34,-.42
    y,z = y*math.cos(a)-z*math.sin(a), y*math.sin(a)+z*math.cos(a)
    x,z = x*math.cos(b)+z*math.sin(b), -x*math.sin(b)+z*math.cos(b)
    return (x*math.cos(c)-y*math.sin(c), x*math.sin(c)+y*math.cos(c), z)

def point(t, v):
    radial = (math.cos(t), math.sin(t), 0)
    twist = t/2 + .27
    width = add(mul(radial,math.cos(twist)), (0,0,math.sin(twist)))
    thickness = add(mul(radial,-math.sin(twist)), (0,0,math.cos(twist)))
    return rotate(add(mul(radial,1.72), add(mul(width,.53*math.cos(v)),mul(thickness,.095*math.sin(v)))))

lights = [unit((-.6,.8,1.1)), unit((.8,.2,.5)), unit((-.4,-.8,.7))]
def shade(n, p):
    if n[2] < 0: n=mul(n,-1)
    diffuse = max(0,dot(n,lights[0]))
    spec = sum(k * max(0,dot(n,l))**power for l,k,power in [(lights[0],.78,30),(lights[1],.60,45),(lights[2],.42,24)])
    # Broad reflected studio panels and a thin strip of reflected light.
    band = .20*(.5+.5*math.sin(17*n[0]+6*n[1]))**12
    value = max(0,min(1,.18+.40*diffuse+spec+band))
    warm = max(0,min(1,value*1.6))
    rgb = (int(55+200*value),int(30+178*value),int(10+125*value+55*max(0,value-.72)))
    return '#%02x%02x%02x' % tuple(min(255,x) for x in rgb)

def project(p):
    x,y,z=p
    scale=1/(1-z*.055)
    return (450+x*166*scale, 410-y*166*scale)

faces=[]
N,M=320,40
for i in range(N):
    for j in range(M):
        t,v=2*math.pi*i/N,2*math.pi*j/M
        dt,dv=2*math.pi/N,2*math.pi/M
        pts=[point(t,v),point(t+dt,v),point(t+dt,v+dv),point(t,v+dv)]
        center=mul(add(add(pts[0],pts[1]),add(pts[2],pts[3])),.25)
        normal=unit(cross(sub(pts[1],pts[0]),sub(pts[3],pts[0])))
        if normal[2] < -.08: continue
        color=shade(normal,center)
        coords=' '.join(f'{x:.1f},{y:.1f}' for x,y in map(project,pts))
        faces.append((center[2],f'<polygon points="{coords}" fill="{color}" stroke="{color}" stroke-width="0.75" stroke-linejoin="round"/>'))
out=Path(__file__).resolve().parents[1]/'assets'/'ribbon.svg'
out.parent.mkdir(exist_ok=True)
out.write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 820" role="img" aria-label="Sculpture abstraite en ruban doré">'+''.join(s for _,s in sorted(faces,key=lambda f:f[0]))+'</svg>',encoding='utf-8')
