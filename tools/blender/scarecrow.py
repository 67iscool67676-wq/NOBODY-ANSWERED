"""The Scarecrow of the cornfield. python scarecrow.py <outdir>"""
from monster_lib import *
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
M = Monster('scarecrow', seed=11, shoulder=.215, shy=1.70, hip=1.06, upper=(.53, .465), fore=(.53, .465), out=.12, hand=.09, neck=.12, hp=(0, .245, .035), fl=1.55, spread=7.)
HP, NB, SH, EL, WR, KN, LH, LK, LA, rr = M.HP, M.NB, M.SH, M.EL, M.WR, M.KN, M.LH, M.LK, M.LA, M.rr
hd = lambda *p: HP + A(*p)
# ---- the sack ----
def mouth(q):
    """>0 inside the torn mouth. q: from the middle of the head"""
    x = q[..., 0] - .022; y = q[..., 1] + .098 - x * .42; t = np.clip(1 - np.abs(x) / .112, 0, 1); zz = np.abs(((x * 31 + .17) % 1) - .5) * 2; zz2 = np.abs(((x * 23 + .61) % 1) - .5) * 2
    return np.minimum(t ** .55 * (.030 + .016 * zz) - y, y + t ** .55 * (.032 + .020 * zz2))
S = Sculpt(); S.box(hd(-.004, .082, -.012), (.172, .118, .128), .100, 'head', .06); S.ell(hd(0, -.035, .012), (.158, .165, .142), 'head', .06); S.ell(hd(.010, -.120, .035), (.100, .082, .104), 'jaw', .05)
S.ell(hd(-.140, .150, -.02), (.050, .044, .060), 'head', .07); S.cap(hd(0, -.17, -.005), NB + A(0, .015, .005), .080, .070, 'head', .04)
S.fun(lambda x: np.maximum(-mouth(x - HP), .062 - (x - HP)[..., 2]) * .8, hd(-.12, -.20, .05), hd(.17, .02, .19), 'head', .005)
S.fun(lambda x: np.linalg.norm((x - HP - A(-.012, -.030, .150)) / A(1.2, .9, 1.6), axis=-1) - .010, hd(-.03, -.07, .11), hd(.04, .02, .19), 'head', .004)
def dsack(V, N):
    q = V - HP; return .0065 * fbm(V * 11, 3) + .0045 * ridge(q * A(13, 5, 13) + fbm(V * 6, 2)[:, None], 2) + .010 * ridge(np.stack([np.arctan2(q[:, 0], q[:, 2]) * 3.2, q[:, 1] * 2.5, q[:, 1] * 0], 1) + fbm(V * 5, 2)[:, None] * .5, 2) * (ss(.10, .19, q[:, 1]) + ss(-.09, -.17, q[:, 1]))
def wsack(V, W):
    q = V - HP; low = ss(.02, -.035, q[:, 1] + .098 - (q[:, 0] - .022) * .42) * ss(-.02, .06, q[:, 2]); up = ss(-.01, .02, q[:, 1] + .098 - (q[:, 0] - .022) * .42); j = np.clip(low * (1 - up), 0, 1)[:, None]; return M.w(('head', 1)) * (1 - j) + M.w(('jaw', 1)) * j
M.part(S, 'sack', 9000, .0045, disp=dsack, sc=1.9, wfix=wsack)
# cloth teeth all round the tear
for k in range(34):
    up = k % 2; x = -.098 + .196 * (k // 2 + rr(.1, .9)) / 17; t = max(0, 1 - abs(x) / .112) ** .55; y = -.098 + x * .42 + (t * .043 if up else -t * .048); L = rr(.010, .031) * (.45 + t); z = .150 - .55 * abs(x) ** 1.35 * 2 - (0 if up else .012)
    b = hd(x + .022, y + (.004 if up else -.004), z); M.spike(b, b + A(rr(-.007, .007), -L if up else L, rr(-.006, .010)), rr(.005, .0095), 'head' if up else 'jaw', 'tooth', bend=(rr(-.003, .003), 0, .006), seg=3, sd=4, pw=1.1, sc=1.6)
# button eyes, sewn on with thick thread
for x, y, r, z, ry in ((-.080, -.004, .0245, .1375, -.42), (.062, .040, .0315, .1450, .32)):
    R = rotm(1.571, 0, 0); R = rotm(-.05, ry, 0) @ R; M.lathe([(0, -.010), (r * 1.05, -.010), (r * 1.10, -.002), (r * 1.08, .008), (r * .93, .0115), (r * .84, .0085)], hd(x, y, z), R, 'head', 'rim', 18, 1.6); M.lathe([(r * .86, .006), (r * .70, .0125), (r * .45, .0165), (r * .2, .0182), (0, .0186)], hd(x, y, z), R, 'head', 'glass', 18, 2.2)
    for a in (.7, 2.3, 3.9, 5.4): d = R @ A(np.cos(a), 0, np.sin(a)); p = hd(x, y, z) + d * r; M.tube([p - d * .004 + R[:, 1] * .010, p + d * .006 + R[:, 1] * .009, p + d * .017 - R[:, 1] * .006], .0016, 'head', 'thread', 5)
# rope round the neck of the sack
for tw in (0, 1): M.tube([NB + A(np.cos(a) * (.083 + .005 * np.sin(a * 14 + tw * 3.14)), .030 + .012 * tw + .005 * np.cos(a * 14), np.sin(a) * .085 + .008) for a in np.linspace(0, 2 * np.pi, 40, endpoint=False)], .0075, 'n0', 'rope', 6, True)
# ---- the neck: a bundle of straw in sackcloth ----
M.neck_tube(lambda t: .062 + .012 * np.sin(t * np.pi), 'straw2', -.05, .05, wob=.10)
# ---- the shirt, stuffed ----
S = Sculpt(); cy = M.J['chest'][1]; hy = M.J['hip'][1]
S.ell((0, 1.56, -.012), (.180, .175, .118), 'chest', .05).ell((0, 1.36, .008), (.158, .20, .115), 'chest', .06).ell((0, 1.18, .004), (.150, .13, .108), 'hip', .06).cap((-.13, 1.675, -.012), (.13, 1.675, -.012), .068, .068, 'chest', .05)
fold = lambda V, N: .016 * fbm(V * 7, 3) + .013 * ridge(V * A(15, 4, 15) + fbm(V * 5 + 3, 2)[:, None] * 1.2, 2)
M.part(S, 'plaid', 5200, .0062, disp=fold, sc=1.1)
for i, s in enumerate((-1, 1)):
    S = Sculpt(); e = lerp(EL[i], WR[i], .84 if i == 0 else .54); S.ell(SH[i], (.082, .080, .080), f'a{i}', .04).cap(SH[i], EL[i], .064, .052, f'a{i}', .04).cap(EL[i], e, .052, .064, f'a{i}e', .03)
    M.part(S, 'sleeve', 2600, .0055, disp=lambda V, N: .015 * fbm(V * 9 + 4, 3) + .011 * ridge(V * A(9, 17, 9) + fbm(V * 8, 2)[:, None], 2), sc=1.0)
    ax = unit(e - EL[i]); u = unit(np.cross(ax, A(0, 0, 1))); v = np.cross(ax, u)      # the torn end of the sleeve
    M.sheet([[e - ax * .02 + ax * (r * .032) * (1 + .5 * noise(np.array([[c * .9, r, i * 9.]]))[0]) + (u * np.cos(a) + v * np.sin(a)) * (.066 + r * .009) for c, a in enumerate(np.linspace(0, 2 * np.pi, 26, endpoint=False))] for r in range(6)], lambda p, r, c: M.w((f'a{i}e', 1)), 'sleeve', cut=lambda r, c: r == 4 and (c * 7 + i) % 5 < 3 or r == 3 and (c * 7 + i) % 5 < 2 or r in (1, 2) and (c * 5 + i) % 13 < 2, closed=True, sc=.8)
# ---- trousers, tied at the knee, and boots ----
for i, s in enumerate((-1, 1)):
    S = Sculpt(); S.ell((s * .066, hy + .02, -.004), (.098, .10, .108), 'hip', .05).cap(LH[i], LK[i], .096, .080, f'l{i}', .05).cap(LK[i], LA[i] + A(0, .115, 0), .080, .092, f'l{i}e', .05)
    M.part(S, 'pants', 3600, .0062, disp=lambda V, N: .020 * fbm(V * 8 + 9, 3) + .017 * ridge(V * A(13, 6, 13) + fbm(V * 5, 2)[:, None] * 1.5, 2) - .020 * np.exp(-((V[:, 1] - LK[0][1] + .05) / .014) ** 2), sc=.9)
    M.tube([LK[i] + A(np.cos(a) * .084, -.05 + .006 * np.sin(a * 3), np.sin(a) * .086) for a in np.linspace(0, 2 * np.pi, 22, endpoint=False)], .0065, f'l{i}e', 'rope', 6, True)
    S = Sculpt(); a = LA[i]; S.cap(a + A(0, .13, -.005), a + A(0, .02, -.005), .066, .060, f'l{i}h', .03).ell(a + A(s * .004, -.012, .050), (.056, .042, .100), f'l{i}h', .04).ell(a + A(s * .006, -.016, .125), (.058, .040, .055), f'to{i}', .03).box(a + A(s * .004, -.052, .050), (.054, .010, .128), .008, f'l{i}h', .012)
    M.part(S, 'boot', 2200, .0050, disp=lambda V, N: .005 * fbm(V * 16, 3) + .004 * ridge(V * A(10, 24, 10), 2), sc=.8)
# ---- the long black coat, in rags ----
def wcoat(p, r, c):
    y, x = p[1], p[0]
    if y > 1.62 and abs(x) > .15: return M.w(('chest', .7), (f'a{int(x > 0)}', .3))
    t = ss(1.42, 1.18, y); u = ss(1.12, .86, y); v = ss(.86, .52, y); g = np.clip(1 - abs(x - A(-.17, 0, .17)) / .17, 0, 1); g /= g.sum() + 1e-9; q = M.w(('chest', 1 - t), ('hip', t)) * (1 - u)
    for k in range(3): q = q + M.w((f'k{k}', u * (1 - v) * g[k]), (f'k{k}b', u * v * g[k]))
    return q
C, R_ = 46, 26; P = []
for r in range(R_):
    t = r / (R_ - 1); row = []
    for c in range(C):
        a = lerp(-2.25, 2.60, c / (C - 1)); L = 1.12 + .10 * ss(0, 1.5, a) + .17 * np.sin(a * 2.3 + 1) + .10 * noise(np.array([[c * .8, 3.3, 1.]]))[0]; y = 1.735 - t * L; w = .205 + .085 * t + .17 * t * t * ss(0, 1.2, a); d = .138 + .10 * t; f = .034 * np.sin(a * 9 + 2.4 * noise(np.array([[a * 1.3, t * 2, 5.]]))[0]) * (.3 + t)
        if r < 3: w *= (.62, .86, .97)[r]; d *= (.70, .90, .98)[r]
        row.append(A(np.sin(a) * (w + f), y, -np.cos(a) * (d + f) - .012 - .03 * t))
    P.append(row)
tear = [rr(0, 1) for _ in range(C)]; M.sheet(P, wcoat, 'coat', cut=lambda r, c: r > R_ - 3 - int(15 * tear[c // 2 * 2] ** 1.5) or (r > 13 and noise(np.array([[c * .55, r * .16, 2.]]))[0] > .33 and c % 7 < 2), th=.003, sc=.75)
for k in range(74):    # loose strips
    a = rr(-2.0, 2.5); y = rr(.58, 1.35); t_ = (1.735 - y) / 1.2; w = .215 + .085 * t_ + .17 * t_ * t_ * float(ss(0, 1.2, a)); b = A(np.sin(a) * w, y, -np.cos(a) * (.15 + .10 * t_) - .03); L = rr(.12, .34); M.sheet([[b + A(np.cos(a) * (c - .5) * .026 * (1 - q * .7), -L * q, np.sin(a) * (c - .5) * .026) + A(np.sin(a), 0, -np.cos(a)) * .02 * np.sin(q * 3 + k) for c in range(2)] for q in np.linspace(0, 1, 5)], wcoat, 'coat', sc=.6)
for s in (-1, 1):      # lapels and shoulders
    M.sheet([[A(s * lerp(.085, .195, c / 5) * (1 - .25 * t), 1.735 - t * .52 - .02 * c / 5, .128 + .012 * np.sin(c * .9) - .05 * (c / 5) ** 2 - (1 - t) * .055 * (1 - c / 9)) for c in range(6)] for t in np.linspace(0, 1, 12)], wcoat, 'coat', cut=lambda r, c: r > 8 and (c + r) % 3 == 0, th=.003, sc=.75)
# ---- rags on the shirt, the sleeves and the trousers ----
def rag(at, out, w, L, bone, mat, wd=.05):
    u = unit(np.cross(A(0, 1, 0), out)); k = rr(0, 9); M.sheet([[at + u * (c / 3 - .5) * wd * (1 - .35 * q + .25 * np.sin(q * 5 + c * 2 + k)) + A(0, -L * q * (1 + .25 * np.sin(c * 4 + k)), 0) + out * (.004 + .022 * np.sin(q * 2.2 + k * .3) + .006 * np.sin(c * 3 + k)) for c in range(4)] for q in np.linspace(0, 1, 5)], lambda p, r_, c: bone(p) if callable(bone) else M.w((bone, 1)), mat, cut=lambda r_, c: r_ == 3 and (c + int(k)) % 2 == 0, sc=.8, th=.0028)
wt_ = lambda p: M.w(('chest', float(ss(1.18, 1.36, p[1]))), ('hip', 1 - float(ss(1.18, 1.36, p[1]))))
for k in range(26): a = rr(-1.2, 1.2); y = rr(1.10, 1.50); o = unit(A(np.sin(a), 0, np.cos(a))); rag(A(np.sin(a) * .158, y, np.cos(a) * .118), o, 0, rr(.08, .19), wt_, 'plaid', rr(.04, .09))
for i in (0, 1):
    for k in range(17): t = rr(.1, .95); a = rr(0, 6.28); o = A(np.cos(a), 0, np.sin(a)); e = lerp(SH[i], EL[i], t) if k % 2 else lerp(EL[i], WR[i], t * (.80 if i == 0 else .52)); rag(e + o * .055, o, 0, rr(.05, .15), f'a{i}' if k % 2 else f'a{i}e', 'sleeve', rr(.03, .07))
    for k in range(12): t = rr(.15, 1.); a = rr(0, 6.28); o = A(np.cos(a), 0, np.sin(a)); up = k % 2; e = lerp(LH[i], LK[i], t) if up else lerp(LK[i], LA[i], t * .62); rag(e + o * .088, o, 0, rr(.06, .16), f'l{i}' if up else f'l{i}e', 'pants', rr(.04, .08))
# ---- the hook ----
w0 = WR[0]; pts = [(.006, .012), (.006, -.012), (.006, -.055), (.030, -.120), (.085, -.190), (.142, -.262), (.168, -.340), (.150, -.420), (.092, -.482), (.012, -.500), (-.060, -.470), (-.104, -.408), (-.122, -.335), (-.128, -.270)]
ps = np.array(pts, float); tt = np.linspace(0, len(ps) - 1, 54); cr_ = []
for t in tt:
    i = min(int(t), len(ps) - 2); f = t - i; p0, p1, p2, p3 = ps[max(i - 1, 0)], ps[i], ps[i + 1], ps[min(i + 2, len(ps) - 1)]; cr_.append(.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3))
M.tube([w0 + A(x, y, .008) for x, y in np.array(cr_) * A(1.22, 1.22)], lambda t: (.022 + .025 * np.sin(min(1, t * 1.5) * np.pi * .62) if t < .62 else .044 * max(.03, 1 - ((t - .62) / .38) ** 1.7)), 'a0h', 'rust', 12, sc=1.5, rough=.05, flat=.8)
M.tube([w0 + A(np.cos(a) * .040, .070 + np.sin(a) * .040, .008) for a in np.linspace(0, 2 * np.pi, 20, endpoint=False)], .013, 'a0e', 'rust', 8, True, sc=1.4); M.tube([w0 + A(.008, .050 + np.sin(a) * .034, .008 + np.cos(a) * .034) for a in np.linspace(0, 2 * np.pi, 18, endpoint=False)], .012, 'a0h', 'rust', 8, True, sc=1.4)
# ---- the claw: corn husk and straw, bone by bone ----
w1 = WR[1]; K1 = KN[1]
S = Sculpt(); S.cap(lerp(EL[1], w1, .3), w1, .050, .040, 'a1e', .02).cap(w1, K1, .040, .052, 'a1h', .02); M.part(S, 'husk', 1500, .0045, disp=lambda V, N: .006 * ridge(V * A(40, 5, 40), 2), sc=1.2)
for f in range(5):
    q = [np.array(p) for p in M.finger(1, f)]; q[3] = q[3] + unit(q[3] - q[2]) * .055; bn = ['g1%d%s' % (f, c) for c in 'abc']
    def wf(p, t, bn=bn, q=q):
        d = [np.linalg.norm(p - lerp(q[i], q[i + 1], np.clip((p - q[i]) @ (q[i + 1] - q[i]) / ((q[i + 1] - q[i]) @ (q[i + 1] - q[i])), 0, 1))) for i in range(3)]; e = np.exp(-(np.array(d) - min(d)) / .010); e /= e.sum(); return M.w(*zip(bn, e))
    for j in range(4):
        o = [A(rr(-.007, .007), rr(-.006, .006), rr(-.007, .007)) for _ in range(4)]; pp = []
        for i in range(3):
            for t in np.linspace(0, 1, 5)[:-1 if i < 2 else None]: pp.append(lerp(q[i] + o[i], q[i + 1] + o[i + 1] * (.2 if i == 2 else 1), t) + A(0, 0, .020) * np.sin(t * np.pi) * (1 if i == 1 else .4))
        M.tube(pp, lambda t, j=j: (.0190 - .0025 * j) * (1 - t ** 2.2 * .90) * (1 + .22 * np.sin(t * 19 + j)), wf, 'husk', 6, sc=1.1, rough=.12, flat=.6)
    for j in range(20): i = M.rs.randint(3); p = lerp(q[i], q[i + 1], rr(0, 1)); M.hair(p, p + unit(q[i + 1] - q[i]) * rr(.05, .12) + M.rs.normal(size=3) * .014, .0016, wf(p, 0))
# ---- straw, everywhere it can get out ----
def tuft(n, at, r0, r1, L0, L1, bone, th=.0021, tip=None):
    for _ in range(int(n * .70)):
        a, q, L = rr(0, 2 * np.pi), rr(0, 1), rr(L0, L1); p, d = at(a, q); b = bone(p) if callable(bone) else bone; M.hair(p, p + unit(d + M.rs.normal(size=3) * .46) * L, rr(th * 1.05, th * 1.75), b, A(rr(-.045, .045), rr(-.05, .02), rr(-.045, .045)) * L * 5, w2=tip(p) if callable(tip) else tip)
def coll(p): a = np.arctan2(p[0] - NB[0], p[2] - NB[2]) / (np.pi / 3); i = int(np.floor(a)); f = a - i; return M.w((f'sc_{i % 6}', 1 - f), (f'sc_{(i + 1) % 6}', f))
wst = lambda p: f'sw_{int(p[0] > 0)}'
wcol = lambda p: M.w(('n0', .5), ('chest', .5))
tuft(640, lambda a, q: (NB + A(np.cos(a) * (.075 + .03 * q), .055 - .055 * q, np.sin(a) * (.078 + .025 * q) + .012), A(np.cos(a), -.75 + 1.05 * (1 - q), np.sin(a) * 1.0)), 0, 0, .12, .25, wcol, .0020, coll)
tuft(210, lambda a, q: (NB + A(np.cos(a) * .095, .005, abs(np.sin(a)) * .098 + .015), A(np.cos(a) * .5, -1.2, .45)), 0, 0, .16, .34, wcol, .0020, coll)
tuft(70, lambda a, q: (hd(np.cos(a) * .10 - .03, .175 - .02 * q, np.sin(a) * .08 - .01), A(np.cos(a), .9, np.sin(a))), 0, 0, .05, .12, 'head', .002, 'sh_')
tuft(26, lambda a, q: (hd(-.148, .150 - .06 * q, .0), A(-1, .25, np.sin(a) * .7)), 0, 0, .04, .09, 'head', .002, 'sh_')
e0 = lerp(EL[0], WR[0], .78); d0 = unit(WR[0] - EL[0])
tuft(300, lambda a, q: (e0 + A(np.cos(a) * .070, 0, np.sin(a) * .070) + d0 * q * .10, A(np.cos(a) * .85, 0, np.sin(a) * .85) + d0 * (.35 + 1.0 * q)), 0, 0, .09, .20, 'a0e', .0023, 'sa_0')
e1 = lerp(EL[1], WR[1], .54); d1 = unit(WR[1] - EL[1]); tuft(130, lambda a, q: (e1 + A(np.cos(a) * .062, 0, np.sin(a) * .062), A(np.cos(a) * .5, 0, np.sin(a) * .5) + d1 * 1.5), 0, 0, .08, .20, 'a1e', .0021, 'sa_1'); tuft(60, lambda a, q: (w1 + A(np.cos(a) * .036, 0, np.sin(a) * .036), A(np.cos(a) * .4, -1, np.sin(a) * .4)), 0, 0, .05, .13, 'a1h', .0019)
tuft(120, lambda a, q: (A(rr(-.10, .06), 1.27 + .05 * q, .118), A(np.cos(a) * .9, -.8 + np.sin(a) * .5, .9)), 0, 0, .06, .16, lambda p: M.w(('chest', .4), ('hip', .6)), .0021, wst)
tuft(110, lambda a, q: (A(np.cos(a) * .148, 1.13, np.sin(a) * .108), A(np.cos(a), -1.1, np.sin(a))), 0, 0, .06, .16, 'hip', .0021, wst)
for i in (0, 1): tuft(120, lambda a, q: (LA[i] + A(np.cos(a) * .082, .125 + .02 * q, np.sin(a) * .082), A(np.cos(a), -.7 + .5 * q, np.sin(a))), 0, 0, .06, .14, f'l{i}e', .0022, f'sl_{i}'); tuft(40, lambda a, q: (LK[i] + A(np.cos(a) * .078, -.045, np.sin(a) * .08), A(np.cos(a), rr(-.9, .6), np.sin(a))), 0, 0, .04, .10, f'l{i}e', .002)
for i in (0, 1): tuft(34, lambda a, q: (lerp(LH[i], LK[i], .72) + A(.03, .02 * q, .088), A(np.cos(a), np.sin(a), 1)), 0, 0, .04, .10, f'l{i}', .002)
for i, s in enumerate((-1, 1)): tuft(50, lambda a, q: (SH[i] + A(s * .02, .055, np.cos(a) * .05), A(s * .4, .8, np.cos(a))), 0, 0, .04, .10, f'a{i}', .002)
# ---- paint ----
MUD, DRY = 0x33241a, 0x6b5238
def mud(c, col, h, r, top, soft=.22, spl=1.):
    """wet and dried mud: thick up to 'top', splashes above it"""
    y = c.Q[:, 1]; m = fbm(c.Q * 9 + 40, 4); f = fbm(c.Q * 46 + 17, 4); run = fbm(np.stack([c.Q[:, 0] * 26, y * 5, c.Q[:, 2] * 26], 1) + 8, 3); a = ss(top + soft * .5, top - soft * .6, y + .26 * m + .14 * run); s_ = ss(.20, .30, fbm(c.Q * 70 + 3, 3) + .10 * m) * ss(top + .42, top, y) * spl; a = np.clip(np.maximum(a * (.80 + .5 * f), s_ * .9), 0, 1)
    d = ss(-.12, .30, f + .5 * m); crack = ss(.86, .97, ridge(c.Q * 34 + 6, 1)) * d; k = mix(mix(c.tile(MUD), rgb(DRY), d), rgb(0x1a110b), crack * .8); return mix(col, k, a), h + a * (.0016 + .0014 * f - .0010 * crack), r * (1 - a) + .96 * a
def grime(c, col, amt=.5): g = fbm(c.Q * 12 + 61, 4); st = noise(np.stack([c.Q[:, 0] * 48, c.Q[:, 1] * 3.2, c.Q[:, 2] * 48], 1)); return mix(mix(col, rgb(0x4b3a29), ss(-.05, .38, g) * amt), rgb(0x5a4a38), ss(.18, .5, st) * amt * .55)
def patch(c, col, h, at, half, ang, tint):
    """an old piece of cloth sewn over a hole with big uneven stitches"""
    d = c.Q - A(*at); far = ss(.13, .09, np.abs(d[:, 2])); ca, sa = np.cos(ang), np.sin(ang); x = d[:, 0] * ca + d[:, 1] * sa + noise(c.Q * 30) * .006; y = -d[:, 0] * sa + d[:, 1] * ca + noise(c.Q * 27 + 5) * .006; e = np.minimum(half[0] - np.abs(x), half[1] - np.abs(y)); i = ss(0, .003, e) * far; w = weave(c, 520.); k = mix(col, c.tile(tint) * (.6 + .5 * w)[:, None] * (1 + .5 * fbm(c.Q * 25, 3))[:, None], i * .9); k = mix(k, rgb(0x050403), ss(.006, .0, np.abs(e)) * far * .8)
    along = np.where(half[0] - np.abs(x) < half[1] - np.abs(y), y, x); st = ss(.35, .65, np.sin(along * 330 + 2 * noise(c.Q * 40))) * ss(.0105, .0085, np.abs(e - .001)) * far; return mix(k, rgb(0x7d6a4c), st * .85), h + i * .0016 + st * .0014
def plaid(f):
    def go(c):
        a = c.al * 62 if f == 's' else c.Q[:, 1] * 62; x = (c.Q[:, 2] * 62 + c.Q[:, 0] * 20) if f == 's' else c.Q[:, 0] * 62 + noise(c.Q * 9) * .8; a = a + noise(c.Q * 7 + 3) * .8; b = lambda t, w, o: ss(1 - w, 1 - w * .6, np.cos(t + o)); col = c.tile(0x34130f); col = mix(col, rgb(0x0f0d0d), b(x, .62, 0) * .72); col = mix(col, rgb(0x0f0d0d), b(a, .62, 0) * .72); col = mix(col, rgb(0x6a5238), np.maximum(b(x, .022, 3.14), b(a, .022, 3.14)) * .6); w = weave(c, 900.)
        m = fbm(c.Q * 7 + 5, 4); col = mix(col, rgb(0x120d09), ss(-.3, .3, m) * .85); col = mix(col, rgb(0x3b2a18), ss(.1, .4, fbm(c.Q * 21 + 9, 4)) * .55); return col * (.75 + .35 * w)[:, None], w * .0004 + fbm(c.Q * 50, 3) * .0008, np.full(c.n, .93)
    return go
def sack(c):
    q = c.q; w = weave(c, 900.); m = fbm(c.Q * 9 + 2, 4); col = mix(c.tile(0xc0a67c), rgb(0x86694a), ss(-.25, .35, m)); str_ = fbm(np.stack([q[:, 0] * 62, q[:, 1] * 7, q[:, 2] * 30], 1), 3); col = mix(col, rgb(0x4a3624), ss(.02, .42, str_) * .7); col = mix(col, rgb(0x3a2a19), ss(.10, .55, fbm(c.Q * 16 + 11, 4)) * .85); col = mix(col, rgb(0x2a1d12), ss(.16, .34, fbm(c.Q * 52 + 5, 4)) * .7); mo = mouth(q); fr = ss(.03, .07, q[:, 2]); ey = np.minimum(np.linalg.norm(q - A(-.080, -.004, .1375), axis=1), np.linalg.norm(q - A(.062, .040, .145), axis=1)); col = mix(col, rgb(0x20150c), ss(.058, .026, ey) * .8 * ss(-.4, .3, m + .25)); col = mix(col, rgb(0x24170d), ss(-.022, .0, mo) * fr * .75)
    run = noise(np.stack([q[:, 0] * 60, q[:, 1] * 4, q[:, 2] * 9], 1)); col = mix(col, rgb(0x2c1c10), ss(.12, .4, run) * ss(.05, -.05, q[:, 1]) * fr * .6); col = mix(col, rgb(0x33241a), ss(-.13, -.19, q[:, 1]) * .8); ins = ss(-.001, .004, mo) * ss(.02, .06, q[:, 2]) * ss(.9, .5, c.N[:, 2] * (q[:, 2] > .125)); col = mix(col, rgb(0x060302), ins); n = ss(.017, .009, np.linalg.norm((q - A(-.012, -.030, .15)) / A(1.2, .9, 3), axis=1)); col = mix(col, rgb(0x080403), n)
    return col * (.70 + .42 * w)[:, None], w * .0008 + m * .0010, np.full(c.n, .94)
def straw2(c): g = ridge(c.Q * A(60, 5, 60), 2); return mix(c.tile(0x7a5a2c), rgb(0x2c1e0e), ss(.2, -.4, g)), g * .002, np.full(c.n, .8)
def husk(c): g = ridge(c.st * 90 + c.Q * A(6, 1, 6), 2); m = fbm(c.Q * 14, 3); return mix(mix(c.tile(0x8a6a3c), rgb(0x3a2715), ss(-.2, .4, m) * .8), rgb(0xb59a62), ss(.5, .9, g) * .4), g * .0014, np.full(c.n, .72)
def rust(c):
    m = fbm(c.Q * 13, 4); g = noise(c.Q * 190); f = fbm(c.Q * 60, 3); al = ss(.05, .32, -m + .55 * f - .02); col = mix(c.tile(0x4a2614), rgb(0x22120b), ss(-.1, .35, f)); col = mix(col, rgb(0x7a3c1a), ss(.05, .4, m + .3 * f) * .7); col = mix(col, rgb(0x7d7872), al * .75); return col * (1 + .3 * g)[:, None], (1 - al) * (.0010 * f + .0005 * g), .78 - .46 * al
tooth = cloth(0x8f7148, 0x241610, .9, 520.); rope = lambda c: (mix(c.tile(0x6e5532), rgb(0x2a1d10), ss(-.2, .4, fbm(c.Q * 30, 3))), np.sin(c.Q[:, 1] * 700 + c.Q[:, 0] * 500) * .0006, np.full(c.n, .9))
def pants(c): col, h, r = cloth(0x35281b, 0x0d0907, 1., 800.)(c); m = fbm(c.Q * 6 + 20, 4); col = mix(col, rgb(0x5a4025), ss(.05, .4, m) * .55); col = mix(col, rgb(0x090605), ss(.05, .35, fbm(c.Q * 19 + 4, 4)) * .8); return mix(col, rgb(0x0e0a07), ss(.55, .15, c.Q[:, 1]) * .5), h, r
_coat = cloth(0x14120f, 0x0a0807, .8, 700., .92, .0016, 0x2b2620)
def coat(c):
    col, h, r = _coat(c); col = grime(c, col, .62)
    for q in (((.135, 1.34, .11), (.042, .050), .22, 0x2a241d), ((-.15, 1.02, .02), (.055, .046), -.3, 0x2b221a), ((.20, .92, -.02), (.050, .062), .12, 0x221f1b), ((-.05, 1.20, -.17), (.066, .055), .35, 0x2d251c), ((.10, .86, -.20), (.050, .070), -.2, 0x241d18), ((-.14, 1.55, -.13), (.040, .045), .1, 0x2a251f), ((-.150, 1.42, .11), (.030, .038), -.25, 0x2c2319)): col, h = patch(c, col, h, *q)
    # the edges are worn through to grey threads, the hem is stiff with mud
    return mud(c, col, h, r, .90, .34)
glass = lambda c: (c.tile(0x0b1016) * (1 + .5 * fbm(c.Q * 40, 2))[:, None], np.zeros(c.n), np.full(c.n, .06))
_pl_t, _pl_s, _pn, _bt = plaid('t'), plaid('s'), pants, cloth(0x2a1d13, 0x0c0806, .8, 200., .62, .0014)
def plt(c): col, h, r = _pl_t(c); return grime(c, col, .55), h, r
def pls(c):
    col, h, r = _pl_s(c); col = grime(c, col, .6); w = np.maximum(ss(.24, .02, np.linalg.norm(c.Q - WR[0], axis=1) - .06), ss(.24, .02, np.linalg.norm(c.Q - lerp(EL[1], WR[1], .56), axis=1) - .03)); f = fbm(c.Q * 40 + 3, 4); a = np.clip(w * (.7 + .9 * f), 0, 1); return mix(col, mix(c.tile(MUD), rgb(DRY), ss(-.1, .3, f)), a * .9), h + a * .001, r
def pnt(c): col, h, r = _pn(c); col, h = patch(c, grime(c, col, .4), h, (.10, .78, .09), (.045, .055), .15, 0x3a3024); return mud(c, col, h, r, .56, .22)
def bot(c): return mud(c, *_bt(c), .20, .2)
M.finish(OUT, {'sack': sack, 'tooth': tooth, 'rim': metal(0x26221e, 0x2b1a10, .4, .35), 'glass': glass, 'thread': flat(0x0c0908, .8), 'rope': rope, 'straw2': straw2, 'plaid': plt, 'sleeve': pls, 'pants': pnt, 'boot': bot, 'coat': coat, 'rust': rust, 'husk': husk}, strands((0xa8803c, 0x8a6428, 0x6a4a1e, 0xc09a50, 0x4e3616)))
