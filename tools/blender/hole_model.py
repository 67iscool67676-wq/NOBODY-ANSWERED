"""A house wall that something broke through: a real opening, torn wood, plaster laths and blood.
usage: python hole_model.py OUTDIR ../../models/h_house.js"""
import sys, os, json, re
L = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read().split('\n')
cut = next(i for i, l in enumerate(L) if l.startswith('# 2 wall')); ex = next(i for i, l in enumerate(L) if l.startswith('def export():'))
exec(compile('\n'.join(L[:cut]), 'helpers', 'exec'))
from mathutils.geometry import tessellate_polygon
rnd = random.Random(41); base = PARTS.pop('wall'); model('holew'); u = rnd.uniform
# outline, from the sill, up the left side, over the top and back down. A burst at chest height: long broken tongues, not a neat arch
OUTL = [(.02, .50), (-.12, .58), (-.20, .51), (-.33, .62), (-.40, .57), (-.46, .74), (-.57, .73), (-.52, .90), (-.66, .97), (-.58, 1.10), (-.69, 1.21), (-.60, 1.34), (-.67, 1.50), (-.54, 1.56), (-.57, 1.73), (-.42, 1.72), (-.40, 1.90), (-.27, 1.85), (-.19, 2.05), (-.07, 1.93), (.03, 2.09), (.11, 1.95), (.22, 2.01), (.27, 1.84), (.41, 1.88), (.43, 1.70), (.56, 1.68), (.54, 1.51), (.67, 1.43), (.59, 1.28), (.68, 1.15), (.58, 1.03), (.63, .88), (.49, .82), (.51, .66), (.35, .67), (.29, .55), (.15, .60), (.021, .50)]
UP = lambda y: .55 + y * 1.40
# the wallpaper: rebuild it with the opening left out
def paper(M):
    a, b = [], .84
    def cross(p, q): t = (b - p[1]) / (q[1] - p[1]); return (p[0] + (q[0] - p[0]) * t, b)
    top = []
    for p, q in zip(OUTL, OUTL[1:]):
        if p[1] >= b: top.append(p)
        if (p[1] < b) != (q[1] < b): top.append(cross(p, q))
    xs = sorted(top, key=lambda p: 0); poly = [(-W / 2, b)] + top + [(W / 2, b), (W / 2, HH), (-W / 2, HH)]
    if M is BACK: poly = [(-x, y) for x, y in poly][::-1]
    V = [Vector((x, y, .06)) for x, y in poly]; F = tessellate_polygon([V]); me = bpy.data.meshes.new('p'); me.from_pydata([v[:] for v in V], [], [tuple(f) for f in F]); me.update()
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
    if min(ys) > 2.1 or max(ys) < .49 or min(xs) > .7 or max(xs) < -.7: PARTS['holew'].append((me, mat, t)); continue
    ob = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(ob); m = ob.modifiers.new('b', 'BOOLEAN'); m.object = co; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob)
    if len(me2.polygons): me2.shade_smooth(); me2.set_sharp_from_angle(angle=math.radians(35)); PARTS['holew'].append((me2, mat, t))
bpy.data.objects.remove(co); paper(Matrix()); paper(BACK)
RAW = lambda k=1.: tuple(c * k for c in rnd.choice([(.46, .30, .16), (.38, .24, .12), (.30, .18, .09), (.52, .37, .22)]))
# torn thickness of the wall
def strip(z0, z1, t, jit):
    bm = bmesh.new(); r0 = [bm.verts.new((x, y, z0)) for x, y in OUTL]; mid = [bm.verts.new((x * (1 - jit * u(.3, 1)), 1.3 + (y - 1.3) * (1 - jit * u(.3, 1)), (z0 + z1) / 2 + u(-.012, .012))) for x, y in OUTL]; r1 = [bm.verts.new((x, y, z1)) for x, y in OUTL]
    for a, b in ((r0, mid), (mid, r1)):
        for i in range(len(OUTL) - 1): bm.faces.new((a[i], a[i + 1], b[i + 1], b[i]))
    for f in bm.faces:
        f.normal_update(); c = f.calc_center_median()
        if f.normal.x * -c.x + f.normal.y * (1.3 - c.y) < 0: f.normal_flip()
    add(bm2me(bm), 'plain', t, None, 20)
strip(-.066, .066, (.24, .15, .08), .05)
# one splinter: a thin wedge that comes to a point
def shard(p, d, L_, w, t, mat='plain'):
    d = Vector(d).normalized(); s = d.cross(Vector((0, 0, 1)) if abs(d.z) < .8 else Vector((0, 1, 0))).normalized(); q = d.cross(s); p = Vector(p); bm = bmesh.new()
    a = [bm.verts.new(p - d * .03 + s * i * w / 2 + q * j * w * .22) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; k = p + d * L_ * u(.45, .7) + s * u(-.2, .2) * w; b = [bm.verts.new(k + s * i * w * .3 + q * j * w * .16) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; e = bm.verts.new(p + d * L_ + s * u(-.3, .3) * w)
    for i in range(4): bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i])); bm.faces.new((b[i], b[(i + 1) % 4], e))
    bm.faces.new(a[::-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, None, 25)
C0 = Vector((0, 1.28, 0))
for p, q in zip(OUTL, OUTL[1:]):
    for _ in range(4):
        k = rnd.random(); x, y = p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k; inn = (C0 - Vector((x, y, 0))).normalized(); side = rnd.choice((-1, 1))
        up = Vector((0, -1 if y > 1.5 else 1 if y < .8 else u(-.5, .5), 0)); d = inn * u(.5, 1) + up * u(.1, .7) + Vector((0, 0, side * u(.1, 1.1))); shard((x, y, side * u(.0, .055)), d, u(.05, .17), u(.012, .034), RAW(u(.6, 1.1)), 'plain')
# boards bent outwards on the side it came through
for x, y, dx, dy, dz, l, w in ((-.52, .5, .35, .1, 1, .3, .075), (-.38, .78, .3, -.55, .9, .28, .07), (.44, .72, -.3, -.4, 1, .32, .08), (.58, .4, -.5, .15, .9, .24, .07), (-.62, .2, .6, .1, .7, .2, .06), (.15, .97, -.1, -.9, .8, .26, .07), (-.12, .95, .1, -.8, -.9, .25, .07), (.52, .56, -.4, -.1, -1, .27, .07), (-.56, .36, .5, 0, -1, .25, .075)):
    shard((x, UP(y), .05 * (1 if dz > 0 else -1)), (dx, dy, dz), l, w, (.8, .75, .7), 'wood')
# laths and plaster left hanging in the thickness
for y, a, b in ((.8, -.4, -.14), (.87, .34, .12), (.66, .46, .3), (.93, -.24, -.1)):
    shard((a, UP(y), u(-.02, .02)), (b - a, u(-.08, .04), u(-.1, .1)), abs(b - a), .03, (.34, .25, .16))
# claw marks dug into the wood around it, and old blood that ran down
def groove(pts, w, M): tube([(x, y, .083 if y < .8 else .064) for x, y in pts], w, w * .25, 'black', 4, (1, 1, 1), M)
def run(x, y, l, w, M):
    z = .062 if y > .88 else .0975; pts = [(x + math.sin(i * 1.3) * .004, y - l * i / 5, z) for i in range(6)]; tube(pts, w, w * .5, 'plain', 5, (.12, .006, .005), M); blob(w * 1.5, w * 2.2, .005, pts[-1][0], pts[-1][1], z, 'plain', (.14, .007, .006), 1, M)
for sgn, M in ((1, Matrix()), (-1, BACK)):
    for bx_, by_, a in ((-.68, 1.62, .35), (.74, 1.58, -.3), (.42, 2.2, .5)):
        for i in range(4): x = bx_ + i * .035; groove([(x, by_ + .02 * (i % 2)), (x + a * .06, by_ - .1), (x + a * .17, by_ - .24 - .03 * (i % 3))], .0055, M)
    for x, y, l in ((-.2, 1.0, .1), (.03, 1.07, .05), (-.36, .8, .22), (-.47, .7, .3), (.4, .8, .26), (.5, .68, .2), (.61, .45, .2)): run(x * sgn, UP(y), l, u(.004, .008), M)
# blood soaked along the top edge and splinters, dripping in the opening
for x, y in ((-.19, 2.0), (.03, 2.04), (.22, 1.97), (-.40, 1.86)): tube([(x, y, .02), (x + .004, y - .05, .03), (x, y - u(.08, .16), .03)], .007, .002, 'plain', 5, (.13, .007, .006)); blob(.05, .012, .05, x, y - .004, 0, 'plain', (.13, .007, .006), 1)
# what fell on the floor, both sides
for i in range(34):
    s = rnd.choice((-1, 1)); a = u(0, 6.28); shard((u(-.7, .7), .012 + u(0, .02), s * u(.05, .5)), (math.cos(a), u(-.03, .12), math.sin(a)), u(.05, .2), u(.012, .035), RAW(u(.5, 1)))
for i in range(16): r = u(.012, .035); blob(r, r * .7, r, u(-.6, .6), r * .5, rnd.choice((-1, 1)) * u(.06, .45), 'plain', (.17, .15, .13), 1)
for s in (-1, 1):
    for i in range(9): blob(u(.03, .1), .003, u(.03, .13), u(-.35, .35), .012, s * u(.02, .5), 'plain', (.10, .006, .005), 1)
pv = '\n'.join(L[ex:]).replace("OUT + '/h_house.js'", "OUT + '/h_hole.js'").replace("'faces', 'door', 'books')", "'faces', 'door', 'books', 'holew')").replace("scale = 23.6", "scale = 2.9").replace("(8, -12, .5)", "(1.1, -6, 2.2)").replace("(10.15, 0, -.5)", "(0, 0, 1.12)").replace("(x * 7 - 1.5, -4, 2.6)", "(x * 1.4 - 2, -2.4, 2)").replace("(x * 7, 0, -.4)", "(x * .6 - 1, 0, .6)").replace("energy = 260", "energy = 45").replace("resolution_x = 1700", "resolution_x = 900").replace("resolution_y = 560", "resolution_y = 760")
exec(compile(pv, 'export', 'exec'))
if len(sys.argv) > 2:
    new = json.loads(re.match(r'window\.HMODELS=(.*);$', open(OUT + '/h_hole.js').read(), re.S)[1]); P2 = sys.argv[2]; d = json.loads(re.match(r'window\.HMODELS=(.*);\s*$', open(P2).read(), re.S)[1]); d.update(new); open(P2, 'w').write('window.HMODELS=' + json.dumps(d, separators=(',', ':')) + ';')

    print('merged')