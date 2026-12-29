"""Sculpts The Crawler in Blender: an original, starved thing that can only crawl.
   python crawler.py <out folder>      -> crawler.blend, crawler.glb, h_crawler.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
from skimage.measure import marching_cubes
OUT = sys.argv[1]; SIZE = 2048; RES = .0062
rs = np.random.RandomState(11); rr = lambda a, b: rs.uniform(a, b)
HP, HS = np.array([0, .6, .93]), .8
H = lambda x, y, z: HP + HS * np.array([x, y, z], float)
BONES = ['core', 'head', 'jaw', 'a0', 'a0e', 'a1', 'a1e', 'l0', 'l0e', 'l0f', 'l1', 'l1e', 'l1f']
J = {'core': (0, 0, 0), 'head': tuple(HP), 'jaw': tuple(H(0, -.1, .02))}; PAR = {'core': None, 'head': 'core', 'jaw': 'head'}
P = []   # (kind, data, bone, blend, op)
def cap(a, b, ra, rb, bone, k=.02, op='+'): P.append(('c', (np.array(a, float), np.array(b, float), ra, rb), bone, k, op))
def ell(c, r, bone, k=.03, op='+'): P.append(('e', (np.array(c, float), np.array(r, float)), bone, k, op))
def path(pts, rad, bone, k=.02, op='+'):
    for i in range(len(pts) - 1): cap(pts[i], pts[i + 1], rad(i / (len(pts) - 1)), rad((i + 1) / (len(pts) - 1)), bone, k, op)
# ---- starved torso: hooked spine, open ribs, no belly ----
spY = lambda z: .545 + .205 * np.exp(-((z - .13) / .25) ** 2) - .045 * np.exp(-((z + .26) / .15) ** 2)
sp = [(0, spY(z), z) for z in np.linspace(-.66, .56, 14)]
path(sp, lambda t: .029, 'core', .04); ell((0, .50, .25), (.108, .125, .215), 'core', .05); ell((0, .52, -.16), (.040, .034, .22), 'core', .05)
ell((0, .455, -.56), (.115, .072, .115), 'core', .05)
for s in (-1, 1):
    ell((s * .105, .53, -.50), (.030, .055, .085), 'core', .035); cap((s * .050, .655, .10), (s * .125, .850, .215), .012, .015, 'core', .03); cap((s * .125, .850, .215), (s * .185, .56, .39), .016, .026, 'core', .035); cap((s * .125, .840, .215), (s * .060, .640, .32), .013, .010, 'core', .05)
    cap((s * .02, .47, .56), (s * .19, .52, .40), .014, .020, 'core', .02); ell((s * .185, .50, .385), (.044, .044, .050), 'core', .035); ell((s * .125, .43, -.575), (.052, .052, .062), 'core', .04)
    for i in range(9):
        z = .47 - i * .072; w = .158 - .012 * abs(i - 3) - .012 * max(0, i - 5); dp = .15 - .016 * max(0, i - 4); y0 = spY(z); pts = []
        for t in np.linspace(0, 1, 7): a = t * (2.75 if i < 6 else 2.05); pts.append((s * w * np.sin(a), y0 - dp + dp * np.cos(a) * .98 + .005, z - .05 * np.sin(a) + .055 * t))
        path(pts, lambda t: .0118 - .003 * t, 'core', .010)
for i, z in enumerate(np.linspace(-.62, .62, 17)):
    y = spY(z) + .024; L = .034 + .050 * np.exp(-((z - .2) / .3) ** 2) * (1 if i % 2 else .7); cap((0, y, z), (0, y + L, z - .010), .0165, .010, 'core', .014)
# ---- neck: cords stretched over nothing ----
cap((0, .57, .46), (0, .59, .74), .054, .045, 'core', .06); cap((0, .59, .74), H(0, 0, -.10), .045, .056, 'head', .06)
for s in (-1, 1):   # bulk over the shoulders, and long tendons from skull and jaw down to them
    ell((s * .135, .600, .345), (.052, .050, .085), 'core', .05); ell((s * .075, .625, .43), (.045, .038, .080), 'core', .05); ell((s * .190, .505, .385), (.056, .056, .062), 'core', .035)
    for a, b, r0_, r1_ in (((s * .125, .810, .230), (s * .080, .070, -.130), .015, .013), ((s * .165, .640, .345), (s * .100, .015, -.095), .014, .011), ((s * .185, .545, .400), (s * .100, -.060, -.045), .013, .010), ((s * .120, .490, .500), (s * .088, -.110, -.040), .012, .009), ((s * .045, .665, .330), (s * .040, .105, -.180), .013, .012)):
        b = H(*b); m = (np.array(a) + b) / 2 + np.array((s * .006, -.012, 0)); cap(a, m, r0_, r0_ * .62, 'core', .016); cap(m, b, r0_ * .62, r1_, 'head', .016)
for x0, z0, L0 in ((-.03, -.02, .20), (.035, .03, .15), (.01, -.10, .26)): path([(x0 + .012 * np.sin(t * 9), .50 - L0 * t, z0 - .05 * t + .010 * np.cos(t * 11)) for t in np.linspace(0, 1, 8)], lambda t: .0115 - .006 * t, 'core', .012)   # what is left of its insides
for s in (-1, 1):
    cap((s * .075, .52, .50), H(s * .105, -.03, -.06), .013, .012, 'core', .014); cap((s * .022, .47, .55), H(s * .06, -.13, -.02), .012, .010, 'core', .014); cap((s * .06, .60, .46), H(s * .07, .04, -.15), .013, .012, 'core', .016)
# ---- head ----
W = .122; u2 = lambda x: np.minimum(1, np.abs(x) / W) ** 2
yU = lambda x: -.112 + .098 * u2(x); yL = lambda x: -.232 + .206 * u2(x); zC = lambda x: .164 - .080 * u2(x)
E_ = lambda s: (s * .053, .044, .100)                                            # eyes: small, far back in the skull
def he(c, r, bone='head', k=.03, op='+'): ell(H(*c), np.array(r) * HS, bone, k, op)
def hc(a, b, ra, rb, bone='head', k=.02, op='+'): cap(H(*a), H(*b), ra * HS, rb * HS, bone, k, op)
he((0, .112, -.050), (.116, .148, .168)); he((0, .110, .058), (.094, .100, .092)); he((0, -.022, .066), (.074, .060, .080)); he((0, -.02, -.02), (.092, .10, .10))
hc((0, .078, .150), (0, .012, .166), .013, .010, k=.022)
for s in (-1, 1):
    hc((s * .012, .066, .158), (s * .062, .084, .148), .015, .015, k=.018); hc((s * .062, .084, .148), (s * .100, .066, .090), .015, .012, k=.018)      # heavy angry brow
    hc((s * .036, -.008, .136), (s * .080, .002, .100), .010, .013, k=.030); hc((s * .080, .002, .100), (s * .106, .020, -.010), .013, .010, k=.028); hc((s * .078, -.004, .098), (s * .098, -.060, .066), .012, .012, k=.030)    # sharp cheekbones
    he((s * .108, .02, -.035), (.012, .034, .026), k=.015)
he((0, -.046, .050), (.104, .030, .078), k=.022); he((0, -.080, .060), (.074, .030, .066), k=.014)
for x_, t_ in ((-.088, -.050), (-.062, -.034), (-.036, -.020), (-.013, -.008), (.013, .008), (.036, .020), (.062, .034), (.088, .050)): path([H(t_ + (x_ - t_) * t, -.012 + (yU(x_) + .012) * t, zC(x_) + .004 + .014 * np.sin(t * np.pi)) for t in np.linspace(0, 1, 6)], lambda t: (.0078 - .002 * np.sin(t * np.pi)) * HS, 'head', .006)   # snarl
path([H(x, yU(x) + .013, zC(x) - .006) for x in np.linspace(-W, W, 22)], lambda t: .0125 * HS, 'head', .012); path([H(x, yU(x) + .003, zC(x)) for x in np.linspace(-W, W, 22)], lambda t: .0098 * HS, 'head', .008)
he((0, -.17, -.035), (.094, .135, .050), k=.03)                                   # back of the throat
# jaw: dislocated, hanging far too low
path([H(x, yL(x) - .005, zC(x)) for x in np.linspace(-W, W, 26)], lambda t: .0095 * HS * (.6 + .5 * np.sin(t * np.pi)), 'jaw', .008); path([H(x, yL(x) - .030, zC(x) - .012) for x in np.linspace(-W * .95, W * .95, 22)], lambda t: .0165 * HS * (.55 + .5 * np.sin(t * np.pi)), 'jaw', .018)
he((0, -.300, .128), (.046, .050, .040), 'jaw', .03); he((0, -.372, .134), (.020, .050, .022), 'jaw', .03); he((0, -.300, .060), (.066, .024, .085), 'jaw', .03)
for s in (-1, 1):
    hc((s * .034, -.335, .126), (s * .098, -.185, .020), .021, .018, 'jaw', .02); hc((s * .098, -.185, .020), (s * .104, -.045, -.020), .017, .015, 'jaw', .02)
    for i, x in enumerate((.070, .088, .103, .115)):                                 # cheeks torn into strings
        x *= s; a = np.array((x, yU(x) + .004, zC(x) - .004)); b = np.array((x * 1.02, yL(x), zC(x) - .008)); m = (a + b) / 2 + np.array((-s * .006, 0, -.010 - .004 * (i % 2)))
        if i: hc(a, m, .0062, .0030, 'head', .010); hc(m, b, .0030, .0062, 'jaw', .010)
path([H(*p) for p in ((0, -.262, .02), (.004, -.258, .09), (.004, -.262, .135))], lambda t: (.022 - .010 * t) * HS, 'jaw', .010)   # tongue
for s in (-1, 1):
    he((s * .053, .046, .160), (.044, .045, .056), k=.012, op='-'); he((s * .0125, -.018, .158), (.0095, .026, .022), k=.006, op='-'); he((s * .118, .075, .055), (.018, .055, .055), k=.03, op='-'); he((s * .122, -.030, .085), (.018, .030, .045), k=.03, op='-')
for x, y, z, L, b_ in ((.034, .215, .070, .150, .10), (.076, .185, .020, .185, .06), (.100, .140, -.050, .150, .02), (.050, .235, -.040, .200, .11), (.105, .080, -.090, .110, -.02)):
    for s in (-1, 1):
        k_ = 1.0 + .16 * s * (1 if x > .06 else -1); pts = [H(s * (x + .030 * t + .02 * np.sin(t * 3)), y + b_ * t + L * .35 * np.sin(t * 2.6) * k_, z - L * 1.05 * t * k_) for t in np.linspace(0, 1, 7)]; path(pts, lambda t: (.019 * (1 - t) ** .8 + .0022) * HS, 'head', .016)
P.append(('mouth', None, 'head', .008, '-'))
# ---- limbs ----
def limb(root, el, wr, r0, r1, r2, bones, hock=None):
    root, el, wr = map(np.array, (root, el, wr)); s = np.sign(root[0]); e = root + el; w = root + wr
    J[bones[0]] = tuple(root); J[bones[1]] = tuple(e); PAR[bones[0]] = 'core'; PAR[bones[1]] = bones[0]
    cap(root, e, r0, r1, bones[0], .03); m = root + el * .36; ell(m + (0, .010, 0), (r0 * 1.05, r0 * 1.2, r0 * 1.05), bones[0], .04); ell(e, (r1 * 1.75,) * 3, bones[1], .018); cap(e + (0, .012, -.006), e + (0, .030, -.022), r1 * .7, r1 * .25, bones[1], .012)
    last = bones[1]
    if hock is not None:
        k = root + np.array(hock); J[bones[2]] = tuple(k); PAR[bones[2]] = bones[1]; cap(e, k, r1, r2 * 1.05, bones[1], .02); ell(e + (k - e) * .3, (r1 * 1.1,) * 3, bones[1], .03); ell(k, (r2 * 1.5,) * 3, bones[2], .014); cap(k, w, r2, r2 * .8, bones[2], .014); last = bones[2]
    else:
        cap(e, w, r1, r2, bones[1], .02); ell(e + (w - e) * .28, (r1 * 1.12,) * 3, bones[1], .03); o = np.array((s * .010, .006, .004)); cap(e + o, w + o * .9, r1 * .42, r2 * .5, bones[1], .008)
    ell(w, (r2 * 1.7, r2 * 1.35, r2 * 1.7), last, .016); ell(w + (0, .002, .034), (r2 * 2.0, r2 * .95, r2 * 1.9), last, .016); cl = []
    for i in range(5):                                                              # long fingers with swollen knuckles, planted like a spider
        sp_ = (i - 2) * .027; a = w + (sp_, .004, .052 + .006 * (2 - abs(i - 2))); L = (1, 1.12, 1.18, 1.08, .92)[i]; b = a + np.array((sp_ * 1.25, .046, .118 * L)); c = b + np.array((sp_ * .8, -.034, .088 * L)); d = c + np.array((sp_ * .4, -.048, .054 * L))
        d[1] = max(d[1], w[1] - .042); cap(w, a, r2 * .95, .0150, last, .018); cap(a, b, .0122, .0104, last, .007); cap(b, c, .0104, .0088, last, .006); cap(c, d, .0088, .0068, last, .005); ell(a, (.0215, .0200, .0205), last, .007); ell(b, (.0185, .0178, .0178), last, .006); ell(c, (.0142,) * 3, last, .005); cl.append((c, d, last))
    return cl
claws = []
for i, s in enumerate((-1, 1)):
    claws += limb((s * .2, .5, .38), (s * .24, -.17, .17), (s * .33, -.6, .5), .027, .0170, .0125, (f'a{i}', f'a{i}e'))
    claws += limb((s * .13, .42, -.58), (s * .3, -.1, .12), (s * .36, -.44, -.3), .036, .0215, .0145, (f'l{i}', f'l{i}e', f'l{i}f'), hock=(s * .34, -.35, -.16))

def dist(p, x):
    if p[0] == 'c':
        a, b, ra, rb = p[1]; u = b - a; t = np.clip(((x - a) @ u) / (u @ u + 1e-12), 0, 1); return np.linalg.norm(x - a - t[..., None] * u, axis=-1) - (ra + (rb - ra) * t)
    if p[0] == 'e':
        c, r = p[1]; q = (x - c) / r; n = np.linalg.norm(q, axis=-1); n2 = np.linalg.norm(q / r, axis=-1); return n * (n - 1) / (n2 + 1e-9)
    q = (x - HP) / HS; X = q[..., 0]; return np.maximum.reduce([np.abs(X) - W * .955, q[..., 1] - yU(X) + .010, yL(X) + .004 - q[..., 1], (zC(X) - .150) - q[..., 2]]) * HS
def bbox(p, pad):
    if p[0] == 'c': a, b, ra, rb = p[1]; r = max(ra, rb) + pad; return np.minimum(a, b) - r, np.maximum(a, b) + r
    if p[0] == 'e': c, r = p[1]; return c - r - pad, c + r + pad
    return H(-W, -.33, .0) - pad, H(W, .0, .27) + pad
def sm(a, b, k): h_ = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h_ * h_ * k * .25
lo = np.array([-.74, -.18, -1.08]); hi = np.array([.74, 1.12, 1.34]); n = np.ceil((hi - lo) / RES).astype(int); ax = [lo[i] + np.arange(n[i]) * RES for i in range(3)]; D = np.full(n, .5, np.float32)
for op in '+-':
    for p in P:
        if p[4] != op: continue
        a, b = bbox(p, p[3] + .025); i0 = np.clip(((a - lo) / RES).astype(int), 0, n - 1); i1 = np.clip(((b - lo) / RES).astype(int) + 2, 1, n); sl = tuple(slice(i0[k], i1[k]) for k in range(3))
        G = np.stack(np.meshgrid(*[ax[k][sl[k]] for k in range(3)], indexing='ij'), -1); d = dist(p, G).astype(np.float32); D[sl] = sm(D[sl], d, p[3]) if op == '+' else -sm(-D[sl], d, p[3])
V, F, _, _ = marching_cubes(D, 0, spacing=(RES,) * 3); V = V + lo; F = F[:, ::-1]; print('sculpt', len(V), 'verts')
reset(); ob = mesh_obj('c', V, F); only(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
obs = sorted([o for o in bpy.data.objects], key=lambda o: -len(o.data.vertices)); ob = obs[0]; [bpy.data.objects.remove(o) for o in obs[1:]]; only(ob)
m = ob.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 2; m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, 27000 / len(ob.data.polygons)); [bpy.ops.object.modifier_apply(modifier=x) for x in ('s', 'd')]
V = b2y(np.array([v.co[:] for v in ob.data.vertices])); F = [list(p.vertices) for p in ob.data.polygons]; bpy.data.objects.remove(ob)
# bone weights straight from the sculpt: every blob knows its bone
dm = np.full((len(V), len(BONES)), 1.)
for p in P:
    if p[4] == '+': k = BONES.index(p[2]); dm[:, k] = np.minimum(dm[:, k], dist(p, V))
soft = np.where(np.linalg.norm(V - H(0, -.05, .1), axis=1) < .28, .012, .020); Wt = np.exp(-(dm - dm.min(1)[:, None]) / soft[:, None])
nF = len(F); kind = np.zeros(nF, int); VV = [V]; FF = list(F); WW = [Wt]; KK = [0] * nF; nv = len(V)
def add(v, f, bone, k):
    global nv
    w = np.zeros((len(v), len(BONES))); w[:, BONES.index(bone)] = 1; VV.append(np.array(v)); FF.extend([[i + nv for i in q] for q in f]); WW.append(w); KK.extend([k] * len(f)); nv += len(v)
def spike(base, tip, r, bone, k, bend=(0, 0, 0), seg=4, sd=5):
    base, tip, bend = map(np.array, (base, tip, bend)); d = tip - base; L = np.linalg.norm(d); d = d / L; u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); w = np.cross(d, u); v = []; f = []
    for i in range(seg):
        t = i / seg; c = base + d * L * t + bend * np.sin(t * np.pi); v += [c + (u * np.cos(a) + w * np.sin(a)) * r * (1 - t) ** .75 for a in np.arange(sd) * 2 * np.pi / sd]
    v.append(tip); 
    for i in range(seg - 1):
        for j in range(sd): f.append([i * sd + j, i * sd + (j + 1) % sd, (i + 1) * sd + (j + 1) % sd, (i + 1) * sd + j])
    for j in range(sd): f.append([(seg - 1) * sd + j, (seg - 1) * sd + (j + 1) % sd, seg * sd])
    add(v, f, bone, k)
# teeth: crowded, uneven, needle thin, three rows deep
for row, (cnt, dz, scl) in enumerate(((15, -.002, 1.0), (13, -.026, .62))):
    for f_, sg, bone, of in ((yU, -1, 'head', 0), (yL, 1, 'jaw', .5)):
        for i in range(cnt):
            x = -W * .95 + (i + of + rr(-.12, .12)) * W * 1.9 / (cnt - .5); x = np.clip(x, -W * .96, W * .96); gap = yU(x) - yL(x); q_ = rr(0, 1); L = (gap * rr(.62, .88) + .012) * scl; rd = W * .070 * rr(.85, 1.15) * (.62 + .38 * (1 - u2(x))); lean = -x * .05 + rr(-.004, .004)
            if q_ < .10: L *= rr(.35, .55)                                             # snapped
            elif q_ < .24: lean += rr(.008, .016) * (1 if rr(0, 1) < .5 else -1)       # crooked
            elif q_ < .32: L *= 1.35
            b = np.array((x * (1 - .06 * row), f_(x) - sg * .010, zC(x) + dz)); t = b + np.array((lean, sg * (L + .010), rr(-.008, .010) + .004)); spike(H(*b), H(*t), rd * HS, bone, 1, (rr(-.002, .002), 0, .006), 5, 6)
for c, d, bone in claws: v = d - c; v = v / np.linalg.norm(v); L_ = rr(.040, .068) * (.55 if rr(0, 1) < .2 else 1); spike(d - v * .014, d + v * L_ + np.array((rr(-.006, .006), -.004, .014)), rr(.0098, .0118), bone, 2, (0, .013, .006), 6, 6)
# hair: long, wet and thin, hanging off what is left of the scalp
def strand(pts, r, k=5):
    pts = np.array(pts); n = len(pts); v = []; f = []; w = np.zeros((n * 3, len(BONES)))
    for i in range(n):
        d = pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]; d /= np.linalg.norm(d); u = np.cross(d, (0, .2, 1)); u /= np.linalg.norm(u) + 1e-9; q_ = np.cross(d, u); t = i / (n - 1); R_ = r * (1 - t) ** .6 + .0004
        v += [pts[i] + (u * np.cos(a) * 1.9 + q_ * np.sin(a) * .6) * R_ for a in np.arange(3) * 2 * np.pi / 3]; w[i * 3:i * 3 + 3, 1] = 1 - .35 * t; w[i * 3:i * 3 + 3, 0] = .35 * t
        if i: f += [[(i - 1) * 3 + j, (i - 1) * 3 + (j + 1) % 3, i * 3 + (j + 1) % 3, i * 3 + j] for j in range(3)]
    global nv
    VV.append(np.array(v)); FF.extend([[i + nv for i in q] for q in f]); WW.append(w); KK.extend([k] * len(f)); nv += len(v)
for n_ in range(95):
    az = rr(-np.pi, np.pi); el = rr(.30, 1.35); front = max(0, np.cos(az))
    if front > .72 and rr(0, 1) < .80: continue                                      # mostly bald in front, a few strands across the face
    d = np.array((np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el))); p = np.array((0, .112, -.050)) + d * (.112, .144, .164); L = rr(.22, .52); out = np.array((d[0], 0, d[2])); out /= np.linalg.norm(out) + 1e-6; pts = []; wv = rr(0, 6); fz = max(p[2], .02)
    for t in np.linspace(0, 1, 11):
        fall = max(0, t * L - .05); o = out * (.030 * np.sin(min(1, t * 2.2) * np.pi / 2) + .118 * (1 - np.hypot(d[0], d[2])) * min(1, t * 2.4)); pts.append(H(*(p + o + np.array((np.sin(t * 7 + wv) * .010, -fall - .012 * t, np.cos(t * 6 + wv) * .010)))))
    strand(pts, rr(.0009, .0021))
eyes = []
for s in (-1, 1):   # lidless
    c = H(*E_(s)); r = .0235 * HS; v = [c + r * np.array((np.sin(t) * np.cos(a), np.sin(t) * np.sin(a), np.cos(t))) for t in np.linspace(.001, np.pi, 9) for a in np.arange(14) * 2 * np.pi / 14]; add(v, [[i * 14 + j, (i + 1) * 14 + j, (i + 1) * 14 + (j + 1) % 14, i * 14 + (j + 1) % 14] for i in range(8) for j in range(14)], 'head', 4)
VV = np.concatenate(VV); WW = np.concatenate(WW); WW /= WW.sum(1)[:, None]; KK = np.array(KK)
ob = mesh_obj('crawler', VV, FF); only(ob); me = ob.data; assert len(me.polygons) == len(FF)
# texel density: the face matters most
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.05, island_margin=.0, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); ls = [p.loop_start for p in me.polygons]
par = list(range(len(FF)))                                                      # islands
def find(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i
seen = {}
for i, f in enumerate(FF):
    L = [(f[k], tuple(np.round(uv[ls[i] + k], 5))) for k in range(len(f))]
    for a, b in zip(L, L[1:] + L[:1]):
        e = tuple(sorted((a, b)))
        if e in seen: par[find(i)] = find(seen[e])
        else: seen[e] = i
isl = {}
for i in range(len(FF)): isl.setdefault(find(i), []).append(i)
for ids in isl.values():
    li = np.concatenate([np.arange(ls[i], ls[i] + len(FF[i])) for i in ids]); c = np.mean([VV[FF[i]].mean(0) for i in ids], 0); k = KK[ids[0]]
    s_ = 1.75 if np.linalg.norm(c - H(0, -.08, .06)) < .26 else 1.; s_ *= {0: 1, 1: .6, 2: .5, 3: .5, 4: 1.4, 5: .22}[k]; m_ = uv[li].mean(0); uv[li] = m_ + (uv[li] - m_) * s_
me.uv_layers[0].data.foreach_set('uv', uv.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin=.0016); bpy.ops.object.mode_set(mode='OBJECT')
me.uv_layers[0].data.foreach_get('uv', uv.ravel()); u_ = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', u_); uv = u_.reshape(-1, 2)
# ---- paint ----
axd = np.zeros((len(VV), 3)); wsum = np.zeros(len(VV))
for p in P:
    if p[0] == 'c' and p[4] == '+' and np.linalg.norm(p[1][1] - p[1][0]) > .05: d = p[1][1] - p[1][0]; d = d / np.linalg.norm(d); d = d if d @ np.array((.2, .3, 1)) > 0 else -d; w = np.exp(-np.maximum(dist(p, VV), 0) / .012); axd += w[:, None] * d; wsum += w
axd /= wsum[:, None] + 1e-6
NN = np.zeros_like(VV); T, TU, TK = [], [], []
for i, f in enumerate(FF):
    nrm = np.cross(VV[f[1]] - VV[f[0]], VV[f[2]] - VV[f[0]]); NN[f] += nrm
    for a in range(1, len(f) - 1): T.append([f[0], f[a], f[a + 1]]); TU.append([uv[ls[i]], uv[ls[i] + a], uv[ls[i] + a + 1]]); TK.append(KK[i])
NN /= np.linalg.norm(NN, axis=1)[:, None] + 1e-12; T, TU, TK = map(np.array, (T, TU, TK)); cr2 = lambda a, b: a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
a3 = np.linalg.norm(np.cross(VV[T[:, 1]] - VV[T[:, 0]], VV[T[:, 2]] - VV[T[:, 0]]), axis=1); a2 = np.abs(cr2(TU[:, 1] - TU[:, 0], TU[:, 2] - TU[:, 0])); den = np.sqrt(a2 / np.maximum(a3, 1e-12)) * SIZE; tj = WW[:, 1] + WW[:, 2]
at = np.concatenate([VV[T], NN[T], axd[T], tj[T][..., None], np.repeat(TK[:, None, None], 3, 1).astype(float), np.repeat(den[:, None, None], 3, 1)], 2); im, msk = raster(TU, T, at, SIZE); px = im[msk]
Q, Nn, Dx, hd, K, Dn = px[:, :3], px[:, 3:6], px[:, 6:9], px[:, 9], np.round(px[:, 10]).astype(int), px[:, 11]; q = (Q - HP) / HS; body = K == 0
al = (Q * Dx).sum(1)[:, None] * Dx; st = Q - al * .82                              # stretched along the limb: sinew and bark
f1 = ridge(st * 34 + fbm(Q * 12, 2)[:, None] * .8, 3); f2 = ridge(st * 95 + 4, 2); f3 = fbm(Q * 230, 3); gr = ridge(Q * 26 + fbm(Q * 20, 2)[:, None] * 1.4, 2)
crack = ss(.80, .97, 1 - np.abs(noise(st * 44 + fbm(Q * 26, 2)[:, None] * 1.2)) * 2); hgt = (f1 * .0062 + f2 * .0021 + f3 * .0012) * (1 - .45 * ss(.4, .9, hd)) - crack * .0016 * (1 - .93 * ss(.4, .8, hd))
X = q[:, 0]; face = ss(.45, .85, hd) * ss(-.12, .06, q[:, 2]); lipd = np.minimum(np.abs(q[:, 1] - yU(X)), np.abs(q[:, 1] - yL(X))) + np.maximum(0, zC(X) - .03 - q[:, 2]) * 1.5
hgt += face * .0016 * np.sin(np.minimum(lipd, .12) * 420 + noise(Q * 40) * 2.2) * np.exp(-lipd / .06)                                          # skin bunched up around the smile
pale, mid, dark = rgb(0x5c4f47), rgb(0x2f221d), rgb(0x120c0a); ext = 1 - ss(-.12, .20, Q[:, 1]); v_ = np.clip(f1 * .62 + f3 * .5 + .1, 0, 1)
col = mix(mix(np.tile(mid, (len(Q), 1)), dark, np.clip(ext * .85 + (1 - v_) * .42, 0, 1)), pale, np.clip(np.maximum(face * .86, .60 * (1 - ext)) + ss(.5, .9, v_) * .24 * (1 - ext), 0, 1)); col *= (.62 + .75 * v_)[:, None]
col = mix(col, rgb(0x5d2f2a), ss(.05, .5, fbm(Q * 16 + 8, 3)) * .30); gut = body * (Q[:, 1] < .49) * (np.abs(Q[:, 0]) < .075) * (Q[:, 2] > -.26) * (Q[:, 2] < .10); col = mix(col, rgb(0x4a0a0a), gut * .85); col = mix(col, rgb(0x0b0807), np.clip(crack * .35 * (1 - .93 * ss(.4, .8, hd)), 0, 1)); vein = ss(.90, .985, ridge(Q * 30 + 3 + fbm(Q * 30, 2)[:, None] * .9, 1)); col = mix(col, rgb(0x241c2c), vein * .55 * (1 - ext)); hgt += vein * .0011
sock = np.min([np.linalg.norm((q - (s * .053, .046, .140)) / (1, 1.05, 1.2), axis=1) for s in (-1, 1)], 0); col = mix(col, rgb(0x060404), (1 - ss(.044, .088, sock)) * body)
inm = body * (hd > .3) * (q[:, 1] < yU(X) + .002) * (q[:, 1] > yL(X) - .006) * (q[:, 2] < zC(X) - .006) * (np.abs(X) < W); col = mix(col, rgb(0x2a0506), inm * ss(.0, .05, zC(X) - q[:, 2]).clip(.55, 1)); col = mix(col, rgb(0x050101), inm * ss(.05, .13, zC(X) - q[:, 2]))
gum = np.exp(-(lipd / .019) ** 2) * (hd > .3) * body; col = mix(col, rgb(0x1c0a09), gum * .60)
drip = ss(.15, .5, noise(np.stack([q[:, 0] * 46, q[:, 1] * 3.2, q[:, 2] * 6], 1)) + .10) * ss(-.02, -.10, q[:, 1]).clip(0, 1) if False else ss(.12, .45, noise(np.stack([q[:, 0] * 46, q[:, 1] * 3.2, q[:, 2] * 6], 1))) * (1 - ss(-.24, -.03, q[:, 1])) * (hd > .4) * body; col = mix(col, rgb(0x3d0505), drip * .85)
hb = np.exp(-np.maximum(Q[:, 1] + .02, 0) / .07) * ss(.0, .4, fbm(Q * 22, 3) + .1) * (Q[:, 2] > .5); col = mix(col, rgb(0x2c0404), hb * .8 * body)
m_ = K == 1; ty = np.clip(np.minimum(np.abs(q[m_, 1] - yU(q[m_, 0])), np.abs(q[m_, 1] - yL(q[m_, 0]))) / .06, 0, 1); col[m_] = mix(mix(np.tile(rgb(0x6a3a26), (m_.sum(), 1)), rgb(0xe6dab8), ss(.0, .25, ty)), rgb(0x5a0c08), ss(.45, .8, noise(Q[m_] * 60)) * .3); hgt[m_] = f3[m_] * .0002
m_ = K == 2; col[m_] = rgb(0x17120f) * (1 + f3[m_, None]); m_ = K == 3; col[m_] = mix(np.tile(rgb(0x6d6250), (m_.sum(), 1)), rgb(0x1a1310), ss(-.2, .5, f3[m_])); hgt[(K == 2) | (K == 3)] *= .3; m_ = K == 5; col[m_] = rgb(0x0a0808) * (1 + f3[m_, None]); hgt[m_] = 0; bruise = ss(-.05, .45, noise(q * 9 + 3)) * face; col = mix(col, rgb(0x1c1315), bruise * .55 * body); nose = np.min([np.linalg.norm((q - (s * .0125, -.018, .155)) / (1, 2, 1.6), axis=1) for s in (-1, 1)], 0); col = mix(col, rgb(0x050202), (1 - ss(.009, .020, nose)) * body)
m_ = K == 4; e = Q[m_]; ec = np.where(e[:, :1] < 0, H(*E_(-1)), H(*E_(1))); dd = (e - ec); dd /= np.linalg.norm(dd, axis=1)[:, None]; an = np.arccos(np.clip(dd[:, 2], -1, 1)); ev = ss(.6, .9, ridge(dd * 4 + 2, 3)); col[m_] = mix(np.tile(rgb(0x0a0605), (m_.sum(), 1)), rgb(0x3a0806), ev * .8); col[m_] = mix(col[m_], rgb(0xd8d2be), np.exp(-(an / .17) ** 4)); col[m_] = mix(col[m_], rgb(0x020101), 1 - ss(.045, .07, an)); hgt[m_] = 0
# fresh blood: soaked round the mouth, running down the neck and chest, up both hands to the elbow, and thrown over the back
_y, _z = Q[:, 1], Q[:, 2]; run = ss(-.05, .32, noise(np.stack([Q[:, 0] * 58, _y * 4.0, _z * 9], 1)) + .35 * noise(np.stack([Q[:, 0] * 21, _y * 2.1, _z * 5], 1)))
bm = np.exp(-(lipd / .075) ** 2) * (hd > .3) * (.55 + .45 * run) * (1 - .72 * ss(-.004, .016, q[:, 1] - yU(X))); bc = ss(-.02, -.16, 0 * _y) + (1 - ss(-.30, -.02, q[:, 1])) * (hd > .15) * run
bt = ss(.18, .42, _z) * (hd < .5) * body * (_y > .16) * run * ss(-.15, .25, fbm(Q * 7 + 5, 2)); bh = (1 - ss(.10, .34, _y)) * (_z > .28) * ss(-.42, .12, fbm(Q * 15 + 2, 3)); bf = (1 - ss(.02, .13, _y)) * ss(-.15, .3, fbm(Q * 19, 3)) * .8
sp = ss(.52, .60, noise(Q * 34 + 11)) * ss(-.2, .25, fbm(Q * 5 + 9, 2)) + ss(.60, .66, noise(Q * 78 + 4)) * .9
BL = np.clip(np.maximum.reduce([bm * .80, np.clip(bc, 0, 1) * .95, bt * .9, bh, bf, sp * .85]), 0, 1); BL[(K == 4)] = 0; BL[K == 1] *= .45; BL = BL * (1 - (1 - ss(.026, .050, sock)) * body * .8); BL[K == 2] *= .5
away = np.clip((1 - np.clip(hd * 1.6, 0, 1)) * .55, 0, 1) * body; col = mix(col, col * np.array((.45, .36, .34)) + rgb(0x0a0605) * .5, away)   # the body sinks into the dark, the face does not
thick = ss(.45, .95, BL * (.7 + .5 * run)); col = mix(col, mix(np.tile(rgb(0x6e0506), (len(Q), 1)), rgb(0x2a0102), thick * .75), np.clip(BL * 1.05, 0, .96)); hgt = hgt * (1 - .45 * BL) + thick * .0007
RG = np.clip(.60 - .10 * (v_ - .5), .4, .8); lo = lambda m, v: RG * (1 - np.clip(m, 0, 1)) + v * np.clip(m, 0, 1)
RG = lo(BL * 1.1, .24); RG = lo(thick, .14); RG = lo(gum * 1.3, .12); RG = lo(inm, .38); RG = lo(drip, .15); RG = lo((1 - ss(.02, .07, sock)) * body, .20); RG[K == 1] = .13; RG[K == 2] = .30; RG[K == 3] = .55; RG[K == 4] = .03; RG[K == 5] = .30
rimg = np.zeros((SIZE, SIZE, 1)); rimg[msk] = RG[:, None]; rimg = np.repeat(dilate(rimg, msk, 6), 3, 2)
img = np.zeros((SIZE, SIZE, 3)); img[msk] = np.clip(col, 0, 1); HH = np.zeros((SIZE, SIZE)); HH[msk] = hgt; DD = np.zeros((SIZE, SIZE)); DD[msk] = Dn
me.materials.append(bpy.data.materials.new('t')); ao = bake_ao(ob, 1024, 32, .16); from PIL import ImageFilter
m0 = ao > 0; ao = dilate(np.clip(ao, 0, 1)[..., None].astype(np.float32), m0, 5)[..., 0]; ao = np.asarray(Image.fromarray((ao * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).resize((SIZE, SIZE), Image.BILINEAR)) / 255.
img = dilate(img * (.30 + .70 * ao[..., None] ** 1.2), msk, 6); os.makedirs(OUT + '/tex', exist_ok=True); fc, fn = OUT + '/tex/crawler_col.jpg', OUT + '/tex/crawler_nor.jpg'; fr = OUT + '/tex/crawler_rgh.jpg'; save_img(rimg[::2, ::2], fr, 78); save_img(img, fc, 80); save_img(normal_from_height(HH, msk, DD), fn, 66)
me.materials.clear(); me.materials.append(mat('body', fc, fn, .52, rgh=fr)); rig = armature(J, PAR); skin(ob, rig, BONES, WW)
tris = len(T); print(tris, 'tris'); bpy.ops.wm.save_as_mainfile(filepath=OUT + '/crawler.blend'); export(OUT + '/crawler.glb', OUT + '/h_crawler.js', 'crawler', {'j': {k: list(map(float, v)) for k, v in J.items()}, 'p': PAR, 'tris': tris})
