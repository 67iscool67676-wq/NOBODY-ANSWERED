"""Extra models: throwing rock, bottle, the man in the sack, the Watcher. Uses the tools in house_models.py.
Run: python more_models.py outdir models/h_house.js  ->  writes the new models into h_house.js, plus a preview"""
import sys, re, os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read()
cut = lambda a, b: src[src.index(a):src.index(b)]
exec(cut('import sys, json', '# ---- things pressing out')); exec(cut('def fuse(', '# 17 the thing'))
exp = cut('def export():', 'export()\n# ---- preview').replace("(ao * q) ** 1", "ao * q ** 1.9 * grime(co)").replace("OUT + '/h_house.js'", "OUT + '/h_more.js'")
from mathutils import noise
AMT = dict(rock=.9, sackman=.5, sackarm=.75, watcher=.7, watcharm=.7)
def grime(p): return 1 + AMT.get(NAME[0], .25) * (.6 * noise.noise(p * 9) + .4 * noise.noise(p * 34))
PH = {}
exp = exp.replace("elif mat == 'canvas':", "elif mat == 'photo': a_ = PH[id(me)]; u = (((co.x - a_[0]) / a_[2] + .5) * .5 + .5 * a_[4], ((co.y - a_[1]) / a_[3] + .5) * .5 + .5 * a_[5])\n                        elif mat == 'canvas':").replace("('paper', 'canvas')", "('paper', 'canvas', 'photo')").replace("ao * q ** 1.9", "ao * q ** (1. if name in ('doll', 'photo', 'duck', 'egg') else 1.9)")
NAME = ['']; exp = exp.replace("flat = name in", "NAME[0] = name; flat = name in"); W = HH = 1; exec(exp)
def robe(prof, folds=.12, n=72, seed=1, hem=.05, lean=0):
    """a hanging coat: rings of (height, half width, half depth), folds deepest at the bottom"""
    bm = bmesh.new(); R = []; top = prof[-1][0]
    for y, rx, rz in prof:
        k = max(0, 1 - y / (top * .72)); r = []
        for i in range(n):
            a = i / n * 2 * math.pi; f = 1 + folds * k * (math.sin(a * 9 + seed) * .6 + math.sin(a * 5 + seed * 2) * .4) + .012 * noise.noise(Vector((math.cos(a) * 3, y * 6, math.sin(a) * 3 + seed)))
            r.append(bm.verts.new((math.cos(a) * rx * f, y + (hem * (math.sin(a * 11 + seed) + .7 * math.sin(a * 7)) if y == prof[0][0] else 0), math.sin(a) * rz * f + lean * max(0, y - 1.0))))
        R.append(r)
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bm.faces.new(R[0]); bm.faces.new(R[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm2me(bm)
# ---- a rock that fits a hand ----
model('rock')
def rk(p):
    q = p.normalized(); d = 1 + .22 * noise.noise(q * 1.3) + .10 * noise.noise(q * 3.1)
    for n_ in ((.7, .6, .2), (-.5, .7, .5), (.2, -.9, .3), (-.8, -.1, -.6), (.3, .2, -.95), (.1, .35, .93)):   # broken faces
        v = Vector(n_).normalized(); h = q.dot(v) * d
        if h > .74: d -= (h - .74) * .85
    return q * (d + .025 * noise.noise(q * 9))
blob(.088, .066, .076, 0, 0, 0, 'stone', (.50, .47, .43), 4, f=rk)
# ---- an old bottle, middle at the origin so it spins ----
model('bottle'); B0 = TR(0, -.13, 0)
lathe([(.030, .004), (.039, .0), (.041, .02), (.041, .135), (.036, .158), (.018, .185), (.0145, .20), (.0145, .235), (.019, .238), (.019, .250), (.0145, .252)], 0, 0, 0, 'glass', 24, (.16, .40, .20), B0)
lathe([(.0418, .045), (.0424, .05), (.0424, .112), (.0418, .118)], 0, 0, 0, 'cloth', 24, (.62, .52, .34), B0); lathe([(.012, .25), (.0135, .254), (.012, .272), (.009, .274)], 0, 0, 0, 'cloth', 12, (.50, .34, .18), B0)
# ---- Annie's doll: cracked porcelain, one glass eye left, a lace dress nobody washed ----
model('doll'); PO = (.80, .70, .60); LA = (.66, .60, .50); DR = (.30, .10, .11); HR = (.085, .045, .025); rnd = random.Random(4)
def dh(p):
    q = p.copy(); f = max(0, p.z) ** .6; ax = abs(p.x); q.x *= 1 - .20 * max(0, -p.y - .1); q.z *= 1 - .10 * max(0, -p.y)
    for e in (-.36, .36): q -= p * (.13 if e < 0 else .30) * math.exp(-((p.x - e) ** 2 / .022 + (p.y - .04) ** 2 / .014)) * f          # eye sockets, the left one is a hole
    q.z += .13 * math.exp(-(p.x ** 2 / .005 + (p.y + .17) ** 2 / .009)) * f; q.z += .05 * math.exp(-(p.x ** 2 / .003 + (p.y + .02) ** 2 / .03)) * f      # button nose and bridge
    q.z += .075 * math.exp(-((ax - .46) ** 2 + (p.y + .30) ** 2) / .040) * f; q.z += .10 * math.exp(-(p.x ** 2 / .030 + (p.y + .74) ** 2 / .016)) * f         # round cheeks, small chin
    q.z += .065 * math.exp(-(p.x ** 2 / .016 + (p.y + .435) ** 2 / .0016)) * f; q.z += .070 * math.exp(-(p.x ** 2 / .010 + (p.y + .525) ** 2 / .0020)) * f; q.z -= .050 * math.exp(-(p.x ** 2 / .022 + (p.y + .478) ** 2 / .0006)) * f
    for e in (-.36, .36): q.z += .030 * math.exp(-((p.x - e) ** 2 / .030 + (p.y - .21) ** 2 / .002)) * f
    return q
HX, HY = 0, .485; blob(.090, .106, .094, HX, HY, .012, 'plain', PO, 6, f=dh); m_, k_, t_ = PARTS['doll'].pop(); add(m_, k_, t_, None, 180, [('DECIMATE', dict(ratio=.34))])
blob(.0215, .0215, .0205, .0325, HY + .0045, .0765, 'plain', (.95, .93, .88), 3); blob(.0125, .0125, .005, .0325, HY + .0035, .0945, 'plain', (.16, .30, .42), 3); blob(.0062, .0062, .004, .0325, HY + .0035, .0982, 'black', sub=2)
blob(.0180, .0190, .010, -.0325, HY + .004, .0790, 'black', sub=3)
for a in (-.5, -.2, .1, .4, .7): tube([(.0325 + math.sin(a) * .019, HY + .0045 + math.cos(a) * .0165, .0915), (.0325 + math.sin(a) * .026, HY + .0045 + math.cos(a) * .026, .0975)], .0011, .0003, 'black', 4)
for s_, t_ in ((-1, .12), (1, -.04)): tube([(s_ * .014, HY + .030 + t_ * .01, .1005), (s_ * .032, HY + .037, .0965), (s_ * .052, HY + .030, .083)], .0022, .0009, 'plain', 5, HR)
for s_ in (-1, 1): blob(.017, .014, .004, s_ * .047, HY - .034, .0770, 'plain', (.70, .30, .26), 3, M=None)
blob(.0125, .0050, .005, 0, HY - .0455, .0975, 'plain', (.52, .06, .07), 3); blob(.0095, .0058, .005, 0, HY - .0555, .0965, 'plain', (.52, .06, .07), 3)
def crk(pts, r=.0011):
    P_ = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        for t in (.33, .66, 1): P_.append(tuple(a[i] + (b[i] - a[i]) * t + rnd.uniform(-.0022, .0022) * (t < 1) for i in range(3)))
    o = []
    for p in P_:      # keep the crack on the skin of the face
        v = Vector(((p[0]) / .090, (p[1] - HY) / .106, max(.02, p[2] - .012) / .094)).normalized(); q = dh(v); o.append((q.x * .0905, HY + q.y * .1066, .012 + q.z * .0948))
    tube(o, r, r * .35, 'black', 4)
crk([(-.040, HY + .020, .08), (-.046, HY + .050, .07), (-.030, HY + .085, .05)], .0018); crk([(-.046, HY + .050, .07), (-.070, HY + .062, .045)]); crk([(-.034, HY - .014, .09), (-.046, HY - .045, .08), (-.036, HY - .075, .07)], .0016); crk([(-.046, HY - .045, .08), (-.068, HY - .052, .05)]); crk([(-.022, HY + .012, .09), (.004, HY + .040, .1), (.012, HY + .075, .07)])
def hair(p):
    q = p.copy()
    if p.z > .0 and p.y < .50 + .10 * math.sin(p.x * 7): q *= .86
    if p.y < -.25: q *= .9
    return q * (1 + .035 * math.sin(math.atan2(p.x, p.z + .001) * 26 + p.y * 2))
blob(.099, .114, .100, HX, HY + .003, .002, 'plain', HR, 4, f=hair)
for i in range(22):         # long ringlets, some fallen out
    a = 1.02 + i / 21 * 4.24; x, z = math.sin(a) * .094, math.cos(a) * .092; L = rnd.uniform(.12, .20) * (.55 if rnd.random() < .16 else 1); r_ = .0095; n_ = 18
    tube([(x * (1 + .16 * t / n_) + math.cos(t * 1.4 + i) * r_ * min(1, t / 4), HY + .035 - L * t / n_, z * (1 + .12 * t / n_) + math.sin(t * 1.4 + i) * r_ * min(1, t / 4)) for t in range(n_)], .0085, .0042, 'plain', 5, tuple(c * rnd.uniform(.7, 1.5) for c in HR))
for i in range(9): x = -.056 + i * .014; tube([(x * .7, HY + .098, .050), (x, HY + .072, .083 - abs(x) * .35), (x * 1.08, HY + .043 + rnd.uniform(-.006, .006), .0985 - abs(x) * .45)], .0085, .0030, 'plain', 6, tuple(c * rnd.uniform(.8, 1.5) for c in HR))
for s_ in (-1, 1): blob(.030, .017, .010, .034 + s_ * .024, HY + .104, .030, 'cloth', DR, 3, TR(0, 0, 0, 0, 0, 0)); tube([(.034, HY + .104, .034), (.034 + s_ * .020, HY + .070, .062), (.034 + s_ * .026, HY + .045, .072)], .0065, .0040, 'cloth', 5, DR)
blob(.010, .010, .010, .034, HY + .104, .036, 'cloth', DR, 2)
add(robe([(.022, .180, .165), (.07, .172, .155), (.15, .130, .112), (.22, .092, .078), (.27, .078, .064), (.33, .082, .062), (.372, .060, .048), (.392, .028, .027)], .20, 84, seed=3, hem=.014), 'cloth', DR, None, 180)
for y, rr_, dd in ((.030, .184, .010), (.052, .180, .007)):      # lace at the hem
    n = 96; bm = bmesh.new(); A = [bm.verts.new((math.cos(i / n * 6.2832) * rr_ * (1 + .05 * math.sin(i / n * 6.2832 * 9)), y + .012, math.sin(i / n * 6.2832) * rr_ * .93 * (1 + .05 * math.sin(i / n * 6.2832 * 9)))) for i in range(n)]; B = [bm.verts.new((v.co.x * 1.06, y - dd - .006 * (i % 3 == 0), v.co.z * 1.06)) for i, v in enumerate(A)]
    for i in range(n): bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i])); bm.faces.new((B[i], B[(i + 1) % n], A[(i + 1) % n], A[i])) if False else None
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.0025); add(bm2me(bm), 'cloth', LA, None, 60)
n = 60; bm = bmesh.new(); A = [bm.verts.new((math.cos(i / n * 6.2832) * .034, .392, math.sin(i / n * 6.2832) * .032)) for i in range(n)]; B = [bm.verts.new((math.cos(i / n * 6.2832) * (.082 + .007 * (i % 5 != 0)), .368 + .008 * math.sin(i / n * 6.2832 * 10), math.sin(i / n * 6.2832) * (.070 + .007 * (i % 5 != 0)))) for i in range(n)]
for i in range(n): bm.faces.new((A[i], B[i], B[(i + 1) % n], A[(i + 1) % n]))
bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.003); add(bm2me(bm), 'cloth', LA, None, 60)
box(.150, .016, .004, 0, .272, .066, 'cloth', .002, LA)
for s_ in (-1, 1):
    blob(.034, .036, .032, s_ * .084, .338, .004, 'cloth', DR, 4, f=lambda p: p * (1 + .07 * math.sin(math.atan2(p.x, p.z) * 11))); tube([(s_ * .098, .322, .006), (s_ * .132, .262, .030), (s_ * .128, .214, .072)], .0170, .0140, 'plain', 10, PO); lathe([(.020, 0), (.024, .006), (.019, .012)], 0, 0, 0, 'cloth', 16, LA, TR(s_ * .103, .306, .010, .35, 0, s_ * .5))
    W_ = Vector((s_ * .127, .205, .082)); blob(.0135, .0150, .0100, *W_, 'plain', PO, 3)
    for i in range(4): f_ = Vector((s_ * (.007 - i * .0052), -.013, .008)); tube([tuple(W_ + f_ * .6), tuple(W_ + f_ * 1.5 + Vector((0, -.002, .003))), tuple(W_ + f_ * 2.1 + Vector((0, -.004, .001)))], .0040, .0026, 'plain', 6, PO)
    tube([tuple(W_), tuple(W_ + Vector((-s_ * .012, -.002, .012)))], .0044, .0030, 'plain', 6, PO)
    tube([(s_ * .055, .072, .090), (s_ * .072, .064, .170), (s_ * .080, .044, .262)], .0290, .0205, 'cloth', 14, LA)
    for k in range(4): t = .25 + k * .22; tube([(s_ * (.064 + .016 * t), .069 - .020 * t, .130 + .125 * t), (s_ * (.0644 + .016 * t), .0688 - .020 * t, .137 + .125 * t)], .0275 - .0052 * t, .0272 - .0052 * t, 'cloth', 14, DR)
    blob(.0240, .0300, .0400, s_ * .082, .044, .290, 'leather', (.030, .022, .022), 3, f=lambda p: Vector((p.x * (1 + .12 * max(0, p.z)), p.y * (1 + .25 * max(0, p.y) * (p.z > 0)), p.z))); tube([(s_ * .082 - .022, .046, .272), (s_ * .082, .058, .264), (s_ * .082 + .022, .046, .272)], .0035, .0035, 'leather', 5, (.030, .022, .022)); blob(.004, .004, .003, s_ * .082 + .022, .050, .272, 'brass', sub=2)
# ---- the family photograph: three real faces, one of them scratched away ----
model('photo'); MF = TR(0, .17, 0, -.2); rnd = random.Random(8)
for w, h, x, y in ((.285, .030, 0, .165), (.285, .030, 0, -.165), (.030, .36, .1275, 0), (.030, .36, -.1275, 0)): box(w, h, .022, x, y, 0, 'brass', .007, M=MF, seg=3)
for w, h, x, y in ((.232, .008, 0, .148), (.232, .008, 0, -.148), (.008, .30, .110, 0), (.008, .30, -.110, 0)): box(w, h, .030, x, y, 0, 'brass', .003, (.7, .7, .7), M=MF)
for sx in (-1, 1):
    for sy in (-1, 1): blob(.017, .017, .008, sx * .1275, sy * .165, .012, 'brass', sub=3, M=MF)
box(.225, .30, .006, 0, 0, -.004, 'paper2', .001, (.42, .36, .27), M=MF)
def oval(cx, cy, w, h, z, qx, qy):
    n = 40; bm = bmesh.new(); c = bm.verts.new((cx, cy, z)); R_ = [bm.verts.new((cx + math.cos(i / n * 6.2832) * w / 2, cy + math.sin(i / n * 6.2832) * h / 2, z)) for i in range(n)]
    for i in range(n): bm.faces.new((c, R_[i], R_[(i + 1) % n]))
    me = add(bm2me(bm), 'photo', (.86, .80, .68), MF, 30); PH[id(me)] = (cx, cy + .17, w, h, qx, qy); tube([(cx + math.cos(i / 36 * 6.2832) * w / 2, cy + math.sin(i / 36 * 6.2832) * h / 2, z) for i in range(37)], .0024, .0024, 'brass', 6, M=MF)
oval(-.050, .062, .094, .124, .0015, 0, 1); oval(.052, .062, .094, .124, .0015, 1, 1); oval(0, -.076, .082, .108, .0015, 0, 0)
for i in range(26): a = rnd.uniform(-.5, .5); x, y = .052 + rnd.uniform(-.012, .012), .070 + rnd.uniform(-.020, .024); L = rnd.uniform(.012, .026); tube([(x - math.cos(a) * L, y - math.sin(a) * L, .0030), (x + math.cos(a) * L, y + math.sin(a) * L, .0030)], .0011, .0007, 'plain', 4, (.82, .78, .70), MF)
box(.03, .2, .008, 0, -.03, -.05, 'wood', .003, M=MF @ TR(0, 0, 0, .35))
# ---- a rubber duck. It has seen everything that happened in that bath ----
model('duck'); YE = (.95, .66, .05)
def bd(p): q = p.copy(); q.y += .55 * max(0, -p.z - .35) * (p.y > -.2); q.y = max(q.y, -.62); return q
blob(.052, .042, .066, 0, .028, 0, 'rubber', YE, 5, f=bd); blob(.034, .034, .034, 0, .090, .030, 'rubber', YE, 5)
blob(.019, .0065, .020, 0, .086, .066, 'rubber', (.90, .24, .03), 4, f=lambda p: Vector((p.x, p.y + .5 * p.z * p.z, p.z))); blob(.015, .0050, .015, 0, .079, .062, 'rubber', (.75, .18, .03), 3)
for s_ in (-1, 1): blob(.0062, .0072, .004, s_ * .0145, .098, .0605, 'black', sub=3); blob(.0018, .0018, .0014, s_ * .0145 + .0018, .1005, .0643, 'plain', (1, 1, 1), 1); blob(.012, .022, .036, s_ * .049, .034, -.008, 'rubber', YE, 4, TR(0, 0, 0, 0, 0, 0))
# ---- a golden egg, engraved ----
model('egg')
blob(.040, .054, .040, 0, .054, 0, 'gold', (1, 1, 1), 5, f=lambda p: p * (1 - .12 * p.y * p.y * (p.y > 0)) * (1 - .018 * (abs(p.y) < .30) * (math.sin(math.atan2(p.x, p.z) * 14 + p.y * 16) > .55) - .02 * (abs(abs(p.y) - .34) < .022)))
for i in range(8): a = i / 8 * 6.2832; blob(.0052, .0052, .0040, math.sin(a) * .0402, .054, math.cos(a) * .0402, 'plain', (.45, .02, .03), 2)

# ---- the man in the bandages (model name: sackman): small, thin, polite. He only ever wants you to follow ----
SK = (.60, .47, .30); CT = (.17, .15, .13); SKIN = (.50, .42, .35)
model('sackman')
add(robe([(.42, .235, .185), (.62, .215, .165), (.86, .175, .135), (1.02, .165, .125), (1.18, .195, .125), (1.30, .205, .115), (1.37, .13, .085), (1.42, .05, .05)], .10, seed=2), 'cloth', CT, None, 180)
for s in (-1, 1):
    limb_([(s * .095, .55, 0), (s * .10, .30, .02), (s * .095, .07, -.01)], [.062, .052, .047]); blob(.052, .040, .115, s * .10, .04, .045, 'plain', (.10, .075, .06), 3)
    pillow(.085, .012, .012, s * .10, 1.10, .118, 'cloth', (.10, .09, .08))
for i in range(4): blob(.013, .013, .006, .012, 1.22 - i * .115, .122 - i * .002 + (.012 if i > 1 else 0), 'plain', (.45, .40, .32), 2)
PARTS['sackman'] = [(m, 'cloth' if t == (1, 1, 1) else k, CT if t == (1, 1, 1) else t) for m, k, t in PARTS['sackman']]
# his head is wound in old bandages, one eye looks out, and he keeps his round hat on
def sk(p):
    q = p.copy(); fr = p.z > 0; d = 0
    for i, (nx, ny, nz, f, o) in enumerate(((.10, .98, .16, 4.3, .1), (-.42, .88, .20, 4.0, .45), (.46, .86, -.10, 3.8, .2), (.16, .80, .58, 3.4, .7))):   # layers of cloth strips, each one lies over the edge of the next
        u = (p.x * nx + p.y * ny + p.z * nz) * f + o + .10 * noise.noise(p * 2.2 + Vector((i, 0, 0))); k = u - math.floor(u); d = max(d, (.050 - .010 * i) * min(1, k * 9) * (1 - .55 * k))
    q *= 1 + d + .012 * noise.noise(p * 7); q.x *= 1 - .30 * max(0, -p.y - .1)
    q.z += .10 * math.exp(-(p.x ** 2 / .020 + (p.y + .05) ** 2 / .05)) * fr
    q -= p * .15 * math.exp(-((p.x + .36) ** 2 + (p.y - .08) ** 2) / .050) * fr
    q -= p * .24 * math.exp(-((p.x - .38) ** 2 / .050 + (p.y - .08) ** 2 / .018)) * fr
    q -= p * .09 * math.exp(-((p.y + .46) ** 2) / .006) * (abs(p.x) < .42) * fr; return q
BD = (1.18, 1.10, .94); HT = (.085, .078, .078)
MH = TR(.02, 1.60, .015, .10, 0, -.10); blob(.098, .140, .114, 0, 0, 0, 'cloth', BD, 5, MH, sk)
blob(.0185, .0165, .014, .0365, .0115, .0760, 'plain', (.92, .88, .78), 3, MH); blob(.0062, .0062, .004, .0360, .0115, .0890, 'black', sub=2, M=MH); blob(.0020, .0020, .0016, .0375, .0140, .0922, 'flame', sub=1, M=MH)
MHT = MH @ TR(0, .070, -.010, -.10, 0, .05); lathe([(.0, .018), (.100, .016), (.158, .000), (.176, .012), (.178, .020), (.160, .010), (.110, .026), (.1115, .060), (.108, .100), (.092, .132), (.055, .150), (.0, .154)], 0, 0, 0, 'cloth', 40, HT, MHT)
lathe([(.1135, .028), (.1150, .030), (.1142, .052), (.1120, .054)], 0, 0, 0, 'cloth', 40, (.03, .028, .03), MHT)
for y in (0, .012, .024): lathe([(.046, 1.405 + y), (.056, 1.412 + y), (.048, 1.420 + y)], .01, 0, 0, 'cloth', 18, BD)
blob(.043, .060, .043, .012, 1.455, .004, 'cloth', BD, 3)
tube([(.03, 1.43, .055), (.055, 1.36, .105), (.050, 1.25, .135), (.062, 1.14, .140)], .012, .007, 'cloth', 6, BD)   # a loose end hangs down
# his left hand holds the edge of the wall
def hold(): limb_([(-.185, 1.29, 0), (-.27, 1.06, .07), (-.20, 1.10, .24)], [.056, .045, .036], 10)
fuse('sackman', hold, 'cloth', CT, .011, .35)
def hh(): claw_hand((-.20, 1.10, .24), (.15, .75, .55), 1, .75)
fuse('sackman', hh, 'plain', SKIN, .006, .4)
model('sackarm')   # hangs from the shoulder at the origin, straight down
def arm(): limb_([(0, 0, 0), (.02, -.27, .02), (.0, -.50, .05)], [.057, .046, .037], 10)
fuse('sackarm', arm, 'cloth', CT, .011, .35)
def fingers(L, up=0):
    blob(.030, .046, .020, 0, -.555, .055, 'plain', sub=3); limb_([(0, -.48, .05), (0, -.55, .055)], [.022, .022])
    limb_([(-.012, -.59, .055), (-.014, -.65 * 1 - .03 * L, .058), (-.014, -.70 - .06 * L, .058)], [.0105, .0095, .006], 7)
    for i in range(3): x = .004 + i * .015; limb_([(x, -.595, .055), (x, -.625, .082), (x, -.590, .098)], [.0105, .010, .008], 7)
    limb_([(.026, -.545, .055), (.040, -.575, .075), (.026, -.60, .090)], [.011, .010, .008], 7)
fuse('sackarm', lambda: fingers(1), 'plain', SKIN, .005, .4)
# ---- the Watcher: the night watchman nobody buried. Too tall, no mouth, and it does not blink ----
WC = (.105, .105, .125); WS = (.60, .56, .50)
model('watcher')
add(robe([(.03, .335, .27), (.25, .305, .245), (.70, .235, .19), (1.15, .185, .15), (1.45, .195, .145), (1.72, .24, .15), (1.92, .225, .13), (2.00, .13, .09), (2.06, .055, .055)], .15, seed=4, hem=.035), 'cloth', WC, None, 180)
add(robe([(1.42, .325, .225), (1.55, .315, .215), (1.75, .285, .19), (1.92, .24, .155), (2.01, .15, .11), (2.05, .09, .08)], .09, seed=7, hem=.022), 'cloth', tuple(c * .8 for c in WC), None, 180)
add(robe([(1.97, .115, .100), (2.05, .125, .110), (2.13, .118, .100), (2.14, .100, .085)], .02, seed=3, hem=0), 'cloth', tuple(c * .65 for c in WC), None, 180)
for i in range(6): blob(.016, .016, .008, .035, 1.36 - i * .16, .150 + (.0 if i < 2 else (i - 1) * .018), 'brass', sub=2)
def hd2(p):
    q = p.copy(); fr = p.z > 0
    for s in (-1, 1): q -= p * .30 * math.exp(-((p.x - s * .40) ** 2 + (p.y - .13) ** 2) / .040) * fr; q -= p * .14 * math.exp(-((abs(p.x) - .72) ** 2 + (p.y + .28) ** 2) / .05) * .5
    q.z += .10 * math.exp(-(p.x ** 2 / .010 + (p.y + .02) ** 2 / .05)) * fr; q.z += .05 * math.exp(-((p.y - .36) ** 2) / .012) * fr * (abs(p.x) < .7); q.x *= 1 - .26 * max(0, -p.y)
    q -= p * .035 * math.exp(-((p.y + .42) ** 2) / .006) * (abs(p.x) < .4) * fr; return q * (1 + .012 * noise.noise(p * 6))   # skin grown over where a mouth was
MW = TR(0, 2.215, .035, .16, 0, .07); blob(.105, .172, .122, 0, 0, 0, 'plain', WS, 5, MW, hd2); limb_([(0, 1.98, 0), (0, 2.12, .02)], [.050, .046]); PARTS['watcher'][-3:] = [(m, 'plain', WS) for m, _, _ in PARTS['watcher'][-3:]]
for s in (-1, 1):
    blob(.0325, .0350, .027, s * .0425, .023, .081, 'plain', (.93, .90, .82), 4, MW); blob(.0085, .0085, .005, s * .0415, .023, .1058, 'black', sub=2, M=MW); blob(.0026, .0026, .002, s * .0415 + .003, .027, .1105, 'flame', sub=1, M=MW)
    lathe([(.0325, -.003), (.0370, 0), (.0325, .003)], 0, 0, 0, 'plain', 20, (.34, .20, .18), MW @ Matrix.Translation((s * .0415, .023, .092)) @ Matrix.Rotation(math.pi / 2, 4, 'X')); blob(.012, .034, .020, s * .101, .0, .0, 'plain', WS, 3, MW)
rnd.seed(5)
for i in range(34):   # a few long thin hairs
    a = rnd.uniform(.15, math.pi - .15) + math.pi; x = math.cos(a) * .098; z = math.sin(a) * .105; tube([(x * .75, .150, z * .75 + .02), (x * 1.06, .08, z * 1.05), (x * 1.12, -.08, z * 1.10), (x * 1.15 + rnd.uniform(-.02, .02), -.20 - rnd.uniform(0, .08), z * 1.0)], .0036, .0014, 'plain', 4, (.42, .40, .37), MW)
box(.055, .07, .010, -.115, 1.60, .222, 'brass', .004, M=TR(0, 0, 0))   # his badge
# the hand with the staff and the dead lantern
def warm_(): limb_([(-.25, 1.88, .02), (-.36, 1.48, .06), (-.35, 1.22, .28)], [.070, .055, .046], 10)
fuse('watcher', warm_, 'cloth', WC, .012, .3); fuse('watcher', lambda: claw_hand((-.35, 1.22, .28), (.1, -.35, .9), 1, .9), 'plain', WS, .006, .4)
lathe([(.019, 0), (.021, .02), (.016, .5), (.018, 1.3), (.015, 2.36), (.022, 2.38), (.012, 2.42)], -.365, 0, .345, 'wood', 10); tube([(-.365, 2.34, .345), (-.40, 2.40, .40), (-.40, 2.37, .47), (-.40, 2.30, .48)], .009, .007, 'iron', 7)
ML = TR(-.40, 2.03, .48)
for y, r in ((0, .062), (.19, .058)): lathe([(r * .8, y), (r, y + .006), (r, y + .018), (r * .6, y + .026)], 0, 0, 0, 'iron', 14, M=ML)
for i in range(4): a = i * math.pi / 2 + .4; tube([(math.cos(a) * .052, .02, math.sin(a) * .052), (math.cos(a) * .050, .195, math.sin(a) * .050)], .0045, .0045, 'iron', 5, M=ML)
lathe([(.040, .024), (.043, .06), (.041, .15), (.036, .188)], 0, 0, 0, 'mirror', 14, M=ML); lathe([(.030, .215), (.012, .245), (.010, .262)], 0, 0, 0, 'iron', 12, M=ML)
model('watcharm')
def warm2(): limb_([(0, 0, 0), (.03, -.40, .01), (0, -.76, .05)], [.070, .055, .045], 10)
fuse('watcharm', warm2, 'cloth', WC, .012, .3)
def f2():
    blob(.034, .055, .022, 0, -.83, .055, 'plain', sub=3); limb_([(0, -.74, .05), (0, -.82, .055)], [.025, .025]); limb_([(-.014, -.87, .055), (-.016, -.98, .060), (-.016, -1.09, .056)], [.0115, .010, .005], 7)
    for i in range(3): x = .005 + i * .016; limb_([(x, -.875, .055), (x, -.915, .085), (x, -.87, .105)], [.0115, .0105, .008], 7)
    limb_([(.030, -.82, .055), (.046, -.86, .08), (.030, -.89, .095)], [.012, .011, .008], 7)
fuse('watcharm', f2, 'plain', WS, .0055, .4)
export()
if len(sys.argv) > 2:
    p = sys.argv[2]; old = json.loads(open(p).read()[len('window.HMODELS='):].rstrip().rstrip(';')); new = json.loads(open(OUT + '/h_more.js').read()[len('window.HMODELS='):].rstrip(';')); old.update(new); open(p, 'w').write('window.HMODELS=' + json.dumps(old, separators=(',', ':')) + ';'); print('merged', list(new))
# ---- preview ----
C = dict(wood=(.16, .07, .035), brass=(.5, .35, .12), iron=(.05, .05, .055), black=(.005, .005, .005), flame=(1, .6, .2), mirror=(.1, .12, .13), cloth=(.5, .5, .5), plain=(.6, .6, .6))
C.update(stone=(.5, .48, .45), glass=(.1, .25, .12), burlap=(.6, .47, .3), leather=(.1, .05, .04), photo=(.6, .5, .4), paper2=(.6, .5, .4), rubber=(.9, .6, .1), gold=(.9, .6, .2))
P0 = dict(rock=(-1.2, .9, 0, 5), bottle=(-.55, .9, 0, 3.2), sackman=(.5, 0, 0, 1), sackarm=(.5 + .185, 1.29, 0, 1), watcher=(1.9, 0, 0, 1), watcharm=(1.9 + .25, 1.88, 0, 1))
for name, parts in PARTS.items():
    if name not in P0: continue
    for me, mat, t in parts:
        mt = bpy.data.materials.new(mat); mt.use_nodes = True; p = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = tuple(a * b for a, b in zip(C[mat], t)) + (1,); p.inputs['Roughness'].default_value = .7
        me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); x, y, z, s = P0[name]; ob.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Translation((x, y, z)) @ Matrix.Rotation(.8 if name == 'watcharm' else 0, 4, 'Z') @ Matrix.Scale(s, 4)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.resolution_x = 1300; sc.render.resolution_y = 780
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.12, .13, .16, 1)
for lx, e in ((-1.5, 90), (2.6, 140)):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = .5; l.color = (1, .85, .66); o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = (lx, -2.6, 2.4); o.rotation_euler = (Vector((lx * .4, 0, 1.3)) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 4.4; cam.location = (.45, -6, 1.5); cam.rotation_euler = (Vector((.45, 0, 1.22)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = OUT + '/more.png'; bpy.ops.render.render(write_still=True)
