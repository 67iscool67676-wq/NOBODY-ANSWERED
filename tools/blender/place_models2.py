"""Models for the funfair, the ship and the dark forest. Uses the helpers and the exporter of house_models.py.
Run: python place_models2.py outdir [preview]  ->  outdir/h_places2.js"""
import os
HERE = os.environ.get('HM_DIR') or os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, 'house_models.py')).read()
_all = SRC[:SRC.index("# 1 wall with a portrait")]
exec(_all)
from mathutils.geometry import tessellate_polygon
P = math.pi; rnd = random.Random(77); u = rnd.uniform
def mul(c, k): return tuple(q * k for q in c)
RED = (.62, .06, .05); CRM = (.86, .78, .60); YEL = (.95, .62, .10); BLU = (.10, .22, .46); GRN = (.12, .34, .20); DK = (.12, .10, .09)
def leaves(pts, s, mat, tint, flat=0):
    """many small two sided leaves in one mesh"""
    bm = bmesh.new()
    for x, y, z in pts:
        a = u(0, 6.283); b = u(-1.1, 1.1) * (1 - flat); d = Vector((math.cos(a) * math.cos(b), math.sin(b), math.sin(a) * math.cos(b))); q = d.cross(Vector((u(-1, 1), 1, u(-1, 1)))).normalized(); k = s * u(.6, 1.3); c = Vector((x, y, z)); up = d.cross(q) * k * .12
        v = [c - d * k, c + q * k * .42 + up, c + d * k, c - q * k * .42 + up]
        for o in (0, 1):
            w = [bm.verts.new(p) for p in v]; bm.faces.new(w if o else w[::-1])
    add(bm2me(bm), mat, tint, None, 30)
def trunk(x, z, r, h, y0=0, n=9, rings=7, lean=.05, mat='wood', tint=(1, 1, 1), root=1.35, zs=1., clamp=None):
    bm = bmesh.new(); R = []; ph = u(0, 6); lx = u(-lean, lean); lz = u(-lean, lean) * .4; rid = [u(.82, 1.16) for _ in range(n)]
    for k in range(rings):
        t = k / (rings - 1); y = y0 + h * t; f = (root - 1) * math.exp(-t * h * 3.2) + 1 - .16 * t; cx = x + lx * math.sin(t * 3 + ph) ; cz = z + lz * math.sin(t * 2.4 + ph)
        ring = []
        for i in range(n):
            a = i / n * 6.283 + t * .5; q = r * f * rid[i] * u(.93, 1.07); X = cx + math.cos(a) * q; Z = cz - math.sin(a) * q * zs
            if clamp: X = max(-clamp, min(clamp, X))
            ring.append(bm.verts.new((X, y, Z)))
        R.append(ring)
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(R[0][::-1]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, tint, None, 50)
def twig(p, d, L, r, tint=(.8, .8, .8), k=4, n=5):
    pts = [Vector(p)]; d = Vector(d).normalized()
    for i in range(k): d = (d + Vector((u(-.35, .35), u(-.25, .35), u(-.25, .25)))).normalized(); pts.append(pts[-1] + d * L / k)
    tube([q[:] for q in pts], r, r * .25, 'wood', n, tint); return pts
def ring(R, r, x, y, z, mat, n=14, m=5, tint=(1, 1, 1), M=None, a0=0, a1=6.2832):
    full = a1 - a0 > 6.2; bm = bmesh.new(); V = []
    for i in range(n if full else n + 1):
        a = a0 + (a1 - a0) * i / n; V.append([bm.verts.new((math.cos(a) * (R + math.cos(b) * r), math.sin(a) * (R + math.cos(b) * r), math.sin(b) * r)) for b in [j / m * 6.283 for j in range(m)]])
    L = list(zip(V, V[1:] + ([V[0]] if full else [])))
    for a, b in L:
        for j in range(m): bm.faces.new((a[j], b[j], b[(j + 1) % m], a[(j + 1) % m]))
    if not full: bm.faces.new(V[0]); bm.faces.new(V[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), 60)
def rivets(pts, z, M, r=.014, mat='plain', tint=(.5, .5, .46)):
    bm = bmesh.new()
    for x, y in pts:
        a = [bm.verts.new((x + math.cos(i * 1.257) * r, y + math.sin(i * 1.257) * r, z)) for i in range(5)]; c = bm.verts.new((x, y, z + r * .75))
        for i in range(5): bm.faces.new((a[i], a[(i + 1) % 5], c))
    add(bm2me(bm), mat, tint, M, 180)
def sheet(w, h, x, y, z, mat, tint, M, H=None, nx=2, ny=2): relief(w, h, x, y, z, H or (lambda X, Y: X * 0), mat, nx, ny, tint, M)
PH = HH - .84; PY = .84 + PH / 2
# ============ one fist sized hole, the same place and size as in the house ============
CY = 1.42; OUTL = []
for _i in range(26):
    _a = -P / 2 - _i / 26 * 2 * P; _r = (.235 if _i % 2 else .175) * u(.86, 1.16); OUTL.append((math.cos(_a) * _r * 1.02, CY + math.sin(_a) * _r * 1.12))
def holed(src, dst, zp, strip, stint, shard_t, mats=('paper',)):
    global CUR
    model(dst); bm = bmesh.new(); A = [bm.verts.new((x, y, -.5)) for x, y in OUTL]; B = [bm.verts.new((x, y, .5)) for x, y in OUTL]; n = len(OUTL); bm.faces.new(A[::-1]); bm.faces.new(B)
    for i in range(n): bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); co = bpy.data.objects.new('cut', bm2me(bm)); bpy.context.collection.objects.link(co)
    for me, mat, t in PARTS[src]:
        if mat in mats: continue
        ys = [v.co.y for v in me.vertices]; xs = [v.co.x for v in me.vertices]
        if min(ys) > CY + .33 or max(ys) < CY - .33 or min(xs) > .33 or max(xs) < -.33: PARTS[dst].append((me, mat, t)); continue
        if t == 'leaf' or mat == 'cloth': continue
        ob = bpy.data.objects.new('b', me.copy()); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('b', 'BOOLEAN'); m.object = co; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
        me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob)
        if len(me2.polygons): me2.shade_smooth(); me2.set_sharp_from_angle(angle=math.radians(35)); PARTS[dst].append((me2, mat, t))
    bpy.data.objects.remove(co)
    for M in (Matrix(), BACK):
        b = .0 if zp[1] else .84; out = [(-W / 2, b), (W / 2, b), (W / 2, HH), (-W / 2, HH)]; hole = [(-x, y) for x, y in OUTL] if M is BACK else OUTL
        V1 = [Vector((x, y, zp[0])) for x, y in out]; V2 = [Vector((x, y, zp[0])) for x, y in hole]; F = tessellate_polygon([V1, V2]); me = bpy.data.meshes.new('p'); me.from_pydata([v[:] for v in V1 + V2], [], [tuple(f) for f in F]); me.update()
        bm = bmesh.new(); bm.from_mesh(me)
        for f in bm.faces:
            f.normal_update()
            if f.normal.z < 0: f.normal_flip()
        bm.to_mesh(me); bm.free(); add(me, 'paper', (1, 1, 1), M, 180)
    if strip:
        bm = bmesh.new(); a = [bm.verts.new((x, y, -strip)) for x, y in OUTL]; b = [bm.verts.new((x, y, strip)) for x, y in OUTL]
        for i in range(n):
            f = bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i])); f.normal_update(); c = f.calc_center_median()
            if f.normal.x * -c.x + f.normal.y * (CY - c.y) < 0: f.normal_flip()
        add(bm2me(bm), 'plain', stint, None, 20)
    for M in (Matrix(), BACK):
        for i in range(0, n, 2):
            x, y = OUTL[i]; d = Vector((x, y - CY, 0)).normalized(); s = Vector((-d.y, d.x, 0)); p = Vector((x, y, zp[0] + .004)) + d * .01; w = u(.02, .045); L = u(.05, .12); tip = p - d * L * .5 + Vector((0, 0, u(.03, .07)))
            bm = bmesh.new(); q = [p + s * w, p - s * w, tip]; e = Vector((0, 0, -.008))
            for o in (0, 1):
                v = [bm.verts.new(c + e * o) for c in q]; f = bm.faces.new(v if (o == 0) else v[::-1])
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', shard_t, M, 25)
# =====================================================================  THE FUNFAIR
def pk_low(M):
    box(W, .84, .05, 0, .42, .035, 'wood', 0, (.62, .62, .62), M); box(W, .06, .09, 0, .86, .05, 'plain', .015, YEL, M, 2); box(W, .10, .075, 0, .05, .045, 'plain', .01, mul(RED, .5), M)
    for i in range(6):
        x = -W / 2 + W / 12 + i * W / 6; box(W / 6 - .02, .70, .02, x, .46, .068, 'plain', .008, mul(RED if i % 2 else CRM, u(.45, .6)), M)
        if i % 2 == 0:
            pts = [(math.cos(P / 2 + k * P / 5) * (.105 if k % 2 == 0 else .045), math.sin(P / 2 + k * P / 5) * (.105 if k % 2 == 0 else .045)) for k in range(10)]; bm = bmesh.new(); c = bm.verts.new((x, .48, .095)); v = [bm.verts.new((x + a, .48 + b, .082)) for a, b in pts]
            for k in range(10): bm.faces.new((v[k], v[(k + 1) % 10], c))
            add(bm2me(bm), 'plain', mul(YEL, .8), M, 20)
def pk_top(M):
    # a scalloped edge under the ceiling, and a rope of bulbs
    for i in range(8):
        x = -W / 2 + W / 16 + i * W / 8; bm = bmesh.new(); w = W / 16 - .004; pr = [(-w, .20)] + [(-w * math.cos(k * P / 6), -.07 * math.sin(k * P / 6)) for k in range(7)] + [(w, .20)]; f = [bm.verts.new((x + a, HH - .20 + b, .098 + (.008 if i % 2 else 0))) for a, b in pr]; bm.faces.new(f); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.012); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'cloth', mul(YEL if i % 2 else RED, 1.0), M, 30)
fold = lambda X, Y: .020 * np.sin(X * 17.3 + .5 * np.sin(Y * 2.1)) * (1 - .35 * (Y + PH / 2) / PH) + .012 * np.sin(X * 7.1 + 1.2) + .02
model('pk_wall')
def F(M): pk_low(M); sheet(W, PH, 0, PY, .045, 'paper', (1, 1, 1), M, fold, 46, 5); pk_top(M)
both(F)
model('pk_face')
def F(M):
    pk_low(M)
    def H(X, Y):
        h = X * 0
        for q in (face(X, Y, -.50, .02, .27, .15), hand(X, Y, -.05, .10, .20, .3), hand(X, Y, -.95, -.08, .19, -.25), face(X, Y, .62, -.12, .24, -.2), hand(X, Y, .98, .16, .17, -.35)): h = smax(h, q, .04)
        return h * 1.2 * np.clip((1.10 - np.abs(X)) / .08, 0, 1) * np.clip((.44 - Y) / .12, 0, 1) * np.clip((Y + .72) / .06, 0, 1) + fold(X, Y) * .7
    sheet(W, PH, 0, PY, .045, 'paper', (1, 1, 1), M, H, 48, 32); pk_top(M)
both(F)
holed('pk_wall', 'pk_hole', (.06, 0), .06, mul(CRM, .4), mul(RED, .8))
def teddy(x, y, z, s, t, ry, M):
    T = M @ TR(x, y, z, 0, ry); k = lambda *a, **q: blob(*a, sub=1, M=T, **q)
    k(.075 * s, .085 * s, .065 * s, 0, .085 * s, 0, 'wool', t); k(.062 * s, .058 * s, .056 * s, 0, .205 * s, .005, 'wool', t)
    for a in (-1, 1): k(.024 * s, .024 * s, .014 * s, a * .048 * s, .252 * s, 0, 'wool', mul(t, .8)); k(.03 * s, .03 * s, .055 * s, a * .05 * s, .03 * s, .055 * s, 'wool', t); k(.009 * s, .009 * s, .006 * s, a * .024 * s, .215 * s, .056 * s, 'black')
    k(.026 * s, .02 * s, .022 * s, 0, .188 * s, .05 * s, 'wool', mul(CRM, .8))
model('pk_shelf')
def F(M):
    box(W, HH, .03, 0, HH / 2, -.005 if M is BACK else 0, 'wood', 0, (.3, .3, .3), M)
    for s in (-1, 1): box(.07, HH, .22, s * (W / 2 - .035), HH / 2, .11, 'plain', .01, mul(RED, .6), M)
    ys = [.30, .78, 1.26, 1.74, HH - .05]
    box(W - .1, .28, .20, 0, .14, .10, 'wood', .008, (.7, .7, .7), M)
    for y in ys: box(W - .1, .035, .21, 0, y, .105, 'plain', .008, mul(YEL, .5), M)
    for a in ys[:-1]:
        x = -W / 2 + .20
        while x < W / 2 - .15:
            r = rnd.random()
            if r < .26: teddy(x, a + .018, .10, u(1.0, 1.35), rnd.choice([(.34, .18, .08), (.55, .40, .22), (.20, .12, .10), (.42, .12, .16)]), u(-.5, .5), M); x += .24
            elif r < .62: q = u(.055, .085); blob(q, q, q, x, a + .018 + q, .10, 'rubber', rnd.choice([RED, BLU, YEL]), 1, M); x += q * 2 + .06
            elif r < .82: h = u(.12, .3); box(.12, h, .12, x, a + .018 + h / 2, .10, 'paper2', .006, rnd.choice([mul(RED, .7), mul(BLU, .8), mul(CRM, .7)]), M); x += .17
            else: x += .12
both(F)
model('pk_case')
def F(M):
    for s in (-1, 1):
        x = s * (W / 2 + .07); box(.16, HH, .035, x, HH / 2, .085, 'plain', .008, mul(CRM, .5), M); box(.19, .2, .06, x, .1, .095, 'plain', .012, mul(RED, .5), M)
        for k in range(8): box(.125, .13, .012, x, .34 + k * .26, .106, 'plain', .004, mul(RED, .62), M)
    box(W + .34, .20, .06, 0, HH + .10, .095, 'plain', .012, mul(RED, .55), M); box(W + .36, .04, .10, 0, HH + .22, .105, 'gold', .012, (.6, .6, .6), M)
    for i in range(9): blob(.026, .026, .026, -1.08 + i * .27, HH + .10, .142, 'flame' if i % 4 != 2 else 'plain', (.3, .28, .2), 1, M)
    ring(.20, .02, 0, HH + .33, .09, 'gold', 10, 4, (.6, .6, .6), M, 0, P)
both(F)
def horse(T, c):
    k = lambda *a, **q: blob(*a, sub=2, M=T, **q); w = (.62, .58, .50)
    k(.13, .15, .31, 0, .82, 0, 'rubber', w); tube([(0, .88, .22), (0, 1.02, .34), (0, 1.16, .38)], .105, .07, 'rubber', 8, w, T)
    k(.058, .075, .15, 0, 1.17, .47, 'rubber', w, f=lambda p: Vector((p.x * (1 - .25 * max(0, p.z)), p.y - .35 * max(0, p.z), p.z)))
    for a in (-1, 1):
        lathe([(.022, 0), (.004, .075)], a * .038, 1.235, .40, 'rubber', 5, w, T); k(.012, .016, .018, a * .054, 1.19, .47, 'black')
        tube([(a * .075, .74, .22), (a * .08, .60, .33), (a * .08, .44, .25)], .045, .022, 'rubber', 6, w, T); lathe([(.026, 0), (.03, .02), (.022, .055)], a * .08, .39, .25, 'iron', 6, (1, 1, 1), T)
        tube([(a * .08, .76, -.22), (a * .085, .60, -.30), (a * .085, .43, -.40)], .055, .022, 'rubber', 6, w, T); lathe([(.026, 0), (.03, .02), (.022, .055)], a * .085, .38, -.40, 'iron', 6, (1, 1, 1), T)
    for i in range(6): t = i / 5; k(.022, .055, .045, 0, 1.24 - t * .28, .36 - t * .16, 'rubber', mul(c, .9))
    tube([(0, .90, -.30), (0, .86, -.42), (0, .62, -.44)], .035, .012, 'rubber', 6, mul(c, .9), T)
    pillow(.29, .07, .26, 0, .955, -.02, 'leather', mul(c, .9), T, 2); box(.275, .05, .10, 0, .82, -.02, 'rubber', .01, YEL, T); ring(.08, .012, 0, 1.10, .50, 'gold', 8, 4, (.7, .7, .7), T)
    lathe([(.018, .30), (.018, 2.42)], 0, 0, 0, 'brass', 7, (1, 1, 1), T)
for nm, o, cs in (('pk_horseA', 0, (RED, BLU)), ('pk_horseB', P / 2, (GRN, (.40, .10, .34)))):
    model(nm)
    for i in range(2): a = o + i * P; horse(Matrix.Rotation(a, 4, 'Y') @ TR(.76, 0, 0, 0, P), cs[i])
model('pk_carou'); lathe([(1.10, 0), (1.10, .12), (1.06, .15), (.30, .15)], 0, 0, 0, 'wood', 24, (.8, .8, .8)); lathe([(1.115, .03), (1.125, .05), (1.115, .09)], 0, 0, 0, 'gold', 24, (.6, .6, .6))
lathe([(.27, .15), (.27, .30), (.22, .34), (.22, 2.20), (.30, 2.32), (.30, 2.42)], 0, 0, 0, 'plain', 12, mul(CRM, .7))
for i in range(6):
    T = Matrix.Rotation(i * P / 3, 4, 'Y'); box(.17, .95, .012, 0, 1.25, .215, 'mirror', .004, (1, 1, 1), T); [box(.02, 1.0, .02, s * .095, 1.25, .216, 'gold', .005, (.7, .7, .7), T) for s in (-1, 1)]; box(.21, .02, .02, 0, 1.74, .216, 'gold', .005, (.7, .7, .7), T)
for i in range(16):
    a0 = i / 16 * 6.2832; a1 = (i + 1) / 16 * 6.2832; c = lambda a, r, y: (math.cos(a) * r, y, -math.sin(a) * r); bm = bmesh.new(); r0 = 1.16; q = [bm.verts.new(v) for v in (c(a0, r0, 2.50), c(a1, r0, 2.50), c(a1, .10, 2.90), c(a0, .10, 2.90))]; f = bm.faces.new(q)
    q2 = [bm.verts.new(v) for v in (c(a0, r0, 2.36 if i % 2 else 2.33), c(a1, r0, 2.36 if i % 2 else 2.33), c(a1, r0, 2.50), c(a0, r0, 2.50))]; bm.faces.new(q2); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.012); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'cloth', RED if i % 2 else CRM, None, 25)
    a = (a0 + a1) / 2; blob(.022, .022, .022, math.cos(a) * 1.185, 2.43, -math.sin(a) * 1.185, 'flame' if i % 5 else 'plain', (.25, .2, .15), 1)
lathe([(1.10, 2.40), (1.10, 2.43), (.28, 2.43), (.28, 2.40)], 0, 0, 0, 'wood', 20, (.5, .5, .5)); lathe([(.05, 2.88), (.02, 2.98)], 0, 0, 0, 'gold', 8)
def F_clown(z=0):
    lathe([(.24, 0), (.24, .05), (.16, .09), (.13, .16)], 0, 0, 0, 'wood', 14, (.6, .5, .4))
    for i in range(5): lathe([(.10, .16 + i * .16), (.10, .32 + i * .16)], 0, 0, 0, 'plain', 12, RED if i % 2 else CRM)
    for i in range(12): a = i / 12 * 6.283; blob(.075, .022, .05, math.cos(a) * .15, .985 + .01 * (i % 2), -math.sin(a) * .15, 'cloth', mul(CRM, .9) if i % 2 else mul(BLU, 1.2), 1)
    w = (.80, .74, .66)
    def f(p):
        q = p.copy(); m = math.hypot(p.x / .52, (p.y + .36) / .34)
        if p.z > 0 and m < 1: q.z -= .62 * (1 - m * m) ** .6
        for e in (-.36, .36):
            d = math.hypot(p.x - e, p.y - .22)
            if p.z > 0 and d < .22: q.z -= .16 * (1 - d / .22)
        return q
    blob(.235, .29, .235, 0, 1.27, 0, 'rubber', w, 4, None, f); blob(.145, .10, .05, 0, 1.165, .10, 'black', (1, 1, 1), 2)
    ring(.125, .028, 0, 0, 0, 'rubber', 18, 6, (.55, .02, .02), Matrix.Translation((0, 1.165, .197)) @ Matrix.Diagonal((1.05, .82, 1, 1)) @ Matrix.Rotation(-.18, 4, 'X'))
    for i in range(8): x = -.085 + i * .0243; box(.02, .034, .012, x, 1.243 - abs(x) * .22, .195, 'plain', .005, (.75, .68, .48), None)
    for i in range(6): x = -.06 + i * .0243; box(.019, .028, .012, x, 1.090 + abs(x) * .2, .183, 'plain', .005, (.7, .62, .42), None)
    blob(.05, .05, .05, 0, 1.31, .245, 'rubber', (.75, .02, .02), 2)
    for s in (-1, 1):
        blob(.034, .038, .02, s * .085, 1.345, .178, 'glass', (.95, .92, .84), 2); blob(.011, .013, .008, s * .083, 1.343, .197, 'black', (1, 1, 1), 1)
        box(.012, .13, .008, s * .085, 1.35, .185, 'rubber', .003, BLU, None); tube([(s * .045, 1.425, .185), (s * .09, 1.455, .165), (s * .13, 1.43, .14)], .010, .007, 'black', 5)
        for k in range(7): a = k * .5; blob(u(.06, .085), u(.06, .085), u(.06, .085), s * (.22 + .05 * math.sin(a)), 1.22 + k * .045, -.04 - .05 * math.cos(a), 'wool', (.75, .16, .04), 1)
    lathe([(.11, 0), (.10, .02), (.008, .26)], 0, 1.53, -.02, 'cloth', 12, YEL); blob(.03, .03, .03, 0, 1.80, -.02, 'wool', RED, 1)
model('pk_clown'); F_clown()
model('pk_booth'); s_ = .52
for x in (-1, 1):
    for z in (-1, 1): box(.07, 2.1, .07, x * s_, 1.05, z * s_, 'plain', .01, mul(YEL, .55))
for M in (Matrix(), Matrix.Rotation(P / 2, 4, 'Y'), BACK, Matrix.Rotation(-P / 2, 4, 'Y')):
    for i in range(6): box(.165, .92, .03, -.4375 + i * .175, .50, s_, 'plain', .006, mul(RED if i % 2 else CRM, .62), M)
    box(1.12, .05, .06, 0, .98, s_, 'plain', .01, mul(YEL, .6), M); box(1.12, .20, .05, 0, 2.02, s_, 'plain', .01, mul(RED, .6), M)
    for i in range(6): blob(.024, .024, .024, -.45 + i * .18, 2.02, s_ + .035, 'flame' if i % 3 else 'plain', (.25, .2, .15), 1, M)
    bm = bmesh.new(); a = [bm.verts.new(v) for v in ((-.62, 2.12, .62), (.62, 2.12, .62), (0, 2.62, 0))]; bm.faces.new(a); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.02); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'cloth', RED if M is BACK or M == Matrix() else CRM, M, 20)
box(1.16, .035, .30, 0, 1.0, s_ + .06, 'wood', .01, (.8, .8, .8)); box(1.0, .02, 1.0, 0, 2.10, 0, 'wood', 0, (.3, .3, .3)); [tube([(x, 1.02, s_), (x, 1.93, s_)], .009, .009, 'brass', 5) for x in [-.4 + i * .1 for i in range(9) if i != 4]]
for i in range(3): ring(.05, .012, -.2 + i * .02, 1.03 + i * .024, s_ + .12, 'paper2', 10, 4, mul(RED, .9), None) if False else lathe([(.05, 0), (.05, .02)], -.24 + i * .012, 1.018 + i * .021, s_ + .10, 'paper2', 10, mul((RED, CRM, YEL)[i], .8))
blob(.045, .045, .045, 0, 2.65, 0, 'gold', (.8, .8, .8), 2)
model('pk_stand'); box(1.7, .92, .06, 0, .46, .24, 'wood', .01, (.6, .6, .6))
for i in range(8): box(.2, .80, .02, -.735 + i * .21, .46, .275, 'plain', .006, mul(BLU if i % 2 else CRM, .62))
box(1.8, .05, .50, 0, .945, .06, 'wood', .015, (1, 1, 1), None, 2); [box(.06, .92, .42, s * .82, .46, .03, 'wood', .01, (.7, .7, .7)) for s in (-1, 1)]
for i in range(3):
    T = TR(-.5 + i * .5, 1.02, .06, 0, P + u(-.3, .3), 0); tube([(0, 0, -.10), (0, .015, .32)], .013, .011, 'iron', 7, (1.4, 1.4, 1.5), T); box(.032, .055, .20, 0, -.005, -.16, 'wood', .012, (1.1, .9, .8), T, 2); box(.028, .035, .16, 0, -.012, .04, 'wood', .01, (1, .9, .8), T)
model('pk_ducks'); box(1.7, 2.0, .05, 0, 1.0, -.10, 'plain', .01, mul(BLU, .35)); [box(1.75, .06, .16, 0, y, 0, 'wood', .01, (.8, .8, .8)) for y in (.55, 1.05, 1.55)]; [box(.06, 2.05, .2, s * .88, 1.02, -.02, 'plain', .01, mul(RED, .6)) for s in (-1, 1)]; box(1.82, .16, .22, 0, 2.08, -.01, 'plain', .01, mul(YEL, .55))
for j, y in enumerate((.58, 1.08, 1.58)):
    for i in range(5):
        x = -.68 + i * .34 + (j % 2) * .04
        if (i + j * 2) % 7 == 3: continue
        T = TR(x, y, .0, -1.35 if (i * 3 + j) % 8 == 2 else 0, P / 2, 0); blob(.055, .05, .085, 0, .06, 0, 'rubber', YEL, 2, T); blob(.038, .038, .038, 0, .135, .05, 'rubber', YEL, 1, T); box(.022, .012, .04, 0, .13, .095, 'rubber', .004, (.8, .22, .03), T); [blob(.007, .007, .005, s * .03, .147, .07, 'black', (1, 1, 1), 1, T) for s in (-1, 1)]
model('pk_cart'); box(.80, .50, .46, 0, .62, 0, 'plain', .02, mul(RED, .7), None, 2); box(.86, .04, .52, 0, .89, 0, 'gold', .01, (.6, .6, .6)); [box(.03, .56, .03, x * .38, 1.18, z * .22, 'gold', .006, (.6, .6, .6)) for x in (-1, 1) for z in (-1, 1)]
box(.74, .012, .42, 0, .92, 0, 'plain', 0, CRM); [blob(u(.03, .05), u(.025, .04), u(.03, .05), u(-.32, .32), .94 + u(0, .10), u(-.17, .17), 'plain', mul((.9, .8, .5), u(.6, .95)), 1) for _ in range(34)]
for i in range(4): bm = bmesh.new(); a = i * P / 2; T = Matrix.Rotation(a, 4, 'Y'); X = .46 if i % 2 == 0 else .30; Z = .30 if i % 2 == 0 else .46; v = [bm.verts.new(q) for q in ((-X, 1.46, Z), (X, 1.46, Z), (X * .3, 1.66, 0 if i % 2 == 0 else .16), (-X * .3, 1.66, 0 if i % 2 == 0 else .16))]; bm.faces.new(v); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.015); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'cloth', RED if i % 2 else CRM, T, 20)
for s in (-1, 1):
    ring(.27, .022, 0, 0, 0, 'wood', 16, 5, (.7, .7, .7), TR(.12, .29, s * .27)); [tube([(.12, .29, s * .27), (.12 + math.cos(a) * .26, .29 + math.sin(a) * .26, s * .27)], .011, .011, 'wood', 4, (.8, .8, .8)) for a in [k * P / 4 for k in range(8)]]; box(.04, .38, .04, -.32, .19, s * .19, 'wood', .006, (.7, .7, .7))
tube([(-.40, .80, -.2), (-.60, .90, -.2), (-.60, .90, .2), (-.40, .80, .2)], .014, .014, 'brass', 6)
model('pk_drum'); lathe([(.40, 0), (.40, .05), (.38, .06), (.31, .40), (.33, .41), (.33, .46), (.0, .47)], 0, 0, 0, 'plain', 18, mul(BLU, .6)); lathe([(.405, .01), (.41, .04), (.38, .062)], 0, 0, 0, 'gold', 18, (.6, .6, .6)); lathe([(.32, .39), (.342, .41), (.342, .46), (.30, .475)], 0, 0, 0, 'gold', 18, (.6, .6, .6))
for i in range(6): T = Matrix.Rotation(i * P / 3, 4, 'Y') @ TR(0, .225, .347, -.20); [box(.05, .20, .008, 0, 0, 0, 'plain', .002, mul(YEL, .8), T @ TR(rz=q)) for q in (0, P / 3, -P / 3)]
model('pk_balloon'); lathe([(.09, 0), (.10, .05), (.05, .09)], 0, 0, 0, 'iron', 10)
for i, c in enumerate((RED, YEL, BLU, RED, (.42, .10, .36))):
    a = i * 1.2566; x = math.cos(a) * .17; z = math.sin(a) * .17; y = 1.55 + (i % 3) * .16; blob(.125, .155, .125, x, y, z, 'rubber', mul(c, .85), 2, None, lambda p: Vector((p.x * (1 + .12 * p.y), p.y, p.z * (1 + .12 * p.y)))); tube([(0, .08, 0), (x * .4, .8, z * .4), (x, y - .15, z)], .0035, .0035, 'plain', 3, (.6, .6, .55))
model('pk_lamp'); tube([(0, 0, 0), (0, -.22, 0)], .012, .012, 'brass', 6); lathe([(.05, -.24), (.17, -.34), (.19, -.46), (.15, -.58), (.05, -.64)], 0, 0, 0, 'cloth', 12, (1.0, .55, .25))
for i in range(8): a = i * P / 4; tube([(math.cos(a) * .05, -.24, math.sin(a) * .05), (math.cos(a) * .34, -.40, math.sin(a) * .34), (math.cos(a) * .56, -.20, math.sin(a) * .56), (math.cos(a) * .78, -.02, math.sin(a) * .78)], .006, .006, 'plain', 3, DK); [blob(.026, .032, .026, math.cos(a) * r, y - .04, math.sin(a) * r, 'flame' if (i + k) % 5 else 'plain', (.3, .25, .2), 1) for k, (r, y) in enumerate(((.34, -.40), (.56, -.20)))]
# =====================================================================  THE SHIP
ST = (.42, .44, .38); RU = (.30, .13, .06); GS = (.15, .26, .22)
def sh_low(M):
    box(W, .84, .05, 0, .42, .035, 'wood', 0, (.8, .8, .8), M); box(W, .05, .06, 0, .85, .05, 'plain', .008, mul(ST, .7), M); box(W, .08, .09, 0, .04, .05, 'plain', .01, mul(RU, .7), M)
    for x in (-.77, 0, .77): box(.05, .74, .05, x, .46, .065, 'wood', .008, (.9, .9, .9), M)
    rivets([(x + k * .05, .14 + j * .11) for x in (-.77, 0, .77) for k in (-1, 1) for j in range(7)], .06, M, .012, 'wood', (.9, .9, .9))
def sh_up(M, hole=0):
    for x in (-1.10, 1.10): box(.06, PH, .05, x, PY, .075, 'plain', .008, mul(ST, .8), M)
    box(W, .07, .06, 0, HH - .035, .08, 'plain', .008, mul(ST, .7), M); rivets([(-1.04 + i * .13, y) for i in range(17) for y in (.92, HH - .11)] + [(s * 1.04, .92 + j * .12) for s in (-1, 1) for j in range(1, 11)], .058, M, .013, 'plain', mul(ST, .9))
    tube([(-W / 2, 2.06, .115), (W / 2, 2.06, .115)], .035, .035, 'plain', 8, mul(RU, 1.1), M); tube([(-W / 2, 1.95, .095), (W / 2, 1.95, .095)], .018, .018, 'brass', 6, (.6, .6, .6), M)
    for x in (-.62, .62): box(.05, .22, .10, x, 2.01, .09, 'iron', .008, (1, 1, 1), M)
model('sh_wall')
def F(M): sh_low(M); sheet(W, PH, 0, PY, .056, 'paper', (1, 1, 1), M, None, 11, 8); sh_up(M)
both(F)
model('sh_port')
def F(M):
    sh_low(M); sheet(W, PH, 0, PY, .056, 'paper', (1, 1, 1), M, None, 11, 8); sh_up(M); T = M @ TR(0, 1.42, .06)
    ring(.235, .034, 0, 0, .018, 'brass', 24, 7, (.9, .9, .9), T); blob(.215, .215, .02, 0, 0, .0, 'black', (1, 1, 1), 3, T); relief(.36, .40, 0, 0, .010, lambda X, Y: np.maximum(face(X, Y, 0, .0, .17, .08, 1) * .16, 0) * (np.hypot(X, Y) < .19), 'wax', 26, 28, (.55, .60, .56), T)
    rivets([(math.cos(a) * .235, math.sin(a) * .235) for a in [k * P / 4 + .39 for k in range(8)]], .050, T, .016, 'brass', (.8, .8, .8)); box(.07, .09, .05, -.28, 0, .025, 'brass', .01, (.8, .8, .8), T); box(.05, .13, .03, .285, 0, .03, 'brass', .01, (.8, .8, .8), T)
    for k in range(7): x = u(-.16, .16); box(.012, u(.12, .36), .004, x, -.29 - u(0, .1), .0, 'plain', 0, mul(RU, .8), T)
both(F)
holed('sh_wall', 'sh_hole', (.056, 0), .056, mul(RU, .5), mul(ST, .8))
model('sh_rack')
def F(M):
    box(W, HH, .03, 0, HH / 2, -.005 if M is BACK else 0, 'plain', 0, mul(GS, .4), M)
    for s in (-1, 0, 1): box(.05, HH, .05, s * (W / 2 - .03), HH / 2, .19, 'plain', .006, mul(ST, .7), M)
    ys = [.12, .62, 1.12, 1.62, HH - .04]
    for y in ys: box(W - .04, .03, .21, 0, y, .105, 'plain', .005, mul(RU, .9), M)
    for y in ys[:-1]: box(W - .04, .035, .012, 0, y + .13, .205, 'plain', .003, mul(ST, .7), M)
    for a in ys[:-1]:
        x = -W / 2 + .18
        while x < W / 2 - .2:
            r = rnd.random()
            if r < .35: w = u(.2, .3); h = u(.2, .36); box(w, h, .16, x + w / 2 - .1, a + .016 + h / 2, .10, 'wood', 0, mul((1, 1, 1), u(.7, 1.3)), M); [box(w + .006, .03, .166, x + w / 2 - .1, a + .016 + h * q, .10, 'wood', 0, (.5, .5, .5), M) for q in (.2, .8)]; x += w + .05
            elif r < .7: q = u(.045, .07); h = u(.12, .24); lathe([(q, 0), (q, h), (q * .7, h + .01), (q * .7, h + .02)], x, a + .016, .10, rnd.choice(['plain', 'glass', 'rubber']), 9, rnd.choice([(.30, .10, .05), (.35, .33, .26), (.10, .20, .18), (.5, .4, .15)]), M); x += q * 2 + .05
            elif r < .85: [ring(.075, .022, 0, 0, 0, 'burlap', 10, 4, (.55, .45, .28), M @ TR(x + .02, a + .035 + k * .04, .10, P / 2)) for k in range(2)]; x += .24
            else: x += .1
both(F)
model('sh_case')
def F(M):
    for s in (-1, 1): box(.15, HH, .05, s * (W / 2 + .075), HH / 2, .09, 'plain', .01, mul(ST, .75), M); rivets([(s * (W / 2 + .075) + k * .045, .1 + j * .2) for k in (-1, 1) for j in range(11)], .116, M, .012, 'plain', mul(ST, 1))
    box(W + .30, .16, .05, 0, HH + .08, .09, 'plain', .01, mul(ST, .75), M); rivets([(-1.15 + i * .164, HH + .08) for i in range(15)], .116, M, .014, 'plain', mul(ST, 1))
    for s in (-1, 1): bm = bmesh.new(); X = s * W / 2; v = [bm.verts.new(q) for q in ((X, HH, .09), (X - s * .16, HH, .09), (X, HH - .16, .09))]; bm.faces.new(v); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.03); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', mul(ST, .7), M, 20)
    tube([(-W / 2 - .15, HH + .30, .10), (W / 2 + .15, HH + .30, .10)], .045, .045, 'plain', 8, mul(RU, .9), M); lathe([(.05, 0), (.075, .02), (.075, .05), (.05, .07)], .0, 0, 0, 'iron', 10, (1, 1, 1), M @ TR(.5, HH + .19, .14, P / 2)); blob(.05, .05, .035, .5, HH + .19, .21, 'glass', (.95, .30, .12), 2, M)
both(F)
def barrel(T, h=.72, r=.27, t=(1, 1, 1)):
    n = 14; pr = [(r * .80, 0), (r * .92, h * .18), (r, h * .5), (r * .92, h * .82), (r * .80, h)]; bm = bmesh.new()
    for i in range(n):
        a0 = (i + .04) / n * 6.2832; a1 = (i + .96) / n * 6.2832; V = [[bm.verts.new((math.cos(a) * q, y, -math.sin(a) * q)) for a in (a0, a1)] for q, y in pr]
        for a, b in zip(V, V[1:]): bm.faces.new((a[0], a[1], b[1], b[0]))
    add(bm2me(bm), 'wood', t, T, 30); lathe([(r * .795, .02), (r * .905, h * .18), (r * .985, h * .5), (r * .905, h * .82), (r * .795, h - .02)], 0, 0, 0, 'wood', n, mul(t, .35), T)
    for y, q in ((.045, .835), (h * .26, .965), (h * .74, .965), (h - .045, .835)): lathe([(r * q + .004, y - .02), (r * q + .010, y), (r * q + .004, y + .02)], 0, 0, 0, 'iron', n, (1, 1, 1), T)
model('sh_barrel'); barrel(Matrix.Rotation(P / 2, 4, 'X') @ TR(0, -.36, 0))
model('sh_barrelup'); barrel(Matrix())
def crate(w, h, d, T, t=1.):
    box(w - .03, h - .03, d - .03, 0, h / 2, 0, 'wood', 0, (.4 * t,) * 3, T)
    for M in (Matrix(), Matrix.Rotation(P / 2, 4, 'Y'), BACK, Matrix.Rotation(-P / 2, 4, 'Y')):
        a, b = (w, d) if M in (Matrix(), BACK) else (d, w); k = 3
        for i in range(k): box(a - .10, h / k - .012, .014, 0, h * (i + .5) / k, b / 2 - .012, 'wood', .003, (u(.7, 1.1) * t,) * 3, T @ M)
        for s in (-1, 1): box(.06, h, .03, s * (a / 2 - .03), h / 2, b / 2 - .008, 'wood', .005, (.9 * t,) * 3, T @ M)
    for i in range(4): box(w - .01, .02, d / 4 - .012, 0, h, -d / 2 + d * (i + .5) / 4, 'wood', .003, (u(.7, 1.1) * t,) * 3, T)
model('sh_crates'); crate(.62, .56, .56, TR(-.36, 0, 0, 0, .05)); crate(.60, .50, .56, TR(.33, 0, .02, 0, -.08), .85); crate(.52, .46, .48, TR(-.05, .575, 0, 0, .25), 1.1); box(1.5, .012, .02, 0, .30, .30, 'burlap', .003, (.5, .4, .25)) if False else None
[ring(.13, .022, 0, 0, 0, 'burlap', 14, 5, (.55, .45, .28), TR(.40, .535 + k * .04, .02, P / 2)) for k in range(3)]
model('sh_crate'); crate(.60, .54, .54, Matrix())
model('sh_bunk')
for x in (-.42, .42):
    for z in (-.95, .95): tube([(x, 0, z), (x, 1.72, z)], .026, .026, 'plain', 7, mul(GS, 1.3)); blob(.034, .034, .034, x, 1.74, z, 'plain', mul(GS, 1.3), 1)
for y in (.44, 1.26):
    [box(.035, .06, 1.9, x, y, 0, 'plain', .006, mul(GS, 1.2)) for x in (-.42, .42)]; [box(.84, .06, .035, 0, y, z, 'plain', .006, mul(GS, 1.2)) for z in (-.95, .95)]; pillow(.80, .14, 1.84, 0, y + .09, 0, 'cloth', (.42, .40, .33), None, 2); pillow(.50, .10, .30, 0, y + .19, -.72, 'cloth', (.62, .60, .52), None, 2); pillow(.84, .07, 1.10, .0, y + .165, .32, 'wool', (.12, .17, .20) if y < 1 else (.26, .10, .07), None, 2)
[tube([(.42, .62 + k * .22, .55), (.42, .62 + k * .22, .85)], .014, .014, 'plain', 5, mul(GS, 1.3)) for k in range(3)]; [tube([(.42, .45, z), (.42, 1.3, z)], .014, .014, 'plain', 5, mul(GS, 1.3)) for z in (.55, .85)]
model('sh_engine'); lathe([(.50, 0), (.50, .06), (.44, .08), (.44, 1.42), (.38, 1.56), (.20, 1.66), (.14, 1.70), (.14, 2.99)], 0, 0, 0, 'iron', 20, (1.6, 1.5, 1.4))
for y in (.20, .62, 1.04, 1.40): lathe([(.445, y - .03), (.462, y - .02), (.462, y + .02), (.445, y + .03)], 0, 0, 0, 'brass', 20, (.55, .55, .55))
for q in (0, .42, .84): [rivets([(0, .20 + q)], .462, Matrix.Rotation(a, 4, 'Y'), .016, 'iron', (2, 2, 2)) for a in [i * P / 8 for i in range(16)]]
box(.36, .34, .06, 0, .40, .45, 'iron', .02, (2, 1.8, 1.6), None, 2); box(.26, .05, .02, 0, .40, .485, 'flame', .004); box(.26, .05, .02, 0, .32, .485, 'flame', .004); box(.03, .16, .04, .20, .40, .49, 'brass', .01)
for x, y in ((-.16, 1.20), (.16, 1.20), (0, .98)): lathe([(.085, 0), (.085, .03), (.07, .035)], 0, 0, 0, 'brass', 14, (1, 1, 1), TR(x, y, .42, P / 2)); lathe([(.068, .036), (.0, .037)], 0, 0, 0, 'paper2', 12, (.9, .86, .74), TR(x, y, .42, P / 2)); box(.008, .055, .004, x + .012, y + .018, .461, 'plain', 0, RED)
for s in (-1, 1): tube([(s * .40, 1.30, -.10), (s * .62, 1.36, -.12), (s * .66, 1.9, -.12), (s * .66, 2.99, -.12)], .06, .06, 'plain', 9, mul(RU, 1.0)); tube([(s * .40, .5, -.2), (s * .60, .5, -.25), (s * .60, .0, -.25)], .05, .05, 'plain', 8, mul(ST, .8)); ring(.10, .015, 0, 0, 0, 'rubber', 14, 5, (.55, .05, .04), TR(s * .66, 1.62, -.03)); [box(.19, .014, .014, 0, 0, 0, 'rubber', 0, (.55, .05, .04), TR(s * .66, 1.62, -.03, rz=q)) for q in (0, P / 2)]
model('sh_wheel'); ring(.36, .024, 0, 0, 0, 'wood', 24, 7, (1.2, 1.1, 1)); ring(.12, .022, 0, 0, 0, 'brass', 14, 6); lathe([(.05, -.05), (.06, 0), (.03, .05)], 0, 0, 0, 'brass', 10, (1, 1, 1), TR(rx=P / 2))
for k in range(8): a = k * P / 4; tube([(math.cos(a) * .05, math.sin(a) * .05, 0), (math.cos(a) * .30, math.sin(a) * .30, 0), (math.cos(a) * .42, math.sin(a) * .42, 0), (math.cos(a) * .52, math.sin(a) * .52, 0)], .016, .018, 'wood', 6, (1.1, 1, 1))
model('sh_helm'); box(.70, .06, .60, 0, .03, 0, 'wood', .01, (.7, .7, .7)); [box(.10, 1.05, .14, 0, .56, z, 'wood', .015, (1, 1, 1)) for z in (0,)]; box(.16, .16, .22, 0, 1.12, 0, 'wood', .03, (1, 1, 1), None, 2); lathe([(.03, -.02), (.03, .20)], 0, 0, 0, 'brass', 8, (1, 1, 1), TR(0, 1.12, .0, P / 2))
model('sh_bino'); lathe([(.24, 0), (.24, .05), (.17, .10), (.15, .75), (.19, .88), (.20, .98)], 0, 0, 0, 'wood', 12, (.9, .9, .9)); lathe([(.20, .98), (.215, 1.0), (.215, 1.04), (.18, 1.05)], 0, 0, 0, 'brass', 16); lathe([(.18, 1.045), (.0, 1.047)], 0, 0, 0, 'paper2', 16, (.8, .76, .62)); box(.018, .006, .26, 0, 1.056, 0, 'plain', .002, RED); [blob(.075, .075, .075, s * .27, .86, 0, 'iron', (1, 1, 1), 2) for s in (-1, 1)]; [box(.10, .03, .03, s * .20, .86, 0, 'brass', .005) for s in (-1, 1)]
model('sh_boat'); n = 15
def hull(t, s, k):  # t along, s -1..1 around, k scale
    w = .40 * (1 - abs(t) ** 2.6) ** .75 * k; h = .46; y = .16 + .10 * t * t; a = s * P / 2; return (math.sin(a) * w * (1.0 if abs(s) < .99 else 1), y + (1 - math.cos(a)) * h * .98 + (1 - k) * .3, t * 1.12)
for k, fl in ((1, 0), (.93, 1)):
    bm = bmesh.new(); G = [[bm.verts.new(hull(-.985 + 1.97 * i / (n - 1), -1 + 2 * j / 10, k)) for j in range(11)] for i in range(n)]
    for a, b in zip(G, G[1:]):
        for j in range(10): f = [a[j], a[j + 1], b[j + 1], b[j]]; bm.faces.new(f if fl else f[::-1])
    add(bm2me(bm), 'plain', mul(CRM, .55) if not fl else mul((.35, .22, .12), .9), None, 40)
for s in (-1, 1): tube([hull(-.985 + 1.97 * i / 14, s, 1.0) for i in range(15)], .022, .022, 'wood', 6, (1, 1, 1))
[box(.68, .03, .18, 0, .50, z, 'wood', .008, (1, 1, 1)) for z in (-.45, .45)]; [box(.7, .16, .08, 0, .08, z, 'wood', .01, (.6, .6, .6)) for z in (-.6, .6)]; relief(.86, 1.05, 0, .66, .42, lambda X, Y: .05 * np.sin(X * 8) * np.sin(Y * 5) - X * X * .35, 'burlap', 14, 14, (.32, .36, .28), None) if False else None
bm = bmesh.new(); G = [[bm.verts.new((x * .43 * (1 - max(0, t) ** 2.6 * .6), .665 + .05 * math.cos(x * 1.5) + .015 * math.sin(t * 9 + x * 4), t * 1.0)) for x in [-1 + q / 4 for q in range(9)]] for t in [.02 + i * .12 for i in range(9)]]
for a, b in zip(G, G[1:]):
    for j in range(8): bm.faces.new((a[j], b[j], b[j + 1], a[j + 1]))
bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.012); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'burlap', (.36, .38, .30), None, 60)
model('sh_stove'); box(.80, .74, .50, 0, .45, 0, 'iron', .02, (1.5, 1.5, 1.5), None, 2); box(.86, .04, .56, 0, .84, 0, 'iron', .01, (2, 2, 2)); [box(.05, .10, .05, x * .34, .05, z * .19, 'iron', .006) for x in (-1, 1) for z in (-1, 1)]; [box(.32, .26, .025, x, .60, .255, 'iron', .012, (2.2, 2.1, 2)) for x in (-.19, .19)]; [tube([(x - .1, .70, .28), (x + .1, .70, .28)], .010, .010, 'brass', 5) for x in (-.19, .19)]; box(.7, .10, .02, 0, .34, .255, 'flame', .003) if False else None
[box(.86, .014, .014, 0, .92, z, 'brass', .003) for z in (-.27, .27)]; lathe([(.13, 0), (.15, .02), (.15, .18), (.16, .19), (.14, .195), (.13, .03)], -.2, .862, 0, 'iron', 14, (2.4, 2.2, 2)); lathe([(.10, 0), (.11, .10), (.06, .15), (.02, .17)], .2, .862, .02, 'brass', 12, (.7, .7, .7)); tube([(.3, .86, -.16), (.3, 1.9, -.16), (.3, 2.99, -.16)], .06, .06, 'iron', 9, (1.6, 1.5, 1.4))
model('sh_lamp'); tube([(0, 0, 0), (0, -.16, 0)], .02, .02, 'iron', 7); lathe([(.05, -.15), (.13, -.20), (.13, -.23)], 0, 0, 0, 'brass', 12, (.7, .7, .7)); lathe([(.075, -.42), (.09, -.34), (.085, -.24)], 0, 0, 0, 'flame', 10); [tube([(math.cos(a) * .115, -.23, math.sin(a) * .115), (math.cos(a) * .12, -.36, math.sin(a) * .12), (math.cos(a) * .05, -.47, math.sin(a) * .05)], .008, .008, 'iron', 4) for a in [k * P / 3 for k in range(6)]]; ring(.118, .008, 0, 0, 0, 'iron', 12, 4, (1, 1, 1), TR(0, -.35, 0, P / 2)); lathe([(.06, -.48), (.05, -.46)], 0, 0, 0, 'iron', 8)
# =====================================================================  THE DARK FOREST
LG = ((.075, .125, .05), (.11, .15, .055), (.15, .11, .04))
def clump(cx, cy, cz, rx, ry, rz, n, s=.075):
    for k in range(3): leaves([(cx + rnd.gauss(0, .42) * rx, cy + rnd.gauss(0, .42) * ry, max(-.24, min(.24, cz + rnd.gauss(0, .45) * rz))) for _ in range(n // 3)], s, 'paper2', mul(LG[k], 1.4))
def fo_base(xs, sd):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform
    for M in (Matrix(), BACK): sheet(W, HH, 0, HH / 2, .012, 'paper', (1.3, 1.3, 1.3), M, None, 8, 8)
    for i, x in enumerate(xs): r = u(.055, .145); trunk(x, (.05 if i % 2 else -.05) + u(-.02, .02), r, HH, 0, 9, 7, .10, 'wood', mul((1, 1, 1), u(.65, 1.15)), 1.35, 1., W / 2)
    for i in range(7): x = u(-1, 1); s = rnd.choice((-1, 1)); a = twig((x, u(1.0, 2.1), s * .08), (u(-1, 1), u(-.1, .7), s * .25), u(.22, .42), .013, (.7, .7, .7), 3, 4)
def fo_low():
    for s in (-1, 1): [clump(-.9 + i * .45, .16 + (i % 3) * .12, s * .13, .36, .5, .16, 45, .085) for i in range(5)]
    for s in (-1, 1): [clump(-.95 + i * .63, 2.10, s * .11, .5, .34, .18, 36, .095) for i in range(4)]
    for s in (-1, 1): [blob(u(.08, .16), u(.04, .09), u(.05, .08), u(-1, 1), .03, s * .15, 'plain', mul((.16, .20, .09), u(.6, 1)), 1) for _ in range(5)]
model('fo_wall'); fo_base([-1.02, -.80, -.55, -.33, -.09, .15, .40, .60, .86, 1.04], 5); fo_low()
model('fo_face'); fo_base([-1.03, -.84, .80, 1.03, -.02], 9); fo_low()
for M, X in ((Matrix(), -.40), (Matrix(), .40), (BACK, -.40), (BACK, .40)):
    def H(X_, Y_):
        c = np.sqrt(np.clip(1 - (X_ / .30) ** 2, 0, 1)) * .15; f = face(X_, Y_, 0, .30, .235, .1 * (1 if X > 0 else -1), 1) * .75 * np.exp(-(np.hypot(X_ / .26, (Y_ - .30) / .42)) ** 6); b = .012 * np.sin(X_ * 70 + 3 * np.sin(Y_ * 5)) * (np.abs(X_) < .28); return np.maximum(c + f - .05 * (np.abs(Y_ - .30) < .3) * np.exp(-(X_ / .2) ** 2) + b, 0) + .0
    relief(.60, HH, X, HH / 2, .01, H, 'wood', 17, 36, (.85, .85, .85), M)
holed('fo_wall', 'fo_hole', (.012, 1), 0, None, (.42, .30, .17))
model('fo_case')
for s in (-1, 1): trunk(s * 1.52, .0, .17, 2.98, 0, 10, 8, .03, 'wood', (.8, .8, .8), 1.5); trunk(s * 1.27, .03 * s, .095, 2.98, 0, 8, 7, .03, 'wood', (1, 1, 1), 1.4); 
for s in (-1, 1):
    a = twig((s * 1.30, 2.40, .04 * s), (-s, .22, 0), 1.3, .055, (.8, .8, .8), 5, 6); [twig(a[k][:], (-s * .6, u(-.3, .8), rnd.choice((-1, 1)) * .3), .4, .018, (.7, .7, .7), 3, 4) for k in (1, 2, 3)]
for i in range(6): clump(-1.1 + i * .44, 2.66, 0, .5, .32, .42, 36, .10)
[clump(s * 1.42, .16, 0, .3, .28, .4, 30) for s in (-1, 1)]
def tree(fc=0, sd=3):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform; trunk(0, 0, .15, 3.0, 0, 12, 12, .06, 'wood', (.85, .85, .85), 1.7)
    for k in range(5): a = k * 1.257 + .4; tube([(math.cos(a) * .16, .12, math.sin(a) * .16), (math.cos(a) * .27, .035, math.sin(a) * .27), (math.cos(a) * .38, -.01, math.sin(a) * .38)], .055, .02, 'wood', 5, (.7, .7, .7))
    for k in range(7):
        a = u(0, 6.28); y = u(1.75, 2.75); q = twig((math.cos(a) * .12, y, math.sin(a) * .12), (math.cos(a), .35, math.sin(a)), u(.30, .5), .022, (.75, .75, .75), 4, 5); [leaves([(q[-1].x + rnd.gauss(0, .10), min(2.95, q[-1].y + rnd.gauss(0, .08)), q[-1].z + rnd.gauss(0, .10)) for _ in range(9)], .075, 'paper2', mul(LG[j], 1.4)) for j in range(3)]
    if fc:
        relief(.34, .74, 0, 1.62, .0, lambda X, Y: np.sqrt(np.clip(1 - (X / .172) ** 2, 0, 1)) * (.165 - .07 * np.abs(Y / .37) ** 5) + face(X, Y, 0, .04, .17, .06, 1) * .8 * np.exp(-(np.hypot(X / .16, Y / .34)) ** 6), 'wood', 26, 44, (.9, .88, .84))
model('fo_tree'); tree()
model('fo_treef'); tree(1, 8)
rnd = random.Random(21); u = rnd.uniform
model('fo_stump'); trunk(0, 0, .24, .44, 0, 12, 4, .02, 'wood', (.8, .8, .8), 1.4); lathe([(.235, .438), (.19, .452), (.0, .454)], 0, 0, 0, 'plain', 14, (.42, .30, .17)); [ring(q, .004, 0, 0, 0, 'plain', 14, 3, (.25, .16, .08), TR(0, .455, 0, P / 2)) for q in (.05, .10, .15, .19)]; [lathe([(.012, 0), (.010, .06), (.045, .062), (.03, .09), (.0, .10)], math.cos(a) * .30, .0, math.sin(a) * .30, 'rubber', 7, (.55, .42, .26)) for a in (.3, .6, 2.4)]
model('fo_bush'); [clump(u(-.10, .10), .42 + k * .20, u(-.10, .10), .66 - k * .10, .40, .60, 60, .085) for k in range(4)]; [twig((u(-.1, .1), 0, u(-.1, .1)), (u(-.6, .6), 1, u(-.6, .6)), 1.0, .016, (.6, .6, .6), 5, 4) for _ in range(8)]
model('fo_rock'); blob(.62, .42, .44, 0, .24, 0, 'stone', (.42, .44, .40), 3, None, lambda p: p * (1 + .10 * math.sin(p.x * 5 + p.y * 3) + .07 * math.sin(p.z * 7 + 1))); blob(.30, .20, .26, .52, .10, .16, 'stone', (.36, .38, .34), 2, None, lambda p: p * (1 + .12 * math.sin(p.x * 6 + 2))); blob(.44, .10, .30, -.08, .615, 0, 'wool', (.16, .24, .08), 2)
def log(T, L, r, hollow=0, t=(1, 1, 1)):
    n = 14; bm = bmesh.new(); rid = [u(.9, 1.1) for _ in range(n)]; K = 9; o = [[bm.verts.new((math.cos(i / n * 6.283) * r * rid[i] * u(.96, 1.04), math.sin(i / n * 6.283) * r * rid[i] * u(.96, 1.04), -L / 2 + L * k / (K - 1) + (u(-.05, .05) if k in (0, K - 1) else 0))) for i in range(n)] for k in range(K)]
    for a, b in zip(o, o[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if hollow:
        q = [[bm.verts.new((v.co.x * .84, v.co.y * .84, v.co.z)) for v in ring_] for ring_ in o]
        for a, b in zip(q, q[1:]):
            for i in range(n): bm.faces.new((b[i], b[(i + 1) % n], a[(i + 1) % n], a[i]))
        for a, b, f in ((o[0], q[0], 0), (o[-1], q[-1], 1)):
            for i in range(n): v = (a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]); bm.faces.new(v if f else v[::-1])
    else: bm.faces.new(o[0][::-1]); bm.faces.new(o[-1])
    add(bm2me(bm), 'wood', t, T, 45)
model('fo_log'); log(TR(0, .43, 0), 2.3, .46, 1, (.8, .8, .8)); clump(0, .84, 0, .5, .12, .3, 45, .07); [blob(u(.12, .26), .05, u(.12, .3), u(-.14, .14), .855, u(-.9, .9), 'wool', (.14, .22, .07), 1) for _ in range(8)]; [twig((s * .40, .5, z), (s, .5, 0), .4, .03, (.7, .7, .7), 3, 5) for s, z in ((1, .3), (-1, -.5), (1, -.7))]
model('fo_seat'); log(TR(0, .19, 0, 0, P / 2), 1.0, .185, 0, (.8, .8, .8))
model('fo_fire')
for i in range(11): a = i / 11 * 6.283; blob(u(.08, .11), u(.06, .08), u(.07, .10), math.cos(a) * .40, .05, math.sin(a) * .40, 'stone', (u(.32, .5),) * 3, 1, None, lambda p: p * (1 + .15 * math.sin(p.x * 5 + p.y * 7)))
lathe([(.36, .0), (.30, .03), (.0, .05)], 0, 0, 0, 'plain', 14, (.05, .045, .04))
for i in range(6): a = i * 1.047; tube([(math.cos(a) * .30, .06, math.sin(a) * .30), (math.cos(a + .3) * .03, .36, math.sin(a + .3) * .03)], .038, .024, 'wood', 6, (.25, .22, .2))
[blob(.05, .02, .05, u(-.16, .16), .055, u(-.16, .16), 'flame', (1, 1, 1), 1) for _ in range(9)]
model('fo_tent'); L_ = 1.05; hw = .74; ht = 1.18
for s in (-1, 1): relief(math.hypot(hw, ht), L_ * 2, 0, 0, 0, lambda X, Y: .022 * np.sin(Y * 4 + X * 2) - .045 * np.exp(-(X / .4) ** 2) + .012 * np.sin(X * 9), 'burlap', 14, 18, (.30, .33, .22), TR(s * hw / 2, ht / 2 + .02, 0) @ Matrix.Rotation(s * P / 2, 4, 'Y') @ Matrix.Rotation(-math.atan2(hw, ht), 4, 'X') @ Matrix.Rotation(P / 2, 4, 'Z'))
for s in (-1, 1): relief(math.hypot(hw, ht), L_ * 2, 0, 0, 0, lambda X, Y: -.022 * np.sin(-Y * 4 + X * 2) - .0 + .045 * np.exp(-(X / .4) ** 2) - .012 * np.sin(X * 9), 'burlap', 10, 12, (.13, .14, .10), TR(s * hw / 2, ht / 2 + .02, 0) @ Matrix.Rotation(s * P / 2, 4, 'Y') @ Matrix.Rotation(-math.atan2(hw, ht), 4, 'X') @ Matrix.Rotation(P / 2, 4, 'Z') @ Matrix.Rotation(P, 4, 'X') @ TR(0, 0, .02))
bm = bmesh.new(); v = [bm.verts.new(q) for q in ((-hw, .02, -L_ + .02), (hw, .02, -L_ + .02), (0, ht, -L_ + .02))]; bm.faces.new(v); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.012); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'burlap', (.24, .27, .18), None, 20)
for s in (-1, 1): bm = bmesh.new(); v = [bm.verts.new(q) for q in ((s * hw, .02, L_ - .02), (s * .34, .02, L_ + .06), (s * .10, ht * .72, L_ + .02), (0, ht, L_ - .02))]; bm.faces.new(v); bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.012); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'burlap', (.28, .31, .20), None, 20)
[tube([(0, 0, z), (0, ht + .10, z)], .02, .018, 'wood', 6, (1, 1, 1)) for z in (-L_ + .06, L_ - .06)]; pillow(.60, .10, 1.5, 0, .06, -.1, 'wool', (.20, .10, .08), None, 2)
model('fo_stick'); S = lambda a, b, r=.011: tube([a, tuple((p + q) / 2 + u(-.012, .012) for p, q in zip(a, b)), b], r, r * .8, 'wood', 5, (u(.7, 1.1),) * 3)
S((0, .62, 0), (0, .16, 0), .014); S((-.24, .46, 0), (.24, .50, 0), .013); S((0, .18, 0), (-.16, -.16, 0)); S((0, .18, 0), (.17, -.14, .01)); S((-.07, .62, 0), (.0, .76, 0)); S((.07, .62, 0), (.0, .76, 0)); S((-.075, .62, 0), (.075, .62, 0)); [ring(.022, .006, 0, 0, 0, 'burlap', 8, 4, (.5, .42, .28), TR(x, y, .0, rx=P / 2)) for x, y in ((0, .48), (0, .20), (0, .62), (0, .75))]; tube([(0, .76, 0), (.01, 1.1, 0), (0, 1.5, 0)], .004, .004, 'burlap', 4, (.45, .38, .26))
model('fo_swing'); box(.52, .035, .20, 0, -1.95, 0, 'wood', .008, (.9, .9, .9)); [tube([(s * .22, -1.95, 0), (s * .23, -1.0, 0), (s * .22, 0, 0)], .013, .013, 'burlap', 6, (.5, .42, .28)) for s in (-1, 1)]; [blob(.03, .035, .03, s * .22, -1.985, 0, 'burlap', (.5, .42, .28), 1) for s in (-1, 1)]
model('fo_lamp'); q = twig((-.5, -.02, 0), (1, -.03, 0), 1.0, .035, (.8, .8, .8), 5, 6); tube([(0, -.04, 0), (0, -.26, 0)], .005, .005, 'iron', 4); ring(.05, .006, 0, 0, 0, 'iron', 10, 4, (1, 1, 1), TR(0, -.30, 0)); lathe([(.03, -.34), (.075, -.38), (.08, -.40)], 0, 0, 0, 'iron', 10, (1.5, 1.5, 1.5)); lathe([(.055, -.58), (.07, -.50), (.055, -.41)], 0, 0, 0, 'flame', 9); [tube([(math.cos(a) * .078, -.40, math.sin(a) * .078), (math.cos(a) * .082, -.60, math.sin(a) * .082)], .006, .006, 'iron', 4) for a in [k * P / 2 for k in range(4)]]; lathe([(.085, -.66), (.09, -.62), (.07, -.59)], 0, 0, 0, 'iron', 10, (1.5, 1.5, 1.5)); [clump(x, -.04, 0, .5, .15, .5, 30, .09) for x in (-.35, .35)]
# ============ write the file ============
_e = SRC[SRC.index("def export("):SRC.index("export()\n# ---- preview")]
_e = _e.replace('window.HMODELS=', 'window.HMODELS3=').replace('h_house.js', 'h_places2.js').replace("name in ('wall', 'faces', 'door', 'books')", "False").replace("2.0 if name == 'faces' else 1.35", "2.0 if name in ('pk_face', 'fo_face') else 1.35")
exec(_e); export()
if len(sys.argv) > 2:
    C = dict(wood=(.16, .07, .035), paper=(.25, .2, .16), brass=(.5, .35, .12), iron=(.05, .05, .055), black=(.002, .002, .002), wax=(.5, .42, .3), flame=(1, .5, .1), mirror=(.3, .33, .35), gold=(.7, .42, .1)); sel = sys.argv[2].split(','); L = [k for k in PARTS if any(k.startswith(s) for s in sel)]; nc = 7
    for i, name in enumerate(L):
        col = i % nc; row = i // nc; oy = 2.9 if 'lamp' in name or 'swing' in name else 1 if name == 'sh_wheel' else 0
        for me, mat, t in PARTS[name]:
            mt = bpy.data.materials.new(mat); mt.use_nodes = True; p = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = tuple(min(1, a * b) for a, b in zip(C.get(mat, (.55,) * 3), t)) + (1,); p.inputs['Roughness'].default_value = .5; p.inputs['Metallic'].default_value = .7 if mat in ('brass', 'iron', 'gold') else 0
            me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); ob.matrix_world = Matrix.Rotation(P / 2, 4, 'X') @ Matrix.Translation((col * 3.4, -row * 3.5 + oy, 0)) @ Matrix.Rotation(-.4, 4, 'Y')
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 12; sc.cycles.use_denoising = True; rows = (len(L) + nc - 1) // nc; sc.render.resolution_x = 1890; sc.render.resolution_y = int(1890 / 24.5 * 3.6 * rows)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.5, .52, .58, 1)
    l = bpy.data.lights.new('l', 'SUN'); l.energy = 3.4; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.rotation_euler = (.7, .3, .4)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 24.5; cy = 1.4 - (rows - 1) * 1.75; cam.location = (10.2, -30, cy + 4); cam.rotation_euler = (Vector((10.2, 0, cy)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = OUT + '/prev_' + sel[0] + '.png'; bpy.ops.render.render(write_still=True)
