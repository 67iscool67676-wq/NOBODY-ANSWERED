"""Sculpts the monster in Blender: The Long One. Far too tall for the house, a neck twice too long that loops over
and lets the head hang upside down, hands like roots, not one hair. An original design, made from nothing but code.
   python longone.py <out folder>      -> longone.blend, longone.glb, h_longone.js"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
from skimage.measure import marching_cubes
from PIL import ImageFilter
OUT = sys.argv[1]; SIZE = 2048; RES = .0052
rs = np.random.RandomState(5); rr = lambda a, b: rs.uniform(a, b); A = lambda *p: np.array(p, float)
# joints, in the game's units (one unit is 1.35 m). It is modelled standing bolt upright; the game folds it up.
DY = .70                                                                                          # how much longer than any neck should be
HIP, CHE, NB, NT = A(0, 1.24, 0), A(0, 1.46, -.01), A(0, 1.84, -.02), A(0, 2.60 + DY, -.052); HP = A(0, 2.70 + DY, .04); NN_ = 10
J = {'hip': HIP, 'chest': CHE, 'head': HP, 'jaw': HP + A(0, -.055, .0)}; PAR = {'hip': None, 'chest': 'hip', 'jaw': 'head'}
for i in range(NN_): J[f'n{i}'] = NB + (NT - NB) * i / NN_; PAR[f'n{i}'] = f'n{i-1}' if i else 'chest'
PAR['head'] = f'n{NN_-1}'
SH, EL, WR, KN = lambda s: A(s * .236, 1.765, -.01), lambda s: A(s * .330, 1.150, -.03), lambda s: A(s * .356, .480, .0), lambda s: A(s * .358, .352, .008)
LH, LK, LA = lambda s: A(s * .092, 1.200, .0), lambda s: A(s * .112, .630, .03), lambda s: A(s * .118, .050, -.01)
for i, s in enumerate((-1, 1)):
    for n, f, p in (('a%d', SH, 'chest'), ('a%de', EL, 'a%d'), ('a%dh', WR, 'a%de'), ('a%df', KN, 'a%dh'), ('l%d', LH, 'hip'), ('l%de', LK, 'l%d'), ('l%dh', LA, 'l%de')): J[n % i] = f(s); PAR[n % i] = p % i if '%' in p else p
J['bell'] = A(0, 1.800, .082); PAR['bell'] = 'chest'; EY = lambda s: A(s * .0370, .0185, .0655); ER = lambda s: .0205 if s < 0 else .0180
for i, s in enumerate((-1, 1)): J[f'e{i}'] = HP + EY(s); PAR[f'e{i}'] = 'head'
# every finger joint, the toes, both sides of the ribcage, shoulder blades, collarbones, the belly, the big muscles, brows and cheeks move by themselves
lerp = lambda a, b, t: a + (b - a) * t
def finger(s, f):
    kn = KN(s); x = (f - 1.5) * .0250; c0 = kn + A(x * 1.2, .006 - abs(f - 1.4) * .008, .002); L = (.90, 1.08, 1.0, .82)[f]; d = A(x * 9.0 + s * .20, -1, .06); d /= np.linalg.norm(d); rf = np.random.RandomState(70 + f + (9 if s > 0 else 0)); w1 = A(rf.uniform(-.10, .10), 0, rf.uniform(-.06, .06))
    c1 = c0 + d * .200 * L; c2 = c1 + (d + A(-x * 4, 0, .10) + w1) * .172 * L; c3 = c2 + (d + A(-x * 7, 0, .24) - w1) * .112 * L; return c0, c1, c2, c3
def thumb(s): w, kn = WR(s), KN(s); t0 = lerp(w, kn, .30) + A(-s * .036, 0, .006); t1 = t0 + A(-s * .046, -.085, .066); t2 = t1 + A(-s * .004, -.100, .062); return t0, t1, t2, t2 + A(.006, -.070, .012)
def jn(n, p_, q): J[n] = A(*q); PAR[n] = p_
jn('bly', 'hip', (0, 1.38, -.02))
for i, s in enumerate((-1, 1)):
    for f in range(5):
        q = finger(s, f) if f < 4 else thumb(s)
        for m_, b_ in enumerate('abc'): jn(f'g{i}{f}{b_}', f'a{i}h' if m_ == 0 else f'g{i}{f}{"abc"[m_ - 1]}', q[m_])
    jn(f'rb{i}', 'chest', (s * .012, 1.640, -.070)); jn(f'sc{i}', 'chest', (s * .060, 1.760, -.075)); jn(f'cl{i}', 'chest', (s * .018, 1.800, .046))
    jn(f'mb{i}', f'a{i}', lerp(SH(s), EL(s), .42) + A(0, 0, .010)); jn(f'mt{i}', f'a{i}', lerp(SH(s), EL(s), .40) + A(0, 0, -.016)); jn(f'mf{i}', f'a{i}e', lerp(EL(s), WR(s), .20)); jn(f'mq{i}', f'l{i}', lerp(LH(s), LK(s), .26) + A(0, 0, .016)); jn(f'mc{i}', f'l{i}e', lerp(LK(s), LA(s), .22) + A(0, 0, -.014))
    jn(f'to{i}', f'l{i}h', LA(s) + A(s * .004, -.028, .108)); jn(f'bw{i}', 'head', HP + A(s * .036, .062, .080)); jn(f'ck{i}', 'head', HP + A(s * .060, -.020, .066))
BONES = list(J); P = []
def cap(a, b, ra, rb, bone, k=.02, op='+'): P.append(('c', (A(*a), A(*b), ra, rb), bone, k, op))
def ell(c, r, bone, k=.03, op='+'): P.append(('e', (A(*c), A(*r)), bone, k, op))
def path(pts, rad, bone, k=.02, op='+'):
    n = len(pts) - 1
    for i in range(n): cap(pts[i], pts[i + 1], rad(i / n), rad((i + 1) / n), bone, k, op)
nb = lambda y: f'n{int(np.clip((y - NB[1]) / (NT[1] - NB[1]) * NN_, 0, NN_ - 1))}'
spz = lambda y: -.035 - .050 * np.exp(-((y - 1.70) / .16) ** 2) + .022 * np.exp(-((y - 1.38) / .10) ** 2)
# ---- hips: a bony cradle ----
ell(HIP + A(0, .0, -.010), (.088, .062, .060), 'hip', .05)
for s in (-1, 1):
    ell((s * .070, 1.275, .004), (.052, .080, .058), 'hip', .05); ell((s * .062, 1.215, -.046), (.056, .070, .050), 'hip', .03); ell((s * .100, 1.195, -.006), (.046, .064, .052), 'hip', .04); ell((s * .078, 1.390, -.004), (.040, .090, .050), 'bly', .04)
ell((0, 1.36, -.012), (.074, .118, .048), 'bly', .06)                                            # a waist you could close your hands round
# ---- ribcage: long, narrow, every rib showing through the skin ----
ell((0, 1.655, -.012), (.142, .215, .092), 'chest', .05); ell((0, 1.775, -.020), (.190, .070, .076), 'chest', .05); ell((0, 1.520, -.006), (.112, .130, .078), 'chest', .05)
for s in (-1, 1):
    ell((s * .088, 1.610, .010), (.056, .150, .074), 'rb%d' % (s > 0), .035)                                    # the side of the chest: it still opens when he breathes in
    cap((s * .018, 1.800, .046), (s * .224, 1.812, .002), .016, .018, 'cl%d' % (s > 0), .035)               # collarbones
    sc = 'sc%d' % (s > 0); ell((s * .092, 1.735, -.066), (.066, .080, .040), sc, .035)
    ell((s * .230, 1.782, -.010), (.046, .044, .044), 'cl%d' % (s > 0), .03)
def cl(i): return 'cl%d' % i
for i, s in enumerate((-1, 1)):
    sc = f'sc{i}'
    ell((s * .086, 1.722, .052), (.084, .066, .044), cl(i), .014); ell((s * .142, 1.758, .040), (.066, .046, .042), cl(i), .018)      # chest muscle, cut by a deep line down the middle
    ell((s * .092, 1.826, -.036), (.098, .050, .050), sc, .03); cap((s * .040, 1.925, -.036), (s * .190, 1.822, -.022), .036, .034, sc, .03)   # traps
    ell((s * .146, 1.665, -.040), (.056, .140, .066), sc, .030); ell((s * .078, 1.690, -.086), (.068, .105, .040), sc, .020)                  # the back opens like a hood
    for j in range(4): ell((s * (.118 - .006 * j), 1.600 - .034 * j, .038 - .004 * j), (.028, .016, .032), f'rb{i}', .010)                  # the small teeth of muscle over the ribs
    for j in range(3): ell((s * .030, 1.505 - .054 * j, .052 - .006 * j), (.028, .025, .022), 'bly' if j else 'chest', .012)                # what is left of a belly
path([(0, y, spz(y) - .008) for y in np.linspace(1.22, 1.84, 12)], lambda t: .030, 'chest', .04)
# ---- the neck: windpipe, cords and seventeen bones ----
nc = lambda t: NB + (NT - NB) * t + A(0, 0, -.012 * np.sin(t * np.pi)); nr = lambda t: .046 + .026 * np.exp(-(t / .10) ** 2) - .012 * np.sin(min(1, t * 1.05) * np.pi) ** .8 + .010 * max(0, t - .85) / .15
for i in range(46): a, b = nc(i / 46), nc((i + 1) / 46); cap(a, b, nr(i / 46) * .80, nr((i + 1) / 46) * .80, nb(a[1] + .005), .03)
for i in range(20): t = (i + .5) / 20; c = nc(t); r_ = nr(t); ell(c + A(0, 0, -r_ * .35), (r_ * .92, .058, r_ * .80), nb(c[1]), .03)   # thick, smooth, all muscle
for s in (-1, 1):
    for x0, z0, x1, z1, r in ((.070, .040, .024, .022, .0150), (.120, -.020, .036, -.012, .0165), (.030, .050, .012, .036, .0110), (.080, -.056, .024, -.036, .0160)):
        q = [A(s * (x0 + (x1 - x0) * ss(0, .22, np.array(t)) + .004 * np.sin(t * 9)), 1.800 + (.82 + DY) * t, z0 + (z1 - z0) * t - .010 * np.sin(t * np.pi) - .052 * t) for t in np.linspace(0, 1, 28)]
        for a, b in zip(q, q[1:]): cap(a, b, r, r, nb((a[1] + b[1]) / 2) if a[1] > NB[1] else 'chest', .016)
ell((0, 1.835, -.010), (.066, .040, .046), 'chest', .05)
# ---- head: long, hairless, skin over holes ----
H = lambda x, y, z: HP + A(x, y, z)
def he(c, r, bone='head', k=.02, op='+'): ell(H(*c), r, bone, k, op)
def hc(a, b, ra, rb, bone='head', k=.012, op='+'): cap(H(*a), H(*b), ra, rb, bone, k, op)
MC, MW = -.128, .046                                                                               # the mouth: an upright hole
mU = lambda x: MC + .072 * np.sqrt(np.clip(1 - (x / MW) ** 2, 0, 1)); mL = lambda x: MC - .098 * np.sqrt(np.clip(1 - (x / MW) ** 2, 0, 1)); zF = lambda x, y: .112 - 7.5 * x * x - .30 * np.maximum(0, -.10 - y)
he((0, .070, -.030), (.086, .108, .112)); he((0, .110, .010), (.074, .070, .078)); he((0, -.005, .030), (.072, .085, .070)); he((0, -.05, -.02), (.060, .075, .062), k=.03)
hc((0, -.085, -.040), (0, -.140, -.045), .038, .034, f'n{NN_-1}', .03)
for s in (-1, 1):
    hc((s * .008, .066, .090), (s * .042, .064, .078), .0095, .0100, 'bw%d' % (s > 0), .034); hc((s * .042, .064, .078), (s * .074, .022, .044), .0100, .0085, 'bw%d' % (s > 0), .034)                    # brow
    hc((s * .040, -.018, .088), (s * .068, -.004, .058), .0100, .0110, 'ck%d' % (s > 0)); hc((s * .068, -.004, .058), (s * .082, .008, -.020), .0100, .0080)                # cheekbone
    hc((s * .072, .000, .052), (s * .052, -.110, .062), .0065, .0060, 'ck%d' % (s > 0), .016)                      # skin pulled from cheek to jaw
    hc((s * .030, .040, .108), (s * .014, -.030, .110), .0060, .0050, k=.012)
    for a in np.linspace(0, 2 * np.pi, 11)[:-1]: b = a + 2 * np.pi / 10; q = lambda a: (s * (.083 + .010 * np.cos(a) * .3), .012 + .036 * np.sin(a), -.030 + .022 * np.cos(a)); hc(q(a), q(b), .0055 + .002 * np.sin(a * 3), .0055 + .002 * np.sin(b * 3), k=.007)   # what is left of the ears
hc((0, .058, .098), (0, .004, .110), .0085, .0070)
rim = [(MW * 1.10 * np.sin(a), MC - .012 + (.086 if np.cos(a) > 0 else .108) * np.cos(a)) for a in np.linspace(0, 2 * np.pi, 41)]
for (x, y), (x2, y2) in zip(rim, rim[1:]): hc((x, y, zF(x, y) - .008), (x2, y2, zF(x2, y2) - .008), .0105, .0105, 'head' if (y + y2) / 2 > MC - .01 else 'jaw', .012)
he((0, -.135, -.018), (.048, .085, .036), k=.03)
he((0, -.248, .058), (.036, .030, .032), 'jaw', .020); hc((0, -.262, .060), (0, -.292, .054), .018, .011, 'jaw', .02); he((0, -.232, .054), (.044, .022, .032), 'jaw', .015)
for s in (-1, 1): hc((s * .030, -.245, .046), (s * .060, -.160, .002), .0150, .0135, 'jaw', .018); hc((s * .060, -.160, .002), (s * .066, -.050, -.012), .0130, .0110, 'jaw', .018)
for s in (-1, 1):
    he((s * .034, .028, .090), (.0240, .0300, .056), k=.012, op='-'); he((s * .042, .006, .088), (.0215, .0300, .044), k=.014, op='-'); he((s * .0095, -.026, .112), (.0060, .0150, .018), k=.004, op='-'); he((s * .083, .012, -.028), (.020, .020, .012), k=.006, op='-'); he((s * .070, .075, .045), (.012, .040, .040), k=.03, op='-'); he((s * .068, -.060, .050), (.016, .045, .030), k=.03, op='-')
P.append(('mouth', None, 'head', .006, '-'))
for s in (-1, 1):                                                                                  # strings of skin that never tore
    for i, (x, y0, y1) in enumerate(((.040, -.095, -.170), (.044, -.105, -.150), (.036, -.080, -.195))): a, b = A(s * x, y0, zF(x, y0) - .010 - .006 * i), A(s * (x - .002), y1, zF(x, y1) - .012 - .006 * i); m = (a + b) / 2 + A(-s * .003, 0, -.004); P.append(('c', (HP + a, HP + m, .0040, .0020), 'head', .006, 'x')); P.append(('c', (HP + m, HP + b, .0020, .0040), 'jaw', .006, 'x'))
# ---- limbs ----
claws = []
for i, s in enumerate((-1, 1)):
    a, e, w, kn = SH(s), EL(s), WR(s), KN(s); n0, n1, n2, n3 = f'a{i}', f'a{i}e', f'a{i}h', f'a{i}f'
    cap(a, e, .0235, .0145, n0, .03); ell(lerp(a, e, .10), (.032, .055, .034), n0, .04); ell(lerp(a, e, .42) + A(0, 0, .010), (.022, .090, .026), f'mb{i}', .03); ell(lerp(a, e, .38) + A(0, 0, -.014), (.018, .085, .019), f'mt{i}', .025); cap(lerp(a, e, .15) + A(0, 0, -.018), e + A(0, .02, -.012), .008, .007, n0, .012)
    ell(a + A(s * .018, -.014, 0), (.070, .086, .070), n0, .020); ell(a + A(s * .012, -.030, .036), (.046, .078, .040), n0, .008); ell(a + A(s * .008, -.030, -.038), (.046, .074, .038), n0, .008)   # shoulders like fists
    ell(lerp(a, e, .44) + A(-s * .002, 0, .028), (.047, .125, .048), f'mb{i}', .012); ell(lerp(a, e, .40) + A(s * .010, 0, -.032), (.050, .150, .046), f'mt{i}', .012); ell(lerp(a, e, .32) + A(s * .034, 0, -.018), (.026, .110, .034), f'mt{i}', .008); cap(a, e, .034, .024, n0, .03)
    ell(lerp(e, w, .19) + A(s * .020, 0, .008), (.040, .145, .041), f'mf{i}', .012); ell(lerp(e, w, .24) + A(-s * .018, 0, .012), (.032, .130, .034), f'mf{i}', .010); ell(lerp(e, w, .26) + A(0, 0, -.022), (.030, .130, .029), f'mf{i}', .010)
    ell(e, (.0330, .036, .0330), n1, .014); cap(e + A(0, .010, -.010), e + A(0, .004, -.020), .020, .014, n1, .020)
    cap(e, w, .0230, .0180, n1, .02); ell(lerp(e, w, .20), (.0235, .090, .0235), f'mf{i}', .03); cap(e + A(s * .010, 0, .006), w + A(s * .010, .01, .002), .0085, .0070, n1, .008); cap(lerp(e, w, .3) + A(-s * .010, 0, .012), w + A(-s * .006, .0, .012), .0050, .0045, n1, .006); ell(w, (.0235, .0225, .0220), n1, .012)
    ell(lerp(w, kn, .5), (.046, .064, .0240), n2, .016)                                           # the hand
    for f in range(4):                                                                             # fingers like roots: far too long, knotted, spread
        c0, c1, c2, c3 = finger(s, f); ga, gb, gc = (f'g{i}{f}{b_}' for b_ in 'abc')
        cap(w, c0, .0105, .0108, n2, .012); ell(c0, (.0150, .0160, .0155), n2, .007); cap(c0, lerp(c0, c1, .5) + A(0, 0, -.004), .0098, .0078, ga, .005); cap(lerp(c0, c1, .5) + A(0, 0, -.004), c1, .0078, .0090, ga, .005); ell(c1, (.0138, .0150, .0138), gb, .005); cap(c1, c2, .0084, .0070, gb, .005); ell(c2, (.0112, .0124, .0112), gc, .005); cap(c2, c3, .0070, .0050, gc, .004); claws.append((c2, c3, gc, .062, .0066))
    t0, t1, t2, t3 = thumb(s); ga, gb, gc = (f'g{i}4{b_}' for b_ in 'abc'); cap(w, t0, .0110, .0118, n2, .014); cap(t0, t1, .0112, .0092, ga, .008); ell(t1, (.0130,) * 3, gb, .005); cap(t1, t2, .0088, .0070, gb, .005); ell(t2, (.0100,) * 3, gc, .005); cap(t2, t3, .0070, .0050, gc, .004); claws.append((t2, t3, gc, .050, .0066))
    for ang, r0, r1 in ((.3, .0062, .0050), (2.2, .0066, .0050), (4.1, .0060, .0046)):              # cords twisting down the arms and legs, right under the skin
        for a_, b_, R0, R1, n_ in ((a, e, .0215, .0160, n0), (e, w, .0165, .0140, n1), (LH(s), LK(s), .0335, .0215, f'l{i}'), (LK(s), LA(s), .0235, .0145, f'l{i}e')):
            q = [lerp(a_, b_, t) + A(np.cos(ang + t * 2.6), 0, np.sin(ang + t * 2.6)) * (R0 + (R1 - R0) * t + .006 * np.sin(t * np.pi)) for t in np.linspace(.05, .97, 9)]
            for u_, v_ in zip(q, q[1:]): cap(u_, v_, r0, r1, n_, .007)
    h, k, an = LH(s), LK(s), LA(s); m0, m1, m2 = f'l{i}', f'l{i}e', f'l{i}h'
    cap(h, k, .0310, .0190, m0, .035); ell(lerp(h, k, .22), (.039, .125, .040), f'mq{i}', .04); cap(lerp(h, k, .1) + A(0, 0, .026), k + A(0, .03, .016), .0100, .0085, m0, .012); cap(lerp(h, k, .12) + A(-s * .018, 0, -.02), k + A(-s * .012, .02, -.012), .0095, .0070, m0, .012)
    ell(lerp(h, k, .32) + A(s * .020, 0, .026), (.050, .185, .050), f'mq{i}', .014); ell(lerp(h, k, .38) + A(-s * .020, 0, .024), (.040, .170, .044), f'mq{i}', .010); ell(lerp(h, k, .36) + A(0, 0, -.034), (.050, .180, .044), m0, .014); ell(lerp(h, k, .80) + A(-s * .020, 0, .022), (.026, .056, .026), f'mq{i}', .008); cap(h, k, .040, .026, m0, .03)
    ell(lerp(k, an, .24) + A(s * .018, 0, -.028), (.034, .130, .040), f'mc{i}', .010); ell(lerp(k, an, .22) + A(-s * .018, 0, -.028), (.032, .120, .038), f'mc{i}', .010); cap(k, an, .026, .018, m1, .02)
    ell(k + A(0, .004, .008), (.0300, .0370, .0310), m1, .014); cap(k, an, .0195, .0128, m1, .02); ell(lerp(k, an, .22) + A(0, 0, -.012), (.0255, .098, .0280), f'mc{i}', .035); cap(k + A(0, -.02, .014), an + A(0, .03, .010), .0085, .0070, m1, .008); cap(lerp(k, an, .5) + A(0, 0, -.016), an + A(0, .0, -.026), .0060, .0070, m1, .010)
    ell(an, (.0195, .0200, .0205), m1, .012); ell(an + A(0, -.024, -.026), (.0190, .0190, .0230), m2, .014); ell(an + A(s * .004, -.020, .060), (.0290, .0165, .070), m2, .018)
    for f in range(5):
        x = (f - 2) * .0135; c0 = an + A(s * .004 + x, -.026, .115 - .004 * abs(f - 1.4)); L = (1.15, 1.05, 1, .9, .75)[f if s < 0 else f]; c1 = c0 + A(x * .30, .012, .042 * L); c2 = c1 + A(x * .15, -.018, .036 * L); cap(an + A(x * .6, -.004, .02), c0, .0085, .0086, m2, .012); cap(c0, c1, .0086, .0076, f'to{i}', .005); cap(c1, c2, .0076, .0054, f'to{i}', .004); claws.append((c1, c2, f'to{i}', .018, .0058))

def dist(p, x):
    if p[0] == 'c':
        a, b, ra, rb = p[1]; u = b - a; t = np.clip(((x - a) @ u) / (u @ u + 1e-12), 0, 1); return np.linalg.norm(x - a - t[..., None] * u, axis=-1) - (ra + (rb - ra) * t)
    if p[0] == 'e':
        c, r = p[1]; q = (x - c) / r; n = np.linalg.norm(q, axis=-1); n2 = np.linalg.norm(q / r, axis=-1); return n * (n - 1) / (n2 + 1e-9)
    q = x - HP; X, Y, Z = q[..., 0], q[..., 1], q[..., 2]; up = Y > MC - .012; ry = np.where(up, .072, .094); e = np.sqrt((X / MW) ** 2 + ((Y - MC + .012) / ry) ** 2); return np.maximum((e - 1) * .036, .004 - Z)
def bbox(p, pad):
    if p[0] == 'c': a, b, ra, rb = p[1]; r = max(ra, rb) + pad; return np.minimum(a, b) - r, np.maximum(a, b) + r
    if p[0] == 'e': c, r = p[1]; return c - r - pad, c + r + pad
    return H(-.07, -.27, -.01), H(.07, -.02, .16)
def sm(a, b, k): h_ = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h_ * h_ * k * .25
lo = A(-.74, -.34, -.26); hi = A(.74, 2.94 + DY, .26); n = np.ceil((hi - lo) / RES).astype(int); ax = [lo[i] + np.arange(n[i]) * RES for i in range(3)]; D = np.full(n, .5, np.float32)
for op in '+-x':
    for p in P:
        if p[4] != op: continue
        a, b = bbox(p, p[3] + .025); i0 = np.clip(((a - lo) / RES).astype(int), 0, n - 1); i1 = np.clip(((b - lo) / RES).astype(int) + 2, 1, n); sl = tuple(slice(i0[k], i1[k]) for k in range(3))
        G = np.stack(np.meshgrid(*[ax[k][sl[k]] for k in range(3)], indexing='ij'), -1); d = dist(p, G).astype(np.float32); D[sl] = -sm(-D[sl], d, p[3]) if op == '-' else sm(D[sl], d, p[3])
V, F, _, _ = marching_cubes(D, 0, spacing=(RES,) * 3); V = V + lo; F = F[:, ::-1]; print('sculpt', len(V), 'verts')
reset(); ob = mesh_obj('c', V, F); only(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
obs = sorted([o for o in bpy.data.objects], key=lambda o: -len(o.data.vertices)); print('parts', [len(o.data.vertices) for o in obs][:5]); ob = obs[0]; [bpy.data.objects.remove(o) for o in obs[1:]]; only(ob)
# keep the face dense, thin out the rest
vg = ob.vertex_groups.new(name='body'); vv = b2y(np.array([v.co[:] for v in ob.data.vertices])); fw = 1 - .72 * ss(2.36 + DY, 2.50 + DY, vv[:, 1]) - .35 * (vv[:, 1] < .5)
for i, w in enumerate(fw): vg.add([i], float(w), 'REPLACE')
m = ob.modifiers.new('s', 'SMOOTH'); m.factor = .5; m.iterations = 2; m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, 37000 / len(ob.data.polygons)); m.vertex_group = 'body'; m.vertex_group_factor = 1.; [bpy.ops.object.modifier_apply(modifier=x) for x in ('s', 'd')]
V = b2y(np.array([v.co[:] for v in ob.data.vertices])); F = [list(p.vertices) for p in ob.data.polygons]; bpy.data.objects.remove(ob)
# weights: every blob knows its bone; the neck is spread evenly along its length so that it bends like rope
dm = np.full((len(V), len(BONES)), 1.)
for p in P:
    if p[4] != '-': k = BONES.index(p[2]); dm[:, k] = np.minimum(dm[:, k], dist(p, V))
head_ = V[:, 1] > 2.50 + DY; Wt = np.exp(-np.minimum(60, (dm - dm.min(1)[:, None]) / np.where(head_, .010, np.where((V[:, 1] < .47) & (np.abs(V[:, 0]) > .15), .0045, .022))[:, None]))
nk = (V[:, 1] > NB[1] - .02) & (np.hypot(V[:, 0], V[:, 2] + .01 + .052 * np.clip((V[:, 1] - NB[1]) / (NT[1] - NB[1]), 0, 1)) < .075) & (V[:, 1] < 2.63 + DY) & ~((V[:, 1] > 2.47 + DY) & (V[:, 2] > .012)); ni = [BONES.index(f'n{i}') for i in range(NN_)]; u = np.clip((V[:, 1] - NB[1]) / (NT[1] - NB[1]) * NN_ - .5, -1, NN_ - .5); nw = np.zeros_like(Wt)
for j in range(NN_): nw[:, ni[j]] = np.clip(1 - np.abs(np.clip(u, 0 if j else -1, NN_ - 1) - j), 0, 1)
nw[:, BONES.index('chest')] = np.clip(-u, 0, 1); hw = ss(2.555 + DY, 2.625 + DY, V[:, 1]); nw *= (1 - hw)[:, None]; nw[:, BONES.index('head')] += hw; Wt[nk] = nw[nk]
nF = len(F); VV = [V]; FF = list(F); WW = [Wt]; KK = [0] * nF; nv = len(V)
def add(v, f, bone, k):
    global nv
    w = np.zeros((len(v), len(BONES))); w[:, BONES.index(bone)] = 1; VV.append(np.array(v)); FF.extend([[i + nv for i in q] for q in f]); WW.append(w); KK.extend([k] * len(f)); nv += len(v)
def spike(base, tip, r, bone, k, bend=(0, 0, 0), seg=4, sd=5, pw=.75, end=0.):
    base, tip, bend = map(np.array, (base, tip, bend)); d = tip - base; L = np.linalg.norm(d); d = d / L; u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); w = np.cross(d, u); v = []; f = []
    for i in range(seg): t = i / seg; c = base + d * L * t + bend * np.sin(t * np.pi); v += [c + (u * np.cos(a) + w * np.sin(a)) * r * (end + (1 - end) * (1 - t) ** pw) for a in np.arange(sd) * 2 * np.pi / sd]
    v.append(tip)
    for i in range(seg - 1):
        for j in range(sd): f.append([i * sd + j, i * sd + (j + 1) % sd, (i + 1) * sd + (j + 1) % sd, (i + 1) * sd + j])
    for j in range(sd): f.append([(seg - 1) * sd + j, (seg - 1) * sd + (j + 1) % sd, seg * sd])
    add(v, f, bone, k)
# teeth: people's teeth, far too many of them, all the way round the hole
for row, (cnt, dz, sc) in enumerate(((30, -.006, 1.), (24, -.024, .85), (18, -.044, .7))):
    for i in range(cnt):
        a = (i + rr(-.18, .18) + .5 * row) / cnt * 2 * np.pi; sx, cy = np.sin(a), np.cos(a); up = cy > 0; x = MW * .97 * sx; y = MC - .012 + (.072 if up else .094) * cy * .98; z = zF(x, y) - .006 + dz
        if rr(0, 1) < .10: continue
        L = rr(.017, .027) * sc * (1.25 if abs(cy) > .8 else .85); q_ = rr(0, 1); L *= 1.7 if q_ < .10 else .5 if q_ < .2 else 1; d = A(-sx * .9, -cy, .10 + rr(-.25, .25)); d /= np.linalg.norm(d); d += A(rr(-.18, .18), rr(-.1, .1), 0); b = A(x, y, z) - d * .006
        spike(H(*b), H(*(b + d * L)), rr(.0050, .0066) * sc, 'head' if y > MC - .010 else 'jaw', 1, (0, 0, .001), 4, 6, .35, .25)
for c, d, bone, L_, r_ in claws: v = d - c; v = v / np.linalg.norm(v); L_ *= rr(.7, 1.25); spike(d - v * .010, d + v * L_ + A(rr(-.004, .004), 0, .006), r_, bone, 2, (0, 0, .003), 5, 6)
for i, s in enumerate((-1, 1)):                                                                    # eyes: wet, clouded over, one a little bigger than the other. They turn by themselves
    c = HP + EY(s); r_ = ER(s); n_, m_ = 15, 22; v = [c + r_ * A(np.sin(t) * np.cos(a), np.sin(t) * np.sin(a), np.cos(t) * (1.06 if t < .5 else 1)) for t in np.linspace(.001, np.pi * .80, n_) for a in np.arange(m_) * 2 * np.pi / m_]; add(v, [[k * m_ + j, (k + 1) * m_ + j, (k + 1) * m_ + (j + 1) % m_, k * m_ + (j + 1) % m_] for k in range(n_ - 1) for j in range(m_)], f'e{i}', 9)
# the bell they buried him with, on the cord he pulled for nine nights
def surf_(v, f, w, k):
    global nv
    VV.append(np.array(v)); FF.extend([[i + nv for i in q] for q in f]); WW.append(np.array(w)); KK.extend([k] * len(f)); nv += len(v)
wb = lambda *a: np.array([sum(b for n, b in a if n == B_) for B_ in BONES], float)
def tube(pts, r, wf, k, sd=6, closed=False):
    pts = np.array(pts); n = len(pts); v = []; f = []; w = []
    for i in range(n):
        d = pts[(i + 1) % n if closed else min(i + 1, n - 1)] - pts[(i - 1) % n if closed else max(i - 1, 0)]; d /= np.linalg.norm(d) + 1e-9; u = np.cross(d, (0, 1, .3)); u /= np.linalg.norm(u) + 1e-9; q_ = np.cross(d, u); rr_ = r * (1 + .16 * np.sin(i * 2.4))
        v += [pts[i] + (u * np.cos(a) + q_ * np.sin(a)) * rr_ for a in np.arange(sd) * 2 * np.pi / sd + i * .35]; w += [wf(pts[i])] * sd
        if i or closed: j0 = ((i - 1) % n) * sd; f += [[j0 + j, j0 + (j + 1) % sd, i * sd + (j + 1) % sd, i * sd + j] for j in range(sd)]
    surf_(v, f, w, k)
wc = wb(('chest', 1)); wl = wb(('bell', 1))
for h_ in (0, .013): tube([A(.104 * np.sin(a), 1.880 + h_ - .064 * np.cos(a) * (1 if np.cos(a) > 0 else .3) + .004 * np.sin(a * 5 + h_ * 90), -.012 + (.092 if np.cos(a) > 0 else .100) * np.cos(a)) for a in np.arange(40) * 2 * np.pi / 40], .0066, lambda p: wc, 6, closed=True)
tube([A(.004 * np.sin(t * 9), 1.806 - .060 * t, .080 + .006 * t) for t in np.linspace(0, 1, 8)], .0055, lambda p: wl, 6); tube([A(.012 + .02 * t, 1.800 - .16 * t, .078 + .012 * np.sin(t * 4)) for t in np.linspace(0, 1, 9)], .0045, lambda p: wb(('bell', .5), ('chest', .5)), 6)
pr_ = [(.004, .000), (.012, -.002), (.017, -.010), (.019, -.024), (.023, -.038), (.031, -.050), (.033, -.054), (.029, -.053), (.018, -.036), (.004, -.012)]; sd = 18; v = [A(r_ * np.cos(a), 1.748 + y_, .087 + r_ * np.sin(a)) for r_, y_ in pr_ for a in np.arange(sd) * 2 * np.pi / sd]
surf_(v, [[i * sd + j, i * sd + (j + 1) % sd, (i + 1) * sd + (j + 1) % sd, (i + 1) * sd + j] for i in range(len(pr_) - 1) for j in range(sd)], [wl] * len(v), 7); tube([A(0, 1.738, .087), A(0, 1.705, .087), A(0, 1.690, .087)], .0060, lambda p: wl, 7)
# the back of the throat: skin that stretches from the palate down to the floor of the jaw, so that the open mouth ends in the dark
for off, fl_ in ((0, False), (-.0035, True)):
    v, f, w = [], [], []; R_, C_ = 14, 11
    for i in range(R_):
        for c in range(C_):
            v_ = i / (R_ - 1); u_ = c / (C_ - 1) * 2 - 1; y_ = MC + .045 + (-.236 - MC - .045) * v_; z_ = -.016 + .040 * u_ * u_ + .058 * ss(.72, 1, np.array(v_)) - .012 * np.sin(v_ * np.pi) + off; v.append(H((.056 - .012 * v_) * u_, y_, z_ + .002 * np.sin(v_ * 40))); j_ = float(ss(.30, .88, np.array(v_))); w.append(wb(('head', 1 - j_), ('jaw', j_)))
    for i in range(R_ - 1):
        for c in range(C_ - 1): q_ = [i * C_ + c, (i + 1) * C_ + c, (i + 1) * C_ + c + 1, i * C_ + c + 1]; f.append(q_[::-1] if fl_ else q_)
    surf_(v, f, w, 10)
# what the grave left of his burial clothes
NC, NR = 88, 13;  cn = np.array([.30 + .26 * noise(A(c * .16, 3.1, 0)[None])[0] + .10 * noise(A(c * .9, 7.7, 0)[None])[0] for c in range(NC)]); cn = np.clip(cn, .07, .62); cut = [rr(0, 1) < .16 for _ in range(NC)]
for sg in (1, -1):
    v, f, w = [], [], []
    for i in range(NR):
        for c in range(NC):
            a = c / NC * 2 * np.pi; t = i / (NR - 1); L_ = cn[c] * t; flare = 1 + .42 * ss(0, .3, np.array(L_)) + .05 * np.sin(a * 11 + L_ * 9); y_ = 1.335 - L_ + .012 * np.sin(a * 3); v.append(A((.142 * flare + (.0022 if sg > 0 else 0)) * np.sin(a), y_, -.004 + (.096 * flare + (.0022 if sg > 0 else 0)) * np.cos(a)))
            lg = ss(.08, .42, np.array(L_)) * .72; sd_ = .5 + .5 * np.tanh(np.sin(a) * 2.5); w.append(wb(('hip', 1 - lg), ('l1', lg * sd_), ('l0', lg * (1 - sd_))))
    for i in range(NR - 1):
        for c in range(NC):
            if i > 3 and cut[c]: continue
            q_ = [i * NC + c, i * NC + (c + 1) % NC, (i + 1) * NC + (c + 1) % NC, (i + 1) * NC + c]; f.append(q_[::-1] if sg > 0 else q_)
    surf_(v, f, w, 8)
VV = np.concatenate(VV); WW = np.concatenate(WW); WW[WW < .02] = 0; WW /= WW.sum(1)[:, None]; KK = np.array(KK)
ob = mesh_obj('longone', VV, FF); only(ob); me = ob.data; assert len(me.polygons) == len(FF)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.05, island_margin=.0, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); ls = [p.loop_start for p in me.polygons]; par = list(range(len(FF)))
def find(i):
    while par[i] != i: par[i] = par[par[i]]; i = par[i]
    return i
seen = {}
for i, f in enumerate(FF):
    L = [(f[k], tuple(np.round(uv[ls[i] + k], 5))) for k in range(len(f))]
    for a, b in zip(L, L[1:] + L[:1]):
        e = tuple(sorted((a, b)))
        if e in seen: par[find(i)] = find(seen[e])
        else: seen[e] = i
isl = {}
for i in range(len(FF)): isl.setdefault(find(i), []).append(i)
for ids in isl.values():
    li = np.concatenate([np.arange(ls[i], ls[i] + len(FF[i])) for i in ids]); c = np.mean([VV[FF[i]].mean(0) for i in ids], 0); s_ = (2.5 if c[1] > 2.42 + DY and c[2] > .0 else 1.) * {0: 1, 1: .55, 2: .5, 5: .15, 6: .6, 7: 1.1, 8: .55, 9: 1.5, 10: .7}[KK[ids[0]]]; m_ = uv[li].mean(0); uv[li] = m_ + (uv[li] - m_) * s_
me.uv_layers[0].data.foreach_set('uv', uv.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin=.0016); bpy.ops.object.mode_set(mode='OBJECT')
u_ = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', u_); uv = u_.reshape(-1, 2)
# ---- paint ----
axd = np.zeros((len(VV), 3)); wsum = np.zeros(len(VV))
for p in P:
    if p[0] == 'c' and p[4] == '+' and np.linalg.norm(p[1][1] - p[1][0]) > .05: d = p[1][1] - p[1][0]; d = d / np.linalg.norm(d); d = d if d @ A(.2, 1, .3) > 0 else -d; w = np.exp(-np.maximum(dist(p, VV), 0) / .012); axd += w[:, None] * d; wsum += w
axd /= wsum[:, None] + 1e-6; NN = np.zeros_like(VV); T, TU, TK = [], [], []
for i, f in enumerate(FF):
    nrm = np.cross(VV[f[1]] - VV[f[0]], VV[f[2]] - VV[f[0]]); NN[f] += nrm
    for a in range(1, len(f) - 1): T.append([f[0], f[a], f[a + 1]]); TU.append([uv[ls[i]], uv[ls[i] + a], uv[ls[i] + a + 1]]); TK.append(KK[i])
NN /= np.linalg.norm(NN, axis=1)[:, None] + 1e-12; T, TU, TK = map(np.array, (T, TU, TK)); cr2 = lambda a, b: a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
a3 = np.linalg.norm(np.cross(VV[T[:, 1]] - VV[T[:, 0]], VV[T[:, 2]] - VV[T[:, 0]]), axis=1); a2 = np.abs(cr2(TU[:, 1] - TU[:, 0], TU[:, 2] - TU[:, 0])); den = np.sqrt(a2 / np.maximum(a3, 1e-12)) * SIZE
at = np.concatenate([VV[T], NN[T], axd[T], np.repeat(TK[:, None, None], 3, 1).astype(float), np.repeat(den[:, None, None], 3, 1)], 2); im, msk = raster(TU, T, at, SIZE); px = im[msk]
Q, Nn, Dx, K, Dn = px[:, :3], px[:, 3:6], px[:, 6:9], np.round(px[:, 9]).astype(int), px[:, 10]; q = Q - HP; body = K == 0; X, Y, Z = q.T; hd = ss(2.50 + DY, 2.60 + DY, Q[:, 1]); y = Q[:, 1]
al = (Q * Dx).sum(1)[:, None] * Dx; st = Q - al * .85; arm = ss(.215, .270, np.abs(Q[:, 0])) * (y < 1.74)
f1 = ridge(st * 44 + fbm(Q * 14, 2)[:, None] * .7, 3); f2 = ridge(st * 120 + 4, 2); f3 = fbm(Q * 240, 3); pore = noise(Q * 420); wr = ridge(Q * A(16, 90, 16) + fbm(Q * 22, 2)[:, None] * 1.6, 2)
nkm = ((y > 1.86) & (y < 2.58 + DY)) * 1.; hgt = f1 * .0016 + f2 * .0007 + f3 * .0007 + pore * .0002 + wr * (.0006 + .0016 * nkm + .0010 * hd * (Z < .05))
ry = np.where(Y > MC - .012, .072, .094); mr = np.sqrt((X / MW) ** 2 + ((Y - MC + .012) / ry) ** 2); mr = np.where((Z > .0) & (hd > .5), mr, 9); an = np.arctan2(X, Y - MC)
hgt += .0014 * np.sin(an * 26 + noise(Q * 40) * 1.5) * np.exp(-((mr - 1.25) / .28) ** 2) * hd                 # skin gathered round the hole
v_ = np.clip(f1 * .5 + f3 * .5 + .25, 0, 1); pale, mid, dark = rgb(0x8f8168), rgb(0x54483a), rgb(0x2a221b)
col = mix(np.tile(mid, (len(Q), 1)), pale, np.clip(.25 + .75 * v_, 0, 1)); mot = fbm(Q * 7 + 3, 4); col = mix(col, rgb(0x3f3a35), ss(-.05, .36, mot) * .75); col = mix(col, rgb(0x74483e), ss(.10, .5, fbm(Q * 13 + 9, 3)) * .32)
vein = ss(.90, .985, ridge(Q * 17 + 3 + fbm(Q * 18, 2)[:, None] * 1.1, 1)) * ss(-.2, .2, fbm(Q * 5 + 1, 2)); swl = ss(.88, .97, ridge(Q * A(26, 7, 26) + 5 + fbm(Q * 12, 2)[:, None] * .8, 1)) * np.maximum(arm, ss(1.55, 1.75, y) * (y < 1.86)) * ss(-.25, .1, fbm(Q * 5 + 1, 2)); col = mix(col, rgb(0x3c3550), np.maximum(vein * .55, swl * .5)); hgt += (vein * .0007 + swl * .0016) * body
fold = ss(.80, .97, 1 - np.abs(wr)); col = mix(col, rgb(0x4a3b34), (nkm * .35 + .12) * ss(.1, .6, -wr + .2))
rot = np.maximum((1 - ss(.30, 1.20, y)) * arm, (1 - ss(.02, .55, y)) * (np.abs(Q[:, 0]) < .20)); rot = np.clip(rot * (1.15 + .9 * fbm(Q * 11 + 4, 3)), 0, 1); col = mix(col, mix(np.tile(rgb(0x1d1614), (len(Q), 1)), rgb(0x3a2c26), v_), rot * .94)   # its hands and feet have died already
sock = np.min([np.linalg.norm((q - A(s * .037, .022, .080)) / A(1, 1.22, 1.6), axis=1) for s in (-1, 1)], 0); sk = (1 - ss(.018, .034, sock)) * hd; col = mix(col, rgb(0x2a1714), (1 - ss(.026, .060, sock)) * hd * .75); ins = np.min([np.minimum(np.linalg.norm((q - A(s * .034, .028, .090)) / A(.0252, .0315, .0590), axis=1), np.linalg.norm((q - A(s * .042, .006, .088)) / A(.0225, .0315, .0470), axis=1)) for s in (-1, 1)], 0); sk = np.maximum(sk, 1 - ss(.96, 1.10, ins)) * hd; col = mix(col, rgb(0x010000), sk * body)
inm = body * (mr < 1.02) * ss(.0, .022, zF(X, Y) - Z); col = mix(col, rgb(0x3a0608), np.clip(inm * 1.4, 0, 1)); col = mix(col, rgb(0x030000), ss(.022, .070, zF(X, Y) - Z) * (mr < 1.12) * (Z > -.055) * body)
lip = np.exp(-((mr - 1.08) / .16) ** 2) * hd * body; col = mix(col, rgb(0x4c1412), lip * .75); nose = np.min([np.linalg.norm((q - A(s * .0095, -.026, .108)) / A(1, 2, 2), axis=1) for s in (-1, 1)], 0); col = mix(col, rgb(0x050202), (1 - ss(.006, .012, nose)) * hd); ear = np.min([np.linalg.norm(q - A(s * .083, .012, -.028), axis=1) for s in (-1, 1)], 0); col = mix(col, rgb(0x0a0303), (1 - ss(.012, .028, ear)) * hd)
m_ = K == 6; tw_ = ss(-.3, .5, np.sin(Q[m_] @ A(260, 420, 260))); col[m_] = mix(np.tile(rgb(0x2a2018), (m_.sum(), 1)), rgb(0x6e5a40), tw_); hgt[m_] = tw_ * .001
m_ = K == 7; col[m_] = mix(mix(np.tile(rgb(0x8a6a2c), (m_.sum(), 1)), rgb(0x2c3a2e), ss(-.1, .4, fbm(Q[m_] * 60, 3)) * .8), rgb(0xc9a050), ss(.2, .5, noise(Q[m_] * 130)) * .5); hgt[m_] = f3[m_] * .0002
m_ = K == 8; wv_ = np.sin(Q[m_, 1] * 900) * np.sin((Q[m_, 0] + Q[m_, 2]) * 900); col[m_] = mix(mix(np.tile(rgb(0x4a4238), (m_.sum(), 1)), rgb(0x15110e), ss(-.25, .35, fbm(Q[m_] * 9 + 2, 4))), rgb(0x3a0a08), ss(.05, .45, fbm(Q[m_] * 6 + 20, 3)) * .8); col[m_] *= (.85 + .15 * wv_)[:, None]; hgt[m_] = wv_ * .0003 + f3[m_] * .0006
m_ = K == 9; e_ = Q[m_]; dd = np.where(e_[:, :1] < 0, e_ - (HP + EY(-1)), e_ - (HP + EY(1))); dd /= np.linalg.norm(dd, axis=1)[:, None]; an_ = np.arccos(np.clip(dd[:, 2], -1, 1)); vs = ss(.55, .90, ridge(dd * 4.2 + 2, 3)) * ss(.30, .62, an_)
ec = mix(mix(np.tile(rgb(0xb9a878), (m_.sum(), 1)), rgb(0x6e4a2c), ss(.45, 1.1, an_) * .85), rgb(0x7c0e0c), np.clip(vs * .95 + ss(.5, 1.1, an_) * .55, 0, 1)); irs = 1 - ss(.30, .36, an_); ec = mix(ec, mix(np.tile(rgb(0x8f9c96), (m_.sum(), 1)), rgb(0x55666a), ss(-.2, .4, noise(dd * 22))), irs * .85); ec = mix(ec, rgb(0x2a3335), np.exp(-((an_ - .33) / .035) ** 2) * .8); col[m_] = mix(ec, rgb(0x010101), 1 - ss(.075, .105, an_)); hgt[m_] = 0
# blood: soaked round the hole, run down the throat and the ribs, and both hands wet with it
run = ss(-.05, .30, noise(np.stack([Q[:, 0] * 70, y * 3.4, Q[:, 2] * 40], 1)) + .35 * noise(np.stack([Q[:, 0] * 25, y * 1.7, Q[:, 2] * 14], 1))); fr = ss(-.25, .35, Nn[:, 2])
tear = np.exp(-((np.abs(X) - .036 - .004 * np.sin(Y * 60)) / .0065) ** 2) * (Y < .012) * (Y > -.20) * ss(.02, .06, Z) * hd * .9
bm = np.exp(-(np.maximum(mr - 1.0, 0) / .30) ** 2) * hd * (.55 + .45 * run) * (.55 + .45 * ss(.05, -.05, -(MC - Y))); bn = ss(1.30, 2.56 + DY, y) * (y < 2.60 + DY) * fr * run * (np.abs(Q[:, 0]) < .10); bh = (1 - ss(.30, .62, y)) * arm * ss(-.42, .12, fbm(Q * 15 + 2, 3)); sp = ss(.52, .60, noise(Q * 34 + 11)) * ss(-.1, .3, fbm(Q * 5 + 9, 2)) + ss(.60, .66, noise(Q * 78 + 4)) * .7
BL = np.clip(np.maximum.reduce([bm * .92, bn * .90, bh, sp * .75, tear * run]), 0, 1); BL *= (1 - sk); BL[K == 1] *= .35; BL[K >= 5] = 0; thick = ss(.45, .95, BL * (.7 + .5 * run)); col = mix(col, mix(np.tile(rgb(0x5e0506), (len(Q), 1)), rgb(0x220102), thick * .8), np.clip(BL * 1.02, 0, .95)); hgt = hgt * (1 - .4 * BL) + thick * .0006
tq = K == 10; dq_ = ss(.09, .30, HP[1] - Q[tq][:, 1])[:, None]; col[tq] = rgb(0x5a100e) * (1 - dq_) + rgb(0x0c0202) * dq_; col[tq] *= (.75 + .5 * noise(Q[tq] * 90))[:, None]
m_ = K == 1; col[m_] = mix(mix(np.tile(rgb(0xcbb994), (m_.sum(), 1)), rgb(0x6b4a2c), ss(-.1, .5, noise(Q[m_] * 90)) * .8), rgb(0x4a0a08), BL[m_]); hgt[m_] = f3[m_] * .0002; m_ = K == 2; col[m_] = rgb(0x120d0b) * (1 + f3[m_, None]); hgt[m_] *= .2; m_ = K == 5; col[m_] = rgb(0x0b0909) * (1 + 1.2 * np.clip(noise(Q[m_] * A(300, 6, 300)), 0, 1))[:, None]; hgt[m_] = 0
RG = np.clip(.56 - .10 * (v_ - .5) + .12 * rot, .35, .8); low = lambda m, v: RG * (1 - np.clip(m, 0, 1)) + v * np.clip(m, 0, 1); RG = low(BL * 1.1, .24); RG = low(thick, .14); RG = low(lip, .20); RG = low(inm, .22); RG = low(sk, .9); RG[K == 1] = .20; RG[K == 2] = .28; RG[K == 5] = .35; RG[K == 6] = .9; RG[K == 7] = .34; RG[K == 8] = .92; RG[K == 9] = .04
RG[K == 10] = .22
rimg = np.zeros((SIZE, SIZE, 1)); rimg[msk] = RG[:, None]; rimg = np.repeat(dilate(rimg, msk, 6), 3, 2); img = np.zeros((SIZE, SIZE, 3)); img[msk] = np.clip(col, 0, 1); HH = np.zeros((SIZE, SIZE)); HH[msk] = hgt; DD = np.zeros((SIZE, SIZE)); DD[msk] = Dn
me.materials.append(bpy.data.materials.new('t')); ao = bake_ao(ob, 1024, 32, .12); m0 = ao > 0; ao = dilate(np.clip(ao, 0, 1)[..., None].astype(np.float32), m0, 5)[..., 0]; ao = np.asarray(Image.fromarray((ao * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).resize((SIZE, SIZE), Image.BILINEAR)) / 255.
img = dilate(img * (.26 + .74 * ao[..., None] ** 1.3), msk, 6); os.makedirs(OUT + '/tex', exist_ok=True); fc, fn, fr_ = (OUT + '/tex/longone_%s.jpg' % k for k in ('col', 'nor', 'rgh')); save_img(rimg[::2, ::2], fr_, 78); save_img(img, fc, 82); save_img(normal_from_height(HH, msk, DD), fn, 68)
me.materials.clear(); me.materials.append(mat('body', fc, fn, .52, rgh=fr_)); rig = armature({k: tuple(map(float, v)) for k, v in J.items()}, PAR); skin(ob, rig, BONES, WW)
print(len(T), 'tris', len(BONES), 'bones'); bpy.ops.wm.save_as_mainfile(filepath=OUT + '/longone.blend'); export(OUT + '/longone.glb', OUT + '/h_longone.js', 'longone', {'j': {k: list(map(float, v)) for k, v in J.items()}, 'p': PAR, 'tris': len(T)})
