"""Episode 10 textures: Lena's notebook (sleep tally) and her cave survey maps."""
import os, random, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "blender", "ep10", "tex")
HAND = os.path.join(ROOT, "blender", "fonts", "NothingYouCouldDo-Regular.ttf")
BOLD = os.path.join(ROOT, "blender", "fonts", "InterDisplay-Bold.otf")
os.makedirs(OUT, exist_ok=True)


def paper(w, h, seed, base=(214, 205, 180), grid=False):
    r = random.Random(seed)
    im = Image.new("RGB", (w, h), base)
    d = ImageDraw.Draw(im)
    for _ in range(30):
        x, y, rr = r.randint(0, w), r.randint(0, h), r.randint(40, 300)
        c = r.randint(-22, 6)
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=tuple(v + c for v in base))
    im = im.filter(ImageFilter.GaussianBlur(70))
    d = ImageDraw.Draw(im)
    if grid:
        for x in range(0, w, 48):
            d.line((x, 0, x, h), fill=(170, 180, 190), width=1)
        for y in range(0, h, 48):
            d.line((0, y, w, y), fill=(170, 180, 190), width=1)
    else:
        for y in range(160, h - 60, 62):
            d.line((70, y, w - 70, y), fill=(150, 160, 175), width=2)
    # mud smudges (it's a cave notebook)
    sm = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ds = ImageDraw.Draw(sm)
    for _ in range(6):
        x, y, rr = r.randint(0, w), r.randint(0, h), r.randint(15, 70)
        ds.ellipse((x - rr, y - rr * 0.6, x + rr, y + rr * 0.6), fill=(120, 95, 70, 70))
    sm = sm.filter(ImageFilter.GaussianBlur(12))
    im = im.convert("RGBA")
    im.alpha_composite(sm)
    return im.convert("RGB").filter(ImageFilter.GaussianBlur(1.0))


def tally(n, eleven=False):
    W, H = 2048, 1440
    im = Image.new("RGB", (W, H))
    left = paper(W // 2, H, 1)
    right = paper(W // 2, H, 2)
    d = ImageDraw.Draw(left)
    f = ImageFont.truetype(HAND, 50)
    d.text((90, 100), "Zmajeva Jama", font=f, fill=(48, 40, 52))
    d.text((90, 168), "trapped above the lake", font=f, fill=(48, 40, 52))
    d.text((90, 290), "SLEEPS:", font=f, fill=(48, 40, 52))
    r = random.Random(4)
    for k in range(n):
        x = 110 + k * 64 + (k // 5) * 30
        if k % 5 == 4:
            d.line((x - 260, 470, x + 10, 380), fill=(40, 34, 46), width=7)
        else:
            d.line((x + r.uniform(-6, 6), 370, x + r.uniform(-6, 6), 480), fill=(40, 34, 46), width=7)
    d.text((90, 560), "4 bars  -  1/4 each sleep", font=f, fill=(48, 40, 52))
    d.text((90, 630), "batteries: ~10 h left", font=f, fill=(48, 40, 52))
    d.text((90, 760), "water dropping. mark -3 cm", font=f, fill=(48, 40, 52))
    d2 = ImageDraw.Draw(right)
    d2.text((90, 100), "Noah: Arctic, ocean, desert,", font=f, fill=(48, 40, 52))
    d2.text((90, 168), "space, forest... and now this", font=f, fill=(48, 40, 52))
    d2.text((90, 300), "air moves to the back wall?", font=f, fill=(48, 40, 52))
    if eleven:
        fr = ImageFont.truetype(HAND, 150)
        d.text((560, 300), "11", font=fr, fill=(170, 30, 25))
        d.ellipse((520, 290, 800, 520), outline=(170, 30, 25), width=8)
        d.text((830, 420), "days?!", font=f, fill=(170, 30, 25))
    im.paste(left, (0, 0))
    im.paste(right, (W // 2, 0))
    dd = ImageDraw.Draw(im)
    dd.line((W // 2, 0, W // 2, H), fill=(120, 105, 85), width=6)
    name = f"tally_{n}{'_11' if eleven else ''}.png"
    im.save(os.path.join(OUT, name))


def cave_map(phase):
    W, H = 2048, 1464
    im = paper(W, H, 9, base=(222, 215, 195), grid=True)
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(HAND, 46)
    fb = ImageFont.truetype(BOLD, 40)
    ink = (40, 40, 60)

    def passage(pts, w, col=ink, fill=(205, 195, 170)):
        for a, b in zip(pts[:-1], pts[1:]):
            d.line((a, b), fill=col, width=w + 8)
        for a, b in zip(pts[:-1], pts[1:]):
            d.line((a, b), fill=fill, width=w)
    entrance = [(150, 1250), (320, 1150), (480, 1080), (640, 1010)]
    passage(entrance, 40)
    passage([(640, 1010), (760, 980)], 16)                 # the Throat
    d.ellipse((760, 520, 1380, 1160), outline=ink, width=8, fill=(205, 195, 170))   # Cathedral
    d.ellipse((1000, 640, 1360, 1080), fill=(110, 140, 165))   # lake
    d.text((120, 1290), "ENTRANCE", font=fb, fill=ink)
    d.text((610, 930), "Throat", font=f, fill=ink)
    d.text((960, 1175), "Cathedral", font=f, fill=ink)
    d.text((1100, 820), "lake", font=f, fill=(240, 240, 240))
    d.text((80, 80), "ZMAJEVA JAMA  -  survey L. Kovac", font=fb, fill=ink)
    # the crack at the back wall
    d.line((860, 600, 840, 520), fill=ink, width=6)
    if phase == "crack":
        d.ellipse((780, 450, 930, 640), outline=(190, 30, 25), width=8)
        d.text((560, 380), "crack - dead end?", font=f, fill=(190, 30, 25))
    if phase in ("full", "named"):
        way = [(840, 520), (800, 400), (870, 300), (1000, 250), (1180, 200), (1400, 230), (1600, 160), (1780, 120)]
        passage(way, 18, col=(170, 30, 25), fill=(235, 190, 170))
        for k in range(5):
            x, y = 1150 + k * 130, 330 + (k % 2) * 60
            passage([(x, y), (x + 60, y + 120)], 12, col=(170, 30, 25), fill=(235, 190, 170))
        d.ellipse((1760, 95, 1810, 145), fill=(240, 230, 120), outline=ink, width=4)
        d.text((1640, 160), "shaft (daylight)", font=f, fill=ink)
        d.text((1500, 760), "+4 km", font=fb, fill=(170, 30, 25))
    if phase == "named":
        fh = ImageFont.truetype(HAND, 84)
        d.text((1420, 640), "THE WAY BACK", font=fh, fill=(170, 30, 25))
    im.save(os.path.join(OUT, f"map_{phase}.png"))


if __name__ == "__main__":
    tally(3)
    tally(6)
    tally(6, eleven=True)
    for ph in ("crack", "full", "named"):
        cave_map(ph)
    print("ok", sorted(os.listdir(OUT)))
