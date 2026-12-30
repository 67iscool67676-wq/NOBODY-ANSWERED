"""Seamless surface detail used on every model: python surface.py <models folder>
s_cloth, s_metal, s_pore, s_wood: red/green = slope, blue = height.   s_dirt: red = stains, green = cracks"""
import sys, numpy as np
from PIL import Image
S = 512; rs = np.random.RandomState(5)
fx = np.fft.fftfreq(S)[None, :] * S; fy = np.fft.fftfreq(S)[:, None] * S
def noise(lo, hi, ax=1., ay=1., p=1.):          # periodic noise with features between S/hi and S/lo pixels
    k = np.sqrt((fx * ax) ** 2 + (fy * ay) ** 2); f = np.where((k >= lo) & (k <= hi), 1 / np.maximum(k, 1) ** p, 0)
    a = np.real(np.fft.ifft2(np.fft.fft2(rs.randn(S, S)) * f)); return a / a.std()
def n01(a, c=2.5): return np.clip(a / (2 * c) + .5, 0, 1)
def worley(n):                                  # distance to nearest and second nearest point, wrapping round
    p = rs.rand(n, 2) * S; y, x = np.mgrid[0:S, 0:S]; d1 = np.full((S, S), 1e9); d2 = d1.copy()
    for q in p:
        dx = np.abs(x - q[0]); dx = np.minimum(dx, S - dx); dy = np.abs(y - q[1]); dy = np.minimum(dy, S - dy); d = np.hypot(dx, dy)
        d2 = np.where(d < d1, d1, np.minimum(d2, d)); d1 = np.minimum(d1, d)
    return d1, d2
y, x = np.mgrid[0:S, 0:S] / S
# cloth: over-under threads, some thick, some worn thin
N = 32; w = noise(1, 6) * .0035; u = (x + w) * N; v = (y + noise(1, 6) * .0035) * N
tu = .75 + .5 * rs.rand(N)[np.floor(u).astype(int) % N]; tv = .75 + .5 * rs.rand(N)[np.floor(v).astype(int) % N]
a = np.abs(np.sin(np.pi * u)) ** .7 * tu; b = np.abs(np.sin(np.pi * v)) ** .7 * tv; o = np.sin(np.pi * u + np.pi * np.floor(v)) * .5
o = ((np.floor(u) + np.floor(v)) % 2); cloth = np.where(o > 0, a * (.55 + .45 * np.abs(np.sin(np.pi * v))), b * (.55 + .45 * np.abs(np.sin(np.pi * u))))
cloth = np.clip(cloth * .75 + noise(40, 200) * .05 + noise(2, 9) * .05, 0, 1)
# metal: long thin scratches, dents, rust pits
metal = np.full((S, S), .62)
for i in range(420):
    L = rs.randint(20, 240); t = rs.rand() * np.pi * 2; p = rs.rand(2) * S; q = np.arange(L); c = rs.normal(0, .004); an = t + q * c
    X = (p[0] + np.cumsum(np.cos(an))).astype(int) % S; Y = (p[1] + np.cumsum(np.sin(an))).astype(int) % S; metal[Y, X] -= rs.uniform(.06, .4) * np.sin(np.linspace(0, np.pi, L))
d1, _ = worley(240); metal += noise(3, 18) * .035 - np.clip(1 - d1 / rs.uniform(4, 7), 0, 1) * .3 * (noise(2, 7) > .3); metal = np.clip(metal, 0, 1)
# pores, pits and lumps: plaster, bone, skin, stone, paper
d1, d2 = worley(900); pore = np.clip(.62 + noise(6, 60, p=.8) * .09 + noise(60, 220, p=.3) * .045 - np.clip(1 - d1 / 3.6, 0, 1) * .4, 0, 1)
# wood grain along y: long fibres, rings, open pores
ring = np.sin((x * 9 + noise(1, 5, 1, 5) * .16) * 2 * np.pi); wood = .5 + ring * .1 + noise(8, 250, 1, 14, .55) * .13
f = noise(50, 250, 1, 11, .1); wood = np.clip(wood - np.clip(f - 1.25, 0, 1) * .5, 0, 1)
stain = n01(noise(1, 40, p=1.45), 2.1); d1, d2 = worley(70); wx = noise(4, 40) * 1.6; e = d2 - d1 + wx
crack = 1 - np.clip(1 - e / 2.2, 0, 1) * (n01(noise(1, 5), 1.2) ** .8)
from scipy.ndimage import gaussian_filter as G
crack = np.clip(G(crack, .7, mode='wrap'), 0, 1)
def pic(n, h, soft=.6):                          # red/green: which way the surface leans, blue: how high it is
    h = G(h, soft, mode='wrap'); a = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2; b = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
    o = np.dstack([np.clip(a * 1.6 + .5, 0, 1), np.clip(b * 1.6 + .5, 0, 1), np.clip(h, 0, 1)]); Image.fromarray((o * 255).astype('u1')).save(f'{sys.argv[1]}/s_{n}.jpg', quality=88, subsampling=0)
pic('cloth', cloth, .8); pic('metal', metal, .7); pic('pore', pore, .9); pic('wood', wood, .8)
Image.fromarray((np.dstack([stain, crack, stain * 0]) * 255).astype('u1')).save(f'{sys.argv[1]}/s_dirt.jpg', quality=85, subsampling=0)
