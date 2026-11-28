"""Journal page textures (handwritten) for episode 9."""
import os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(ROOT, "blender", "ep9", "tex")
FONT = os.path.join(ROOT, "blender", "fonts", "NothingYouCouldDo-Regular.ttf")
os.makedirs(OUT, exist_ok=True)


def paper(w, h, seed):
    r = random.Random(seed)
    im = Image.new("RGB", (w, h), (214, 199, 165))
    d = ImageDraw.Draw(im)
    for _ in range(26):
        x, y, rr = r.randint(0, w), r.randint(0, h), r.randint(40, 260)
        c = r.randint(-18, 8)
        d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=(196 + c, 178 + c, 138 + c))
    im = im.filter(ImageFilter.GaussianBlur(60))
    d = ImageDraw.Draw(im)
    for y in range(160, h - 60, 62):
        d.line((70, y, w - 70, y), fill=(150, 160, 175), width=2)
    return im


def page(name, left, right, shaky=0.0, seed=0):
    W, H = 2048, 1440
    im = Image.new("RGB", (W, H))
    for k, lines in enumerate((left, right)):
        pg = paper(W // 2, H, seed * 3 + k)
        d = ImageDraw.Draw(pg)
        f = ImageFont.truetype(FONT, 46)
        r = random.Random(seed + k)
        y = 105
        for ln in lines:
            x = 90
            for ch in ln:
                jx = r.uniform(-shaky, shaky) * 6
                jy = r.uniform(-shaky, shaky) * 6
                d.text((x + jx, y + jy), ch, font=f, fill=(48, 40, 52))
                x += d.textlength(ch, font=f) * (1 + r.uniform(-0.04, 0.12) * shaky)
            y += 62
        im.paste(pg, (k * W // 2, 0))
    dd = ImageDraw.Draw(im)
    dd.rectangle((W // 2 - 6, 0, W // 2 + 6, H), fill=(120, 100, 75))
    im = im.filter(ImageFilter.GaussianBlur(0.6))
    im.save(os.path.join(OUT, f"journal_{name}.png"))


def cover():
    W, H = 1024, 1440
    r = random.Random(1)
    im = paper(W, H, 9)
    im = Image.new("RGB", (W, H), (214, 199, 165))
    im.paste(paper(W, H, 9))
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, 120), fill=(214, 199, 165))
    f = ImageFont.truetype(FONT, 92)
    f2 = ImageFont.truetype(FONT, 64)
    d.text((W / 2, 520), "Daniel Brennan", font=f, fill=(40, 34, 48), anchor="mm")
    d.text((W / 2, 680), "September 1979", font=f2, fill=(40, 34, 48), anchor="mm")
    d.text((W / 2, 800), "Cabin journal", font=f2, fill=(70, 60, 70), anchor="mm")
    im = im.filter(ImageFilter.GaussianBlur(0.6))
    im.save(os.path.join(OUT, "journal_cover.png"))


cover()
page("early", ["June 18, 1979", "Flew in with old Pete today.", "Built a fire, ate trout", "for dinner. Best fish of", "my life. Not a soul for", "a hundred miles.", "", "June 30", "Started cutting logs."],
     ["July 22", "Walls are up. Saw a moose", "at the creek this morning,", "standing in the mist like", "a ghost. I watched her", "for an hour.", "", "Aug 9", "Blueberries everywhere."], 0.0, 1)
page("roof", ["September 12th", "Finished the roof today.", "Walt would laugh at my", "carpentry. He always said", "I'd never last a month", "out here.", "", "Little brother,", "I've lasted three."],
     ["Sept 14", "First frost. The aspens", "went gold overnight.", "", "Sept 20", "Long walk north along", "the creek. There's an old", "fire lookout on the hill.", "Might fix it up one day."], 0.05, 2)
page("shaky", ["Oct 3", "Slipped on the rocks by", "the creek. Leg is bad.", "Can't put weight on it.", "", "Oct 9", "Snow. Early this year.", "Food for two weeks", "if I'm careful."],
     ["Oct 15", "Leg won't heal right.", "Made a crutch.", "", "Oct 21", "Cold. So cold at night.", "Burning the chair now.", "Thinking about home a lot.", "About Walt."], 0.6, 3)
page("last", ["Oct 29", "If anyone finds this.", "Follow the creek north,", "to the old fire lookout", "on the hill. From there", "you can see the whole", "valley. I tried to reach", "it. I couldn't. My leg", "won't let me."],
     ["", "Tell Walt I wasn't", "scared.", "", "Tell him it's", "beautiful here.", "", "          - Danny", ""], 1.0, 4)
print("ok")
