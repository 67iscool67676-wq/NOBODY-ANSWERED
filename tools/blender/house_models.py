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
    relief(.56, .74, 0, 1.62, .075, lambda X, Y: face(X, Y, 0, .04, .20, .06, .35) * .05, 'canvas', 26, 32, (.62, .56, .46), M)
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

# ---- figures: loose shapes melted into one skin ----
def fuse(name, build, mat, tint, voxel=.012, ratio=.35, disp=0):
    global CUR
    keep = CUR; CUR = '_t'; PARTS['_t'] = []; build(); bm = bmesh.new()
    for me, _, _ in PARTS.pop('_t'): bm.from_mesh(me)
    CUR = keep; me = bm2me(bm)
    add(me, mat, tint, None, 180, [('REMESH', dict(mode='VOXEL', voxel_size=voxel)), ('SMOOTH', dict(factor=.6, iterations=3)), ('DECIMATE', dict(ratio=ratio))])
def limb_(pts, rs, n=8):
    for i in range(len(pts) - 1): tube([pts[i], pts[i + 1]], rs[i], rs[i + 1], 'plain', n)
    for p, r in zip(pts, rs): blob(r * 1.12, r * 1.12, r * 1.12, *p, 'plain', sub=2)
def claw_hand(w, d, side, L=1., down=.0):
    """long fingers from wrist w, pointing along d"""
    w, d = Vector(w), Vector(d).normalized(); u = d.cross(Vector((0, 0, 1))).normalized() if abs(d.z) < .9 else Vector((1, 0, 0)); blob(.034, .042, .026, *(w + d * .05), 'plain', sub=2)
    for i in range(5):
        o = u * (i - 2) * .031 * side; a = w + d * .07 + o; b = a + (d + u * (i - 2) * .12 * side) * .085 * L; c = b + (d + Vector((0, -.25 - down, .12))) * .075 * L; e = c + (d + Vector((0, -.5 - down, -.1))) * .06 * L; limb_([a, b, c, e], [.0125, .0115, .0095, .003], 6)
# 17 the thing that looks round the door: too tall for the room, bent to fit
model('peek')
def b_peek():
    sp = [(.10, .98, -.10), (.13, 1.22, -.15), (.10, 1.46, -.14), (.02, 1.66, -.06)]; limb_(sp, [.075, .062, .092, .075], 10); blob(.13, .09, .10, .1, .96, -.09, 'plain'); blob(.155, .20, .115, .08, 1.46, -.12, 'plain')
    limb_([(.02, 1.66, -.06), (-.10, 1.83, 0), (-.25, 1.93, .05), (-.36, 1.93, .08)], [.052, .036, .033, .040], 10)
    for x in (-.03, .02, .06): tube([(x + .03, 1.60, 0), (x - .16, 1.86, .06), (-.34, 1.90, .08)], .010, .007, 'plain', 6)
    M = Matrix.Translation((-.43, 1.90, .11)) @ Matrix.Rotation(.62, 4, 'Z') @ Matrix.Rotation(.12, 4, 'X')
    def hd(p):
        q = p.copy(); fr = p.z > 0
        for e in (-.40, .40): q -= p * .60 * math.exp(-((p.x - e) ** 2 + (p.y - .10) ** 2) / .062) * fr
        q.z -= .30 * math.exp(-((abs(p.x) - .60) ** 2 + (p.y + .30) ** 2) / .05) * fr; q.z += .07 * math.exp(-((abs(p.x) - .60) ** 2 + (p.y + .02) ** 2) / .03) * fr; q.x *= 1 - .30 * max(0, -p.y); q.z += .05 * math.exp(-(p.x ** 2 + (p.y + .14) ** 2) / .012) * fr
        ym = -.50 + .42 * abs(p.x) ** 1.6; q -= p * .13 * math.exp(-((p.y - ym) ** 2) / .0032) * (abs(p.x) < .62) * fr; return q
    blob(.112, .160, .128, 0, 0, 0, 'plain', sub=5, M=M, f=hd)
    limb_([(-.06, 1.62, -.05), (-.24, 1.36, .02), (-.30, 1.08, .10), (-.36, 1.16, .16)], [.045, .030, .024, .020]); claw_hand((-.36, 1.18, .15), (-.55, .35, .3), 1, 1.5)
    limb_([(.18, 1.60, -.12), (.06, 1.18, .02), (-.22, .92, .10), (-.33, .86, .14)], [.045, .030, .023, .020]); claw_hand((-.34, .86, .14), (-.8, .1, .3), 1, 1.4)
    for sx in (0, 1): limb_([(.04 + sx * .12, .93, -.09), (-.02 + sx * .16, .50, .06), (.04 + sx * .13, .06, -.10), (-.02 + sx * .14, .03, .06)], [.060, .036, .024, .022])
    for i in range(7):
        y = 1.58 - i * .045
        for sd in (-1, 1): tube([(.08 + sd * .02, y, -.02), (.08 + sd * .10, y - .01, -.04), (.08 + sd * .15, y + .02, -.12)], .008, .008, 'plain', 5)
fuse('peek', b_peek, 'plain', (.23, .19, .155), .0085, .17)
MP = Matrix.Translation((-.43, 1.90, .11)) @ Matrix.Rotation(.62, 4, 'Z') @ Matrix.Rotation(.12, 4, 'X')
for s in (-1, 1): blob(.036, .040, .026, s * .045, .017, .070, 'black', sub=3, M=MP); blob(.0036, .0036, .004, s * .044, .014, .0945, 'flame', sub=1, M=MP)
mo = [(x, -.096 + 7 * x * x, .101 - 7.5 * x * x) for x in [(-.056 + i * .0112) for i in range(11)]]; tube(mo, .0085, .0085, 'black', 7, (1, 1, 1), MP)
for i, (x, y, z) in enumerate(mo[1:-1]):
    for u in (-1, 1): tube([(x + rnd.uniform(-.003, .003), y + u * .009, z + .004), (x + rnd.uniform(-.004, .004), y - u * .002, z + .008)], .0034, .0010, 'plain', 5, (.62, .52, .34), MP)
# 18 the shadow man: hat, long torn coat, hands that reach the floor
model('shade')
def b_shade():
    n = 64; bm = bmesh.new(); R = []; prof = [(.02, .30, .20), (.25, .27, .19), (.6, .225, .165), (1.0, .175, .135), (1.25, .20, .135), (1.52, .255, .135), (1.66, .235, .12), (1.74, .12, .09), (1.82, .062, .062)]
    for y, rx, rz in prof:
        k = max(0, 1 - y / 1.2); R.append([bm.verts.new((math.cos(a) * rx * (1 + .10 * k * math.sin(a * 9) + .06 * k * math.sin(a * 5 + 1)), y + (.09 * math.sin(a * 11) + .06 * math.sin(a * 7 + 2) if y < .1 else 0) + (.05 if y < .1 else 0), math.sin(a) * rz * (1 + .14 * k * math.sin(a * 9)) + .05 * max(0, y - 1.3))) for a in [i / n * 2 * math.pi for i in range(n)]])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bm.faces.new(R[0]); bm.faces.new(R[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain')
    blob(.088, .128, .100, .012, 1.92, .055, 'plain', sub=3); T_ = TR(.012, 2.0, .05, .10, 0, -.13)
    lathe([(.255, -.014), (.262, 0), (.13, .024), (.118, .05), (.108, .20), (.085, .235), (.02, .225)], 0, 0, 0, 'plain', 28, M=T_)
    for s in (-1, 1):
        tube([(s * .04, 1.66, .10), (s * .10, 1.50, .15), (s * .05, 1.20, .155)], .026, .012, 'plain', 6)
        limb_([(s * .235, 1.60, .02), (s * .33, 1.18, .02), (s * .315, .84, .11)], [.066, .052, .045], 10); claw_hand((s * .315, .82, .12), (0, -1, .1), s, 2.0, 0)
fuse('shade', b_shade, 'plain', (.030, .026, .028), .0105, .14)
for s in (-1, 1): blob(.0045, .0045, .004, s * .030 + .012, 1.935, .152, 'flame', sub=1)
# 19 an old coat on a hook, hung so the shoulders still look full
model('coat')
def b_coat():
    n = 48; bm = bmesh.new(); R = []
    for y, rx, rz in ((-1.18, .235, .10), (-1.0, .22, .095), (-.6, .185, .085), (-.3, .195, .085), (-.12, .20, .075), (-.05, .11, .06), (0, .055, .045)):
        k = max(0, -y / 1.2); R.append([bm.verts.new((math.cos(a) * rx * (1 + .10 * k * math.sin(a * 8)), y + (.02 * math.sin(a * 5) if y < -1.1 else 0), math.sin(a) * rz * (1 + .35 * k * math.sin(a * 8 + 1)))) for a in [i / n * 2 * math.pi for i in range(n)]])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bm.faces.new(R[0]); bm.faces.new(R[-1][::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain')
    for s in (-1, 1): limb_([(s * .17, -.11, 0), (s * .245, -.42, .02), (s * .235, -.78, .045)], [.060, .052, .050], 9); tube([(s * .03, -.01, .05), (s * .07, -.16, .085), (s * .015, -.42, .09)], .022, .010, 'plain', 6)
fuse('coat', b_coat, 'plain', (.13, .10, .085), .011, .13)
for i in range(3): blob(.011, .011, .006, .02, -.46 - i * .16, .10, 'brass', sub=1)
tube([(0, 0, 0), (0, .05, .005), (0, .07, -.03)], .006, .006, 'iron', 5)
# 20 the house from outside. Built at 1/4 size (the file format holds 4 m), shown at 4x
model('mansion'); wdT = (.22, .20, .185); trT = (.40, .37, .33); rfT = (.055, .055, .065); dkT = (.10, .09, .085)
def sh(t, a, b): k = rnd.uniform(a, b); return tuple(c * k for c in t)
def siding(x0, x1, y0, y1, z, axis='x', holes=(), depth=.05, step=.21):
    y = y0
    while y < y1 - .02:
        t = sh(wdT, .72, 1.12); segs = [(x0, x1)]
        for hx0, hx1, hy0, hy1 in holes:
            if y + step > hy0 and y < hy1: segs = [q for a, b in segs for q in ((a, min(b, hx0)), (max(a, hx1), b)) if q[1] - q[0] > .02]
        for a, b in segs:
            if rnd.random() < .035 and b - a > 2: c = rnd.uniform(a + .5, b - .7); segs2 = ((a, c), (c + .45, b))
            else: segs2 = ((a, b),)
            for p, q in segs2:
                M = TR((p + q) / 2, y + step / 2, z + .02, .26, 0, rnd.uniform(-.004, .004)) if axis == 'x' else TR(z, y + step / 2, (p + q) / 2, 0, 0, 0) @ TR(0, 0, 0, 0, math.pi / 2, 0) @ TR(0, 0, 0, .13 * (1 if z > 0 else -1), 0, 0)
                box(q - p, step * 1.12, depth, 0, 0, 0, 'wood', 0, t, M)
        y += step
def roofp(a, b, c, d, rows, n):
    """a-b is the eave, d-c the ridge above it"""
    a, b, c, d = map(Vector, (a, b, c, d)); nr = (b - a).cross(d - a).normalized(); nr = nr if nr.y > 0 else -nr; bm = bmesh.new()
    for r in range(rows):
        for i in range(n):
            t0, t1 = r / rows, min(1, (r + 1.12) / rows); drop = rnd.uniform(-.03, .05) / rows * 2; lift = rnd.uniform(.05, .085); u0, u1 = i / n + .003, (i + 1) / n - .003
            if rnd.random() < .02: continue
            P_ = lambda u, t, l: a.lerp(b, u).lerp(d.lerp(c, u), t) + nr * l
            q = [bm.verts.new(P_(u0, t0 - drop, lift)), bm.verts.new(P_(u1, t0 - drop, lift)), bm.verts.new(P_(u1, t1, .012)), bm.verts.new(P_(u0, t1, .012))]; e = [bm.verts.new(P_(u0, t0 - drop, 0)), bm.verts.new(P_(u1, t0 - drop, 0))]; bm.faces.new(q); bm.faces.new((e[0], e[1], q[1], q[0]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', rfT, None, 20)
    bm = bmesh.new(); V = [bm.verts.new(p - nr * o) for o in (0, .10) for p in (a, b, c, d)]
    for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)): bm.faces.new([V[i] for i in f])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', dkT, None, 20)
def win(x, y, z, w=1.0, h=1.7, M=None, lit=False, brk=0, shut=True):
    M = (M or Matrix()) @ Matrix.Translation((x, y, z)); 
    if not lit: box(w, h, .03, 0, 0, -.03, 'black', 0, M=M)
    for s in (-1, 1): box(.12, h + .2, .12, s * (w / 2 + .05), 0, .02, 'wood', .01, trT, M)
    box(w + .5, .13, .24, 0, -h / 2 - .08, .05, 'wood', .015, trT, M); box(w + .46, .16, .2, 0, h / 2 + .10, .05, 'wood', .015, trT, M); box(w + .62, .07, .28, 0, h / 2 + .21, .07, 'wood', .015, trT, M)
    box(.045, h, .05, 0, 0, .01, 'wood', 0, trT, M); box(w, .06, .06, 0, 0, .015, 'wood', 0, trT, M)
    for q in (-.25, .25): box(w, .03, .04, 0, h * q, .01, 'wood', 0, trT, M)
    if shut:
        for s in (-1, 1):
            tl = rnd.uniform(-.03, .03) if rnd.random() < .6 else s * .13; Q = M @ TR(s * (w / 2 + .36), -.05 if abs(tl) < .1 else -.16, .06, 0, 0, tl); box(.46, h, .05, 0, 0, 0, 'wood', .01, (.10, .12, .11), Q)
            for i in range(11): box(.34, .085, .03, 0, -h / 2 + .16 + i * (h - .3) / 10, .03, 'wood', 0, (.13, .15, .14), Q @ TR(0, 0, 0, 0))
    for i in range(brk): box(w + .4, .17, .04, 0, -.45 + i * .5, .12, 'wood', .006, (.20, .15, .11), M @ TR(0, 0, 0, 0, 0, rnd.uniform(-.22, .22)))
hol = [(-3.75, -2.65, 1.1, 2.95), (2.85, 3.95, 1.1, 2.95), (-2.15, -1.05, 4.7, 6.5), (.85, 1.95, 4.7, 6.5), (3.85, 4.95, 4.7, 6.5), (-.95, .95, .4, 3.0)]
box(13.1, .5, 8.1, 0, .22, 0, 'plain', .02, (.17, .16, .15)); box(12.8, 6.9, 7.8, 0, 3.85, 0, 'wood', 0, (.09, .08, .075))
siding(-6.5, 6.5, .45, 7.25, 3.98, 'x', hol); siding(-4, 4, .45, 7.25, 6.48, 'z'); siding(-4, 4, .45, 7.25, -6.48, 'z')
for x in (-3.2, 3.4): win(x, 2.02, 4.05, brk=2 if x > 0 else 0)
for i, x in enumerate((-1.6, 1.4, 4.4)): win(x, 5.6, 4.05, brk=1 if i == 2 else 0)
for x in (-6.5, 6.5): box(.24, 6.9, .24, x, 3.85, 4.0, 'wood', .02, trT)
box(13.3, .3, .3, 0, 3.72, 4.05, 'wood', .02, trT); box(13.4, .34, .5, 0, 7.28, 4.1, 'wood', .03, trT)
for i in range(22): box(.12, .28, .34, -6.3 + i * .6, 7.03, 4.15, 'wood', .02, trT)
# steep main roof and the front gable, a face if you look long enough
roofp((-7.1, 7.3, 4.7), (7.1, 7.3, 4.7), (6.3, 12.0, 0), (-6.3, 12.0, 0), 17, 34); roofp((7.1, 7.3, -4.7), (-7.1, 7.3, -4.7), (-6.3, 12.0, 0), (6.3, 12.0, 0), 8, 8)
for s in (-1, 1):
    for i in range(20): w_ = 8.2 * (1 - (i + .5) / 20); box(.06, .24, w_, s * 6.45, 7.4 + i * .22, 0, 'wood', 0, wdT)
gx, gw = 2.9, 4.6
for i in range(19): w_ = gw * (1 - (i + .5) / 19); box(w_, .25, .1, gx, 7.42 + i * .22, 4.35, 'wood', 0, sh(wdT, .7, 1.1), TR(0, 0, 0))
roofp((gx - 2.75, 7.05, 4.95), (gx - 2.75, 7.05, .6), (gx, 11.9, .6), (gx, 11.9, 4.95), 13, 9); roofp((gx + 2.75, 7.05, .6), (gx + 2.75, 7.05, 4.95), (gx, 11.9, 4.95), (gx, 11.9, .6), 13, 9)
for s in (-1, 1):
    d_ = Vector((-s * 2.75, 4.85, 0)); L = d_.length; box(.22, L, .1, 0, 0, 0, 'wood', .02, trT, TR(gx + s * 1.375, 9.47, 4.98, 0, 0, s * math.atan2(2.75, 4.85)))
    for i in range(7): t = (i + .5) / 7; lathe([(.02, 0), (.10, .05), (.03, .22)], gx + s * 2.5 * (1 - t), 7.05 + 4.6 * t, 5.0, 'wood', 6, trT)
lathe([(.62, 0), (.62, .12), (.5, .14), (.48, .02)], 0, 0, 0, 'wood', 24, trT, TR(gx, 8.9, 4.4, math.pi / 2)); lathe([(.5, 0), (.5, .03)], 0, 0, 0, 'black', 24, M=TR(gx, 8.9, 4.42, math.pi / 2))
for a in (0, 1): box(.95, .05, .05, gx, 8.9, 4.5, 'wood', 0, trT, TR(gx, 8.9, 4.5, 0, 0, a * math.pi / 2) @ TR(-gx, -8.9, -4.5))
tube([(gx, 11.8, 4.95), (gx, 12.7, 4.95)], .05, .01, 'iron', 6)
# tower, eight sided, leaning a little
TW_ = TR(-6.2, 0, 1.6, 0, 0, .012); lathe([(2.9, 0), (2.9, .5), (2.72, .5), (2.72, 10.6)], 0, 0, 0, 'wood', 8, (.09, .08, .075), TW_ @ TR(0, 0, 0, 0, math.pi / 8), 10); ap = 2.72 * math.cos(math.pi / 8); fw = 2 * 2.72 * math.sin(math.pi / 8)
for k in range(8):
    F_ = TW_ @ TR(0, 0, 0, 0, k * math.pi / 4) @ TR(0, 0, ap)
    if k in (3, 4, 5): continue
    y = .55
    while y < 10.4:
        inw = k in (0, 1, 7) and any(abs(y + .1 - c) < .98 for c in (3, 5.9, 8.8)); t = sh(wdT, .72, 1.12)
        for a, b in (((-fw / 2, -.56), (.56, fw / 2)) if inw else ((-fw / 2, fw / 2),)): box(b - a, .235, .05, (a + b) / 2, y + .105, .03, 'wood', 0, t, F_ @ TR(0, y, 0, .0) @ TR(0, -y, 0))
        y += .21
    if k in (0, 1, 7):
        for c in (3, 5.9, 8.8): win(0, c, .06, 1.0, 1.66, F_, lit=(k == 0 and c == 8.8), shut=False, brk=1 if (k == 1 and c == 5.9) else 0)
    for c in (4.45, 7.35, 10.3): box(fw + .12, .22, .2, 0, c, .08, 'wood', .02, trT, F_)
    for i in range(3): box(.1, .3, .4, (i - 1) * .7, 10.55, .2, 'wood', .02, trT, F_)
    e, r2, a0, a1 = 3.35, 1.7, k * math.pi / 4 - math.pi / 8, k * math.pi / 4 + math.pi / 8; Pn = lambda r, a, y: (TW_ @ Vector((math.sin(a) * r, y, math.cos(a) * r)))[:]
    roofp(Pn(e, a0, 10.55), Pn(e, a1, 10.55), Pn(r2, a1, 12.3), Pn(r2, a0, 12.3), 7, 5); roofp(Pn(r2, a0, 12.3), Pn(r2, a1, 12.3), Pn(.05, a1, 16), Pn(.05, a0, 16), 11, 3)
lathe([(.05, 0), (.14, .1), (.04, .2), (.03, .9), (.005, 1.3)], 0, 15.75, 0, 'iron', 8, (1, 1, 1), TW_)
# porch: posts like teeth
box(7.8, .34, 3.1, 0, .33, 5.5, 'wood', .02, dkT)
for i in range(26): box(.27, .05, 3.2, -3.78 + i * .302, .52, 5.5, 'wood', .006, sh((.24, .21, .18), .6, 1.1))
for i in range(4): box(3.0, .16, .42, 0, .42 - i * .12, 7.2 + i * .36, 'wood', .015, (.22, .19, .165))
post = [(.13, 0), (.13, .5), (.08, .55), (.10, .7), (.075, 1.3), (.09, 1.9), (.06, 1.95), (.12, 2.1), (.12, 2.55)]
for x in (-3.6, -1.6, 1.6, 3.6): lathe(post, x, .54, 6.85, 'wood', 12, trT); [tube([(x, 2.55, 6.85), (x + s * .2, 2.8, 6.85), (x + s * .55, 3.02, 6.85)], .05, .03, 'wood', 6, trT) for s in (-1, 1)]
for a, b in ((-3.6, -1.6), (1.6, 3.6)):
    box(b - a, .09, .12, (a + b) / 2, 1.42, 6.85, 'wood', .02, trT); box(b - a, .07, .1, (a + b) / 2, .74, 6.85, 'wood', .02, trT)
    for i in range(9):
        if rnd.random() < .82: lathe([(.028, 0), (.05, .15), (.022, .35), (.04, .62)], a + .22 + i * (b - a - .4) / 8, .78, 6.85, 'wood', 6, trT)
for i in range(38): lathe([(.05, 0), (.035, -.12), (.004, -.30 - .10 * (i % 2))], -3.7 + i * .2, 3.06, 6.95, 'wood', 5, trT)
box(7.9, .18, .24, 0, 3.12, 6.9, 'wood', .02, trT); roofp((-4.1, 3.15, 7.25), (4.1, 3.15, 7.25), (3.9, 4.05, 3.95), (-3.9, 4.05, 3.95), 9, 22)
# chimney
box(1.1, 4.2, 1.0, 4.9, 11.4, -1.4, 'plain', .02, (.16, .09, .075)); box(1.4, .25, 1.3, 4.9, 13.4, -1.4, 'plain', .03, (.13, .08, .07)); [lathe([(.17, 0), (.14, .7)], 4.65 + i * .5, 13.5, -1.4, 'plain', 10, (.2, .11, .08)) for i in (0, 1)]
for r in range(20):
    for c in range(4): box(.25, .17, .06, 4.51 + c * .27 + (r % 2) * .05 - .02, 9.45 + r * .205, -.90, 'plain', .008, sh((.22, .11, .085), .6, 1.2))
for me, _, _ in PARTS['mansion']: me.transform(Matrix.Scale(.25, 4))

# 21.. the rest of the furniture
def leg(x, z, h, r=.03, M=None, t=(1, 1, 1)): lathe([(r * .7, 0), (r * 1.1, .02 * h), (r * .6, .10 * h), (r * .9, .45 * h), (r * .65, .55 * h), (r * 1.25, .72 * h), (r * .8, .78 * h), (r * 1.2, h)], x, 0, z, 'wood', 9, t, M)
model('lamp'); lathe([(.20, 0), (.19, .02), (.06, .05), (.035, .12), (.055, .35), (.03, .5), (.06, .68), (.29, .73), (.31, .745), (.31, .77), (.29, .78)], 0, 0, 0, 'wood', 18)
lathe([(.075, .78), (.07, .80), (.03, .83), (.055, .93), (.06, .98), (.025, 1.06), (.012, 1.10), (.012, 1.36)], 0, 0, 0, 'brass', 14); lathe([(.215, 1.20), (.21, 1.205), (.15, 1.33), (.085, 1.45), (.08, 1.45), (.145, 1.33), (.205, 1.21)], 0, 0, 0, 'plain', 20, (.62, .40, .20))
blob(.035, .05, .035, 0, 1.27, 0, 'flame', sub=2)
for i in range(30): a = i / 30 * 6.283; tube([(math.cos(a) * .213, 1.21, math.sin(a) * .213), (math.cos(a) * .217, 1.165 - .012 * (i % 3), math.sin(a) * .217)], .005, .003, 'plain', 4, (.30, .12, .07))
model('stand'); lathe([(.24, 0), (.22, .035), (.05, .07), (.03, .14), (.04, .6), (.026, .7), (.026, 1.6), (.045, 1.66), (.02, 1.78), (.045, 1.83), (.004, 1.90)], 0, 0, 0, 'wood', 12)
for i in range(5): a = i / 5 * 6.283; c, z = math.cos(a), math.sin(a); tube([(c * .02, 1.60, z * .02), (c * .11, 1.60, z * .11), (c * .17, 1.66, z * .17), (c * .16, 1.74, z * .16)], .014, .009, 'wood', 6)
model('vase'); box(.86, .035, .44, 0, .78, 0, 'wood', .012, seg=2); box(.76, .09, .34, 0, .72, 0, 'wood', .008); [leg(x, z, .70, .028) for x in (-.36, .36) for z in (-.15, .15)]; blob(.016, .016, .012, 0, .72, .18, 'brass')
lathe([(.045, 0), (.05, .01), (.03, .03), (.075, .11), (.08, .16), (.04, .235), (.055, .27), (.047, .27), (.032, .235)], -.06, .798, 0, 'plain', 18, (.16, .20, .24))
for i in range(9):
    a = rnd.uniform(0, 6.283); r_ = rnd.uniform(.05, .20); h = rnd.uniform(.24, .44); p = [(-.06, 1.03, 0), (-.06 + math.cos(a) * r_ * .45, 1.03 + h * .72, math.sin(a) * r_ * .45), (-.06 + math.cos(a) * r_, 1.03 + h, math.sin(a) * r_), (-.06 + math.cos(a) * r_ * 1.35, 1.03 + h * .83, math.sin(a) * r_ * 1.35)]; tube(p, .005, .003, 'plain', 4, (.12, .11, .05)); e = Vector(p[-1])
    for k in range(5): b = k / 5 * 6.283; blob(.019, .008, .026, e.x + math.cos(b) * .018, e.y - .006 * (k % 2), e.z + math.sin(b) * .018, 'plain', (.20, .035, .03), 1)
for i in range(7): blob(.022, .004, .015, rnd.uniform(-.3, .3), .801, rnd.uniform(-.16, .16), 'plain', (.15, .04, .03), 1)
model('piano'); box(1.30, 1.22, .34, 0, .61, -.12, 'wood', .015, seg=2); box(1.38, .05, .44, 0, 1.24, -.09, 'wood', .015, seg=2); box(1.30, .13, .36, 0, .66, .20, 'wood', .015); box(1.12, .02, .16, 0, .735, .29, 'plain', .003, (.62, .56, .42)); box(1.26, .07, .05, 0, .76, .19, 'wood', .008)
for i in range(29): box(.0025, .004, .15, -.56 + i * .04, .7455, .29, 'black', 0)
for i in range(28):
    if i % 7 not in (2, 6): box(.02, .022, .095, -.54 + i * .04 + .02, .752, .26, 'black', .003)
for sx in (-1, 1): box(.07, .20, .40, sx * .62, .70, .19, 'wood', .015, seg=2); lathe([(.04, 0), (.05, .03), (.03, .08), (.045, .3), (.03, .42), (.05, .5), (.05, .60)], sx * .58, 0, .32, 'wood', 10); box(.42, .34, .02, sx * .33, 1.0, .055, 'wood', .008); relief(.30, .26, sx * .33, 1.0, .066, lambda X, Y: face(X, Y, 0, .02, .10, 0, .7), 'wood', 26, 24); tube([(sx * .55, .95, .06), (sx * .55, .95, .14), (sx * .55, 1.0, .15)], .009, .008, 'brass', 6); lathe([(.016, 0), (.016, .1), (.010, .12)], sx * .55, 1.0, .15, 'wax', 8)
box(.36, .24, .012, 0, 1.0, .10, 'plain', 0, (.55, .47, .33), TR(0, 0, 0)); [box(.30, .003, .002, 0, .92 + i * .035, .108, 'black', 0) for i in range(5)]; [box(.05, .015, .1, x, .06, .10, 'brass', .004) for x in (-.05, .05)]
model('dchair'); box(.46, .035, .44, 0, .455, 0, 'wood', .012, seg=2); pillow(.40, .06, .38, 0, .49, .01, 'cloth', (.32, .06, .06)); [leg(x, .18, .44, .024) for x in (-.19, .19)]
for x in (-.19, .19): tube([(x, 0, -.20), (x, .45, -.19), (x, .85, -.22), (x * .98, 1.22, -.28)], .021, .016, 'wood', 7); lathe([(.016, 0), (.026, .02), (.004, .07)], x * .98, 1.21, -.28, 'wood', 8)
box(.37, .20, .025, 0, 1.08, -.255, 'wood', .012, (1, 1, 1), None, 2); relief(.18, .18, 0, 1.08, -.243, lambda X, Y: face(X, Y, 0, .01, .075, 0, 1), 'wood', 22, 22); [box(.022, .46, .016, x, .74, -.215, 'wood', .005) for x in (-.11, -.037, .037, .11)]; [box(.35, .02, .02, 0, y, z, 'wood', .004) for y, z in ((.18, .18), (.22, -.195))]
model('dtable'); box(1.12, .045, 3.24, 0, .775, 0, 'wood', .015, seg=2); box(.94, .10, 3.0, 0, .71, 0, 'wood', .01); [lathe([(.05, 0), (.075, .04), (.04, .1), (.085, .25), (.09, .38), (.045, .5), (.07, .56), (.07, .70)], x, 0, z, 'wood', 12) for x in (-.42, .42) for z in (-1.42, 0, 1.42)]
relief(.50, 3.0, 0, 0, 0, lambda X, Y: .003 + .002 * np.sin(X * 60) * np.sin(Y * 9), 'cloth', 8, 40, (.30, .28, .24), TR(0, .799, 0, -math.pi / 2))
for i in range(6):
    x, z = (.36 if i % 2 else -.36), -1.1 + (i // 2) * 1.1; lathe([(.055, 0), (.12, .010), (.135, .020), (.128, .020), (.06, .008)], x, .80, z, 'plain', 20, (.60, .57, .50)); s_ = 1 if x > 0 else -1
    box(.10, .004, .012, x, .803, z + .17, 'brass', 0); box(.12, .004, .009, x, .803, z - .17, 'brass', 0); lathe([(.032, 0), (.006, .012), (.006, .075), (.032, .10), (.036, .15), (.030, .15), (.026, .10)], x - s_ * .02, .80, z + .24, 'brass', 12); blob(.045, .022, .035, x, .83, z, 'plain', ((.16, .05, .03), (.10, .09, .05), (.20, .15, .10))[i % 3], 2)
lathe([(.25, 0), (.30, .012), (.32, .025), (.30, .025), (.22, .012)], 0, .80, .56, 'brass', 24); blob(.13, .10, .17, 0, .89, .56, 'plain', (.22, .09, .045), 3); [tube([(x, .87, .64), (x * 1.5, .90, .74), (x * 1.3, .97, .80)], .034, .013, 'plain', 7, (.22, .09, .045)) for x in (-.07, .07)]
for i in range(9): a = i / 9 * 6.283; blob(.028, .026, .028, math.cos(a) * .23, .838, .56 + math.sin(a) * .23, 'plain', ((.14, .02, .02), (.09, .08, .03))[i % 2], 1)
model('crib'); box(.90, .04, 1.44, 0, .40, 0, 'wood', .01); pillow(.82, .10, 1.36, 0, .46, 0, 'cloth', (.50, .46, .38)); pillow(.40, .09, .26, 0, .54, -.48, 'cloth', (.56, .52, .44))
for sx in (-1, 1):
    box(.045, .05, 1.46, sx * .45, 1.0, 0, 'wood', .012, seg=2); box(.035, .04, 1.42, sx * .45, .42, 0, 'wood', .008)
    for i in range(13):
        if not (sx > 0 and i in (5, 6)): lathe([(.010, 0), (.016, .12), (.009, .28), (.016, .44), (.010, .57)], sx * .45, .43, -.66 + i * .11, 'wood', 7)
    tube([(sx * .45, .62, .10), (sx * .47, .55, .13)], .011, .002, 'wood', 5)
for sz in (-1, 1):
    [lathe([(.03, 0), (.036, .1), (.022, .2), (.03, .9), (.022, 1.05), (.04, 1.10), (.036, 1.15), (.004, 1.2)], sx * .45, .06, sz * .72, 'wood', 9) for sx in (-1, 1)]; box(.86, .50, .03, 0, .82, sz * .72, 'wood', .01); relief(.30, .30, 0, .84, .738 * sz, lambda X, Y: face(X, Y, 0, .02, .12, 0, .5), 'wood', 24, 24, M=None if sz > 0 else TR(0, 0, -2 * .738, 0, 0) @ TR(0, 0, .738) @ BACK @ TR(0, 0, .738)); tube([(-.50, .10, sz * .72), (-.25, .045, sz * .72), (0, .03, sz * .72), (.25, .045, sz * .72), (.50, .10, sz * .72)], .026, .026, 'wood', 7)
model('boiler'); lathe([(.60, 0), (.66, .04), (.66, .12), (.60, .15), (.62, .30), (.66, .33), (.66, .39), (.62, .42), (.62, 1.05), (.66, 1.08), (.66, 1.14), (.62, 1.17), (.60, 1.35), (.45, 1.58), (.20, 1.70), (.17, 1.74), (.17, 2.95)], 0, 0, 0, 'iron', 26)
for y in (.36, 1.11):
    for i in range(22): a = i / 22 * 6.283; blob(.018, .018, .018, math.cos(a) * .665, y, math.sin(a) * .665, 'iron', (1.4, 1.3, 1.2), 1)
box(.62, .46, .10, 0, .72, .60, 'iron', .03, seg=2); box(.46, .24, .02, 0, .68, .655, 'flame', 0); [box(.026, .27, .03, -.20 + i * .08, .68, .675, 'iron', .004) for i in range(6)]
for sx in (-1, 1): lathe([(.10, 0), (.11, .03), (.085, .05), (.085, .03)], 0, 0, 0, 'brass', 16, (1, 1, 1), TR(sx * .19, 1.26, .56, 1.25)); blob(.072, .072, .012, sx * .19, 1.277, .60, 'plain', (.60, .54, .40), 2); box(.007, .055, .006, sx * .19, 1.295, .618, 'black', 0, (1, 1, 1))
tube([(.55, 1.2, .1), (.85, 1.3, .1), (.9, 1.9, .05), (.9, 2.9, .05)], .05, .05, 'iron', 8); tube([(-.55, .9, .1), (-.82, .95, .1), (-.84, .4, .1), (-.84, 0, .1)], .045, .045, 'iron', 8); lathe([(.10, 0), (.10, .015)], 0, 0, 0, 'plain', 14, (.32, .03, .02), TR(-.84, .62, .19, math.pi / 2)); tube([(-.84, .62, .1), (-.84, .62, .19)], .016, .016, 'iron', 6)
model('jars'); [box(2.3, .04, .42, 0, y, 0, 'wood', .008) for y in (.08, .66, 1.24, 1.82)]; [box(.05, 1.95, .42, x, .97, 0, 'wood', .008) for x in (-1.15, 1.15)]; box(2.3, 1.9, .015, 0, .97, -.21, 'wood', 0, (.6, .6, .6))
for r_ in range(3):
    for i in range(9):
        if rnd.random() < .16: continue
        x, y, k = -1.0 + i * .245 + rnd.uniform(-.03, .03), .10 + r_ * .58, rnd.uniform(.85, 1.25); t = rnd.choice([(.24, .20, .07), (.10, .15, .08), (.22, .06, .04), (.17, .14, .10)]); lathe([(.068, 0), (.078, .01), (.078, .17), (.055, .20), (.055, .215)], x, y, 0, 'plain', 14, t, TR(0, 0, 0)); lathe([(.062, 0), (.062, .025), (.05, .03)], x, y + .213, 0, 'brass', 12, (.5, .5, .5)); q = rnd.random()
        if q < .35: blob(.028, .028, .012, x, y + .10, .072, 'plain', (.70, .64, .52), 2); blob(.011, .011, .006, x + .004, y + .10, .083, 'black', (1, 1, 1), 1)
        elif q < .6: [tube([(x - .03 + j * .016, y + .05, .076), (x - .03 + j * .017, y + .12, .080)], .007, .005, 'plain', 5, (.48, .36, .26)) for j in range(4)]
        else: box(.07, .05, .004, x, y + .09, .078, 'plain', 0, (.50, .43, .30))
model('mbox'); cb = (.30, .19, .10); box(1, .8, .9, 0, .4, 0, 'plain', .015, cb); box(1.015, .012, .09, 0, .803, 0, 'plain', 0, (.42, .33, .20)); [box(.09, .22, .006, 0, .69, sz * .453, 'plain', 0, (.42, .33, .20)) for sz in (-1, 1)]; box(.50, .015, .46, -.25, .815, .20, 'plain', .003, cb, TR(0, 0, 0, .05, 0, .05)); box(1.0, .004, .006, 0, .806, .0, 'black', 0)
[box(.012, .13, .004, x, .33, .452, 'black', 0) for x in (-.30, -.24)]; box(.16, .012, .004, -.27, .27, .452, 'black', 0); [box(w_, .014, .004, .12, y, .452, 'black', 0) for y, w_ in ((.38, .34), (.33, .28), (.28, .31))]
model('night'); box(.52, .04, .46, 0, .60, 0, 'wood', .012, seg=2); box(.46, .46, .40, 0, .35, 0, 'wood', .01); [leg(x, z, .13, .03) for x in (-.19, .19) for z in (-.16, .16)]
for y in (.46, .25): box(.40, .17, .02, 0, y, .205, 'wood', .008); tube([(-.05, y, .215), (-.04, y - .02, .235), (.04, y - .02, .235), (.05, y, .215)], .006, .006, 'brass', 5)
model('altar'); st2 = (.20, .19, .18); lathe([(1.48, 0), (1.50, .04), (1.44, .09), (1.32, .12), (1.30, .22), (1.34, .26), (1.30, .30), (1.06, .30), (1.02, .34), (1.0, .42), (1.04, .47), (1.0, .51), (.2, .51)], 0, 0, 0, 'plain', 36, st2)
for i in range(12): a = i / 12 * 6.283; relief(.34, .20, 0, 0, 0, lambda X, Y: face(X, Y, 0, .01, .085, 0, 1), 'plain', 20, 14, (.24, .22, .20), TR(0, .19, 0, 0, a) @ TR(0, 0, 1.285))
for i in range(4): a = i / 4 * 6.283 + .785; M = TR(0, 0, 0, 0, a); tube([(0, .30, 1.18), (0, 1.0, 1.42), (0, 1.8, 1.44), (0, 2.5, 1.12), (0, 2.9, .4), (0, 2.97, 0)], .055, .035, 'iron', 8, M=M); [tube([(0, y, r_), (.05, y + .12, r_ + .16)], .02, .002, 'iron', 5, M=M) for y, r_ in ((1.0, 1.43), (1.45, 1.45), (1.9, 1.42), (2.3, 1.25))]
# chest of drawers: an open carcass, and one drawer that slides out of it
model('dresser'); box(.98, .04, .50, 0, .93, 0, 'wood', .014, seg=2); box(1.02, .025, .53, 0, .905, .004, 'wood', .008); [box(.035, .80, .46, s * .455, .50, 0, 'wood', .006) for s in (-1, 1)]; box(.88, .80, .02, 0, .50, -.22, 'wood', .003, (.6, .6, .6)); [box(.88, .022, .44, 0, y, 0, 'wood', .003, (.7, .7, .7)) for y in (.115, .375, .635, .885)]; box(.98, .06, .48, 0, .10, .01, 'wood', .012, seg=2); [leg(x, z, .075, .036) for x in (-.42, .42) for z in (-.18, .19)]
relief(.70, .10, 0, .985, -.21, lambda X, Y: .015 + .035 * g(X, .16) * g(Y + .02, .05), 'wood', 26, 8)
model('drawer'); box(.855, .225, .022, 0, 0, .215, 'wood', .007, seg=2); box(.74, .135, .012, 0, 0, .230, 'wood', .005, (.82, .82, .82)); [box(.012, .15, .40, s * .40, -.02, .01, 'wood', .002, (.75, .7, .6)) for s in (-1, 1)]; box(.80, .15, .012, 0, -.02, -.19, 'wood', .002, (.75, .7, .6)); box(.80, .010, .40, 0, -.092, .01, 'wood', .002, (.62, .56, .48))
for s in (-1, 1): blob(.030, .030, .006, s * .22, .01, .238, 'brass', sub=1); tube([(s * .22 - .045, .012, .242), (s * .22 - .035, -.022, .262), (s * .22 + .035, -.022, .262), (s * .22 + .045, .012, .242)], .006, .006, 'brass', 6)
box(.018, .03, .004, 0, .055, .237, 'brass', .002)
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
                        else: u = ((co.z, co.y), (co.x, co.z), (co.x, co.y))[ax]; u = (u[1], u[0]) if mat == 'wood' and name in ('case', 'mansion') else u; u = (u[0] * 1.6, u[1] * 1.6) if name == 'mansion' else u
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
        me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); ob.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'X') @ Matrix.Translation(((i % 8) * 2.9, -(i // 8) * 3.2 + (1.3 if name == 'coat' else 0) + (1.2 if name in ('stag', 'mirror') else 2 if name == 'chandelier' else 0), 0))
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 20; sc.cycles.use_denoising = True; sc.render.resolution_x = 1700; sc.render.resolution_y = 560
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.12, .13, .16, 1)
for x in range(4):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = 260; l.size = .7; l.color = (1, .85, .66); o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = (x * 7 - 1.5, -4, 2.6); o.rotation_euler = (Vector((x * 7, 0, -.4)) - o.location).to_track_quat('-Z', 'Y').to_euler()
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 23.6; cam.location = (8, -12, .5); cam.rotation_euler = (Vector((10.15, 0, -.5)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = OUT + '/house_preview.png'; bpy.ops.render.render(write_still=True)
