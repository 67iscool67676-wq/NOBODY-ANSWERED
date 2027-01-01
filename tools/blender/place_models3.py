"""Models for the cornfield. Uses the helpers of place_models2.py.
Run: python place_models3.py outdir [preview]  ->  outdir/h_corn.js"""
import os, sys
_h = os.path.dirname(os.path.abspath(__file__)); _s = open(os.path.join(_h, 'place_models2.py')).read(); os.environ['HM_DIR'] = _h
exec(_s[:_s.index("model('fo_wall')")]); PARTS.clear()
rnd = random.Random(5); u = rnd.uniform
STRAW = ((.62, .46, .22), (.50, .36, .16), (.72, .56, .30), (.38, .27, .13)); GRE = (.30, .32, .13)
def strip(bm, p, a, L, w, up=.6, dr=1.5, n=4, zc=None, xc=None):
    """one long dry leaf: goes up, bends over, hangs down. Both sides"""
    d = Vector((math.cos(a), 0, math.sin(a))); s = Vector((-d.z, 0, d.x)); c = Vector(p); th = up; R = []; tw = u(-.5, .5)
    for i in range(n + 1):
        t = i / n; k = w * (.55 + 1.2 * t if t < .35 else (1 - t) * 1.5) + .002; q = (s * math.cos(tw * t * 2) + Vector((0, 1, 0)) * math.sin(tw * t * 2)) * k; v = []
        for e in (-1, 1):
            z = c + q * e
            if zc: z.z = max(-zc, min(zc, z.z))
            if xc: z.x = max(-xc, min(xc, z.x))
            z.y = max(.01, min(2.94, z.y)); v.append(z)
        R.append(v); c = c + (d * math.cos(th) + Vector((0, 1, 0)) * math.sin(th)) * L / n; th -= dr * 2 / n
    for o in (0, 1):
        V = [[bm.verts.new(x) for x in r] for r in R]
        for A_, B_ in zip(V, V[1:]): f = (A_[0], A_[1], B_[1], B_[0]); bm.faces.new(f if o else f[::-1])
def stalk(x, z, h, zc=None, xc=None, nl=7, cob=.35, lean=.05, y0=0, col=None, keep=None):
    """one dry corn plant"""
    lx, lz = u(-lean, lean) * h, u(-lean, lean) * h * .5; at = lambda t: (x + lx * t * t, y0 + h * t, z + lz * t * t); r = u(.011, .017); c = col or STRAW[rnd.randrange(4)]
    tube([at(0), at(.45), at(1)], r, r * .5, 'plain', 5, mul(c, .75)); bm = bmesh.new(); a = u(0, 6.28)
    for i in range(nl):
        t = .10 + .80 * i / nl + u(-.03, .03); a += math.pi + u(-.7, .7)
        if keep and not keep(at(t)): continue
        strip(bm, at(t), a, u(.42, .80), u(.022, .036), u(.5, 1.1), u(.9, 1.7), 4, zc, xc)
    add(bm2me(bm), 'paper2', mul(c, u(.8, 1.15)), None, 40)
    if y0 + h < 2.95:
        bm = bmesh.new(); [strip(bm, at(1), u(0, 6.28), u(.12, .24), .005, u(.7, 1.3), u(.1, .8), 2, zc, xc) for _ in range(5)]; add(bm2me(bm), 'paper2', mul(STRAW[3], 1.1), None, 40)
    if rnd.random() < cob:
        t = u(.38, .55); p = at(t); q = u(0, 6.28); e = (p[0] + math.cos(q) * .07, p[1] + .17, max(-.2, min(.2, p[2] + math.sin(q) * .07))); tube([p, tuple((m + n) / 2 for m, n in zip(p, e)), e], .026, .010, 'plain', 6, mul(STRAW[2], .8))
def field(xs, sd, keep=None, skip=None):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform
    for i, x in enumerate(xs):
        if skip and skip(x): continue
        stalk(x, (.10 if i % 2 else -.10) + u(-.03, .03), u(2.25, 2.95), .235, W / 2 + .06, 6, .4, .04, 0, None, keep)
def litter(n, sd=1, zc=.24, w=None):
    rnd.seed(sd); bm = bmesh.new(); w = w or W / 2
    for _ in range(n): strip(bm, (u(-w, w), .02, rnd.choice((-1, 1)) * u(.05, zc)), u(0, 6.28), u(.2, .5), .02, .25, .5, 2, zc, W / 2)
    add(bm2me(bm), 'paper2', STRAW[1], None, 40)
def panel(w, x0=0, sd=2):
    """the dark corn behind the first plants. Its top is as uneven as real corn, never a straight line"""
    q = random.Random(sd); n = max(4, int(w / .07)); top = [1.92 + .30 * q.random() + (.16 if i % 2 else 0) for i in range(n + 1)]; top[0] = top[-1] = 2.05
    for M in (Matrix(), BACK):
        bm = bmesh.new(); uv = bm.loops.layers.uv.new('u'); g = [[bm.verts.new((x0 * (1 if M is not BACK else -1) - w / 2 + w * i / n, top[i if M is not BACK else n - i] * j / 3, .012)) for j in range(4)] for i in range(n + 1)]
        for i in range(n):
            for j in range(3):
                f = bm.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]))
                for l in f.loops: l[uv].uv = ((l.vert.co.x + W / 2) / W, l.vert.co.y / HH)
        add(bm2me(bm), 'paper', (1.05, 1.05, 1.05), M, 40)
paper = lambda: panel(W)
XS = [-1.10 + 2.2 * i / 19 for i in range(20)]
model('co_wall'); paper(); field(XS, 4); litter(16)
def sackhead(x, y, z, k, ry, rz, tint=(.72, .60, .42)):
    """a sack with a face, small enough to be used by the dozen"""
    M = TR(x, y, z) @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rz, 4, 'Z') @ Matrix.Scale(k, 4)
    def sh(p):
        a = math.atan2(p.x, p.z); q = 1 + .05 * math.sin(a * 7 + p.y * 9) * (1 if abs(p.y) > .09 else .3); return Vector((p.x * q, p.y + (.03 * p.x if p.y > .1 else 0), p.z * q))
    def bl(rx, ry_, rz_, c, mat, t, sub=2, f=None): bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); [setattr(v, 'co', (f or (lambda p: p))(Vector((v.co.x * rx + c[0], v.co.y * ry_ + c[1], v.co.z * rz_ + c[2])))) for v in bm.verts]; add(bm2me(bm), mat, t, M, 60)
    bl(.155, .20, .145, (0, .02, 0), 'burlap', tint, 3, sh)
    for ex, ey, er in ((-.066, .025, .034), (.058, .052, .040)): bl(er * 1.5, er * 1.4, .02, (ex, ey, .118), 'black', (.12, .09, .06), 1); bl(er * .8, er * .8, .016, (ex, ey, .138), 'black', (1, 1, 1), 2)
    bm = bmesh.new(); n = 9; up = []; lo = []
    for i in range(n):
        X = -.092 + .184 * i / (n - 1); Z = .150 - 3.2 * X * X; m = 1 - abs(X) / .10; Y = -.070 + X * .35; j = .012 * (i % 2); up.append(bm.verts.new((X, Y + .030 * m + j, Z))); lo.append(bm.verts.new((X, Y - .034 * m - j * .8, Z - .004)))
    for i in range(n - 1): bm.faces.new((lo[i], lo[i + 1], up[i + 1], up[i]))
    add(bm2me(bm), 'black', (.3, .1, .06), M, 60); tube([tuple(M @ Vector((math.cos(a) * .085, -.165, math.sin(a) * .085))) for a in [i * .5236 for i in range(13)]], .010, .010, 'burlap', 5, (.45, .36, .22))
def spray(at, n, L, dirs, tint=0, w=.0042):
    bm = bmesh.new()
    for _ in range(n): d = Vector(dirs()).normalized(); b = Vector(at()); s = d.cross(Vector((u(-1, 1), u(-1, 1), u(-1, 1)))).normalized() * w; e = b + d * L * u(.5, 1.2) + Vector((0, -.03, 0)); bm.faces.new([bm.verts.new(q) for q in (b - s, b + s, e)]); bm.faces.new([bm.verts.new(q) for q in (e, b + s, b - s)])
    add(bm2me(bm), 'paper2', mul(STRAW[tint], 1.15), None, 5)
model('co_face'); paper(); field(XS, 9, None, lambda x: min(abs(x - .42), abs(x + .42)) < .13); litter(12, 3)
for M_, s in ((0, 1), (P, -1)):
    for x, y, rz in ((-.42, 1.66, .35), (.42, 1.74, -.28)): sackhead(x, y, .10 * s, .92, M_, rz); spray(lambda: (x + u(-.06, .06), y - .16, .10 * s + u(-.05, .05)), 26, .17, lambda: (u(-1, 1), u(-1, .3), u(-1, 1) * .5 + s * .3)); stalk(x + .15, .05 * s, 2.6, .235, W / 2, 5, 0); stalk(x - .15, .02 * s, 2.5, .235, W / 2, 5, 0)
model('co_tmp'); paper(); holed('co_tmp', 'co_hole', (.012, 1), 0, None, (.42, .30, .17)); CUR = 'co_hole'
field(XS, 4, None, lambda x: abs(x) < .30); litter(16)
for x, h in ((-.24, 1.05), (-.10, .92), (.05, 1.0), (.19, .88), (.27, 1.08)): stalk(x, u(-.1, .1), h, .235, W / 2, 3, 0, .16); tube([(x, h, .08), (x + u(-.1, .1), h - .12, .16), (x + u(-.2, .2), h - .42, .20)], .011, .006, 'plain', 5, mul(STRAW[1], .7))
for x in (-.22, -.08, .09, .23): bm = bmesh.new(); [strip(bm, (x, u(2.05, 2.5), 0), u(0, 6.28), u(.3, .5), .024, .5, .9, 4, .235, W / 2) for _ in range(5)]; add(bm2me(bm), 'paper2', STRAW[0], None, 40)
del PARTS['co_tmp']
# the gaps between the rows: two old fence posts, a beam, and the corn that leans over it
model('co_case'); rnd.seed(8)
for sx in (-1, 1):
    panel(.46, sx * 1.375, 5 + sx)
    for k in range(5): x = sx * (1.20 + .095 * k); stalk(x, (.10 if k % 2 else -.10) + u(-.03, .03), u(2.2, 2.95), .235, 1.68, 6, .4, .03, 0, None, lambda p, sx=sx: p[0] * sx > 1.10)
def crow_(name, sd, post=1, man=1):
    global rnd, u
    model(name); rnd = random.Random(sd); u = rnd.uniform
    if post: trunk(0, -.13, .050, 2.42, 0, 7, 5, .02, 'wood', (.6, .54, .47), 1.1); box(1.02, .075, .06, 0, 1.86, -.13, 'wood', .012, (.6, .53, .46), Matrix.Rotation(u(-.05, .05), 4, 'Z'))
    if not man:
        for s in (-1, 1): ring(.055, .011, 0, 0, 0, 'burlap', 10, 5, (.45, .36, .22), TR(s * .40, 1.86, -.13, 0, P / 2)); tube([(s * .40, 1.81, -.10), (s * .42, 1.62, -.07), (s * .39, 1.45 - .1 * s, -.08)], .008, .005, 'burlap', 5, (.42, .33, .2))
        spray(lambda: (u(-.45, .45), 1.88, -.12), 40, .16, lambda: (u(-1, 1), -.8, u(-1, 1))); spray(lambda: (u(-.4, .4), .02, u(-.4, .3)), 60, .3, lambda: (u(-1, 1), .1, u(-1, 1)), 1); return
    PL = (.24, .10, .08); CT = (.10, .085, .075); PT = (.22, .16, .11); f = lambda p: Vector((p.x * (1 + .10 * math.sin(p.y * 31 + p.x * 9)), p.y, p.z * (1 + .10 * math.sin(p.y * 27 + 1))))
    blob(.175, .33, .125, 0, 1.55, 0, 'wool', PL, 2, None, f); blob(.15, .16, .115, 0, 1.22, 0, 'wool', PT, 2)
    for s in (-1, 1):
        L = 1.06 if s < 0 else .94; tube([(s * .19, 1.79, 0), (s * .26, 1.79 - L * .5, .01), (s * .27, 1.79 - L, .05)], .062, .055, 'wool', 8, mul(PL, .8)); tube([(s * .075, 1.16, 0), (s * .09, .68, .03), (s * .10, .16, 0)], .088, .078, 'wool', 8, PT); blob(.055, .05, .12, s * .10, .06, .05, 'plain', (.10, .07, .05), 2)
        spray(lambda: (s * .27 + u(-.04, .04), 1.80 - L, .05 + u(-.04, .04)), 44, .17, lambda: (u(-1, 1), u(-1, .2), u(-1, 1))); spray(lambda: (s * .10 + u(-.07, .07), .20, u(-.07, .07)), 22, .11, lambda: (u(-1, 1), -.6, u(-1, 1)))
    y0 = 1.79 - 1.06; pts = [(0, .0), (.02, -.10), (.10, -.21), (.16, -.33), (.12, -.44), (.01, -.49), (-.08, -.44), (-.12, -.35), (-.13, -.27)]; tube([(-.27 + a, y0 + b + .02, .05) for a, b in pts], .024, .012, 'iron', 7, (1.6, .8, .5))
    for i in range(5): x = (i - 2) * .024; a = twig((.27 + x, .84, .05), (x * 4, -1, .1), .58, .013, (.75, .58, .34), 4, 5)
    for a0, a1, y1 in ((-2.5, -1.75, .60), (-1.75, -1.0, .75), (-1.0, -.35, .68), (.35, 1.0, .55), (1.0, 1.75, .50), (1.75, 2.5, .62), (2.5, 3.78, .55)):      # the coat, in strips
        bm = bmesh.new(); R = []
        for i in range(6):
            t = i / 5; y = 1.82 - (1.82 - y1) * t; r = .20 + .10 * t; w = 1 - .45 * t * t; am = (a0 + a1) / 2; hw = (a1 - a0) / 2 * w; R.append([Vector((math.sin(am + e * hw) * r, y + (u(-.05, .05) if i == 5 else 0), math.cos(am + e * hw) * r * .72)) for e in (-1, 0, 1)])
        for o in (0, 1):
            V = [[bm.verts.new(x * (1 if o else .985)) for x in r] for r in R]
            for A_, B_ in zip(V, V[1:]):
                for j in (0, 1): q = (B_[j], B_[j + 1], A_[j + 1], A_[j]); bm.faces.new(q if o else q[::-1])
        add(bm2me(bm), 'wool', mul(CT, u(.8, 1.3)), None, 50)
    rz = u(.3, .55) * rnd.choice((-1, 1)); sackhead(.02, 2.06, .03, 1.05, 0, rz); spray(lambda: (u(-.09, .09), 1.88, u(-.08, .10)), 110, .23, lambda: (u(-1, 1), u(-.8, .25), u(-1, 1)))
crow_('co_crow', 3); crow_('co_crow2', 14); crow_('co_post', 5, 1, 0)
# hay
def bale(x, y, z, a=0, k=1., t=1.):
    M = TR(x, y + .19 * k, z) @ Matrix.Rotation(a, 4, 'Y'); H = lambda X, Y: .012 * np.sin(X * 60 + 3 * np.sin(Y * 25)) + .010 * np.sin(Y * 48 + X * 17)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=5, use_grid_fill=True)
    for v in bm.verts: p = v.co; q = .018; v.co = Vector((p.x * .92 * k + u(-q, q), p.y * .38 * k + u(-q, q) * .7, p.z * .46 * k + u(-q, q)))
    add(bm2me(bm), 'burlap', mul((.78, .60, .32), t * u(.85, 1.1)), M, 25)
    for s in (-1, 1): tube([tuple(M @ Vector((s * .22 * k, b * .197 * k, c * .237 * k))) for b, c in ((1, 1), (1, -1), (-1, -1), (-1, 1), (1, 1))], .006, .006, 'burlap', 4, (.30, .22, .14))
    bm = bmesh.new()
    for _ in range(int(40 * k)): f = rnd.randrange(3); p = [u(-.46, .46), u(-.19, .19), u(-.23, .23)]; p[f] = (.46, .19, .23)[f] * rnd.choice((-1, 1)); b = M @ Vector([q * k for q in p]); d = (M.to_3x3() @ Vector(p)).normalized() + Vector((u(-1, 1), u(-.6, 1), u(-1, 1))); d.normalize(); s = d.cross(Vector((u(-1, 1), 1, u(-1, 1)))).normalized() * .004; e = b + d * u(.05, .12); e.y = max(.005, e.y); bm.faces.new([bm.verts.new(q) for q in (b - s, b + s, e)]); bm.faces.new([bm.verts.new(q) for q in (e, b + s, b - s)])
    add(bm2me(bm), 'paper2', mul(STRAW[2], 1.1), None, 5)
model('co_bale'); bale(0, 0, 0)
model('co_bales'); [bale(*q) for q in ((-.47, 0, .0, .04), (.47, 0, .02, -.03), (0, .385, 0, .06), (-.02, .77, .01, .5))]
model('co_fork'); tube([(0, .0, 0), (.02, .75, .0), (0, 1.45, 0)], .016, .016, 'wood', 7, (.8, .7, .6)); tube([(-.10, 1.52, 0), (0, 1.45, 0), (.10, 1.52, 0)], .010, .010, 'iron', 6, (1.4, .9, .7)); [tube([(x, 1.50, 0), (x, 1.70, .02), (x * .9, 1.86, .0)], .008, .002, 'iron', 6, (1.4, .9, .7)) for x in (-.10, -.033, .033, .10)]
# a sheaf: a dozen plants tied together. You can stand behind it
model('co_stook'); rnd.seed(12)
for i in range(15): a = i * .4189; r = .30; tube([(math.cos(a) * r, 0, math.sin(a) * r), (math.cos(a) * .10, 1.15, math.sin(a) * .10), (math.cos(a + .4) * .24, 1.95, math.sin(a + .4) * .24)], .013, .006, 'plain', 4, mul(STRAW[i % 4], .8)); bm = bmesh.new(); [strip(bm, (math.cos(a) * (r - .17 * y), y, math.sin(a) * (r - .17 * y)), a + u(-.8, .8), u(.3, .5), .024, .7, 1.4, 4) for y in (u(.2, .5), u(.6, .9), u(1.3, 1.6), u(1.6, 1.9))]; add(bm2me(bm), 'paper2', STRAW[i % 4], None, 40)
ring(.125, .018, 0, 0, 0, 'burlap', 14, 5, (.4, .3, .18), TR(0, 1.15, 0, P / 2))
# the well
model('co_well'); rnd.seed(4)
for k in range(5):
    for i in range(12): a = (i + .5 * (k % 2)) * .5236; blob(.135, .085, .085, math.cos(a) * .50, .085 + k * .16, math.sin(a) * .50, 'stone', (u(.34, .50),) * 3, 1, Matrix.Translation((0, 0, 0)), lambda p: p * (1 + .06 * math.sin(p.x * 31 + p.y * 17)))
lathe([(.42, .0), (.42, .80)], 0, 0, 0, 'black', 20, (1, 1, 1)); lathe([(.44, .84), (.40, .30), (.0, .29)], 0, 0, 0, 'black', 20, (.6, .7, .9))
for s in (-1, 1): box(.09, 2.0, .09, s * .56, 1.0, 0, 'wood', .012, (.65, .58, .5))
tube([(-.62, 1.52, 0), (.72, 1.52, 0)], .045, .045, 'wood', 8, (.6, .5, .42)); tube([(.72, 1.52, 0), (.72, 1.36, .10), (.80, 1.36, .10)], .014, .014, 'iron', 5)
for i in range(6): ring(.052, .009, 0, 0, 0, 'burlap', 10, 4, (.5, .4, .26), TR(-.07 + i * .022, 1.52, 0, 0, P / 2))
for s in (-1, 1):
    for i in range(6): box(.24, .025, .62, -.62 + i * .25, 2.06, s * .27, 'wood', .006, mul((.6, .52, .44), u(.7, 1.2)), Matrix.Translation((0, 0, 0)) @ TR(0, 0, 0) if 0 else None) if 0 else add(bm2me((lambda b: (bmesh.ops.create_cube(b, size=1), [setattr(v, 'co', Vector((v.co.x * .24, v.co.y * .024, v.co.z * .66))) for v in b.verts], b)[2])(bmesh.new())), 'wood', mul((.6, .52, .44), u(.7, 1.2)), TR(-.62 + i * .25, 2.10, s * .28) @ Matrix.Rotation(s * .55, 4, 'X'), 20)
model('co_bucket'); tube([(0, 0, 0), (0, -.42, 0)], .008, .008, 'burlap', 5, (.5, .4, .26)); lathe([(.0, -.80), (.095, -.80), (.125, -.55), (.115, -.55), (.09, -.78), (.0, -.78)], 0, 0, 0, 'wood', 14, (.7, .55, .42)); [ring(r, .006, 0, 0, 0, 'iron', 14, 4, (1.3, .9, .7), TR(0, y, 0, P / 2)) for r, y in ((.103, -.74), (.122, -.60))]; tube([(-.12, -.56, 0), (-.08, -.44, 0), (0, -.40, 0), (.08, -.44, 0), (.12, -.56, 0)], .005, .005, 'iron', 5)
# an old tractor that will never leave again
model('co_tractor'); RD = (.42, .10, .06); RB = (.10, .10, .10)
def wheel(x, y, z, r, w, n=22):
    M = TR(x, y, z, 0, P / 2); ring(r - w * .5, w * .5, 0, 0, 0, 'rubber', n, 8, RB, M); lathe_ = [ring(r * .55, .02, 0, 0, 0, 'iron', 16, 5, (1.3, .6, .4), M)]
    for i in range(n): a = i / n * 6.283; add(bm2me((lambda b: (bmesh.ops.create_cube(b, size=1), [setattr(v, 'co', Vector((v.co.x * .035, v.co.y * .05, v.co.z * w * 1.05))) for v in b.verts], b)[2])(bmesh.new())), 'rubber', RB, M @ Matrix.Rotation(a, 4, 'Z') @ TR(r - .005, 0, 0) @ Matrix.Rotation(.5 if i % 2 else -.5, 4, 'X'), 20)
    for i in range(6): a = i * 1.047; q = M @ Vector((math.cos(a) * r * .56, math.sin(a) * r * .56, 0)); tube([tuple(M @ Vector((0, 0, 0))), tuple(q)], .022, .018, 'iron', 5, (1.3, .6, .4))
for s in (-1, 1): wheel(s * .50, .62, -.42, .62, .26); wheel(s * .36, .30, .92, .30, .14, 14)
rel = lambda w, h, d, x, y, z, c, b=.05, m='plain': box(w, h, d, x, y, z, m, b, c)
rel(.40, .44, 1.02, 0, .86, .52, RD, .07); rel(.42, .10, 1.06, 0, 1.10, .52, mul(RD, .8), .04); rel(.34, .34, .04, 0, .85, 1.04, (.12, .11, .10), .01, 'iron'); [rel(.012, .32, .02, -.14 + i * .04, .85, 1.065, (.5, .42, .36), .003, 'iron') for i in range(8)]
rel(.34, .26, .70, 0, .62, -.26, (.16, .10, .08), .04, 'iron'); rel(1.10, .035, .16, 0, .62, -.42, (.2, .14, .1), .01, 'iron'); rel(.60, .05, .40, 0, .80, -.30, (.24, .14, .1), .01, 'iron')
blob(.22, .05, .18, 0, 1.10, -.52, 'iron', (1.0, .6, .45), 2); tube([(0, .80, -.50), (0, 1.08, -.53)], .03, .022, 'iron', 6); tube([(0, .98, .02), (0, 1.32, -.18)], .016, .016, 'iron', 6); ring(.17, .014, 0, 0, 0, 'black', 20, 6, (6, 6, 6), TR(0, 1.33, -.19) @ Matrix.Rotation(-.95, 4, 'X')); tube([(.13, 1.10, .50), (.13, 1.52, .50), (.14, 1.60, .47)], .026, .026, 'iron', 8, (1.3, .7, .5))
for s in (-1, 1): lathe([(.0, .06), (.085, .05), (.07, .0), (.0, -.05)], s * .25, .98, .98, 'iron', 12, (1.2, 1., .9), TR(0, 0, 0)) if 0 else blob(.085, .085, .06, s * .26, .98, .98, 'iron', (1.2, .9, .8), 2); [blob(.062, .062, .02, s * .26, .98, 1.035, 'mirror', (.8, .75, .6), 2)]
bm = bmesh.new(); [strip(bm, (u(-.45, .45), u(.4, 1.1), u(-.6, .9)), u(0, 6.28), u(.3, .6), .022, .5, 1.2, 4) for _ in range(20)]; add(bm2me(bm), 'paper2', STRAW[1], None, 40)
# a hay cart. There is room under it, and in it
model('co_cart'); rnd.seed(31)
for i in range(7): box(.15, .04, 2.0, -.48 + i * .16, .62, 0, 'wood', .008, mul((.62, .54, .46), u(.75, 1.15)))
for s in (-1, 1):
    for y in (.80, .98): box(.035, .11, 2.0, s * .56, y, 0, 'wood', .008, mul((.6, .52, .44), u(.8, 1.15)))
    for z in (-.9, 0, .9): box(.05, .5, .06, s * .59, .82, z, 'wood', .008, (.5, .43, .37))
    M = TR(s * .66, .44, -.25, 0, P / 2); ring(.42, .030, 0, 0, 0, 'wood', 20, 6, (.5, .43, .37), M); [tube([tuple(M @ Vector((0, 0, 0))), tuple(M @ Vector((math.cos(a) * .41, math.sin(a) * .41, 0)))], .018, .015, 'wood', 5, (.55, .47, .4)) for a in [i * .7854 for i in range(8)]]
    tube([(s * .30, .60, .95), (s * .28, .30, 1.35), (s * .26, .06, 1.62)], .032, .026, 'wood', 6, (.55, .47, .4))
blob(.50, .26, .90, 0, .86, -.03, 'burlap', (.74, .57, .30), 3, None, lambda p: Vector((max(-.53, min(.53, p.x * (1 + .1 * math.sin(p.z * 9)))), p.y + .03 * math.sin(p.x * 13 + p.z * 11), p.z))); spray(lambda: (u(-.45, .45), u(.98, 1.10), u(-.85, .8)), 170, .20, lambda: (u(-1, 1), u(0, 1), u(-1, 1)), 2)
# flat corn in a ring, seen from above
model('co_ring'); rnd.seed(6); bm = bmesh.new()
for i in range(230): a = i * .618 * 6.283; r = .35 + 1.0 * math.sqrt(i / 230); p = Vector((math.cos(a) * r, .012 + (i % 5) * .004, math.sin(a) * r)); d = Vector((-math.sin(a), 0, math.cos(a))) + Vector((u(-.2, .2), 0, u(-.2, .2))); d.normalize(); s = Vector((-d.z, 0, d.x)) * .022; e = p + d * u(.35, .6); bm.faces.new([bm.verts.new(q) for q in (p + s, p - s, e)])
add(bm2me(bm), 'paper2', mul(STRAW[0], .85), None, 5)
model('co_doll'); S = lambda a, b, r=.018: tube([a, tuple((p + q) / 2 + u(-.01, .01) for p, q in zip(a, b)), b], r, r * .8, 'burlap', 6, mul((.72, .55, .30), u(.8, 1.1)))
S((0, 0, 0), (0, .50, 0), .02); S((-.17, .36, 0), (.17, .38, 0)); blob(.055, .075, .05, 0, .52, 0, 'burlap', (.72, .60, .42), 2); [blob(.012, .012, .008, x, .53, .046, 'black', (1, 1, 1), 1) for x in (-.02, .021)]; spray(lambda: (u(-.02, .02), .44, u(-.02, .02)), 30, .08, lambda: (u(-1, 1), u(-1, .4), u(-1, 1))); [spray(lambda: (s * .17, .37, 0), 12, .06, lambda: (s, u(-1, 1), u(-1, 1))) for s in (-1, 1)]; blob(.03, .16, .035, 0, .20, 0, 'wool', (.20, .08, .06), 1)
model('co_barrow'); M = TR(0, .20, .62, 0, P / 2); ring(.18, .022, 0, 0, 0, 'rubber', 16, 6, RB, M); relief(.62, .80, 0, .42, -.05, lambda X, Y: -.16 * np.exp(-((X / .26) ** 4 + (Y / .34) ** 4)) + .0, 'iron', 14, 16, (1.4, .7, .45), TR(0, 0, 0)) if 0 else blob(.32, .20, .42, 0, .46, .02, 'iron', (1.4, .7, .45), 3, None, lambda p: Vector((p.x, min(p.y, .52), p.z))); blob(.27, .10, .36, 0, .53, .02, 'burlap', (.7, .53, .28), 2); [tube([(s * .10, .22, .62), (s * .24, .34, .1), (s * .28, .48, -.75)], .020, .018, 'wood', 6, (.6, .5, .42)) for s in (-1, 1)]; [tube([(s * .22, .36, -.28), (s * .24, .0, -.36)], .018, .016, 'iron', 6) for s in (-1, 1)]; spray(lambda: (u(-.2, .2), .60, u(-.25, .3)), 60, .16, lambda: (u(-1, 1), u(.1, 1), u(-1, 1)), 2)
# ============ THE FIELD IN REAL 3D: plants with folded leaves, joints, ears and tassels, plowed ground, and what stands around it ============
LFR = random.Random(77)
def leaf3(bm, p, a, L, w, up, dr, n=7, tw=0, hang=0, bx=None):
    """a real leaf: folded along the middle, wavy at the edges, thin at the end. bx: (x, z) it may not leave"""
    d = Vector((math.cos(a), 0, math.sin(a))); s0 = Vector((-d.z, 0, d.x)); c = Vector(p); th = up; R = []; f0 = u(0, 6.28); wv = u(.06, .20)
    for i in range(n + 1):
        t = i / n; k = w * (.45 + 1.9 * t if t < .30 else 1.02 * (1 - ((t - .30) / .70) ** 1.7)) + .0015; g = d * math.cos(th) + Vector((0, 1, 0)) * math.sin(th); up_ = s0.cross(g); q = tw * t; s = s0 * math.cos(q) + up_ * math.sin(q); m = up_ * math.cos(q) - s0 * math.sin(q)
        v = [c + s * k + m * (k * .42 + k * wv * math.sin(f0 + i * 1.9)), c - m * k * .15, c - s * k + m * (k * .42 + k * wv * math.sin(f0 + 2 + i * 2.3))] if n > 4 else [c + s * k, c - s * k]
        for z in v:
            if bx: z.x = max(-bx[0], min(bx[0], z.x)); z.z = max(-bx[1], min(bx[1], z.z))
            z.y = max(.015, z.y)
        R.append([bm.verts.new(z) for z in v]); c = c + g * L / n; th -= dr * (1.6 if i > n * .3 else .7) * 2 / n
        if hang: th = max(th, -1.45)
    uv = bm.loops.layers.uv.get('lf') or bm.loops.layers.uv.new('lf'); fid = LFR.randrange(7); m_ = len(R[0]) - 1
    for i, (A, B) in enumerate(zip(R, R[1:])):
        for j in range(len(A) - 1):
            f = bm.faces.new((A[j], A[j + 1], B[j + 1], B[j]))
            for l, (a_, b_) in zip(f.loops, ((j, i), (j + 1, i), (j + 1, i + 1), (j, i + 1))): l[uv].uv = (4.05 + .9 * a_ / m_, fid + .04 + .92 * b_ / n)
def stem3(at, r, n, nodes, col, k=6):
    bm = bmesh.new(); T = sorted([0, 1] + [q + e for q in nodes for e in (-.006, .006)]) if n > 4 else [0, .5, 1]; R = []
    for t in T:
        c = Vector(at(t)); rr_ = r * (1 - .55 * t) * (1.32 if n > 4 and any(abs(abs(t - q) - .006) < 1e-6 for q in nodes) else 1); R.append([bm.verts.new(c + Vector((math.cos(a) * rr_, 0, math.sin(a) * rr_))) for a in [i / k * 6.283 for i in range(k)]])
    for A, B in zip(R, R[1:]):
        for i in range(k): bm.faces.new((A[i], B[i], B[(i + 1) % k], A[(i + 1) % k]))
    add(bm2me(bm), 'plain', col, None, 60)
def ear3(p, a, col, n=8):
    """an ear of corn that hangs out of its dry leaves"""
    d = Vector((math.cos(a), 0, math.sin(a))); e = (d * .75 + Vector((0, u(-.9, .5), 0))).normalized(); s = e.cross(Vector((0, 1, 0))).normalized(); m = s.cross(e); L = u(.17, .23); b = Vector(p) + d * .02
    bm = bmesh.new(); R = []
    for i in range(7):
        t = i / 6; r = .024 * math.sin(min(1, t * 2.2 + .35) * 1.571) * (1 - .75 * max(0, t - .72) / .28); R.append([bm.verts.new(b + e * (L * t) + (s * math.cos(q) + m * math.sin(q)) * r * (1.10 if j % 2 else .92)) for j, q in enumerate([j / 12 * 6.283 for j in range(12)])])
    for A, B in zip(R, R[1:]):
        for i in range(12): bm.faces.new((A[i], A[(i + 1) % 12], B[(i + 1) % 12], B[i]))
    add(bm2me(bm), 'plain', mul((.78, .50, .12), u(.7, 1.05)), None, 25)
    bm = bmesh.new()
    for i in range(4):
        q = i * 1.57 + u(-.3, .3); o = s * math.cos(q) + m * math.sin(q); w = o.cross(e); R = []
        for j in range(5): t = j / 4; c = b + e * (L * .95 * t) + o * (.027 * math.sin(min(1, t * 2 + .3) * 1.57) + max(0, t - .5) * u(.05, .16)); k = .024 * math.sin((.12 + .88 * (1 - t)) * 1.57); R.append([bm.verts.new(c + w * k), bm.verts.new(c + o * .006), bm.verts.new(c - w * k)])
        for A, B in zip(R, R[1:]):
            for z in (0, 1): bm.faces.new((A[z], A[z + 1], B[z + 1], B[z]))
    add(bm2me(bm), 'paper2', mul(STRAW[2], u(.8, 1.1)), None, 60)
def plant3(x, z, h, sd, lod=0, dark=1, bx=(1.15, .46), nl=8, keep=None, cut=None):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform; lx, lz = u(-.05, .05) * h, u(-.03, .03) * h; at = lambda t: (x + lx * t * t, h * t, z + lz * t * t); c = STRAW[rnd.randrange(4)]; r = u(.0095, .0135); nodes = [.09 + .82 * i / nl + u(-.02, .02) for i in range(nl)]; a = u(0, 6.28)
    lv = [(t, a + i * math.pi + u(-.6, .6), u(.55, .98), u(.030, .050), u(.55, 1.2), u(1.0, 1.75), u(-1.2, 1.2), u(.75, 1.2)) for i, t in enumerate(nodes)]; er = u(0, 1), u(.36, .52), u(0, 6.28)
    top = cut or 1; stem3((lambda t: at(t * top)), r, 9 if not lod else 3, [q / top for q in nodes if q < top - .02], mul(c, .78 * dark), 6 if not lod else 3); G = {}
    for i, (t, a_, L, w, up, dr, tw, sh) in enumerate(lv):
        if t > top - .01 or lod and i % 3 == 2: continue
        if keep and not keep(at(t)): continue
        bm = G.setdefault(int(sh * 3), bmesh.new()); leaf3(bm, at(t), a_, L * (1 if t < .75 else .75), w * (1 if not lod else 1.25), up, dr, 5 if not lod else 4, tw, 1, bx)
    for k, bm in G.items(): add(bm2me(bm), 'paper2', mul(c, (.72 + .16 * k) * dark), None, 60)
    if not cut:
        bm = bmesh.new(); [leaf3(bm, at(.985), i * 1.05 + u(-.4, .4), u(.16, .30), .0065 if not lod else .010, u(.8, 1.35), u(.3, .9), 3, 0, 0, bx) for i in range(6 if not lod else 3)]; add(bm2me(bm), 'paper2', mul(STRAW[3], 1.25 * dark), None, 60)
    if er[0] < .42 and not lod and (not keep or keep(at(er[1]))) and top > er[1]: ear3(at(er[1]), er[2], c)
def dark3(skip=None, sd=2):
    """what is between the plants: only darkness. Its top is hidden behind the leaves"""
    q = random.Random(sd); n = 40; bm = bmesh.new(); X = [-W / 2 + W * i / n for i in range(n + 1)]; Y = [1.55 + .10 * math.sin(i * .9) + .05 * q.random() for i in range(n + 1)]; g = [[bm.verts.new((X[i], Y[i] * j / 3, .02 * math.sin(i * 2.1))) for j in range(4)] for i in range(n + 1)]
    for i in range(n):
        if skip and skip((X[i] + X[i + 1]) / 2): continue
        for j in range(3): bm.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]))
    add(bm2me(bm), 'black', (1, 1, 1), None, 40)
PLN3 = []; _q = random.Random(11)
for r_, (z_, n_, d_) in enumerate(((-.23, 15, 1), (0, 17, .42), (.23, 15, 1))):
    for i in range(n_): PLN3.append((-1.10 + 2.2 * (i + (.5 if r_ == 2 else 0)) / n_ + _q.uniform(-.035, .035), z_ + _q.uniform(-.05, .05), _q.uniform(2.2, 2.9) if r_ != 1 else _q.uniform(2.3, 2.75), 100 * r_ + i, d_, r_))
def litter3(n, sd, bx=(1.15, .5)):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform; bm = bmesh.new()
    for _ in range(n): leaf3(bm, (u(-1.05, 1.05), .03, u(-.42, .42)), u(0, 6.28), u(.25, .55), u(.018, .03), .22, .28, 5, u(-1.5, 1.5), 0, bx)
    add(bm2me(bm), 'paper2', mul(STRAW[1], .85), None, 60)
model('co_wall'); dark3(); [plant3(x, z, h, sd, 0, d) for x, z, h, sd, d, r in PLN3]; litter3(14, 1)
model('co_face'); dark3(); [plant3(x, z, h, sd, 1, d) for x, z, h, sd, d, r in PLN3 if r != 1 or sd % 2]
HX = lambda x: abs(x) < .34
# the thick clumps where two rows meet: real plants, close together, with their feet in one spot
for _nm, _ld in (('co_case', 0), ('co_casef', 1)):
    model(_nm); _q = random.Random(12)
    for _s in (-1, 1):
        for _k in range(8 if not _ld else 6):
            _x = _s * (1.19 + .058 * _k + _q.uniform(-.02, .02)); _z = (-.17, .02, .18)[_k % 3] + _q.uniform(-.04, .04); plant3(_x, _z, _q.uniform(2.15, 2.75), 700 + _k + 40 * (_s > 0), _ld, (.78, .62, .9)[_k % 3], (1.66, .34), 6, lambda p, _s=_s: p[0] * _s > 1.08)
model('co_hole'); dark3(HX); [plant3(x, z, h, sd, 0, d, (1.15, .46), 8, (lambda p: abs(p[0]) > .40 or p[1] < .75 or p[1] > 2.15) if abs(x) < .62 else None, _q.uniform(.30, .42) if HX(x) else None) for x, z, h, sd, d, r in PLN3]; litter3(26, 5)
# ---- one square of the field: furrows, clods, stones, stubble and what fell off the plants ----
CS = 3.2
def soil(X, Z):
    k = 2 * np.pi / CS; f = .5 + .5 * np.cos(Z * k * 4 + .35 * np.sin(X * k) + .2 * np.sin(X * k * 3)); y = .115 * f ** 1.4 - .088
    for a, b, p, h in ((5, 3, .3, .007), (9, -4, 1.7, .006), (13, 11, 2.9, .005), (-17, 14, .9, .005), (23, 9, 4.1, .004), (26, -21, 5.2, .004)): y = y + h * np.sin(X * k * a + p) * np.sin(Z * k * b + p * 1.7)
    return y
def ground(sd, n):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform; g = np.linspace(-CS / 2, CS / 2, n); X, Z = np.meshgrid(g, g); Y = soil(X, Z); me = bpy.data.meshes.new('s'); me.from_pydata(np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(), [], [(j * n + i, (j + 1) * n + i, (j + 1) * n + i + 1, j * n + i + 1) for j in range(n - 1) for i in range(n - 1)]); add(me, 'stone', (1, 1, 1), None, 180)
model('co_ground'); ground(3, 41); H_ = lambda x, z: float(soil(np.array(x), np.array(z)))
for i in range(46):
    x, z = u(-1.5, 1.5), u(-1.5, 1.5); s = u(.012, .034) * (1.4 if i % 9 == 0 else 1); ph = u(0, 9); blob(s * u(1, 1.6), s * .75, s * u(.9, 1.4), x, H_(x, z) + s * .25, z, 'plain', mul((.21, .14, .085), u(.6, 1.1)) if i % 6 else mul((.36, .34, .31), u(.6, 1)), 1, TR(0, 0, 0), lambda p: p * (1 + .28 * math.sin(p.x * 5 + ph) * math.sin(p.z * 4 + ph * 2)))
bm = bmesh.new()
for i in range(20): x, z = u(-1.45, 1.45), u(-1.45, 1.45); leaf3(bm, (x, H_(x, z) + .012, z), u(0, 6.28), u(.18, .5), u(.014, .028), .12, .13, 5, u(-1, 1), 0, (1.6, 1.6))
add(bm2me(bm), 'paper2', mul(STRAW[1], .72), None, 60)
for i in range(9): x, z = u(-1.4, 1.4), round(u(-1.9, 1.9)) * .8 + u(-.05, .05); z = max(-1.5, min(1.5, z)); y = H_(x, z); tube([(x, y - .02, z), (x + u(-.02, .02), y + u(.05, .11), z + u(-.02, .02))], .013, .012, 'plain', 6, mul(STRAW[1], .7))
for i in range(2): x, z = u(-1.2, 1.2), u(-1.2, 1.2); ear3((x, H_(x, z) + .03, z), u(0, 6.28), 0)
model('co_groundf'); ground(3, 17)
# ---- things that stand around the field, far away. A fifth of their real size: the game makes them bigger ----
Q5 = .2; GRY = (.52, .50, .46); BRN = (.36, .25, .17); RED = (.34, .12, .08); beam = lambda a, b, r, m='plain', c=BRN, k=5: tube([tuple(q * Q5 for q in a), tuple(q * Q5 for q in b)], r * Q5, r * Q5, m, k, c)
def bx5(w, h, d, x, y, z, c, M=None): bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=(w * Q5, h * Q5, d * Q5), verts=bm.verts); add(bm2me(bm), 'plain', c, (M or Matrix()) @ TR(x * Q5, y * Q5, z * Q5), 30)
def poly5(V, F, c): bm = bmesh.new(); vs = [bm.verts.new(tuple(q * Q5 for q in v)) for v in V]; [bm.faces.new([vs[i] for i in f]) for f in F]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), 'plain', c, None, 30)
model('co_mill'); LG = [(1, 1), (-1, 1), (-1, -1), (1, -1)]; leg = lambda i, y: (LG[i][0] * (1.9 - 1.62 * y / 15), y, LG[i][1] * (1.9 - 1.62 * y / 15))
for i in range(4):
    beam(leg(i, 0), leg(i, 15), .075, 'plain', GRY)
    for k in range(5): y0, y1 = k * 3, k * 3 + 3; j = (i + 1) % 4; beam(leg(i, y1), leg(j, y1), .045, 'plain', GRY, 4); beam(leg(i, y0), leg(j, y1), .03, 'plain', GRY, 4); beam(leg(j, y0), leg(i, y1), .03, 'plain', GRY, 4)
bx5(1.2, .08, 1.2, 0, 14.2, 0, BRN); beam((0, 15, -.5), (0, 15, .9), .13, 'plain', GRY, 6); beam((0, 15, -.5), (0, 15, -2.6), .04, 'plain', GRY, 4); poly5([(0, 14.5, -2.4), (0, 15.5, -2.4), (0, 16.0, -3.9), (0, 14.1, -3.9), (.04, 14.5, -2.4), (.04, 15.5, -2.4), (.04, 16.0, -3.9), (.04, 14.1, -3.9)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (2, 6, 7, 3), (1, 5, 6, 2), (0, 3, 7, 4)], RED)
model('co_vane')
for i in range(14):
    if i in (4, 9): continue
    a = i / 14 * 6.283; c, s = math.cos(a), math.sin(a); t = (-s, c); V = []
    for r, w in ((.75, .16), (2.35, .44)):
        for q in (-1, 1):
            for z in (0, .03): V.append((c * r + t[0] * w * q * .5, s * r + t[1] * w * q * .5, q * w * .22 + z))
    poly5(V, [(0, 2, 6, 4), (1, 5, 7, 3), (0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6)], GRY)
[beam((0, 0, 0), (math.cos(a) * 2.3, math.sin(a) * 2.3, 0), .025, 'plain', GRY, 4) for a in [i / 7 * 6.283 for i in range(7)]]; [ring(R * Q5, .022 * Q5, 0, 0, 0, 'plain', 28, 4, GRY) for R in (.8, 2.0)]; beam((0, 0, -.2), (0, 0, .25), .17, 'plain', GRY, 8)
model('co_barn'); RW, RD2 = 5.2, 7.5
prof = [(-RW, 0), (-RW, 5), (-3.6, 8.2), (0, 10), (3.6, 8.2), (RW, 5), (RW, 0)]; n = len(prof); poly5([(x, y, z) for z in (-RD2, RD2) for x, y in prof], [tuple(range(n))[::-1], tuple(range(n, 2 * n)), (0, n, n + 1, 1), (n - 2, 2 * n - 2, 2 * n - 1, n - 1)], RED)
for (x0, y0), (x1, y1) in zip(prof[1:-2], prof[2:-1]):
    for i in range(12):
        if (i * 7 + int(x0 * 3)) % 11 == 3: continue
        z0 = -RD2 - .4 + i * (2 * RD2 + .8) / 12; z1 = z0 + (2 * RD2 + .8) / 12 - .05; nx, ny = -(y1 - y0), x1 - x0; l = math.hypot(nx, ny); nx, ny = nx / l * .12, ny / l * .12; poly5([(x0, y0, z0), (x1, y1, z0), (x1, y1, z1), (x0, y0, z1), (x0 + nx, y0 + ny, z0), (x1 + nx, y1 + ny, z0), (x1 + nx, y1 + ny, z1), (x0 + nx, y0 + ny, z1)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (3, 2, 6, 7), (0, 3, 7, 4), (1, 5, 6, 2)], (.20, .19, .19))
for x in np.arange(-5, 5.1, .5): bx5(.06, 5 if abs(x) > 3.7 else 7.6, .06, x, 2.5 if abs(x) > 3.7 else 3.8, RD2 + .03, mul(RED, .7))
bx5(3.6, 4, .12, 0, 2, RD2 + .1, mul(RED, .6)); [beam((s * 1.7, .2, RD2 + .22), (-s * 1.7, 3.8, RD2 + .22), .09, 'plain', GRY, 4) for s in (-1, 1)]; bx5(1.5, 1.6, .1, 0, 6.9, RD2 + .1, (.02, .02, .02)); lathe([(1.9 * Q5, 0), (1.9 * Q5, 12 * Q5), (1.75 * Q5, 12.8 * Q5), (1.2 * Q5, 13.6 * Q5), (.01, 14 * Q5)], 7.9 * Q5, 0, 3 * Q5, 'plain', 20, GRY); [ring(1.94 * Q5, .05 * Q5, 0, 0, 0, 'plain', 20, 4, mul(GRY, .7), TR(7.9 * Q5, y * Q5, 3 * Q5, P / 2)) for y in range(1, 12, 2)]
model('co_tank')
for i in range(4): x, z = LG[i]; beam((x * 2.6, 0, z * 2.6), (x * 1.7, 13, z * 1.7), .13, 'plain', GRY, 6); j = (i + 1) % 4; [beam((LG[i][0] * (2.6 - .9 * a / 13), a, LG[i][1] * (2.6 - .9 * a / 13)), (LG[j][0] * (2.6 - .9 * b / 13), b, LG[j][1] * (2.6 - .9 * b / 13)), .04, 'plain', GRY, 4) for a, b in ((0, 6.5), (6.5, 0), (6.5, 13), (13, 6.5), (6.5, 6.5))]
lathe([(.4 * Q5, 11.8 * Q5), (2.0 * Q5, 12.6 * Q5), (2.9 * Q5, 13.6 * Q5), (2.9 * Q5, 17.4 * Q5), (2.95 * Q5, 17.5 * Q5), (1.4 * Q5, 18.9 * Q5), (.01, 19.4 * Q5)], 0, 0, 0, 'plain', 22, mul(GRY, .85)); lathe([(.3 * Q5, 0), (.3 * Q5, 12 * Q5)], 0, 0, 0, 'plain', 8, GRY); ring(3.1 * Q5, .06 * Q5, 0, 0, 0, 'plain', 22, 4, GRY, TR(0, 13.7 * Q5, 0, P / 2))
model('co_pole'); beam((0, 0, 0), (.15, 9.5, 0), .15, 'plain', BRN, 7); beam((-1.3, 8.7, 0), (1.5, 8.8, 0), .08, 'plain', BRN, 5); [beam((x, 8.75, 0), (x, 9.05, 0), .05, 'plain', GRY, 6) for x in (-1.2, -.6, .8, 1.4)]
def tree3(sd):
    global rnd, u
    rnd = random.Random(sd); u = rnd.uniform
    def br(p, d, L, r, n):
        pts = [Vector(p)]; d = Vector(d).normalized()
        for _ in range(4): d = (d + Vector((u(-.28, .28), u(-.10, .22), u(-.28, .28)))).normalized(); pts.append(pts[-1] + d * L / 4)
        tube([tuple(q * Q5) for q in pts], r * Q5, r * .55 * Q5, 'plain', 7 if n > 2 else 4 if n else 3, mul(BRN, .8))
        if n:
            for i in range(3 if n > 1 else 2): q = pts[4 - (i % 3)]; a = u(0, 6.28); br(q, d + Vector((math.cos(a), u(.0, .6), math.sin(a))) * u(.7, 1.1), L * u(.55, .75), r * .52, n - 1)
    br((0, 0, 0), (u(-.1, .1), 1, u(-.1, .1)), 4.2, .38, 4)
model('co_tree'); tree3(5)
model('co_tree2'); tree3(8)
# ---- the way out: grandpa's truck, the gate and the road ----
model('co_truck'); GRN = (.16, .26, .22); CHR = (.62, .60, .56); RST = (.36, .17, .08)
def hull(prof, w, mat, c, z0=0, bev=.05): bm = bmesh.new(); vs = [bm.verts.new((-w / 2, y, z + z0)) for z, y in prof]; f = bm.faces.new(vs); r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, vec=(w, 0, 0), verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, c, None, 38, [('BEVEL', dict(width=bev, segments=3, limit_method='ANGLE'))])
hull([(-2.25, .62), (2.2, .62), (2.2, .74), (-2.25, .74)], .9, 'plain', (.10, .09, .08), 0, .01)
hull([(1.02, .70), (2.16, .70), (2.22, .86), (2.16, 1.20), (1.95, 1.30), (1.02, 1.36)], 1.10, 'plain', GRN, 0, .09)
hull([(-.42, .62), (1.05, .62), (1.05, 1.34), (.78, 1.42), (.50, 1.98), (.36, 2.06), (-.26, 2.06), (-.40, 1.96)], 1.62, 'plain', GRN, 0, .09)
hull([(.60, 1.42), (.82, 1.42), (.56, 1.93), (.50, 1.93)], 1.40, 'glass', (.10, .13, .14), .035, .01); [bx_ for bx_ in ()]
for s in (-1, 1):
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((s * .822, y, z)) for z, y in ((-.26, 1.40), (.66, 1.40), (.44, 1.90), (-.26, 1.90))]); add(bm2me(bm), 'glass', (.08, .10, .11), None, 30)
    for z in (1.55, -1.45): M = TR(s * .80, .40, z, 0, P / 2); lathe([(.20, -.10), (.36, -.105), (.40, -.07), (.40, .07), (.36, .105), (.20, .10)], 0, 0, 0, 'rubber', 26, (.10, .10, .10), M @ TR(0, 0, 0, P / 2)); lathe([(.02, -.05), (.20, -.075), (.215, 0), (.20, .075), (.02, .05)], 0, 0, 0, 'iron', 18, CHR, M @ TR(0, 0, 0, P / 2))
    for z in (1.55, -1.45): ring(.50, .085, 0, 0, 0, 'plain', 14, 8, GRN, TR(s * .80, .40, z, 0, P / 2) @ Matrix.Scale(1.7, 4, (0, 0, 1)), .12, 3.02)
    lathe([(.02, 0), (.115, .0), (.135, .10), (.13, .13), (.02, .10)], 0, 0, 0, 'iron', 18, CHR, TR(s * .62, 1.06, 2.05, P / 2)); lathe([(.001, .0), (.105, .0), (.09, .025), (.001, .035)], 0, 0, 0, 'flame', 18, (1, 1, 1), TR(s * .62, 1.06, 2.165, P / 2)); tube([(s * .82, 1.30, .72), (s * 1.0, 1.42, .80), (s * 1.0, 1.52, .80)], .012, .012, 'iron', 5, CHR); blob(.02, .085, .06, s * 1.0, 1.56, .80, 'mirror', (1, 1, 1), 2)
[bx_ for bx_ in ()]; box(1.86, .12, .10, 0, .58, 2.34, 'iron', .03, CHR); box(1.7, .10, .08, 0, .62, -2.36, 'iron', .02, RST); [box(.80, .018, .03, 0, .82 + i * .062, 2.20, 'iron', .006, CHR) for i in range(6)]
box(1.66, .05, 1.86, 0, .80, -1.38, 'wood', .01, (.8, .7, .6)); [box(.05, .44, 1.86, s * .82, 1.02, -1.38, 'plain', .02, GRN) for s in (-1, 1)]; box(1.68, .44, .05, 0, 1.02, -2.30, 'plain', .02, mul(RST, 1.2)); box(1.68, .50, .05, 0, 1.05, -.47, 'plain', .02, GRN); blob(.42, .20, .32, -.25, .98, -1.5, 'burlap', (.62, .50, .30), 3)
for i in range(16): s = rnd.choice((-1, 1)); blob(.006, u(.03, .10), u(.04, .16), s * .815, u(.72, 1.25), u(-.35, .95), 'plain', mul(RST, u(.6, 1.2)), 1)
model('co_gate'); [tube([(s * 1.28, -.1, 0), (s * 1.27, 1.2, .01), (s * 1.30, 2.62, 0)], .085, .075, 'wood', 8, (.75, .65, .55)) for s in (-1, 1)]; tube([(-1.55, 2.46, 0), (0, 2.50, .02), (1.55, 2.44, 0)], .07, .06, 'wood', 8, (.7, .6, .5))
for i in range(4): y = .32 + i * .30; a0 = Vector((-1.24, y, .02)); a1 = Vector((-1.24 - .75, y - .04, 1.72)); tube([tuple(a0), tuple((a0 + a1) / 2), tuple(a1)], .028, .026, 'wood', 6, (.7, .6, .5))
tube([(-1.24, .32, .02), (-1.99, 1.18, 1.72)], .024, .024, 'wood', 6, (.7, .6, .5)); box(1.10, .30, .03, .15, 2.18, .02, 'wood', .008, (.9, .8, .7), TR(0, 0, 0, 0, 0, -.05)); [tube([(x, 2.46, .02), (x, 2.33, .02)], .006, .006, 'iron', 4) for x in (-.3, .6)]
model('co_road'); g = np.linspace(-4, 4, 41); X, Z = np.meshgrid(g, g); Y = -.02 - .055 * (np.exp(-((X - .8) / .22) ** 2) + np.exp(-((X + .8) / .22) ** 2)) + .02 * np.exp(-(X / .4) ** 2) + .012 * np.sin(X * 7 + 1) * np.sin(Z * 5) + .008 * np.sin(X * 13) * np.sin(Z * 11 + 2) + .05 * np.clip((np.abs(X) - 1.5) / 2, 0, 1); me = bpy.data.meshes.new('s'); me.from_pydata(np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(), [], [(j * 41 + i, (j + 1) * 41 + i, (j + 1) * 41 + i + 1, j * 41 + i + 1) for j in range(40) for i in range(40)]); add(me, 'stone', (1.25, 1.2, 1.1), None, 180)
rnd = random.Random(77); u = rnd.uniform; bm = bmesh.new()
for i in range(900): x = rnd.choice((-1, 1)) * (1.35 + 2.6 * rnd.random() ** 1.4) if i % 7 else u(-.35, .35); z = u(-3.95, 3.95); h = u(.10, .42) * (1 if abs(x) > 1.3 else .4); a = u(0, 6.28); s = Vector((math.cos(a), 0, math.sin(a))) * .009; p = Vector((x, -.04, z)); l = Vector((u(-.12, .12), 0, u(-.12, .12))); m = p + l * .4 + Vector((0, h * .6, 0)); q = [bm.verts.new(p - s), bm.verts.new(p + s), bm.verts.new(m + s * .7), bm.verts.new(m - s * .7), bm.verts.new(p + l + Vector((0, h, 0)))]; bm.faces.new(q[:4]); bm.faces.new((q[3], q[2], q[4]))
add(bm2me(bm), 'paper2', (.34, .33, .20), None, 60)
# ============ THE DEAD TOWN: what is left behind the field ============
W3 = (.40, .37, .33); W4 = (.26, .24, .22); BLK = (.015, .013, .012); GLO = (1.9, .55, .16)
def clad(x0, x1, y0, y1, z, s, c, hole=()):
    """old boards, one by one, some hang, some are gone"""
    n = max(2, int((y1 - y0) / .42)); h = (y1 - y0) / n
    for i in range(n):
        if rnd.random() < .07: continue
        t = u(-.03, .03) if rnd.random() < .8 else u(-.12, .12); xs = [(x0, x1)]
        for a, b, lo, hi in hole:
            if y0 + h * (i + .5) > lo and y0 + h * (i + .5) < hi: xs = [q for p_, r_ in xs for q in ((p_, min(r_, a)), (max(p_, b), r_)) if q[1] - q[0] > .1]
        for a, b in xs: bx5(b - a, h * .94, .10, 0, 0, 0, mul(c, u(.65, 1.15)), TR((a + b) / 2 * Q5, (y0 + h * (i + .5)) * Q5, (z + s * .06) * Q5, 0, 0, t * .35))
def win5(x, y, z, w, h, lit=0):
    bx5(w, h, .06, x, y, z, GLO if lit else BLK); [bx5(.09, h + .2, .14, x + s * w / 2, y, z, W4) for s in (-1, 0, 1)]; bx5(w + .3, .12, .2, x, y - h / 2, z, W4); bx5(w, .07, .14, x, y, z, W4)
    if rnd.random() < .6: bx5(w * 1.5, .28, .06, 0, 0, 0, W3, TR(x * Q5, (y + u(-.3, .3)) * Q5, (z + .12) * Q5, 0, 0, u(-.5, .5)))
model('co_church'); rnd = random.Random(31); u = rnd.uniform
# the long room, with half of its roof fallen in
poly5([(x, y, z) for z in (-9, 4) for x, y in ((-3.6, 0), (-3.6, 5.2), (3.6, 5.2), (3.6, 0))], [(0, 1, 5, 4), (3, 2, 6, 7), (0, 1, 2, 3)], W4)
[clad(-9, 4, .2, 5.1, 0, 1, W3) if 0 else None for _ in (0,)]
for s_ in (-1, 1):
    for i in range(12): y = .3 + i * .42; bx5(.10, .38, 13, s_ * 3.66, y, -2.5, mul(W3, u(.6, 1.1)), TR(0, 0, 0, 0, 0, 0))
    for k in range(3): bx5(.14, 2.6, 1.0, s_ * 3.72, 2.9, -7 + k * 3.6, BLK if k != 1 else GLO)
    for i in range(14):
        z = -9.3 + i * .98
        if s_ > 0 and 3 < i < 8: beam((s_ * 4, 4.9, z), (0, 9.0, z), .07, 'plain', W4, 4); continue
        poly5([(s_ * 4.1, 4.8, z), (s_ * 4.1, 4.8, z + .94), (0, 9.1, z + .94), (0, 9.1, z)], [(0, 1, 2, 3)], mul((.22, .20, .19), u(.6, 1.1)))
clad(-3.6, 3.6, .2, 5.2, 4, 1, W3, ((-1, 1, 0, 3.6), (-2.9, -1.7, 2, 4.4), (1.7, 2.9, 2, 4.4))); poly5([(-3.6, 5.2, 4.05), (3.6, 5.2, 4.05), (0, 8.9, 4.05)], [(0, 1, 2)], mul(W3, .8)); bx5(2, 3.6, .1, 0, 1.8, 3.98, BLK); [win5(s_ * 2.3, 3.2, 4.02, 1.2, 2.4, s_ > 0) for s_ in (-1, 1)]
# the tower leans
LN = TR(0, 0, 0, .012, 0, -.045); T_ = lambda w, h, d, x, y, z, c: bx5(w, h, d, 0, 0, 0, c, LN @ TR(x * Q5, y * Q5, z * Q5))
for i in range(22): T_(2.7, .46, 2.7, 0, 5 + i * .48, 3.6, mul(W3, u(.6, 1.1)))
T_(3.1, .3, 3.1, 0, 15.5, 3.6, W4); [T_(.35, 2.6, .35, a * 1.25, 16.9, 3.6 + b * 1.25, W3) for a in (-1, 1) for b in (-1, 1)]; T_(3.1, .3, 3.1, 0, 18.3, 3.6, W4)
_t = PARTS[CUR]; poly5([(-1.6, 18.4, 2.0), (1.6, 18.4, 2.0), (1.6, 18.4, 5.2), (-1.6, 18.4, 5.2), (.1, 25.5, 3.6)], [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], (.17, .16, .16)); _t[-1][0].transform(LN)
beam((-.9, 26.0, 3.6), (-1.05, 28.6, 3.6), .10, 'plain', BLK, 5); beam((-1.75, 27.6, 3.6), (-.2, 27.9, 3.6), .09, 'plain', BLK, 5)
lathe([(.75 * Q5, 15.9 * Q5), (.62 * Q5, 16.3 * Q5), (.42 * Q5, 17.1 * Q5), (.05 * Q5, 17.4 * Q5)], .7 * Q5, 0, 3.6 * Q5, 'plain', 12, (.12, .10, .08))
[bx5(3 - .4 * i, .22, .5, 0, .33 * i + .1, 5.2 - .45 * i, W4) for i in range(3)]
[me.transform(Matrix.Scale(.68, 4)) for me in {id(q[0]): q[0] for q in PARTS['co_church']}.values()]  # so that the spire can fit in the file (at most 4 high)
model('co_house'); rnd = random.Random(8); u = rnd.uniform
poly5([(x, y, z) for z in (-4, 3) for x, y in ((-4, 0), (-4, 6.4), (4, 6.4), (4, 0))], [(0, 1, 5, 4), (3, 2, 6, 7), (0, 1, 2, 3)], W4)
clad(-4, 4, .2, 6.4, 3, 1, W3, ((-.6, .6, 0, 2.6), (-3, -1.7, 1, 2.8), (1.7, 3, 1, 2.8), (-2.8, -1.6, 4, 5.8), (1.6, 2.8, 4, 5.8)))
bx5(1.2, 2.6, .1, 0, 1.3, 2.98, BLK); [win5(s_ * 2.35, 1.9, 3.02, 1.3, 1.8, 0) for s_ in (-1, 1)]; win5(-2.2, 4.9, 3.02, 1.2, 1.8, 1); win5(2.2, 4.9, 3.02, 1.2, 1.8, 0)
poly5([(-4.4, 6.2, -4.4), (-4.4, 6.2, 3.5), (4.4, 6.2, 3.5), (4.4, 6.2, -4.4), (-.4, 9.6, -4.3), (.2, 8.8, 3.4)], [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (0, 3, 4)], (.19, .18, .17)); bx5(.9, 3.2, .9, 2.1, 9, -1.6, (.24, .13, .10))
poly5([(-4.4, 2.9, 3), (4.4, 2.6, 3), (4.4, 2.1, 5.2), (-4.4, 2.75, 5.2)], [(0, 1, 2, 3)], W4); [bx5(.16, 2.5, .16, x, 1.2, 5, W3, TR(0, 0, 0, 0, 0, x * .006)) for x in (-4.1, -1.4, 1.4, 4)]; bx5(8.8, .2, 2.2, 0, .1, 4.1, W4)
# what the town put up in the rows: a woven ring on a pole, with dolls and rags. It has always kept him in
model('co_ringp'); rnd = random.Random(4); u = rnd.uniform
tube([(0, -.05, 0), (.015, 1.2, .01), (-.01, 2.38, 0)], .034, .024, 'wood', 7, (.42, .34, .26))
RC = Vector((0, 1.92, .03))
for k in range(9):
    f0, r0 = u(0, 6.28), u(.27, .33); tube([tuple(RC + Vector((math.cos(f0 + i / 13 * 6.283) * (r0 + u(-.012, .012)), math.sin(f0 + i / 13 * 6.283) * (r0 + u(-.012, .012)), u(-.022, .022)))) for i in range(14)], .012, .012, 'burlap', 5, mul((.66, .49, .26), u(.7, 1.1)))
for i in range(11): a = i / 11 * 6.283; ring(.040, .009, 0, 0, 0, 'burlap', 8, 5, (.30, .10, .07) if i % 3 == 0 else (.50, .40, .26), TR(RC.x + math.cos(a) * .30, RC.y + math.sin(a) * .30, RC.z, 0, 0, a) @ TR(0, 0, 0, P / 2, 0, 0))
for a in (.5, 1.65, 2.8, 4.1, 5.3): tube([tuple(RC + Vector((math.cos(a) * .30, math.sin(a) * .30, 0))), tuple(RC + Vector((math.cos(a + 2.9) * .30, math.sin(a + 2.9) * .30, .01)))], .008, .008, 'burlap', 5, (.60, .45, .24))
spray(lambda: (math.cos(u(0, 6.28)) * .3, 1.92 + u(-.3, .3), .03), 60, .13, lambda: (u(-1, 1), u(-1, 1), u(-.4, .4)))
for x, l in ((-.21, .34), (.02, .22), (.20, .40)):
    y = 1.92 - math.sqrt(.09 - x * x); tube([(x, y, .04), (x, y - l, .05)], .003, .003, 'burlap', 4, (.4, .32, .2)); b = y - l
    [tube([(x, b, .05), (x + u(-.004, .004), b - .10, .05), (x, b - .22, .05)], .020, .012, 'burlap', 7, (.66, .50, .28)), blob(.026, .032, .026, x, b + .01, .05, 'burlap', (.72, .56, .34), 2), tube([(x - .07, b - .07, .05), (x + .07, b - .07, .05)], .009, .008, 'burlap', 5, (.60, .45, .25)), ring(.022, .006, x, b - .022, .05, 'burlap', 8, 4, (.34, .06, .04))]
for i in range(5): a = u(0, 6.28); poly = bmesh.new(); p0 = RC + Vector((math.cos(a) * .3, math.sin(a) * .3, .02)); w_ = .018; q_ = [[poly.verts.new(p0 + Vector((s_ * w_ * (1 - j * .15) + .02 * math.sin(j + i), -j * .075, .02 * math.sin(j * 1.7 + i)))) for s_ in (-1, 1)] for j in range(5)]; [poly.faces.new((A_[0], A_[1], B_[1], B_[0])) for A_, B_ in zip(q_, q_[1:])]; add(bm2me(poly), 'cloth', (.34, .07, .05), None, 60)
# a black farm cat, sitting, watching the house
model('co_cat'); FUR = (.045, .040, .038); FU2 = (.065, .058, .052)
blob(.072, .088, .098, 0, .088, -.030, 'plain', FUR, 3); blob(.060, .105, .066, 0, .150, .022, 'plain', FUR, 3); blob(.046, .060, .048, 0, .225, .040, 'plain', FUR, 3); blob(.046, .041, .044, 0, .292, .058, 'plain', FU2, 3); blob(.021, .016, .020, 0, .279, .096, 'plain', FU2, 2); blob(.006, .004, .004, 0, .286, .115, 'plain', (.16, .07, .07), 1)
for s_ in (-1, 1):
    blob(.040, .052, .066, s_ * .052, .055, -.020, 'plain', FUR, 2); blob(.019, .012, .034, s_ * .056, .012, .040, 'plain', FU2, 2); tube([(s_ * .028, .150, .050), (s_ * .027, .070, .066), (s_ * .026, .012, .072)], .021, .014, 'plain', 8, FUR); blob(.016, .012, .022, s_ * .026, .012, .082, 'plain', FU2, 2); tube([(s_ * .024, .315, .052), (s_ * .031, .345, .050), (s_ * .034, .366, .048)], .018, .002, 'plain', 6, FUR)
    for j in range(3): tube([(s_ * .014, .278 - j * .003, .104), (s_ * .045, .284 - j * .008, .108), (s_ * .072, .280 - j * .014, .098)], .0006, .0002, 'plain', 3, (.5, .5, .48))
tube([(0, .030, -.115), (.050, .016, -.120), (.092, .013, -.070), (.100, .013, .000), (.082, .014, .060)], .017, .010, 'plain', 8, FUR)
# ============ write the file ============
SRC = open(os.path.join(_h, 'house_models.py')).read(); _e = SRC[SRC.index("def export("):SRC.index("export()\n# ---- preview")]
_e = _e.replace('window.HMODELS=', 'window.HMODELS4=').replace('h_house.js', 'h_corn.js').replace("name in ('wall', 'faces', 'door', 'books')", "False").replace("2.0 if name == 'faces' else 1.35", "1.35")
# a leaf knows where along and across it every point lies, so that veins and brown edges can be drawn on it
_a = "else: u = ((co.z, co.y), (co.x, co.z), (co.x, co.y))[ax]"; assert _a in _e
_e = _e.replace("me.calc_loop_triangles(); allv", "me.calc_loop_triangles(); allv").replace(_a, "elif 'lf' in me.uv_layers: u = tuple(me.uv_layers['lf'].data[li].uv)\n                        " + _a)
exec(_e); export()
print({k: sum(len(q.vertices) - 2 for m in PARTS[k] for q in m[0].polygons) for k in PARTS})
if len(sys.argv) > 2: _s2 = open(os.path.join(_h, 'place_models2.py')).read(); _p = _s2[_s2.index("if len(sys.argv) > 2:"):]; exec(_p)
