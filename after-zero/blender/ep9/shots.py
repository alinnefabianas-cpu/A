"""Episode 9 shot library: one builder per `visual` name of the script.

Every shot builds a static 3D scene. Objects in collection "env" go to the background plate
(rendered once, high quality); objects in "anim" are rendered per frame on a transparent layer.
`self.move` = (zoom0, zoom1, x0, y0, x1, y1) is the 2D camera move applied in compositing.
"""
import bpy, math, os, random
from mathutils import Vector
import core as C
import props as P
from chars import Character, Bear
from core import coll, smooth, lerp, vlerp

R = math.radians
TEX = os.path.join(C.ROOT, "blender", "ep9", "tex")


def to_coll(objs, name):
    c = coll(name)
    for o in objs:
        for cc in list(o.users_collection):
            cc.objects.unlink(o)
        c.objects.link(o)


def anim_char(ch):
    to_coll([ch.root] + list(ch.root.children_recursive), "anim")
    return ch


def anim_obj(root):
    to_coll([root] + list(root.children_recursive), "anim")
    return root


class Shot:
    move = (1.0, 1.07, 0, 0, 0, 0)
    flicker = 0.0
    overlay = None

    def __init__(self, p, T, idx, talk=None):
        self.p, self.T, self.idx = p, T, idx
        self.seed = p.get("seed", 1) * 13 + idx
        self.r = random.Random(self.seed)
        self.talk = talk
        self.chars = []
        self.anims = []
        self.ssr = False

    def talking(self, t, who):
        if not self.talk:
            return False
        a, b = self.talk["from"] / 30.0, self.talk["to"] / 30.0
        return a <= t <= b and self.talk.get("speaker", "").lower() == who

    def update(self, t, T):
        for f in self.anims:
            f(t)

    # ---------- shared environments
    def forest_env(self, time="day", amp=3.0, seed=None, near=(-30, 30, -6, 60), n_near=40, n_far=260, far=(-110, 110, -10, 170),
                   clear=(), ferns=140, rocks=10, saplings=30, grass=120, ground="forest_leaves_02", flat=None, channel=None, ridge=None):
        seed = self.seed if seed is None else seed
        ter = C.Terrain(seed=seed % 50, amp=amp, flat=flat or [(0, 0, 4, 0.0)], channel=channel, ridge=ridge)
        gm = C.ph_material(ground).copy()
        C.set_uv_scale(gm, 1.0)
        C.tint(gm, (0.62, 0.66, 0.5), 1.0)
        ter.mesh(320, 170, (0, 40), gm, uv_tile=3)
        to_coll([bpy.data.objects["terrain"]], "env")
        C.forest(ter, seed, near, n_near=n_near, far_area=far, n_far=n_far, avoid=list(clear) + [(0, 0, 2.2), (0, -4.5, 3.8), (1.5, -3, 2.5)],
                 ferns=ferns, rocks=rocks, saplings=saplings, grass=grass, c=coll("env"))
        self.sun = C.world(time)
        self.time = time
        self.ter = ter
        return ter

    def noah(self, loc, heading=0.0, mood="calm"):
        ch = Character("noah", loc, heading)
        ch.mood = mood
        anim_char(ch)
        self.chars.append(ch)
        return ch

    def walt(self, loc, heading=0.0, mood="calm"):
        ch = Character("walt", loc, heading)
        ch.mood = mood
        anim_char(ch)
        self.chars.append(ch)
        return ch

    def cam(self, pos, target, lens=35, dof=None):
        c = C.camera(lens, dof)
        c.location = pos
        C.look_at(c, target)
        if dof:
            c.data.dof.focus_distance = (Vector(target) - Vector(pos)).length
        self.camera = c
        return c

    def gz(self, x, y):
        return self.ter.h(x, y)


def heading_to(a, b):
    """Heading so a character at a faces point b (characters face -Y at heading 0)."""
    dx, dy = b[0] - a[0], b[1] - a[1]
    return math.atan2(dx, -dy)


# ====================================================================== FOREST
class Forest(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        ter = self.forest_env(time, amp=2.5 if p.get("cam") != "crane" else 3.5)
        cam = p.get("cam", "dolly")
        h0 = self.gz(0, -4)
        if cam == "crane":
            self.cam((0, -4, h0 + 0.7), (0, 10, h0 + 9), 24)
            self.move = (1.12, 1.0, 0, 0.05, 0, -0.04)
        elif cam == "pan":
            self.cam((-2, -4, h0 + 1.7), (4, 12, h0 + 2.0), 30)
            self.move = (1.12, 1.12, -0.06, 0, 0.06, 0)
        elif cam == "low":
            self.cam((0.5, -3.5, h0 + 0.45), (0, 6, h0 + 1.2), 26)
            self.move = (1.0, 1.1, 0, 0, 0, 0)
        elif cam == "follow":
            self.cam((1.0, -3.6, h0 + 1.7), (0, 8, h0 + 1.0), 30)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
        else:
            self.cam((0, -5, h0 + 1.6), (0, 10, h0 + 2.2), 28)
            self.move = (1.0, 1.12, 0, 0, 0, 0)
        act = p.get("noah")
        if act:
            T = self.T
            if act in ("walk", "climb", "limp"):
                y0, y1 = (-1.0, -1.0 + T * 0.85) if cam == "follow" else (-1.0, -1.0 + T * 0.6)
                x0 = 0.3
                n = self.noah((x0, y0, self.gz(x0, y0)), math.pi)
                spd = 0.85 if cam == "follow" else 0.6

                def f(t, n=n, y0=y0, x0=x0, spd=spd):
                    y = y0 + t * spd
                    x = x0 + math.sin(t * 0.3) * 0.4
                    n.place((x, y, self.gz(x, y)), math.pi + math.sin(t * 0.3) * 0.15)
                    n.pose("walk" if act != "climb" else "climbhill", t, speed=spd / 0.85)
                    n.face(t)
                self.anims.append(f)
            elif act in ("stand", "look"):
                n = self.noah((0.2, 2.0, self.gz(0.2, 2)), math.pi * 0.85, "worried")
                self.anims.append(lambda t, n=n: (n.pose("look" if act == "look" else "stand", t), n.face(t)))
            elif act == "pick":
                n = self.noah((0.6, 2.2, self.gz(0.6, 2.2)), R(140), "tired")
                self.anims.append(lambda t, n=n: (n.pose("reach", t), n.face(t)))
        if p.get("berries"):
            leaf = C.mat("bush", (0.08, 0.16, 0.05), rough=0.8, noise_amt=0.6, noise_scale=12, bump=0.5)
            berry = C.mat("berry", (0.08, 0.1, 0.3), rough=0.25, spec=0.8)
            for k in range(6):
                x, y = -0.8 + k * 0.55 + self.r.uniform(-0.2, 0.2), 3.0 + self.r.uniform(-0.4, 0.6)
                b_ = C.sphere((x, y, self.gz(x, y) + 0.3), 0.45, (1, 1, 0.7), leaf, c=coll("env"))
                for j in range(14):
                    a = self.r.uniform(0, 6.28)
                    C.sphere((x + math.cos(a) * 0.38, y + math.sin(a) * 0.38, self.gz(x, y) + self.r.uniform(0.2, 0.55)), 0.025, (1, 1, 1), berry, seg=8, ring=6, c=coll("env"))
        if p.get("birch"):
            bm = C.mat("birch", (0.85, 0.83, 0.78), rough=0.7)
            nt = bm.node_tree
            b = nt.nodes["Principled BSDF"]
            tc = nt.nodes.new("ShaderNodeTexCoord")
            mp = nt.nodes.new("ShaderNodeMapping")
            mp.inputs["Scale"].default_value = (6, 6, 1.2)
            nz = nt.nodes.new("ShaderNodeTexNoise")
            nz.inputs["Scale"].default_value = 3
            ramp = nt.nodes.new("ShaderNodeValToRGB")
            ramp.color_ramp.elements[0].position = 0.62
            ramp.color_ramp.elements[0].color = (0.85, 0.83, 0.78, 1)
            ramp.color_ramp.elements[1].position = 0.66
            ramp.color_ramp.elements[1].color = (0.05, 0.05, 0.05, 1)
            nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
            nt.links.new(mp.outputs["Vector"], nz.inputs["Vector"])
            nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
            nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
            for (x, y, r_) in ((1.4, 2.5, 0.16), (3.2, 6, 0.13), (-2.5, 8, 0.12)):
                C.cyl((x, y, self.gz(x, y) + 6), r_, 12, bm, rot=(R(self.r.uniform(-3, 3)), R(self.r.uniform(-3, 3)), 0), c=coll("env"))
            n = self.noah((1.1, 1.8, self.gz(1.1, 1.8)), R(-120), "calm")
            self.anims.append(lambda t, n=n: (n.pose("reach", t), n.face(t)))
            self.move = (1.05, 1.15, 0.04, 0.0, 0.06, 0.02)
        if p.get("fire"):
            fire = P.Fire((1.5, 5.5, self.gz(1.5, 5.5)), 0.8, seed=self.idx)
            n = self.noah((0.6, 5.2, self.gz(0.6, 5.2)), R(-70))
            self.anims.append(lambda t: (fire.update(t), n.pose("ground", t), n.face(t)))
            self.flicker = 0.12
        if p.get("lookout"):
            x, y = 6, 70
            hz = self.gz(x, y)
            P.lookout((x, y, hz), R(20), 11)
            self.move = (1.0, 1.1, 0, 0, 0, -0.02)


# ====================================================================== AERIAL
class Aerial(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")

        def ridge(x, y):
            d = math.hypot(x - 0, y - 1400)
            return 260 * math.exp(-(d / 500) ** 2) + 120 * math.exp(-(math.hypot(x + 700, y - 1100) / 380) ** 2)
        lake_c = (220, 520)
        ter = C.Terrain(seed=self.seed % 40, amp=55, scale=0.0028, ridge=ridge, flat=[(lake_c[0], lake_c[1], 150, -6)])
        gm = C.mat("aerialground", (0.035, 0.05, 0.022), rough=0.95, noise_amt=0.7, noise_scale=0.02)
        ter.mesh(3200, 220, (0, 900), gm, uv_tile=12)
        to_coll([bpy.data.objects["terrain"]], "env")
        P.water_plane((lake_c[0], lake_c[1], -3.0), (420, 360), P.water_mat("lake", (0.03, 0.06, 0.08), 0.03, 0.1))
        keys = C.impostor_keys()
        r = self.r
        n = 0
        for _ in range(9000):
            x = r.uniform(-700, 700)
            y = r.uniform(-50, 1300)
            if math.hypot(x - lake_c[0], y - lake_c[1]) < 190:
                continue
            h = ter.h(x, y)
            if h > 150:
                continue
            o = C.inst_key(r.choice(keys), (x, y, h - 0.5), r.uniform(0, 6.28), r.uniform(1.4, 2.4), c=coll("env"))
            o.visible_shadow = False if hasattr(o, "visible_shadow") else None
            n += 1
            if n > 4200:
                break
        self.sun = C.world(time, mist=(150, 1600, 0.7, (0.62, 0.7, 0.8) if time == "day" else (0.85, 0.55, 0.4)))
        self.cam((-60, -160, 170), (60, 400, 30), 30)
        self.move = (1.0, 1.08, -0.03, 0, 0.03, 0)
        if p.get("plane"):
            pl = P.Floatplane((0, 0, 0), 0)
            T = self.T
            if p.get("flyby"):
                a, b = Vector((-140, -40, 150)), Vector((90, 160, 140))
                pl.root.scale = (1, 1, 1)
            elif p.get("search"):
                a, b = Vector((-200, 300, 110)), Vector((260, 380, 110))
            else:
                a, b = Vector((-90, -20, 140)), Vector((60, 140, 150))
            hd = math.atan2(-(b - a).x, (b - a).y) + math.pi

            def f(t, pl=pl, a=a, b=b, hd=hd):
                k = t / T
                pl.root.location = a.lerp(b, k)
                pl.root.rotation_euler = (0, 0, hd + math.pi)
                bank = math.sin(t * 2.4) * 18 if p.get("flyby") else (12 if p.get("search") else 3)
                pl.update(t, bank=bank)
            self.anims.append(f)


# ====================================================================== LAKE
def lake_terrain(seed):
    def ridge(x, y):
        d = math.hypot(x, (y - 70) * 0.7)
        return -9 * smooth((70 - d) / 30) + 0.06 * max(0, d - 70) ** 1.25
    return C.Terrain(seed=seed % 30, amp=3.0, scale=0.02, ridge=ridge, base=1.0)


class Lake(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        ter = lake_terrain(self.seed)
        self.ter = ter
        gm = C.ph_material("forest_leaves_02").copy()
        C.set_uv_scale(gm, 1.0)
        C.tint(gm, (0.55, 0.6, 0.45), 1.0)
        ter.mesh(520, 200, (0, 90), gm, uv_tile=3)
        to_coll([bpy.data.objects["terrain"]], "env")
        P.water_plane((0, 120, 0), (700, 400), P.water_mat("lake", (0.025, 0.05, 0.065), 0.025, 0.06))
        # shoreline forest ring (avoid water)
        r = self.r
        keys = C.impostor_keys()
        for _ in range(3000):
            x, y = r.uniform(-260, 260), r.uniform(-40, 330)
            h = ter.h(x, y)
            if h < 0.8:
                continue
            near = math.hypot(x + 10, y + 5) < 35
            if near and r.random() < 0.5:
                continue
            if math.hypot(x + 12, y + 2) < 9:
                continue
            if near:
                a, o = r.choice(C.TREES)
                C.inst(a, o, (x, y, h - 0.2), r.uniform(0, 6.28), r.uniform(0.8, 1.2), c=coll("env"))
            else:
                C.inst_key(r.choice(keys), (x, y, h - 0.2), r.uniform(0, 6.28), r.uniform(0.8, 1.3), c=coll("env"))
        C.forest(ter, self.seed, (-30, 10, -14, 4), n_near=0, ferns=60, rocks=6, saplings=6, grass=80,
                 avoid=[(-12, -2, 6), (-5, 3, 4)], c=coll("env"))
        sx = 0
        # shore line ~ where ter.h == 0 along x=-5 .. find y
        y_shore = 0
        for yy in [i * 0.5 for i in range(0, 80)]:
            if ter.h(-5, yy) < 0:
                y_shore = yy
                break
        self.y_shore = y_shore
        cab = P.log_cabin((-13, y_shore - 9, ter.h(-13, y_shore - 9)), R(15), window_light=2.0 if time in ("dusk", "night") else 0.0)
        P.dock((-5, y_shore - 2, 0.0), 0, 12)
        self.sun = C.world(time)
        self.ssr = True
        mode = p.get("plane")
        T = self.T
        dock_y = y_shore + 6
        cy = y_shore - 11
        self.cam((6, cy, 2.4), (-6, y_shore + 14, 1.5), 30)
        self.move = (1.0, 1.08, 0, 0, 0, 0)
        if mode == "dock":
            pl = P.Floatplane((-1.6, dock_y + 6, 0.0), R(180))
            pl.root.location.z = 0.35
            self.cam((8, cy + 2, 2.2), (-3, y_shore + 10, 2.0), 30)
            self.anims.append(lambda t: pl.update(t, prop_fast=t < T * 0.25))
            w = self.walt((-4.2, dock_y + 2, 0.5), R(30))
            n = self.noah((-5.3, dock_y + 0.8, 0.5), R(-40))
            self.anims.append(lambda t: (w.pose("stand", t, look=-20), w.face(t), n.pose("stand", t), n.face(t)))
        elif mode == "takeoff":
            pl = P.Floatplane((-1.6, dock_y + 6, 0.35), R(180))
            n = self.noah((-5, dock_y - 1, 0.5), R(-170))
            self.cam((8, cy + 2, 2.0), (-2, y_shore + 40, 4.0), 30)

            def f(t):
                k = t / T
                y = dock_y + 6 + 120 * k ** 2
                z = 0.35 + max(0, k - 0.45) ** 1.7 * 60
                pl.root.location = (-1.6 + k * 20, y, z)
                pl.root.rotation_euler = (0, 0, R(180) - k * 0.3)
                pl.update(t, pitch=-8 * smooth((k - 0.4) / 0.2))
                n.pose("wave", t, both=False)
                n.face(t, "smile")
            self.anims.append(f)
        elif mode in ("rescue", "hug", "float"):
            pl = P.Floatplane((4, y_shore + 9, 0.35), R(150))
            self.anims.append(lambda t: pl.update(t, prop_fast=False))
            if mode == "rescue":
                w = self.walt((2.6, y_shore + 5.0, 0.55), R(150))
                n = self.noah((-6, y_shore - 8, ter.h(-6, y_shore - 8)), R(-150), "tired")

                def f(t):
                    k = min(1, t / T * 1.1)
                    pos = vlerp((-6, y_shore - 8, 0), (-1.5, y_shore - 2.5, 0), k)
                    pos.z = ter.h(pos.x, pos.y)
                    n.place(pos, R(-150))
                    n.pose("limp", t, speed=0.7)
                    n.face(t, "tired")
                    w.pose("stand", t, look=-20)
                    w.face(t, "worried")
                self.anims.append(f)
                self.cam((7, y_shore - 9, 2.0), (0, y_shore + 2, 1.2), 32)
            elif mode == "hug":
                hy = y_shore - 3.0
                w = self.walt((0.0, hy, max(0.05, ter.h(0, hy))), R(-90))
                n = self.noah((-0.5, hy, max(0.05, ter.h(-0.5, hy))), R(90))
                self.anims.append(lambda t: (w.pose("hug", t), n.pose("hug", t + 0.5), w.face(t, "cry"), n.face(t, "cry")))
                self.cam((1.4, hy - 4.2, 1.9), (-0.25, hy, 1.3), 45)
                self.move = (1.0, 1.1, 0, 0, 0, 0)
            else:
                fl = pl.root.location
                w = self.walt((-4.4, dock_y + 3.5, 0.5), R(180))
                n = self.noah((-5.5, dock_y + 3.4, 0.5), R(180))
                self.anims.append(lambda t: (w.pose("hands_face", t, seat=0.0), n.pose("sit", t, seat=0.0, warm=False), w.face(t, "cry"), n.face(t, "worried")))
                self.cam((-0.5, dock_y - 5.5, 1.7), (-4.9, dock_y + 3.6, 0.9), 36)
                self.move = (1.06, 1.14, -0.06, 0.02, -0.07, 0.03)
        if p.get("noah") == "dock":
            n = self.noah((-5, dock_y + 3.5, 0.5), R(180))
            self.anims.append(lambda t: (n.pose("sit", t, seat=0.0, warm=True), n.face(t, "calm")))
            self.cam((-1, dock_y - 6, 1.6), (-5, dock_y + 4, 0.9), 35)


# ====================================================================== RIDGE / VISTA
class Ridge(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        if p.get("from") == "lake":
            self.p = dict(p, plane=None)
            Lake.build(self)
            self.cam((2, self.y_shore - 14, 2.2), (-60, 300, 25), 28)
            self.move = (1.0, 1.06, 0, 0, 0, -0.02)
            return
        # summit: rocky hill top, valley below
        def ridge(x, y):
            return -0.004 * (x * x + (y + 2) ** 2) - 0.0009 * max(0, y) ** 2 * 1.0

        def big(x, y):
            d = math.hypot(x, y - 1500)
            return 300 * math.exp(-(d / 600) ** 2) - 40

        ter = C.Terrain(seed=self.seed % 30, amp=1.2, scale=0.08, ridge=ridge, base=0)
        gm = C.ph_material("rock_face").copy()
        C.set_uv_scale(gm, 1.0)
        ter.mesh(90, 120, (0, 0), gm, uv_tile=4)
        to_coll([bpy.data.objects["terrain"]], "env")
        r = self.r
        for k in range(14):
            a, o = r.choice(C.ROCKS)
            x, y = r.uniform(-14, 14), r.uniform(-8, 10)
            if abs(x) < 2.5 and -2 < y < 3:
                continue
            C.inst(a, o, (x, y, ter.h(x, y) - 0.4), r.uniform(0, 6.28), r.uniform(0.5, 1.4), c=coll("env"))
        val = C.Terrain(seed=self.seed % 30 + 5, amp=70, scale=0.003, ridge=big, base=-90)
        vm = C.mat("aerialground", (0.035, 0.05, 0.022), rough=0.95, noise_amt=0.7, noise_scale=0.02)
        val.mesh(4000, 200, (0, 1800), vm, uv_tile=20, name="valley")
        to_coll([bpy.data.objects["valley"]], "env")
        keys = C.impostor_keys()
        for _ in range(5000):
            x, y = r.uniform(-900, 900), r.uniform(60, 1500)
            h = val.h(x, y)
            if h > 120:
                continue
            o = C.inst_key(r.choice(keys), (x, y, h - 0.5), r.uniform(0, 6.28), r.uniform(1.5, 2.6), c=coll("env"))
        # a few trees on the slope just below the summit
        for _ in range(30):
            x, y = r.uniform(-30, 30), r.uniform(14, 40)
            a, o = r.choice(C.TREES)
            C.inst(a, o, (x, y, ter.h(x, y) - 0.3), r.uniform(0, 6.28), r.uniform(0.8, 1.1), c=coll("env"))
        self.ter = ter
        tt = "ridge" if time == "day" else time
        mist = {"fog": (2, 40, 0.95, (0.74, 0.76, 0.78)), "dusk": (80, 1500, 0.6, (0.9, 0.6, 0.42))}.get(time, (80, 1800, 0.62, (0.66, 0.75, 0.85)))
        self.sun = C.world(tt if tt in C.LIGHT else "day", mist=mist)
        act = p.get("noah", "back")
        h0 = ter.h(0, 0)
        if p.get("cam") == "vista":
            self.cam((1.8, -6.5, h0 + 2.2), (-2, 200, h0 - 15), 26)
            self.move = (1.0, 1.06, -0.02, 0, 0.02, 0)
        else:
            self.cam((3, -7, h0 + 1.0), (0, 3, h0 + 1.5), 28)
            self.move = (1.0, 1.05, 0, 0, 0, 0)
        if act == "arrive":
            n = self.noah((0.5, -5, ter.h(0.5, -5)), math.pi)
            T = self.T

            def f(t):
                k = min(1, t / (T * 0.7))
                y = lerp(-5, 0.5, smooth(k))
                n.place((0.5, y, ter.h(0.5, y)), math.pi)
                if k < 1:
                    n.pose("walk", t, speed=0.8)
                else:
                    n.pose("stand", t, look=math.sin(t * 0.4) * 25)
                n.face(t, "smile")
            self.anims.append(f)
            self.cam((2.8, 4.5, h0 + 1.4), (0.3, -2, h0 + 1.3), 30)
        else:
            n = self.noah((0.2, 0.6, ter.h(0.2, 0.6)), math.pi)
            self.anims.append(lambda t: (n.pose("stand", t, look=math.sin(t * 0.3) * 20), n.face(t)))


# ====================================================================== CABIN (rental, exterior)
class Cabin(Shot):
    def build(self):
        ter = self.forest_env(self.p.get("time", "morning"), amp=1.2, n_near=22, clear=[(0, 4, 9)], flat=[(0, 4, 8, 0.0)])
        P.log_cabin((0, 7, 0.0), 0, door_open=True)
        self.cam((5.5, -2.5, 1.6), (0, 5, 1.6), 30)
        n = self.noah((0, 4.4, 0.25), R(15))
        T = self.T

        def f(t):
            k = min(1, t / T)
            y = lerp(4.4, 0.0, k)
            x = lerp(0, -1.6, k)
            n.place((x, y, self.gz(x, y) if y < 3.5 else 0.25), R(25))
            n.pose("walk", t, speed=0.7)
            n.face(t, "smile")
        self.anims.append(f)


# ====================================================================== FIRE
class FireShot(Shot):
    def build(self):
        p = self.p
        st = p.get("state", "night")
        time = {"night": "night", "camp": "night", "embers": "night", "try": "dusk", "small": "dusk", "boil": "day", "dawn": "dawn"}.get(st, "night")
        if p.get("cabin"):
            Lake.build(self)
            ter = self.ter
            fx, fy = -6, self.y_shore - 12
            self.p = p
            self.ssr = False
            C.world(time)
        else:
            ter = self.forest_env(time, amp=1.5, n_near=34, clear=[(0, 1, 5)], flat=[(0, 1, 5, 0.0)])
            fx, fy = 0, 1.5
        if time == "night":
            pass
        fz = ter.h(fx, fy)
        size = {"night": 0.8, "camp": 0.9, "embers": 0.0, "try": 0.0, "small": 0.55, "boil": 0.5, "dawn": 0.15}.get(st, 0.8)
        fire = P.Fire((fx, fy, fz), size, seed=self.idx)
        self.flicker = 0.1 if size > 0.1 else 0.04
        sp = None
        if st == "try":
            sp = P.Sparks((fx, fy, fz + 0.15), 26, self.idx)
        if p.get("shelter"):
            rock_a, rock_o = C.ROCKS[1]
            C.inst(rock_a, rock_o, (fx - 0.5, fy + 3.2, fz - 0.4), R(90), 1.6, c=coll("env"))
            lean = P.wood("branch", (0.25, 0.17, 0.1))
            for k in range(9):
                C.cyl((fx - 2 + k * 0.45, fy + 2.2, fz + 0.8), 0.04, 2.0, lean, rot=(R(-38), 0, 0), verts=8, c=coll("env"))
            C.cyl((fx - 0.2, fy + 2.7, fz + 1.4), 0.07, 4.5, lean, rot=(0, R(90), 0), verts=8, c=coll("env"))
            for k in range(6):
                a, o = C.SAPLINGS[k % 3]
                C.inst(a, o, (fx - 2 + k * 0.75, fy + 2.4, fz + 0.4), R(self.r.uniform(0, 360)), 0.25, rx=R(60), c=coll("env"))
        act = p.get("noah", "sit")
        if act == "sit":
            n = self.noah((fx - 1.2, fy - 0.5, fz), heading_to((fx - 1.2, fy - 0.5), (fx, fy)))
            log = C.cyl((fx - 1.25, fy - 0.45, fz + 0.18), 0.17, 1.4, P.wood("seatlog", (0.3, 0.22, 0.14)), rot=(R(90), 0, R(30)), c=coll("env"))
            mood = "tired" if st in ("dawn", "boil") else "calm"
            self.anims.append(lambda t: (n.pose("sit", t, seat=0.38), n.face(t, mood)))
            self.cam((fx + 1.6, fy - 3.0, fz + 1.0), (fx - 0.6, fy - 0.2, fz + 0.7), 32)
        elif act == "kneel":
            n = self.noah((fx - 1.05, fy - 0.45, fz), heading_to((fx - 1.05, fy - 0.45), (fx, fy)))
            self.anims.append(lambda t: (n.pose("kneel", t, work=8 if st == "try" else 3), n.face(t, "worried" if st == "try" else "hope")))
            self.cam((fx + 1.4, fy - 2.0, fz + 0.75), (fx - 0.3, fy - 0.1, fz + 0.45), 35)
        elif act == "sleep":
            n = self.noah((fx - 0.2, fy + 1.7, fz + 0.05), R(90))
            self.anims.append(lambda t: (n.pose("sleep", t), n.face(t, "tired")))
            self.cam((fx + 2.2, fy - 2.6, fz + 1.2), (fx - 0.4, fy + 1.2, fz + 0.3), 30)
        if st == "boil":
            C.cyl((fx + 0.1, fy, fz + 0.18), 0.04, 0.24, C.mat("bottle", (0.6, 0.6, 0.62), rough=0.25, metal=1.0), rot=(R(12), 0, 0), c=coll("env"))
        T = self.T

        def f(t):
            s = size
            if st == "small":
                s = 0.08 + 0.55 * smooth(t / (T * 0.7))
            fire.update(t, s)
            if sp:
                sp.update(t, burst_t=(t // 1.3) * 1.3, life=0.6)
        self.anims.append(f)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


# ====================================================================== CLOSE-UPS
def closeup_bg(self, time):
    """Blurred background environment for close-ups (fast to build)."""
    if time in ("cabin",):
        oc = OldCabin.interior(self, lamp=True)
        return
    t = {"day": "day", "ridge": "ridge", "dusk": "dusk", "night": "night", "fire": "night", "lookout": "ridge", "lake": "day"}.get(time, "day")
    if time in ("ridge", "lookout"):
        ter = C.Terrain(seed=4, amp=1.0, scale=0.05, ridge=lambda x, y: -0.002 * (x * x + y * y))
        gm = C.ph_material("rock_face").copy()
        C.set_uv_scale(gm, 1.0)
        ter.mesh(80, 60, (0, 0), gm, uv_tile=4)
        to_coll([bpy.data.objects["terrain"]], "env")
        self.ter = ter
        self.sun = C.world("ridge", mist=(20, 600, 0.6, (0.66, 0.75, 0.86)))
    else:
        self.forest_env(t if t in C.LIGHT else "day", amp=1.0, n_near=26, n_far=160, ferns=60, grass=40, saplings=8, rocks=4)
    if time == "fire":
        fire = P.Fire((0.8, -1.2, self.gz(0.8, -1.2)), 0.8, pit=False, logs=False, seed=self.idx)
        self.anims.append(lambda t: fire.update(t))
        self.flicker = 0.08


class NoahClose(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        closeup_bg(self, time)
        z0 = self.gz(0, 0) if getattr(self, "ter", None) is not None else 0
        n = self.noah((0, 0, z0), R(-25), p.get("mood", "calm"))
        side = 1 if self.idx % 2 else -1
        self.cam((0.42 * side + 0.12, -1.3, z0 + 1.76), (0.0, 0, z0 + 1.66), 55, dof=2.0)
        self.camera.data.dof.focus_distance = 1.36
        mood = p.get("mood", "calm")
        self.move = (1.0, 1.06, 0, 0, 0, 0)

        def f(t):
            n.pose("stand", t, look=math.sin(t * 0.35) * 8, tilt=4 if mood in ("tired", "scared") else 0)
            n.face(t, mood, self.talking(t, "noah"), look=(math.sin(t * 0.6) * 6, 0))
        self.anims.append(f)


class WaltClose(Shot):
    def build(self):
        p = self.p
        mode = p.get("mode", "dock")
        mood = "cry" if p.get("cry") else ("worried" if p.get("worried") else "calm")
        if mode == "cockpit":
            self.sun = C.world("day", mist=(400, 3000, 0.4, (0.7, 0.78, 0.86)))
            self.ter = C.Terrain(seed=7, amp=40, scale=0.004, base=-160)
            gm = C.mat("aerialground", (0.035, 0.05, 0.022), rough=0.95, noise_amt=0.7, noise_scale=0.02)
            self.ter.mesh(3000, 120, (0, 1200), gm, uv_tile=20)
            r = self.r
            keys = C.impostor_keys()
            for _ in range(2500):
                x, y = r.uniform(-900, 900), r.uniform(-200, 1800)
                C.inst_key(r.choice(keys), (x, y, self.ter.h(x, y) - 0.5), r.uniform(0, 6.28), r.uniform(1.6, 2.6), c=coll("env"))
            to_coll([bpy.data.objects["terrain"]], "env")
            panel = C.mat("panel", (0.06, 0.06, 0.065), rough=0.6)
            frame = C.mat("cockframe", (0.75, 0.75, 0.72), rough=0.5)
            C.box((0, -0.9, 0.95), (1.6, 0.4, 0.25), panel, bevel=0.03, c=coll("env"))
            for k, x in enumerate((-0.25, 0.25)):
                C.cyl((x, -0.8, 1.15), 0.035, 0.05, C.emission_mat(f"gauge{k}", (0.5, 0.9, 0.6), 1.5), rot=(R(80), 0, 0), c=coll("env"))
            C.box((-0.55, -0.95, 1.6), (0.06, 0.06, 1.1), frame, c=coll("env"))
            C.box((0, -1.0, 2.05), (1.6, 0.6, 0.06), frame, c=coll("env"))
            C.box((0.85, 0.0, 1.55), (0.05, 1.6, 0.05), frame, c=coll("env"))
            C.box((-0.85, 0.0, 1.55), (0.05, 1.6, 0.05), frame, c=coll("env"))
            w = self.walt((-0.35, 0, 0), R(-10), mood)
            self.cam((0.6, -0.55, 1.62), (-0.35, 0.05, 1.5), 34, dof=2.8)
            self.camera.data.dof.focus_distance = 1.05

            def f(t):
                w.pose("pilot", t, look=math.sin(t * 0.4) * 10 - 10)
                w.face(t, mood, self.talking(t, "walt"))
            self.anims.append(f)
            self.move = (1.0, 1.05, 0, 0, 0, 0)
            return
        if mode == "cairn":
            self.forest_env("dusk", amp=1.5, n_near=24, n_far=160)
            stones = C.mat("cairnstone", (0.4, 0.4, 0.38), rough=0.85, noise_amt=0.5, noise_scale=6, bump=0.5)
            for k in range(7):
                C.sphere((0.7, -0.7, self.gz(0.7, -0.7) + 0.12 + k * 0.17), 0.28 - k * 0.03, (1.2, 1.0, 0.6), stones, c=coll("env"))
            w = self.walt((0, 0, self.gz(0, 0)), heading_to((0, 0), (0.7, -0.7)), "cry")
            self.cam((-0.45, -1.45, self.gz(0, 0) + 1.05), (0.15, -0.1, self.gz(0, 0) + 0.95), 45, dof=2.2)
            self.camera.data.dof.focus_distance = 1.5
            self.anims.append(lambda t: (w.pose("kneel_cairn", t), w.face(t, "cry", self.talking(t, "walt"))))
            return
        # dock: lake background
        Lake.build(self)
        ys = self.y_shore
        w = self.walt((-4.6, ys + 3, 0.5), R(15), mood)
        self.cam((-4.25, ys + 1.75, 2.28), (-4.6, ys + 3, 2.18), 55, dof=2.0)
        self.camera.data.dof.focus_distance = 1.3
        cry = p.get("cry")

        def f(t):
            w.pose("stand", t, look=math.sin(t * 0.3) * 8, tilt=10 if cry else 0)
            w.face(t, mood, self.talking(t, "walt"))
        self.anims.append(f)


# ====================================================================== MESSENGER
class Messenger(Shot):
    def build(self):
        st = self.p.get("state", "ok")
        if st == "ok":
            self.sun = C.world("day")
            pm = P.wood("dock", (0.4, 0.3, 0.2))
            for i in range(8):
                C.box((0, i * 0.15 - 0.5, 0), (1.5, 0.13, 0.05), pm, rot=(0, 0, R(self.r.uniform(-1, 1))), c=coll("env"))
            P.water_plane((0, 0, -0.6), (40, 40), P.water_mat("lake", (0.025, 0.05, 0.065), 0.025, 0.06))
            P.messenger((0, 0, 0.026), R(20), True)
            C.inst("hatchet", "hatchet", (0.25, 0.15, 0.04), R(70), 1.0, ry=R(90), c=coll("env"))
            self.cam((0.12, -0.32, 0.22), (0, 0, 0.03), 60, dof=2.0)
            self.camera.data.dof.focus_distance = 0.39
            self.move = (1.0, 1.1, 0, 0, 0, 0)
        else:
            self.sun = C.world("dusk", strength=0.6, mist=(0.2, 3, 0.65, (0.05, 0.12, 0.12)))
            stone = C.mat("riverstone", (0.25, 0.25, 0.24), rough=0.5, noise_amt=0.5, noise_scale=8, bump=0.4)
            for k in range(9):
                a = k / 9 * 6.28
                C.sphere((math.cos(a) * 0.25, math.sin(a) * 0.25 + 0.05, -0.02), 0.13, (1.3, 1.0, 0.7), stone, c=coll("env"))
            C.box((0, 0, -0.08), (2, 2, 0.04), C.mat("riverbed", (0.1, 0.09, 0.07), rough=0.9, noise_amt=0.6, noise_scale=20), c=coll("env"))
            P.messenger((0, 0.02, -0.04), R(-30), False)
            P.water_plane((0, 0, 0.12), (3, 3), P.water_mat("streamtop", (0.05, 0.1, 0.1), 0.02, 0.6))
            bpy.data.objects["water"].data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Alpha"].default_value = 0.35
            C.set_blend(bpy.data.objects["water"].data.materials[0])
            self.cam((0.05, -0.38, 0.32), (0, 0.02, -0.03), 50, dof=2.8)
            self.camera.data.dof.focus_distance = 0.52
            self.move = (1.05, 1.15, 0, 0, 0, 0)


# ====================================================================== STREAM
class Stream(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        pts = [(-1.5 + math.sin(y * 0.08) * 3, y) for y in range(-20, 90, 2)]
        chans = [(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 1.3, 0.9) for i in range(len(pts) - 1)]
        ter = self.forest_env(time, amp=2.0, n_near=40, clear=[(x, y, 3.2) for (x, y) in pts[::2]] + [(5.5, -6, 3.5), (5, 14, 4)], channel=chans,
                              flat=[(2.5, 0, 3, 0.2)])
        P.stream_ribbon(pts, 2.6, ter=ter, z_off=0.22)
        r = self.r
        for (x, y) in pts[2:-2:1]:
            for side in (1, -1):
                if r.random() < 0.7:
                    a, o = r.choice(C.ROCKS)
                    C.inst(a, o, (x + side * r.uniform(1.4, 2.4), y + r.uniform(-1, 1), ter.h(x + side * 1.8, y) - 0.5), r.uniform(0, 6.3), r.uniform(0.25, 0.6), c=coll("env"))
        sx = pts[10][0]
        act = p.get("noah")
        cam = p.get("cam")
        self.cam((5.5, -6, ter.h(5, -6) + 1.8), (-1, 8, ter.h(-1, 8) + 0.5), 28)
        self.move = (1.0, 1.08, 0, 0, 0, 0)
        if cam == "low":
            bx, by = pts[10][0] + 2.0, pts[10][1] - 2
            self.cam((bx, by, ter.h(bx, by) + 0.4), (pts[14][0], pts[14][1] + 4, ter.h(*pts[14]) + 0.4), 22)
        x0, y0 = pts[10]
        T = self.T
        if act == "fall":
            n = self.noah((x0 + 1.2, y0, ter.h(x0 + 1.2, y0)), R(90))
            self.cam((x0 + 4.5, y0 - 4, ter.h(x0 + 4, y0 - 4) + 1.4), (x0, y0, ter.h(x0, y0) + 0.5), 32)

            def f(t):
                k = min(1, t / (T * 0.35))
                x = lerp(x0 + 1.2, x0 + 0.1, k)
                n.place((x, y0, max(ter.h(x, y0), ter.h(x0, y0) - 0.55 + 0.02)), R(90))
                if t < T * 0.35:
                    n.pose("walk", t, speed=0.6)
                else:
                    n.pose("fall", t - T * 0.35)
                n.face(t, "scared" if t > T * 0.35 else "worried")
            self.anims.append(f)
        elif act == "search":
            n = self.noah((x0 + 0.4, y0, ter.h(x0, y0) - 0.55), R(70))
            self.cam((x0 + 3.5, y0 - 3.5, ter.h(x0 + 3, y0 - 3) + 1.3), (x0, y0, ter.h(x0, y0)), 32)
            self.anims.append(lambda t: (n.pose("crouch", t), n.face(t, "scared")))
        elif act == "stand":
            n = self.noah((x0 + 2.4, y0 - 1, ter.h(x0 + 2.4, y0 - 1)), R(150))
            self.anims.append(lambda t: (n.pose("look", t), n.face(t, "worried")))
        elif act == "walk":
            n = self.noah((x0 + 2.2, y0 - 2, ter.h(x0 + 2.2, y0 - 2)), math.pi)
            self.cam((x0 + 3.4, y0 - 6.5, ter.h(x0 + 3, y0 - 6) + 1.7), (x0, y0 + 8, ter.h(x0, y0 + 8) + 0.8), 30)

            def f(t):
                y = y0 - 2 + t * 0.75
                x = pts[min(len(pts) - 1, int((y + 20) / 2))][0] + 2.2
                n.place((x, y, ter.h(x, y)), math.pi)
                n.pose("limp", t, speed=0.8)
                n.face(t, "tired")
            self.anims.append(f)
        elif act == "rock":
            a, o = C.ROCKS[0]
            C.inst(a, o, (x0 + 3.2, y0 + 2, ter.h(x0 + 3.2, y0 + 2) - 0.3), 0, 0.8, c=coll("env"))
            n = self.noah((x0 + 3.2, y0 + 2, ter.h(x0 + 3.2, y0 + 2) + 0.65), R(200))
            self.anims.append(lambda t: (n.pose("ground", t, look=math.sin(t * 0.25) * 30), n.face(t, "tired")))


# ====================================================================== SHELTER
class Shelter(Shot):
    def build(self):
        ph = self.p.get("phase", "build")
        time = self.p.get("time", "night")
        ter = self.forest_env(time, amp=1.5, n_near=36, clear=[(0, 1, 4)], flat=[(0, 1, 4, 0.0)])
        if time == "night":
            pass
            C.spot((6, -8, 9), (0, 1, 0), 220, 50, (0.55, 0.65, 1.0), "moon")
        z = ter.h(0, 1)
        if ph in ("build", "night"):
            C.inst("dead_tree_trunk", "dead_tree_trunk", (0, 2.0, z - 0.05), R(5), 2.6, c=coll("env"))
            C.inst("tree_stump_02", "tree_stump_02", (-3.6, 2.2, z - 0.1), R(30), 1.1, c=coll("env"))
            pile = []
            for k in range(14):
                a = ("dry_branches_medium_01", f"dry_branches_medium_01_{'abc'[k % 3]}")
                C.inst(a[0], a[1], (-1.6 + k * 0.25, 1.5 + self.r.uniform(-0.2, 0.3), z + 0.1 + self.r.uniform(0, 0.25)), R(self.r.uniform(-30, 30) + 90), 1.3,
                       rx=R(self.r.uniform(-20, 20)), c=coll("env"))
            if ph == "build":
                n = self.noah((1.4, 0.6, z), R(130), "scared")
                self.anims.append(lambda t: (n.pose("crouch", t), n.face(t, "scared")))
            else:
                n = self.noah((-0.2, 1.35, z + 0.05), R(90), "scared")
                self.anims.append(lambda t: (n.pose("sleep", t), n.face(t, "scared")))
                for k in range(8):
                    a = ("dry_branches_medium_01", f"dry_branches_medium_01_{'abc'[k % 3]}")
                    C.inst(a[0], a[1], (-1.2 + k * 0.3, 1.2, z + 0.45), R(90 + self.r.uniform(-20, 20)), 1.2, c=coll("anim"))
            self.cam((2.6, -2.6, z + 1.3), (-0.2, 1.6, z + 0.4), 30)
        else:  # lean-to against a rock (day)
            a, o = C.ROCKS[1]
            C.inst(a, o, (0, 3.4, z - 0.4), R(90), 1.8, c=coll("env"))
            lean = P.wood("branch", (0.25, 0.17, 0.1))
            C.cyl((0, 2.8, z + 1.5), 0.07, 4.8, lean, rot=(0, R(90), 0), verts=8, c=coll("env"))
            nb = 10
            for k in range(nb):
                C.cyl((-2.1 + k * 0.46, 2.15, z + 0.8), 0.04, 2.0, lean, rot=(R(-38), 0, 0), verts=8, c=coll("env"))
            for k in range(7):
                a2, o2 = C.SAPLINGS[k % 3]
                C.inst(a2, o2, (-2.0 + k * 0.65, 2.3, z + 0.5), R(self.r.uniform(0, 360)), 0.22, rx=R(55), c=coll("env"))
            n = self.noah((1.6, 0.9, z), R(140))
            self.anims.append(lambda t: (n.pose("carry", t), n.face(t, "calm")))
            self.cam((3.0, -3.2, z + 1.6), (0, 2.2, z + 0.8), 30)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


# ====================================================================== MAP (topographic)
def topo_mat():
    m = bpy.data.materials.new("topo")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Roughness"].default_value = 0.9
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geo.outputs["Position"], sep.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (0.1, 0.17, 0.07, 1)
    ramp.color_ramp.elements[1].color = (0.42, 0.36, 0.22, 1)
    mr = nt.nodes.new("ShaderNodeMapRange")
    mr.inputs[1].default_value = 8
    mr.inputs[2].default_value = 34
    nt.links.new(sep.outputs["Z"], mr.inputs[0])
    nt.links.new(mr.outputs[0], ramp.inputs["Fac"])
    mul = nt.nodes.new("ShaderNodeMath")
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = 0.5
    nt.links.new(sep.outputs["Z"], mul.inputs[0])
    fr = nt.nodes.new("ShaderNodeMath")
    fr.operation = "FRACT"
    nt.links.new(mul.outputs[0], fr.inputs[0])
    lt = nt.nodes.new("ShaderNodeMath")
    lt.operation = "LESS_THAN"
    lt.inputs[1].default_value = 0.08
    nt.links.new(fr.outputs[0], lt.inputs[0])
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    nt.links.new(lt.outputs[0], mx.inputs[0])
    nt.links.new(ramp.outputs["Color"], mx.inputs[6])
    mx.inputs[7].default_value = (0.25, 0.2, 0.12, 1)
    nt.links.new(mx.outputs[2], b.inputs["Base Color"])
    return m


class MapShot(Shot):
    def build(self):
        ph = self.p.get("phase", "wrong")

        def ridge(x, y):
            return 26 * math.exp(-((x + 5) / 18) ** 2) * (1 if y > -40 else 0.6) - 0.004 * (y - 10) ** 2 * 0.3
        ter = C.Terrain(seed=11, amp=6, scale=0.03, ridge=ridge)
        ter.mesh(160, 160, (0, 0), topo_mat(), name="map")
        to_coll([bpy.data.objects["map"]], "env")
        self.ter = ter
        C.world("day", mist=(500, 1000, 0.0, (0, 0, 0)), exposure=-0.3)
        red = C.emission_mat("route", (1.0, 0.15, 0.08), 3.0)
        ink = C.mat("ink", (0.08, 0.06, 0.04), rough=0.8)
        lab = C.mat("label", (0.1, 0.07, 0.04), rough=0.8)
        if ph == "wrong":
            P.water_plane((48, -30, 0.2), (30, 26), C.mat("maplake", (0.25, 0.42, 0.55), rough=0.6))
            route = [(44, -24), (30, -14), (14, -6), (-2, 2), (-5, 10)]
            good = [(-5, 10), (-2, 30), (14, 52)]
            wrong = [(-5, 10), (-16, 26), (-30, 40), (-44, 58)]
            C.text("CABIN", (44, -18, 8), 3.2, "InterDisplay-Bold.otf", lab, rot=(0, 0, 0))
            C.text("RIDGE", (-12, 4, 30), 3.2, "InterDisplay-Bold.otf", lab, rot=(0, 0, 0))
            paths = [(route, red, 0.0, 0.35), (wrong, red, 0.35, 0.85)]
            dash = [(good, ink, 0.3, 0.6)]
            self.cam((0, -70, 120), (0, 8, 0), 35)
        else:
            route = [(0, -50), (6, -30), (2, -10), (8, 10), (4, 30)]
            up = [(4, 30), (14, 44), (22, 55)]
            C.text("CAMP", (-6, -50, 8), 3.0, "InterDisplay-Bold.otf", lab, rot=(0, 0, 0))
            C.text("?", (8, 30, 10), 5, "InterDisplay-Bold.otf", lab, rot=(0, 0, 0))
            paths = [(route, C.emission_mat("route_b", (0.2, 0.55, 1.0), 3.0), 0.0, 0.8)]
            dash = []
            self.cam((-10, -95, 105), (2, 0, 0), 35)
        lines = []
        for (pts, m, a, b) in paths + dash:
            P3 = [(x, y, ter.h(x, y) + 1.2) for (x, y) in pts]
            # densify
            dense = []
            for i in range(len(P3) - 1):
                for k in range(10):
                    dense.append(tuple(Vector(P3[i]).lerp(Vector(P3[i + 1]), k / 10)))
            dense.append(P3[-1])
            dense = [(x, y, ter.h(x, y) + 1.2) for (x, y, z) in dense]
            o = C.curve_line(dense, 0.7 if m is not ink else 0.35, m, "route")
            o.data.bevel_factor_end = 0.0
            lines.append((o, a, b))
            to_coll([o], "anim")
        T = self.T

        def f(t):
            for (o, a, b) in lines:
                o.data.bevel_factor_end = max(0.001, smooth((t / T - a) / max(1e-3, b - a)))
        self.anims.append(f)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


# ====================================================================== CARDS / INVENTORY
class Card(Shot):
    def build(self):
        p = self.p
        self.sun = C.world("interior", mist=(0, 1, 0.0, (0, 0, 0)))
        pm = C.ph_material("WoodenTable_01", "WoodenTable_01") if False else P.wood("planks", (0.3, 0.2, 0.12))
        for i in range(8):
            C.box((0, 0.02, -2.4 + i * 0.62), (8, 0.1, 0.58), pm, bevel=0.01, c=coll("env"))
        C.area_light((0, -4, 2.5), (R(70), 0, 0), 260, 6, (1.0, 0.85, 0.7))
        C.point_light((-2.5, -1.5, 1.5), 120, (1.0, 0.6, 0.3), 0.3)
        cream = C.mat("cardtext", (0.92, 0.86, 0.72), rough=0.5)
        lines = p.get("lines", [])
        T = self.T
        objs = []
        if p.get("tally"):
            C.cyl((0, -0.12, -0.6), 0.05, 4.0, P.wood("stick", (0.45, 0.32, 0.2)), rot=(0, R(90), 0), c=coll("env"))
            for k in range(5):
                o = C.box((-0.8 + k * 0.4, -0.17, -0.6), (0.03, 0.03, 0.12), C.mat("notch", (0.85, 0.75, 0.55)), c=coll("anim"))
                objs.append((o, k / 7))
            t_ = C.text(lines[0] if lines else "DAY 5", (0, -0.15, 0.6), 0.9, "InterDisplay-Black.otf", cream, extrude=0.04)
            to_coll([t_], "anim")
            objs.append((t_, 0.7))
        elif p.get("triangle"):
            pts = [(-1.1, -0.9), (1.1, -0.9), (0, 0.7)]
            fires = []
            for k, (x, z) in enumerate(pts):
                f_ = P.Fire((x, -0.3, z - 0.25), 0.45, pit=False, light=False, seed=k)
                fires.append((f_, k / 5))
                for (o, *_r) in f_.tongues:
                    o.rotation_mode = "XYZ"
            for k, l in enumerate(lines):
                t_ = C.text(l, (0, -0.15, -1.6 - k * 0.55 + 0.1), 0.42, "InterDisplay-Black.otf", cream, extrude=0.02)
                to_coll([t_], "anim")
                objs.append((t_, 0.55 + k * 0.12))

            def ff(t):
                for (f_, a) in fires:
                    f_.update(t, 0.5 * smooth((t / T - a) / 0.12))
                    for (o, *_r) in f_.tongues:
                        o.rotation_euler.x = o.rotation_euler.x
            self.anims.append(ff)
        else:
            nL = len(lines)
            for k, l in enumerate(lines):
                t_ = C.text(l, (0, -0.15, (nL - 1) * 0.42 - k * 0.84), 0.62, "InterDisplay-Black.otf", cream, extrude=0.04, spacing=1.15)
                to_coll([t_], "anim")
                objs.append((t_, k / (nL + 0.6)))
        self.cam((0, -6.5, 0), (0, 0, 0), 40)

        def f(t):
            for (o, a) in objs:
                k = smooth((t / T - a) / 0.08)
                o.scale = (k, k, k)
                o.hide_render = k < 0.01
        self.anims.append(f)
        self.move = (1.0, 1.05, 0, 0, 0, 0)


class Inventory(Shot):
    def build(self):
        self.sun = C.world("day", strength=0.8, mist=(0, 1, 0.0, (0, 0, 0)))
        gm = C.ph_material("forest_leaves_02").copy()
        C.set_uv_scale(gm, 2.5)
        C.box((0, 0, -0.05), (4, 3, 0.1), gm, c=coll("env"))
        m_metal = C.mat("bottle", (0.6, 0.6, 0.62), rough=0.25, metal=1.0)
        items = []
        items.append(C.cyl((-0.6, 0.25, 0.04), 0.04, 0.26, m_metal, rot=(0, R(90), R(20))))
        items.append(C.box((-0.15, 0.35, 0.02), (0.12, 0.1, 0.04), C.mat("bread", (0.75, 0.55, 0.3), rough=0.9), bevel=0.015))
        items.append(C.box((0.45, 0.25, 0.04), (0.42, 0.3, 0.08), C.mat("rainjacket", (0.1, 0.25, 0.55), rough=0.5), bevel=0.04))
        cam_root = C.box((-0.45, -0.2, 0.04), (0.14, 0.09, 0.08), C.mat("camerabody", (0.05, 0.05, 0.05), rough=0.4), bevel=0.01)
        items.append(cam_root)
        items.append(C.cyl((-0.45, -0.28, 0.045), 0.035, 0.07, C.mat("lens", (0.02, 0.02, 0.02), rough=0.2), rot=(R(90), 0, 0)))
        items.append(C.box((0.05, -0.25, 0.012), (0.2, 0.025, 0.012), C.mat("knife", (0.75, 0.75, 0.78), rough=0.2, metal=1.0), bevel=0.003))
        items.append(C.box((-0.1, -0.25, 0.015), (0.1, 0.03, 0.022), C.mat("knifeh", (0.1, 0.1, 0.1)), bevel=0.006))
        items.append(C.cyl((0.45, -0.25, 0.012), 0.008, 0.16, C.mat("ferro", (0.25, 0.25, 0.27), rough=0.4, metal=1.0), rot=(0, R(90), R(-20))))
        items.append(C.cyl((0.35, -0.22, 0.014), 0.014, 0.07, C.mat("ferroh", (0.9, 0.3, 0.05)), rot=(0, R(90), R(-20))))
        to_coll(items, "anim")
        T = self.T
        order = [(items[0], 0.12), (items[1], 0.22), (items[2], 0.32), (items[3], 0.42), (items[4], 0.42), (items[5], 0.55), (items[6], 0.55), (items[7], 0.72), (items[8], 0.72)]
        self.cam((0, -0.05, 1.7), (0, 0, 0), 35)

        def f(t):
            for (o, a) in order:
                k = smooth((t / T - a) / 0.06)
                o.scale = (k, k, k)
                o.hide_render = k < 0.01
        self.anims.append(f)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


# ====================================================================== BEAR
class BearShot(Shot):
    def build(self):
        ph = self.p.get("phase", "shadow")
        ter = self.forest_env("night", amp=1.2, n_near=36, clear=[(0, 2, 6)], flat=[(0, 2, 6, 0.0)])
        pass
        fire = P.Fire((0, 0, 0), 0.0 if ph in ("shadow", "stand") else 0.25, seed=self.idx)
        self.flicker = 0.08
        sp = P.Sparks((0, 0, 0.15), 50, self.idx) if ph == "sparks" else None
        b = Bear((0.5, 6.0, 0), R(180))
        anim_obj(b.root)
        T = self.T
        n = None
        if self.p.get("noah") or ph in ("sparks",):
            n = self.noah((-0.6, -1.2, 0), R(170), "scared")
        if ph == "shadow":
            self.cam((-1.5, -3.5, 1.1), (0.5, 6, 0.9), 35)
            fire.light.data.energy = 60
        elif ph == "stand":
            self.cam((-0.8, -1.5, 0.9), (0.5, 6, 1.8), 40)
        elif ph in ("face", "sparks"):
            self.cam((-3.6, -3.2, 1.5), (0.7, 3.0, 1.1), 34)
        elif ph == "leave":
            self.cam((-1.5, -3.5, 1.2), (0.5, 6, 1.0), 35)

        def f(t):
            fire.update(t, 0.25 if ph in ("face",) else (0.25 + 0.6 * smooth((t - 0.3) / 0.6) if ph == "sparks" else (0.12 if ph == "leave" else 0.0)))
            if ph == "shadow":
                b.root.location = (0.5, 7.5 - min(1.5, t * 0.25), 0)
                b.pose("walk" if t < T * 0.6 else "sniff", t)
            elif ph == "stand":
                b.pose("sniff", t, stand=smooth(t / 2.0))
            elif ph in ("face",):
                b.root.location = (2.0, 4.5, 0)
                b.pose("sniff", t, stand=0.0)
            elif ph == "sparks":
                b.root.location = (2.0, 4.6 + min(0.6, t * 0.4), 0)
                b.pose("sniff", t, stand=max(0, 1 - t / 1.5) * 0.5)
                sp.update(t, 0.3)
            elif ph == "leave":
                b.root.rotation_euler = (0, 0, R(30))
                b.root.location = (0.5 - t * 0.35, 5.5 + t * 0.6, 0)
                b.pose("walk", t)
            if n:
                n.pose("arms_up", t)
                n.face(t, "scared", self.talking(t, "noah"))
        self.anims.append(f)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


# ====================================================================== OLD CABIN
class OldCabin(Shot):
    @staticmethod
    def interior(self, lamp=True):
        self.sun = C.world("interior", mist=(0, 1, 0.0, (0, 0, 0)))
        wall = P.wood("oldplank", (0.25, 0.21, 0.17))
        floor = P.wood("oldfloor", (0.2, 0.16, 0.12))
        C.box((0, 0, -0.05), (5, 4, 0.1), floor, c=coll("env"))
        for (loc, size) in (((0, 2, 1.3), (5, 0.12, 2.6)), ((-2.5, 0, 1.3), (0.12, 4, 2.6)), ((2.5, 0, 1.3), (0.12, 4, 2.6)), ((0, 0, 2.6), (5, 4, 0.1))):
            C.box(loc, size, wall, c=coll("env"))
        # window with daylight
        C.box((2.44, 0.6, 1.4), (0.05, 0.8, 0.6), C.emission_mat("winday", (0.75, 0.85, 1.0), 3.0), c=coll("env"))
        C.area_light((2.3, 0.6, 1.4), (0, R(-90), 0), 120, 0.8, (0.75, 0.85, 1.0))
        C.inst("WoodenTable_01", "WoodenTable_01", (0, 1.2, 0), 0, 0.85, c=coll("env"))
        C.inst("WoodenChair_01", "WoodenChair_01", (0.4, 0.6, 0), R(160), 0.45, c=coll("env"))
        bedw = P.wood("bedframe", (0.3, 0.22, 0.15))
        C.box((-1.6, 0.0, 0.3), (0.95, 2.0, 0.12), bedw, bevel=0.01, c=coll("env"))
        C.box((-1.6, 0.0, 0.41), (0.85, 1.9, 0.12), C.mat("mattress", (0.18, 0.15, 0.1), rough=0.95, noise_amt=0.5, noise_scale=10), bevel=0.04, c=coll("env"))
        for (x, y) in ((-2.0, -0.95), (-1.2, -0.95), (-2.0, 0.95), (-1.2, 0.95)):
            C.box((x, y, 0.25), (0.08, 0.08, 0.5), bedw, c=coll("env"))
        C.inst("barrel_stove", "barrel_stove", (1.8, 1.4, 0), 0, 1.0, c=coll("env"))
        C.inst("wooden_bookshelf_worn", "wooden_bookshelf_worn", (-1.5, 1.7, 0), 0, 0.9, c=coll("env"))
        for k in range(3):
            C.inst("russian_food_cans_01", "russian_food_cans_01_can_cond", (-1.6 + k * 0.12, 1.65, 1.15), 0, 1.6, c=coll("env"))
        C.inst("vintage_oil_lamp", "vintage_oil_lamp", (0.45, 1.2, 0.47), 0, 1.0, c=coll("env"))
        C.inst("vintage_oil_lamp", "vintage_oil_lamp_glass", (0.45, 1.2, 0.47), 0, 1.0, c=coll("env"))
        C.inst("hatchet", "hatchet", (-0.5, 1.1, 0.48), R(80), 1.0, ry=R(90), c=coll("env"))
        if lamp:
            C.point_light((0.45, 1.2, 0.75), 45, (1.0, 0.6, 0.28), 0.1, "lamp")
            C.inst("vintage_oil_lamp", "vintage_oil_lamp_flame", (0.45, 1.2, 0.47), 0, 1.0, c=coll("env"))
        self.ter = None

    def build(self):
        p = self.p
        view = p.get("view", "exterior")
        if view == "interior":
            OldCabin.interior(self, p.get("lamp", False))
            self.gz = lambda x, y: 0
            P.book((0.0, 1.15, 0.47), R(10), open_=False, page_img=None)
            act = p.get("noah")
            if act == "sit":
                n = self.noah((-1.6, 0.35, 0), R(10), "worried")
                self.anims.append(lambda t: (n.pose("read", t, seat=0.42), n.face(t, "worried")))
            elif act == "eat":
                n = self.noah((-1.6, 0.35, 0), R(10), "smile")
                self.anims.append(lambda t: (n.pose("eat", t, seat=0.42), n.face(t, "smile")))
            self.cam((1.7, -1.6, 1.5), (-0.4, 0.9, 0.7), 24)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
            return
        ter = self.forest_env("day", amp=1.8, n_near=38, clear=[(0, 6, 5)], flat=[(0, 6, 5, 0.0)], ferns=220, saplings=24)
        P.log_cabin((0, 7, -0.1), R(-8), old=True)
        if view == "reveal":
            for k in range(10):
                a, o = C.FERNS[k % 4]
                C.inst(a, o, (-1.5 + k * 0.35, -2.2 + self.r.uniform(-0.3, 0.3), self.gz(0, -2)), R(self.r.uniform(0, 360)), 2.2, c=coll("env"))
            self.cam((0.5, -4.5, self.gz(0, -4) + 1.2), (0, 7, 1.6), 40)
            self.move = (1.0, 1.15, 0, 0, 0, 0)
        else:
            self.cam((4.5, -2.5, 1.7), (0, 6.5, 1.5), 30)
            if p.get("noah") == "door":
                n = self.noah((0.2, 4.6, 0), R(185), "worried")
                self.anims.append(lambda t: (n.pose("stand", t, look=math.sin(t * 0.8) * 30), n.face(t, "worried", self.talking(t, "noah"))))


# ====================================================================== JOURNAL
class Journal(Shot):
    def build(self):
        page = self.p.get("page", "cover")
        self.sun = C.world("interior", mist=(0, 1, 0.0, (0, 0, 0)))
        tm = P.wood("table", (0.28, 0.2, 0.13))
        C.box((0, 0, -0.03), (2, 1.4, 0.06), tm, c=coll("env"))
        C.point_light((0.35, 0.25, 0.4), 18, (1.0, 0.62, 0.3), 0.06, "lamp")
        C.inst("vintage_oil_lamp", "vintage_oil_lamp", (0.42, 0.3, 0), 0, 1.0, c=coll("env"))
        C.inst("vintage_oil_lamp", "vintage_oil_lamp_glass", (0.42, 0.3, 0), 0, 1.0, c=coll("env"))
        C.inst("vintage_oil_lamp", "vintage_oil_lamp_flame", (0.42, 0.3, 0), 0, 1.0, c=coll("env"))
        img = os.path.join(TEX, f"journal_{page}.png")
        if page == "cover":
            P.book((0, 0, 0), R(-8), open_=False, page_img=img, s=1.6)
            self.cam((0.05, -0.32, 0.55), (0, 0.0, 0.0), 45, dof=4)
            self.camera.data.dof.focus_distance = 0.64
        else:
            P.book((0, 0, 0), R(3), open_=True, page_img=img, s=1.6)
            self.cam((0.0, -0.36, 0.66), (0, 0.02, 0.0), 45, dof=4)
            self.camera.data.dof.focus_distance = 0.75
        if self.p.get("hands"):
            skin = C.mat("skin_walt", (0.72, 0.52, 0.42), rough=0.6)
            plaid = C.mat("plaid_sleeve", (0.5, 0.05, 0.04), rough=0.85)
            self.sun = C.world("day", strength=1.0)
            for sx in (1, -1):
                C.sphere((0.2 * sx, -0.1, 0.03), 0.045, (1.4, 1.0, 0.5), skin)
                C.cyl((0.28 * sx, -0.25, 0.04), 0.045, 0.3, plaid, rot=(R(90), 0, R(-35 * sx)))
        self.move = (1.0, 1.1, -0.02, 0.02, 0.02, -0.02)


# ====================================================================== LOOKOUT / SIGNAL
def hill_env(self, time="day", seed=0):
    def ridge(x, y):
        return 9 * math.exp(-(math.hypot(x, y) / 26) ** 2) - 0.0008 * (x * x + y * y)

    def big(x, y):
        return 220 * math.exp(-(math.hypot(x - 300, y - 1600) / 600) ** 2)
    ter = C.Terrain(seed=seed % 30 + 2, amp=1.2, scale=0.06, ridge=ridge)
    gm = C.ph_material("rock_face").copy()
    C.set_uv_scale(gm, 1.0)
    C.tint(gm, (0.75, 0.75, 0.68), 0.6)
    ter.mesh(130, 110, (0, 0), gm, uv_tile=4)
    to_coll([bpy.data.objects["terrain"]], "env")
    val = C.Terrain(seed=seed % 30 + 9, amp=50, scale=0.003, ridge=big, base=-70)
    vm = C.mat("aerialground", (0.035, 0.05, 0.022), rough=0.95, noise_amt=0.7, noise_scale=0.02)
    val.mesh(4000, 180, (0, 1500), vm, uv_tile=20, name="valley")
    to_coll([bpy.data.objects["valley"]], "env")
    P.water_plane((420, 700, -44), (220, 160), P.water_mat("lake", (0.05, 0.1, 0.14), 0.02, 0.05))
    r = self.r
    keys = C.impostor_keys()
    for _ in range(4200):
        x, y = r.uniform(-900, 900), r.uniform(-300, 1500)
        if math.hypot(x, y) < 70 or math.hypot(x - 420, y - 700) < 140:
            continue
        h = val.h(x, y)
        if h > 110:
            continue
        C.inst_key(r.choice(keys), (x, y, h - 0.5), r.uniform(0, 6.28), r.uniform(1.5, 2.6), c=coll("env"))
    for _ in range(70):
        a_ = r.uniform(0, 6.28)
        d = r.uniform(26, 60)
        x, y = math.cos(a_) * d, math.sin(a_) * d
        if any(math.hypot(x - cx, y - cy) < 7 for (cx, cy) in ((6, -38), (14, -24), (10, -20), (9, -16), (-4, -16), (-6, -14), (15, -6))):
            continue
        a, o = r.choice(C.TREES)
        C.inst(a, o, (x, y, ter.h(x, y) - 0.3), r.uniform(0, 6.28), r.uniform(0.8, 1.15), c=coll("env"))
    for k in range(10):
        a, o = r.choice(C.ROCKS)
        x, y = r.uniform(-16, 16), r.uniform(-16, 16)
        if math.hypot(x, y) < 6:
            continue
        C.inst(a, o, (x, y, ter.h(x, y) - 0.3), r.uniform(0, 6.28), r.uniform(0.4, 1.0), c=coll("env"))
    self.ter = ter
    mist = (60, 1500, 0.6, (0.66, 0.75, 0.86)) if time == "day" else (60, 1300, 0.6, (0.9, 0.6, 0.42))
    self.sun = C.world("ridge" if time == "day" else time, mist=mist)
    return ter


class Lookout(Shot):
    def build(self):
        p = self.p
        ph = p.get("phase", "approach")
        time = "dusk" if ph == "cairn" else "day"
        if ph == "cairn":
            ter = self.forest_env("dusk", amp=1.5, n_near=30)
            P.lookout((4, 30, self.gz(4, 30) + 4), R(15), 11, repaired=False)
            stones = C.mat("cairnstone", (0.4, 0.4, 0.38), rough=0.85, noise_amt=0.5, noise_scale=6, bump=0.5)
            for k in range(7):
                C.sphere((0.6, 0.8, self.gz(0.6, 0.8) + 0.12 + k * 0.17), 0.28 - k * 0.03, (1.2, 1.0, 0.6), stones, c=coll("env"))
            w = self.walt((0, 0.2, self.gz(0, 0.2)), R(-110))
            n = self.noah((-1.2, -0.6, self.gz(-1.2, -0.6)), R(-60), "cry")
            self.anims.append(lambda t: (w.pose("kneel_cairn", t), w.face(t, "cry"), n.pose("stand", t, tilt=8), n.face(t, "cry")))
            self.cam((2.6, -4.2, self.gz(2, -4) + 1.5), (0, 3, self.gz(0, 3) + 1.6), 30)
            self.move = (1.0, 1.06, 0, 0, 0, 0)
            return
        ter = hill_env(self, "day", self.seed)
        z0 = ter.h(0, 0)
        H = 11
        tw = P.lookout((0, 0, z0 - 0.1), R(0), H, repaired=(ph == "repaired"), broken_rung=(ph == "climb"))
        tilt = tw["ladder_tilt"]
        cab_z = z0 + H
        if ph == "approach":
            self.cam((6, -38, ter.h(6, -38) + 1.6), (0, 0, z0 + 7), 30)
            n = self.noah((5, -33, ter.h(5, -33)), R(190), "tired")
            T = self.T

            def f(t):
                y = -33 + t * 0.5
                x = 5 - t * 0.12
                n.place((x, y, ter.h(x, y)), R(170))
                n.pose("limp", t, speed=0.6)
                n.face(t, "tired")
            self.anims.append(f)
        elif ph == "low":
            self.cam((5, -9, z0 + 0.6), (0, 0, z0 + 9), 22)
            self.move = (1.1, 1.0, 0, 0.04, 0, -0.03)
        elif ph == "climb":
            self.cam((5.5, -8, z0 + 6), (0, -2.2, z0 + 6.5), 32)
            n = self.noah((0, -3.2, z0 + 3.5), 0)
            T = self.T

            def f(t):
                k = t / T
                s_ = 4.0 + k * 4.5
                pos = Vector((0, -2.6 - 0.6 - math.sin(tilt) * 0, z0)) + Vector((0, math.sin(tilt) * s_ * 0.98, math.cos(tilt) * s_))
                pos.y = -2.6 - 0.6 + math.sin(tilt) * s_ - 0.35
                n.place(pos, 0)
                n.root.rotation_euler = (-tilt, 0, 0)
                n.pose("climb", t)
                n.face(t, "scared")
            self.anims.append(f)
        elif ph in ("view", "listen"):
            # inside the cab looking out over the valley (valley and lake lie to +y)
            n = self.noah((0.7, 1.1, cab_z + 0.2), math.pi, "hope")
            self.cam((-0.9, -1.3, cab_z + 1.85), (420, 700, cab_z - 60), 26)
            self.move = (1.0, 1.05, 0, 0, 0, 0)
            if ph == "listen":
                self.cam((0.35, 1.85, cab_z + 1.62), (0.7, 1.1, cab_z + 1.6), 40, dof=2.8)
                self.camera.data.dof.focus_distance = 0.85
                n.heading = math.pi + R(25)
            self.anims.append(lambda t: (n.pose("stand", t, look=-25 if ph == "listen" else 0, tilt=-6), n.face(t, "hope", self.talking(t, "noah"))))
        elif ph == "wave":
            self.cam((14, -24, ter.h(14, -24) + 3), (0, 0, cab_z + 0.5), 32)
            n = self.noah((0, -2.65, cab_z + 0.2), 0, "hope")
            sm = [P.Smoke((x, y, ter.h(x, y)), 45, 24, 1.4, seed=k) for k, (x, y) in enumerate([(8, 4), (11, 9), (5, 10)])]
            pl = P.Floatplane((0, 0, 0), 0)
            T = self.T

            def f(t):
                n.pose("wave", t)
                n.face(t, "hope", self.talking(t, "noah"))
                for s_ in sm:
                    s_.update(t)
                k = t / T
                pl.root.location = Vector((-120, 160, 70)).lerp(Vector((80, 40, 40)), k)
                pl.root.rotation_euler = (0, 0, R(-120))
                pl.update(t, bank=math.sin(t * 3) * 18)
            self.anims.append(f)
        elif ph == "repaired":
            self.cam((9, -16, ter.h(9, -16) + 1.7), (0, 0, z0 + 6.5), 30)
            self.move = (1.0, 1.08, 0, 0, 0, 0)


class Signal(Shot):
    def build(self):
        ph = self.p.get("phase", "build")
        ter = hill_env(self, "day", self.seed)
        z0 = ter.h(0, 0)
        P.lookout((0, 0, z0 - 0.1), 0, 11)
        piles = [(8, 4), (11, 9), (5, 10)]
        lean = P.wood("branch", (0.25, 0.17, 0.1))
        for (x, y) in piles:
            z = ter.h(x, y)
            for k in range(8):
                a = k / 8 * 6.28
                C.cyl((x + math.cos(a) * 0.3, y + math.sin(a) * 0.3, z + 0.5), 0.04, 1.3, lean, rot=(R(25) * math.cos(a), R(25) * math.sin(a), 0), verts=6, c=coll("env"))
            a2, o2 = C.SAPLINGS[0]
            C.inst(a2, o2, (x, y, z + 0.4), 0, 0.18, c=coll("env"))
        T = self.T
        if ph == "build":
            self.cam((15, -6, ter.h(15, -6) + 2.0), (7, 8, ter.h(7, 8) + 0.6), 30)
            n = self.noah((12, 2, ter.h(12, 2)), R(120))

            def f(t):
                k = (t * 0.12) % 1.0
                x = lerp(12, 8.6, k if k < 0.5 else 1 - k)
                y = lerp(2, 4.6, k if k < 0.5 else 1 - k)
                n.place((x, y, ter.h(x, y)), R(120) if k < 0.5 else R(-60))
                n.pose("walk", t, speed=0.6)
                n.pose("carry", t) if k < 0.5 else None
                n.face(t, "tired")
            self.anims.append(f)
        else:
            sm = []
            fires = []
            for k, (x, y) in enumerate(piles):
                z = ter.h(x, y)
                fires.append(P.Fire((x, y, z), 0.9, pit=False, logs=False, seed=k))
                sm.append(P.Smoke((x, y, z + 1.0), 45, 26, 1.3, seed=k))
            pl = None
            if ph == "plane":
                pl = P.Floatplane((0, 0, 0), 0)
                self.cam((17, -5, ter.h(17, -5) + 1.8), (4, 40, z0 + 22), 26)
            else:
                self.cam((18, -4, ter.h(18, -4) + 2.0), (7, 8, z0 + 7), 26)

            def f(t):
                for i, (fi, s_) in enumerate(zip(fires, sm)):
                    a = 0.0 if ph == "plane" else i * 0.12 * T
                    amt = smooth((t - a) / (T * 0.25)) if ph == "smoke" else 1.0
                    fi.update(t, 0.9 * amt)
                    s_.update(t + (8 if ph == "plane" else 0), amount=amt)
                if pl:
                    k = t / T
                    pl.root.location = Vector((260, 420, 160)).lerp(Vector((60, 120, 60)), k)
                    pl.root.rotation_euler = (0, 0, R(160))
                    pl.update(t, bank=-25)
            self.anims.append(f)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


# ====================================================================== TITLE / CHAPTER / END CARD backgrounds
class TitleBG(Shot):
    def build(self):
        ter = self.forest_env("night", amp=2.5, n_near=44, seed=7)
        pass
        fire = P.Fire((1.5, 9, self.gz(1.5, 9)), 0.7, seed=3)
        self.anims.append(lambda t: fire.update(t))
        self.cam((0, -4, self.gz(0, -4) + 1.0), (0, 10, self.gz(0, 10) + 5), 24)
        self.move = (1.1, 1.0, 0, 0.03, 0, -0.02)
        self.flicker = 0.06


class EndBG(Shot):
    def build(self):
        ter = hill_env(self, "dusk", 5)
        z0 = ter.h(0, 0)
        P.lookout((0, 0, z0 - 0.1), 0, 11, repaired=True)
        self.cam((10, -20, ter.h(10, -20) + 1.8), (0, 0, z0 + 6), 30)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class ChapterBG(Shot):
    def build(self):
        self.forest_env("fog", amp=2.0, n_near=44, seed=21)
        self.cam((0, -4, self.gz(0, -4) + 1.5), (0, 10, self.gz(0, 10) + 2.5), 28)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


SHOTS = {
    "forest": Forest, "aerial": Aerial, "lake": Lake, "ridge": Ridge, "cabin": Cabin, "fire": FireShot,
    "noah": NoahClose, "walt": WaltClose, "messenger": Messenger, "stream": Stream, "shelter": Shelter,
    "map": MapShot, "card": Card, "inventory": Inventory, "bear": BearShot, "oldcabin": OldCabin,
    "journal": Journal, "lookout": Lookout, "signal": Signal, "title": TitleBG, "endCard": EndBG, "chapter": ChapterBG,
}
