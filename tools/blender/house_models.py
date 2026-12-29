"""Models for the changing house, made with Blender (bpy). Game space: metres, Y up, Z forward.
Run: python house_models.py outdir   ->  outdir/h_house.js and one .blend for previews"""
import sys, json, base64, math, random
import numpy as np, bpy, bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
bpy.ops.wm.read_factory_settings(use_empty=True)
rnd = random.Random(13); PARTS = {}; CUR = None
def model(n):
    global CUR; CUR = n; PARTS[n] = []
def add(me, mat, tint=(1, 1, 1), M=None, smooth=35, mods=()):
    ob = bpy.data.objects.new(CUR, me); bpy.context.collection.objects.link(ob)
    for t, kw in mods:
        m = ob.modifiers.new(t, t)
        for k, v in kw.items(): setattr(m, k, v)
    if mods:
        dg = bpy.context.evaluated_depsgraph_get(); me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); bpy.data.objects.remove(ob); me = me2
    else: bpy.data.objects.remove(ob)
    if M is not None: me.transform(M)
    me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(smooth)); PARTS[CUR].append((me, mat, tint)); return me
def bm2me(bm): me = bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free(); return me
def TR(x=0, y=0, z=0, rx=0, ry=0, rz=0): return Matrix.Translation((x, y, z)) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Rotation(rz, 4, 'Z')
def box(w, h, d, x, y, z, mat='wood', b=.008, tint=(1, 1, 1), M=None, seg=1):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, h, d), verts=bm.verts); me = bm2me(bm)
    add(me, mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), mods=[('BEVEL', dict(width=min(b, w * .45, h * .45, d * .45), segments=seg))] if b else ())
def lathe(prof, x, y, z, mat, n=14, tint=(1, 1, 1), M=None, smooth=40):
    bm = bmesh.new(); R = []
    for r, h in prof: R.append([bm.verts.new((math.cos(a) * r, h, -math.sin(a) * r)) for a in [i / n * 2 * math.pi for i in range(n)]])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    for ring, s in ((R[0], -1), (R[-1], 1)): bm.faces.new(ring[::s])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), smooth)
def tube(pts, r0, r1, mat, n=6, tint=(1, 1, 1), M=None):
    bm = bmesh.new(); P = [Vector(p) for p in pts]; R = []
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized(); u = d.cross(Vector((0, 0, 1)) if abs(d.z) < .8 else Vector((1, 0, 0))).normalized(); v = d.cross(u); r = r0 + (r1 - r0) * i / (len(P) - 1)
        R.append([bm.verts.new(p + u * math.cos(a) * r + v * math.sin(a) * r) for a in [k / n * 2 * math.pi for k in range(n)]])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(R[0]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, tint, M, 60)
def blob(sx, sy, sz, x, y, z, mat, tint=(1, 1, 1), sub=2, M=None, f=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1)
    for v in bm.verts:
        p = v.co.copy(); q = f(p) if f else p; v.co = (q.x * sx, q.y * sy, q.z * sz)
    add(bm2me(bm), mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), 180)
def pillow(w, h, d, x, y, z, mat, tint, M=None, lv=2):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w, h, d), verts=bm.verts)
    add(bm2me(bm), mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), 180, [('BEVEL', dict(width=min(w, h, d) * .28, segments=2)), ('SUBSURF', dict(levels=lv - 1, render_levels=lv - 1))])
# ---- things pressing out of a flat surface ----
def cap(X, Y, a, b, r):
    a = np.array(a); b = np.array(b); d = b - a; t = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1]) / (d @ d), 0, 1); q = np.hypot(X - a[0] - t * d[0], Y - a[1] - t * d[1]); return np.sqrt(np.clip(1 - (q / r) ** 2, 0, None)) * r
def smax(a, b, k): h = np.clip(.5 + .5 * (a - b) / k, 0, 1); return b * (1 - h) + a * h + k * h * (1 - h)
def g(x, s): return np.exp(-(x / s) ** 2)
def face(X, Y, cx, cy, s, tilt=0, scream=1):
    c, q = math.cos(tilt), math.sin(tilt); u = ((X - cx) * c + (Y - cy) * q) / s; v = (-(X - cx) * q + (Y - cy) * c) / s
    r = np.sqrt((u / .78) ** 2 + (np.where(v < 0, v / 1.18, v / 1.0)) ** 2); h = np.sqrt(np.clip(1 - r ** 2, 0, None)) * .62
    for e in (-.33, .33): h -= .30 * g(np.hypot((u - e) / 1.15, v - .16), .19)
    h += .13 * g(v - .40, .11) * g(u, .45); h += .24 * g(u, .10) * g(np.clip(v + .02, 0, None), .28) * g(np.clip(-.18 - v, 0, None), .06)
    for e in (-.45, .45): h += .08 * g(np.hypot(u - e, v + .10), .17)
    h -= .46 * scream * g(np.hypot(u / .8, (v + .60) / 1.45), .19); h += .07 * g(np.abs(np.hypot(u / .8, (v + .60) / 1.45) - .30), .06) * (r < 1)
    return np.clip(h, 0, None) * s
def hand(X, Y, cx, cy, s, rot):
    c, q = math.cos(rot), math.sin(rot); u = ((X - cx) * c + (Y - cy) * q) / s; v = (-(X - cx) * q + (Y - cy) * c) / s; h = cap(u, v, (-.02, -.18), (.02, .16), .34) * .55
    for i, (fx, L) in enumerate(((-.27, .72), (-.09, .88), (.10, .84), (.28, .66))): h = smax(h, cap(u, v, (fx * .85, .2), (fx * 1.75, .2 + L), .082) * 1.5, .04)
    h = smax(h, cap(u, v, (.24, -.12), (.72, .30), .09) * 1.4, .04); h = smax(h, cap(u, v, (0, -.2), (-.05, -1.5), .16) * .8, .06); return h * s
def relief(w, h, x, y, z, H, mat, nx, ny, tint=(1, 1, 1), M=None, uv=None):
    xs = np.linspace(-w / 2, w / 2, nx); ys = np.linspace(-h / 2, h / 2, ny); X, Y = np.meshgrid(xs, ys); Z = H(X, Y); V = np.stack([X, Y, Z], -1).reshape(-1, 3)
    F = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]
    me = bpy.data.meshes.new('r'); me.from_pydata(V.tolist(), [], F); add(me, mat, tint, (M or Matrix()) @ Matrix.Translation((x, y, z)), 180)
BACK = Matrix.Rotation(math.pi, 4, 'Y'); W, HH = 2.3, 2.32
def both(f):
    for M in (Matrix(), BACK): f(M)
def panel(w, h, x, y, z, M, mat='wood', t=(1, 1, 1)):
    box(w, h, .02, x, y, z, mat, .012, t, M); box(w - .07, h - .07, .03, x, y, z + .008, mat, .02, t, M)
def wains(M):
    box(W, .84, .05, 0, .42, .035, 'wood', 0, (.7, .7, .7), M); box(W, .05, .1, 0, .86, .05, 'wood', .015, (1.1, 1, 1), M, 2); box(W, .14, .075, 0, .07, .045, 'wood', .012, (.8, .8, .8), M)
    for i in range(4): panel(.47, .56, -.84 + i * .56, .49, .066, M)
def frame(x, y, w, h, M, d=.05):
    for s in (-1, 1): box(.07, h + .14, d, x + s * (w / 2 + .035), y, .06 + d / 2, 'brass', .02, (1, 1, 1), M, 2); box(w + .14, .07, d, x, y + s * (h / 2 + .035), .06 + d / 2, 'brass', .02, (1, 1, 1), M, 2)
    for a in (-1, 1):
        for b in (-1, 1): blob(.055, .055, .035, x + a * (w / 2 + .035), y + b * (h / 2 + .035), .1, 'brass', sub=1, M=M)
# 1 wall with a portrait whose face is not quite flat
def F_wall(M):
    wains(M); relief(W, HH - .84, 0, .84 + (HH - .84) / 2, .06, lambda X, Y: X * 0, 'paper', 2, 2, M=M); frame(0, 1.62, .56, .74, M)
    relief(.56, .74, 0, 1.62, .075, lambda X, Y: face(X, Y, 0, .04, .20, .06, .35) * .45, 'canvas', 26, 32, (.62, .56, .46), M)
model('wall'); both(F_wall)
# 2 wall with people inside it, pushing the wallpaper out
def F_face(M):
    wains(M)
    def H(X, Y):
        h = X * 0
        for q in (face(X, Y, -.52, .18, .23, .22), face(X, Y, .36, -.16, .25, -.18), face(X, Y, .86, .36, .17, -.4), hand(X, Y, -.02, .28, .19, .25), hand(X, Y, -.92, -.12, .18, .35), hand(X, Y, .80, -.22, .18, -.4), hand(X, Y, -.24, -.34, .17, -.1)): h = smax(h, q, .035)
        return h * 1.25 * np.clip((1.15 - np.abs(X)) / .08, 0, 1) * np.clip((.74 - np.abs(Y)) / .06, 0, 1)
    relief(W, HH - .84, 0, .84 + (HH - .84) / 2, .06, H, "paper", 60, 40, M=M)
model('faces'); both(F_face)
# 3 double doors with a screaming face carved in each upper panel
def F_door(M):
    for s in (-1, 1):
        x = s * W / 4; w = W / 2 - .01; box(w, HH, .05, x, HH / 2, .02, 'wood', .008, (.75, .75, .75), M)
        for a in (-1, 1): box(.13, HH, .035, x + a * (w / 2 - .065), HH / 2, .055, 'wood', .01, (1, 1, 1), M)
        for y, h in ((.12, .24), (.98, .16), (HH - .09, .18)): box(w - .26, h, .035, x, y, .055, 'wood', .01, (1, 1, 1), M)
        panel(w - .34, .56, x, .57, .05, M)
        relief(w - .28, 1.04, x, 1.6, .046, lambda X, Y: smax(smax(face(X, Y, 0, .10, .27, .05 * s) * .55, hand(X, Y, -.2, -.36, .14, .3) * .55, .02), hand(X, Y, .2, -.36, .14, -.3) * .55, .02), "wood", 26, 34, (1.05, .95, .9), M)
        lathe([(.012, 0), (.03, .004), (.034, .012), (.014, .02), (.012, .045), (.03, .055), (.038, .075), (.028, .094), (.004, .1)], 0, 0, 0, 'brass', 12, (1, 1, 1), M @ TR(s * .075, 1.0, .07, math.pi / 2)); box(.06, .2, .008, s * .075, .97, .076, 'brass', .003, (.8, .8, .8), M)
        for y in (.3, 1.2, 2.05): box(.16, .035, .012, s * (W / 2 - .12), y, .078, 'iron', .004, (1, 1, 1), M)
        for k in range(5): box(.006, rnd.uniform(.2, .42), .01, x + rnd.uniform(-.2, .3) * s, rnd.uniform(.5, .8), .083, 'black', 0, (1, 1, 1), M @ TR(rz=rnd.uniform(-.1, .1)))
model('door'); both(F_door)
# 4 bookcase
def F_books(M):
    box(W, HH, .03, 0, HH / 2, -.005 if M is BACK else 0, 'wood', 0, (.35, .35, .35), M)
    for s in (-1, 1): box(.07, HH, .22, s * (W / 2 - .035), HH / 2, .11, 'wood', .01, (1, 1, 1), M)
    ys = [.12, .5, .88, 1.24, 1.6, 1.94, HH - .05]
    for y in ys: box(W - .1, .04, .22, 0, y, .11, 'wood', .008, (1, 1, 1), M)
    box(W, .1, .24, 0, .05, .12, 'wood', .012, (1, 1, 1), M)
    for a, b in zip(ys, ys[1:]):
        x = -W / 2 + .1; gap = b - a - .05
        while x < W / 2 - .13:
            t = rnd.uniform(.03, .075); h = gap * rnd.uniform(.68, .95)
            if rnd.random() < .86: c = rnd.choice([(.30, .07, .06), (.10, .17, .11), (.22, .16, .07), (.09, .10, .22), (.32, .22, .09), (.12, .08, .07)]); k = rnd.uniform(.6, 1.2); box(t * .94, h, .15, x + t / 2, a + .02 + h / 2, .11 + rnd.uniform(-.015, .02), 'plain', 0, tuple(q * k for q in c), M @ TR(x + t / 2, a, 0, rz=rnd.choice([0, 0, 0, 0, -.1])) @ TR(-x - t / 2, -a, 0))
            x += t
model('books'); both(F_books)
# 5 door casing: fluted posts, a heavy lintel and something looking down from the middle
def F_case(M):
    for s in (-1, 1):
        x = s * (W / 2 + .07); box(.16, HH, .035, x, HH / 2, .085, 'wood', .008, (.9, .9, .9), M); box(.19, .2, .06, x, .1, .095, 'wood', .012, (1, 1, 1), M); box(.2, .1, .07, x, HH - .03, .1, 'wood', .02, (1, 1, 1), M)
        for k in (-.04, 0, .04): box(.018, HH - .42, .014, x + k, HH / 2 + .03, .106, 'wood', .005, (.75, .75, .75), M)
    box(W + .3, .14, .06, 0, HH + .08, .095, 'wood', .012, (1, 1, 1), M); box(W + .36, .05, .11, 0, HH + .17, .11, 'wood', .02, (1.1, 1.1, 1.1), M)
    relief(.26, .30, 0, HH + .09, .11, lambda X, Y: face(X, Y, 0, .02, .125, 0, .8) * 1.1, 'wood', 15, 17, (1.05, 1, .9), M)
model('case'); both(F_case)
# 6 wardrobe
model('wardrobe'); box(1.1, 1.86, .52, 0, 1.03, 0, 'wood', .012, (.7, .7, .7)); box(1.2, .1, .6, 0, 2.0, .01, 'wood', .03, seg=2); box(1.16, .16, .58, 0, .1, .01, 'wood', .02); relief(1.05, .3, 0, 2.18, .22, lambda X, Y: .02 + .05 * g(X, .16) * g(Y + .05, .1), 'wood', 14, 6)
for s in (-1, 1):
    box(.51, 1.72, .03, s * .265, 1.05, .27, 'wood', .008); panel(.36, .6, s * .265, .56, .285, None); relief(.38, .92, s * .265, 1.42, .288, lambda X, Y: hand(X, Y, 0, -.02, .2, s * .1) * .5, 'wood', 20, 40); blob(.022, .022, .022, s * .045, 1.02, .31, 'brass', sub=1)
    for z in (-.2, .2): lathe([(.03, -.02), (.05, .02), (.035, .05)], s * .48, 0, z, 'wood', 8)
# 7 the doll
model('doll'); sk = (.80, .70, .58)
def dh(p):
    q = p.copy(); f = max(0, p.z)
    for e in (-.36, .36): q -= p * .22 * math.exp(-((p.x - e) ** 2 + (p.y - .05) ** 2) / .025) * (p.z > 0)
    q.z += .10 * math.exp(-(p.x ** 2 + (p.y + .16) ** 2) / .012) * (p.z > 0); q.z += .08 * math.exp(-((abs(p.x) - .42) ** 2 + (p.y + .28) ** 2) / .05) * (p.z > 0); q -= Vector((0, 0, .16)) * math.exp(-(p.x ** 2 / .05 + (p.y + .50) ** 2 / .008)) * (p.z > 0); return q
blob(.092, .108, .098, 0, .475, .01, 'plain', sk, 4, f=dh)
for s in (-1, 1): blob(.021, .021, .02, s * .034, .482, .078, 'black', (1, 1, 1), 2); blob(.006, .006, .006, s * .034, .485, .098, 'plain', (.9, .06, .03), 1)
box(.05, .012, .012, 0, .421, .088, 'black', .003)
for i in range(4): box(.007, .012, .006, -.016 + i * .0105, .424, .096, 'plain', 0, (.9, .86, .74))
tube([(.02, .57, .075), (.035, .54, .097), (.02, .51, .103), (.045, .485, .098), (.035, .455, .098)], .0022, .0012, 'black', 4)
for i in range(46):
    a = rnd.uniform(.9, 5.4) if i > 8 else rnd.uniform(0, 6.28); y = rnd.uniform(.50, .57); r = .1 * math.sqrt(max(.05, 1 - ((y - .475) / .112) ** 2)); L = rnd.uniform(.08, .2); x, z = math.sin(a) * r, math.cos(a) * r + .01; tube([(x * .9, y, z * .9), (x * 1.18, y - .02, z * 1.18), (x * 1.3, y - L * .6, z * 1.25), (x * 1.22 + rnd.uniform(-.02, .02), y - L, z * 1.15)], .011, .003, 'plain', 4, (.10, .06, .03))
lathe([(.17, .02), (.18, .05), (.12, .16), (.075, .26), (.07, .33), (.045, .38), (.03, .39)], 0, 0, 0, 'cloth', 16, (.62, .55, .5)); lathe([(.05, 0), (.075, .012), (.05, .024)], 0, .365, 0, 'cloth', 14, (.9, .86, .8))
for s in (-1, 1):
    tube([(s * .07, .34, 0), (s * .13, .25, .03), (s * .12, .17, .09)], .028, .017, 'cloth', 8, (.62, .55, .5)); blob(.022, .028, .018, s * .118, .148, .103, 'plain', sk, 2); tube([(s * .06, .07, .08), (s * .075, .05, .2), (s * .08, .04, .3)], .03, .024, 'plain', 8, sk); blob(.03, .036, .045, s * .082, .045, .33, 'black', (1, 1, 1), 2)
# 8 chandelier, hangs down from y=0
model('chandelier'); tube([(0, 0, 0), (0, -.32, 0)], .012, .012, 'iron', 6); lathe([(.02, 0), (.05, .03), (.03, .09), (.08, .16), (.05, .24), (.02, .3)], 0, -.62, 0, 'brass', 12); lathe([(.1, 0), (.07, .03)], 0, -.035, 0, 'brass', 12)
for i in range(6):
    a = i / 6 * 6.283; c, s = math.cos(a), math.sin(a); tube([(c * r, y, s * r) for r, y in ((.04, -.5), (.16, -.62), (.3, -.6), (.38, -.5), (.38, -.44))], .012, .009, 'brass', 5); lathe([(.015, 0), (.055, .012), (.05, .02)], c * .38, -.45, s * .38, 'brass', 10); lathe([(.017, 0), (.019, .06), (.014, .1)], c * .38, -.435, s * .38, 'wax', 7); lathe([(.001, 0), (.012, .018), (.001, .055)], c * .38, -.33, s * .38, 'flame', 6); tube([(c * .3, -.62, s * .3), (c * .31, -.69 - .04 * (i % 2), s * .31)], .012, .003, 'plain', 4, (.5, .55, .56))
# 9 fireplace, with a mouth carved round the fire
model('fireplace'); st = (.36, .33, .30)
for s in (-1, 1): box(.34, 1.15, .4, s * .78, .57, 0, 'plain', .02, st); box(.4, .14, .46, s * .78, .07, .02, 'plain', .02, st); lathe([(.09, 0), (.1, .05), (.065, .1), (.075, .8), (.1, .86), (.1, .92)], s * .78, .14, .24, 'plain', 12, (.42, .39, .35))
box(1.96, .34, .4, 0, 1.2, 0, 'plain', .02, st); box(2.2, .09, .56, 0, 1.42, .05, 'wood', .025, seg=2); relief(1.2, .33, 0, 1.2, .205, lambda X, Y: face(X, Y, 0, .03, .15, 0) + face(X, Y, -.38, .02, .11, .2) + face(X, Y, .38, .02, .11, -.2), 'plain', 60, 18, (.42, .39, .35)); box(1.24, 1.06, .04, 0, .52, -.18, 'black', 0)
for i in range(14): a = -1.05 + i * .1615; lathe([(.032, 0), (.024, -.06), (.002, -.14 - .05 * (i % 3))], a * .55, 1.05, .14, 'plain', 5, (.6, .54, .42))
for i in range(5): tube([(-.3 + i * .04, .08 + i * .05, -.02 + (i % 2) * .08), (.3 - i * .03, .1 + i * .045, .03)], .05, .042, 'plain', 7, (.09, .05, .03))
for i in range(9): box(.012, .3, .012, -.4 + i * .1, .2, .17, 'iron', 0)
# 10 candles on a skull
model('candles')
for i, (x, z, h) in enumerate(((0, 0, .26), (.09, .04, .17), (-.08, .06, .2), (.03, -.09, .13), (-.06, -.07, .22), (.13, -.05, .1))):
    lathe([(.045, 0), (.034, .012), (.027, .03), (.028, h - .02), (.03, h), (.012, h - .006)], x, 0, z, 'wax', 9)
    for k in range(3): a = rnd.uniform(0, 6.28); L = rnd.uniform(.03, .09); tube([(x + math.cos(a) * .026, h, z + math.sin(a) * .026), (x + math.cos(a) * .033, h - L, z + math.sin(a) * .033)], .005, .008, 'wax', 5)
    lathe([(.001, 0), (.0115, .016), (.001, .052)], x, h + .008, z, 'flame', 6)
# 11 grandfather clock
model('clock'); box(.5, .42, .34, 0, .21, 0, 'wood', .02, seg=2); box(.4, 1.1, .26, 0, .95, 0, 'wood', .012, (.85, .85, .85)); box(.5, .52, .34, 0, 1.76, 0, 'wood', .02); box(.58, .07, .4, 0, 2.04, 0, 'wood', .02); relief(.5, .26, 0, 2.18, .1, lambda X, Y: .03 + .07 * g(X, .09) * g(Y, .08), 'wood', 16, 8)
lathe([(.17, 0), (.18, .015), (.165, .022)], 0, 0, 0, 'brass', 22, M=TR(0, 1.78, .168, math.pi / 2)); relief(.32, .32, 0, 1.78, .176, lambda X, Y: np.where(np.hypot(X, Y) < .155, .012 + face(X, Y, 0, 0, .1, 0, .6) * .35, -.02), 'plain', 26, 26, (.72, .66, .5)); box(.012, .1, .008, .0, 1.82, .235, 'black', 0); box(.09, .012, .008, .04, 1.78, .235, 'black', 0); box(.26, .82, .01, 0, .95, .128, 'black', 0); tube([(0, 1.3, .14), (0, .72, .14)], .006, .006, 'brass', 5); lathe([(.06, 0), (.066, .01), (.05, .02)], 0, 0, 0, 'brass', 16, M=TR(0, .7, .135, math.pi / 2))
# 12 wingback armchair, sat in for a hundred years
model('chair'); rd = (.10, .022, .02); pillow(.66, .24, .62, 0, .33, .02, 'cloth', rd); pillow(.6, .14, .56, 0, .47, .05, 'cloth', (.12, .026, .022)); pillow(.7, .92, .17, 0, .78, -.27, 'cloth', rd, TR(rx=-.08))
for s in (-1, 1): pillow(.15, .4, .62, s * .37, .45, .02, 'cloth', rd); pillow(.11, .5, .28, s * .36, .93, -.14, 'cloth', rd); lathe([(.02, 0), (.034, .05), (.04, .14), (.03, .18)], s * .3, 0, .28, 'wood', 8); lathe([(.02, 0), (.03, .18)], s * .3, 0, -.26, 'wood', 8)
for i in range(3):
    for j in range(3): blob(.012, .012, .008, -.18 + i * .18, .7 + j * .15, -.15 - j * .012, 'brass', sub=1)
# 13 four poster bed, somebody under the sheet
model('bed'); box(1.56, .2, 2.1, 0, .32, 0, 'wood', .02); pillow(1.46, .26, 2.02, 0, .5, 0, 'cloth', (.62, .57, .48)); pillow(.52, .16, .34, -.34, .68, -.78, 'cloth', (.74, .7, .6)); pillow(.52, .16, .34, .34, .68, -.78, 'cloth', (.74, .7, .6)); box(1.6, .9, .08, 0, .95, -1.06, 'wood', .02); relief(1.4, .7, 0, 1.05, -1.015, lambda X, Y: face(X, Y, 0, .02, .24, 0) * .6 + hand(X, Y, -.45, -.02, .16, .2) * .6 + hand(X, Y, .45, -.02, .16, -.2) * .6, 'wood', 60, 30)
for s in (-1, 1):
    for z in (-1.04, 1.04): lathe([(.04, 0), (.055, .1), (.04, .2), (.06, .4), (.035, .55), (.03, 1.2), (.045, 1.3), (.026, 1.5), (.03, 2.1), (.05, 2.16), (.004, 2.28)], s * .76, 0, z, 'wood', 9)
    box(.05, .06, 2.1, s * .76, 2.08, 0, 'wood', .01)
for z in (-1.04, 1.04): box(1.52, .06, .05, 0, 2.08, z, 'wood', .01)
relief(1.6, 1.5, 0, 0, 0, lambda X, Y: .04 + .02 * np.sin(X * 17) * np.sin(Y * 11) + smax(smax(cap(X, Y, (0, .62), (0, .60), .15), cap(X, Y, (0, .35), (0, -.05), .24) * .8, .05), cap(X, Y, (.03, -.05), (.06, -.7), .15) * .9, .06), 'cloth', 40, 40, (.7, .66, .56), TR(0, .62, .22, -math.pi / 2))
# 14 stag head
model('stag'); box(.34, .44, .04, 0, 0, .02, 'wood', .03, seg=2); fr = (.20, .13, .08); tube([(0, -.05, .02), (0, .02, .16), (0, .12, .26)], .13, .085, 'plain', 10, fr); blob(.075, .085, .16, 0, .13, .36, 'plain', fr, 3); blob(.045, .04, .05, 0, .10, .51, 'black', sub=2)
for s in (-1, 1):
    blob(.016, .016, .016, s * .066, .16, .35, 'plain', (.95, .85, .6), 1); tube([(s * .06, .2, .26), (s * .16, .24, .22), (s * .2, .22, .2)], .03, .006, 'plain', 5, fr); m = [(s * .04, .21, .3), (s * .12, .36, .24), (s * .26, .5, .2), (s * .3, .68, .26), (s * .24, .82, .32)]; tube(m, .02, .006, 'plain', 6, (.42, .36, .27))
    for i, (dx, dy, dz) in ((1, (.02, .16, .12)), (2, (.14, .12, .06)), (3, (.13, .1, .05)), (2, (-.02, .16, .06))): tube([m[i], (m[i][0] + s * dx, m[i][1] + dy, m[i][2] + dz)], .012, .003, 'plain', 5, (.42, .36, .27))
# 15 mirror
model('mirror'); box(.7, 1.05, .02, 0, 0, .005, 'mirror', 0)
for i in range(40):
    a = i / 40 * 6.283; x = math.copysign(abs(math.cos(a)) ** .6, math.cos(a)) * .37; y = math.copysign(abs(math.sin(a)) ** .6, math.sin(a)) * .55; blob(.045 + .012 * (i % 2), .045 + .012 * (i % 2), .03, x, y, .02, 'brass', sub=1)
relief(.3, .28, 0, .62, .02, lambda X, Y: face(X, Y, 0, 0, .13, 0), 'brass', 20, 20)
# 16 claw-foot bath
model('bath'); po = (.66, .63, .55); bm = bmesh.new(); prof = [(.26, .16), (.4, .24), (.44, .5), (.47, .56), (.49, .55), (.47, .53), (.41, .5), (.37, .26), (.05, .22)]; n = 26; R = []
for r, h in prof: R.append([bm.verts.new((math.cos(a) * r * .95, h, math.sin(a) * r * .95 + math.copysign(.44, math.sin(a)) * min(1, abs(math.sin(a)) * 4))) for a in [i / n * 6.2832 for i in range(n)]])
for a, b in zip(R, R[1:]):
    for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', po)
for sx in (-1, 1):
    for sz in (-1, 1): tube([(sx * .26, .2, sz * .5), (sx * .33, .1, sz * .56), (sx * .34, .02, sz * .6)], .04, .028, 'iron', 6)
tube([(0, .5, -.95), (0, .85, -.95), (0, .88, -.85), (0, .8, -.78)], .02, .018, 'brass', 7)
# ---- export: positions, normals, uvs, and baked shade in the vertex colours ----
def export():
    DATA = {}; tot = 0
    for name, parts in PARTS.items():
        allv = []; allf = []; o = 0
        for me, mat, t in parts:
            me.calc_loop_triangles(); allv += [v.co.copy() for v in me.vertices]; allf += [tuple(o + i for i in lt.vertices) for lt in me.loop_triangles]; o += len(me.vertices)
        bvh = BVHTree.FromPolygons(allv, allf); r = np.random.RandomState(3); D = r.normal(size=(20, 3)); D /= np.linalg.norm(D, axis=1)[:, None]; D = [Vector(d) for d in D]; G = {}
        flat = name in ('wall', 'faces', 'door', 'books')
        for me, mat, t in parts:
            cn = me.corner_normals; key = {}; g_ = G.setdefault(mat, dict(p=[], n=[], u=[], c=[], i=[], k={})); base = id(me)
            for lt in me.loop_triangles:
                for li, vi in zip(lt.loops, lt.vertices):
                    nn = cn[li].vector; co = me.vertices[vi].co; ax = max(range(3), key=lambda q: abs(lt.normal[q])) if mat not in ('paper', 'canvas') else 2
                    k = (base, vi, round(nn.x, 1), round(nn.y, 1), round(nn.z, 1), ax)
                    if k not in g_['k']:
                        occ = 0; q0 = co + nn * .006
                        for d in D:
                            d2 = d if d.dot(nn) > 0 else -d
                            hit = bvh.ray_cast(q0, d2, .45)
                            if hit[0] is not None: occ += 1 - hit[3] / .45
                        ao = max(.1, 1 - occ / len(D) * (2.0 if name == 'faces' else 1.35)); g_['k'][k] = len(g_['p'])
                        if mat == 'paper': u = (co.x / W + .5, (co.y - .84) / (HH - .84))
                        elif mat == 'canvas': u = (co.x / .56 + .5, (co.y - 1.25) / .74)
                        else: u = ((co.z, co.y), (co.x, co.z), (co.x, co.y))[ax]; u = (u[1], u[0]) if mat == 'wood' and name in ('case',) else u
                        g_['p'].append(co[:]); g_['n'].append(nn[:]); g_['u'].append(u); g_['c'].append([min(1, (ao * q) ** 1) for q in t])
                    g_['i'].append(g_['k'][k])
        E = {}
        for mat, q in G.items():
            b = lambda a, ty: base64.b64encode(np.asarray(a).astype(ty).tobytes()).decode()
            E[mat] = dict(p=b(np.array(q['p']) * 8000, '<i2'), n=b(np.array(q['n']) * 127, 'i1'), u=b(np.clip(np.array(q['u']) * 4000, -32767, 32767), '<i2'), c=b(np.array(q['c']) * 255, 'u1'), i=b(q['i'], '<u2')); assert len(q['p']) < 65535; tot += len(q['i']) // 3
        DATA[name] = E; print(name, sum(len(q['i']) // 3 for q in G.values()), flush=True)
    open(OUT + '/h_house.js', 'w').write('window.HMODELS=' + json.dumps(DATA, separators=(',', ':')) + ';'); print('tris', tot)
export()
# ---- preview scene ----
C = dict(wood=(.16, .07, .035), paper=(.2, .07, .06), canvas=(.3, .26, .2), brass=(.5, .35, .12), iron=(.05, .05, .055), black=(.005, .005, .005), wax=(.7, .62, .45), flame=(1, .5, .1), mirror=(.3, .33, .35), cloth=(.6, .6, .6), plain=(1, 1, 1))
for i, (name, parts) in enumerate(PARTS.items()):
    for me, mat, t in parts:
        mt = bpy.data.materials.new(mat); mt.use_nodes = True; p = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = tuple(a * b for a, b in zip(C[mat], t)) + (1,); p.inputs['Roughness'].default_value = .5; p.inputs['Metallic'].default_value = .8 if mat in ('brass', 'iron') else 0
        me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); ob.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Translation(((i % 8) * 2.9, -(i // 8) * 3.2 + (1.2 if name in ('stag', 'mirror') else 2 if name == 'chandelier' else 0), 0))
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 20; sc.cycles.use_denoising = True; sc.render.resolution_x = 1700; sc.render.resolution_y = 560
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.12, .13, .16, 1)
for x in range(4):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = 260; l.size = .7; l.color = (1, .85, .66); o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = (x * 7 - 1.5, -4, 2.6); o.rotation_euler = (Vector((x * 7, 0, -.4)) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 23.6; cam.location = (8, -12, .5); cam.rotation_euler = (Vector((10.15, 0, -.5)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = OUT + '/house_preview.png'; bpy.ops.render.render(write_still=True)
