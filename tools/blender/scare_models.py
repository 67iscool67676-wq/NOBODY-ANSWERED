"""Models for the scares: the baby monitor and the broken ring of salt. Uses the helpers and the exporter of house_models.py.
Run: python scare_models.py outdir  ->  outdir/h_scares.js"""
import os
SRC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'house_models.py')).read()
exec(SRC[:SRC.index("# ---- things pressing out of a flat surface ----")])
P = math.pi; iv = (.74, .70, .60); iv2 = (.60, .56, .47); dk = (.10, .10, .11)
# ---- baby monitor: yellowed plastic, a bent aerial, a speaker, a strip for five lights ----
model('babymon'); box(.115, .165, .046, 0, 0, 0, 'rubber', .017, iv, seg=3); box(.098, .148, .006, 0, 0, .0225, 'rubber', .006, iv2, seg=2)
box(.082, .058, .004, 0, -.030, .0262, 'plain', .004, dk)
for r in range(5):
    for c in range(7): blob(.0034, .0034, .0022, -.033 + c * .011 + (r % 2) * .0025, -.052 + r * .011, .0286, 'plain', (.03, .03, .03), 1)
box(.084, .017, .005, 0, .036, .0262, 'plain', .003, (.05, .05, .06)); box(.030, .010, .004, -.024, .058, .0262, 'plain', .002, (.42, .50, .58))
lathe([(.0, 0), (.012, 0), (.012, .009), (.009, .012), (0, .012)], 0, 0, 0, 'rubber', 14, (.35, .33, .30), TR(.032, .059, .025, P / 2)); box(.0022, .008, .002, .032, .062, .038, 'plain', 0, (1, 1, 1))
lathe([(.009, 0), (.009, .018), (.006, .024), (.0035, .026), (.0035, .10), (.005, .102), (.005, .108), (0, .11)], 0, 0, 0, 'rubber', 10, (.13, .13, .14), TR(-.040, .080, -.004, 0, 0, -.16))
box(.052, .085, .012, 0, -.012, -.026, 'iron', .004, (1.1, 1.1, 1.2)); blob(.006, .006, .004, .044, .010, .0262, 'plain', (.35, .05, .04))
# a strip of old tape with nothing written on it
box(.060, .016, .0012, .006, -.071, .0262, 'paper2', 0, (.95, .90, .72), M=TR(0, 0, 0, 0, 0, .05))
# ---- salt: a ring that somebody has dragged a foot through ----
model('saltbroken')
import random as _r
q = _r.Random(5); gap = .72
for i in range(150):
    a = gap + (2 * P - 2 * gap) * i / 149; r = 1.34 + q.uniform(-.045, .045); s = q.uniform(.018, .042); blob(s * 1.5, s * .42, s * 1.5, math.sin(a) * r, .004, math.cos(a) * r, 'stone', (1.25, 1.22, 1.14), 1)
for i in range(60):
    u = q.random(); a = q.uniform(-gap, gap) * .8; r = 1.34 + .75 * u * u + q.uniform(-.1, .1); s = q.uniform(.006, .018); blob(s * 1.4, s * .5, s * 1.4, math.sin(a) * r, .003, math.cos(a) * r, 'stone', (1.1, 1.07, 1.0), 1)
exec(SRC[SRC.index("def export("):SRC.index("export()\n# ---- preview")].replace('window.HMODELS=', 'window.HMODELSK=').replace('h_house.js', 'h_scares.js'))
export()
