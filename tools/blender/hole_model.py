"""A house wall with one punch through it: a real fist-sized opening, splinters, cracks and broken plaster.
usage: python hole_model.py OUTDIR ../../models/h_house.js"""
import sys, os, json, re
L = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read().split('\n')
cut = next(i for i, l in enumerate(L) if l.startswith('# 2 wall')); ex = next(i for i, l in enumerate(L) if l.startswith('def export():'))
exec(compile('\n'.join(L[:cut]), 'helpers', 'exec'))
from mathutils.geometry import tessellate_polygon
rnd = random.Random(41); base = PARTS.pop('wall'); model('holew'); u = rnd.uniform
# outline of one punch: about as wide as his fist, ragged, never a neat circle
CY = 1.42
OUTL = []
for _i in range(26):
    _a = -math.pi / 2 - _i / 26 * 2 * math.pi; _r = (.235 if _i % 2 else .175) * u(.86, 1.16); OUTL.append((math.cos(_a) * _r * 1.02, CY + math.sin(_a) * _r * 1.12))
OUTL.append((OUTL[0][0] + .001, OUTL[0][1]))
UP = lambda y: .55 + y * 1.40
# the wallpaper: rebuild it with the opening left out
def paper(M):
    b = .84; out = [(-W / 2, b), (W / 2, b), (W / 2, HH), (-W / 2, HH)]; hole = [(-x, y) for x, y in OUTL[:-1]] if M is BACK else OUTL[:-1]
    V1 = [Vector((x, y, .06)) for x, y in out]; V2 = [Vector((x, y, .06)) for x, y in hole]; F = tessellate_polygon([V1, V2]); me = bpy.data.meshes.new('p'); me.from_pydata([v[:] for v in V1 + V2], [], [tuple(f) for f in F]); me.update()
    bm = bmesh.new(); bm.from_mesh(me)
    for f in bm.faces:
        f.normal_update()
        if f.normal.z < 0: f.normal_flip()
    bm.to_mesh(me); bm.free(); add(me, 'paper', (1, 1, 1), M, 180)
# cutter
bm = bmesh.new(); O2 = OUTL[:-1]; A = [bm.verts.new((x, y, -.4)) for x, y in O2]; B = [bm.verts.new((x, y, .4)) for x, y in O2]; n = len(O2)
bm.faces.new(A[::-1]); bm.faces.new(B)
for i in range(n): bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); cm = bm2me(bm); co = bpy.data.objects.new('cut', cm); bpy.context.collection.objects.link(co)
for me, mat, t in base:
    if mat in ('paper', 'canvas', 'brass'): continue
    ys = [v.co.y for v in me.vertices]; xs = [v.co.x for v in me.vertices]
    if min(ys) > CY + .33 or max(ys) < CY - .33 or min(xs) > .33 or max(xs) < -.33: PARTS['holew'].append((me, mat, t)); continue
    ob = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('b', 'BOOLEAN'); m.object = co; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob)
    if len(me2.polygons): me2.shade_smooth(); me2.set_sharp_from_angle(angle=math.radians(35)); PARTS['holew'].append((me2, mat, t))
bpy.data.objects.remove(co); paper(Matrix()); paper(BACK)
RAW = lambda k=1.: tuple(c * k for c in rnd.choice([(.46, .30, .16), (.38, .24, .12), (.30, .18, .09), (.52, .37, .22)]))
# torn thickness of the wall
def strip(z0, z1, t, jit):
    bm = bmesh.new(); r0 = [bm.verts.new((x, y, z0)) for x, y in OUTL]; mid = [bm.verts.new((x * (1 - jit * u(.3, 1)), CY + (y - CY) * (1 - jit * u(.3, 1)), (z0 + z1) / 2 + u(-.012, .012))) for x, y in OUTL]; r1 = [bm.verts.new((x, y, z1)) for x, y in OUTL]
    for a, b in ((r0, mid), (mid, r1)):
        for i in range(len(OUTL) - 1): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    for f in bm.faces:
        f.normal_update(); c = f.calc_center_median()
        if f.normal.x * -c.x + f.normal.y * (CY - c.y) < 0: f.normal_flip()
    add(bm2me(bm), 'plain', t, None, 20)
strip(-.066, .066, (.24, .15, .08), .05)
# one splinter: a thin wedge that comes to a point
def shard(p, d, L_, w, t, mat='plain', M=None):
    d = Vector(d).normalized(); s = d.cross(Vector((0, 0, 1)) if abs(d.z) < .8 else Vector((0, 1, 0))).normalized(); q = d.cross(s); p = Vector(p); bm = bmesh.new()
    a = [bm.verts.new(p - d * .03 + s * i * w / 2 + q * j * w * .22) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; k = p + d * L_ * u(.45, .7) + s * u(-.2, .2) * w; b = [bm.verts.new(k + s * i * w * .3 + q * j * w * .16) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; e = bm.verts.new(p + d * L_ + s * u(-.3, .3) * w)
    for i in range(4): bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i])); bm.faces.new((b[i], b[(i + 1) % 4], e))
    bm.faces.new(a[::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, M, 25)
# a flat wipe of blood: a ragged patch that lies on the paper and drags away from the hole
def smear(x, y, a, M):
    for k in range(3):
        bm = bmesh.new(); l = u(.03, .085); w = u(.010, .022); b = a + u(-.5, .5); X = x + u(-.02, .02); Y = y + u(-.02, .02); vs = []
        for i in range(13):
            t = i / 13 * 6.283; q = u(.65, 1.25); lx = (math.cos(t) * .5 + .5) * l * q; ly = math.sin(t) * w * q * (1 - .55 * (math.cos(t) * .5 + .5)); vs.append(bm.verts.new((X + math.cos(b) * lx - math.sin(b) * ly, Y + math.sin(b) * lx + math.cos(b) * ly, .0655 + k * .0004)))
        f = bm.faces.new(vs); f.normal_update()
        if f.normal.z < 0: f.normal_flip()
        bmesh.ops.triangulate(bm, faces=[f]); add(bm2me(bm), 'plain', (.10 * u(.7, 1.1), .006, .005), M, 180)
C0 = Vector((0, CY, 0))
for p, q in zip(OUTL, OUTL[1:]):
    for _ in range(4):
        k = rnd.random(); x, y = p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k; out = (Vector((x, y, 0)) - C0).normalized(); side = rnd.choice((-1, 1))
        d = -out * u(.0, .35) + out.cross(Vector((0, 0, 1))) * u(-.35, .35) + Vector((0, 0, side * u(.5, 1.1))); shard((x, y, side * u(.0, .055)), d, u(.03, .12), u(.006, .026), RAW(u(.6, 1.1)), 'plain')
# broken plaster rim, wallpaper torn back, and cracks running away from it, on both faces
def crack(a, l, w, M):
    pts = []; r = .2; x, y = math.cos(a) * r, CY + math.sin(a) * r * 1.1
    for i in range(7): pts.append((x, y, .0625)); a += u(-.45, .45); x += math.cos(a) * l / 6; y = max(.87, y + math.sin(a) * l / 6)
    tube(pts, w, w * .15, 'black', 4, (1, 1, 1), M)
    if l > .3: q = pts[3]; b = a + rnd.choice((-1, 1)) * u(.6, 1); tube([q, (q[0] + math.cos(b) * l * .16, max(.87, q[1] + math.sin(b) * l * .16), .0625), (q[0] + math.cos(b + .3) * l * .3, max(.87, q[1] + math.sin(b + .3) * l * .3), .0625)], w * .6, w * .1, 'black', 4, (1, 1, 1), M)
for sgn, M in ((1, Matrix()), (-1, BACK)):
    for i in range(11): crack(i / 11 * 6.283 + u(-.2, .2), u(.16, .52), u(.003, .0065), M)
    for i in range(20):
        a = u(0, 6.283); r = u(.19, .235); c = a + u(-2.2, 2.2); q = u(.45, 1.); shard((math.cos(a) * r, CY + math.sin(a) * r * 1.1, .060), (math.cos(c), math.sin(c), u(-.1, .1)), u(.018, .05), u(.012, .04), (.20 * q, .17 * q, .13 * q), 'plain', M)
    # his knuckles bled on it
    for a, r in ((.5, .2), (2.4, .21), (3.9, .2), (5.2, .2)): smear(math.cos(a) * r, CY + math.sin(a) * r * 1.1, a, M)
    for x, l in ((-.13, .22), (.05, .3), (.12, .13)): tube([(x + math.sin(i * 1.3) * .004, CY - .22 - l * i / 5, .064) for i in range(6)], .0055, .003, 'plain', 5, (.13, .006, .005), M)
# what fell on the floor, both sides
for i in range(26):
    s = rnd.choice((-1, 1)); a = u(0, 6.28); shard((u(-.45, .45), .012 + u(0, .02), s * u(.08, .55)), (math.cos(a), u(-.03, .12), math.sin(a)), u(.04, .15), u(.010, .03), RAW(u(.5, 1)))
for i in range(22): a = u(0, 6.28); shard((u(-.45, .45), .010, rnd.choice((-1, 1)) * u(.08, .5)), (math.cos(a), u(0, .2), math.sin(a)), u(.02, .05), u(.018, .04), (.30, .27, .22))
model('picf')
for me, mat, t in base:
    if mat in ('canvas', 'brass') and sum(v.co.z for v in me.vertices) > 0:
        me = me.copy(); me.transform(Matrix.Translation((0, -1.62, -.06))); PARTS['picf'].append((me, mat, t))
pv = '\n'.join(L[ex:]).replace("OUT + '/h_house.js'", "OUT + '/h_hole.js'").replace("'faces', 'door', 'books')", "'faces', 'door', 'books', 'holew', 'picf')").replace("scale = 23.6", "scale = 2.9").replace("(8, -12, .5)", "(1.1, -6, 2.2)").replace("(10.15, 0, -.5)", "(0, 0, 1.12)").replace("(x * 7 - 1.5, -4, 2.6)", "(x * 1.4 - 2, -2.4, 2)").replace("(x * 7, 0, -.4)", "(x * .6 - 1, 0, .6)").replace("energy = 260", "energy = 45").replace("resolution_x = 1700", "resolution_x = 900").replace("resolution_y = 560", "resolution_y = 760")
exec(compile(pv, 'export', 'exec'))
if len(sys.argv) > 2:
    new = json.loads(re.match(r'window\.HMODELS=(.*);$', open(OUT + '/h_hole.js').read(), re.S)[1]); P2 = sys.argv[2]; d = json.loads(re.match(r'window\.HMODELS=(.*);\s*$', open(P2).read(), re.S)[1]); d.update(new); open(P2, 'w').write('window.HMODELS=' + json.dumps(d, separators=(',', ':')) + ';')

    print('merged')