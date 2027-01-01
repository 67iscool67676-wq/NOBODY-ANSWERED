"""Real photographs for the walls, floors, wood, cloth and metal.  Source: Poly Haven (CC0, free for everything).
   python photos.py <folder with the downloaded 1k photos> <models folder>"""
import sys, os, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
T, O = sys.argv[1], sys.argv[2]
def load(n, k, s=1024, rot=0):
    f = sorted(glob.glob(f'{T}/{n}_{k}*_1k.*'))[0]; i = Image.open(f)
    if i.mode.startswith('I'): a = np.asarray(i).astype(float); a = (a - a.min()) / max(1, a.max() - a.min()) * 255; i = Image.fromarray(a.astype(np.uint8))
    i = i.convert('RGB' if k != 'disp' else 'L').resize((s, s), Image.LANCZOS)
    a = np.asarray(i).astype(float) / 255
    return np.rot90(a, rot).copy() if rot else a
def low(a, r):   # big soft blotches, wrapped round the edges
    s = a.shape[0]; t = np.tile(a, (3, 3, 1)[:a.ndim]); i = Image.fromarray((np.clip(t, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)); return np.asarray(i).astype(float)[s:2 * s, s:2 * s] / 255
def tone(a, mean, hue=.75, con=1., flat=.5):   # the photo's detail, in the colour the room was lit for
    m = np.array(mean) / 255; l = low(a, 90); a = a / (l * flat + a.mean((0, 1)) * (1 - flat) + 1e-4); g = a.mean(2, keepdims=True); a = a * (1 - hue) + g * hue; return np.clip(m * (1 + (a - a.mean((0, 1))) * con), 0, 1)
def save(a, n, q=86): Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{O}/{n}.jpg', quality=q, optimize=True, progressive=False); print(n, a.shape, os.path.getsize(f'{O}/{n}.jpg') // 1024, 'KB')
def nrot(n, rot):  # turning a normal map by 90 degrees turns its directions too
    for _ in range(rot % 4): x, y = n[..., 0].copy(), n[..., 1].copy(); n[..., 0], n[..., 1] = 1 - y, x
    return n
rng = np.random.default_rng(7)
# --- wood: one long grain, upright
wood = load('wood_table_worn', 'diff', rot=1); save(tone(wood, (74, 60, 46), .6, 1.25), 'ph_wood')
# --- wallpaper: a damask pattern printed on a real stained, peeling wall
s = 1024; d = Image.new('L', (s * 2, s * 2), 0); D = ImageDraw.Draw(d)
def motif(cx, cy, k):
    def P(pts): return [(cx + x * k, cy + y * k) for x, y in pts]
    t = np.linspace(0, np.pi, 24)
    for sg in (-1, 1):
        D.polygon(P([(sg * np.sin(a) ** 1.4 * 13 * (1 - .25 * np.cos(a)), -np.cos(a) * 34 - 6) for a in t]), fill=230)          # the bud
        for (r0, y0, w, tw) in ((34, 6, 11, .9), (26, -26, 8, 1.1), (30, 34, 9, .7)):                                            # leaves that curl outwards
            q = np.linspace(0, 1, 20); c = [(sg * (6 + r0 * u), y0 - 16 * np.sin(u * 2.6) * tw) for u in q]; up = [(x, y - w * np.sin(np.pi * u) ** .8) for (x, y), u in zip(c, q)]; dn = [(x, y + w * .7 * np.sin(np.pi * u) ** .8) for (x, y), u in zip(c, q)]; D.polygon(P(up + dn[::-1]), fill=210)
        D.line(P([(sg * 15 * np.sin(u * 3.1), 30 + 42 * u) for u in np.linspace(0, 1, 16)]), fill=200, width=int(3 * k))
    D.ellipse([cx - 4 * k, cy - 20 * k, cx + 4 * k, cy + 8 * k], fill=40); D.line(P([(0, 2), (0, 26)]), fill=40, width=int(2 * k))
n = 8; c = s * 2 / n
for i in range(-1, n + 1):
    for j in range(-1, n // 2 * 2 + 1): motif((i + .5) * c, (j + .5 * (i % 2) + .25) * c * 1.0, 1.28)
pat = np.asarray(d.resize((s, s), Image.LANCZOS)).astype(float) / 255
old = load('decrepit_wallpaper', 'diff'); wear = load('peeling_painted_wall', 'diff'); on = load('decrepit_wallpaper', 'nor_gl')
g = old.mean(2); dirt = np.clip((g / low(old, 120).mean(2) - 1) * 1.5 + 1, .35, 1.5); big = np.clip(low(old, 40).mean(2) / old.mean() * 1.6 - .6, .5, 1.25)
rub = np.clip(.35 + 1.0 * (rng.random((32, 32))), 0, 1); rub = np.asarray(Image.fromarray((np.tile(rub, (3, 3)) * 255).astype(np.uint8)).resize((s * 3, s * 3), Image.BICUBIC))[s:2 * s, s:2 * s] / 255.
base = np.array([73, 33, 29]) / 255; gold = np.array([112, 80, 52]) / 255; m = (pat * (.35 + .55 * rub))[..., None]; paper = (base * (1 - m) + gold * m) * (dirt * big)[..., None]
l2 = wear.mean(2); tear = np.clip((wear[..., 1] - wear[..., 0] * .72) * 9 - .6, 0, 1)[..., None]; paper = paper * (1 - tear) + load('rough_plaster_broken', 'diff') * .30 * tear
save(paper * .98, 'ph_paper', 84)
nn = (on - .5) * .9 + (load('peeling_painted_wall', 'nor_gl') - .5) * .8; e = np.gradient(pat); nn[..., 0] -= e[1] * .6; nn[..., 1] += e[0] * .6; nn = nn + .5; nn[..., 2] = 1; save(nn, 'ph_paper_n', 78)
# --- an outer wall: the same paper, with wood panels below
w = tone(wood, (58, 34, 21), .55, 1.3); sh = np.concatenate([paper[:672], w[:352]]); Y = 672
def bar(y0, y1, v): sh[y0:y1] *= v
bar(0, 1, 1); sh[Y:Y + 30] *= 1.45; sh[Y + 2:Y + 5] *= 1.5; sh[Y + 28:Y + 36] *= .25; sh[Y - 10:Y] *= np.linspace(1, .45, 10)[:, None, None]; sh[-32:] *= .6; sh[-34:-31] *= 1.9
for i in range(4):
    x0, x1, y0, y1 = i * 256 + 26, i * 256 + 230, Y + 66, Y + 290
    for k in range(9): v = (.42 + .06 * k, 1.5 - .05 * k); sh[y0 + k, x0 + k:x1 - k] *= v[0]; sh[y0 + k:y1 - k, x0 + k] *= v[0]; sh[y1 - k, x0 + k:x1 - k] *= v[1]; sh[y0 + k:y1 - k, x1 - k] *= v[1]
save(sh, 'ph_shell', 84)
# --- floors, ceiling, old metal, stone, bark, soil
save(tone(load('old_wooden_floor_02', 'diff'), (66, 40, 24), .55, 1.15, .3), 'ph_parq'); save(load('old_wooden_floor_02', 'nor_gl'), 'ph_parq_n', 78)
ti = load('checkered_pavement_tiles', 'diff'); save(np.clip((ti - .09) * .62, 0, 1) * [1, .97, .92], 'ph_tile'); save(load('checkered_pavement_tiles', 'nor_gl'), 'ph_tile_n', 78)
save(tone(load('rough_plaster_broken', 'diff', 512), (100, 88, 72), .6, 1., .6), 'ph_plas')
save(tone(load('rusty_metal_04', 'diff', 512), (88, 62, 46), .2, 1.), 'ph_rust'); save(tone(load('green_metal_rust', 'diff', 512), (60, 58, 40), .15, 1.), 'ph_gen')
save(tone(load('concrete_wall_006', 'diff', 512), (108, 109, 104), .5, 1.3), 'ph_stone'); save(tone(load('pine_bark', 'diff', 512), (48, 40, 30), .4, 1.2), 'ph_bark')
# --- fine detail for everything else: r,g = bumps, b = light and dark
def detail(n, name, rot=0, bump=1., con=1.):
    N = nrot(load(n, 'nor_gl', 512, rot), rot); c = load(n, 'diff', 512, rot).mean(2); c = c / (low(np.repeat(c[..., None], 3, 2), 50).mean(2) + 1e-3); c = (c - c.mean()) / (c.std() + 1e-6); o = np.zeros((512, 512, 3)); o[..., :2] = .5 + (N[..., :2] - N[..., :2].mean((0, 1))) * bump; o[..., 2] = .48 + c * .125 * con; save(o, name, 84)
detail('wood_table_worn', 's_wood', 1, 1.6); detail('poly_wool_herringbone', 's_cloth', 0, 1.2, 1.2); detail('rusty_metal_04', 's_metal', 0, .7, .7); detail('worn_plaster_wall', 's_plas', 0, 1., 1.)
# --- an old Persian rug: a woven pattern, worn thin where people walked, on a photo of real dirty carpet
R = 1024; im = Image.new('RGB', (R, R), (74, 20, 18)); D = ImageDraw.Draw(im); NAVY, CREAM, RED, OCH, GRN = (22, 24, 38), (150, 128, 92), (92, 24, 20), (132, 92, 42), (40, 50, 38)
def frame(a, c): D.rectangle([a, a, R - a, R - a], fill=c)
for a, c in ((0, (40, 12, 10)), (14, CREAM), (20, NAVY), (34, RED), (40, CREAM), (44, NAVY), (116, CREAM), (121, RED), (132, OCH), (136, (84, 22, 20))): frame(a, c)
def flower(x, y, r, c1, c2, n=8):
    for k in range(n): a = k * 2 * np.pi / n; D.ellipse([x + np.cos(a) * r * .62 - r * .36, y + np.sin(a) * r * .62 - r * .36, x + np.cos(a) * r * .62 + r * .36, y + np.sin(a) * r * .62 + r * .36], fill=c1)
    D.ellipse([x - r * .34, y - r * .34, x + r * .34, y + r * .34], fill=c2)
for k in range(13):
    t = 80 + k * (R - 160) / 12
    for x, y in ((t, 80), (t, R - 80), (80, t), (R - 80, t)): flower(x, y, 25 if k % 2 == 0 else 17, CREAM if k % 2 else OCH, RED if k % 2 else GRN)
def star(r, n, d, c): D.polygon([(R / 2 + np.sin(a) * r * (1 + d * np.cos(n * a)), R / 2 - np.cos(a) * r * 1.12 * (1 + d * np.cos(n * a))) for a in np.linspace(0, 2 * np.pi, 360)], fill=c)
for sx in (-1, 1):
    for sy in (-1, 1):
        D.polygon([(R / 2 + sx * (376 - q[0]), R / 2 + sy * (376 - q[1])) for q in [(0, 0), (210, 0), (190, 40), (120, 60), (104, 104), (60, 120), (40, 190), (0, 210)]], fill=NAVY); flower(R / 2 + sx * 320, R / 2 + sy * 320, 34, OCH, CREAM)
        for k in range(5): flower(R / 2 + sx * (250 - k * 34), R / 2 + sy * (120 + k * 46), 15, (GRN, CREAM, OCH)[k % 3], RED, 6)
for r, d, c in ((262, .10, CREAM), (254, .10, NAVY), (196, .08, OCH), (190, .08, RED), (122, .12, CREAM), (116, .12, GRN)): star(r, 16 if r > 150 else 8, d, c)
for k in range(16): a = k * np.pi / 8; flower(R / 2 + np.sin(a) * 222, R / 2 - np.cos(a) * 248, 16, CREAM if k % 2 else OCH, RED, 6)
for k in range(8): a = k * np.pi / 4; flower(R / 2 + np.sin(a) * 154, R / 2 - np.cos(a) * 172, 18, CREAM, NAVY, 6)
flower(R / 2, R / 2, 62, OCH, RED, 12); flower(R / 2, R / 2, 32, CREAM, NAVY)
rug = np.asarray(im).astype(float) / 255; yy, xx = np.mgrid[0:R, 0:R]; rug = rug[(yy // 5) * 5 % R, (xx // 5) * 5 % R]            # knots: the pattern is made of little squares
jit = rng.normal(0, 1, (R // 5 + 1, R // 5 + 1)); rug = rug * (1 + .13 * jit[yy // 5, xx // 5])[..., None]; row = rng.normal(0, 1, R // 5 + 1); rug *= (1 + .07 * row[yy // 5])[..., None]
ct = load('dirty_carpet', 'diff').mean(2); ct = ct / ct.mean(); wo = load('poly_wool_herringbone', 'diff').mean(2); wo = wo / wo.mean(); rug = rug * np.clip(.35 + .65 * ct, .5, 1.5)[..., None] * (wo ** 2)[..., None]
w2 = np.asarray(Image.fromarray((rng.random((9, 9)) * 255).astype(np.uint8)).resize((R, R), Image.BICUBIC)) / 255.; wear2 = np.clip(w2 * 1.9 - .95, 0, 1)[..., None]; gy = np.array([.30, .24, .18]) * (ct * wo)[..., None]; rug = rug * (1 - wear2 * .62) + gy * wear2 * .62; rug *= (.72 + .5 * np.asarray(Image.fromarray((rng.random((6, 6)) * 255).astype(np.uint8)).resize((R, R), Image.BICUBIC))[..., None] / 255.)
save(rug * .74, 'ph_rug', 82); save(sh[:, 300:420], 'ph_stub', 84)
