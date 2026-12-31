"""The workshop for the monsters of the different places. Every one of them hangs on the same bones as The Long One, so he can do
everything the old one can: walk, hunt, punch through walls, kill. Only the body is new. Original designs, made from nothing but code.
A monster file does: from monster_lib import *; M = Monster('name', ...); M.part(...); ...; M.finish(out)"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
from skimage.measure import marching_cubes
from PIL import ImageFilter
A = lambda *p: np.array(p, float)
lerp = lambda a, b, t: a + (b - a) * t
NN_ = 10
def unit(v): v = np.asarray(v, float); return v / (np.linalg.norm(v) + 1e-12)

class Sculpt:
    """a lump of clay: capsules, ellipsoids and rounded boxes melted together"""
    def __init__(s): s.P = []
    def cap(s, a, b, ra, rb, bone, k=.02, op='+'): s.P.append(('c', (A(*a), A(*b), ra, rb), bone, k, op)); return s
    def ell(s, c, r, bone, k=.03, op='+', R=None): s.P.append(('e', (A(*c), A(*r), R), bone, k, op)); return s
    def box(s, c, h, r, bone, k=.02, op='+', R=None): s.P.append(('b', (A(*c), A(*h), r, R), bone, k, op)); return s
    def fun(s, f, lo, hi, bone, k=.006, op='-'): s.P.append(('f', (f, A(*lo), A(*hi)), bone, k, op)); return s
    def path(s, pts, rad, bone, k=.02, op='+'):
        n = len(pts) - 1; b = bone if callable(bone) else (lambda t: bone)
        for i in range(n): s.cap(pts[i], pts[i + 1], rad(i / n), rad((i + 1) / n), b((i + .5) / n), k, op)
        return s
def dist(p, x):
    q = p[1]
    if p[0] == 'c':
        a, b, ra, rb = q; u = b - a; t = np.clip(((x - a) @ u) / (u @ u + 1e-12), 0, 1); return np.linalg.norm(x - a - t[..., None] * u, axis=-1) - (ra + (rb - ra) * t)
    if p[0] == 'e':
        c, r, R = q; d = x - c; d = d @ R if R is not None else d; d = d / r; n = np.linalg.norm(d, axis=-1); n2 = np.linalg.norm(d / r, axis=-1); return n * (n - 1) / (n2 + 1e-9)
    if p[0] == 'b':
        c, h, r, R = q; d = x - c; d = np.abs(d @ R if R is not None else d) - (h - r); return np.linalg.norm(np.maximum(d, 0), axis=-1) + np.minimum(d.max(-1), 0) - r
    return q[0](x)
def bbox(p, pad):
    q = p[1]
    if p[0] == 'c': r = max(q[2], q[3]) + pad; return np.minimum(q[0], q[1]) - r, np.maximum(q[0], q[1]) + r
    if p[0] == 'e': r = q[1] if q[2] is None else np.full(3, max(q[1])); return q[0] - r - pad, q[0] + r + pad
    if p[0] == 'b': r = q[1] if q[3] is None else np.full(3, np.linalg.norm(q[1])); return q[0] - r - pad, q[0] + r + pad
    return q[1], q[2]
def sm(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def rotm(ax, ay, az):
    c, s = np.cos, np.sin; X = np.array([[1, 0, 0], [0, c(ax), -s(ax)], [0, s(ax), c(ax)]]); Y = np.array([[c(ay), 0, s(ay)], [0, 1, 0], [-s(ay), 0, c(ay)]]); Z = np.array([[c(az), -s(az), 0], [s(az), c(az), 0], [0, 0, 1]]); return Z @ Y @ X

class Monster:
    def __init__(M, name, seed=5, shoulder=.236, shy=1.765, hip=1.24, upper=.42, fore=.42, out=.10, hand=.10, neck=.16, hp=(0, .30, .02), eye=((-.04, .02, .07), (.04, .02, .07)), fl=1., spread=9., size=2048):
        """upper, fore: arm lengths (one number, or one for each arm); out: how far the elbow stands off; neck: how long; hp: the middle of the head above the root of the neck; fl: finger length"""
        M.name = name; M.rs = np.random.RandomState(seed); M.rr = lambda a, b: M.rs.uniform(a, b); M.SIZE = size; M.fl = fl; M.spread = spread
        J = M.J = {}; PAR = M.PAR = {}
        def jn(n, p, q): J[n] = A(*q); PAR[n] = p
        k = hip / 1.24; NB = M.NB = A(0, shy + .045, -.02); NT = M.NT = NB + A(0, neck, 0); HP = M.HP = NB + A(*hp)
        jn('hip', None, (0, hip, 0)); jn('chest', 'hip', (0, hip + .22, -.01)); jn('head', f'n{NN_-1}', HP); jn('jaw', 'head', HP + A(0, -.055, 0))
        for i in range(NN_): jn(f'n{i}', f'n{i-1}' if i else 'chest', NB + (NT - NB) * i / NN_)
        M.SH, M.EL, M.WR, M.KN, M.LH, M.LK, M.LA = [], [], [], [], [], [], []
        pr = lambda q, i: q[i] if isinstance(q, (tuple, list)) else q
        for i, s in enumerate((-1, 1)):
            up_, fo_ = pr(upper, i), pr(fore, i); sh = A(s * shoulder, shy, -.01); el = sh + unit(A(s * out, -up_, -.02)) * up_; wr = el + unit(A(s * .03, -fo_, .03)) * fo_; kn = wr + A(0, -hand, .008); lh, lk, la = A(s * .092, hip - .04, 0), A(s * .112, .05 + (hip - .09) * .505, .03), A(s * .118, .05, -.01)
            for L, v in zip((M.SH, M.EL, M.WR, M.KN, M.LH, M.LK, M.LA), (sh, el, wr, kn, lh, lk, la)): L.append(v)
            for n, p, v in ((f'a{i}', 'chest', sh), (f'a{i}e', f'a{i}', el), (f'a{i}h', f'a{i}e', wr), (f'a{i}f', f'a{i}h', kn), (f'l{i}', 'hip', lh), (f'l{i}e', f'l{i}', lk), (f'l{i}h', f'l{i}e', la)): jn(n, p, v)
            jn(f'e{i}', 'head', HP + A(*eye[i])); M.eye = eye
            for f in range(5):
                q = M.finger(i, f)
                for m, b in enumerate('abc'): jn(f'g{i}{f}{b}', f'a{i}h' if m == 0 else f'g{i}{f}{"abc"[m-1]}', q[m])
            jn(f'rb{i}', 'chest', (s * .012, shy - .125, -.07)); jn(f'sc{i}', 'chest', (s * .06, shy - .005, -.075)); jn(f'cl{i}', 'chest', (s * .018, shy + .035, .046))
            jn(f'mb{i}', f'a{i}', lerp(sh, el, .42)); jn(f'mt{i}', f'a{i}', lerp(sh, el, .40)); jn(f'mf{i}', f'a{i}e', lerp(el, wr, .2)); jn(f'mq{i}', f'l{i}', lerp(lh, lk, .26)); jn(f'mc{i}', f'l{i}e', lerp(lk, la, .22))
            jn(f'to{i}', f'l{i}h', la + A(s * .004, -.028, .108)); jn(f'bw{i}', 'head', HP + A(s * .036, .062, .08)); jn(f'ck{i}', 'head', HP + A(s * .06, -.02, .066))
        jn('bly', 'hip', (0, hip + .14, -.02)); jn('bell', 'chest', (0, shy + .035, .082))
        for i, x in enumerate((-.16, 0, .16)): jn(f'k{i}', 'hip', (x, hip + .02, -.05 if i == 1 else 0)); jn(f'k{i}b', f'k{i}', (x * 1.2, hip - .42, -.08 if i == 1 else 0))        # tails of a coat: they swing by themselves
        for i in range(6): a = i * np.pi / 3; jn(f'sc_{i}', 'chest', NB + A(np.sin(a) * .07, .03, np.cos(a) * .07))        # a collar in six parts
        for i in range(2): jn(f'sa_{i}', f'a{i}e', lerp(M.EL[i], M.WR[i], .6)); jn(f'sl_{i}', f'l{i}e', M.LA[i] + A(0, .13, 0)); jn(f'sw_{i}', 'hip', (-.08 + .16 * i, hip + .12, .05))
        jn('sh_', 'head', HP + A(0, .17, -.01)); M.BONES = list(J); M.VV, M.FF, M.WW, M.KK, M.UV2, M.nv = [], [], [], [], [], 0; M.mats = []; M.H = {'v': [], 'f': [], 'w': [], 'uv': [], 'n': 0}; M.sc = []; M.dirs = []
    def finger(M, i, f):
        s = (-1, 1)[i]; kn, wr = M.KN[i], M.WR[i]; k = M.fl
        if f == 4: t0 = lerp(wr, kn, .3) + A(-s * .036, 0, .006); t1 = t0 + A(-s * .046, -.085, .066) * k; t2 = t1 + A(-s * .004, -.10, .062) * k; return t0, t1, t2, t2 + A(.006, -.07, .012) * k
        x = (f - 1.5) * .025; c0 = kn + A(x * 1.2, .006 - abs(f - 1.4) * .008, .002); L = (.9, 1.08, 1., .82)[f] * k; d = unit(A(x * M.spread + s * .2, -1, .06)); c1 = c0 + d * .2 * L; c2 = c1 + (d + A(-x * 4, 0, .1)) * .172 * L; return c0, c1, c2, c2 + (d + A(-x * 7, 0, .24)) * .112 * L
    def w(M, *a): return np.array([sum(b for n, b in a if n == B) for B in M.BONES], float)
    def raw(M, v, f, w, mat, sc=1.):
        """a finished mesh: vertices, faces, weights per vertex (or one bone name), the material it is made of, how much of the picture it gets"""
        v = np.asarray(v, float); w = np.tile(M.w((w, 1)), (len(v), 1)) if isinstance(w, str) else np.asarray(w, float); M.VV.append(v); M.FF.extend([[i + M.nv for i in q] for q in f]); M.WW.append(w); M.nv += len(v)
        if mat not in M.mats: M.mats.append(mat)
        M.KK.extend([M.mats.index(mat)] * len(f)); M.sc.extend([sc] * len(f))
    def part(M, S, mat, tris=8000, res=.0052, soft=.022, disp=None, sc=1., wfix=None, smooth=2):
        """clay to mesh. disp(V, N): how far the cloth is pushed out; wfix(V, W): last word about the weights"""
        lo = np.min([bbox(p, .03)[0] for p in S.P if p[4] == '+'], 0); hi = np.max([bbox(p, .03)[1] for p in S.P if p[4] == '+'], 0); n = np.ceil((hi - lo) / res).astype(int) + 1; ax = [lo[i] + np.arange(n[i]) * res for i in range(3)]; D = np.full(n, .5, np.float32)
        for op in '+-':
            for p in S.P:
                if p[4] != op: continue
                a, b = bbox(p, p[3] + .025); i0 = np.clip(((a - lo) / res).astype(int), 0, n - 1); i1 = np.clip(((b - lo) / res).astype(int) + 2, 1, n)
                if (i1 <= i0).any(): continue
                sl = tuple(slice(i0[k], i1[k]) for k in range(3)); G = np.stack(np.meshgrid(*[ax[k][sl[k]] for k in range(3)], indexing='ij'), -1); d = dist(p, G).astype(np.float32); D[sl] = -sm(-D[sl], d, p[3]) if op == '-' else sm(D[sl], d, p[3])
        V, F, _, _ = marching_cubes(D, 0, spacing=(res,) * 3); V = V + lo; F = F[:, ::-1]; reset(); ob = mesh_obj('c', V, F); only(ob)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
        m = ob.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = smooth; bpy.ops.object.modifier_apply(modifier='s')
        if disp:
            me = ob.data; v = b2y(np.array([q.co[:] for q in me.vertices])); nn = b2y(np.array([q.normal[:] for q in me.vertices])); v = v + nn * np.asarray(disp(v, nn))[:, None]; me.vertices.foreach_set('co', y2b(v).ravel()); me.update()
        m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / len(ob.data.polygons)); bpy.ops.object.modifier_apply(modifier='d')
        V = b2y(np.array([v.co[:] for v in ob.data.vertices])); F = [list(p.vertices) for p in ob.data.polygons]; dm = np.full((len(V), len(M.BONES)), 1.)
        for p in S.P:
            if p[4] == '+': k = M.BONES.index(p[2]); dm[:, k] = np.minimum(dm[:, k], dist(p, V))
            if p[0] == 'c' and p[4] == '+' and np.linalg.norm(p[1][1] - p[1][0]) > .05: M.dirs.append(p)
        W = np.exp(-np.minimum(60, (dm - dm.min(1)[:, None]) / soft)); W /= W.sum(1)[:, None]
        if wfix: W = wfix(V, W)
        M.raw(V, F, W, mat, sc); print(mat, len(F), 'faces')
    def tube(M, pts, r, w, mat, sd=8, closed=False, sc=1., rough=0., flat=1., caps=True):
        """r: a number or f(t); w: a bone name or f(point, t) -> weights; flat: how much it is squashed"""
        pts = np.array(pts, float); n = len(pts); v = []; f = []; W = []; R = r if callable(r) else (lambda t: r); u = None
        for i in range(n):
            t = i / max(1, n - 1); d = unit(pts[(i + 1) % n if closed else min(i + 1, n - 1)] - pts[(i - 1) % n if closed else max(i - 1, 0)])
            u = unit(np.cross(d, (0, .2, 1) if abs(d[2]) < .9 else (1, 0, 0))) if u is None else unit(u - d * (u @ d)); q = np.cross(d, u)
            for a in np.arange(sd) * 2 * np.pi / sd: v.append(pts[i] + (u * np.cos(a) + q * np.sin(a) * flat) * R(t) * (1 + (M.rr(-rough, rough) if rough else 0)))
            W += [w(pts[i], t)] * sd if callable(w) else []
            if i or closed: j0 = ((i - 1) % n) * sd; f += [[j0 + j, j0 + (j + 1) % sd, i * sd + (j + 1) % sd, i * sd + j] for j in range(sd)]
        if caps and not closed: f += [list(range(sd))[::-1], [(n - 1) * sd + j for j in range(sd)]]
        M.raw(v, f, W if callable(w) else w, mat, sc)
    def spike(M, base, tip, r, bone, mat, bend=(0, 0, 0), seg=4, sd=5, pw=.75, end=0., sc=1.):
        base, tip, bend = map(lambda q: np.array(q, float), (base, tip, bend)); d = tip - base; L = np.linalg.norm(d); d = d / L; u = unit(np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0))); q = np.cross(d, u); v = []; f = []
        for i in range(seg): t = i / seg; c = base + d * L * t + bend * np.sin(t * np.pi); v += [c + (u * np.cos(a) + q * np.sin(a)) * r * (end + (1 - end) * (1 - t) ** pw) for a in np.arange(sd) * 2 * np.pi / sd]
        v.append(tip)
        for i in range(seg - 1): f += [[i * sd + j, i * sd + (j + 1) % sd, (i + 1) * sd + (j + 1) % sd, (i + 1) * sd + j] for j in range(sd)]
        f += [[(seg - 1) * sd + j, (seg - 1) * sd + (j + 1) % sd, seg * sd] for j in range(sd)]; M.raw(v, f, bone, mat, sc)
    def lathe(M, prof, c, R, bone, mat, sd=20, sc=1., zs=1.):
        """a turned shape round its own y axis: buttons, bells, helmets"""
        R = np.eye(3) if R is None else R; v = [A(*c) + R @ A(r * np.cos(a), y, r * np.sin(a) * zs) for r, y in prof for a in np.arange(sd) * 2 * np.pi / sd]; f = [[i * sd + j, (i + 1) * sd + j, (i + 1) * sd + (j + 1) % sd, i * sd + (j + 1) % sd] for i in range(len(prof) - 1) for j in range(sd)]; M.raw(v, f, bone, mat, sc)
    def sheet(M, P, w, mat, cut=None, th=.0022, sc=.6, closed=False):
        """cloth: a grid of points P[row][col], both sides; cut(row, col) -> True leaves a hole; w(point, row, col) -> weights"""
        P = np.asarray(P, float); R, C = P.shape[:2]; du = np.gradient(P, axis=1) if not closed else (np.roll(P, -1, 1) - np.roll(P, 1, 1)); dv = np.gradient(P, axis=0); N = np.cross(dv, du); N /= np.linalg.norm(N, axis=-1)[..., None] + 1e-9; W = [w(P[i, c], i, c) for i in range(R) for c in range(C)]
        for sg in (1, -1):
            f = []
            for i in range(R - 1):
                for c in range(C if closed else C - 1):
                    if cut and cut(i, c): continue
                    q = [i * C + c, i * C + (c + 1) % C, (i + 1) * C + (c + 1) % C, (i + 1) * C + c]; f.append(q if sg > 0 else q[::-1])
            M.raw((P - N * th * sg).reshape(-1, 3), f, W, mat, sc)
    def neck_tube(M, r, mat, y0=-.03, y1=.03, sd=14, sc=1., rows=26, cz=0., wob=0.):
        """the neck: it can stretch to eight times its length, bone by bone"""
        NB, NT = M.NB, M.NT; v = []; f = []; W = []; L = NT[1] - NB[1]
        for i in range(rows):
            t = i / (rows - 1); y = lerp(NB[1] + y0, NT[1] + y1, t); u = np.clip((y - NB[1]) / L * NN_ - .5, 0, NN_ - 1); a = int(u); b = min(a + 1, NN_ - 1); wt = M.w((f'n{a}', 1 - (u - a)), (f'n{b}', u - a)); rad = r(t) if callable(r) else r
            for j in range(sd): an = j / sd * 2 * np.pi; k = rad * (1 + wob * np.sin(an * 5 + i * .3)); v.append(A(np.cos(an) * k, y, NB[2] + cz + np.sin(an) * k)); W.append(wt)
            if i: f += [[(i - 1) * sd + j, i * sd + j, i * sd + (j + 1) % sd, (i - 1) * sd + (j + 1) % sd] for j in range(sd)]
        M.raw(v, f, W, mat, sc)
    def hair(M, base, tip, r, w, bend=(0, 0, 0), u=None, seg=1, w2=None):
        """one straw or one strand, on its own little picture"""
        H = M.H; base, tip, bend = map(lambda q: np.array(q, float), (base, tip, bend)); d = unit(tip - base); seg = 2 if np.linalg.norm(tip - base) > .13 else seg; s = unit(np.cross(d, M.rs.normal(size=3))); q = np.cross(d, s); u = M.rr(0, 1) if u is None else u; w = M.w((w, 1)) if isinstance(w, str) else w; w2 = w if w2 is None else M.w((w2, 1)) if isinstance(w2, str) else w2; o = H['n']
        for i in range(seg + 1):
            t = i / seg; c = base + (tip - base) * t + bend * np.sin(t * np.pi * .8); k = r * (1 - .72 * t)
            for j in range(3): a = j * 2.094; H['v'].append(c + (s * np.cos(a) + q * np.sin(a)) * k); H['w'].append(w * (1 - t) + w2 * t)
        for i in range(seg):
            for j in range(3): a, b = o + i * 3 + j, o + i * 3 + (j + 1) % 3; H['f'].append([a, b, b + 3, a + 3]); H['uv'] += [(u + j * .012, i / seg), (u + j * .012 + .012, i / seg), (u + j * .012 + .012, (i + 1) / seg), (u + j * .012, (i + 1) / seg)]
        H['f'].append([o + seg * 3 + j for j in range(3)]); H['uv'] += [(u, 1), (u + .01, 1), (u + .01, .99)]; H['n'] += (seg + 1) * 3
    def finish(M, OUT, paint, hairtex=None, q=80, ao=.12):
        """unwrap, paint, bake the shadows in the folds, hang it on the bones, write the file. paint: {material: f(c) -> colour, height, roughness}"""
        SIZE = M.SIZE; VV = np.concatenate(M.VV); WW = np.concatenate(M.WW); WW = np.nan_to_num(WW); WW /= WW.sum(1)[:, None] + 1e-12; WW[WW < .02] = 0; bad = WW.sum(1) < .01; WW[bad, 1] = 1; print('no bone:', bad.sum()); WW /= WW.sum(1)[:, None]; KK = np.array(M.KK); FF = M.FF; sc = np.array(M.sc); reset(); ob = mesh_obj(M.name, VV, FF); only(ob); me = ob.data; assert len(me.polygons) == len(FF), (len(me.polygons), len(FF))
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.05, island_margin=0., scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
        uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); ls = [p.loop_start for p in me.polygons]; par = list(range(len(FF)))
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
        for ids in isl.values(): li = np.concatenate([np.arange(ls[i], ls[i] + len(FF[i])) for i in ids]); m_ = uv[li].mean(0); uv[li] = m_ + (uv[li] - m_) * sc[ids[0]]
        me.uv_layers[0].data.foreach_set('uv', uv.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin=.0016); bpy.ops.object.mode_set(mode='OBJECT')
        u_ = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', u_); uv = u_.reshape(-1, 2)
        axd = np.zeros((len(VV), 3)); axd[:, 1] = 1e-3
        for p in M.dirs: d = unit(p[1][1] - p[1][0]); d = d if d @ A(.2, 1, .3) > 0 else -d; axd += np.exp(-np.maximum(dist(p, VV), 0) / .012)[:, None] * d
        axd /= np.linalg.norm(axd, axis=1)[:, None]; NN = np.zeros_like(VV); T, TU, TK = [], [], []
        for i, f in enumerate(FF):
            NN[f] += np.cross(VV[f[1]] - VV[f[0]], VV[f[2]] - VV[f[0]])
            for a in range(1, len(f) - 1): T.append([f[0], f[a], f[a + 1]]); TU.append([uv[ls[i]], uv[ls[i] + a], uv[ls[i] + a + 1]]); TK.append(KK[i])
        NN /= np.linalg.norm(NN, axis=1)[:, None] + 1e-12; T, TU, TK = map(np.array, (T, TU, TK)); cr = lambda a, b: a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
        a3 = np.linalg.norm(np.cross(VV[T[:, 1]] - VV[T[:, 0]], VV[T[:, 2]] - VV[T[:, 0]]), axis=1); a2 = np.abs(cr(TU[:, 1] - TU[:, 0], TU[:, 2] - TU[:, 0])); den = np.sqrt(a2 / np.maximum(a3, 1e-12)) * SIZE
        im, msk = raster(TU, T, np.concatenate([VV[T], NN[T], axd[T], np.repeat(TK[:, None, None], 3, 1).astype(float), np.repeat(den[:, None, None], 3, 1)], 2), SIZE); px = im[msk]; K = np.round(px[:, 9]).astype(int); col = np.zeros((len(px), 3)); hgt = np.zeros(len(px)); rgh = np.full(len(px), .8)
        for i, m in enumerate(M.mats):
            s = K == i
            if not s.any(): continue
            c = type('C', (), {})(); c.Q = px[s, :3]; c.N = px[s, 3:6]; c.D = px[s, 6:9]; c.q = c.Q - M.HP; c.n = s.sum(); c.al = (c.Q * c.D).sum(1); c.st = c.Q - (c.al[:, None] * c.D) * .85; c.tile = lambda h, n=c.n: np.tile(rgb(h), (n, 1)); a, b, d = paint[m](c); col[s] = a; hgt[s] = b; rgh[s] = d
        img = np.zeros((SIZE, SIZE, 3)); img[msk] = np.clip(col, 0, 1); rimg = np.zeros((SIZE, SIZE, 1)); rimg[msk] = rgh[:, None]; HH = np.zeros((SIZE, SIZE)); HH[msk] = hgt; DD = np.zeros((SIZE, SIZE)); DD[msk] = px[:, 10]
        me.materials.append(bpy.data.materials.new('t')); o = bake_ao(ob, 1024, 24, ao); m0 = o > 0; o = dilate(np.clip(o, 0, 1)[..., None].astype(np.float32), m0, 5)[..., 0]; o = np.asarray(Image.fromarray((o * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).resize((SIZE, SIZE), Image.BILINEAR)) / 255.
        img = dilate(img * (.26 + .74 * o[..., None] ** 1.3), msk, 6); os.makedirs(OUT + '/tex', exist_ok=True); F = [OUT + '/tex/%s_%s.jpg' % (M.name, k) for k in ('col', 'nor', 'rgh')]; save_img(np.repeat(dilate(rimg, msk, 6), 3, 2)[::2, ::2], F[2], 74); save_img(img, F[0], q); save_img(normal_from_height(HH, msk, DD), F[1], 64)
        me.materials.clear(); me.materials.append(mat('body', F[0], F[1], .6, rgh=F[2])); obs = [(ob, WW)]; H = M.H; tr = len(T)
        if H['f']:
            f = OUT + '/tex/%s_hair.jpg' % M.name; save_img(hairtex, f, 82); h = mesh_obj('straw', np.array(H['v']), H['f']); h.data.uv_layers.new(name='UVMap'); assert len(h.data.polygons) == len(H['f']); h.data.uv_layers[0].data.foreach_set('uv', np.array(H['uv'], np.float32).ravel()); h.data.materials.append(mat('straw', f, None, .72)); obs.append((h, np.array(H['w']))); tr += sum(len(q) - 2 for q in H['f'])
        rig = armature({k: tuple(map(float, v)) for k, v in M.J.items()}, M.PAR); [skin(a, rig, M.BONES, b) for a, b in obs]
        print(M.name, tr, 'tris', len(M.BONES), 'bones'); bpy.ops.wm.save_as_mainfile(filepath=OUT + '/%s.blend' % M.name); export(OUT + '/%s.glb' % M.name, OUT + '/h_%s.js' % M.name, M.name, {'j': {k: list(map(float, v)) for k, v in M.J.items()}, 'p': M.PAR, 'tris': tr})

# ---------- what things are made of ----------
def weave(c, f=760., z=False):
    """threads over and under each other"""
    x = (c.Q[:, 0] if z is False else c.Q[:, 2]) * f + noise(c.Q * 30) * 2; y = c.Q[:, 1] * f + noise(c.Q * 26 + 7) * 2; a, b = np.sin(x), np.sin(y); return np.where(np.sin(x * .5) * np.sin(y * .5) > 0, np.abs(a), np.abs(b)) ** .7
def cloth(base, dirt=0x15110e, d=.8, f=900., rough=.92, fold=.0008, light=None, seed=0.):
    """plain dirty cloth"""
    def go(c):
        w = weave(c, f, None); m = fbm(c.Q * 8 + 2 + seed, 4); col = mix(c.tile(base), rgb(dirt), ss(-.25, .4, m) * d)
        if light is not None: col = mix(col, rgb(light), ss(.0, .5, fbm(c.Q * 5 + 30 + seed, 3)) * .5)
        return col * (.80 + .28 * w)[:, None], w * .00035 + fbm(c.Q * 60, 3) * fold, np.full(c.n, rough)
    return go
def skin_(pale, mid, dark, blood=0., rough=.55, seed=0.):
    def go(c):
        st = c.st; f1 = ridge(st * 44 + fbm(c.Q * 14, 2)[:, None] * .7, 3); f3 = fbm(c.Q * 240, 3); v = np.clip(f1 * .5 + f3 * .5 + .25, 0, 1); col = mix(mix(c.tile(mid), rgb(pale), np.clip(.25 + .75 * v, 0, 1)), rgb(dark), ss(-.05, .4, fbm(c.Q * 7 + 3 + seed, 4)) * .8)
        ve = ss(.90, .985, ridge(c.Q * 17 + 3 + seed + fbm(c.Q * 18, 2)[:, None] * 1.1, 1)) * ss(-.2, .2, fbm(c.Q * 5 + 1, 2)); col = mix(col, rgb(0x3c3550), ve * .5); return col, f1 * .0014 + f3 * .0006 + ve * .0006, np.clip(rough - .1 * (v - .5), .2, .95)
    return go
def bloody(f, mask, dark=.7):
    """the same thing with blood on it. mask(c) -> 0..1"""
    def go(c):
        col, h, r = f(c); y = c.Q[:, 1]; run = ss(-.05, .30, noise(np.stack([c.Q[:, 0] * 70, y * 3.4, c.Q[:, 2] * 40], 1)) + .35 * noise(np.stack([c.Q[:, 0] * 25, y * 1.7, c.Q[:, 2] * 14], 1))); b = np.clip(mask(c) * (.45 + .75 * run), 0, 1); t = ss(.45, .95, b); return mix(col, mix(c.tile(0x5e0506), rgb(0x220102), t * dark), np.clip(b * 1.05, 0, .96)), h * (1 - .4 * b) + t * .0006, r * (1 - b) + .22 * b
    return go
def metal(base, rust, amt=.5, rough=.35, seed=0.):
    def go(c):
        m = fbm(c.Q * 16 + seed, 4); r = ss(-.3 + .5 * (1 - amt), .25 + .5 * (1 - amt), m); g = noise(c.Q * 160); col = mix(mix(c.tile(base), rgb(rust), r), np.array(rgb(rust)) * .35, ss(.1, .5, fbm(c.Q * 34 + 9, 3)) * r * .8); return col * (1 + .25 * g)[:, None], r * .0009 + g * .0003 * r, rough + (.9 - rough) * r * .8
    return go
def flat(col, rough=.3, amp=.15):
    def go(c): g = fbm(c.Q * 50, 2); return c.tile(col) * (1 + amp * g)[:, None], g * .0001, np.full(c.n, rough)
    return go
def strands(pal, n=256, seed=3):
    """the picture for straw or hair: streaks from root (bottom) to tip"""
    rs = np.random.RandomState(seed); im = np.zeros((n, n, 3)); p = np.array([rgb(h) for h in pal]); i = 0
    while i < n: k = rs.randint(3, 9); im[:, i:i + k] = p[rs.randint(len(p))] * rs.uniform(.65, 1.15); i += k
    y = np.linspace(0, 1, n)[:, None, None]; im = im * (.42 + .62 * np.minimum(1, y * 2.2)) * (.9 + .2 * rs.uniform(size=(n, n, 1))); return np.clip(im, 0, 1)
