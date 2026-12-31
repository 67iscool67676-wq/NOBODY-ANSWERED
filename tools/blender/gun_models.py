"""Guns for the owner menu, and hats, glasses and bags to wear. Uses the helpers and exporter of house_models.py.
Barrels point to -Z, the grip is near the middle. Hats sit on (0,0,0) = the top of the head; glasses on the middle of the eyes; bags on the middle of the back.
usage: python gun_models.py OUTDIR   ->  OUTDIR/h_guns.js"""
import sys, os
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read()
L = SRC.split('\n'); cut = next(i for i, l in enumerate(L) if l.startswith('def F_wall')); ex = next(i for i, l in enumerate(L) if l.startswith('def export():'))
exec(compile('\n'.join(L[:cut]), 'helpers', 'exec'))
P_ = math.pi; H_ = P_ / 2
OLIVE = (.30, .33, .17); OLIVE2 = (.22, .25, .13); STEEL = (1, 1, 1); WARN = (.75, .45, .08)
_l = lathe
def lz(prof, x=0, y=0, z=0, mat='iron', n=20, tint=(1, 1, 1), smooth=40):
    """a round thing lying along the barrel: prof is (radius, how far back)"""
    _l([(max(r, .0006), h) for r, h in prof], 0, 0, 0, mat, n, tint, TR(x, y, z, H_), smooth)
def lx(prof, x, y, z, mat='iron', n=14, tint=(1, 1, 1)): _l([(max(r, .0006), h) for r, h in prof], 0, 0, 0, mat, n, tint, TR(x, y, z, 0, 0, -H_))
def ly(prof, x=0, y=0, z=0, mat='plain', n=28, tint=(1, 1, 1), M=None): _l([(max(r, .0006), h) for r, h in prof], x, y, z, mat, n, tint, M)
def cyl(r, l, x, y, z, mat='iron', n=16, t=(1, 1, 1), b=.0015): lz([(r - b, -l / 2), (r, -l / 2 + b), (r, l / 2 - b), (r - b, l / 2)], x, y, z, mat, n, t)
def pipe(r, ri, l, x, y, z, mat='iron', n=20, t=(1, 1, 1)): lz([(ri, l / 2 - .001), (ri, -l / 2 + .02), (ri * .2, -l / 2 + .05), (ri, -l / 2 + .02), (ri, -l / 2), (r, -l / 2), (r, l / 2), (ri, l / 2)], x, y, z, mat, n, t)
def side(pts, w, x=0, mat='iron', b=.003, t=(1, 1, 1), sub=0):
    """a flat shape seen from the side (z, y), w wide"""
    bm = bmesh.new(); a = [bm.verts.new((x - w / 2, y, z)) for z, y in pts]; c = [bm.verts.new((x + w / 2, y, z)) for z, y in pts]; bm.faces.new(a); bm.faces.new(c[::-1])
    for i in range(len(pts)): j = (i + 1) % len(pts); bm.faces.new((a[j], a[i], c[i], c[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, None, 40, [('BEVEL', dict(width=b, segments=2, limit_method='ANGLE'))])
def grip(z, y, w=.032, mat='wood', t=(1, 1, 1), k=1): side([(z - .018, y), (z + .026, y), (z + .034, y - .02), (z + .052 * k, y - .105), (z + .044 * k, y - .115), (z + .008, y - .112), (z + .000, y - .09), (z - .010, y - .03)], w, 0, mat, .009, t)
def guard(z, y, r=.03): tube([(0, y, z - r), (0, y - .030, z - r * .9), (0, y - .038, z - r * .3), (0, y - .036, z + r * .5), (0, y - .02, z + r), (0, y, z + r * 1.05)], .0028, .0028, 'iron', 7); tube([(0, y, z + .004), (0, y - .012, z - .002), (0, y - .026, z - .008)], .0032, .002, 'iron', 6)
def screws(P, r=.0035, w=.0):
    for x, y, z in P: lx([(r, -.0015), (r, .0), (r * .7, .0015)] if x > 0 else [(r * .7, -.0015), (r, 0), (r, .0015)], x, y, z, 'iron', 10)
def ribs(r, z0, z1, n, mat, t=(1, 1, 1), y=0, d=.0018):
    for i in range(n): lz([(r, -.002), (r + d, -.001), (r + d, .001), (r, .002)], 0, y, z0 + (z1 - z0) * i / (n - 1), mat, 18, t)

# ---- rocket launcher: tube, wooden sleeve, flared back, sight, a rocket in the front ----
model('g_rpg')
pipe(.024, .020, .60, 0, .02, -.16); lz([(.024, 0), (.034, .05), (.036, .10), (.036, .30), (.030, .34), (.030, .40), (.034, .44), (.062, .55), (.064, .56), (.056, .555), (.026, .46), (.010, .44)], 0, .02, .10, 'iron', 26)
lz([(.029, 0), (.037, .008), (.040, .03), (.040, .16), (.037, .20), (.029, .21)], 0, .02, -.02, 'wood', 24); [lz([(.0405, -.004), (.043, -.002), (.043, .002), (.0405, .004)], 0, .02, z, 'iron', 24) for z in (-.005, .175)]
grip(-.075, -.012); side([(-.115, -.004), (-.03, -.004), (-.035, -.022), (-.105, -.022)], .026); guard(-.11, -.018, .026); grip(.075, -.02, .028, 'wood')
side([(-.10, .042), (-.02, .042), (-.028, .058), (-.092, .058)], .018, -.018); box(.030, .058, .085, -.034, .088, -.06, 'iron', .006); cyl(.019, .10, -.034, .105, -.055, 'iron', 18); lz([(.017, 0), (.021, .004), (.023, .05), (.020, .055), (.012, .05)], -.034, .105, -.005, 'rubber', 18, (.12, .12, .13)); cyl(.0155, .004, -.034, .105, -.106, 'mirror', 16)
lx([(.009, 0), (.009, .012), (.006, .014)], -.018, .10, -.06, 'iron'); box(.004, .05, .014, .012, .068, -.24, 'iron', .001); box(.004, .036, .03, .012, .062, -.02, 'iron', .001); tube([(.0, -.004, -.30), (.0, -.05, -.18), (.0, -.075, .05), (.0, -.05, .28), (0, -.018, .36)], .005, .005, 'leather', 6, (.35, .22, .12))
lz([(.0008, 0), (.006, .004), (.008, .03), (.010, .04), (.040, .14), (.0425, .165), (.0425, .19), (.036, .215), (.022, .265), (.019, .285), (.019, .34)], 0, .02, -.76, 'plain', 28, OLIVE); lz([(.0431, 0), (.0438, .002), (.0438, .008), (.0431, .01)], 0, .02, -.593, 'plain', 28, WARN); cyl(.0085, .02, 0, .02, -.748, 'brass', 14); ribs(.0195, -.475, -.43, 4, 'plain', OLIVE2, .02)
screws([(-.0125, -.012, -.09), (.0135, -.012, -.09), (.0135, -.012, -.05), (-.0135, -.012, -.05)])

# ---- machine gun: curved magazine, wooden parts ----
model('g_mg')
side([(-.13, -.012), (.13, -.012), (.13, .02), (.118, .032), (-.13, .032)], .036, 0, 'iron', .003); lz([(.017, 0), (.0178, .004), (.0178, .20), (.010, .215), (.001, .22)], 0, .032, -.10, 'iron', 20); [lz([(.0178, -.002), (.0190, -.001), (.0190, .001), (.0178, .002)], 0, .032, z, 'iron', 20) for z in (-.07, -.045, -.02, .005, .03, .055, .08)]
box(.004, .016, .075, .0195, .012, -.03, 'black', .001); tube([(.019, .022, .01), (.036, .024, .008), (.044, .026, .004)], .004, .0045, 'iron', 7); box(.004, .010, .07, .0205, -.001, .055, 'iron', .0015)
side([(-.13, .000), (-.32, .003), (-.32, .018), (-.30, .026), (-.13, .028)], .044, 0, 'wood', .009); [side([(z, .006), (z - .014, .006), (z - .014, .010), (z, .010)], .0455, 0, 'black', .0008) for z in (-.17, -.20, -.23, -.26)]
lz([(.0135, 0), (.015, .004), (.015, .175), (.0125, .19)], 0, .040, -.32, 'wood', 18); pipe(.0095, .006, .32, 0, .016, -.45); cyl(.008, .10, 0, .040, -.36, 'iron', 12); box(.022, .040, .022, 0, .030, -.40, 'iron', .004); lz([(.0135, 0), (.0135, .04), (.0095, .05)], 0, .016, -.635, 'iron', 14); box(.018, .042, .016, 0, .034, -.565, 'iron', .003); tube([(-.0, .05, -.565), (0, .078, -.565)], .0022, .0018, 'iron', 6); [tube([(s * .008, .052, -.565), (s * .014, .066, -.565), (s * .010, .080, -.565)], .0022, .0022, 'iron', 6) for s in (-1, 1)]
side([(-.125, .036), (-.085, .036), (-.08, .052), (-.12, .058)], .022); box(.018, .006, .055, 0, .060, -.095, 'iron', .001)
MG = [(-.098, -.010), (-.036, -.010), (-.043, -.065), (-.060, -.120), (-.088, -.172), (-.145, -.150), (-.118, -.100), (-.103, -.055)]; side(MG, .024, 0, 'iron', .004); [side([(a[0] + .004, a[1]), (b[0] - .004, b[1]), (b[0] - .006, b[1] - .004), (a[0] + .003, a[1] - .004)], .0262, 0, 'iron', .001) for a, b in (((-.104, -.055), (-.043, -.060)), ((-.112, -.085), (-.050, -.090)), ((-.125, -.115), (-.062, -.122)), ((-.138, -.140), (-.075, -.150)))]
grip(.045, -.008, .030, 'wood', k=.9); guard(-.002, -.012, .034); side([(.13, .022), (.13, -.008), (.20, -.022), (.37, -.075), (.385, -.070), (.39, .015), (.375, .022), (.20, .022)], .034, 0, 'wood', .008); side([(.385, -.072), (.394, -.070), (.398, .014), (.389, .018)], .034, 0, 'iron', .002)
tube([(-.018, .010, -.33), (-.030, -.05, -.20), (-.034, -.10, .05), (-.026, -.09, .25), (-.016, -.045, .33)], .005, .005, 'leather', 6, (.30, .26, .16)); screws([(.0185, .02, -.115), (.0185, .02, .115), (-.0185, .02, -.115), (-.0185, .02, .115), (-.0185, .0, -.02)])

# ---- double-barrelled shotgun ----
model('g_sg')
for x in (-.0155, .0155): pipe(.0145, .0118, .72, x, .024, -.42, 'iron', 20)
side([(-.77, .036), (-.07, .040), (-.07, .034), (-.77, .031)], .008); blob(.0035, .0035, .0035, 0, .040, -.765, 'brass'); [box(.040, .010, .012, 0, .012, z, 'iron', .002) for z in (-.40, -.74)]
side([(-.07, .040), (.02, .038), (.055, .022), (.06, -.012), (.02, -.022), (-.05, -.022), (-.072, -.006)], .048, 0, 'iron', .007); [side([(-.05, .024), (.012, .022), (.03, .008), (.01, -.010), (-.045, -.010)], .0035, s * .0245, 'brass', .001) for s in (-1, 1)]; [tube([(s * .012, .034, .035), (s * .012, .056, .045), (s * .012, .060, .062)], .0045, .003, 'iron', 7) for s in (-1, 1)]; tube([(0, .040, .02), (.012, .042, .045)], .004, .004, 'iron', 6)
side([(-.09, .010), (-.34, .012), (-.345, -.002), (-.30, -.020), (-.12, -.022), (-.085, -.014)], .046, 0, 'wood', .010); guard(.012, -.020, .036); side([(.05, .024), (.05, -.018), (.10, -.030), (.17, -.036), (.36, -.105), (.38, -.098), (.385, .002), (.37, .010), (.17, .010), (.10, .012)], .038, 0, 'wood', .012); side([(.378, -.102), (.392, -.098), (.396, .000), (.384, .006)], .036, 0, 'rubber', .003, (.12, .10, .09)); screws([(.0265, .006, -.02), (-.0265, .006, -.02), (.0265, .010, .02), (-.0265, .010, .02)], .004)

# ---- pistol ----
model('g_pis')
side([(-.155, .008), (.045, .008), (.052, .016), (.052, .038), (.044, .044), (-.150, .044), (-.158, .036)], .028, 0, 'iron', .004); [side([(z, .010), (z + .004, .010), (z + .001, .042), (z - .003, .042)], .0292, 0, 'black', .0006) for z in (.012, .020, .028, .036)]
box(.003, .016, .040, .0145, .032, -.045, 'black', .001); pipe(.0085, .0058, .03, 0, .028, -.160, 'iron', 16); box(.004, .008, .008, 0, .048, -.142, 'iron', .001); [box(.005, .008, .008, s * .006, .048, .038, 'iron', .001) for s in (-1, 1)]
side([(-.135, .008), (.045, .008), (.045, .000), (.02, -.010), (-.03, -.012), (-.13, -.004)], .024, 0, 'iron', .003); grip(.018, -.002, .028, 'wood', k=.95); guard(-.022, -.008, .028); tube([(0, .020, .048), (0, .036, .060), (0, .044, .062)], .0045, .003, 'iron', 7); box(.022, .006, .044, 0, -.119, .044, 'iron', .002)

# ---- minigun: six barrels ----
model('g_min')
for i in range(6): a = i * P_ / 3; pipe(.0095, .0062, .62, math.cos(a) * .030, .0 + math.sin(a) * .030, -.42, 'iron', 14)
for z in (-.70, -.52, -.34): lz([(.014, -.006), (.042, -.006), (.044, -.004), (.044, .004), (.042, .006), (.014, .006)], 0, 0, z, 'iron', 26)
cyl(.010, .60, 0, 0, -.41, 'iron', 12); lz([(.030, 0), (.054, .012), (.060, .03), (.060, .16), (.052, .18), (.052, .26), (.044, .275), (.010, .28)], 0, 0, -.12, 'iron', 30); ribs(.0602, -.08, .02, 6, 'iron', d=.002); box(.050, .055, .11, .062, -.012, .02, 'plain', .008, OLIVE); tube([(.080, -.036, .02), (.105, -.075, .03), (.10, -.13, .05), (.06, -.165, .06)], .020, .020, 'brass', 10); [box(.044, .007, .012, .080 + .022 * math.sin(i / 11 * 2.8), -.045 - .011 * i, .022 + .003 * i, 'iron', .001, M=None) for i in range(11)]; box(.15, .11, .13, .0, -.19, .08, 'plain', .008, OLIVE2); box(.158, .012, .138, 0, -.137, .08, 'plain', .004, OLIVE)
tube([(-.045, .052, -.05), (-.045, .100, -.04), (-.02, .112, -.03), (.02, .112, -.03), (.045, .100, -.04), (.045, .052, -.05)], .0085, .0085, 'rubber', 10, (.16, .16, .17)); side([(.15, .015), (.24, .010), (.25, -.012), (.15, -.030)], .036, 0, 'iron', .006); grip(.215, -.008, .030, 'rubber', (.16, .16, .17)); guard(.178, -.02, .024); screws([(.061, .02, 0), (-.061, .02, 0)], .006)

# ---- grenade launcher: fat drum ----
model('g_gl')
pipe(.030, .025, .26, 0, .020, -.30, 'iron', 26); lz([(.031, 0), (.036, .003), (.036, .016), (.031, .019)], 0, .02, -.435, 'iron', 26); lz([(.02, 0), (.060, .003), (.066, .010), (.066, .100), (.060, .107), (.02, .110)], 0, .0, -.165, 'plain', 32, OLIVE)
for i in range(6): a = i * P_ / 3 + .52; lz([(.0185, 0), (.0185, .002), (.012, .004)], math.cos(a) * .040, math.sin(a) * .040, -.058, 'brass', 16); lz([(.0001, 0), (.017, .002), (.019, .006)], math.cos(a) * .040, math.sin(a) * .040, -.172, 'black', 16); side([(-.16, -.002), (-.07, -.002), (-.07, .002), (-.16, .002)], .012, 0, 'iron', .001) if 0 else None
side([(-.06, .05), (.10, .045), (.115, .025), (.115, -.012), (.06, -.022), (-.06, -.022)], .040, 0, 'iron', .006); side([(-.17, .068), (.06, .058), (.06, .046), (-.17, .060)], .020, 0, 'iron', .003); side([(-.40, -.012), (-.22, -.012), (-.22, -.036), (-.24, -.046), (-.38, -.046), (-.40, -.034)], .048, 0, 'rubber', .010, (.15, .15, .16)); grip(.045, -.016, .032, 'rubber', (.15, .15, .16)); guard(.0, -.02, .032)
tube([(-.0, .02, .11), (0, .018, .27)], .010, .010, 'iron', 10); side([(.23, .038), (.29, .040), (.30, -.080), (.285, -.085), (.23, -.035)], .032, 0, 'rubber', .007, (.15, .15, .16)); box(.022, .030, .040, 0, .080, -.02, 'iron', .004); cyl(.011, .042, 0, .083, -.02, 'iron', 14); cyl(.0092, .043, 0, .083, -.021, 'mirror', 14)

# ---- freezer: a bottle of cold and a wide mouth ----
model('g_ice')
lz([(.030, 0), (.036, .004), (.030, .03), (.022, .07), (.020, .10), (.024, .11), (.024, .24)], 0, .015, -.40, 'mirror', 26, (1, 1, 1)); lz([(.0295, .001), (.020, .06), (.001, .07)], 0, .015, -.40, 'black', 22); ribs(.0245, -.28, -.18, 7, 'brass', y=.015, d=.006); side([(-.17, .045), (.09, .045), (.11, .02), (.10, -.016), (-.15, -.016), (-.175, .0)], .046, 0, 'iron', .008)
lz([(.012, 0), (.030, .006), (.036, .022), (.036, .15), (.030, .168), (.012, .175)], 0, .088, -.09, 'plain', 26, (.55, .80, 1)); [lz([(.0365, -.004), (.040, -.002), (.040, .002), (.0365, .004)], 0, .088, z, 'brass', 26) for z in (-.055, .05)]; tube([(0, .088, -.09), (0, .085, -.125), (0, .055, -.15), (0, .035, -.16)], .007, .007, 'brass', 10); lz([(.010, 0), (.014, .004), (.014, .014), (.010, .018)], 0, .088, .085, 'iron', 16); tube([(.022, .03, .05), (.045, .035, .02), (.045, .03, -.10), (.020, .02, -.17)], .005, .005, 'rubber', 8, (.10, .14, .2)); grip(.045, -.012, .032, 'rubber', (.15, .15, .16)); guard(-.002, -.016, .032); lx([(.016, 0), (.017, .003), (.017, .010), (.014, .012)], .022, .015, -.05, 'brass', 20); lx([(.0125, 0), (.0125, .002)], .0345, .015, -.05, 'wax', 18)

# ---- the things you can wear ----
def ell(prof, sx, sz, mat, t, y=0, n=32, z=0): _l([(max(r, .0006), h) for r, h in prof], 0, 0, 0, mat, n, t, TR(0, y, z) @ Matrix.Diagonal((sx, 1, sz, 1)), 60)
W1 = (1, 1, 1)
model('w_cap')      # flat cap with a peak
ell([(.092, -.055), (.095, -.030), (.092, -.005), (.078, .016), (.050, .029), (.0, .033)], .92, 1.12, 'wool', W1); ell([(.093, -.056), (.0965, -.052), (.0965, -.040), (.093, -.036)], .92, 1.12, 'wool', (.6, .6, .6)); blob(.007, .005, .007, 0, .034, 0, 'wool', (.6, .6, .6))
def peak(r0, r1, a, y0, dy, mat, t, th=.004, sx=.92, sz=1.12):
    bm = bmesh.new(); R = []; n = 18
    for k, (yy) in enumerate((0, th)):
        for q in range(6): R.append([bm.verts.new((math.sin(b) * (r0 + (r1 - r0) * (q / 5) * math.cos(b * P_ / 2 / a * .92) ** .6) * sx, y0 - yy + dy * (q / 5) ** 1.5 - .010 * (b / a) ** 2 * 0, math.cos(b) * (r0 + (r1 - r0) * (q / 5) * math.cos(b * P_ / 2 / a * .92) ** .6) * sz)) for b in np.linspace(-a, a, n)])
    for o, s in ((0, 1), (6, -1)):
        for q in range(5):
            for i in range(n - 1): f = (R[o + q][i], R[o + q][i + 1], R[o + q + 1][i + 1], R[o + q + 1][i]); bm.faces.new(f[::s])
    for i in range(n - 1): bm.faces.new((R[5][i], R[5][i + 1], R[11][i + 1], R[11][i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, None, 60)
peak(.088, .155, 1.05, -.042, -.022, 'wool', (.8, .8, .8))
model('w_beanie'); ell([(.094, -.062), (.099, -.058), (.101, -.040), (.099, -.022), (.095, -.020), (.093, .000), (.080, .022), (.052, .038), (.0, .044)], .92, 1.12, 'wool', W1)
for i in range(44): a = i / 44 * 6.283; tube([(math.sin(a) * .0985 * .92, -.061, math.cos(a) * .0985 * 1.12), (math.sin(a) * .1010 * .92, -.040, math.cos(a) * .1010 * 1.12), (math.sin(a) * .0985 * .92, -.021, math.cos(a) * .0985 * 1.12)], .0072, .0072, 'wool', 6, (.9, .9, .9))
blob(.026, .024, .026, 0, .058, 0, 'wool', (1, 1, 1), 3, None, lambda p: p * (1 + .10 * math.sin(p.x * 19) * math.sin(p.y * 17 + p.z * 21)))
model('w_top'); ell([(.088, -.030), (.090, -.028), (.088, .050), (.096, .135), (.094, .140), (.0, .141)], .93, 1.12, 'wool', W1); ell([(.0895, -.026), (.0925, -.024), (.0915, .004), (.0885, .006)], .93, 1.12, 'cloth', (.55, .10, .10)); ell([(.086, -.034), (.120, -.032), (.144, -.022), (.147, -.019), (.144, -.017), (.120, -.027), (.086, -.029)], .97, 1.10, 'wool', W1)
model('w_cow'); ell([(.090, -.034), (.093, -.030), (.089, .020), (.080, .052), (.060, .064), (.030, .056), (.0, .050)], .90, 1.12, 'leather', W1); ell([(.0935, -.030), (.0955, -.026), (.0945, -.012), (.0915, -.010)], .90, 1.12, 'brass', W1)
bm = bmesh.new(); R = []
for th in (0, .005):
    for q in range(7): r = .086 + .088 * q / 6; R.append([bm.verts.new((math.sin(b) * r * .97, -.030 - th + .060 * (q / 6) ** 2 * abs(math.sin(b)) ** 2.2 - .014 * (q / 6) * abs(math.cos(b)), math.cos(b) * r * 1.10)) for b in np.linspace(0, 6.283, 41)[:-1]])
for o in (0, 7):
    for q in range(6):
        for i in range(40): bm.faces.new((R[o + q][i], R[o + q][(i + 1) % 40], R[o + q + 1][(i + 1) % 40], R[o + q + 1][i]))
for i in range(40): bm.faces.new((R[6][i], R[6][(i + 1) % 40], R[13][(i + 1) % 40], R[13][i]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'leather', W1, None, 60)
model('w_crown'); ell([(.088, -.030), (.093, -.030), (.095, -.026), (.095, -.004), (.092, .000), (.088, .000)], .93, 1.10, 'gold', W1)
for i in range(8):
    a = i / 8 * 6.283; s, c = math.sin(a), math.cos(a); M = TR(s * .0915 * .93, 0, c * .0915 * 1.10, 0, a); side_ = [(-.032, -.004), (.032, -.004), (.013, .020), (0, .058), (-.013, .020)]; bm = bmesh.new(); f = [bm.verts.new((x, y, .002)) for x, y in side_]; k = [bm.verts.new((x, y, -.002)) for x, y in side_]; bm.faces.new(f); bm.faces.new(k[::-1])
    for j in range(5): bm.faces.new((f[(j + 1) % 5], f[j], k[j], k[(j + 1) % 5]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'gold', W1, M); blob(.006, .006, .006, 0, .060, 0, 'gold', W1, 2, M); blob(.0065, .008, .005, 0, -.012, .005, 'plain', (.7, .03, .06) if i % 2 else (.04, .16, .7), 2, M)
model('w_pump')     # a pumpkin over the whole head: its middle is 11 cm under the top of the head
def pk(p):
    a = math.atan2(p.x, p.z); r = math.hypot(p.x, p.z); k = 1 + .055 * abs(math.cos(a * 5)) ** .5 * r - .03; return Vector((p.x * k, p.y * (1 - .16 * (1 - min(1, r * 1.6)) ** 2), p.z * k))
blob(.155, .150, .160, 0, -.105, .005, 'plain', (1, .42, .06), 5, None, pk); tube([(0, .030, .005), (.006, .055, .0), (.024, .078, -.006)], .016, .010, 'plain', 8, (.22, .30, .10))
from mathutils.bvhtree import BVHTree
def surf_of(nm):
    V = []; F = []
    for me, mat, t in PARTS[nm]:
        o = len(V); V += [v.co.copy() for v in me.vertices]; F += [[o + k for k in q.vertices] for q in me.polygons]
    return BVHTree.FromPolygons(V, F)
PB = surf_of('w_pump')
def cutout(P, mat, t, k, up):
    """a hole cut in the skin: a flat shape laid exactly on the curved front"""
    cx = sum(p[0] for p in P) / len(P); cy = sum(p[1] for p in P) / len(P); bm = bmesh.new(); f = [bm.verts.new((cx + (x - cx) * k, cy + (y - cy) * k, 1)) for x, y in P]; bm.faces.new(f); bmesh.ops.triangulate(bm, faces=bm.faces)
    for _ in range(3): bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .010], cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    for v in bm.verts:
        h, n, _i, _d = PB.ray_cast(Vector((v.co.x, v.co.y, 1)), Vector((0, 0, -1)))
        if h: v.co = h + n * up
    for q in bm.faces:
        q.normal_update()
        if q.normal.z < 0: q.normal_flip()
    add(bm2me(bm), mat, t, None, 60)
for sh in ([[(s * .020, -.088), (s * .072, -.080), (s * .060, -.036)][::s] for s in (-1, 1)] + [[(-.013, -.118), (.013, -.118), (0, -.094)], [(-.082, -.126), (-.056, -.140), (-.048, -.130), (-.030, -.148), (0, -.150), (.030, -.148), (.048, -.130), (.056, -.140), (.082, -.126), (.058, -.172), (.028, -.184), (.018, -.172), (.004, -.172), (0, -.186), (-.028, -.184), (-.058, -.172)]]):
    cutout(sh, 'black', W1, 1.10, .0012); cutout(sh, 'flame', (1, .42, .06), .84, .0026)
model('w_ears'); tube([(math.sin(a) * .088, math.cos(a) * .092 - .080, -.004) for a in np.linspace(-1.5, 1.5, 15)], .0035, .0035, 'black', 6)
for s in (-1, 1):
    M = TR(s * .056, .004, -.004, .08, 0, -s * .42)
    for w, h, d, m, t in ((.034, .066, .010, 'wool', (.16, .14, .14)), (.022, .046, .0112, 'wool', (.85, .42, .46))):
        bm = bmesh.new(); f = [bm.verts.new((x * w, y * h, d)) for x, y in ((-1, 0), (1, 0), (.62, .55), (0, 1), (-.62, .55))]; k = [bm.verts.new((x * w * .9, y * h * .95, -.010)) for x, y in ((-1, 0), (1, 0), (.62, .55), (0, 1), (-.62, .55))]; bm.faces.new(f); bm.faces.new(k[::-1])
        for j in range(5): bm.faces.new((f[(j + 1) % 5], f[j], k[j], k[(j + 1) % 5]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), m, t, M, 40, [('BEVEL', dict(width=.004, segments=2))])
def specs(nm, lens, tint, frame, rx, ry):
    model(nm)
    for s in (-1, 1):
        tube([(s * .032 + math.cos(a) * rx, math.sin(a) * ry, .004 - abs(s * .032 + math.cos(a) * rx) * .10) for a in np.linspace(0, 6.283, 21)], .0020, .0020, frame, 6); bm = bmesh.new(); f = [bm.verts.new((s * .032 + math.cos(a) * rx, math.sin(a) * ry, .003 - abs(s * .032 + math.cos(a) * rx) * .10)) for a in np.linspace(0, 6.283, 21)[:-1]]; bm.faces.new(f); add(bm2me(bm), lens, tint)
        tube([(s * (.032 + rx), .004, -.002), (s * .074, .005, -.014), (s * .078, .003, -.085), (s * .076, -.018, -.100)], .0020, .0018, frame, 6)
    tube([(-.032 + rx, .004, .003), (0, .008, .006), (.032 - rx, .004, .003)], .0020, .0020, frame, 6)
specs('w_glass', 'glass', (.7, .75, .8), 'brass', .021, .019); specs('w_sun', 'black', W1, 'iron', .025, .018)
model('w_patch'); blob(.021, .017, .006, .032, 0, .002, 'leather', (.10, .08, .07), 3); tube([(.046, .008, -.004), (.078, .030, -.060), (.05, .050, -.14)], .0022, .0022, 'leather', 5, (.10, .08, .07)); tube([(.018, .010, .002), (-.030, .040, -.004), (-.074, .052, -.060), (-.05, .055, -.14)], .0022, .0022, 'leather', 5, (.10, .08, .07))
model('w_pack'); pillow(.29, .36, .15, 0, .0, -.085, 'burlap', W1); pillow(.24, .16, .07, 0, -.075, -.165, 'burlap', (.85, .85, .85)); pillow(.30, .10, .17, 0, .155, -.088, 'burlap', (.8, .8, .8)); [box(.022, .20, .006, s * .07, .05, -.170, 'leather', .002, (.35, .22, .12)) for s in (-1, 1)]; [box(.028, .020, .006, s * .07, .005, -.1745, 'brass', .002) for s in (-1, 1)]; lathe([(.045, -.17), (.048, -.16), (.048, .16), (.045, .17)], 0, 0, 0, 'wool', 18, (.5, .6, .4), TR(0, .235, -.085, 0, 0, H_)); [tube([(s * .085, .17, -.03), (s * .105, .20, .04), (s * .115, .13, .115), (s * .120, .0, .13), (s * .125, -.12, .08), (s * .115, -.16, -.02)], .011, .011, 'leather', 7, (.35, .22, .12)) for s in (-1, 1)]

src = '\n'.join(L[ex:]).replace("OUT + '/h_house.js'", "OUT + '/h_guns.js'").replace("'window.HMODELS='", "'window.HMODELS3='").replace(".ray_cast(q0, d2, .45)", ".ray_cast(q0, d2, .12)").replace("hit[3] / .45", "hit[3] / .12").replace("co + nn * .006", "co + nn * .0015").replace("else u; u = (u[0] * 1.6", "else u; u = (u[0] * 5, u[1] * 5) if mat == 'wood' else u; u = (u[0] * 1.6")
src = src[:src.index('# ---- preview scene')]; exec(compile(src, 'export', 'exec'))
# ---- pictures to check them ----
C = dict(wood=(.16, .07, .035), brass=(.5, .35, .12), iron=(.05, .05, .055), black=(.005, .005, .005), wax=(.7, .62, .45), flame=(1, .5, .1), mirror=(.3, .33, .35), cloth=(.6, .6, .6), plain=(1, 1, 1), wool=(.35, .35, .38), rubber=(1, 1, 1), leather=(.6, .5, .4), gold=(.9, .6, .12), glass=(.6, .6, .6), burlap=(.5, .45, .3))
guns = [n for n in PARTS if n[0] == 'g']; wear = [n for n in PARTS if n[0] == 'w']
for name in PARTS:
    i = (guns if name in guns else wear).index(name); M = (Matrix.Translation((.45 + (i % 2) * 1.3 - .1, 1.05 - (i // 2) * .36, 0)) @ Matrix.Rotation(-H_, 4, 'Y')) if name in guns else Matrix.Translation((3.0 + (i % 4) * .42, .95 - (i // 4) * .42, 0)) @ Matrix.Rotation(-.55, 4, 'Y')
    for me, mat, t in PARTS[name]:
        mt = bpy.data.materials.new(mat); mt.use_nodes = True; p = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = tuple(a * b for a, b in zip(C[mat], t)) + (1,); p.inputs['Roughness'].default_value = .4; p.inputs['Metallic'].default_value = .8 if mat in ('brass', 'iron', 'gold', 'mirror') else 0
        me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); ob.matrix_world = Matrix.Rotation(H_, 4, 'X') @ M
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.resolution_x = 1900; sc.render.resolution_y = 640
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.35, .37, .42, 1)
l = bpy.data.lights.new('l', 'SUN'); l.energy = 3.5; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.rotation_euler = (.8, .35, .3)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 4.7; cam.location = (2.1, -6, 1.6); cam.rotation_euler = (Vector((2.1, 0, .52)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = OUT + '/guns.png'; bpy.ops.render.render(write_still=True)
