"""Builds the humans of The Crawler. Base anatomy: MakeHuman base mesh + targets (CC0).
   python people.py <makehuman/data folder> <out folder> [voss|player|tom ...]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
MH, OUT = sys.argv[1], sys.argv[2]; WHO = sys.argv[3:] or ['voss', 'player', 'tom']
SIZE = 2048
BV, BUV, BG = [], [], {}
g = None
for l in open(MH + '/3dobjs/base.obj'):
    s = l.split()
    if not s: continue
    if s[0] == 'v': BV.append([float(x) for x in s[1:4]])
    elif s[0] == 'vt': BUV.append([float(x) for x in s[1:3]])
    elif s[0] == 'g': g = s[1]
    elif s[0] == 'f': BG.setdefault(g, []).append([tuple(int(q or 1) - 1 for q in (t.split('/') + ['1'])[:2]) for t in s[1:]])
BV = np.array(BV); BUV = np.array(BUV)
def target(name):
    d = np.zeros_like(BV)
    for l in open(MH + '/targets/' + name + '.target'):
        s = l.split()
        if len(s) == 4 and not l.startswith('#'): d[int(s[0])] = [float(x) for x in s[1:]]
    return d
def mask(*names):
    m = np.zeros(len(BV))
    for n in names: q = np.linalg.norm(target(n), axis=1); m = np.maximum(m, q / (q[:13380].max() + 1e-9))
    return m
MW = json.load(open(MH + '/rigs/default_weights.mhw'))['weights']

def joint(V, n): return V[sorted({q[0] for f in BG['joint-' + n] for q in f})].mean(0)

CFG = {
 'voss': dict(h=1.80, tg={'asym/asym-nose-2-l': .8, 'asym/asym-eye-3-r': .6, 'asym/asym-mouth-1-l': .9, 'asym/asym-jaw-2-r': .8, 'asym/asym-brown-1-l': .7, 'asym/asym-cheek-1-r': .6, 'asym/asymm-trunk-1-l': .5, 'macrodetails/caucasian-male-old': 1, 'macrodetails/universal-male-old-averagemuscle-averageweight': 1, 'nose/nose-hump-incr': .8, 'nose/nose-scale-vert-incr': .5, 'nose/nose-volume-incr': .5, 'cheek/l-cheek-bones-incr': .9, 'cheek/r-cheek-bones-incr': .9, 'head/head-fat-decr': .7, 'head/head-age-incr': .6, 'chin/chin-prominent-incr': .5, 'expression/units/caucasian/eyebrows-left-down': .7, 'expression/units/caucasian/eyebrows-right-down': .7, 'eyes/l-eye-scale-decr': .15, 'eyes/r-eye-scale-decr': .15},
     skin=0xb98d74, old=1, coat=0x3b3226, trou=0x26262a, long=1, cap=1, hair=0x77736b, beard=.030, hairlen=.022, bald=0, eye=(.55, .75, .8), grip='RL', gloves=0),
 'player': dict(h=1.78, tg={'asym/asym-nose-1-r': .55, 'asym/asym-eye-1-l': .6, 'asym/asym-mouth-2-r': .5, 'asym/asym-jaw-1-l': .6, 'asym/asym-brown-2-r': .6, 'asym/asym-ear-1-l': .5, 'asym/asymm-trunk-1-r': .35, 'eyes/r-eye-height2-decr': .25, 'cheek/l-cheek-volume-decr': .5, 'cheek/r-cheek-volume-decr': .6, 'cheek/l-cheek-bones-incr': .35, 'cheek/r-cheek-bones-incr': .3, 'nose/nose-hump-incr': .35, 'chin/chin-prominent-incr': .25, 'macrodetails/caucasian-male-young': .75, 'macrodetails/caucasian-male-old': .25, 'macrodetails/universal-male-young-averagemuscle-averageweight': .75, 'macrodetails/universal-male-old-averagemuscle-averageweight': .25, 'nose/nose-scale-vert-incr': .2},
     skin=0xc79a80, old=.25, coat=0x232a36, trou=0x1d1f25, long=0, cap=0, hair=0x3a281a, beard=.0125, stubble=1, hairlen=.024, bald=0, eye=(.6, .45, .3), grip='R', gloves=0),
 'tom': dict(h=1.74, tg={'asym/asym-nose-4-r': .8, 'asym/asym-eye-5-l': .7, 'asym/asym-mouth-1-r': .7, 'asym/asym-jaw-3-l': .8, 'asym/asym-cheek-2-l': .8, 'asym/asym-temple-1-r': .6, 'asym/asymm-trunk-1-l': .6, 'macrodetails/caucasian-male-old': 1.05, 'macrodetails/universal-male-old-minmuscle-minweight': .8, 'macrodetails/universal-male-old-averagemuscle-averageweight': .2, 'head/head-fat-decr': .9, 'head/head-age-incr': .9, 'nose/nose-volume-incr': .8, 'cheek/l-cheek-bones-incr': .7, 'cheek/r-cheek-bones-incr': .7, 'expression/units/caucasian/eyebrows-left-inner-up': .6, 'expression/units/caucasian/eyebrows-right-inner-up': .6},
     skin=0xa98873, old=1.2, coat=0x474236, trou=0x322f2a, long=1, cap=0, hair=0xb5b2aa, beard=.05, hairlen=.04, bald=1, eye=(.6, .7, .75), grip='', gloves=0)}
BONES = ['hip', 'chest', 'hd', 'la', 'laf', 'ra', 'raf', 'll', 'lls', 'rl', 'rls']
def bone_of(b):
    s = b.rsplit('.', 1)[-1] if '.' in b else ''   # MakeHuman .L is +x, the game's 'r*' limbs are +x
    if b.startswith('upperarm'): return 'ra' if s == 'L' else 'la'
    if b.startswith(('lowerarm', 'wrist', 'finger', 'metacarpal')): return 'raf' if s == 'L' else 'laf'
    if b.startswith('upperleg'): return 'rl' if s == 'L' else 'll'
    if b.startswith(('lowerleg', 'foot', 'toe')): return 'rls' if s == 'L' else 'lls'
    if b.startswith(('spine0', 'breast', 'clavicle', 'shoulder', 'neck01')) and b not in ('spine05', 'spine04'): return 'chest'
    if b in ('root', 'spine05', 'spine04') or b.startswith('pelvis'): return 'hip'
    return 'hd'
W0 = np.zeros((len(BV), len(BONES)))
for b, l in MW.items():
    k = BONES.index(bone_of(b))
    for v, w in l: W0[v, k] += w

def rotm(ax, a):
    ax = ax / np.linalg.norm(ax); K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K
def curl(V, side, ang):
    """close the fingers of one hand"""
    s = side.lower(); J = lambda f, k: joint(V, f'{s}-finger-{f}-{k}'); wrist = joint(V, s + '-hand'); D = np.zeros_like(V); tot = np.zeros(len(V)); out = V.copy()
    across = J(5, 1) - J(2, 1)
    for f in range(1, 6):
        M = np.eye(4); base = across if f > 1 else (J(3, 1) - J(1, 1)); 
        for k in range(1, 4):
            h, t = J(f, k), J(f, k + 1); d = t - h; ax = across - d * (across @ d) / (d @ d)
            if f == 1: ax = np.cross(d, (J(2, 1) - wrist)); ax = -ax if side == 'L' else ax; a = ang[k - 1] * .45; ax = across * (1 if side == 'L' else 1)
            else: a = ang[k - 1]
            sg = 1. if (np.cross(ax, d) @ PALM[side]) > 0 else -1.
            R = rotm(ax, a * sg); T = np.eye(4); T[:3, :3] = R; T[:3, 3] = h - R @ h; M = M @ T
            for v, w in MW.get(f'finger{f}-{k}.{side}', []):
                D[v] += w * (M[:3, :3] @ V[v] + M[:3, 3] - V[v])
    return V + D
def smooth(V, F, ids, n, lam=.5):
    nb = {i: set() for i in ids}
    for f in F:
        for a, b in zip(f, f[1:] + f[:1]):
            if a in nb and b in nb: nb[a].add(b); nb[b].add(a)
    ids = [i for i in ids if nb[i]]; I = np.array(ids); P = V.copy(); L = [np.fromiter(nb[i], int) for i in ids]
    for _ in range(n): Q = np.array([P[l].mean(0) for l in L]); P[I] += lam * (Q - P[I])
    return P
def vnormals(V, F):
    N = np.zeros_like(V)
    for f in F:
        n = np.cross(V[f[1]] - V[f[0]], V[f[2]] - V[f[0]])
        if len(f) > 3: n += np.cross(V[f[2]] - V[f[0]], V[f[3]] - V[f[0]])
        N[f] += n
    return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-12)
EARS = mask('ears/l-ear-scale-incr', 'ears/r-ear-scale-incr') if os.path.exists(MH + '/targets/ears/l-ear-scale-incr.target') else np.zeros(len(BV))
LIPS = mask('mouth/mouth-upperlip-volume-incr', 'mouth/mouth-lowerlip-volume-incr')
EYEC = mask('expression/units/caucasian/eye-left-closure', 'expression/units/caucasian/eye-right-closure')
NOSE = mask('nose/nose-volume-incr')

def cr2(a, b): return a[..., 0] * b[..., 1] - a[..., 1] * b[..., 0]
def smooth_up(a, size):
    from PIL import ImageFilter
    m = a > 0; a = dilate(np.clip(a, 0, 1)[..., None].astype(np.float32), m, 6)[..., 0]
    return np.asarray(Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)).resize((size, size), Image.BILINEAR)) / 255.
class Part:
    """collects geometry; every vertex carries the attributes the painter needs"""
    def __init__(s): s.V = []; s.F = []; s.UV = []; s.W = []; s.A = []; s.kind = []; s.n = 0; s.src = []
    def add(s, V, F, uv, W, A, kind, src=None):
        s.V.append(V); s.F += [[i + s.n for i in f] for f in F]; s.UV += uv; s.W.append(W); s.A.append(A); s.kind += [kind] * len(F); s.src.append(np.full(len(V), -1) if src is None else src); s.n += len(V)

def build(name):
    global PALM
    SD = {'voss': 11., 'player': 3., 'tom': 29.}.get(name, 7.)            # every person has an own skin
    c = CFG[name]; reset(); V = BV.copy()
    for t, w in c['tg'].items():
        if not os.path.exists(MH + '/targets/' + t + '.target'): print('missing target', t); continue
        V += w * target(t)
    body = [[q[0] for q in f] for f in BG['body']]; ti = [[q[0] for q in f] for f in BG['helper-tights']]; sk = [[q[0] for q in f] for f in BG['helper-skirt']]
    ylo, yhi = V[:13380, 1].min(), V[:13380, 1].max(); S = c['h'] / (yhi - ylo); V = (V - [0, ylo, 0]) * S
    zc = joint(V, 'pelvis')[2]; V[:, 2] -= zc
    PALM = {}
    for sd in 'LR':
        s = sd.lower(); a = joint(V, s + '-finger-2-1') - joint(V, s + '-hand'); b = joint(V, s + '-finger-5-1') - joint(V, s + '-hand'); n = np.cross(a, b); n /= np.linalg.norm(n)
        inward = np.array([-1 if sd == 'L' else 1, -1., 0]); PALM[sd] = n if n @ inward > 0 else -n
    # MakeHuman L = +x = game right hand (the one that holds things)
    V = curl(V, 'L', (1.0, 1.35, .9) if 'R' in c['grip'] else (.35, .5, .35)); V = curl(V, 'R', (1.0, 1.35, .9) if 'L' in c['grip'] else (.35, .5, .35))
    J = lambda n: joint(V, n)
    eyeY = (J('l-eye')[1] + J('r-eye')[1]) / 2; mouthY = V[:13380][LIPS[:13380] > .5][:, 1].mean(); neck = J('neck'); headJ = J('head'); hip = {'rl': J('l-upper-leg'), 'll': J('r-upper-leg')}
    JO = {'hip': J('pelvis'), 'chest': J('spine-2'), 'hd': J('head') * .5 + neck * .5, 'ra': J('l-shoulder'), 'raf': J('l-elbow'), 'la': J('r-shoulder'), 'laf': J('r-elbow'), 'rl': hip['rl'], 'rls': J('l-knee'), 'll': hip['ll'], 'lls': J('r-knee')}
    ankle = J('l-ankle')[1]; wristD = {s: J(s + '-hand') for s in 'lr'}
    W = W0.copy(); W /= W.sum(1)[:, None] + 1e-9
    # helper vertices without weights copy the closest body vertex
    miss = np.where(W.sum(1) < .5)[0]; bodyv = np.arange(13380)
    for i in miss:
        if i >= 15000: W[i] = W[np.argmin(((V[:13380] - V[i]) ** 2).sum(1))]
    face_z = V[:13380, 2].max(); headtop = V[:13380, 1].max(); hc = np.array([0, eyeY + .02, J('l-eye')[2] - .085])
    def sph(P):   # angle around the head, 0 = front
        return np.arctan2(np.abs(P[:, 0]), P[:, 2] - hc[2])
    def hairmask(P):
        a = sph(P); hl = (.0055 * noise(P * 70 + SD) + .004 * noise(P * 190 + SD) + .006 * np.exp(-(P[:, 0] / .012) ** 2) * -1) + np.interp(a, [0, .5, .95, 1.35, 1.75, 2.2, 3.15], [eyeY + .078, eyeY + .072, eyeY + .038, eyeY - .005, eyeY + .012, eyeY - .06, eyeY - .085])
        hl = hl + .0095 * np.exp(-((a - .78) / .25) ** 2) * (P[:, 0] * (1 if name != 'voss' else -1) > 0); m = ss(-.008, .020, P[:, 1] - hl)
        if c['bald']: m = m * (1 - ss(eyeY + .045, eyeY + .07, P[:, 1]))
        return m
    chinY = V[:13380][(np.abs(V[:13380, 0]) < .02) & (V[:13380, 2] > face_z - .06) & (V[:13380, 1] < mouthY)][:, 1]
    def beardmask(P, lips):
        a = sph(P); top = np.interp(a, [0, .3, .55, .9, 1.3, 1.6], [mouthY + .024, mouthY + .018, mouthY + .004, mouthY + .014, eyeY - .02, eyeY - .01])
        wv = .006 * noise(P * 60 + SD) + .003 * noise(P * 210 + SD); m = ss(-.007, .015, top - P[:, 1] + wv) * ss(mouthY - .128, mouthY - .068, P[:, 1] + wv) * (1 - ss(1.30, 1.62, a + wv * 12)); return m * (1 - ss(.35, .6, lips))
    parts = Part(); TIGHT = set()
    def attrs(ids, kind): return np.stack([LIPS[ids], EYEC[ids], NOSE[ids], EARS[ids], np.zeros(len(ids))], 1)
    def sub(F, UVF, ids_keep=None):
        ids = sorted({i for f in F for i in f}); mp = {i: k for k, i in enumerate(ids)}; return np.array(ids), [[mp[i] for i in f] for f in F]
    # --- skin: head + neck, hands ---
    hw = W0[:, BONES.index('hd')]; neckcut = neck[1] - .045
    wri = np.zeros(len(V)); 
    for b, l in MW.items():
        if b.startswith(('wrist', 'finger', 'metacarpal')):
            for v, w in l: wri[v] += w
    def near_wrist(i): s = 'l' if V[i, 0] > 0 else 'r'; e = J(s + '-elbow'); h = wristD[s]; d = h - e; return ((V[i] - e) @ d) / (d @ d)
    keep_head = [q for q in BG['body'] if min(V[x[0], 1] for x in q) > neckcut and max(abs(V[x[0], 0]) for x in q) < .125]
    print('eye', round(eyeY, 3), 'mouth', round(mouthY, 3), 'neck', neck.round(3), 'head', headJ.round(3), 'top', round(headtop, 3)); keep_hand = [q for q in BG['body'] if all(abs(V[x[0], 0]) > .3 for x in q) and np.mean([wri[x[0]] for x in q]) > .05 or (all(abs(V[x[0], 0]) > .3 for x in q) and min(near_wrist(x[0]) for x in q) > .86)]
    for q, kind in ((keep_head, 'skin'), (keep_hand, 'hand')):
        F = [[x[0] for x in f] for f in q]; ids, F2 = sub(F, None); uv = [[BUV[x[1]] for x in f] for f in q]; parts.add(V[ids], F2, uv, W[ids], attrs(ids, kind), kind, ids)
    for gname, kind in (('helper-upper-teeth', 'teeth'), ('helper-lower-teeth', 'teeth'), ('helper-tongue', 'tongue')):
        q = BG[gname]; F = [[x[0] for x in f] for f in q]; ids, F2 = sub(F, None); WW = np.zeros((len(ids), len(BONES))); WW[:, 2] = 1
        parts.add(V[ids], F2, [[BUV[x[1]] for x in f] for f in q], WW, attrs(ids, kind), kind, ids)
    # --- clothes grown from the body: smoothed, pushed outwards ---
    tid = sorted({i for f in ti for i in f}); P = smooth(V, ti, [i for i in tid if V[i, 1] > hip['ll'][1]], 14 if c['long'] else 10); P = smooth(P, ti, [i for i in tid if V[i, 1] <= hip['ll'][1] and V[i, 1] > ankle + .03], 3)
    N = vnormals(P, ti); waistY = JO['hip'][1] + .06; bootY = ankle + .13
    def group(f):
        y = np.mean([P[i, 1] for i in f]); 
        if y < bootY: return 'boot'
        w = W[f].mean(0); 
        if w[BONES.index('ll')] + w[BONES.index('rl')] + w[BONES.index('lls')] + w[BONES.index('rls')] > .5 or y < waistY - .1: return 'trou'
        return 'coat'
    kinds = [group(f) for f in ti]; off = {'coat': .021, 'trou': .011, 'boot': .010}
    # sleeves flare a little at the cuff, trousers sit over the boots
    for kind in ('coat', 'trou', 'boot'):
        F = [f for f, k in zip(ti, kinds) if k == kind]; q = [f for f, k in zip(BG['helper-tights'], kinds) if k == kind]; ids, F2 = sub(F, None); o = np.full(len(ids), off[kind])
        Q = P[ids].copy()
        if kind == 'coat':
            nw = np.array([near_wrist(i) if abs(V[i, 0]) > .3 else 0 for i in ids]); o += .008 * ss(.75, 1., nw) + .006 * ss(.0, .25, P[ids, 1] - waistY) * (np.abs(V[ids, 0]) < .2)
            shy = ss(JO['ra'][1] - .05, JO['ra'][1] + .03, P[ids, 1]) * (np.abs(P[ids, 0]) > .08); o += .008 * shy
        if kind == 'trou': o += .014 * ss(bootY + .12, bootY, P[ids, 1])
        Q += N[ids] * o[:, None]; f3 = fbm(Q * 9, 2); 
        if kind != 'boot': Q += N[ids] * (f3 * .007)[:, None]
        else: Q[:, 1] = np.maximum(Q[:, 1], 0); Q[:, 1] = np.where(Q[:, 1] < .012, 0, Q[:, 1])
        n0 = len(parts.F); parts.add(Q, F2, [[BUV[x[1]] for x in f] for f in q], W[ids], attrs(ids, kind) * 0, kind)
        if kind == 'coat': TIGHT.update(range(n0, len(parts.F)))
    # cross-section of the clothed body at a height, for coat tail / belt / collar
    tors = np.array([i for i in tid if abs(V[i, 0]) < .235 or V[i, 1] < waistY]); PT = P + N * .024
    def ring(y, n, src=None, band=.03, grow=0.):
        Qs = (PT[tors] if src is None else src); Qs = Qs[np.abs(Qs[:, 1] - y) < band]; cz = Qs[:, 2].mean(); out = []
        th = np.arange(n) * 2 * np.pi / n
        for t in th: d = np.array([np.sin(t), np.cos(t)]); out.append(max((Qs[:, 0] * d[0] + (Qs[:, 2] - cz) * d[1]).max(), .02))
        r = np.array(out); # support function -> radius of the hull along each direction
        pts = []
        for t in th:
            cs = np.cos(th - t); rr = np.min(np.where(cs > .15, r / np.maximum(cs, .15), 9)); pts.append([np.sin(t) * (rr + grow), y, cz + np.cos(t) * (rr + grow)])
        return np.array(pts)
    def loft(rings, kind, W_of, closed=True, close_top=False):
        n = len(rings[0]); VV = np.concatenate(rings); F = []; uv = []; m = len(rings); L = np.linalg.norm(np.roll(rings[0], -1, 0) - rings[0], axis=1).sum(); ys = np.cumsum([0] + [np.linalg.norm(rings[i + 1] - rings[i], axis=1).mean() for i in range(m - 1)])
        for i in range(m - 1):
            for j in range(n if closed else n - 1):
                k = (j + 1) % n; F.append([i * n + j, (i + 1) * n + j, (i + 1) * n + k, i * n + k]); a, b = j / n * L, (j + 1) / n * L; uv.append([(a, ys[i]), (a, ys[i + 1]), (b, ys[i + 1]), (b, ys[i])])
        parts.add(VV, F, uv, W_of(VV), np.zeros((len(VV), 5)), kind)
    def wt(VV):
        o = np.zeros((len(VV), len(BONES))); o[:, 0] = 1; return o
    hem = (JO['lls'][1] - .10) if c['long'] else (hip['ll'][1] - .13); n = 48
    def wskirt(VV):
        k = ss(waistY - .06, hem, VV[:, 1]) if False else ss(0, 1, (waistY - VV[:, 1]) / (waistY - hem)) * (.62 if c['long'] else .8); r = ss(-.09, .09, VV[:, 0]); o = np.zeros((len(VV), len(BONES))); o[:, 0] = 1 - k; o[:, BONES.index('rl')] = k * r; o[:, BONES.index('ll')] = k * (1 - r); return o
    top = ring(waistY + .05, n, grow=.004); hips = ring(hip['ll'][1] - .02, n, band=.05, grow=.012); R = []
    M = 14
    for i in range(M):
        t = i / (M - 1); y = waistY + .05 + (hem - waistY - .05) * t; base = top + (hips - top) * ss(0, .32, t); q = base.copy(); q[:, 1] = y; cen = q.mean(0); d = q - cen; d[:, 1] = 0; ang = np.arctan2(d[:, 0], d[:, 2])
        fl = 1 + (.34 if c['long'] else .10) * max(0, t - .25) + .05 * t * np.sin(ang * 9 + 1.3) + .03 * t * np.sin(ang * 5 + .4); q[:, [0, 2]] = cen[[0, 2]] + d[:, [0, 2]] * fl[:, None]; q[:, 1] += .012 * t * np.sin(ang * 4); R.append(q)
    R.append(R[-1] * [1, 1, 1] - (R[-1] - R[-1].mean(0)) * [.04, 0, .04] + [0, .004, 0]); loft(R, 'coat', wskirt)
    b0 = ring(waistY + .04, n, grow=.007); loft([b0 + [0, -.024, 0], (b0 + [0, -.024, 0]) + (b0 - b0.mean(0)) * .03, b0 + [0, .024, 0] + (b0 - b0.mean(0)) * .03, b0 + [0, .024, 0]], 'belt', wt)
    # collar: up around the neck and folded over
    nk = V[[i for i in range(13380) if abs(V[i, 1] - neck[1]) < .1 and abs(V[i, 0]) < .1]]; cb = neck[1] - .012
    def wc(VV): o = np.zeros((len(VV), len(BONES))); o[:, 1] = 1; return o
    r0 = ring(cb + .035, n, nk, .02, .006); ang = np.arange(n) * 2 * np.pi / n; dip = np.maximum(0, np.cos(ang)) ** 2
    def cr(dy, g_): q = r0.copy(); cen = q.mean(0); d = q - cen; d[:, 1] = 0; d /= np.linalg.norm(d, axis=1)[:, None]; q = q + d * g_; q[:, 1] = cb + dy - dip * (.045 if dy > 0 else .03); q[:, 2] += dip * .010; return q
    sel = [j % n for j in range(3, n - 2)]; loft([x[sel] for x in [cr(-.02, .012), cr(.02, .004), cr(.052, .002), cr(.058, .010), cr(.050, .017), cr(.022, .025), cr(.002, .032), cr(-.004, .027)]], 'collar', wc, closed=False)
    # buttons down the front
    cv = np.concatenate([v for v, a in zip(parts.V, parts.A)]);
    def front(y):
        q = P[tid] + N[tid] * .026; q = q[(np.abs(q[:, 0]) < .05) & (np.abs(q[:, 1] - y) < .035)]; return q[:, 2].max() if len(q) else .12
    for i, y in enumerate(np.linspace(neck[1] - .10, waistY + .10, 5)):
        z = front(y); a = np.arange(10) * 2 * np.pi / 10; rr = [np.stack([np.cos(a) * r + .022, np.sin(a) * r + y, np.full(10, z + dz)], 1) for r, dz in ((.011, -.004), (.011, .004), (.007, .0065), (.0005, .005))]; loft(rr, 'button', wc)
    # --- cap ---
    hs = V[:13380][(V[:13380, 1] > eyeY) & (EARS[:13380] < .1)]
    def wh(VV): o = np.zeros((len(VV), len(BONES))); o[:, 2] = 1; return o
    if c['cap']:
        R = []; base = ring(eyeY + .058, n, hs, .02, .009); cen = base.mean(0); H = headtop + .016 - (eyeY + .058)
        for t, y, gr in ((0, 0, 1.0), (0, .012, 1.015), (0, .024, 1.03), (0, .03, 1.10), (0, .045, 1.16), (0, .06, 1.14), (0, .075, 1.02), (0, .088, .78), (0, .095, .45), (0, .097, .12), (0, .098, .003)):
            q = cen + (base - cen) * gr; q[:, 1] = eyeY + .058 + y * (H / .098) + (q[:, 2] - cen[2]) * -.16; q[:, 2] += y * .16; dn_ = np.exp(-(((q[:, 0] - .040) / .030) ** 2 + ((q[:, 2] - cen[2] - .055) / .040) ** 2)) * ss(.03, .07, y); q[:, 1] -= dn_ * .016; q[:, 1] += .0035 * np.sin(q[:, 0] * 55 + 1) * ss(.03, .09, y); q[:, 2] -= .006 * ss(.03, .07, y); R.append(q)
        loft([x_[::-1] for x_ in [R[0] * [.94, 1, .94] + cen * [.06, 0, .06]] + R], 'cap', wh)
        fr = [j for j in range(-11, 12)]; B = []
        for e, dy in ((0, .006), (.016, .007), (.034, .003), (.047, -.004), (.0475, -.0065), (.034, .000), (.016, .004), (0, .001)):
            q = np.array([base[j % n] for j in fr]); w = np.cos(np.array(fr) / 11.5 * np.pi / 2) ** .6; q[:, 2] += e * w; q[:, 0] *= 1 + e * .5; q[:, 1] = eyeY + .058 + (q[:, 2] - cen[2]) * -.16 + dy - e * .12 * w; B.append(q)
        loft(B, 'cap', wh, closed=False)
    # ---- merge and unwrap: big face, small everything else ----
    VV = np.concatenate(parts.V); WW = np.concatenate(parts.W); AA = np.concatenate(parts.A); src = np.concatenate(parts.src); kind = parts.kind; F = parts.F
    WW /= WW.sum(1)[:, None] + 1e-9
    # uv: MakeHuman's own layout per part, scaled to real size, then packed
    boost = {'skin': 1.9, 'hand': 1.0, 'teeth': .8, 'tongue': .4, 'coat': .55, 'trou': .42, 'boot': .5, 'belt': .5, 'collar': .7, 'button': .8, 'cap': .7}
    uvf = [np.array(u, float) for u in parts.UV]; per = {}
    for kd_ in ('coat', 'trou', 'boot'):
        nb_ = [i for i, k in enumerate(kind) if k == kd_]
        for i in nb_:
            p = VV[F[i]]; x = p[:, 0].mean()
            limb = kd_ != 'coat' or abs(x) > .235
            if kd_ == 'coat' and len(TIGHT) and i not in TIGHT: continue
            if kd_ == 'coat' and limb:
                sd = 'l' if x > 0 else 'r'; A_, B_ = J(sd + '-shoulder'), J(sd + '-hand'); d_ = (B_ - A_) / np.linalg.norm(B_ - A_); u_ = np.array([0, 0, 1.]); v_ = np.cross(d_, u_); q_ = p - A_ - ((J(sd + '-elbow') - A_) - ((J(sd + '-elbow') - A_) @ d_) * d_) * np.sin(np.clip((p - A_) @ d_ / np.linalg.norm(B_ - A_), 0, 1) * np.pi)[:, None]; an = np.arctan2(q_ @ u_, q_ @ (v_ * np.sign(x))); l_ = (p - A_) @ d_; o_ = 2.6 + (1 if x > 0 else 0); rad = .055
            elif kd_ == 'coat': cz_ = JO['chest'][2]; an = np.arctan2(p[:, 0], p[:, 2] - cz_); l_ = p[:, 1]; o_ = 0; rad = .15
            else: hj = 'l' if x > 0 else 'r'; k_ = J(hj + '-knee'); hp_ = J(hj + '-upper-leg'); an_ = J(hj + '-ankle'); t_ = np.interp(p[:, 1], [an_[1], k_[1], hp_[1]], [0, 1, 2]); cx = np.interp(t_, [0, 1, 2], [an_[0], k_[0], hp_[0]]); cz_ = np.interp(t_, [0, 1, 2], [an_[2], k_[2], hp_[2]]); an = np.arctan2(p[:, 0] - cx, p[:, 2] - cz_); l_ = p[:, 1]; o_ = 1.2 + (.7 if x > 0 else 0); rad = .075
            mid = np.pi if kd_ != 'coat' or not limb else np.pi
            an = np.where(an - an[0] > np.pi, an - 2 * np.pi, np.where(an - an[0] < -np.pi, an + 2 * np.pi, an)); uvf[i] = np.stack([an * rad + o_, l_], 1)
            if kd_ == 'boot' and p[:, 1].mean() < J('l-ankle')[1] + .01: uvf[i] = np.stack([p[:, 2] + o_ + 2, p[:, 1] + (np.abs(p[:, 0] - (.0)) * (.9 if p[:, 1].mean() < .06 else .3))], 1)
    for f, u, k in zip(F, uvf, kind):
        p = VV[f]; a3 = np.linalg.norm(np.cross(p[1] - p[0], p[2] - p[0])); a2 = abs(cr2(u[1] - u[0], u[2] - u[0])); s = per.setdefault(k, [0, 0]); s[0] += a3; s[1] += a2
    uvf = [u * np.sqrt(per[k][0] / max(per[k][1], 1e-12)) * boost[k] for u, k in zip(uvf, kind)]
    for i, k in enumerate(kind): uvf[i] = uvf[i] + list(boost).index(k) * 7.0       # keep parts apart before packing
    ob = mesh_obj(name, VV, F, np.concatenate(uvf)); only(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
    me = ob.data; uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); assert len(me.polygons) == len(F)
    # triangles for the painter
    kl = list(boost); NN = vnormals(VV, F); T = []; TU = []; TK = []; li = 0
    for f, k in zip(F, kind):
        for a in range(1, len(f) - 1): T.append([f[0], f[a], f[a + 1]]); TU.append([uv[li], uv[li + a], uv[li + a + 1]]); TK.append(kl.index(k))
        li += len(f)
    T = np.array(T); TU = np.array(TU); TK = np.array(TK); area3 = np.linalg.norm(np.cross(VV[T[:, 1]] - VV[T[:, 0]], VV[T[:, 2]] - VV[T[:, 0]]), axis=1); area2 = np.abs(cr2(TU[:, 1] - TU[:, 0], TU[:, 2] - TU[:, 0])); dens = np.sqrt(area2 / np.maximum(area3, 1e-12)) * SIZE
    at = np.concatenate([VV[T], NN[T], AA[T], np.repeat(TK[:, None, None], 3, 1).astype(float), np.repeat(dens[:, None, None], 3, 1)], 2)
    im, msk = raster(TU, T, at, SIZE); px = im[msk]; X, Nn, A, K, Dn = px[:, :3], px[:, 3:6], px[:, 6:11], np.round(px[:, 11]).astype(int), px[:, 12]
    col = np.zeros((len(px), 3)); hgt = np.zeros(len(px)); old = c['old']; is_ = lambda *k: np.isin(K, [kl.index(q) for q in k])
    # ---- paint skin ----
    s_ = is_('skin', 'hand'); Q = X[s_]; lips, eyec, nose_, ear = A[s_, 0], A[s_, 1], A[s_, 2], A[s_, 3]; a = sph(Q); base = rgb(c['skin'])
    hd_ = is_('skin')[s_]; fz = Q[:, 2] - face_z; old1 = min(old, 1); ax = np.abs(Q[:, 0]); dy = Q[:, 1] - eyeY; G = lambda x, y, sx, sy: np.exp(-(((ax - x) / sx) ** 2 + ((dy - y) / sy) ** 2)) * hd_ * (a < 1.5)
    blot = fbm(Q * 38 + SD, 4); fine = fbm(Q * 170 + SD, 3); cs = np.tile(base, (len(Q), 1)); warm, pale, olive = base * [1.04, .74, .66], base * [1.07, 1.05, .99], base * [.90, .88, .74]
    cs = mix(cs, warm, np.clip(.10 + blot * .6, 0, 1) * .45); cs = mix(cs, olive, np.clip(fbm(Q * 21 + SD + 9, 3) * .9, 0, 1) * .35); cs = cs * (1 + .10 * fine[:, None])
    bone = np.clip(G(0, .060, .040, .022) + .6 * G(.045, -.016, .012, .007) + .7 * G(0, -.018, .006, .020), 0, 1); cs = mix(cs, pale, bone * .45)            # forehead, cheek bones, bridge: bone is close, little blood
    side = 1 + .25 * np.sign(Q[:, 0]) * (1 if name == 'player' else -1)
    red = np.clip(1.0 * G(0, -.036, .016, .010) + .75 * G(.041, -.034, .018, .014) * side + ear * .9 + .5 * nose_ + .35 * G(0, -.098, .016, .010), 0, 1); cs = mix(cs, base * [1.0, .58, .52], red * (.40 + .14 * old) * (.65 + 1.2 * np.clip(blot + .25, 0, 1)))
    ed = np.sqrt((ax - J('l-eye')[0]) ** 2 + ((Q[:, 1] - eyeY + .004) * 1.25) ** 2); under = np.exp(-(((ax - .030) / .015) ** 2 + ((dy + .0145) / .0055) ** 2)) * hd_
    cs = mix(cs, base * [.66, .54, .55], hd_ * np.exp(-(ed / .0185) ** 2) * (.30 + .25 * old1)); cs = mix(cs, base * [.58, .44, .50], under * (.42 + .25 * old1))
    capil = ss(.80, .96, ridge(Q * 95 + fbm(Q * 120 + SD, 2)[:, None] * .5, 1)) * np.clip(red * 1.3, 0, 1); cs = mix(cs, base * [.86, .36, .36], capil * (.26 + .22 * old1))           # broken little veins on nose and cheeks
    lp = ss(.3, .75, lips) * hd_; lc = .75 + .35 * noise(Q * [900, 90, 300]); cs = mix(cs, base * [.74, .44, .42] * lc[:, None], lp * (.62 - .25 * old1)); crack = ss(.5, .9, noise(Q * [1100, 60, 300])) * lp
    spots = ss(.2, .75, noise(Q * 95 + SD) + .35 * noise(Q * 30)) * old * .26; cs = mix(cs, base * [.55, .40, .33], spots)
    frk = ss(.50, .62, noise(Q * 330 + SD)) * np.clip(G(.030, -.022, .035, .018) + .35 + .4 * blot, 0, 1); cs = mix(cs, base * [.80, .60, .50], frk * .24)                                 # freckles
    rs = np.random.default_rng(int(SD)); mole = np.zeros(len(Q)); hx = Q[hd_ & (a < 1.5)]
    for q in hx[rs.integers(0, len(hx), 9)]: mole = np.maximum(mole, np.exp(-((Q - q) ** 2).sum(1) / rs.uniform(.0007, .0017) ** 2))
    cs = mix(cs, base * [.36, .22, .17], np.clip(mole * 1.4, 0, 1) * .8)
    sc = {'voss': (.038, -.045, .5, .020), 'player': (-.030, .029, 1.1, .010), 'tom': (.012, .055, -.5, .018)}[name]; u_ = (Q[:, 0] - sc[0]) * np.cos(sc[2]) + (dy - sc[1]) * np.sin(sc[2]); v_ = -(Q[:, 0] - sc[0]) * np.sin(sc[2]) + (dy - sc[1]) * np.cos(sc[2]) + .0012 * np.sin(u_ * 300)
    scar = np.exp(-(v_ / .0009) ** 2) * (1 - ss(sc[3] * .7, sc[3], np.abs(u_))) * hd_ * (a < 1.5); cs = mix(cs, base * [1.12, .88, .84], scar * .75)                                       # one old scar each
    vein = ss(.86, .97, ridge(Q * [28, 28, 28] + fbm(Q * 40, 2)[:, None] * .6 + SD, 1)) * (.10 + .14 * old1) * (1 + .8 * ~hd_); cs = mix(cs, base * [.66, .56, .62], vein)
    kn = np.zeros(len(Q)); nail = np.zeros(len(Q))                                                       # knuckles are red and creased, dirt sits round the nails
    for sd in 'lr':
        for f in range(1, 6):
            for k in (1, 2, 3):
                kn = np.maximum(kn, np.exp(-((Q - J(f'{sd}-finger-{f}-{k}')) ** 2).sum(1) / .009 ** 2) * (1 if k < 3 else .7))
            nail = np.maximum(nail, np.exp(-((Q - J(f'{sd}-finger-{f}-4')) ** 2).sum(1) / .008 ** 2))
    kn, nail = kn * ~hd_, nail * ~hd_; cs = mix(cs, base * [.98, .60, .54], kn * .35); crs = ss(.45, .85, ridge(Q * 150, 2)) * (.25 + kn) * ~hd_; cs = mix(cs, base * [.40, .30, .25], crs * .35); cs = mix(cs, base * [.34, .27, .22], nail * ss(-.1, .4, noise(Q * 160 + SD)) * .55)
    por = ss(.34, .62, noise(Q * 620 + SD)); pz = hd_ * np.clip(.35 + G(0, -.030, .020, .016) + G(.030, -.030, .020, .016), 0, 1); cs = cs * (1 - .07 * por * pz)[:, None]
    h = fbm(Q * 420, 2) * .00022 - por * pz * .00042 - np.abs(noise(Q * 800)) * .00016 - crack * .0003 + mole * .0007 + scar * .0004 - crs * .0005       # pores
    wr = 0.; w1 = np.exp(-((dy - .052) / .020) ** 2) * (ax < .062) * (a < 1.0)
    wr = wr + w1 * ss(.35, 1., np.sin((Q[:, 1] + noise(Q * [18, 6, 18] + SD) * .011) * (470 + 60 * noise(Q * 9 + SD)))) * .0011 * ss(-.35, .35, noise(Q * [34, 120, 34] + SD)) * (.45 + .55 * min(old, 1))      # forehead
    ang2 = np.arctan2(dy, ax - .050); w2 = np.exp(-(((ax - .061) / .012) ** 2 + (dy / .016) ** 2)); wr = wr + w2 * ss(.3, 1, np.sin(ang2 * 9 + noise(Q * 120 + SD) * 2.2 + Q[:, 0] * 30)) * .0009 * ss(.35, 1., old) * ss(-.2, .5, noise(Q * 160 + SD))
    w3 = np.exp(-((ed - .024) / .005) ** 2) * ss(eyeY + .004, eyeY - .009, Q[:, 1]); wr = wr + w3 * .0011                  # bags
    wr = wr + ss(.55, .9, ridge(Q * [60, 34, 60] + SD, 2)) * .0006 * hd_ + ss(.5, .9, ridge(Q * 85, 2)) * .0005 * (~hd_)
    wm = max(.5, min(old, 1.2)); h = h - wr * wm; cs = mix(cs, base * [.40, .29, .24], np.clip(wr * wm / .0011, 0, 1) * .34); alar = np.exp(-(((ax - .0175) / .0035) ** 2 + ((dy + .037) / .008) ** 2)) * hd_ + .8 * np.exp(-(((ax - .008) / .004) ** 2 + ((dy + .046) / .003) ** 2)) * hd_; cs = mix(cs, base * [.42, .28, .23], np.clip(alar, 0, 1) * .55); cs = mix(cs, base * [.80, .54, .51], np.exp(-((ed - .0165) / .0035) ** 2) * hd_ * (a < 1.5) * .42)
    # hair painted on the skin under the shells: scalp, brows made of single hairs, stubble
    hm = hairmask(Q) * hd_ * (1 - ss(.30, .50, ear) * (1 - ss(eyeY + .006, eyeY + .018, Q[:, 1]))); bm = beardmask(Q, lips) * hd_; hc_ = rgb(c['hair']); st = .75 + .5 * noise(Q * [500, 90, 500])
    bx = np.clip((ax - .012) / .046, 0, 1); bs_ = np.where(Q[:, 0] > 0, 1., 0.) if name == 'player' else np.where(Q[:, 0] > 0, 0., 1.); by = eyeY + .0165 + .0030 * bs_ + (.0030 + .0038 * bs_) * np.sin(np.clip(bx, 0, 1) ** (.9 + .35 * bs_) * 2.5); bw = (.0054 - .0014 * bs_) * (1 - .60 * bx)
    brow = np.exp(-(np.abs((Q[:, 1] - by) / bw) ** 3)) * ss(-.02, .16, bx) * (1 - ss(.80, 1., bx)) * (a < 1.2) * hd_; lean = .9 - 1.5 * bx; hr = noise(np.stack([(ax - (Q[:, 1] - by) * lean) * 1500, Q[:, 1] * 130, Q[:, 2] * 60], 1) + SD)
    bs = np.clip(brow * .30 + brow * ss(-.25, .35, hr) * .45, 0, 1) * (.35 + .65 * ss(0, .3, bx)); cs = mix(cs, hc_ * .8, bs * .62); h = h + bs * .0008 + brow * hr * .0006
    edge = ss(.30, 1.0, hm + .22 * noise(Q * [900, 70, 900] + SD) * ss(.05, .4, hm)) * .93 + .16 * ss(0, .35, hm) * (1 - ss(.35, .9, hm)); cs = mix(cs, hc_ * .7 * st[:, None], np.clip(edge, 0, .93))
    dot = ss(.28, .46, noise(Q * 1150 + SD)); shade = bm * c.get('stubble', 0); cs = mix(cs, base * [.66, .60, .60], shade * .42 * (.75 + blot)); cs = mix(cs, hc_ * .75, shade * dot * .36)                 # a blue grey shadow under the skin, then single short hairs
    thin = ss(.15, .5, noise(Q * 62 + SD * 3)) * (1 - G(0, mouthY - .05 - eyeY, .03, .03)); cs = mix(cs, mix(hc_ * .8, base * .55, .30) * st[:, None], bm ** 1.2 * (1 - .5 * thin) * (.80 if c['beard'] > .02 else .74 if c['beard'] else 0))
    lid = ss(.55, .9, eyec) * hd_; cs = mix(cs, base * [.55, .35, .33], lid * .35); cs = mix(cs, [.03, .015, .012], np.exp(-((ed - .0) / .011) ** 6) * hd_ * .25)
    grime = ss(.08, .55, fbm(Q * 14 + 5 + SD, 4) + .10 * np.sign(Q[:, 0])); cs = mix(cs, base * [.46, .39, .32], grime * (.17 * hd_ + .42 * ~hd_))
    tee = ss(.000, -.003, Q[:, 1] - (neck[1] - .040 + .030 * ss(.02, -.05, Q[:, 2] - neck[2]))) * hd_ * (a < 9); rib = np.sin(Q[:, 0] * 2600) * .5 + .5; tc = rgb({'player': 0x45161c, 'voss': 0x6a6252, 'tom': 0x3c4248}.get(name, 0x444444)) * (.78 + .5 * np.clip(noise(Q * [1600, 420, 1600]) + .5, 0, 1))[:, None]; cs = mix(cs, tc, tee); h = h * (1 - tee) + tee * (.0009 + rib * .0002)
    col[s_] = cs; hgt[s_] = h
    m_ = is_('teeth'); col[m_] = mix(np.tile(rgb(0xb8a77c if old > .5 else 0xd9cfb4), (m_.sum(), 1)), rgb(0x5a4a2c), ss(.0, .5, fbm(X[m_] * 200, 2)) * .5 * min(old + .3, 1)); m_ = is_('tongue'); col[m_] = rgb(0x6a2c2c)
    # ---- paint cloth ----
    _w = np.asarray(Image.open(os.environ.get('WOOL', os.path.dirname(os.path.abspath(__file__)) + '/wool.jpg')).convert('L')).astype(float); _w = _w / _w.mean(); _n = len(_w)
    def wool(Q, N, sc): u = np.where(np.abs(N[:, 0]) > np.abs(N[:, 2]), Q[:, 2], Q[:, 0]); return _w[(Q[:, 1] * sc * _n).astype(int) % _n, (u * sc * _n).astype(int) % _n]
    def cloth(m_, base, weave, dirt, fold=1.):
        Q = X[m_]; b = rgb(base) if not isinstance(base, np.ndarray) else base; f1 = ridge(Q * [16, 5.5, 16] + fbm(Q * 7, 2)[:, None], 3); tw = np.sin((Q[:, 0] + Q[:, 2]) * weave + Q[:, 1] * weave) * np.sin((Q[:, 0] - Q[:, 2]) * weave - Q[:, 1] * weave * .9)
        fl = noise(Q * 650); cl = b * (1 + .22 * fl[:, None] + .10 * tw[:, None] + .28 * (f1[:, None] - .45)); cl = mix(cl, b * [1.5, 1.4, 1.2], ss(.1, .55, fbm(Q * 11 + 3, 4)) * .22)
        wl = wool(Q, Nn[m_], 3.2); cl = cl * (.45 + .55 * wl[:, None]) ; hemd = np.exp(-np.abs(Q[:, 1] - hem) / .05); cl = mix(cl, b * .45, hemd * .4)
        low = ss(hem + .35, hem - .1, Q[:, 1]) if False else 1 - ss(hem - .05, hem + .30, Q[:, 1]); mud = np.clip(low * .8 + ss(.12, .5, fbm(Q * 6 + 11, 4)) * .55, 0, 1) * dirt; cl = mix(cl, rgb(0x2e2417) * (1 + .5 * fl[:, None]), mud * .75)
        col[m_] = cl; hgt[m_] = (f1 - .5) * .0065 * fold + tw * .0001 + fl * .00016 + (wl - 1) * .0011
    cloth(is_('coat', 'collar'), c['coat'], 1500, 1.); cloth(is_('trou'), c['trou'], 1700, 1.); cloth(is_('cap'), (rgb(c['coat']) * .8 + .02), 1200, .4, .3); m_ = is_('cap')
    if m_.any():
        Q = X[m_]; y0_, y1_ = Q[:, 1].min(), Q[:, 1].max(); t_ = (Q[:, 1] - y0_) / (y1_ - y0_); zb = Q[:, 2] - np.median(Q[:, 2]); cp = rgb(c['coat']); n1, n2 = fbm(Q * 24 + 3, 4), fbm(Q * 90 + 8, 3); k_ = col[m_]
        sun = np.clip(ss(.40, .95, t_ + n1 * .30) * .85 + ss(-.05, .45, n1) * .25, 0, 1); k_ = mix(k_, rgb(0x857c68) * (.85 + .3 * np.clip(n2 + .5, 0, 1))[:, None], sun * .62)                              # bleached by the sun, most on top
        brim = (zb > np.percentile(zb, 74)) & (t_ < .45); k_ = mix(k_, rgb(0x9a8c74), brim * ss(-.15, .5, n2 + n1 * .6) * .50)                                                                                     # dust lying on the brim
        bd_ = np.exp(-((Q[:, 1] - (eyeY + .070 - zb * .16)) / .010) ** 2) * ~brim; k_ = mix(k_, rgb(0x15100b), np.clip(bd_ * (.75 + n1), 0, 1) * .70); salt = np.exp(-((Q[:, 1] - (eyeY + .084 - zb * .16 + n1 * .006)) / .0016) ** 2) * ~brim; k_ = mix(k_, rgb(0xa39a86), salt * .35)   # old sweat and its salt line
        sx = np.abs(Q[:, 0] - .028 - .002 * np.sin(Q[:, 1] * 900)); fr_ = np.exp(-(sx / .0011) ** 2) * (t_ > .45) * ss(.0, .3, noise(Q * 420)); k_ = mix(k_, rgb(0xb8ab90), fr_ * .8); stn = ss(.25, .6, fbm(Q * 15 + 21, 3)); k_ = mix(k_, rgb(0x1c150f), stn * .45)
        wv_ = np.sin(Q[:, 0] * 2400) * np.sin(Q[:, 1] * 2400 + Q[:, 2] * 2400); col[m_] = k_ * (1 + .10 * wv_)[:, None]; hgt[m_] = hgt[m_] + n1 * .0016 + wv_ * .00012 + fr_ * .0008
    m_ = is_('coat'); Q = X[m_]                                                                         # front seam, shoulder and pocket stitching
    seam = np.exp(-((Q[:, 0] + .012) / .0022) ** 2) * (Q[:, 2] > 0) * (np.abs(Q[:, 0]) < .03); pk = (np.abs(np.abs(Q[:, 0]) - .115) < .055) & (Q[:, 2] > 0); flap = np.exp(-((Q[:, 1] - (waistY - .075)) / .003) ** 2) * pk
    hgt[m_] -= (seam + flap) * .003; col[m_] *= (1 - .55 * np.clip(seam + flap, 0, 1))[:, None]
    for k_, b, sc in (('boot', 0x241a12, 1), ('belt', 0x2a1a10, 1)):
        m_ = is_(k_); Q = X[m_]; cr_ = ridge(Q * 45, 3); fl = fbm(Q * 160, 2); col[m_] = rgb(b) * (1 + .5 * fl[:, None]); col[m_] = mix(col[m_], rgb(0x5a4630), ss(.62, .85, cr_) * .35)
        if k_ == 'boot': col[m_] = mix(col[m_], rgb(0x33281a), (1 - ss(.0, .09, Q[:, 1])) * .8); col[m_] *= np.where(Q[:, 1] < .022, .45, 1)[:, None]
        hgt[m_] = cr_ * .0022 + fl * .0006
    m_ = is_('button'); col[m_] = rgb(0x6d5a34)
    KM = {'coat': (255, 0, 0), 'collar': (255, 0, 0), 'cap': (255, 0, 0), 'button': (255, 0, 0), 'trou': (0, 255, 0), 'skin': (0, 0, 255), 'hand': (0, 0, 255), 'boot': (255, 255, 0), 'belt': (255, 255, 0)}
    mk = np.zeros((SIZE, SIZE, 3)); mk[msk] = np.array([KM.get(q, (0, 0, 0)) for q in kl], float)[K] / 255; mk = dilate(mk, msk, 8); Image.fromarray((mk * 255).astype(np.uint8)).resize((512, 512), Image.NEAREST).save(f'{OUT}/{name}_mask.png'); print('kinds', kl, flush=True)
    if os.environ.get('MASK'): os.makedirs(OUT + '/tex', exist_ok=True); save_img(dilate((lambda q: (q.__setitem__(msk, np.clip(col, 0, 1)), q)[1])(np.zeros((SIZE, SIZE, 3))), msk, 8), f'{OUT}/tex/{name}_flat.jpg', 84); sys.exit(0)
    img = np.zeros((SIZE, SIZE, 3)); img[msk] = np.clip(col, 0, 1); H = np.zeros((SIZE, SIZE)); H[msk] = hgt; D = np.zeros((SIZE, SIZE)); D[msk] = Dn
    ob.data.materials.append(bpy.data.materials.new('t')); ao = bake_ao(ob, 512, 40, .14); ao = smooth_up(ao, SIZE) ** 1.15
    aom = np.where(ao[..., None] > 0, .42 + .58 * ao[..., None], 1); img = dilate(img * aom, msk, 8); NM = normal_from_height(H, msk, D)
    os.makedirs(OUT + '/tex', exist_ok=True); fc, fn = f'{OUT}/tex/{name}_col.jpg', f'{OUT}/tex/{name}_nor.jpg'; save_img(img, fc, 84); save_img(NM, fn, 80)
    bpy.data.objects.remove(ob); mb = mat('body', fc, fn, .78)
    ob = mesh_obj(name, VV, F, uv, mats=[mb]); JN = {k: v.tolist() for k, v in JO.items()}
    par = {'hip': None, 'chest': 'hip', 'hd': 'chest', 'la': 'chest', 'laf': 'la', 'ra': 'chest', 'raf': 'ra', 'll': 'hip', 'lls': 'll', 'rl': 'hip', 'rls': 'rl'}
    rig = armature(JN, par); skin(ob, rig, BONES, WW)
    # expressions
    ob.shape_key_add(name='Basis'); E = 'expression/units/caucasian/'
    for key, tg in {'mouth': {'mouth-open': 1.0}, 'blink': {'eye-left-closure': 1., 'eye-right-closure': 1.}, 'fear': {'eyebrows-left-inner-up': 1., 'eyebrows-right-inner-up': 1., 'eye-left-opened-up': 1., 'eye-right-opened-up': 1., 'mouth-retraction': .7}}.items():
        d = sum(w * target(E + t) for t, w in tg.items()) * S; k = ob.shape_key_add(name=key); q = VV.copy(); m = src >= 0; q[m] += d[src[m]]; k.data.foreach_set('co', y2b(q).astype(np.float32).ravel()); k.value = 0
    # eyes: real iris texture (CC0)
    ev, eu, ef = [], [], []
    for l in open(MH + '/eyes/low-poly/low-poly.obj'):
        s = l.split()
        if not s: continue
        if s[0] == 'v': ev.append([float(x) for x in s[1:4]])
        elif s[0] == 'vt': eu.append([float(x) for x in s[1:3]])
        elif s[0] == 'f': ef.append([tuple(int(q) - 1 for q in t.split('/')[:2]) for t in s[1:]])
    ev = np.array(ev); nv = np.zeros_like(ev)
    for sgn, gn in ((1, 'helper-l-eye'), (-1, 'helper-r-eye')):
        ids = sorted({q[0] for f in BG[gn] for q in f}); m = np.sign(ev[:, 0]) == sgn; o, n_ = BV[ids], V[ids]; sc_ = (n_.max(0) - n_.min(0)) / (o.max(0) - o.min(0)); nv[m] = (ev[m] - (o.max(0) + o.min(0)) / 2) * sc_.mean() + (n_.max(0) + n_.min(0)) / 2
    et = Image.open(MH + '/eyes/materials/brown_eye.png').convert('RGB').resize((1024, 1024), Image.LANCZOS); ea = np.asarray(et) / 255.; lum = ea.mean(2, keepdims=True); sat = ea.max(2, keepdims=True) - ea.min(2, keepdims=True); iris = ss(.12, .3, sat[..., 0])
    tint = np.array(c['eye']); g_ = np.clip(lum * 1.7, 0, 1.2); ea = mix(ea * [.80, .745, .69], g_ * tint, np.maximum(iris, 0)) ; Image.fromarray((np.clip(ea, 0, 1) * 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS).save(OUT + f'/tex/{name}_eye.jpg', quality=90)
    eo = mesh_obj('eyes', nv, [[q[0] for q in f] for f in ef], np.array([eu[q[1]] for f in ef for q in f]), mats=[mat('eye', OUT + f'/tex/{name}_eye.jpg', None, .12)]); Wd = np.zeros((len(nv), len(BONES))); Wd[:, 2] = 1; skin(eo, rig, BONES, Wd)
    # hair: about two thousand thin locks. Each one grows out of the skin, bends with the way it is combed, and never goes into the head.
    from mathutils.kdtree import KDTree
    hf = [q_ for q_ in BG['body'] if min(V[x[0], 1] for x in q_) > mouthY - .15 and max(abs(V[x[0], 0]) for x in q_) < .13]; ids, F2 = sub([[x[0] for x in f] for f in hf], None); q = V[ids]; Nh = vnormals(smooth(V, body, [int(i) for i in ids], 3), body)[ids]
    Tq = np.array([t for f in F2 for t in ((f[0], f[1], f[2]), (f[0], f[2], f[3]))]); ar = np.linalg.norm(np.cross(q[Tq[:, 1]] - q[Tq[:, 0]], q[Tq[:, 2]] - q[Tq[:, 0]]), axis=1); R_ = np.random.default_rng(int(SD) + 5)
    fine_ = []; tr = R_.choice(len(Tq), 60000, p=ar / ar.sum()); b1 = R_.random((60000, 2)); b1 = np.where(b1.sum(1, keepdims=True) > 1, 1 - b1, b1); bb = np.concatenate([1 - b1.sum(1, keepdims=True), b1], 1)
    P_ = (q[Tq[tr]] * bb[..., None]).sum(1); N_ = (Nh[Tq[tr]] * bb[..., None]).sum(1); N_ /= np.linalg.norm(N_, axis=1)[:, None]; lip_ = (LIPS[ids][Tq[tr]] * bb).sum(1); ear_ = (EARS[ids][Tq[tr]] * bb).sum(1)
    kd = KDTree(len(P_)); [kd.insert(P_[i], i) for i in range(len(P_))]; kd.balance()
    KV, KF, KU, KU2, KS = [], [], [], [], []
    def lock(p, n, flow, L, w, rows, lift, kind, curl_=0., src_=0, gray=0.):
        """one lock: p root, flow = combed direction, lift = how far it stands off the skin"""
        pos = p - n * .0008; d = n * lift + flow; d /= np.linalg.norm(d); b0 = len(KV); rid = R_.uniform(.93, 1) if R_.random() < gray else R_.uniform(0, .90); sd = np.cross(flow, n); sd /= np.linalg.norm(sd) + 1e-9; tw = R_.normal(0, .35)
        for k in range(rows):
            t = k / (rows - 1); wi = w * (1 - .80 * t ** 2.4) * .5; s_ = sd * np.cos(tw) + n * np.sin(tw); KV.append(pos - s_ * wi); KV.append(pos + s_ * wi); KU2.extend([(rid, kind), (rid, kind)]); KU.extend([(0, t), (1, t)]); KS.extend([src_, src_])
            if k == rows - 1: break
            pos = pos + d * (L / (rows - 1)); _, ix, _ = kd.find(pos); m_ = N_[ix]; hgt_ = (pos - P_[ix]) @ m_; want = .0012 + lift * L * .28 * np.sin(min(t + .25, 1) * 1.9)
            if hgt_ < want: pos = pos + m_ * (want - hgt_)
            d = d * .55 + flow * .6 - n * .0 + np.array([0, -.16 * t, 0]) + sd * curl_ * (.5 - t); d = d - m_ * max(0, d @ m_) * .55 * t; d /= np.linalg.norm(d)
            KF.append([b0 + 2 * k, b0 + 2 * k + 1, b0 + 2 * k + 3, b0 + 2 * k + 2])
    hmP = hairmask(P_) * (1 - ss(.22, .42, ear_) * (1 - ss(eyeY + .008, eyeY + .020, P_[:, 1]))); an_ = np.arctan2(P_[:, 0], P_[:, 2] - hc[2]); up_ = ss(eyeY + .035, eyeY + .085, P_[:, 1]); LT = {'voss': .034, 'player': .050, 'tom': .050}.get(name, .045); LSide = {'voss': .026, 'player': .016, 'tom': .038}.get(name, .02)
    if c['cap']: hmP = np.where(P_[:, 1] > eyeY + .060, 0, hmP)
    keep = np.where(hmP > .06 + .80 * R_.random(len(P_)) * (hmP < .98))[0]; area_ = ar.sum() * len(keep) / len(P_); nL = int(min(1250, area_ / .0000285)); part_ = -.022 if name == 'player' else .0
    for i in R_.permutation(keep)[:nL]:
        p_, n_, u_ = P_[i], N_[i], up_[i]; sg = np.sign(p_[0]) or 1; fl = np.array([.35 * np.sign(p_[0] - part_) * (.4 + u_), .10, -1.]) * u_ + np.array([sg * .05, -.75, -.65]) * (1 - u_); fl = fl + R_.normal(0, .13, 3) + .25 * np.array([noise(p_[None] * 30 + SD)[0], 0, noise(p_[None] * 30 + SD + 7)[0]]); fl = fl - n_ * (fl @ n_) * .9; fl /= np.linalg.norm(fl)
        fr = u_ * np.exp(-((an_[i]) / .9) ** 2); sf_ = hmP[i] * hmP[i]; L = (LSide + (LT - LSide) * u_ + .012 * fr) * R_.uniform(.75, 1.2) * (.30 + .70 * sf_); lock(p_, n_, fl, L, (.0080 + .003 * u_) * (.16 + .84 * sf_), 6 if u_ > .3 else 4, (.28 + .55 * u_ * (.55 + .55 * fr)) * (.45 + .55 * sf_), 0, R_.normal(0, .25), 0, .05 + .18 * (1 - u_) if name == 'player' else 0)
    fz_ = np.where((hmP > .01) & (hmP < .80) & (P_[:, 2] > hc[2] - .03))[0]
    for i in np.resize(R_.permutation(fz_), 900 if len(fz_) else 0):                                                  # baby hairs: short, thin, every way
        p_, n_, u_ = P_[i], N_[i], up_[i]; jt = R_.normal(0, .0016, 3); p_ = p_ + jt - n_ * (jt @ n_); sg = np.sign(p_[0]) or 1; fl = np.array([.5 * sg, .55, -.5]) * u_ + np.array([sg * .05, -.75, -.65]) * (1 - u_) + R_.normal(0, .42, 3); fl = fl - n_ * (fl @ n_) * .9; fl /= np.linalg.norm(fl); lock(p_, n_, fl, R_.uniform(.008, .026) * (.45 + .55 * hmP[i]), .00055, 4, .10, 2, R_.normal(0, .6), 0, .08)
    nh_ = len(KV)
    # beard and moustache
    bP = beardmask(P_, lip_); pt_ = ss(.15, .5, noise(P_ * 62 + SD * 3)) * (1 - np.exp(-(P_[:, 0] / .03) ** 2)); pb_ = bP ** 1.35 * (1 - .60 * pt_) * ss(hc[2] - .022, hc[2] + .020, P_[:, 2]) * (1 - ss(.05, .35, ear_)); kb = np.where(pb_ > .015 + R_.random(len(P_)) * .95)[0]; BL = c['beard'] if c['beard'] else .0075; nB = {'voss': 4200, 'tom': 3600}.get(name, 5200)
    for i in (np.resize(R_.permutation(kb), nB) if c['beard'] or c.get('stubble') else []):
        p_, n_ = P_[i], N_[i]; jt = R_.normal(0, .0011, 3); p_ = p_ + jt - n_ * (jt @ n_); sg = np.sign(p_[0]) or 1; mo = np.exp(-((p_[1] - mouthY - .012) / .009) ** 2) * (abs(p_[0]) < .034) * (p_[1] > mouthY + .002); ch_ = ss(mouthY + .01, mouthY - .05, p_[1]) * np.exp(-(p_[0] / .05) ** 2)
        fl = np.array([0, -1., .10]) * (1 - mo) + np.array([sg * .8, -.75, 0.]) * mo + R_.normal(0, .30, 3) + .45 * np.array([noise(p_[None] * 55 + SD)[0], 0, noise(p_[None] * 55 + SD + 4)[0]]); fl = fl - n_ * (fl @ n_) * .8; fl /= np.linalg.norm(fl); lock(p_, n_, fl, 1.3 * BL * (.50 + .75 * ch_) * R_.uniform(.55, 1.35) * (1 - .15 * mo) * (.40 + .60 * pb_[i]), (.0016 - .0003 * mo) * (.45 + .55 * pb_[i]), 3, .34 - .20 * mo, 1, R_.normal(0, .7), 1, {'player': .06 + .40 * ch_, 'voss': .55}.get(name, 0))
    # eyebrows, hair by hair: short upright ones inside, flat long ones outside
    ax_ = np.abs(P_[:, 0]); bx_ = (ax_ - .012) / .046; bt_ = np.where(P_[:, 0] > 0, 1., 0.) if name == 'player' else np.where(P_[:, 0] > 0, 0., 1.); by_ = eyeY + .0165 + .0030 * bt_ + (.0030 + .0038 * bt_) * np.sin(np.clip(bx_, 0, 1) ** (.9 + .35 * bt_) * 2.5); dv_ = np.abs(P_[:, 1] - by_) / ((.0046 - .0013 * bt_) * (1 - .6 * np.clip(bx_, 0, 1)))
    kw = np.where((bx_ > -.10) & (bx_ < 1.03) & (P_[:, 2] > hc[2] + .03) & (np.exp(-dv_ ** 2.4) * ss(-.12, .28, bx_) * (1 - .6 * ss(.7, 1.03, bx_)) > .03 + .9 * R_.random(len(P_))))[0]
    for i in np.resize(R_.permutation(kw), 430 if len(kw) else 0):
        p_, n_, sg, b_ = P_[i], N_[i], np.sign(P_[i, 0]), np.clip(bx_[i], 0, 1); jt = R_.normal(0, .0010, 3); p_ = p_ + jt - n_ * (jt @ n_); up_b = (P_[i, 1] - by_[i]) / .004; fl = np.array([sg * (.30 + 1.0 * b_), 1.05 - 1.25 * b_ - .55 * np.clip(up_b, -1, 1) * ss(.1, .5, b_), 0]) + R_.normal(0, .24, 3); fl = fl - n_ * (fl @ n_); fl /= np.linalg.norm(fl); lock(p_, n_, fl, R_.uniform(.0060, .0115) * (1 - .25 * bt_[i]), .0006, 3, .16, 2, R_.normal(0, .5), 2, .10)
    # eyelashes: single tapered hairs that stick together in little groups, and the wet line on the lower lid
    lk = [k for k in BG if 'eyelash' in k]; lf = [f for k in lk for f in BG[k]]; LN = {}
    if lf:
        li_ = np.array(sorted({x[0] for f in lf for x in f})); eyeC = {1: J('l-eye'), -1: J('r-eye')}
        for sg in (1, -1):
            E0 = eyeC[sg]; idx = li_[np.sign(V[li_, 0]) == sg]; rel = V[idx] - E0; dd = np.linalg.norm(rel, axis=1)
            for upp in (1, 0):
                m = (rel[:, 1] > -.0015) if upp else (rel[:, 1] <= -.0015); ii, rr_, d_ = idx[m], rel[m], dd[m]
                if len(ii) < 6: continue
                x_ = rr_[:, 0]; bn = np.clip(((x_ - x_.min()) / np.ptp(x_) * 9).astype(int), 0, 8); inn = []
                for b in range(9):
                    w = np.where(bn == b)[0]
                    if len(w): inn.append(w[np.argmin(d_[w])])
                inn = np.array(inn); deg = min(3, len(inn) - 1); py, pz = np.polyfit(x_[inn], rr_[inn, 1], deg), np.polyfit(x_[inn], rr_[inn, 2], deg); xa, xb = x_[inn].min(), x_[inn].max(); nL_ = 58 if upp else 26
                u0 = np.sort(R_.random(nL_)); gp = np.round(u0 * (17 if upp else 9)) / (17 if upp else 9); tipu = u0 + (gp - u0) * R_.uniform(.35, .95, nL_)
                for u1, u2 in zip(u0, tipu):
                    at = lambda u: np.array([xa + (xb - xa) * u, np.polyval(py, xa + (xb - xa) * u), np.polyval(pz, xa + (xb - xa) * u)]); a0, a1 = at(u1), at(u2); od = a1 / np.linalg.norm(a1); out = np.array([(u2 - .5) * .7 * (1 if (xb - xa) > 0 else -1), .15 if upp else -.55, 1.]); out = out / np.linalg.norm(out) * .7 + od * .5; L_ = (.0070 if upp else .0036) * R_.uniform(.6, 1.15) * (.65 + .5 * np.sin(np.pi * np.clip(u1, .08, .95))); cu = np.array([0, .9 if upp else -.25, 0]); b0 = len(KV); sd = np.array([1., 0, 0]); wd = .00017 if upp else .00012
                    near_ = ii[np.argmin(((rr_ - a0) ** 2).sum(1))]
                    for k in range(4):
                        t = k / 3; c_ = E0 + a0 + (out + cu * t * t * .6) * L_ * t + (a1 - a0) * t; KV.append(c_ - sd * wd * (1 - t) - 0); KV.append(c_ + sd * wd * (1 - t)); KU.extend([(.5, t), (.5, t)]); KU2.extend([(.5, 3), (.5, 3)]); KS.extend([3, 3]); LN[b0 + 2 * k] = LN[b0 + 2 * k + 1] = near_
                        if k < 3: KF.append([b0 + 2 * k, b0 + 2 * k + 1, b0 + 2 * k + 3, b0 + 2 * k + 2])
                if not upp:
                    b0 = len(KV); nT = 14
                    for k in range(nT):
                        u = k / (nT - 1); a0 = np.array([xa + (xb - xa) * u, np.polyval(py, xa + (xb - xa) * u), np.polyval(pz, xa + (xb - xa) * u)]); w = .00085 * np.sin(np.pi * np.clip(u, .04, .96)) ** .4; near_ = ii[np.argmin(((rr_ - a0) ** 2).sum(1))]; q0 = E0 + a0 + np.array([0, .0001, .0001]); q1 = E0 + a0 * (1 - .010) + np.array([0, w, -.0004]); KV.append(q0); KV.append(q1); KU.extend([(0, u), (1, u)]); KU2.extend([(.5, 5), (.5, 5)]); KS.extend([3, 3]); LN[b0 + 2 * k] = LN[b0 + 2 * k + 1] = near_
                        if k < nT - 1: KF.append([b0 + 2 * k, b0 + 2 * k + 1, b0 + 2 * k + 3, b0 + 2 * k + 2])
        print('lashes', len(LN) // 8)
    KV = np.array(KV); KS = np.array(KS); KU = np.array(KU); KU2 = np.array(KU2, float); hp = mesh_obj('hair', KV, KF, np.array([KU[i] for f in KF for i in f]), np.array([KU2[i] for f in KF for i in f]), mats=[mat('hair', color=(*hc_, 1), rough=.6)])
    hw_ = np.zeros((len(KV), len(BONES))); hw_[:, 2] = 1; skin(hp, rig, BONES, hw_); hp.shape_key_add(name='Basis'); near = np.array([kd_i for kd_i in range(0)]); k2 = KDTree(len(ids)); [k2.insert(q[i], i) for i in range(len(ids))]; k2.balance(); nr = np.array([ids[k2.find(v)[1]] for v in KV])
    for k_, v_ in LN.items(): nr[k_] = v_
    for key, tg, on in (('mouth', {'mouth-open': 1.}, KS == 1), ('blink', {'eye-left-closure': 1., 'eye-right-closure': 1.}, KS == 3), ('fear', {'eyebrows-left-inner-up': 1., 'eyebrows-right-inner-up': 1., 'eye-left-opened-up': 1., 'eye-right-opened-up': 1.}, KS >= 2)):
        d = sum(target(E + t) for t in tg) * S; kk = hp.shape_key_add(name=key); kk.value = 0; kk.data.foreach_set('co', y2b(KV + d[nr] * on[:, None]).astype(np.float32).ravel())
    hand = {}
    for s, k in (('l', 'ra'), ('r', 'la')): hand[k] = (J(s + '-finger-3-1') * .6 + J(s + '-hand') * .4 + PALM[s.upper()] * .022).tolist()
    info = {'palm': {'ra': PALM['L'].tolist(), 'la': PALM['R'].tolist()}, 'wrist': {'ra': wristD['l'].tolist(), 'la': wristD['r'].tolist()}, 'j': JN, 'p': par, 'hand': hand, 'hair': [float(x) for x in hc_], 'tris': int(len(T) + 2 * len(KF)), 'hc': [float(x) for x in hc], 'cards': 1, 'ey': float(eyeY)}
    bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{name}.blend')
    export(f'{OUT}/{name}.glb', f'{OUT}/h_{name}.js', name, info); print(name, info['tris'], 'tris')
for w in WHO: build(w)
