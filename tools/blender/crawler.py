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
spY = lambda z: .545 + .075 * np.exp(-((z - .22) / .30) ** 2) - .03 * np.exp(-((z + .22) / .16) ** 2)
sp = [(0, spY(z), z) for z in np.linspace(-.66, .56, 14)]
path(sp, lambda t: .040, 'core', .05); ell((0, .47, .27), (.125, .125, .25), 'core', .06); ell((0, .50, -.12), (.062, .05, .24), 'core', .06)
ell((0, .455, -.56), (.115, .072, .115), 'core', .05)
for s in (-1, 1):
    ell((s * .105, .53, -.50), (.030, .055, .085), 'core', .035); cap((s * .06, .60, .20), (s * .17, .585, .42), .024, .036, 'core', .035); ell((s * .118, .60, .30), (.055, .020, .10), 'core', .025)
    cap((s * .02, .47, .56), (s * .19, .52, .40), .014, .020, 'core', .02); ell((s * .185, .50, .385), (.062, .056, .066), 'core', .04); ell((s * .125, .43, -.575), (.066, .062, .078), 'core', .04)
    for i in range(9):
        z = .47 - i * .072; w = .152 - .010 * abs(i - 3) - .012 * max(0, i - 5); dp = .15 - .016 * max(0, i - 4); y0 = spY(z); pts = []
        for t in np.linspace(0, 1, 7): a = t * (2.75 if i < 6 else 2.05); pts.append((s * w * np.sin(a), y0 - dp + dp * np.cos(a) * .98 + .005, z - .05 * np.sin(a) + .055 * t))
        path(pts, lambda t: .0125 - .003 * t, 'core', .014)
for i, z in enumerate(np.linspace(-.62, .62, 17)):
    y = spY(z) + .036; L = .020 + .024 * np.exp(-((z - .25) / .3) ** 2); cap((0, y, z), (0, y + L, z - .022), .015, .005, 'core', .018)
# ---- neck: cords stretched over nothing ----
cap((0, .55, .50), (0, .60, .74), .058, .050, 'core', .05); cap((0, .60, .74), H(0, 0, -.10), .050, .058, 'head', .05)
for s in (-1, 1):
    cap((s * .075, .52, .50), H(s * .105, -.03, -.06), .013, .012, 'core', .014); cap((s * .022, .47, .55), H(s * .06, -.13, -.02), .012, .010, 'core', .014); cap((s * .06, .60, .46), H(s * .07, .04, -.15), .013, .012, 'core', .016)
# ---- head ----
W = .222; u2 = lambda x: np.minimum(1, np.abs(x) / W) ** 2
yU = lambda x: -.05 + .075 * u2(x); yL = lambda x: -.215 + .238 * u2(x); zC = lambda x: .235 - .165 * u2(x)
def h(kind, a, b=None, *r, **k):
    if kind == 'e': ell(H(*a), np.array(b) * HS, *r, **k)
ell(H(0, .075, -.035), np.array((.143, .150, .190)) * HS, 'head', .03); ell(H(0, .0, .02), np.array((.135, .13, .165)) * HS, 'head', .04); ell(H(0, -.005, .125), np.array((.125, .055, .100)) * HS, 'head', .03)
cap(H(-.105, .112, .130), H(.105, .112, .130), .026 * HS, .026 * HS, 'head', .025)
arc = lambda f, dy, dz, k=1.0, n=26: [H(x * k, f(x) + dy, zC(x) + dz) for x in np.linspace(-W, W, n)]
path(arc(yU, .004, 0), lambda t: .0165 * HS * (.62 + .5 * np.sin(t * np.pi)), 'head', .010)            # upper lip
path(arc(yU, .043, -.012, .98), lambda t: .0140 * HS, 'head', .016); path(arc(yU, .078, -.040, .92), lambda t: .012 * HS, 'head', .018)   # folds pushed up by the grin
for s in (-1, 1):
    ell(H(s * W * .97, yU(W) + .004, zC(W) + .002), np.array((.024, .030, .030)) * HS, 'head', .018)
    cap(H(s * (W - .01), yU(W) + .02, zC(W)), H(s * .135, .075, .115), .020 * HS, .016 * HS, 'head', .025); cap(H(s * W * .95, .02, .06), H(s * .10, .0, -.08), .050 * HS, .055 * HS, 'head', .04)
    ring = [H(s * .078 + np.cos(a) * .060, .052 + np.sin(a) * .063, .176 - abs(np.cos(a)) * .012 - s * np.cos(a) * .022) for a in np.linspace(0, 2 * np.pi, 17)]; path(ring, lambda t: .0115 * HS, 'head', .010)
    ring = [H(s * .080 + np.cos(a) * .083, .056 + np.sin(a) * .084, .150 - s * np.cos(a) * .040) for a in np.linspace(0, 2 * np.pi, 17)]; path(ring, lambda t: .0075 * HS, 'head', .012)
    ell(H(s * .150, .02, -.03), np.array((.014, .045, .035)) * HS, 'head', .015)
ell(H(0, -.12, -.01), np.array((.115, .115, .070)) * HS, 'head', .03)                  # back of the throat
# jaw: hangs from the corners of the grin
path(arc(yL, -.006, 0), lambda t: .0165 * HS * (.55 + .55 * np.sin(t * np.pi)), 'jaw', .010); path(arc(yL, -.040, -.018, .97), lambda t: .024 * HS * (.4 + .7 * np.sin(t * np.pi)), 'jaw', .022)
path(arc(yL, -.075, -.060, .85), lambda t: .020 * HS * (.4 + .7 * np.sin(t * np.pi)), 'jaw', .03); ell(H(0, -.262, .150), np.array((.055, .030, .045)) * HS, 'jaw', .03)
for s in (-1, 1): cap(H(s * W * .97, yL(W) - .015, zC(W)), H(s * .125, -.055, -.03), .024 * HS, .034 * HS, 'jaw', .03)
ell(H(0, -.215, .045), np.array((.120, .030, .110)) * HS, 'jaw', .035)
for s in (-1, 1): ell(H(s * .078, .050, .190), np.array((.050, .054, .056)) * HS, 'head', .008, '-')
for s in (-1, 1): cap(H(s * .013, .012, .235), H(s * .020, -.018, .215), .0075 * HS, .011 * HS, 'head', .008, '-')
P.append(('mouth', None, 'head', .008, '-'))
# ---- limbs ----
def limb(root, el, wr, r0, r1, r2, bones, hock=None):
    root, el, wr = map(np.array, (root, el, wr)); s = np.sign(root[0]); e = root + el; w = root + wr
    J[bones[0]] = tuple(root); J[bones[1]] = tuple(e); PAR[bones[0]] = 'core'; PAR[bones[1]] = bones[0]
    cap(root, e, r0, r1, bones[0], .03); m = root + el * .36; ell(m + (0, .010, 0), (r0 * 1.15, r0 * 1.2, r0 * 1.15), bones[0], .04); ell(e, (r1 * 1.42,) * 3, bones[1], .018); cap(e + (0, .012, -.006), e + (0, .030, -.022), r1 * .7, r1 * .25, bones[1], .012)
    last = bones[1]
    if hock is not None:
        k = root + np.array(hock); J[bones[2]] = tuple(k); PAR[bones[2]] = bones[1]; cap(e, k, r1, r2 * 1.05, bones[1], .02); ell(e + (k - e) * .3, (r1 * 1.1,) * 3, bones[1], .03); ell(k, (r2 * 1.5,) * 3, bones[2], .014); cap(k, w, r2, r2 * .8, bones[2], .014); last = bones[2]
    else:
        cap(e, w, r1, r2, bones[1], .02); ell(e + (w - e) * .28, (r1 * 1.12,) * 3, bones[1], .03); o = np.array((s * .010, .006, .004)); cap(e + o, w + o * .9, r1 * .42, r2 * .5, bones[1], .008)
    ell(w, (r2 * 1.35, r2 * 1.1, r2 * 1.35), last, .014); cl = []
    for i in range(5):                                                              # long fingers with swollen knuckles, planted like a spider
        sp_ = (i - 2) * .027; a = w + (sp_, .004, .052 + .006 * (2 - abs(i - 2))); L = (1, 1.12, 1.18, 1.08, .92)[i]; b = a + np.array((sp_ * 1.25, .040, .088 * L)); c = b + np.array((sp_ * .8, -.030, .066 * L)); d = c + np.array((sp_ * .4, -.046, .040 * L))
        d[1] = max(d[1], w[1] - .042); cap(w, a, r2 * .8, .0115, last, .016); cap(a, b, .0098, .0085, last, .007); cap(b, c, .0085, .0070, last, .006); cap(c, d, .0070, .0045, last, .005); ell(a, (.0145,) * 3, last, .007); ell(b, (.0125,) * 3, last, .006); ell(c, (.0100,) * 3, last, .005); cl.append((c, d, last))
    return cl
claws = []
for i, s in enumerate((-1, 1)):
    claws += limb((s * .2, .5, .38), (s * .24, -.17, .17), (s * .33, -.6, .5), .034, .024, .0165, (f'a{i}', f'a{i}e'))
    claws += limb((s * .13, .42, -.58), (s * .3, -.1, .12), (s * .36, -.44, -.3), .046, .030, .0185, (f'l{i}', f'l{i}e', f'l{i}f'), hock=(s * .34, -.35, -.16))

def dist(p, x):
    if p[0] == 'c':
        a, b, ra, rb = p[1]; u = b - a; t = np.clip(((x - a) @ u) / (u @ u + 1e-12), 0, 1); return np.linalg.norm(x - a - t[..., None] * u, axis=-1) - (ra + (rb - ra) * t)
    if p[0] == 'e':
        c, r = p[1]; q = (x - c) / r; n = np.linalg.norm(q, axis=-1); n2 = np.linalg.norm(q / r, axis=-1); return n * (n - 1) / (n2 + 1e-9)
    q = (x - HP) / HS; X = q[..., 0]; return np.maximum.reduce([np.abs(X) - W * .955, q[..., 1] - yU(X) + .010, yL(X) + .004 - q[..., 1], (zC(X) - .155) - q[..., 2]]) * HS
def bbox(p, pad):
    if p[0] == 'c': a, b, ra, rb = p[1]; r = max(ra, rb) + pad; return np.minimum(a, b) - r, np.maximum(a, b) + r
    if p[0] == 'e': c, r = p[1]; return c - r - pad, c + r + pad
    return H(-W, -.25, .0) - pad, H(W, .05, .27) + pad
def sm(a, b, k): h_ = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h_ * h_ * k * .25
lo = np.array([-.74, -.18, -1.08]); hi = np.array([.74, .82, 1.34]); n = np.ceil((hi - lo) / RES).astype(int); ax = [lo[i] + np.arange(n[i]) * RES for i in range(3)]; D = np.full(n, .5, np.float32)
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
for row, (cnt, dz, L0, L1) in enumerate(((40, -.004, .050, .100), (30, -.030, .035, .070), (20, -.060, .025, .050))):
    for f_, sg, bone in ((yU, -1, 'head'), (yL, 1, 'jaw')):
        for i in range(cnt):
            x = -W * .93 + (i + rr(-.25, .25)) * W * 1.86 / (cnt - 1); x = np.clip(x, -W * .94, W * .94); k = 1 - u2(x) * .62; L = rr(L0, L1) * k * (1.25 if rr(0, 1) < .14 else 1); b = np.array((x * (1 - .06 * row), f_(x) - sg * .006, zC(x) + dz)); t = b + np.array((rr(-.010, .010) - x * .05, sg * L, rr(-.012, .010) - .008)); spike(H(*b), H(*t), rr(.0048, .0070) * HS, bone, 1, (rr(-.002, .002), 0, .005))
for c, d, bone in claws: v = d - c; v = v / np.linalg.norm(v); spike(d - v * .010, d + v * .045 + np.array((0, .004, .012)), .0062, bone, 2, (0, .006, .003))
for i, z in enumerate(np.linspace(-.40, .52, 11)): spike((0, spY(z) + .05, z), (rr(-.02, .02), spY(z) + .092 + .055 * np.exp(-((z - .28) / .22) ** 2), z - .05), .0085, 'core', 3, (0, 0, .012), 4, 6)
eyes = []
for s in (-1, 1):   # bulging, lidless
    c = H(s * .078, .050, .146); r = .036 * HS; v = [c + r * np.array((np.sin(t) * np.cos(a), np.sin(t) * np.sin(a), np.cos(t))) for t in np.linspace(.001, np.pi, 9) for a in np.arange(14) * 2 * np.pi / 14]; add(v, [[i * 14 + j, (i + 1) * 14 + j, (i + 1) * 14 + (j + 1) % 14, i * 14 + (j + 1) % 14] for i in range(8) for j in range(14)], 'head', 4)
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
    s_ = 1.75 if np.linalg.norm(c - H(0, -.03, .08)) < .22 else 1.; s_ *= {0: 1, 1: .55, 2: .5, 3: .5, 4: .9}[k]; m_ = uv[li].mean(0); uv[li] = m_ + (uv[li] - m_) * s_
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
crack = ss(.80, .97, 1 - np.abs(noise(st * 44 + fbm(Q * 26, 2)[:, None] * 1.2)) * 2); hgt = (f1 * .0062 + f2 * .0021 + f3 * .0012) * (1 - .45 * ss(.4, .9, hd)) - crack * .0042
X = q[:, 0]; face = ss(.45, .85, hd) * ss(-.12, .06, q[:, 2]); lipd = np.minimum(np.abs(q[:, 1] - yU(X)), np.abs(q[:, 1] - yL(X))) + np.maximum(0, zC(X) - .03 - q[:, 2]) * 1.5
hgt += face * .0016 * np.sin(np.minimum(lipd, .12) * 300 + noise(Q * 40) * 2.2) * np.exp(-lipd / .06)                                          # skin bunched up around the smile
pale, mid, dark = rgb(0xa39a8b), rgb(0x5f5449), rgb(0x1d1815); ext = ss(.36, .02, Q[:, 1]) if False else 1 - ss(.02, .40, Q[:, 1]); v_ = np.clip(f1 * .62 + f3 * .5 + .1, 0, 1)
col = mix(mix(np.tile(mid, (len(Q), 1)), dark, np.clip(ext * .85 + (1 - v_) * .42, 0, 1)), pale, np.clip(face * .86 + ss(.5, .9, v_) * .24 * (1 - ext), 0, 1)); col *= (.62 + .75 * v_)[:, None]
col = mix(col, rgb(0x5d2f2a), ss(.05, .5, fbm(Q * 16 + 8, 3)) * .32); col = mix(col, rgb(0x0b0807), np.clip(crack * .85, 0, 1)); vein = ss(.90, .985, ridge(Q * 30 + 3 + fbm(Q * 30, 2)[:, None] * .9, 1)); col = mix(col, rgb(0x241c2c), vein * .55 * (1 - ext)); hgt += vein * .0011
sock = np.min([np.linalg.norm((q - (s * .078, .050, .175)) / (1, 1.05, 1), axis=1) for s in (-1, 1)], 0); col = mix(col, rgb(0x060404), (1 - ss(.040, .086, sock)) * body)
inm = body * (hd > .3) * (q[:, 1] < yU(X) + .002) * (q[:, 1] > yL(X) - .006) * (q[:, 2] < zC(X) - .006) * (np.abs(X) < W); col = mix(col, rgb(0x2a0506), inm * ss(.0, .05, zC(X) - q[:, 2]).clip(.55, 1)); col = mix(col, rgb(0x050101), inm * ss(.05, .13, zC(X) - q[:, 2]))
gum = np.exp(-(lipd / .013) ** 2) * (hd > .3) * body; col = mix(col, rgb(0x4a1010), gum * .62)
drip = ss(.15, .5, noise(np.stack([q[:, 0] * 46, q[:, 1] * 3.2, q[:, 2] * 6], 1)) + .10) * ss(-.02, -.10, q[:, 1]).clip(0, 1) if False else ss(.12, .45, noise(np.stack([q[:, 0] * 46, q[:, 1] * 3.2, q[:, 2] * 6], 1))) * (1 - ss(-.24, -.03, q[:, 1])) * (hd > .4) * body; col = mix(col, rgb(0x3d0505), drip * .85)
hb = np.exp(-np.maximum(Q[:, 1] + .02, 0) / .07) * ss(.0, .4, fbm(Q * 22, 3) + .1) * (Q[:, 2] > .5); col = mix(col, rgb(0x2c0404), hb * .8 * body)
m_ = K == 1; ty = np.clip(np.minimum(np.abs(q[m_, 1] - yU(q[m_, 0])), np.abs(q[m_, 1] - yL(q[m_, 0]))) / .06, 0, 1); col[m_] = mix(mix(np.tile(rgb(0x4a2a1a), (m_.sum(), 1)), rgb(0xcfc4a0), ss(.02, .55, ty)), rgb(0x5a0c08), ss(.15, .5, noise(Q[m_] * 60)) * .5); hgt[m_] = f3[m_] * .0002
m_ = K == 2; col[m_] = rgb(0x17120f) * (1 + f3[m_, None]); m_ = K == 3; col[m_] = mix(np.tile(rgb(0x6d6250), (m_.sum(), 1)), rgb(0x1a1310), ss(-.2, .5, f3[m_])); hgt[(K == 2) | (K == 3)] *= .3
m_ = K == 4; e = Q[m_]; ec = np.where(e[:, :1] < 0, H(-.078, .05, .146), H(.078, .05, .146)); dd = (e - ec); dd /= np.linalg.norm(dd, axis=1)[:, None]; an = np.arccos(np.clip(dd[:, 2], -1, 1)); ev = ss(.72, .95, ridge(dd * 5 + 2, 3)) * ss(.3, 1.1, an); col[m_] = mix(mix(np.tile(rgb(0xc9c2a6), (m_.sum(), 1)), rgb(0x7a1510), ev * .8), rgb(0x6f6a50), np.exp(-((an - .30) / .07) ** 2) * .8); col[m_] = mix(col[m_], rgb(0x040404), 1 - ss(.10, .16, an)); hgt[m_] = 0
img = np.zeros((SIZE, SIZE, 3)); img[msk] = np.clip(col, 0, 1); HH = np.zeros((SIZE, SIZE)); HH[msk] = hgt; DD = np.zeros((SIZE, SIZE)); DD[msk] = Dn
me.materials.append(bpy.data.materials.new('t')); ao = bake_ao(ob, 1024, 32, .16); from PIL import ImageFilter
m0 = ao > 0; ao = dilate(np.clip(ao, 0, 1)[..., None].astype(np.float32), m0, 5)[..., 0]; ao = np.asarray(Image.fromarray((ao * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).resize((SIZE, SIZE), Image.BILINEAR)) / 255.
img = dilate(img * (.30 + .70 * ao[..., None] ** 1.2), msk, 6); os.makedirs(OUT + '/tex', exist_ok=True); fc, fn = OUT + '/tex/crawler_col.jpg', OUT + '/tex/crawler_nor.jpg'; save_img(img, fc, 80); save_img(normal_from_height(HH, msk, DD), fn, 66)
me.materials.clear(); me.materials.append(mat('body', fc, fn, .52)); rig = armature(J, PAR); skin(ob, rig, BONES, WW)
tris = len(T); print(tris, 'tris'); bpy.ops.wm.save_as_mainfile(filepath=OUT + '/crawler.blend'); export(OUT + '/crawler.glb', OUT + '/h_crawler.js', 'crawler', {'j': {k: list(map(float, v)) for k, v in J.items()}, 'p': PAR, 'tris': tris})
