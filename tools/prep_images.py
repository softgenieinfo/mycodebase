"""Cut web-sized brand images from the original logo (originals are never changed).

Source: ../softgenie-promo/assets/logo-trim.png (cleaned copy of the logo the user sent).
Output: ../site/assets/img/*.webp|png
Run:    python tools/prep_images.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(r"C:\Users\K S Indra Kumar\projects\schoolERP\softgenie-promo") / "assets" / "logo-trim.png"
OUT = ROOT / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

img = Image.open(SRC).convert("RGBA")
w, h = img.size

# white background -> transparent (soft edge so anti-aliasing stays clean)
px = img.load()
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        m = min(r, g, b)
        if m > 235:
            na = int(max(0, 255 - (m - 235) * 255 / 20))
            px[x, y] = (r, g, b, min(a, na))

# find horizontal bands of ink (emblem / wordmark / tagline)
alpha = img.getchannel("A")
rows = [any(alpha.getpixel((x, y)) > 40 for x in range(0, w, 2)) for y in range(h)]
bands, start = [], None
for y, ink in enumerate(rows + [False]):
    if ink and start is None:
        start = y
    elif not ink and start is not None:
        if y - start > 8:
            bands.append((start, y))
        start = None
# merge bands separated by small gaps (letters with dots, etc.)
merged = []
for b in bands:
    if merged and b[0] - merged[-1][1] < 6:
        merged[-1] = (merged[-1][0], b[1])
    else:
        merged.append(b)
print("bands:", merged)
emblem_band, word_band, tag_band = merged[0], merged[1], merged[-1]


def crop_band(band, pad=6):
    part = img.crop((0, max(0, band[0] - pad), w, min(h, band[1] + pad)))
    return part.crop(part.getbbox())


def save(im, name, width):
    ratio = width / im.width
    im = im.resize((width, round(im.height * ratio)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=80, method=6)
    im.save(OUT / f"{name}.png", optimize=True)
    print(name, im.size)
    return im


emblem = crop_band(emblem_band)
word = crop_band(word_band)
tag = crop_band(tag_band)

save(emblem, "emblem-96", 96)      # header
save(emblem, "emblem-512", 512)    # hero / big use
save(word, "wordmark-360", 360)    # header wordmark (with .in)

# wordmark without ".in": keep everything before the last three ink column runs (".", "i", "n")
wa = word.getchannel("A")
cols = [any(wa.getpixel((x, y)) > 40 for y in range(word.height)) for x in range(word.width)]
runs, s0 = [], None
for x, ink in enumerate(cols + [False]):
    if ink and s0 is None:
        s0 = x
    elif not ink and s0 is not None:
        runs.append((s0, x)); s0 = None
print("letter runs:", runs[-5:])
noin = word.crop((0, 0, runs[-4][1], word.height))
noin = noin.crop(noin.getbbox())
save(noin, "wordmark-noin-300", 300)

# full stacked logo without ".in": emblem / softgenie / tagline (tagline width sets the canvas)
def stacked(width_px):
    tg = tag.copy()
    W = tg.width
    wm = noin.resize((round(W * 0.78), round(noin.height * W * 0.78 / noin.width)), Image.LANCZOS)
    em = emblem.resize((round(W * 0.42), round(emblem.height * W * 0.42 / emblem.width)), Image.LANCZOS)
    gap1, gap2 = round(W * 0.05), round(W * 0.03)
    H = em.height + gap1 + wm.height + gap2 + tg.height
    cv = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    y = 0
    for part, g in ((em, gap1), (wm, gap2), (tg, 0)):
        cv.paste(part, ((W - part.width) // 2, y), part); y += part.height + g
    return cv
full_noin = stacked(640)
save(full_noin, "logo-noin-640", 640)
save(img.crop(img.getbbox()), "logo-full-640", 640)  # footer / share

# favicons + share card
sq = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
e = emblem.copy()
e.thumbnail((440, 440), Image.LANCZOS)
sq.paste(e, ((512 - e.width) // 2, (512 - e.height) // 2), e)
sq.resize((32, 32), Image.LANCZOS).save(OUT.parent / "favicon-32.png")
bg = Image.new("RGBA", (180, 180), (237, 236, 230, 255))
t = emblem.copy(); t.thumbnail((140, 140), Image.LANCZOS)
bg.paste(t, ((180 - t.width) // 2, (180 - t.height) // 2), t)
bg.convert("RGB").save(OUT.parent / "apple-touch-icon.png")

og = Image.new("RGB", (1200, 630), (237, 236, 230))
full = full_noin.copy(); full.thumbnail((760, 520), Image.LANCZOS)
og.paste(full, ((1200 - full.width) // 2, (630 - full.height) // 2), full)
og.save(OUT / "og-card.jpg", quality=86)
print("done")
