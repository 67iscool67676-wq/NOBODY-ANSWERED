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
# ============ write the file ============
SRC = open(os.path.join(_h, 'house_models.py')).read(); _e = SRC[SRC.index("def export("):SRC.index("export()\n# ---- preview")]
_e = _e.replace('window.HMODELS=', 'window.HMODELS4=').replace('h_house.js', 'h_corn.js').replace("name in ('wall', 'faces', 'door', 'books')", "False").replace("2.0 if name == 'faces' else 1.35", "1.35")
exec(_e); export()
print({k: sum(len(q.vertices) - 2 for m in PARTS[k] for q in m[0].polygons) for k in PARTS})
if len(sys.argv) > 2: _p = _s[_s.index("if len(sys.argv) > 2:"):]; exec(_p)
