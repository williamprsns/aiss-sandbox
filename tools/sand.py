"""The photo behind the opening: a sandpit at night, with a notice written by finger and a cat that can't read.

python3 tools/sand.py sand.png Caveat.ttf public/hero

Writes sand.webp, and spade.webp: the handle cut out, so it can stand in front of the demo.
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

src, font, out = sys.argv[1:4]
photo = Image.open(src).convert("RGB")
W, H = photo.size
img = np.asarray(photo).astype(float)
rng = np.random.default_rng(7)


def soft(mask, r):
    return np.asarray(mask.filter(ImageFilter.GaussianBlur(r))).astype(float) / 255


# How deep the sand is pressed: 1 is the bottom of a finger's groove. Everything is squashed, as the sand lies flat.
flat = Image.new("L", (2200, 420))
face = ImageFont.truetype(font, 260)
pen, at = ImageDraw.Draw(flat), 40
for letter in "no CATS please":  # a finger leaves more room between letters than a pen
    pen.text((at, 40), letter, font=face, fill=255, stroke_width=4, stroke_fill=255)
    at += pen.textlength(letter, font=face) + 14
flat = flat.crop(flat.getbbox())
words = flat.resize((640, 124), Image.LANCZOS).rotate(1.5, expand=True, resample=Image.BICUBIC)
deep = Image.new("L", (W, H))
deep.paste(words, (1200, 1034))

paws = Image.new("L", (W, H))
d = ImageDraw.Draw(paws)
steps = 15
for i in range(steps):
    t = i / (steps - 1)
    x = 520 + 1270 * t
    y = 1150 - 235 * t + 26 * np.sin(t * 7) + (9 if i % 2 else -9)
    s = 1.2 - 0.45 * t  # further off, smaller
    d.ellipse((x - 11 * s, y - 6 * s, x + 11 * s, y + 7 * s), fill=235)
    for dx, dy in ((10, -11), (17, -4), (17, 5), (10, 12)):  # toes point the way it walked
        d.ellipse((x + (dx + 3) * s - 4.6 * s, y + dy * s * 0.72 - 3 * s, x + (dx + 3) * s + 4.6 * s, y + dy * s * 0.72 + 3 * s), fill=220)

grain = soft(Image.fromarray((rng.random((H, W)) * 255).astype("uint8")), 1.1)
grain = (grain - grain.mean()) / grain.std()
press = np.clip(soft(deep, 1.7) + soft(paws, 1.7) * 0.9, 0, 1)
bank = np.clip(soft(deep.filter(ImageFilter.MaxFilter(7)), 4) + soft(paws.filter(ImageFilter.MaxFilter(5)), 3) * 0.7, 0, 1) - press
height = bank * 0.55 - press + grain * 0.02 * (press + bank)
# The lamp is off to the right: slopes that face it catch the light.
slope = -np.gradient(height, axis=1) * 6.5 - np.gradient(height, axis=0) * 2.2
touched = np.clip(press * 1.2 + bank * 1.6, 0, 1)
shade = 1 + slope * np.clip(touched * 3, 0, 1) - 0.68 * press + 0.07 * grain * touched
lit = img * np.clip(shade, 0.16, 2.3)[..., None]

# Grade into the page's navy: cool the shadows, keep the lamplight, and lose the edges.
night = np.array([11, 21, 36])
grey = lit.mean(2, keepdims=True)
warm = np.clip((lit[..., :1] - lit[..., 2:]) / 60, 0, 1)
cool = night + (grey * 0.3 + lit * 0.7) * np.array([0.55, 0.62, 0.72])
done = cool * (1 - warm) + (night * 0.55 + lit * np.array([1.12, 1.06, 1.0])) * warm
# The spade keeps its paint, a little brighter, so it matches the one in the logo.
green = np.clip((img[..., 1:2] - np.maximum(img[..., :1] * 1.02, img[..., 2:] * 1.1)) / 9, 0, 1)
green[:, :2040] = 0
green[:340] = 0
green[830:] = 0
green = np.asarray(Image.fromarray((green[..., 0] * 255).astype("uint8")).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(2.5))).astype(float)[..., None] / 255
done = done * (1 - green) + (img * np.array([1.25, 1.95, 1.75]) + 6) * green
fade = np.clip((np.arange(H) - 20) / 420, 0, 1)[:, None, None]  # the sky melts into the page
done = night * (1 - fade) + done * fade
Image.fromarray(np.clip(done, 0, 255).astype("uint8")).save(f"{out}/sand.webp", quality=76, method=6)

# The handle, from its grip down to where the blade starts. Drawn round by hand; the hole is cut out again.
big = Image.new("L", (W * 2, H * 2))
d = ImageDraw.Draw(big)
two = lambda pts: [((x + 1119) * 2, y * 2) for x, y in pts]
d.polygon(two([(945, 384), (952, 368), (966, 357), (985, 351), (1015, 349), (1052, 349), (1074, 353), (1086, 364), (1090, 380), (1086, 404), (1077, 432), (1062, 466), (1043, 500), (1031, 526), (1027, 548), (1024, 580), (1021, 616), (1017, 660), (1013, 700), (1011, 716), (1009, 744), (1006, 780), (948, 780), (949, 744), (949, 716), (952, 700), (957, 660), (962, 616), (966, 580), (969, 548), (968, 524), (961, 500), (950, 466), (944, 432), (943, 404)]), fill=255)
d.polygon(two([(975, 408), (988, 402), (1040, 398), (1053, 396), (1056, 402), (1052, 420), (1040, 446), (1020, 470), (1003, 480), (988, 479), (975, 466), (970, 444), (971, 422)]), fill=0)
mask = big.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))
cut = Image.fromarray(np.clip(done, 0, 255).astype("uint8")).convert("RGBA")
cut.putalpha(mask)
box = (2050, 340, 2220, 780)
cut.crop(box).save(f"{out}/spade.webp", quality=88, method=6)
print(W, H, box)
