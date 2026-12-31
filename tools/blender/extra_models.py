"""New hats and masks (opened with coins), and what the monster can wear on his head. Uses the helpers and exporter of house_models.py.
Hats sit on (0,0,0) = the top of the head; masks on the middle of the eyes, laid on the real face of h_player.js.
usage: python extra_models.py OUTDIR ../../models/h_player.js   ->  OUTDIR/h_extras.js"""
import sys, os, re, json, base64, struct
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = open(os.path.join(HERE, 'house_models.py')).read()
L = SRC.split('\n'); cut = next(i for i, l in enumerate(L) if l.startswith('def F_wall')); ex = next(i for i, l in enumerate(L) if l.startswith('def export():'))
exec(compile('\n'.join(L[:cut]), 'helpers', 'exec'))
_l = lathe; W1 = (1, 1, 1); P_ = math.pi
def ell(prof, sx, sz, mat, t, y=0, n=32, z=0, x=0, rx=0, rz=0): _l([(max(r, .0006), h) for r, h in prof], 0, 0, 0, mat, n, t, TR(x, y, z, rx, 0, rz) @ Matrix.Diagonal((sx, 1, sz, 1)), 60)
def taper(pts, rs, mat, t, n=12, sm=80):
    bm = bmesh.new(); P = [Vector(p) for p in pts]; R = []; u = None
    for i, p in enumerate(P):
        d = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)]).normalized()
        u = (u - d * u.dot(d)).normalized() if u else d.cross(Vector((0, 0, 1)) if abs(d.z) < .8 else Vector((1, 0, 0))).normalized(); v = d.cross(u); r = rs[i]; r = r if isinstance(r, tuple) else (r, r)
        R.append([bm.verts.new(p + u * math.cos(a) * r[0] + v * math.sin(a) * r[1]) for a in [k / n * 2 * P_ for k in range(n)]])
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(R[0]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(bm2me(bm), mat, t, None, sm)
def bez(a, b, c, d, n=12): return [tuple((1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * b[k] + 3 * (1 - t) * t * t * c[k] + t ** 3 * d[k] for k in range(3)) for t in np.linspace(0, 1, n)]

# ---- hats you can open with coins ----
model('w_party')
for i in range(6): ell([(.064 - .0098 * i, -.012 + .026 * i), (.064 - .0098 * (i + 1), -.012 + .026 * (i + 1))], .95, 1.1, 'plain', ((.75, .10, .20), (.95, .80, .20))[i % 2], n=28)
blob(.017, .017, .017, 0, .150, 0, 'wool', (1, 1, 1), 3, None, lambda p: p * (1 + .16 * math.sin(p.x * 23) * math.sin(p.y * 19 + p.z * 21))); tube([(s * .078 * math.sin(a) if 0 else math.sin(a) * .088, -.015 - .20 * (1 - math.cos(a * 1.0)) * 0 - abs(math.sin(a)) * .06, .004) for a in np.linspace(-1.35, 1.35, 13) for s in (1,)], .0014, .0014, 'black', 4)
model('w_chef'); ell([(.092, -.052), (.094, -.050), (.094, .010), (.092, .012)], .92, 1.12, 'cloth', W1)
def puffy(p):
    a = math.atan2(p.x, p.z); r = math.hypot(p.x, p.z); k = 1 + .07 * math.sin(a * 11) * min(1, r * 1.2) * (1 - max(0, p.y) * .7); return Vector((p.x * k, p.y, p.z * k))
blob(.118, .062, .135, 0, .062, 0, 'cloth', W1, 5, None, puffy)
model('w_vik'); ell([(.0935, -.048), (.0955, -.040), (.094, -.010), (.080, .020), (.050, .040), (.0, .047)], .92, 1.12, 'iron', (3.2, 3.2, 3.3)); ell([(.0955, -.050), (.0985, -.048), (.0985, -.026), (.0955, -.024)], .92, 1.12, 'brass', W1)
taper([(0, math.cos(a) * .096 - .049, math.sin(a) * .110) for a in np.linspace(-1.50, 1.50, 19)], [(.008, .0035)] * 19, 'brass', W1, 8)
for s in (-1, 1):
    ell([(.026, 0), (.028, .003), (.025, .018), (.022, .020)], 1, 1, 'brass', W1, y=-.012, x=s * .080, rz=-s * 1.25, n=18)
    taper(bez((s * .088, -.010, 0), (s * .150, .000, .0), (s * .185, .045, .0), (s * .170, .130, .012), 16), [.0205 * (1 - (i / 15) ** 1.6) + .0012 for i in range(16)], 'plain', (.85, .78, .60), 14)
    for i in (0, 1, 2, 3, 4, 5): a = (i / 6 * P_ + .26) ; blob(.0042, .0042, .0042, s * math.sin(a) * .0985 * .92, -.037, math.cos(a) * .0985 * 1.12, 'iron', (3, 3, 3), 2)
def cone(nm, top, pts, r0, mat, t, brim):
    n = len(pts); taper(pts, [(r0 * (1 - i / (n - 1)) ** .85 * (1 + .05 * math.sin(i * 2.1)) + .004,) * 2 for i in range(n)], mat, t, 26)
model('w_wiz'); cone('w', 0, bez((0, -.036, 0), (0, .10, .0), (.01, .19, -.02), (.055, .235, -.085), 16), .093, 'wool', W1, 1); ell([(.080, -.040), (.120, -.036), (.158, -.028), (.162, -.025), (.158, -.023), (.120, -.030), (.080, -.034)], .97, 1.10, 'wool', W1); ell([(.0925, -.034), (.0955, -.032), (.0935, -.012), (.0905, -.010)], .97, 1.04, 'brass', W1)
model('w_santa'); cone('s', 0, bez((0, -.040, 0), (0, .075, .0), (.03, .150, -.02), (.125, .050, -.055), 18), .094, 'wool', W1, 1)
for i in range(30): a = i / 30 * 2 * P_; blob(.0165, .0185, .0165, math.sin(a) * .0895, -.040 + .002 * math.sin(i * 5), math.cos(a) * .104, 'cloth', (1.6, 1.6, 1.6), 2)
blob(.024, .024, .024, .128, .034, -.057, 'cloth', (1.6, 1.6, 1.6), 3, None, lambda p: p * (1 + .10 * math.sin(p.x * 23) * math.sin(p.y * 19 + p.z * 21)))

# ---- masks, laid on the real face ----
def face_of(f):
    s = open(f).read(); b = base64.b64decode(re.search(r'\["player"\]="([A-Za-z0-9+/=]+)"', s).group(1)); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); B = b[28 + n:]
    def acc(i): a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; k = {'SCALAR': 1, 'VEC3': 3}[a['type']]; return np.frombuffer(B, {5123: '<u2', 5125: '<u4', 5126: '<f4'}[a['componentType']], a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k)
    V = []; F = []
    for m in j['meshes']:
        for p in m['primitives']:
            if 'hair' in j['materials'][p['material']]['name']: continue
            o = len(V); V += [Vector(map(float, q)) for q in acc(p['attributes']['POSITION'])]; F += [tuple(int(o + k) for k in t) for t in acc(p['indices']).reshape(-1, 3)]
    return BVHTree.FromPolygons(V, F)
FB = face_of(sys.argv[2]); FO = Vector((0, 1.668, .122))
def onface(x, y, up):
    """the point of the face at (x, y) seen from the front, lifted off the skin"""
    h, n, _i, _d = FB.ray_cast(Vector((x, 1.668 + y, 1)), Vector((0, 0, -1)))
    return h.z - .122 + up if h and h.z > .0 else None
def mask(w, y0, y1, holes, mat, t, up=.007, th=.0035, nx=46, ny=60, shape=None, sm=3):
    X = np.linspace(-w, w, nx); Y = np.linspace(y0, y1, ny); Z = np.full((ny, nx), np.nan)
    for i, y in enumerate(Y):
        for k, x in enumerate(X):
            z = onface(x, y, up); Z[i, k] = z if z is not None else np.nan
    # behind the edge of the face it simply bends back
    for i in range(ny):
        g = np.where(~np.isnan(Z[i]))[0]
        if len(g):
            for k in range(nx):
                if np.isnan(Z[i, k]): q = g[0] if k < g[0] else g[-1]; Z[i, k] = Z[i, q] - abs(X[k] - X[q]) * 1.5
    lo = Z.copy()
    for _ in range(sm): Z[1:-1, 1:-1] = (Z[1:-1, 1:-1] * 2 + Z[:-2, 1:-1] + Z[2:, 1:-1] + Z[1:-1, :-2] + Z[1:-1, 2:]) / 6
    Z = np.maximum(Z, lo - up + .003)                                   # smoother than a face, but never inside it
    bm = bmesh.new(); vs = {}
    ok = lambda x, y: (shape(x, y) if shape else (x / w) ** 2 + ((y - (y0 + y1) / 2) / ((y1 - y0) / 2)) ** 2 < 1) and not any(((x - a) / c) ** 2 + ((y - b) / d) ** 2 < 1 for a, b, c, d in holes)
    for i in range(ny - 1):
        for k in range(nx - 1):
            if not ok((X[k] + X[k + 1]) / 2, (Y[i] + Y[i + 1]) / 2): continue
            f = []
            for a, b in ((i, k), (i, k + 1), (i + 1, k + 1), (i + 1, k)):
                if (a, b) not in vs: vs[a, b] = bm.verts.new((X[b], Y[a], Z[a, b]))
                f.append(vs[a, b])
            bm.faces.new(f)
    # round off the steps along every edge
    for _ in range(8):
        E = {}
        for e in bm.edges:
            if e.is_boundary:
                for a, b in ((e.verts[0], e.verts[1]), (e.verts[1], e.verts[0])): E.setdefault(a, []).append(b)
        N = {v: (v.co * 2 + q[0].co + q[1].co) / 4 for v, q in E.items() if len(q) == 2}
        for v, c in N.items(): v.co = c
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if sum(f.normal.z for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    add(bm2me(bm), mat, t, None, 60, [('SOLIDIFY', dict(thickness=th, offset=1)), ('BEVEL', dict(width=.0009, segments=1))]); return lambda x, y: (lambda z: z if z else -.02)(onface(x, y, up + th))
def strap(y=.012): taper([(s_ * .0755 * 1.0 if 0 else math.sin(a) * .088, y + .02 * math.cos(a), -.105 - math.cos(a) * .110) for a in np.linspace(-1.9 + P_ * 0, 1.9, 25) for s_ in (1,)][::1] if 0 else [(math.sin(a) * .0885, y + .012 * (1 - math.cos(a)), -.112 + math.cos(a) * .104) for a in np.linspace(1.12, 2 * P_ - 1.12, 27)], [(.0016, .006)] * 27, 'black', W1, 6)
def spots(P, on, r, mat, t, dz=.0008):
    for x, y in P: blob(r, r, .0022, x, y, on(x, y) + dz, mat, t, 2)
EH = [(s * .032, -.001, .0175, .0115) for s in (-1, 1)]
model('w_white'); on = mask(.079, -.118, .078, EH, 'plain', (1.35, 1.32, 1.25)); strap()
spots([(x * .016, .036 + .014 * k) for k in range(2) for x in (-2, -1, 0, 1, 2)] + [(x * .013, -.072 - .014 * k) for k in range(3) for x in (-2, -1, 0, 1, 2)], on, .0032, 'black', W1)
for s in (-1, 1): taper([(s * (.050 + .004 * i), -.032 - .013 * i, on(s * (.050 + .004 * i), -.032 - .013 * i) + .0006) for i in range(4)], [(.005, .0012)] * 4, 'plain', (.75, .06, .05), 8)
model('w_skull'); on = mask(.077, -.120, .080, [(s * .033, -.001, .0215, .0185) for s in (-1, 1)] + [(0, -.036, .0085, .013)], 'plain', (1.05, .98, .78), up=.008); strap()
for i in range(9): x = (i - 4) * .0098; taper([(x, -.066, on(x, -.066) + .0012), (x, -.076, on(x, -.076) + .0026), (x, -.0855, on(x, -.0855) + .0012)], [(.0046, .002), (.0046, .0028), (.0042, .002)], 'plain', (1.25, 1.15, .9), 8)
taper([(x, -.0765, on(x, -.0765) + .0024) for x in np.linspace(-.044, .044, 12)], [(.0012, .0012)] * 12, 'black', W1, 6)
for s in (-1, 1): taper([(s * (.012 + .012 * i), .048 + .010 * math.sin(i * 1.7), on(s * (.012 + .012 * i), .048 + .010 * math.sin(i * 1.7)) + .0004) for i in range(4)], [(.0008, .0008)] * 4, 'black', W1, 5)
model('w_rab'); on = mask(.079, -.118, .080, EH, 'cloth', (1.5, 1.42, 1.32)); strap()
for s in (-1, 1):
    b = s < 0; c = bez((s * .034, .062, .004), (s * .050, .130, -.008), (s * .058, .190, -.004), (s * .058, .245, -.012), 14) if b else bez((s * .034, .062, .004), (s * .050, .130, -.008), (s * .062, .210, -.004), (s * .108, .178, .026), 14)
    pr = [(.017 + .010 * math.sin(i / 13 * P_ * .9), .0055) if i < 13 else (.006, .003) for i in range(14)]; taper(c, pr, 'cloth', (1.5, 1.42, 1.32), 14); taper([(x, y, z + .0042) for x, y, z in c[1:12]], [(q[0] * .55, .0035) for q in pr[1:12]], 'cloth', (1.2, .62, .60), 10)
    for k in range(3): taper([(s * .016, -.045 - .006 * k, on(s * .016, -.045 - .006 * k) + .001), (s * .050, -.042 - .010 * k, on(s * .050, -.042 - .010 * k) + .010), (s * .092, -.036 - .014 * k, .014)], [.0008, .0007, .0004], 'black', W1, 5)
blob(.010, .007, .007, 0, -.034, on(0, -.034) + .001, 'plain', (.75, .25, .28), 3); taper([(x, -.062 - .004 * abs(x) / .012, on(x, -.062) + .0006) for x in np.linspace(-.024, .024, 9)], [(.0010, .0010)] * 9, 'black', W1, 5); taper([(0, -.042, on(0, -.042) + .001), (0, -.062, on(0, -.062) + .001)], [.0010, .0010], 'black', W1, 5)
model('w_plag'); on = mask(.078, -.112, .078, [], 'leather', (.34, .24, .17), up=.007); strap(); z0 = on(0, -.032)
taper(bez((0, -.028, z0 - .034), (0, -.024, z0 + .050), (0, -.045, z0 + .110), (0, -.092, z0 + .165), 16), [(.044 * (1 - i / 15) ** .72 + .0035, .040 * (1 - i / 15) ** .72 + .0035) for i in range(16)], 'leather', (.40, .28, .19), 20)
for s in (-1, 1):
    z = on(s * .034, 0); M = TR(s * .034, .0, z + .001, P_ / 2 - .05, s * .34); _l([(.0215, -.004), (.0225, .004), (.0205, .008), (.0170, .008), (.0165, .004)], 0, 0, 0, 'brass', 24, W1, M); _l([(.0006, .0050), (.0168, .0045), (.0168, .002)], 0, 0, 0, 'black', 20, W1, M)
    for i in range(6): t = .10 + i * .13; blob(.0022, .0022, .0022, s * (.044 * (1 - t) ** .72 + .002) * .97, -.028 - .062 * t * t, z0 - .034 + .19 * t, 'brass', W1, 1)

# ---- for his head: (0,0,0) is the top of it ----
BONE = (.55, .47, .35)
model('m_horn')
for s in (-1, 1):
    c = bez((s * .046, -.040, .030), (s * .120, .010, .050), (s * .165, .060, .010), (s * .120, .150, .010), 26); taper(c, [(.0225 * (1 - (i / 25) ** 1.5) + .0012) * (1 + .055 * math.sin(i * 1.75)) for i in range(26)], 'plain', (.34, .27, .21), 16)
model('m_ant')
def branch(a, b, c, d, r0, r1, n=12): p = bez(a, b, c, d, n); taper(p, [(r0 + (r1 - r0) * (i / (n - 1)) ** .8) * (1 + .05 * math.sin(i * 2.7)) for i in range(n)], 'plain', BONE, 10); return p
for s in (-1, 1):
    k = 1 if s < 0 else .92; m = branch((s * .040, -.032, .012), (s * .075, .050, .000), (s * .150 * k, .085, -.020), (s * .155 * k, .200 * k, .010), .0145, .0035, 18)
    for i, d, ln in ((5, (s * .03, .02, .075), 1), (9, (s * .055, .055, .035), 1), (13, (s * -.030, .070, .030), .8)): p = m[i]; branch(p, (p[0] + d[0] * .3, p[1] + d[1] * .1, p[2] + d[2] * .4), (p[0] + d[0] * .8, p[1] + d[1] * .5, p[2] + d[2] * .8), (p[0] + d[0] * ln, p[1] + (d[1] + .02) * ln, p[2] + d[2] * ln), .0085, .0015, 9)
    if s > 0: taper([(m[16][0], m[16][1], m[16][2]), (m[16][0] + .010, m[16][1] - .05, m[16][2] + .004), (m[16][0] + .006, m[16][1] - .10, m[16][2])], [(.004, .0008), (.007, .0008), (.002, .0006)], 'cloth', (.35, .05, .05), 6)
model('m_cand'); ell([(.088, -.034), (.098, -.034), (.099, -.030), (.099, -.018), (.096, -.015), (.088, -.015)], .93, 1.22, 'iron', (2, 1.8, 1.6), n=36)
for i in range(8):
    a = i / 8 * 2 * P_ + .39; x, z = math.sin(a) * .0935 * .93, math.cos(a) * .0935 * 1.22; h = (.058, .040, .070, .048, .066, .036, .060, .050)[i]; _l([(.0105, -.016), (.0105, h - .004), (.0085, h), (.002, h - .002)], x, 0, z, 'wax', 12, W1); _l([(.013, -.018), (.0135, -.014), (.0115, -.010)], x, 0, z, 'iron', 12, (2, 1.8, 1.6))
    for q in range(3): b = q * 2.1 + i; blob(.0032, .010 + .004 * q, .0032, x + math.sin(b) * .0095, h - .014 - .006 * q, z + math.cos(b) * .0095, 'wax', W1, 1)
    _l([(.0008, h - .004), (.0045, h + .005), (.0052, h + .010), (.0028, h + .021), (.0006, h + .030)], x, 0, z, 'flame', 10, W1)

src = '\n'.join(L[ex:]).replace("OUT + '/h_house.js'", "OUT + '/h_extras.js'").replace("'window.HMODELS='", "'window.HMODELS4='").replace(".ray_cast(q0, d2, .45)", ".ray_cast(q0, d2, .12)").replace("hit[3] / .45", "hit[3] / .12").replace("co + nn * .006", "co + nn * .0015")
src = src.replace("c=b(np.array(q['c']) * 255, 'u1')", "c=b(np.array(q['c']) * 255, 'u1')").replace("min(1, (ao * q) ** 1)", "min(1, ao * q)")
src = src[:src.index('# ---- preview scene')]; exec(compile(src, 'export', 'exec'))
# ---- pictures to check them ----
C = dict(wood=(.16, .07, .035), brass=(.5, .35, .12), iron=(.05, .05, .055), black=(.005, .005, .005), wax=(.7, .62, .45), flame=(1, .5, .1), cloth=(.5, .5, .5), plain=(.6, .6, .6), wool=(.35, .35, .45), leather=(.6, .5, .4))
for i, name in enumerate(PARTS):
    M = Matrix.Translation(((i % 6) * .42, -(i // 6) * .46, 0)) @ Matrix.Rotation(-.5, 4, 'Y')
    for me, mat, t in PARTS[name]:
        mt = bpy.data.materials.new(mat); mt.use_nodes = True; p = next(n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value = tuple(min(1, a * b) for a, b in zip(C[mat], t)) + (1,); p.inputs['Roughness'].default_value = .5; p.inputs['Metallic'].default_value = .8 if mat in ('brass', 'iron') else 0
        me.materials.clear(); me.materials.append(mt); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); ob.matrix_world = Matrix.Rotation(P_ / 2, 4, 'X') @ M
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.resolution_x = 1500; sc.render.resolution_y = 860
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.35, .37, .42, 1)
l = bpy.data.lights.new('l', 'SUN'); l.energy = 3; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.rotation_euler = (.8, .35, .3)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.6; cam.location = (1.05, -5, -.05); cam.rotation_euler = (Vector((1.05, 0, -.40)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = OUT + '/extras.png'; bpy.ops.render.render(write_still=True)
