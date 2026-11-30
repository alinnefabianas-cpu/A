"""Episode 11 textures: seismograph tablet screens and Amara's island maps."""
import os, random, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "blender", "ep11", "tex")
HAND = os.path.join(ROOT, "blender", "fonts", "NothingYouCouldDo-Regular.ttf")
BOLD = os.path.join(ROOT, "blender", "fonts", "InterDisplay-Bold.otf")
os.makedirs(OUT, exist_ok=True)


def seismo(state):
    W, H = 1600, 1100
    im = Image.new("RGB", (W, H), (6, 12, 10))
    d = ImageDraw.Draw(im)
    for x in range(0, W, 80):
        d.line((x, 120, x, H - 60), fill=(14, 34, 24), width=1)
    for y in range(120, H - 60, 80):
        d.line((0, y, W, y), fill=(14, 34, 24), width=1)
    fb = ImageFont.truetype(BOLD, 44)
    fs = ImageFont.truetype(BOLD, 30)
    d.text((40, 36), "TAVU  ·  SENSOR S2  ·  VERTICAL", font=fb, fill=(120, 230, 150))
    label = {"calm": "QUIET", "swarm": "EARTHQUAKE SWARM", "big": "M 4.8 EVENTS", "tremor": "HARMONIC TREMOR"}[state]
    col = (120, 230, 150) if state == "calm" else (255, 120, 80)
    d.text((W - 40, 40), label, font=fb, fill=col, anchor="ra")
    r = random.Random(state)
    rows = 6
    for row in range(rows):
        y0 = 190 + row * 150
        pts = []
        for x in range(0, W, 2):
            u = x / W
            v = r.gauss(0, 2.0)
            if state == "swarm":
                for c in (0.12, 0.25, 0.31, 0.44, 0.52, 0.58, 0.7, 0.77, 0.83, 0.9, 0.95):
                    c2 = (c + row * 0.037) % 1
                    if 0 <= u - c2 < 0.03:
                        v += math.sin(x * 1.3) * 55 * math.exp(-(u - c2) * 120)
            elif state == "big":
                for c in (0.3, 0.75):
                    c2 = (c + row * 0.05) % 1
                    if 0 <= u - c2 < 0.12:
                        v += math.sin(x * 0.9) * 70 * math.exp(-(u - c2) * 30)
                v += math.sin(x * 2.3) * 4
            elif state == "tremor":
                v += math.sin(x * 0.55) * 26 * (0.8 + 0.2 * math.sin(x * 0.01))
            pts.append((x, y0 + max(-70, min(70, v))))
        d.line(pts, fill=(90, 255, 140), width=3)
    d.text((40, H - 50), "UTC 04:12  ·  BATTERY 9%" if state == "tremor" else "UTC 23:47", font=fs, fill=(80, 160, 110))
    im = im.filter(ImageFilter.GaussianBlur(0.8))
    im.save(os.path.join(OUT, f"seismo_{state}.png"))


def paper(w, h, seed, base=(222, 214, 192)):
    r = random.Random(seed)
    im = Image.new("RGB", (w, h), base)
    d = ImageDraw.Draw(im)
    for _ in range(30):
        x, y, rr = r.randint(0, w), r.randint(0, h), r.randint(40, 300)
        c = r.randint(-20, 6)
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=tuple(v + c for v in base))
    im = im.filter(ImageFilter.GaussianBlur(70))
    d = ImageDraw.Draw(im)
    for x in range(0, w, 48):
        d.line((x, 0, x, h), fill=(185, 190, 196), width=1)
    for y in range(0, h, 48):
        d.line((0, y, w, y), fill=(185, 190, 196), width=1)
    return im


def island_map(phase):
    W, H = 2048, 1464
    im = paper(W, H, 5)
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(HAND, 50)
    fb = ImageFont.truetype(BOLD, 40)
    ink = (40, 40, 60)
    cx, cy = 1024, 760
    sea = (150, 180, 200)
    d.rectangle((0, 0, W, H), outline=None)
    # sea tint
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dl = ImageDraw.Draw(lay)
    dl.rectangle((0, 0, W, H), fill=sea + (70,))
    im.paste(Image.alpha_composite(im.convert("RGBA"), lay).convert("RGB"))
    d = ImageDraw.Draw(im)

    def blob(r_, seed, extra=None):
        rr = random.Random(seed)
        pts = []
        for k in range(90):
            a = k / 90 * 2 * math.pi
            rad = r_ * (1 + 0.06 * math.sin(a * 3 + seed) + 0.04 * math.sin(a * 7 + seed * 2))
            if extra:
                rad += extra(a)
            pts.append((cx + math.cos(a) * rad, cy + math.sin(a) * rad * 0.92))
        return pts
    grow = (lambda a: 140 * math.exp(-((a - 2.3) / 0.45) ** 2)) if phase == "after" else None
    d.polygon(blob(560, 1, grow), fill=(205, 196, 172), outline=ink)
    for k, r_ in enumerate((440, 320, 210, 120)):
        d.line(blob(r_, 2 + k) + [blob(r_, 2 + k)[0]], fill=(150, 130, 105), width=3)
    d.ellipse((cx - 70, cy - 64, cx + 70, cy + 64), outline=ink, width=6, fill=(120, 165, 110) if phase == "route" else (90, 80, 70))
    d.text((cx, cy - 110), "crater", font=f, fill=ink, anchor="mm")
    d.text((80, 70), "TAVU  -  A. Reyes", font=fb, fill=ink)
    # north beach (camp) and south cove
    nb = (cx + 40, cy - 520)
    sc = (cx - 60, cy + 515)
    d.text((nb[0], nb[1] - 50), "north beach (camp)", font=f, fill=ink, anchor="mm")
    d.text((sc[0], sc[1] + 60), "south cove", font=f, fill=ink, anchor="mm")
    d.line((nb[0] - 18, nb[1] - 18, nb[0] + 18, nb[1] + 18), fill=ink, width=6)
    d.line((nb[0] - 18, nb[1] + 18, nb[0] + 18, nb[1] - 18), fill=ink, width=6)
    red = (190, 40, 25)
    if phase == "route":
        flow = [(cx + 20, cy - 70), (cx + 60, cy - 200), (cx + 30, cy - 330), (cx + 70, cy - 470), (nb[0] + 20, nb[1] - 10)]
        d.line(flow, fill=(225, 90, 20), width=26)
        d.text((cx + 120, cy - 300), "LAVA", font=fb, fill=(200, 70, 20))
        route = []
        for k in range(41):
            u = k / 40
            a = -math.pi / 2 - u * math.pi * 0.95
            rr = 420 + 60 * math.sin(u * 3)
            route.append((cx + math.cos(a) * rr * 0.9 + 40 * (1 - u), cy + math.sin(a) * rr * 0.9))
        for a_, b_ in zip(route[:-1:2], route[1::2]):
            d.line((a_, b_), fill=red, width=9)
        d.text((cx - 560, cy - 40), "3 km at night", font=f, fill=red)
    else:
        d.text((cx - 640, cy + 360), "new land", font=fb, fill=red)
        d.text((cx - 700, cy + 420), "NOAH'S SHORE", font=ImageFont.truetype(HAND, 84), fill=red)
        d.line((sc[0] - 30, sc[1] - 30, sc[0] + 30, sc[1] + 30), fill=red, width=7)
        d.text((sc[0] + 50, sc[1] - 10), "(buried, 20 m)", font=f, fill=red)
    im = im.filter(ImageFilter.GaussianBlur(0.8))
    im.save(os.path.join(OUT, f"map_{phase}.png"))


if __name__ == "__main__":
    for s in ("calm", "swarm", "big", "tremor"):
        seismo(s)
    for ph in ("route", "after"):
        island_map(ph)
    print("ok", sorted(os.listdir(OUT)))
