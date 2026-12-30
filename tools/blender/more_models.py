"""Extra models: throwing rock, bottle, the man in the sack, the Watcher. Uses the tools in house_models.py.
Run: python more_models.py outdir models/h_house.js  ->  writes the new models into h_house.js, plus a preview"""
import sys, re, os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read()
cut = lambda a, b: src[src.index(a):src.index(b)]
exec(cut('import sys, json', '# ---- things pressing out')); exec(cut('def fuse(', '# 17 the thing'))
exp = cut('def export():', 'export()\n# ---- preview').replace("(ao * q) ** 1", "ao * q ** 1.9 * grime(co)").replace("OUT + '/h_house.js'", "OUT + '/h_more.js'")
from mathutils import noise
AMT = dict(rock=.9, sackman=.75, sackarm=.75, watcher=.7, watcharm=.7)
def grime(p): return 1 + AMT.get(NAME[0], .25) * (.6 * noise.noise(p * 9) + .4 * noise.noise(p * 34))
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
blob(.088, .066, .076, 0, 0, 0, 'cloth', (.62, .57, .50), 4, f=rk)
# ---- an old bottle, middle at the origin so it spins ----
model('bottle'); B0 = TR(0, -.13, 0)
lathe([(.030, .004), (.039, .0), (.041, .02), (.041, .135), (.036, .158), (.018, .185), (.0145, .20), (.0145, .235), (.019, .238), (.019, .250), (.0145, .252)], 0, 0, 0, 'plain', 24, (.10, .24, .11), B0)
lathe([(.0418, .045), (.0424, .05), (.0424, .112), (.0418, .118)], 0, 0, 0, 'cloth', 24, (.62, .52, .34), B0); lathe([(.012, .25), (.0135, .254), (.012, .272), (.009, .274)], 0, 0, 0, 'cloth', 12, (.50, .34, .18), B0)
# ---- the man in the sack: small, thin, polite. He only ever wants you to follow ----
SK = (.60, .47, .30); CT = (.17, .15, .13); SKIN = (.50, .42, .35)
model('sackman')
add(robe([(.42, .235, .185), (.62, .215, .165), (.86, .175, .135), (1.02, .165, .125), (1.18, .195, .125), (1.30, .205, .115), (1.37, .13, .085), (1.42, .05, .05)], .10, seed=2), 'cloth', CT, None, 180)
for s in (-1, 1):
    limb_([(s * .095, .55, 0), (s * .10, .30, .02), (s * .095, .07, -.01)], [.062, .052, .047]); blob(.052, .040, .115, s * .10, .04, .045, 'plain', (.10, .075, .06), 3)
    pillow(.085, .012, .012, s * .10, 1.10, .118, 'cloth', (.10, .09, .08))
for i in range(4): blob(.013, .013, .006, .012, 1.22 - i * .115, .122 - i * .002 + (.012 if i > 1 else 0), 'plain', (.45, .40, .32), 2)
PARTS['sackman'] = [(m, 'cloth' if t == (1, 1, 1) else k, CT if t == (1, 1, 1) else t) for m, k, t in PARTS['sackman']]
def sk(p):
    q = p.copy(); a = math.atan2(p.z, p.x); lo = max(0, -p.y - .35); q.x *= 1 - .75 * lo; q.z *= 1 - .75 * lo; up = max(0, p.y - .45)
    q *= 1 + (.05 * math.sin(a * 7 + p.y * 3) * (lo * 1.6 + .25)) + .035 * noise.noise(p * 2.4) + .012 * noise.noise(p * 8); q.x += .20 * up * abs(p.x) / (abs(p.x) + .05) * (1 if p.x > 0 else -1) * (abs(p.x) > .3)   # two empty corners on top
    for s in (-1, 1): q -= p * .20 * math.exp(-((p.x - s * .36) ** 2 + (p.y - .10) ** 2) / .022) * (p.z > 0)
    q -= p * .06 * math.exp(-((p.y + .28 - .25 * abs(p.x)) ** 2) / .004) * (abs(p.x) < .5) * (p.z > 0); return q
MH = TR(.02, 1.62, .015, .10, 0, -.10); blob(.140, .185, .135, 0, 0, 0, 'cloth', SK, 5, MH, sk)
for s in (-1, 1): blob(.034, .040, .018, s * .051, .021, .097, 'black', sub=3, M=MH); blob(.0060, .0060, .004, s * .048, .022, .1145, 'flame', sub=1, M=MH)
mo = [(x, -.063 + 1.7 * x * x + rnd.uniform(-.002, .002), .1225 - 4.3 * x * x) for x in [(-.080 + i * .0160) for i in range(11)]]; tube(mo, .0030, .0030, 'black', 5, M=MH)
for x, y, z in mo[1:-1]: tube([(x - .003, y - .012, z + .000), (x + .002, y, z + .005), (x + .003, y + .012, z + .001)], .0020, .0020, 'black', 4, M=MH)
for y in (0, .014): lathe([(.058, 1.425 + y), (.067, 1.432 + y), (.058, 1.440 + y)], .01, 0, 0, 'cloth', 18, (.40, .30, .16))
tube([(.03, 1.43, .06), (.05, 1.34, .115), (.045, 1.22, .135), (.055, 1.12, .135)], .0075, .006, 'cloth', 6, (.40, .30, .16))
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
