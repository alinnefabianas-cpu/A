#!/usr/bin/env python3
"""Compose Blender plates + animated layers into the episode picture (1920x1080, 30 fps).

usage: compose3d.py <timeline.json> <render_dir> <out.mp4> [--from N --to M] [--script path.py]
For each shot: bg.jpg (2400x1350) + layer/####.png (12 fps, 1920x1080 RGBA) ->
alpha composite, fire flicker, 2D camera move (zoom/pan), text overlays (title/chapter/end card).
"""
import json, math, os, subprocess, sys, runpy
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FONTS = os.path.join(ROOT, "blender", "fonts")
W, H = 1920, 1080
FPS = 30


def font(name, size):
    return ImageFont.truetype(os.path.join(FONTS, name), size)


def smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def vnoise(t, seed=0.0):
    return (math.sin(t * 7.1 + seed) * 0.5 + math.sin(t * 13.7 + seed * 2.1) * 0.3 + math.sin(t * 23.3 + seed * 0.7) * 0.2)


def shadow_text(img, xy, txt, f, fill=(244, 241, 234), anchor="mm", blur=14, spacing=0, alpha=255):
    lay = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(lay)
    d.text((xy[0], xy[1] + 6), txt, font=f, fill=(0, 0, 0, int(200 * alpha / 255)), anchor=anchor)
    lay = lay.filter(ImageFilter.GaussianBlur(blur))
    d = ImageDraw.Draw(lay)
    d.text(xy, txt, font=f, fill=fill + (alpha,), anchor=anchor)
    img.alpha_composite(lay)


def overlay_for(shot, script):
    """Static RGBA text overlay for a shot, or None."""
    v, p = shot["visual"], shot["p"]
    if v == "title":
        im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        title = p.get("title", "")
        words = title.split()
        mid = len(words) // 2 + (1 if len(words) % 2 else 0)
        l1, l2 = " ".join(words[:mid]), " ".join(words[mid:])
        f = font("InterDisplay-Black.otf", 104)
        shadow_text(im, (W / 2, H / 2 - 62), l1, f)
        shadow_text(im, (W / 2, H / 2 + 62), l2, f)
        shadow_text(im, (W / 2, H / 2 + 175), "AFTER ZERO", font("InterDisplay-Bold.otf", 30), fill=(244, 200, 140))
        return im
    if v == "chapter":
        im = Image.new("RGBA", (W, H), (0, 0, 0, 90))
        shadow_text(im, (W / 2, H / 2 - 70), f"CHAPTER {p['num']}", font("InterDisplay-Bold.otf", 34), fill=(244, 200, 140))
        shadow_text(im, (W / 2, H / 2 + 10), p["title"], font("InterDisplay-Black.otf", 120))
        return im
    if v == "endCard":
        im = Image.new("RGBA", (W, H), (0, 0, 0, 110))
        if p.get("question"):
            q = p.get("q", "").replace("<i>", "").replace("</i>", "").split("<br />")
            f = font("InterDisplay-Black.otf", 96)
            for k, l in enumerate(q):
                shadow_text(im, (W / 2, H / 2 - 120 + k * 112), l, f)
            shadow_text(im, (W / 2, H / 2 + 170), "TELL US IN THE COMMENTS", font("InterDisplay-Bold.otf", 34), fill=(244, 200, 140))
        else:
            shadow_text(im, (W / 2, H / 2 - 30), "AFTER ZERO", font("InterDisplay-Black.otf", 120))
            shadow_text(im, (W / 2, H / 2 + 70), "WHEN EVERYTHING ENDS, THE STORY BEGINS", font("InterDisplay-Bold.otf", 30), fill=(244, 200, 140))
        f2 = font("Inter-Medium.otf", 22)
        shadow_text(im, (W / 2, H - 46), "This story is fiction. Characters and events are invented.", f2, fill=(220, 215, 205), blur=6)
        return im
    return None


class ShotSource:
    def __init__(self, shot_dir, shot):
        self.d = shot_dir
        self.meta = json.load(open(os.path.join(shot_dir, "meta.json")))
        bg = Image.open(os.path.join(shot_dir, "bg.jpg")).convert("RGB")
        if bg.size != (2400, 1350):
            bg = bg.resize((2400, 1350), Image.BICUBIC)
        self.bg = np.asarray(bg).astype(np.float32)
        self.n = self.meta.get("layer_frames", 0)
        self.rfps = self.meta.get("rfps", 12)
        self.cache = {}
        self.webm = os.path.join(shot_dir, "layer.webm")
        self.proc = None
        self.pos = -1
        self.last = None
        self.dur = shot["dur"]
        self.move = self.meta.get("move", [1, 1.06, 0, 0, 0, 0])
        self.flicker = self.meta.get("flicker", 0.0)
        self.fx = self.meta.get("fx", {}) or {}
        self.rain = None
        if self.fx.get("rain"):
            import random as _r
            rr = _r.Random(len(shot_dir))
            lay = Image.new("L", (W, H * 2), 0)
            d = ImageDraw.Draw(lay)
            for _ in range(int(2600 * self.fx["rain"])):
                x, y = rr.uniform(-100, W + 100), rr.uniform(0, H * 2)
                L = rr.uniform(30, 80)
                d.line((x, y, x - L * 0.18, y + L), fill=int(rr.uniform(40, 120)), width=1 if rr.random() < 0.7 else 2)
            lay = lay.filter(ImageFilter.GaussianBlur(0.8))
            self.rain = np.asarray(lay).astype(np.float32) / 255.0
        self.ash = None
        if self.fx.get("ash"):
            import random as _r
            rr = _r.Random(len(shot_dir) * 3)
            lay = Image.new("L", (W, H * 2), 0)
            d = ImageDraw.Draw(lay)
            for _ in range(int(1800 * self.fx["ash"])):
                x, y = rr.uniform(0, W), rr.uniform(0, H * 2)
                r_ = rr.uniform(1.0, 3.2) if rr.random() < 0.85 else rr.uniform(3.5, 6)
                d.ellipse((x - r_, y - r_ * 0.8, x + r_, y + r_ * 0.8), fill=int(rr.uniform(70, 170)))
            lay = lay.filter(ImageFilter.GaussianBlur(1.2))
            self.ash = np.asarray(lay).astype(np.float32) / 255.0
        self.shake = float(self.fx.get("shake", 0.0))
        self.flash_col = np.array(self.fx.get("flash_col", [1.0, 1.0, 1.0]), dtype=np.float32)
        self.bolts = []
        if self.fx.get("lightning"):
            import random as _r
            rr = _r.Random(len(shot_dir) * 7)
            t = rr.uniform(0.8, 2.5)
            while t < self.dur / FPS:
                self.bolts.append(t)
                t += rr.uniform(2.5, 6.0) / max(0.2, self.fx["lightning"])

    def comp(self, k):
        if k in self.cache:
            return self.cache[k]
        if self.n == 0:
            out = self.bg
        else:
            k = min(k, self.n - 1)
            if os.path.exists(self.webm):
                ly = self.read_webm(k)
            else:
                ly = Image.open(os.path.join(self.d, "layer", f"{k:04d}.png")).convert("RGBA")
            ly = ly.resize((2400, 1350), Image.BICUBIC)
            a = np.asarray(ly).astype(np.float32)
            al = a[..., 3:4] / 255.0
            out = self.bg * (1 - al) + a[..., :3] * al
        self.cache = {k: out}
        return out

    def read_webm(self, k):
        if self.proc is None:
            with Image.open(os.path.join(self.d, "bg.jpg")):
                pass
            info = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0",
                                   self.webm], capture_output=True, text=True).stdout.strip().split(",")
            self.lw, self.lh = int(info[0]), int(info[1])
            self.proc = subprocess.Popen(["ffmpeg", "-v", "error", "-c:v", "libvpx-vp9", "-i", self.webm, "-f", "rawvideo", "-pix_fmt", "rgba", "-"],
                                         stdout=subprocess.PIPE)
        while self.pos < k:
            buf = self.proc.stdout.read(self.lw * self.lh * 4)
            if len(buf) < self.lw * self.lh * 4:
                break
            self.last = Image.frombytes("RGBA", (self.lw, self.lh), buf)
            self.pos += 1
        return self.last

    def close(self):
        if self.proc:
            self.proc.kill()

    def frame(self, j):
        t = j / FPS
        k = min(self.n - 1, int(t * self.rfps)) if self.n else 0
        img = self.comp(k)
        z0, z1, x0, y0, x1, y1 = self.move
        u = smooth(j / max(1, self.dur - 1)) * 0.85 + (j / max(1, self.dur - 1)) * 0.15
        z = z0 + (z1 - z0) * u
        cx = 1200 + (x0 + (x1 - x0) * u) * 2400
        cy = 675 + (y0 + (y1 - y0) * u) * 1350
        cw, ch = 2400 / z, 1350 / z
        if self.shake:
            cx += self.shake * 40 * vnoise(t, 11.0)
            cy += self.shake * 30 * vnoise(t + 7.3, 13.0)
        cx = min(max(cx, cw / 2), 2400 - cw / 2)
        cy = min(max(cy, ch / 2), 1350 - ch / 2)
        sx = cw / W
        im = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
        out = im.transform((W, H), Image.AFFINE, (sx, 0, cx - cw / 2, 0, sx, cy - ch / 2), resample=Image.BICUBIC)
        if self.flicker:
            f = 1.0 + self.flicker * vnoise(t, 3.0)
            a = np.asarray(out).astype(np.float32) * f
            out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        if self.rain is not None or self.bolts or self.ash is not None:
            a = np.asarray(out).astype(np.float32)
            fl = 0.0
            for b in self.bolts:
                dt = t - b
                if 0 <= dt < 0.45:
                    fl = max(fl, (1.0 if dt < 0.06 else 0.0) + 0.6 * math.exp(-dt * 9) * (1 + 0.5 * math.sin(dt * 90)))
            if fl:
                a = a * (1 + fl * 1.3 * self.flash_col) + fl * 40 * self.flash_col
            if self.rain is not None:
                off = int((j * 38) % H)
                rl = self.rain[H - off: 2 * H - off] if off else self.rain[H:2 * H]
                a = a * (1 - rl[..., None] * 0.35) + rl[..., None] * (200 + fl * 55) * 0.35
            if self.ash is not None:
                off = int((j * 3) % H)
                al = self.ash[H - off: 2 * H - off] if off else self.ash[H:2 * H]
                sh = int(20 * math.sin(t * 0.7))
                al = np.roll(al, sh, axis=1)
                a = a * (1 - al[..., None] * 0.6) + al[..., None] * 175 * 0.6
            out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
        return out


def vignette():
    y, x = np.mgrid[0:H, 0:W]
    r = np.sqrt(((x - W / 2) / (W / 2)) ** 2 + ((y - H / 2) / (H / 2)) ** 2)
    v = 1 - 0.28 * np.clip((r - 0.55) / 0.9, 0, 1) ** 1.6
    return v[..., None].astype(np.float32)


def main():
    a = sys.argv[1:]
    tl = json.load(open(a[0]))
    rdir, out = a[1], a[2]
    lo = int(a[a.index("--from") + 1]) if "--from" in a else 0
    hi = int(a[a.index("--to") + 1]) if "--to" in a else len(tl["shots"]) - 1
    script = runpy.run_path(a[a.index("--script") + 1]) if "--script" in a else {}
    vig = vignette()
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                           "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", os.environ.get("COMPOSE_CRF", "17"), "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    for i in range(lo, hi + 1):
        shot = tl["shots"][i]
        sd = os.path.join(rdir, f"shot_{i:03d}")
        src = ShotSource(sd, shot)
        ov = overlay_for(shot, script)
        dur = shot["dur"]
        for j in range(dur):
            fr = src.frame(j)
            if ov is not None:
                fa = smooth(j / 18) * smooth((dur - j) / 12) if shot["visual"] in ("chapter", "title") else smooth(j / 12)
                o = ov.copy()
                if fa < 1:
                    al = o.getchannel("A").point(lambda v: int(v * fa))
                    o.putalpha(al)
                fr = fr.convert("RGBA")
                fr.alpha_composite(o)
                fr = fr.convert("RGB")
            arr = np.asarray(fr).astype(np.float32) * vig
            # fade from/to black around chapter cards and at the very start/end
            fb = 1.0
            if shot["visual"] == "chapter":
                fb = smooth(j / 10) * smooth((dur - j) / 10)
            if i == 0:
                fb *= smooth(j / 20)
            if i == len(tl["shots"]) - 1:
                fb *= smooth((dur - j) / 30)
            if fb < 1:
                arr *= fb
            ff.stdin.write(np.clip(arr, 0, 255).astype(np.uint8).tobytes())
        src.close()
        print(f"composed {i:03d} {shot['visual']} {dur} frames", flush=True)
    ff.stdin.close()
    ff.wait()


if __name__ == "__main__":
    main()
