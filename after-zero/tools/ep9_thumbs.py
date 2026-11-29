#!/usr/bin/env python3
"""Ep9 thumbnails from rendered Blender frames: ep9_thumbs.py <frame.jpg> <out.png> <line1> <line2> [accent_hex] [crop x0,y0,x1,y1]"""
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
FON = os.path.join(os.path.dirname(__file__), "..", "blender", "fonts")
src, out, l1, l2 = sys.argv[1:5]
acc = tuple(int(sys.argv[5][i:i + 2], 16) for i in (0, 2, 4)) if len(sys.argv) > 5 else (255, 190, 90)
im = Image.open(src).convert("RGB")
if len(sys.argv) > 6:
    im = im.crop(tuple(int(v) for v in sys.argv[6].split(",")))
im = im.resize((1280, 720), Image.LANCZOS)
im = ImageEnhance.Contrast(im).enhance(1.18)
im = ImageEnhance.Color(im).enhance(1.25)
# darken left side for text
grad = Image.linear_gradient("L").rotate(90).resize((1280, 720))
dark = Image.new("RGB", im.size, (8, 10, 14))
im = Image.composite(im, dark, grad.point(lambda v: int(90 + v * 0.65)))
im = im.convert("RGBA")
f = ImageFont.truetype(os.path.join(FON, "InterDisplay-Black.otf"), 150)
lay = Image.new("RGBA", im.size, (0, 0, 0, 0))
d = ImageDraw.Draw(lay)
for (y, t) in ((300, l1), (450, l2)):
    d.text((58, y + 8), t, font=f, fill=(0, 0, 0, 220), anchor="ls")
lay = lay.filter(ImageFilter.GaussianBlur(10))
im.alpha_composite(lay)
d = ImageDraw.Draw(im)
d.text((54, 300), l1, font=f, fill=acc + (255,), anchor="ls")
d.text((54, 450), l2, font=f, fill=(246, 243, 236, 255), anchor="ls")
d.text((1248, 684), "A F T E R   Z E R O", font=ImageFont.truetype(os.path.join(FON, "InterDisplay-Bold.otf"), 24), fill=(240, 236, 228, 230), anchor="rs")
im.convert("RGB").save(out)
