"""The six things to find in the house. Uses the helpers and exporter of house_models.py, then merges into models/h_house.js.
usage: python item_models.py OUTDIR ../../models/h_house.js"""
import sys, os, json, re
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read()
L = SRC.split('\n'); cut = next(i for i, l in enumerate(L) if l.startswith('def F_wall')); ex = next(i for i, l in enumerate(L) if l.startswith('def export():'))
exec(compile('\n'.join(L[:cut]), 'helpers', 'exec'))
_lathe = lathe
def lathe(prof, *a, **k): _lathe([(max(r, .0008), h) for r, h in prof], *a, **k)
# a round stand for each thing
model('stand')
lathe([(.0, .66), (.2, .66), (.215, .675), (.215, .7), (.2, .715), (0, .715)], 0, 0, 0, 'wood', 28)
lathe([(.05, .02), (.06, .1), (.032, .18), (.028, .4), (.045, .5), (.03, .56), (.07, .66)], 0, 0, 0, 'wood', 16)
for i in range(3):
    a = i * 2.094; c, s_ = math.cos(a), math.sin(a); tube([(c * .04, .12, s_ * .04), (c * .12, .1, s_ * .12), (c * .19, .02, s_ * .19)], .022, .016, 'wood', 7)
lathe([(0, .716), (.15, .716), (.155, .72), (0, .722)], 0, 0, 0, 'cloth', 24, (.32, .05, .05))
# Margaret's music box, lid open, little dancer
model('musicbox')
box(.26, .1, .18, 0, .05, 0, 'wood', .008); box(.235, .02, .155, 0, .098, 0, 'cloth', .003, (.45, .06, .08))
box(.26, .16, .018, 0, .185, -.1, 'wood', .006, M=TR(0, 0, -.015, -.22)); box(.2, .11, .004, 0, .185, -.088, 'mirror', .002, M=TR(0, 0, -.015, -.22))
for x in (-.118, .118):
    for z in (-.078, .078): blob(.016, .016, .016, x, .012, z, 'brass')
    box(.012, .1, .012, x, .05, .088, 'brass', .003)
box(.04, .035, .008, 0, .075, .093, 'brass', .003); lathe([(.03, .108), (.034, .112), (.03, .118), (0, .118)], .02, 0, .01, 'brass', 18)
lathe([(.006, .118), (.006, .15), (.045, .152), (.03, .165), (.012, .18), (.016, .2), (.012, .21), (.006, .214)], .02, 0, .01, 'cloth', 18, (.9, .75, .78)); blob(.013, .015, .013, .02, .226, .01, 'wax'); blob(.014, .01, .014, .02, .238, .007, 'plain', (.08, .04, .03))
tube([(.032, .2, .01), (.05, .225, .01), (.03, .255, .01)], .004, .003, 'wax'); tube([(.008, .2, .01), (-.01, .225, .01), (.01, .255, .01)], .004, .003, 'wax')
tube([(.13, .05, 0), (.16, .05, 0), (.16, .085, 0), (.175, .085, 0)], .005, .005, 'brass')
# a family photograph with one face scratched out
model('photo')
MF = TR(0, .17, 0, -.2)
for w, h, x, y in ((.27, .03, 0, .16), (.27, .03, 0, -.16), (.03, .35, .135, 0), (.03, .35, -.135, 0)): box(w, h, .026, x, y, 0, 'brass', .008, M=MF)
box(.25, .33, .008, 0, 0, -.006, 'plain', .001, (.42, .34, .22), M=MF); box(.21, .29, .004, 0, 0, .001, 'plain', .001, (.62, .53, .38), M=MF)
for x, y, s, t in ((-.055, .02, 1, .1), (.045, .035, 1.08, .07), (-.005, -.05, .72, .3)):
    blob(.042 * s, .062 * s, .007, x, y - .075 * s, .004, 'plain', (t, t * .8, t * .6), M=MF); blob(.022 * s, .028 * s, .007, x, y + .012 * s, .005, 'plain', (.72, .6, .45), M=MF); blob(.024 * s, .016 * s, .008, x, y + .034 * s, .004, 'plain', (.06, .04, .03), M=MF)
for i in range(9): box(.056, .0035, .003, .045 + rnd.uniform(-.004, .004), .035 + .012 + rnd.uniform(-.026, .026), .0135, 'plain', 0, (.9, .86, .78), M=MF @ TR(0, 0, 0, 0, 0, rnd.uniform(-.09, .09)))
box(.02, .2, .01, 0, -.03, -.05, 'wood', .003, M=MF @ TR(0, 0, 0, .35))
# a pocket watch, stopped, on its chain
model('watch')
MW = TR(0, .1, .0, -.62)
def disc(r, z0, z1, mat, t=(1, 1, 1), n=32): lathe([(0, z0), (r, z0), (r, z1), (0, z1)], 0, 0, 0, mat, n, t, M=MW @ TR(0, 0, 0, math.pi / 2))
disc(.1, -.016, .012, 'brass'); disc(.106, -.006, .004, 'brass'); disc(.088, .0118, .0135, 'plain', (.86, .8, .66))
for i in range(12):
    a = i * math.pi / 6; box(.006, .016 if i % 3 else .024, .002, math.sin(a) * .072, math.cos(a) * .072, .0145, 'black', 0, M=MW)
box(.007, .05, .003, -.012, .02, .0165, 'black', 0, M=MW @ TR(0, 0, 0, 0, 0, .5)); box(.004, .07, .003, .0, .034, .0185, 'black', 0, M=MW @ TR(0, 0, 0, 0, 0, -.35)); blob(.008, .008, .004, 0, 0, .018, 'brass', M=MW)
for q in (((.02, .05), (.05, .02), (.08, -.03)), ((.05, .02), (.03, -.03)), ((.02, .05), (-.01, .08))): tube([(a, b, .0155) for a, b in q], .0011, .0007, 'mirror', 4, M=MW)
lathe([(.012, 0), (.016, .006), (.016, .018), (.01, .026)], 0, 0, 0, 'brass', 12, M=MW @ TR(0, .1, 0)); 
def ring(cx, cy, cz, r, w, M=None, tilt=0):
    tube([(cx + math.cos(a) * r, cy + math.sin(a) * r * math.sin(tilt), cz + math.sin(a) * r * math.cos(tilt)) for a in np.linspace(0, 6.283, 13)], w, w, 'brass', 5, M=M)
ring(0, .14, 0, .02, .004, MW, 1.57)
for i in range(16):
    a = i * .34; ring(math.cos(a) * (.09 + i * .003), .012 + .003 * (i % 2), .03 + math.sin(a) * (.09 + i * .002), .011, .0028, None, .5 * (i % 2))
# grandpa's glass eye in a jar
model('eyejar')
lathe([(0, 0), (.075, 0), (.085, .012), (.085, .02), (0, .02)], 0, 0, 0, 'mirror', 28, (1.4, 1.5, 1.3)); lathe([(0, .02), (.078, .02), (.08, .1), (0, .1)], 0, 0, 0, 'plain', 28, (.2, .24, .1))
for a in np.linspace(0, 6.283, 9)[:-1]: box(.006, .13, .004, math.cos(a) * .083, .1, math.sin(a) * .083, 'mirror', .002, (1.6, 1.7, 1.6))
lathe([(.086, .162), (.09, .166), (.09, .175), (.07, .2), (0, .2)], 0, 0, 0, 'brass', 28); blob(.018, .018, .018, 0, .212, 0, 'brass')
ME = TR(0, .125, .03, -.12, .15); blob(.05, .05, .05, 0, 0, 0, 'wax', (1.25, 1.2, 1.1), 3, M=ME); blob(.024, .024, .008, 0, 0, .046, 'plain', (.16, .3, .36), 3, M=ME); blob(.011, .011, .006, 0, 0, .0525, 'black', (1, 1, 1), 3, M=ME); blob(.004, .004, .002, .008, .009, .057, 'plain', (1, 1, 1), 2, M=ME)
for i in range(9):
    a = rnd.uniform(0, 6.28); c, s_ = math.cos(a), math.sin(a); tube([(c * q, s_ * q, math.sqrt(max(0, .0506 ** 2 - q * q))) for q in (.028, .036, .043, .048)], .0013, .0006, 'plain', 4, (.6, .04, .03), M=ME)
# the night watchman's badge
model('badge')
MB = TR(0, .12, 0, -.35)
def star(r0, r1, z0, z1, n, mat, t=(1, 1, 1)):
    bm = bmesh.new(); P = [(math.sin(i * math.pi / n) * (r0 if i % 2 == 0 else r1), math.cos(i * math.pi / n) * (r0 if i % 2 == 0 else r1)) for i in range(2 * n)]; a = [bm.verts.new((x, y, z0)) for x, y in P]; b = [bm.verts.new((x * .9, y * .9, z1)) for x, y in P]; f = bm.faces.new(b); bm.faces.new(a[::-1])
    for i in range(2 * n): bm.faces.new((a[i], a[(i + 1) % (2 * n)], b[(i + 1) % (2 * n)], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, MB)
star(.125, .085, -.01, .006, 8, 'brass'); lathe([(0, 0), (.064, 0), (.064, .01), (.056, .014), (.052, .009), (0, .009)], 0, 0, .004, 'brass', 30, M=MB @ TR(0, 0, 0, math.pi / 2)); lathe([(0, 0), (.05, 0), (.05, .012), (0, .012)], 0, 0, 0, 'iron', 30, M=MB @ TR(0, 0, .004, math.pi / 2))
lathe([(.0, .02), (.03, .02), (.026, .008), (.018, -.005), (.014, -.02), (0, -.022)][::-1], 0, 0, 0, 'brass', 14, M=MB @ TR(0, -.004, .016) @ Matrix.Diagonal((1, 1.1, .3, 1))) if 0 else blob(.022, .028, .007, 0, .0, .018, 'brass', M=MB)
box(.06, .008, .006, 0, -.026, .018, 'brass', .002, M=MB); blob(.007, .007, .006, 0, -.036, .019, 'brass', M=MB); box(.008, .02, .006, 0, .034, .018, 'brass', .002, M=MB)
pv = '\n'.join(L[ex:]).replace("OUT + '/h_house.js'", "OUT + '/h_items.js'").replace("i % 8) * 2.9, -(i // 8) * 3.2", "i % 7) * .52, 0").replace("scale = 23.6", "scale = 3.5").replace("(8, -12, .5)", "(1.56, -5, 1.7)").replace("(10.15, 0, -.5)", "(1.56, 0, .22)").replace("(x * 7 - 1.5, -4, 2.6)", "(x * 1.1, -1.6, 1.6)").replace("(x * 7, 0, -.4)", "(x * 1.1, 0, .1)").replace("energy = 260", "energy = 22")
exec(compile(pv, 'export', 'exec'))
new = json.loads(re.match(r'window\.HMODELS=(.*);$', open(OUT + '/h_items.js').read(), re.S)[1]); P2 = sys.argv[2]; d = json.loads(re.match(r'window\.HMODELS=(.*);\s*$', open(P2).read(), re.S)[1]); d.update(new); open(P2, 'w').write('window.HMODELS=' + json.dumps(d, separators=(',', ':')) + ';')
