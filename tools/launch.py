"""Two backgrounds for the front page.

python3 tools/launch.py launch.png public/hero

pad.webp: the launch pad with the pencil taken off it. pencil.webp: the pencil, so it can leave.
paper.webp: a folded blueprint with a coffee ring, for the workshop.
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1:3]
NIGHT = np.array([11, 21, 36.0])
im = Image.open(src).convert("RGB")
a = np.asarray(im).astype(float)
H, W, _ = a.shape
L, R, TOP, FOOT = 1924, 2028, 130, 1056

# The sky behind the pencil is smooth, so it is filled in from the columns just to its left.
sky = np.asarray(im.filter(ImageFilter.GaussianBlur(6))).astype(float)[:, L - 26 : L - 14].mean(1, keepdims=True)
# Lower down there is steam, borrowed from just beside the stand.
shift = R - L + 4
steam = np.zeros((H, W, 3)) + sky
steam[:, L - 8 : R + 8] = a[:, L - 8 - shift : R + 8 - shift]
low_mix = np.clip((np.arange(H) - 935) / 60, 0, 1)[:, None, None]
sky = sky * (1 - low_mix) + steam * low_mix
mask = Image.new("L", (W, H))
d = ImageDraw.Draw(mask)
d.polygon([(1976, 136), (1981, 156), (1988, 191), (2012, 286), (2018, 302), (2020, FOOT), (1932, FOOT), (1935, 302), (1940, 286), (1964, 191), (1971, 156)], fill=255)
wide = np.asarray(mask.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.5))).astype(float)[..., None] / 255
rng = np.random.default_rng(1)
empty = a * (1 - wide) + (sky + rng.normal(0, 1.6, (H, W, 1))) * wide


def grade(x):  # softer lamps, and a sky that is the page's own navy
    warm = np.clip((x[..., :1] - x[..., 2:]) / 60, 0, 1)
    y = (NIGHT + (x - np.array([3, 17, 44])) * 0.75) * (1 - warm) + (NIGHT * 0.6 + x * np.array([0.8, 0.77, 0.74])) * warm
    return np.clip(y, 0, 255)


side = np.clip(np.arange(W) / 500, 0, 1)[None, :, None]
top = np.clip(np.arange(H) / 160, 0, 1)[:, None, None]
low = np.clip((H - np.arange(H)) / 130, 0, 1)[:, None, None]
Image.fromarray((NIGHT + (grade(empty) - NIGHT) * side * top * low).astype("uint8")).resize((1920, round(H * 1920 / W)), Image.LANCZOS).save(f"{out}/pad.webp", quality=76, method=6)

# The pencil in the house green.
p = a.copy()
paint = np.clip((p[..., 1:2] - np.maximum(p[..., :1], p[..., 2:])) / 24, 0, 1)
light = p.max(2, keepdims=True) / 150
p = p * (1 - paint) + np.array([70, 148, 114]) * light * paint
cut = Image.fromarray(np.clip(p * 0.92, 0, 255).astype("uint8")).convert("RGBA")
cut.putalpha(mask.filter(ImageFilter.GaussianBlur(0.8)))
cut.crop((L, TOP, R, FOOT)).save(f"{out}/pencil.webp", quality=88, method=6)
print("pencil box %", [round(100 * v, 3) for v in (L / W, TOP / H, (R - L) / W, (FOOT - TOP) / H)])

# Blueprint: fibres, two folds each way, a lamp from the top left, and where the cup from the main site stood.
w, h = 1600, 1200
noise = lambda r, s: np.asarray(Image.fromarray((rng.random((h, w)) * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(r))).astype(float) - 127
paper = noise(0.7, 1) * 0.06 + noise(3, 1) * 0.35 + noise(28, 1) * 1.3
yy, xx = np.mgrid[0:h, 0:w].astype(float)
for at, axis in ((w / 3, xx), (2 * w / 3, xx), (h / 2, yy)):
    off = axis - at + 3 * np.sin((yy if axis is xx else xx) / 90) * 0.5
    wear = 0.55 + 0.45 * np.clip(noise(9, 1) / 6 + 0.6, 0, 1)
    paper += 15 * np.exp(-(off / 1.3) ** 2) * wear - 10 * np.exp(-((off - 4) / 5) ** 2) + np.where(off > 0, -2.2, 0) * np.exp(-np.abs(off) / 160)
cx, cy = w * 0.9, h * 0.85
rad = np.hypot(xx - cx, (yy - cy)) + noise(16, 1) * 0.25
ang = np.arctan2(yy - cy, xx - cx)
ring = np.exp(-((rad - 78) / 3.2) ** 2) * (0.55 + 0.45 * np.sin(ang * 1.5 + 0.7)) + 0.35 * np.exp(-((rad - 74) / 8) ** 2)
lamp = np.exp(-(((xx - w * 0.12) / (w * 0.75)) ** 2 + ((yy - h * 0.05) / (h * 0.8)) ** 2))
base = np.array([17, 40, 74.0]) * (0.66 + 0.5 * lamp[..., None]) + np.array([10, 7, 0]) * lamp[..., None]
sheet = base + paper[..., None] * np.array([0.9, 1.0, 1.1]) - ring[..., None] * np.array([2, 14, 30])
Image.fromarray(np.clip(sheet, 0, 255).astype("uint8")).save(f"{out}/paper.webp", quality=70, method=6)

# The same paper as a long roll for phones. Everything wraps, so it repeats down the page without a join.
w, h = 1000, 2000


def roll(r):
    n = (rng.random((h, w)) * 255).astype("uint8")
    pad = 4 * int(r + 1)
    return np.asarray(Image.fromarray(np.pad(n, pad, mode="wrap")).filter(ImageFilter.GaussianBlur(r))).astype(float)[pad:-pad, pad:-pad] - 127


paper = roll(0.7) * 0.06 + roll(3) * 0.35 + roll(28) * 0.9
yy, xx = np.mgrid[0:h, 0:w].astype(float)
wave = 1.5 * np.sin(2 * np.pi * (yy * 3 / h))
for off in (xx - w / 2 + wave, yy - h * 0.25, yy - h * 0.75):
    wear = 0.55 + 0.45 * np.clip(roll(9) / 6 + 0.6, 0, 1)
    paper += 14 * np.exp(-(off / 1.4) ** 2) * wear - 9 * np.exp(-((off - 4) / 5) ** 2)
rad = np.hypot(xx - w * 0.8, yy - h * 0.62) + roll(16) * 0.25
ang = np.arctan2(yy - h * 0.62, xx - w * 0.8)
ring = np.exp(-((rad - 105) / 4) ** 2) * (0.55 + 0.45 * np.sin(ang + 0.7)) + 0.35 * np.exp(-((rad - 100) / 9) ** 2)
sheet = np.array([17, 40, 74.0]) * 0.92 + paper[..., None] * np.array([0.9, 1.0, 1.1]) - ring[..., None] * np.array([2, 14, 30])
Image.fromarray(np.clip(sheet, 0, 255).astype("uint8")).save(f"{out}/paper-phone.webp", quality=66, method=6)
