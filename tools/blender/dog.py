"""The dog: sculpted from soft shapes, thinned out in Blender, with bones, skin weights and fur lengths.
Game space: metres, Y up, Z forward.   usage: python dog.py OUTDIR  ->  OUTDIR/h_dog.js"""
import sys, os, json, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, bpy
from skimage.measure import marching_cubes
from common import fbm, noise, ss, mix
OUT = sys.argv[1]; H = .005; A = lambda *p: np.array(p, float)
J = dict(hip=A(0, .49, -.25), chest=A(0, .48, .08), neck=A(0, .545, .25), head=A(0, .705, .405), jaw=A(0, .698, .455), t0=A(0, .535, -.355), t1=A(0, .465, -.475), t2=A(0, .365, -.555))
for s, n in ((-1, 'l'), (1, 'r')):
    J.update({'ear' + n: A(s * .040, .765, .420), 'f0' + n: A(s * .070, .455, .175), 'f1' + n: A(s * .078, .305, .110), 'f2' + n: A(s * .074, .120, .140), 'f3' + n: A(s * .074, .030, .160),
              'h0' + n: A(s * .066, .470, -.255), 'h1' + n: A(s * .080, .300, -.175), 'h2' + n: A(s * .074, .150, -.330), 'h3' + n: A(s * .074, .030, -.292)})
HO = A(0, -.048, -.036); JH = J['head'] + HO   # the head sits lower and closer than it was sculpted
PAR = dict(hip=None, chest='hip', neck='chest', head='neck', jaw='head', earl='head', earr='head', t0='hip', t1='t0', t2='t1')
for n in 'lr': PAR.update({'f0' + n: 'chest', 'f1' + n: 'f0' + n, 'f2' + n: 'f1' + n, 'f3' + n: 'f2' + n, 'h0' + n: 'hip', 'h1' + n: 'h0' + n, 'h2' + n: 'h1' + n, 'h3' + n: 'h2' + n})
BN = list(PAR); BI = {n: i for i, n in enumerate(BN)}
x = np.arange(-.20, .2001, H); y = np.arange(-.012, .93, H); z = np.arange(-.68, .70, H)
G = np.stack(np.meshgrid(x, y, z, indexing='ij'), -1).astype(np.float32)
def cap(p, a, b, ra, rb, fx=1.):
    ab = b - a; q = (p - a) * (fx, 1, 1); ab = ab * (fx, 1, 1); t = np.clip((q @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(q - t[..., None] * ab, axis=-1) - (ra + (rb - ra) * t)
def elp(p, c, r, tilt=0):
    q = p - c
    if tilt: k, s = np.cos(tilt), np.sin(tilt); q = np.stack([q[..., 0], q[..., 1] * k + q[..., 2] * s, q[..., 2] * k - q[..., 1] * s], -1)
    r = np.asarray(r); k0 = np.linalg.norm(q / r, axis=-1); k1 = np.linalg.norm(q / r ** 2, axis=-1); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
def sm(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * .25
def cut(a, b, k): return -sm(-a, b, k)
def leg(p, s, f):
    n = 'r' if s > 0 else 'l'; j = [J[f + str(i) + n] for i in range(4)]
    if f == 'f':
        d = cap(p, j[0] + A(-s * .016, .045, -.030), j[0], .052, .058); d = sm(d, cap(p, j[0], j[1], .054, .036), .04); d = sm(d, cap(p, j[1], j[2], .0355, .0205), .03); d = sm(d, elp(p, j[1] + A(0, -.035, .004), (.030, .055, .034)), .03); d = sm(d, cap(p, j[2], j[3] + A(0, .012, 0), .0215, .0205), .015)
    else:
        d = cap(p, j[0], j[1], .078, .050, 1.25); d = sm(d, elp(p, j[0] + A(0, -.05, -.030), (.056, .105, .072)), .05); d = sm(d, cap(p, j[1], j[2], .047, .0205), .04); d = sm(d, cap(p, j[1] + (j[2] - j[1]) * .5 + A(0, 0, -.018), j[2] + A(0, .012, -.012), .022, .010), .02); d = sm(d, cap(p, j[2], j[3] + A(0, .012, -.004), .0205, .0195), .014)
    c = j[3]; d = sm(d, elp(p, c + A(0, -.006, .010), (.031, .0235, .040)), .018)
    for i in range(4): u = (i - 1.5) / 1.5; d = sm(d, elp(p, c + A(u * .0185, -.0105, .040 - abs(u) * .010), (.0105, .0150, .0210)), .005)
    return d
def body(p):
    d = elp(p, A(0, .450, .130), (.100, .138, .185)); d = sm(d, elp(p, A(0, .395, .165), (.062, .085, .110)), .06); d = sm(d, elp(p, A(0, .485, -.065), (.081, .088, .215)), .08); d = sm(d, elp(p, A(0, .495, -.245), (.082, .092, .125)), .06); d = sm(d, cap(p, A(0, .560, .10), A(0, .555, -.25), .036, .042), .05)
    d = sm(d, cap(p, A(0, .505, .205), JH + A(0, -.006, -.004), .098, .070), .07); d = sm(d, elp(p, A(0, .475, .255), (.068, .100, .070)), .06)
    for s in (-1, 1): d = sm(d, leg(p, s, 'f'), .035); d = sm(d, leg(p, s, 'h'), .035)
    d = sm(d, cap(p, J['t0'] + A(0, .0, .03), J['t1'], .030, .036), .03); d = sm(d, cap(p, J['t1'], J['t2'], .036, .034), .02); d = sm(d, cap(p, J['t2'], A(0, .285, -.590), .034, .010), .02)
    return d
def headf(p):
    d = elp(p, A(0, .730, .432), (.066, .060, .080)); d = sm(d, elp(p, A(0, .700, .455), (.060, .044, .060)), .03)
    m = cap(p, A(0, .706, .480), A(0, .700, .592), .0385, .0275); d = sm(d, m, .035); d = sm(d, elp(p, A(0, .7125, .606), (.0215, .0165, .0170)), .008)
    for s in (-1, 1): d = sm(d, elp(p, A(s * .030, .7565, .482), (.017, .009, .020)), .016); d = cut(d, elp(p, A(s * .0365, .7395, .5065), (.0135, .0100, .0140)), .008); d = cut(d, elp(p, A(s * .0115, .7125, .6205), (.0050, .0042, .0075)), .003)
    lip = p[..., 1] - (.6885 + (p[..., 2] - .50) * .02); front = p[..., 2] - .470; hw = np.interp(p[..., 2], [.47, .592, .612], [.0262, .0205, .010])
    d = cut(d, np.maximum(np.maximum(lip, -front), np.maximum(np.abs(p[..., 0]) - hw, p[..., 2] - .607)), .004)                                    # flat roof of the mouth
    for s in (-1, 1):
        b, t = J['earr' if s > 0 else 'earl'] + A(0, .006, 0), A(s * .062, .872, .408); u = np.clip((p[..., 1] - b[1]) / (t[1] - b[1]), 0, 1)[..., None]; c = b + (t - b) * u + A(0, 0, .012) * (u * (1 - u) * 4); q = p - c; w = .034 * np.sqrt(np.clip(1 - u[..., 0] ** 2.2, 0, 1)) + .003
        yaw = s * .55; X = q[..., 0] * np.cos(yaw) - q[..., 2] * np.sin(yaw); Z = q[..., 2] * np.cos(yaw) + q[..., 0] * np.sin(yaw); Z = Z + X * X * 9 - .010
        e = (np.sqrt((X / w) ** 2 + (Z / .0085) ** 2) - 1) * .0085; e = np.maximum(e, np.maximum(b[1] - .02 - p[..., 1], p[..., 1] - t[1])); d = sm(d, e, .014)
    for s in (-1, 1): d = np.minimum(d, cap(p, A(s * .0150, .690, .598), A(s * .0155, .6715, .601), .0036, .0008))
    for s in (-1, 1):
        for i in range(5): d = np.minimum(d, cap(p, A(s * (.0172 + .0014 * i), .690, .582 - i * .017), A(s * (.0174 + .0014 * i), .6810, .582 - i * .017), .0036, .0011))
    return d
def jawf(p):
    d = cap(p, A(0, .670, .450), A(0, .670, .578), .0245, .0150); d = sm(d, cap(p, A(-.006, .670, .578), A(.006, .670, .578), .0145, .0145), .006); d = cut(d, -(p[..., 1] - .6795), .003)
    d = np.minimum(d, elp(p, A(0, .6790, .530), (.0120, .0050, .050)))
    for s in (-1, 1): d = np.minimum(d, cap(p, A(s * .0095, .676, .588), A(s * .0100, .6895, .591), .0034, .0008))
    return d
def part(f, box):
    lo = [np.searchsorted(a, b[0]) for a, b in zip((x, y, z), box)]; hi = [np.searchsorted(a, b[1]) for a, b in zip((x, y, z), box)]; h = H
    if f is not body:
        h = .0026; g = [np.arange(b[0], b[1], h) for b in box]; P = np.stack(np.meshgrid(*g, indexing='ij'), -1).astype(np.float32); o = A(*[b[0] for b in box])
    else: P = G; o = A(x[0], y[0], z[0])
    V, F, _, _ = marching_cubes(f(P), 0, spacing=(h, h, h)); return V + o, F[:, ::-1]
def thin(V, F, n):
    me = bpy.data.meshes.new('d'); me.from_pydata(V.tolist(), [], F.tolist()); ob = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(ob)
    s = ob.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = 2
    m = ob.modifiers.new('m', 'DECIMATE'); m.ratio = min(1, n / len(F)); dg = bpy.context.evaluated_depsgraph_get(); q = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); q.calc_loop_triangles(); return np.array([v.co[:] for v in q.vertices]), np.array([t.vertices[:] for t in q.loop_triangles])
bpy.ops.wm.read_factory_settings(use_empty=True)
VB, FB = thin(*part(body, None or ((-.2, .2), (-.02, .93), (-.68, .7))), 9000); VH, FH = thin(*part(headf, ((-.11, .11), (.62, .89), (.32, .64))), 7000); VJ, FJ = thin(*part(jawf, ((-.05, .05), (.63, .71), (.41, .61))), 1500)
V = np.concatenate([VB, VH, VJ]); F = np.concatenate([FB, FH + len(VB), FJ + len(VB) + len(VH)]); grp = np.r_[np.zeros(len(VB), int), np.ones(len(VH), int), np.full(len(VJ), 2)]
e1 = V[F[:, 1]] - V[F[:, 0]]; e2 = V[F[:, 2]] - V[F[:, 0]]; fn = np.cross(e1, e2); vol = np.einsum('ij,ij->i', V[F[:, 0]], fn).sum() / 6
if vol < 0: F = F[:, ::-1]; fn = -fn
N = np.zeros_like(V)
for k in range(3): np.add.at(N, F[:, k], fn)
N /= np.linalg.norm(N, axis=1)[:, None] + 1e-9
# ---- weights ----
SEG = dict(hip=(J['hip'] + A(0, 0, -.08), A(0, .49, -.10)), chest=(A(0, .48, .00), A(0, .48, .20)), neck=(J['neck'], JH), head=(JH, A(0, .72, .55) + HO), t0=(J['t0'], J['t1']), t1=(J['t1'], J['t2']), t2=(J['t2'], A(0, .285, -.59)))
RAD = dict(hip=.085, chest=.115, neck=.075, head=.06, t0=.03, t1=.036, t2=.03)
for n in 'lr':
    for f, r in (('f', (.05, .033, .02, .02)), ('h', (.062, .036, .02, .02))):
        for i in range(4): b = J[f + str(i) + n]; e = J[f + str(i + 1) + n] if i < 3 else b + A(0, -.01, .04); SEG[f + str(i) + n] = (b, e); RAD[f + str(i) + n] = r[i]
Wt = np.zeros((len(V), len(BN)))
for n, (a, b) in SEG.items():
    d = np.maximum(cap(V, a, b, 0, 0) - RAD[n] * .75, .001)
    if n[0] in 'fh' and len(n) == 3: d = d + np.maximum(0, -V[:, 0] * (1 if n[-1] == 'r' else -1) + .012) * 6
    Wt[:, BI[n]] = np.exp(-d / (.018 if n not in ('hip', 'chest') else .032))
h0 = ss(.30, .40, V[:, 1])
for n in 'lr':
    for f in 'fh': Wt[:, BI[f + '0' + n]] *= .15 + .85 * (1 - ss(.42, .50, V[:, 1])); Wt[:, BI[f + '3' + n]] *= V[:, 1] < .075
g = grp == 1; Wt[g] = 0; Wt[g, BI['head']] = 1
for n, s in (('earl', -1), ('earr', 1)): k = g & (V[:, 0] * s > 0); w = ss(.775, .800, V[k, 1]) * (np.abs(V[k, 0]) > .012) * (V[k, 2] < .46); Wt[k, BI[n]] = w; Wt[k, BI['head']] = 1 - w
g = grp == 2; Wt[g] = 0; Wt[g, BI['jaw']] = 1
# smooth the weights over the surface, so nothing folds sharply
E = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); Wt /= Wt.sum(1)[:, None]
for _ in range(5):
    a = np.zeros_like(Wt); c = np.zeros(len(V)); np.add.at(a, E[:, 0], Wt[E[:, 1]]); np.add.at(c, E[:, 0], 1); q = a / np.maximum(c, 1)[:, None]; k = grp == 0; Wt[k] = Wt[k] * .5 + q[k] * .5
I4 = np.argsort(-Wt, 1)[:, :4]; W4 = np.take_along_axis(Wt, I4, 1); W4 /= W4.sum(1)[:, None]
# ---- colour (black saddle, tan legs) and fur length ----
X, Y, Z = V.T; n1 = fbm(V * 9); n2 = fbm(V * 40, 3); tan = A(.235, .115, .042); blk = A(.012, .009, .007); crm = A(.36, .22, .11)
C = np.tile(tan, (len(V), 1)); C = mix(C, crm, ss(.0, .6, -N[:, 1] * .8 + (Y < .46) * .15 + n1 * .5) * (Y > .2) * .7)
sad = ss(-.03, .035, (Y - (.475 + .02 * np.sin(Z * 13))) + n1 * .05) * (1 - ss(.27, .36, Z)); sad = np.maximum(sad, ss(-.02, .03, (Y - .585 - (Z - .30) * .55) + n1 * .04) * ss(.24, .30, Z) * (1 - ss(.37, .45, Z))); C = mix(C, blk, np.clip(sad, 0, 1) * .93); C = mix(C, blk, ss(-.42, -.50, Z) * .75)
hd = grp == 1; C[hd] = mix(tan[None], blk, np.clip(ss(.500, .560, Z[hd]) * .92 + ss(.765, .80, Y[hd]) * .85 + ss(.026, .0, np.abs(X[hd])) * ss(.735, .755, Y[hd]) * .7, 0, 1) * (.92 + .1 * n1[hd]))
ex = np.min([np.linalg.norm(V - A(s * .0365, .7395, .5085), axis=1) for s in (-1, 1)], 0); C[hd] = mix(C[hd], blk, (1 - ss(.012, .021, ex[hd])))
ei = hd & (Y > .785) & (N[:, 2] > .35); C[ei] = mix(C[ei], A(.20, .10, .075), .7)
nose = hd & (Z > .601); C[nose] = A(.006, .005, .005)
C *= (1 + .35 * n2)[:, None]; C *= np.clip(.55 + .45 * ss(-.9, .3, N[:, 1]), .55, 1)[:, None]
roof = hd & (N[:, 1] < -.8) & (Y < .6925) & (Z > .475) & (np.abs(X) < .032); C[roof] = A(.13, .030, .030)
tooth = hd & (Y < .6872) & (Z > .50) & (np.abs(X) < np.interp(Z, [.47, .592, .612], [.0262, .0205, .012]) - .0014) & (Z < .6055); C[tooth] = A(.55, .50, .38)
jw = grp == 2; C[jw] = mix(blk[None], tan, .25); t = jw & (Y > .6765) & (np.abs(X) < .0130); C[t] = A(.26, .055, .055); t = jw & (Y > .6812) & (Z > .583); C[t] = A(.55, .50, .38)
paw = Y < .012; C[paw] = blk * 1.4
FL = np.full(len(V), .010); FL = np.where(Y > .40, .017, FL); FL = np.maximum(FL, .030 * ss(.20, .30, Z) * (1 - ss(.38, .42, Z)) * (Y > .40)); FL = np.maximum(FL, .030 * ss(-.38, -.48, Z)); FL = np.maximum(FL, .022 * ss(-.20, -.30, Z) * (N[:, 2] < -.2) * (Y > .33)); FL = np.where(Y < .10, .005, FL)
FL[hd] = np.where(Z[hd] > .50, .0025, .008); FL[hd & (Y > .785)] = .005; FL[hd & (Z < .40)] = .016; FL[nose | roof | tooth | jw | paw | (hd & (ex < .016))] = 0; FL = np.clip(FL, 0, .031)
# soft shade where parts meet
V[grp > 0] += HO
for k in ('head', 'jaw', 'earl', 'earr'): J[k] = J[k] + HO
b = lambda a, ty: base64.b64encode(np.asarray(a).astype(ty).tobytes()).decode()
D = dict(p=b(np.round(V * 20000), '<i2'), n=b(np.round(N * 127), 'i1'), c=b(np.clip(np.sqrt(np.clip(C, 0, 1)), 0, 1) * 255, 'u1'), f=b(FL / .032 * 255, 'u1'), i=b(F.ravel(), '<u2'), si=b(I4, 'u1'), sw=b(np.round(W4 * 255), 'u1'), bones=[[n, PAR[n], [round(float(q), 4) for q in J[n]]] for n in BN])
open(OUT + '/h_dog.js', 'w').write('window.HDOG=' + json.dumps(D, separators=(',', ':')) + ';'); print('verts', len(V), 'tris', len(F), 'size', V.min(0).round(3), V.max(0).round(3))
# ---- picture ----
me = bpy.data.meshes.new('dog'); me.from_pydata([(a, -c, b_) for a, b_, c in V], [], F.tolist()); at = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); at.data.foreach_set('color', np.c_[np.clip(C * 2.2, 0, 1), np.ones(len(V))].ravel().astype(np.float32)); me.shade_smooth(); ob = bpy.data.objects.new('dog', me); sc = bpy.context.scene
for o in list(sc.collection.objects): sc.collection.objects.unlink(o)
sc.collection.objects.link(ob); mt = bpy.data.materials.new('m'); mt.use_nodes = True; nt = mt.node_tree; q = nt.nodes.new('ShaderNodeVertexColor'); q.layer_name = 'c'; pr = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); nt.links.new(q.outputs['Color'], pr.inputs['Base Color']); pr.inputs['Roughness'].default_value = .7; me.materials.append(mt)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.resolution_x = 760; sc.render.resolution_y = 560; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[0].default_value = (.5, .52, .56, 1)
l = bpy.data.lights.new('l', 'SUN'); l.energy = 3; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.rotation_euler = (.8, .35, .3); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50
from mathutils import Vector
for i, (p, tg) in enumerate((((2.4, .2, .7), (0, .03, .45)), ((1.3, -1.9, .95), (0, -.05, .46)), ((.42, -1.25, .85), (0, -.43, .65)))):
    cam.location = p; cam.rotation_euler = (Vector(tg) - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = OUT + f'/dog{i}.png'; bpy.ops.render.render(write_still=True)
