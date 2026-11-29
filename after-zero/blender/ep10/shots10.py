"""Episode 10 shot library (WHAT IF YOU WERE TRAPPED IN A CAVE?).

Built on the episode-9 pipeline (blender/ep9: core, chars, props, shots). Adds a procedural
limestone cave (tubes, chambers, stalactites, lakes, volumetric haze), cave lighting
(headlamps, candle, stove, flash, diver lights, daylight shaft) and the exterior sets
(cave mouth, rescue camp, storm, the shaft opening in the forest).
"""
import bpy, math, os, random, sys
from mathutils import Vector, noise

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "ep9"))
import core as C
import props as P
import shots as S9
from chars import Character
from core import coll, smooth, lerp
from shots import Shot, to_coll, anim_obj, anim_char, closeup_bg, Card

R = math.radians
TEX = os.path.join(C.ROOT, "blender", "ep10", "tex")


# ====================================================================== materials
def tex_material(asset, tint=(1, 1, 1), name=None, scale=0.35):
    """Principled material from a Poly Haven texture set (diffuse / normal / roughness / displacement-as-bump)."""
    key = name or ("tex:" + asset)
    if key in C._mats:
        return C._mats[key]
    d = os.path.join(C.ASSETS, asset, "textures")
    m = bpy.data.materials.new(key)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs[C.SPEC].default_value = 0.45

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])

    def img(fn, data=False):
        n = nt.nodes.new("ShaderNodeTexImage")
        n.image = bpy.data.images.load(os.path.join(d, fn), check_existing=True)
        n.projection = "BOX"
        n.projection_blend = 0.3
        nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
        if data:
            n.image.colorspace_settings.name = "Non-Color"
        return n
    dif = img(f"{asset}_diff_1k.jpg")
    hs = nt.nodes.new("ShaderNodeHueSaturation")
    hs.inputs["Saturation"].default_value = 0.45
    nt.links.new(dif.outputs["Color"], hs.inputs["Color"])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs[0].default_value = 1.0
    mix.inputs[7].default_value = tuple(tint) + (1,)
    nt.links.new(hs.outputs["Color"], mix.inputs[6])
    nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    ro = img(f"{asset}_rough_1k.exr", True)
    nt.links.new(ro.outputs["Color"], b.inputs["Roughness"])
    nm = img(f"{asset}_nor_gl_1k.exr", True)
    nmap = nt.nodes.new("ShaderNodeNormalMap")
    nt.links.new(nm.outputs["Color"], nmap.inputs["Color"])
    dp = img(f"{asset}_disp_1k.png", True)
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.35
    nt.links.new(dp.outputs["Color"], bp.inputs["Height"])
    nt.links.new(nmap.outputs["Normal"], bp.inputs["Normal"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    C._mats[key] = m
    return m


def rock_mat(kind="lime", scale=1.0):
    key = f"rock10_{kind}_{scale}"
    if key in C._mats:
        return C._mats[key]
    asset, tint = {"lime": ("marble_cliff_02", (0.8, 0.74, 0.66)), "dark": ("rock_wall_08", (0.6, 0.52, 0.44)),
                   "floor": ("river_small_rocks", (0.62, 0.55, 0.46))}.get(kind, ("dark_rock_02", (0.8, 0.8, 0.8)))
    return tex_material(asset, tint, key, 0.35 * scale)


def calcite():
    return C.mat("calcite", (0.62, 0.55, 0.45), rough=0.3, spec=0.8, noise_amt=0.5, noise_scale=6, bump=0.4)


def crystal_mat():
    return C.mat("crystal", (0.9, 0.92, 0.95), rough=0.08, spec=1.0, alpha=0.7)


def lake_mat(flood=0.0):
    if flood > 0:
        return P.water_mat("floodwater", (0.13, 0.08, 0.035), 0.15, 0.6, foam=0.4)
    return P.water_mat("cavelake", (0.006, 0.014, 0.018), 0.02, 0.06)


def haze(center, size, density=0.02, col=(0.75, 0.72, 0.66)):
    """Volumetric haze box (env only) so headlamp and daylight beams are visible."""
    m = bpy.data.materials.new("haze")
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    v = nt.nodes.new("ShaderNodeVolumePrincipled")
    v.inputs["Density"].default_value = density
    v.inputs["Color"].default_value = tuple(col) + (1,)
    nt.links.new(v.outputs[0], out.inputs["Volume"])
    o = C.box(center, size, m, name="haze", c=coll("env"))
    sc = bpy.context.scene
    if C.LEGACY:
        sc.eevee.use_volumetric_lights = True
        sc.eevee.volumetric_tile_size = "4"
        sc.eevee.volumetric_samples = 96
        sc.eevee.volumetric_start = 0.1
        sc.eevee.volumetric_end = max(size) * 1.5
    return o


# ====================================================================== cave geometry
def resample(path, step):
    pts = [Vector(p) for p in path]
    out = [pts[0]]
    acc = 0.0
    for a, b in zip(pts[:-1], pts[1:]):
        L = (b - a).length
        k = step - acc
        while k <= L:
            out.append(a.lerp(b, k / L))
            k += step
        acc = L - (k - step)
    if (out[-1] - pts[-1]).length > step * 0.3:
        out.append(pts[-1])
    return out


class CaveTube:
    """A noisy limestone tube along a path. rad(u)->(rx, rz); floor(x, y, cz)->z or None."""

    def __init__(self, path, rad, step=0.35, res_v=48, seed=0, rough=0.32, floor=None, m=None, cap=(True, True),
                 name="cave", detail=1.0, uv=3.0):
        ring_c = resample(path, step)
        N = len(ring_c)
        self.rings = []
        verts, faces, uvs = [], [], []
        L = 0.0
        sd = Vector((seed * 3.1, seed * 1.7, seed * 0.9))
        for i, c in enumerate(ring_c):
            a = ring_c[max(0, i - 1)]
            b = ring_c[min(N - 1, i + 1)]
            t = (b - a).normalized()
            ref = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
            side = t.cross(ref).normalized()
            up = side.cross(t).normalized()
            u = i / max(1, N - 1)
            rx, rz = rad(u)
            tap = 1.0
            if cap[0]:
                tap *= 0.06 + 0.94 * smooth(i / 3.5)
            if cap[1]:
                tap *= 0.06 + 0.94 * smooth((N - 1 - i) / 3.5)
            if i > 0:
                L += (c - ring_c[i - 1]).length
            ring = []
            for j in range(res_v):
                th = 2 * math.pi * j / res_v
                d = side * math.cos(th) * rx + up * math.sin(th) * rz
                p0 = c + d
                n = noise.noise(p0 * 0.18 + sd) * 0.7 + noise.noise(p0 * 0.55 + sd) * 0.3 * detail + noise.noise(p0 * 1.6 + sd) * 0.08 * detail
                p = c + d * (1 + rough * n) * tap
                if floor is not None:
                    fz = floor(p.x, p.y, c.z)
                    if fz is not None and p.z < fz:
                        p.z = fz + noise.noise(p * 0.9 + sd) * 0.06
                verts.append(tuple(p))
                uvs.append((L / uv, th * (rx + rz) * 0.5 / uv))
                ring.append(len(verts) - 1)
            self.rings.append((c, side, up, rx, rz, ring))
        for i in range(N - 1):
            for j in range(res_v):
                a = i * res_v + j
                b = i * res_v + (j + 1) % res_v
                faces.append((a, b, b + res_v, a + res_v))
        me = bpy.data.meshes.new(name)
        me.from_pydata(verts, [], faces)
        uvl = me.uv_layers.new()
        for poly in me.polygons:
            poly.use_smooth = True
            for li in poly.loop_indices:
                vi = me.loops[li].vertex_index
                uvl.data[li].uv = uvs[vi]
        o = bpy.data.objects.new(name, me)
        C.link(o)
        if m:
            me.materials.append(m)
        to_coll([o], "env")
        self.obj = o
        self.verts = verts
        self.res_v = res_v

    def surface_points(self, r, n, kind="ceiling", lo=0.15, hi=0.85):
        """Random points on the ceiling (sin(th) > 0.55) or the floor (sin(th) < -0.55)."""
        out = []
        tries = 0
        while len(out) < n and tries < n * 40:
            tries += 1
            i = r.randrange(int(len(self.rings) * lo), max(int(len(self.rings) * lo) + 1, int(len(self.rings) * hi)))
            j = r.randrange(self.res_v)
            th = 2 * math.pi * j / self.res_v
            s = math.sin(th)
            if (kind == "ceiling" and s > 0.5) or (kind == "floor" and s < -0.6) or (kind == "wall" and abs(s) < 0.4):
                out.append(Vector(self.verts[self.rings[i][5][j]]))
        return out


def stalactites(points, r, scale=1.0, m=None, c=None, up=False):
    m = m or calcite()
    objs = []
    for p in points:
        w = r.uniform(0.04, 0.28) * scale
        d = w * r.uniform(4, 11)
        if up:
            o = C.cone((p.x, p.y, p.z + d / 2 - 0.05), w * 1.3, w * 0.12, d, m, verts=10, name="stalagmite", c=c or coll("env"))
        else:
            o = C.cone((p.x, p.y, p.z - d / 2 + 0.05), w * 0.05, w, d, m, verts=10, name="stalactite", c=c or coll("env"))
        o.rotation_euler = (r.uniform(-0.05, 0.05), r.uniform(-0.05, 0.05), r.uniform(0, 6.28))
        objs.append(o)
    return objs


def rock_slab(loc, size, m, seed=0, name="slab", c=None, sub=3, amp=0.12):
    """A displaced box: boulders, ledges, cliff faces."""
    o = C.box(loc, size, m, name=name, c=c or coll("env"))
    mod = o.modifiers.new("sub", "SUBSURF")
    mod.levels = sub
    mod.render_levels = sub
    tx = bpy.data.textures.new(f"rk{seed}", "CLOUDS")
    tx.noise_scale = 0.6
    d = o.modifiers.new("disp", "DISPLACE")
    d.texture = tx
    d.strength = amp
    d.texture_coords = "GLOBAL"
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def wall_grid(center, w, h, m, normal_y=1.0, seed=0, amp=0.35, res=60, name="wall", c=None, slot=None, hole=None):
    """Vertical noisy rock wall in the x-z plane at y=center.y. slot=(x0, x1) cuts a vertical crack."""
    cx, cy, cz = center
    verts, faces = [], []
    n = res + 1
    sd = Vector((seed, seed * 0.3, 1.1))
    for j in range(n):
        for i in range(n):
            x = cx - w / 2 + w * i / res
            z = cz - h / 2 + h * j / res
            p = Vector((x, cy, z))
            dy = noise.noise(p * 0.5 + sd) * amp + noise.noise(p * 1.7 + sd) * amp * 0.3
            verts.append((x, cy + dy * normal_y, z))
    for j in range(res):
        for i in range(res):
            if slot:
                x0 = cx - w / 2 + w * i / res
                if slot[0] < x0 < slot[1]:
                    continue
            if hole:
                hx, hz, rx, rz = hole
                x0 = cx - w / 2 + w * (i + 0.5) / res
                z0 = cz - h / 2 + h * (j + 0.5) / res
                wob = 1 + 0.18 * noise.noise(Vector((x0 * 0.9, z0 * 0.9, seed)))
                if z0 > hz - rz * 0.2 and ((x0 - hx) / rx) ** 2 + ((z0 - hz) / rz) ** 2 < wob:
                    continue
                if z0 <= hz - rz * 0.2 and abs(x0 - hx) < rx * 0.98 * wob and z0 > hz - rz * 1.1:
                    continue
            a = j * n + i
            faces.append((a, a + 1, a + n + 1, a + n))
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    uvl = me.uv_layers.new()
    for poly in me.polygons:
        poly.use_smooth = True
        for li in poly.loop_indices:
            v = verts[me.loops[li].vertex_index]
            uvl.data[li].uv = (v[0] / 2.5, v[2] / 2.5)
    o = bpy.data.objects.new(name, me)
    C.link(o)
    me.materials.append(m)
    to_coll([o], "env")
    return o


def headlamp(pos, target, energy=900, angle=38, col=(1.0, 0.93, 0.8)):
    o = C.spot(pos, target, energy, angle, col, "headlamp", 0.05)
    o.data.specular_factor = 0.2
    return o


def fill(loc, energy, col=(1.0, 0.86, 0.66), radius=2.0):
    """Fill light without specular (no fake highlight discs on the water)."""
    o = C.point_light(loc, energy, col, radius, "fill")
    o.data.specular_factor = 0.0
    return o


def fwd(h):
    return Vector((math.sin(h), -math.cos(h), 0))


# ====================================================================== the Cathedral (shared chamber)
CATH_WATER = 2.6


def cath_floor(x, y, cz):
    base = 1.9 + max(0.0, -x - 1.5) * 0.42 + 0.25 * noise.noise(Vector((x * 0.12, y * 0.12, 3.3)))
    if -12.5 < x < -6.5 and -3.0 < y < 4.0:     # the ledge
        base = max(base, 5.4)
    return base


def cathedral(self, flood=0.0, lake=True, n_tites=140, seed=5):
    r = random.Random(seed)
    path = [(0, -34, 7), (1.5, -18, 7.5), (-1, 0, 8), (2, 18, 7.5), (0, 34, 7)]

    def rad(u):
        k = math.sin(u * math.pi)
        return (8 + 9 * k, 6 + 6 * k)
    tube = CaveTube(path, rad, step=0.9, res_v=64, seed=seed, rough=0.42, floor=cath_floor, m=rock_mat("lime", 0.6), name="cathedral", uv=4.0)
    pts = tube.surface_points(r, n_tites, "ceiling", 0.12, 0.88)
    stalactites(pts, r, 2.2)
    flo = [p for p in tube.surface_points(r, 60, "floor", 0.15, 0.85) if p.x < -3]
    stalactites(flo, r, 0.7, up=True)
    # flowstone curtains along the walls
    # ledge boulders
    m = rock_mat("lime", 1.0)
    rock_slab((-9.5, 0.5, 5.0), (4.5, 6.0, 1.2), m, 1, "ledge")
    for k in range(5):
        rock_slab((-8 + r.uniform(-3, 3), r.uniform(-5, 5), 3.5 + r.uniform(0, 1.5)), (r.uniform(1, 2.5),) * 3, m, k + 3, "boulder")
    level = CATH_WATER + flood * 3.6
    if lake:
        P.water_plane((14, 0, level), (60, 70), lake_mat(flood), c=coll("env"), name="lake")
    self.ssr = True
    self.water_level = level
    return tube


def cave_world(self, glow=0.0, haze_d=0.0, box=((0, 0, 7), (60, 70, 24))):
    C.world("cave", sun=False)
    if glow:
        C.point_light((0, 0, 14), 4000 * glow, (0.55, 0.65, 0.85), 8, "glow")
    if haze_d:
        haze(box[0], box[1], haze_d)


# ====================================================================== CAVE shot
class Cave(Shot):
    def build(self):
        p = self.p
        room = p.get("room", "passage")
        light = p.get("light", "lamp")
        flood = p.get("flood", 0.0)
        self.T_ = self.T
        getattr(self, "room_" + room)(p, light, flood)

    # ---------- helpers
    def caver(self, kind, loc, heading, mood="calm", lamp=True):
        ch = Character(kind, loc, heading, helmet=True, lamp_on=lamp)
        ch.mood = mood
        anim_char(ch)
        self.chars.append(ch)
        return ch

    def lights(self, light, anchor, aim, glow=0.0):
        """Standard lighting rigs. anchor = (x,y,z) of the main lamp, aim = target."""
        if light == "dark":
            cave_world(self, glow=self.p.get("glow", 0.08))
            return
        cave_world(self, glow=glow, haze_d=0.012 if light in ("lamp", "dim", "diver", "beam") else 0.0)
        if light in ("lamp", "dim"):
            e = 900 if light == "lamp" else 260
            headlamp(anchor, aim, e, 60)
            C.point_light(Vector(anchor) + Vector((0, 0, 0.3)), 60 if light == "lamp" else 18, (1.0, 0.9, 0.75), 0.4, "spill")
        elif light == "candle":
            self.candle_light = C.point_light(anchor, 70, (1.0, 0.55, 0.22), 0.05, "candle")
            self.flicker = 0.1
        elif light == "stove":
            C.point_light(anchor, 90, (1.0, 0.62, 0.3), 0.1, "stove")
            C.point_light(Vector(anchor) + Vector((0, 0, -0.1)), 25, (0.3, 0.45, 1.0), 0.05, "stoveblue")
            self.flicker = 0.05
        elif light == "flash":
            al = C.area_light(anchor, (0, 0, 0), 2400, 1.5, (1.0, 0.98, 0.95))
            C.look_at(al, aim)

    # ---------- rooms
    def room_cathedral(self, p, light, flood):
        cathedral(self, flood)
        if p.get("small"):
            self.lights("candle", (-9.6, 0.3, 6.3), (0, 0, 0))
            cave_world(self, glow=0.04)
            self.cam((-4, -16, 6.5), (-9, 2, 6.8), 22)
            self.move = (1.0, 1.05, 0, 0, 0, 0)
            return
        cave_world(self, glow=0.05, haze_d=0.01)
        n = self.p.get("noah")
        T = self.T
        if n == "run":
            a, b = Vector((-9.5, -5, 0)), Vector((-8.5, -18, 0))
            nn = self.caver("noah", (0, 0, 0), R(180), "scared")
            le = self.caver("lena", (0, 0, 0), R(180), "worried")

            def f(t):
                k = t / T
                for ch, off in ((le, Vector((0.8, -1.4, 0))), (nn, Vector((0, 0, 0)))):
                    q = a.lerp(b, k) + off
                    q.z = cath_floor(q.x, q.y, 0)
                    ch.place(q, R(180) + 0.12)
                    ch.pose("run", t + off.y)
                    ch.face(t, ch.mood)
            self.anims.append(f)
            for k in range(6):
                fill((random.Random(k).uniform(-4, 8), -24 + k * 9, 9), 3500)
            self.cam((-6.5, -22, cath_floor(-6.5, -22, 0) + 1.8), (-9, -11, cath_floor(-9, -11, 0) + 1.2), 28)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
        else:
            if n:
                z = cath_floor(-8, -7, 0)
                nn = self.caver("noah", (-8, -7, z), R(200))
                le = self.caver("lena", (-6.8, -7.6, cath_floor(-6.8, -7.6, 0)), R(185))
                self.anims.append(lambda t: (nn.pose("look_up", t), le.pose("stand", t, look=20), nn.face(t, "shock"), le.face(t, "calm")))
                headlamp((-8, -7, z + 1.75), (2, 14, 12), 3000, 30)
                headlamp((-6.8, -7.6, z + 1.75), (8, 12, 4), 2600, 30)
                self.cam((-10.5, -15.5, z + 2.0), (2, 8, 8), 22)
            else:
                headlamp((-10, -14, 4.5), (0, 12, 12), 2600, 30)
                headlamp((-8.8, -14.6, 4.5), (6, 8, 4), 2200, 30)
                self.cam((-12, -24, 4.6), (0, 8, 7), 20)
            for k in range(6):
                fill((random.Random(k).uniform(-4, 8), -24 + k * 9, 9), 3500)
            fill((-9, -10, 6), 900)
            self.move = (1.0, 1.06, -0.02, 0.02, 0.02, -0.02)

    def room_chamber(self, p, light, flood):
        cathedral(self, 0.0)
        cave_world(self, glow=0.0)
        for k in range(5):
            fill((random.Random(k).uniform(-4, 8), -22 + k * 9, 9), 2600, (0.6, 0.7, 0.9))
        self.cam((-12, -24, 4.6), (0, 8, 7), 20)
        self.move = (1.12, 1.0, 0, 0, 0, 0)

    def room_lake(self, p, light, flood):
        cathedral(self, flood)
        cave_world(self, glow=0.03, haze_d=0.008)
        lv = self.water_level
        if light == "diver":
            g = C.point_light((1.5, 1.0, lv - 0.6), 1200, (0.3, 1.0, 0.6), 0.5, "diverglow")
            g.data.specular_factor = 0.3
            self.diver = g
            headlamp((-9.2, 0.5, 6.6), (8, 6, lv), 900, 50)
            for k in range(3):
                fill((2 + k * 6, -6 + k * 6, 9), 1200)
            mk = Character("marko", (1.5, 1.0, lv - 3.0), R(110), helmet=True)
            anim_char(mk)
            T = self.T
            beams = [headlamp((8, 6, lv - 1.0), (2, 0, lv + 2), 0, 35)]

            def f(t):
                k = smooth((t - T * 0.25) / (T * 0.55))
                mk.root.location.z = lv - 3.2 + 2.0 * k
                mk.pose("stand", t, look=-20)
                mk.face(t, "shock")
                for b in beams:
                    b.data.energy = 0
            self.anims.append(f)
            self.cam((-3.5, -1.6, 4.6), (1.5, 1.0, lv + 0.6), 35)
            self.move = (1.0, 1.1, 0, 0, 0.03, 0.02)
            return
        if p.get("end"):
            le = self.caver("lena", (-9.6, 0.6, 5.8), R(45), "smile", lamp=False)
            self.anims.append(lambda t: (le.pose("sit", t, seat=0.42, warm=False), le.face(t, "smile")))
            C.point_light((-8.5, -0.8, 6.8), 40, (1.0, 0.85, 0.65), 0.3)
            headlamp((-7, -2, 7.2), (14, 4, lv), 1400, 40)
            self.cam((-4.5, -4.5, 6.6), (-9.2, 0.8, 6.2), 30)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
            return
        if p.get("noah") == "drink":
            n = self.caver("noah", (-3.8, -1.2, cath_floor(-3.8, -1.2, 0)), R(90))
            self.anims.append(lambda t: (n.pose("crouch", t), n.face(t, "tired")))
            headlamp((-3.8, -1.2, cath_floor(-3.8, -1.2, 0) + 1.2), (1, -1, lv), 900, 45)
            self.cam((1.5, -4.5, lv + 0.6), (-3.6, -1, lv + 0.6), 30)
            self.move = (1.0, 1.06, 0, 0, 0, 0)
            return
        headlamp((-9.2, 0.5, 6.6), (14, 10, lv), 2400, 40)
        headlamp((-9.6, -0.5, 6.6), (12, -8, lv + 3), 1800, 40)
        for k in range(5):
            fill((4 + k * 4, -12 + k * 7, 9), 2200)
        self.cam((2.0, -11, lv + 0.7), (10, 14, lv + 4.5), 22)
        self.move = (1.0, 1.06, 0.02, 0, -0.02, 0)

    def room_ledge(self, p, light, flood):
        cathedral(self, flood)
        lv = self.water_level
        T = self.T
        zl = 5.65
        npos, lpos = Vector((-9.4, -0.65, zl)), Vector((-9.4, 0.65, zl))
        nk = p.get("noah", "sit" if light == "dark" else None)
        lk = p.get("lena", "sit" if light == "dark" else None)
        anchor = Vector((-8.4, -0.1, zl + 0.25))
        if light in ("lamp", "dim"):
            self.lights(light, (-5.8, -1.2, zl + 2.2), (-9.4, 0.0, zl + 0.6))
            headlamp((-9.2, -0.4, zl + 1.2), (8, 2, lv), 600 if light == "lamp" else 0, 40)
        elif light == "dark":
            self.lights("dark", anchor, anchor)
            g = C.point_light((-6.8, -1.6, zl + 1.8), 25 * p.get("glow", 0.08) / 0.08, (0.45, 0.55, 0.85), 1.0, "darkglow")
        else:
            self.lights(light, anchor, anchor)
            if light == "stove":
                C.cyl(anchor + Vector((0, 0, -0.12)), 0.07, 0.12, C.mat("stove", (0.4, 0.4, 0.42), metal=1.0, rough=0.3), c=coll("env"))
                C.cyl(anchor + Vector((0, 0, 0.02)), 0.09, 0.1, C.mat("pot", (0.25, 0.25, 0.27), metal=1.0, rough=0.35), c=coll("env"))
            if light == "candle":
                C.cyl(anchor + Vector((0, 0, -0.14)), 0.018, 0.1, C.mat("wax", (0.85, 0.8, 0.65), rough=0.4), c=coll("env"))
                fl = C.cone(anchor + Vector((0, 0, -0.07)), 0.012, 0.0, 0.05, C.emission_mat("candleflame", (1.0, 0.6, 0.2), 12), c=coll("anim"))
        if flood:
            P.water_plane((14, 0, lv), (60, 70), lake_mat(flood), c=coll("env"), name="flood")
        n = l = None
        if nk in ("sit", "wake", "eat") and not lk == "hurt":
            rock_slab(tuple(npos + Vector((0, 0, 0.12))), (0.5, 0.5, 0.42), rock_mat("lime", 2.0), 91, "seat", amp=0.05)
        if lk in ("sit",) and nk != "kneel":
            rock_slab(tuple(lpos + Vector((0, 0, 0.12))), (0.5, 0.5, 0.42), rock_mat("lime", 2.0), 92, "seat", amp=0.05)
        if nk:
            n = self.caver("noah", tuple(npos), R(100), "calm", lamp=light in ("lamp",))
        if lk:
            l = self.caver("lena", tuple(lpos), R(80), "calm", lamp=False)
        if p.get("visions"):
            vis = []
            r = random.Random(3)
            for k in range(14):
                col = r.choice([(0.9, 0.3, 0.6), (0.3, 0.6, 1.0), (1.0, 0.8, 0.2), (0.4, 1.0, 0.6)])
                o = C.sphere((r.uniform(-8, -3), r.uniform(-3, 3), r.uniform(5.5, 8.5)), r.uniform(0.1, 0.5), (1, 1, 1),
                             C.emission_mat(f"vis{k}", col, 2.0, alpha=0.5), c=coll("anim"))
                vis.append((o, r.uniform(0, 6), r.uniform(0.3, 1.0)))

            def fv(t):
                for (o, ph, sp) in vis:
                    a = max(0.0, math.sin(t * sp + ph))
                    o.scale = (a, a, a)
                    o.hide_render = a < 0.05
            self.anims.append(fv)

        def f(t):
            if n:
                act = nk
                if act in ("sit", "wake"):
                    n.pose("sit", t, seat=0.38, warm=light in ("candle", "stove"))
                elif act == "eat":
                    n.pose("eat", t, seat=0.38)
                elif act == "huddle":
                    n.pose("huddle", t)
                elif act == "bang":
                    n.pose("bang", t)
                elif act == "kneel":
                    n.pose("kneel", t)
                elif act == "carry":
                    n.pose("walk", t, speed=0.5)
                else:
                    n.pose("sit", t, seat=0.38)
                n.face(t, {"wake": "worried", "huddle": "tired", "bang": "hope", "kneel": "worried"}.get(act, "calm"),
                       self.talking(t, "noah") or (p.get("talk") and (t % 6) < 3))
            if l:
                act = lk
                if act == "hurt":
                    l.pose("lie", t, look=30)
                elif act == "lie":
                    l.pose("lie", t, look=-40)
                elif act == "huddle":
                    l.pose("huddle", t)
                else:
                    l.pose("sit", t, seat=0.38, warm=light in ("candle", "stove"))
                l.face(t, {"hurt": "cry", "huddle": "tired", "lie": "tired"}.get(act, "calm"),
                       self.talking(t, "lena") or (p.get("talk") and (t % 6) >= 3))
        self.anims.append(f)
        if lk in ("hurt",):
            fz = cath_floor(-5.6, -4.0, 0)
            l.place((-5.6, -4.6, fz + 0.02), R(-70))
            l.heading = R(-70)
            n.place((-6.3, -3.4, fz), R(160))
            n.heading = R(160)
            headlamp((-3.4, -6.0, fz + 2.2), (-5.8, -3.8, fz + 0.3), 900, 50)
            self.cam((-3.0, -6.8, fz + 1.3), (-5.9, -3.8, fz + 0.4), 30)
        elif nk == "carry":
            le2 = Character("lena", (0, 0, 0), 0, helmet=True, lamp_on=False)
            anim_char(le2)
            le2.root.parent = n.J["spine"]
            le2.root.location = (0, 0.32, -0.45)
            n.place((-8.2, -0.9, zl), R(200))

            def fc(t):
                le2.pose("sit", t, seat=0.6, warm=False)
                le2.rot("shL", x=-80, y=-10, z=-25)
                le2.rot("shR", x=-80, y=10, z=25)
                le2.rot("elL", x=-30, z=-50)
                le2.rot("elR", x=-30, z=50)
                le2.rot("spine", x=12)
                le2.face(t, "cry")
                n.J["spine"].rotation_euler.x += R(22)
            self.anims.append(fc)
            self.cam((-4.6, -4.4, zl + 1.4), (-8.2, -0.8, zl + 1.0), 30)
        elif light == "dark":
            self.cam((-5.6, -1.9, zl + 1.2), (-9.4, 0.0, zl + 0.7), 32)
        else:
            self.cam((-5.4, -1.8, zl + 1.3), (-9.4, 0.0, zl + 0.7), 32)
        self.move = (1.0, 1.07, 0, 0, 0, 0)

    def room_passage(self, p, light, flood):
        path = [(0, -4, 1.6), (1.2, 6, 1.8), (-0.6, 16, 2.2), (1.5, 28, 2.0), (0, 40, 1.6)]
        CaveTube(path, lambda u: (2.2 + 0.6 * math.sin(u * 9), 2.0 + 0.5 * math.cos(u * 7)), step=0.3, res_v=48, seed=2,
                 floor=lambda x, y, cz: 0.15 + 0.1 * math.sin(y * 0.5), m=rock_mat("lime", 1.2), name="passage", cap=(True, True))
        r = random.Random(4)
        tube_pts = [Vector((r.uniform(-1.2, 1.2), r.uniform(4, 34), 3.4 + r.uniform(-0.3, 0.3))) for _ in range(30)]
        stalactites(tube_pts, r, 0.6)
        if light == "dark":
            cave_world(self, glow=0.0)
            fill((0.5, 6, 2.6), 60 * self.p.get("glow", 0.1) / 0.1, (0.55, 0.65, 0.9), 1.0)
        else:
            cave_world(self, glow=0.0, haze_d=0.015, box=((0, 18, 2), (8, 46, 6)))
            headlamp((0.2, -2.5, 1.6), (0.5, 20, 1.8), 1600, 30)
        self.cam((0.2, -2.6, 1.55), (0.6, 20, 1.9), 24)
        self.move = (1.0, 1.1, 0, 0, 0, 0)

    def room_crawl(self, p, light, flood):
        path = [(0, -6, 0.75), (0.4, 4, 0.8), (-0.3, 14, 0.7), (0.3, 24, 0.75)]
        CaveTube(path, lambda u: (1.6, 0.85), step=0.25, res_v=40, seed=7, rough=0.3,
                 floor=lambda x, y, cz: 0.05, m=rock_mat("lime", 1.6), name="crawl")
        cave_world(self, glow=0.0, haze_d=0.02, box=((0, 8, 0.8), (5, 34, 2.2)))
        T = self.T
        n = self.caver("noah", (0, 3.5, 0.05), R(180), "tired")
        C.point_light((0.3, -1.2, 1.0), 140, (1.0, 0.9, 0.78), 0.6, "fill")
        l = self.caver("lena", (0.3, 8.5, 0.05), R(180), "calm") if p.get("lena") else None

        def f(t):
            dy = -t * 0.32
            n.place((0.05, 3.5 + dy, 0.05), R(180))
            n.pose("crawl", t)
            n.face(t, "tired")
            if l:
                l.place((0.3, 5.9 + dy, 0.05), R(180))
                l.pose("crawl", t + 0.7)
                l.face(t, "calm")
        self.anims.append(f)
        headlamp((0.05, 2.6, 0.95), (0.0, -6, 0.3), 500, 50)
        headlamp((0.3, 5.0, 0.95), (0.3, -6, 0.3), 400, 50)
        C.point_light((0.2, 3, 0.8), 25, (1, 0.9, 0.75), 0.4)
        self.cam((-0.25, -3.0, 0.75), (0.1, 6, 0.6), 24)
        self.move = (1.0, 1.06, 0, 0, 0, 0)

    def room_throat(self, p, light, flood):
        path = [(0, -10, 1.6), (0, -2, 1.3), (0, 4, 0.55), (0, 12, 0.5), (0, 18, 1.2)]

        def rad(u):
            return (2.4 - 0.6 * smooth((u - 0.3) / 0.3), 1.8 - 1.35 * smooth((u - 0.3) / 0.3))
        CaveTube(path, rad, step=0.25, res_v=44, seed=11, rough=0.25, floor=lambda x, y, cz: 0.05,
                 m=rock_mat("lime", 1.4), name="throat")
        lvl = 0.18 + flood * 1.1
        P.water_plane((0, 4, lvl), (8, 30), lake_mat(flood) if flood else P.water_mat("stream10", (0.02, 0.03, 0.03), 0.03, 0.3),
                      c=coll("env"), name="stream")
        cave_world(self, glow=0.0, haze_d=0.015, box=((0, 0, 1), (8, 30, 4)))
        headlamp((0.6, -8.5, 1.7), (0, 8, 0.4), 1500, 34)
        fill((1, -6, 2.0), 30, (1, 0.9, 0.75), 0.5)
        if p.get("noah") and not flood:
            n = self.caver("noah", (0, 2.2, 0.08), R(0))
            T = self.T
            self.anims.append(lambda t: (n.place((0, 1.0 - t * 0.12, 0.06), R(0)), n.pose("prone", t), n.face(t, "worried")))
            headlamp((0, 1.4, 0.35), (0, -9, 0.6), 500, 40)
        self.ssr = True
        if flood:
            self.cam((-0.5, -8.5, 1.75), (0, 6, 0.9), 26)
        else:
            self.cam((-0.5, -8.5, 1.35), (0, 6, 0.4), 26)
        self.move = (1.0, 1.08, 0, 0, 0, 0)

    def room_crystals(self, p, light, flood):
        m = rock_mat("lime", 2.0)
        wall_grid((0, 1.2, 1.0), 6, 4, m, normal_y=1.0, seed=3, amp=0.25, name="cwall")
        r = random.Random(8)
        cm = crystal_mat()
        for k in range(90):
            x, z = r.gauss(0, 0.45), r.gauss(1.0, 0.3)
            o = C.cone((x, 1.05, z), r.uniform(0.012, 0.035), 0.0, r.uniform(0.12, 0.45), cm, verts=6, c=coll("env"), name="crystal")
            o.rotation_euler = (R(90 + r.uniform(-50, 50)), r.uniform(-0.8, 0.8), 0)
        cave_world(self)
        C.area_light((0.8, -2.0, 1.4), (R(80), 0, R(20)), 160, 0.6, (1.0, 0.98, 0.95))
        C.point_light((-1.5, -0.5, 2.5), 25, (0.6, 0.75, 1.0), 0.5)
        self.cam((0.1, -1.5, 1.05), (0, 1.0, 1.0), 40, dof=2.8)
        self.move = (1.0, 1.12, -0.04, 0, 0.04, 0.02)

    def room_drip(self, p, light, flood):
        m = rock_mat("lime", 2.0)
        cave_world(self, glow=0.0 if light != "dark" else 0.03)
        close = p.get("close")
        C.cone((0, 0, 1.9), 0.004, 0.12, 1.1, calcite(), verts=14, c=coll("env"))
        rock_slab((0, 0, -0.1), (1.6, 1.2, 0.3), m, 4, "stone", amp=0.05)
        C.box((0, 2.6, 1.0), (6, 0.2, 5), m, c=coll("env"), name="back")
        pool = P.water_plane((0, 0, 0.065), (0.6, 0.45), P.water_mat("pool", (0.02, 0.03, 0.03), 0.02, 0.15), c=coll("env"), name="pool")
        drop = C.sphere((0, 0, 1.3), 0.012, (1, 1, 1.3), C.mat("drop", (0.8, 0.85, 0.9), rough=0.02, spec=1.0), c=coll("anim"))
        ring = C.cyl((0, 0, 0.07), 0.05, 0.002, C.mat("ripple", (0.7, 0.75, 0.8), rough=0.05, spec=1.0, alpha=0.6), verts=32, c=coll("anim"))

        def f(t):
            per = 1.35
            k = (t % per) / per
            if k < 0.7:
                drop.location.z = 1.3 - (k / 0.7) ** 2 * 1.22
                drop.hide_render = False
                ring.hide_render = True
            else:
                drop.hide_render = True
                q = (k - 0.7) / 0.3
                ring.scale = (1 + q * 4, 1 + q * 4, 1)
                ring.hide_render = False
        self.anims.append(f)
        if light != "dark":
            headlamp((1.6, -2.2, 1.9), (0, 0, 0.2), 220 if light == "lamp" else 80, 35)
            fill((-1.0, -1.5, 1.2), 8, (0.7, 0.75, 0.9), 0.5)
        else:
            C.point_light((0.8, -1, 1.4), 2, (0.6, 0.7, 1.0), 0.5)
        if close:
            self.cam((0.35, -1.0, 0.35), (0, 0, 0.35), 50, dof=2.2)
        else:
            self.cam((0.8, -2.6, 0.9), (0, 0, 0.7), 35)
        self.move = (1.0, 1.06, 0, 0, 0, 0)

    def room_mark(self, p, light, flood):
        m = rock_mat("lime", 2.5)
        cave_world(self)
        wall_grid((0, 0.35, 0.6), 3, 1.6, m, normal_y=-1.0, seed=7, amp=0.05, res=80, name="bank")
        sc = C.mat("scratch", (0.38, 0.35, 0.3), rough=0.8)
        for k in range(3):
            C.box((-0.08, 0.29, 0.345 + k * 0.016), (0.12, 0.02, 0.004), sc, c=coll("env"))
        C.box((0.12, 0.29, 0.29), (0.1, 0.02, 0.004), sc, c=coll("env"))
        w = P.water_plane((0, -1, 0.3), (6, 3), lake_mat(), c=coll("anim"), name="lakemark")
        T = self.T
        self.anims.append(lambda t: setattr(w.location, "z", 0.31 - 0.07 * smooth(t / T)))
        headlamp((0.7, -1.2, 0.9), (0, 0.3, 0.3), 260, 35)
        fill((-0.6, -1.0, 0.8), 6, (0.7, 0.75, 0.9), 0.5)
        self.ssr = True
        self.cam((0.08, -0.5, 0.42), (0.02, 0.3, 0.33), 45, dof=2.8)
        self.move = (1.0, 1.08, 0, 0, 0, 0)

    def room_crack(self, p, light, flood):
        m = rock_mat("lime", 1.5)
        cave_world(self, glow=0.01, haze_d=0.015, box=((0, 0, 2), (10, 10, 6)))
        wall_grid((0, 2.0, 2.0), 10, 6, m, seed=12, amp=0.35, slot=(-0.18, 0.18), name="crackwall")
        C.box((0, 2.9, 2.0), (1.0, 0.4, 6), C.emission_mat("void", (0, 0, 0), 0.0), c=coll("env"))
        rock_slab((0, 0, -0.2), (10, 6, 0.4), rock_mat("floor", 1.0), 13, "floor", amp=0.05)
        n = self.caver("noah", (0.2, 0.8, 0.0), R(170 if p.get("noah") != "enter" else 180), "worried")
        T = self.T
        enter = p.get("noah") == "enter"

        def f(t):
            if enter:
                k = smooth(t / T)
                n.place((0.0, 0.8 + 1.1 * k, 0.0), R(180) - R(90) * smooth((t - T * 0.4) / (T * 0.3)))
                n.pose("squeeze" if k > 0.6 else "walk", t, speed=0.5)
            else:
                n.pose("stand", t, look=math.sin(t * 0.4) * 10)
            n.face(t, "worried")
        self.anims.append(f)
        headlamp((0.2, 0.6, 1.75), (0, 2.5, 1.6), 900, 22)
        C.point_light((1.5, -2, 2), 40, (1, 0.9, 0.75), 1)
        self.cam((1.4, -2.6, 1.6), (0.0, 1.6, 1.4), 30)
        self.move = (1.0, 1.08, 0, 0, 0, 0)

    def room_squeeze(self, p, light, flood):
        m = rock_mat("lime", 1.8)
        cave_world(self, glow=0.0)
        g = 0.27
        a = wall_grid((0, g, 1.5), 8, 4, m, normal_y=1.0, seed=21, amp=0.12, name="wallA")
        b = wall_grid((0, -g, 1.5), 8, 4, m, normal_y=-1.0, seed=22, amp=0.12, name="wallB")
        C.box((0, 0, 3.4), (8, 1.2, 0.2), m, c=coll("env"))
        C.box((0, 0, -0.1), (8, 1.2, 0.2), m, c=coll("env"))
        back = p.get("back")
        n = self.caver("noah", (0, 0, 0.0), R(0) if not back else R(180), "scared")
        T = self.T
        push = p.get("push")

        def f(t):
            x = (-0.6 + t * 0.06) if not back else (0.6 - t * 0.06)
            if push:
                x += 0.25 * smooth((t - T * 0.6) / (T * 0.3))
            n.place((x, 0.02, 0.0), R(0) if not back else R(180))
            n.pose("squeeze", t, effort=1.6 if push else 1.0)
            n.face(t, "scared" if not push else "hope")
        self.anims.append(f)
        lamp_dir = 1 if not back else -1
        headlamp((0.0, 0.0, 1.72), (3 * lamp_dir, 0, 1.6), 500, 30)
        C.point_light((0.3 * lamp_dir, -0.05, 1.7), 8, (1, 0.9, 0.75), 0.1)
        self.cam((2.0 * lamp_dir, 0.0, 1.55), (0, 0, 1.45), 22)
        self.move = (1.0, 1.1, 0, 0, 0, 0)

    def room_shaft(self, p, light, flood):
        m = rock_mat("lime", 1.3)
        path = [(0, 0, -1), (0.3, 0.2, 8), (-0.4, 0.4, 18), (0.2, 0.2, 30), (0, 0, 34)]
        CaveTube(path, lambda u: (2.4 - 1.3 * u, 2.2 - 1.2 * u), step=0.35, res_v=44, seed=31, rough=0.3,
                 floor=None, m=m, name="shaft", cap=(True, False))
        rock_slab((0, 0, -0.6), (4, 4, 1.0), rock_mat("floor", 1.0), 33, "boulders", amp=0.2)
        C.world("overcast", sun=False, strength=1.5)
        beam = p.get("beam", 1.0) if light == "beam" else p.get("beam", 0.4)
        haze((0, 0, 16), (6, 6, 36), 0.035, (0.85, 0.85, 0.8))
        C.spot((0, 0.1, 33), (0, 0, 0), 9000 * beam, 18, (0.85, 0.9, 1.0), "daylight", 0.6)
        bm = C.emission_mat("beam", (0.9, 0.93, 1.0), 0.35 * beam, alpha=0.05)
        cb = C.cone((0.05, 0.1, 17), 1.6, 0.35, 32, bm, verts=32, name="beamcone", c=coll("env"))
        if hasattr(cb, "visible_shadow"):
            cb.visible_shadow = False
        C.point_light((0, 0, 1.5), 20 * beam, (0.7, 0.75, 0.85), 1.5)
        T = self.T
        nk = p.get("noah")
        if nk:
            n = self.caver("noah", (0.2, -0.3, 0.0), R(10), "hope", lamp=False)
            self.anims.append(lambda t: (n.pose("look_up" if nk == "look_up" else "huddle", t), n.face(t, "hope" if nk == "look_up" else "tired")))
        if p.get("stretcher"):
            stx = C.empty((0, 0, 1), name="stretcher")
            C.box((0, 0, 0), (0.6, 2.0, 0.12), C.mat("stretcher", (0.8, 0.25, 0.03), rough=0.6), parent=stx)
            le = Character("lena", (0, 0, 0.1), 0, helmet=True, lamp_on=False)
            le.root.parent = stx
            le.pose("lie", 0)
            C.cyl((0, 0, 17), 0.01, 34, C.mat("rope", (0.8, 0.75, 0.2)), parent=stx)
            stx.rotation_euler = (R(80), 0, 0)
            anim_obj(stx)
            self.anims.append(lambda t: setattr(stx.location, "z", 1.2 + t * 0.45))
            self.cam((0.9, -1.2, 0.5), (0, 0, 9), 18)
        elif nk:
            self.cam((1.6, -1.2, 0.25), (-0.2, 0.6, 2.2), 14)
        else:
            self.cam((0.8, -0.9, 0.8), (0, 0.2, 30), 18)
        self.move = (1.0, 1.06, 0, 0.02, 0, -0.02)


# ====================================================================== close-ups in the cave
def cave_closeup_bg(self, time):
    m = rock_mat("lime", 1.5)
    path = [(0, -4, 1.4), (0, 2, 1.5), (0.5, 8, 1.4)]
    narrow = time == "squeeze"
    CaveTube(path, (lambda u: (0.7, 1.6)) if narrow else (lambda u: (2.4, 2.0)), step=0.3, res_v=40, seed=41,
             floor=lambda x, y, cz: 0.0, m=m, name="cbg")
    if time == "shaft":
        C.world("cave", sun=False)
        C.spot((0, 0.3, 6), (0, 0, 1.6), 1800, 25, (0.8, 0.86, 1.0), "daylight", 0.5)
        fill((0.3, -1.2, 2.6), 40, (0.8, 0.86, 1.0), 1.0)
        return
    cave_world(self, glow=0.0)
    if time == "dark":
        fill((0.6, -1.0, 1.8), 14, (0.55, 0.65, 0.9), 0.6)
    elif time == "candle":
        self.candle_light = C.point_light((0.35, -0.7, 1.2), 22, (1.0, 0.55, 0.22), 0.05)
        self.flicker = 0.09
    else:
        headlamp((0.9, -1.6, 1.9), (0, 0, 1.6), 260, 40)
        C.point_light((-0.8, -0.6, 2.2), 8, (0.7, 0.75, 0.9), 0.5)
        C.point_light((0.0, 3.0, 1.8), 30, (1.0, 0.9, 0.75), 1.0)


EXTERIOR = ("day", "forest", "dusk", "night")


class Close(Shot):
    who = "noah"

    def build(self):
        p = self.p
        time = p.get("time", "cave")
        mood = p.get("mood", "calm")
        ext = time in EXTERIOR
        if ext:
            closeup_bg(self, "day" if time == "forest" else time)
            if time in ("day", "forest"):
                C.world("overcast")
        else:
            cave_closeup_bg(self, time)
        z0 = self.gz(0, 0) if (ext and getattr(self, "ter", None) is not None) else 0.0
        kind = self.who
        ch = Character(kind, (0, 0, z0), R(-25), helmet=not ext or kind == "marko", lamp_on=time not in ("dark", "candle", "shaft"))
        anim_char(ch)
        side = 1 if self.idx % 2 else -1
        if kind == "marko":
            wl = z0 + 1.05
            P.water_plane((0, 0, wl), (12, 12), lake_mat(), c=coll("env"), name="divewater")
            C.point_light((0.0, -0.4, wl - 0.3), 30, (0.3, 1.0, 0.6), 0.4)
        dz = -0.18 if kind == "marko" else (0.04 if not ext else 0.0)
        cy = -1.45 if kind == "marko" else (-1.5 if not ext else -1.3)
        self.cam((0.42 * side + 0.12, cy, z0 + 1.76 + dz), (0.0, 0, z0 + 1.66 + dz), 55, dof=2.0)
        self.camera.data.dof.focus_distance = -cy + 0.1
        self.move = (1.0, 1.06, 0, 0, 0, 0)

        def f(t):
            if kind == "marko":
                ch.pose("stand", t, look=math.sin(t * 0.5) * 6)
                ch.root.location.z = z0 - 0.15 + math.sin(t * 1.3) * 0.03
            else:
                ch.pose("stand", t, look=math.sin(t * 0.35) * 8, tilt=4 if mood in ("tired", "scared", "cry") else 0)
            ch.face(t, mood, self.talking(t, kind), look=(math.sin(t * 0.6) * 6, 0))
        self.anims.append(f)


class NoahC(Close):
    who = "noah"


class LenaC(Close):
    who = "lena"


class MarkoC(Close):
    who = "marko"


# ====================================================================== exteriors
def mouth_env(self, time="day", flood=False):
    def ridge(x, y):
        return 3 * smooth((y - 3) / 6) + 14 * smooth((y - 20) / 12)
    ter = self.forest_env(time if time in C.LIGHT else "day", amp=1.6, ridge=ridge, n_near=34, n_far=200,
                          clear=[(0, 7, 6), (0, 0, 3), (0, 14, 9), (0, 22, 8)], ground="forest_leaves_02",
                          flat=[(0, 0, 4, 0.0)] + [(0, y, 3.2, -0.4) for y in (7, 10, 13, 16, 19, 22)])
    z = ter.h(0, 6.5)
    m = rock_mat("lime", 0.8)
    cliff = wall_grid((0, 6.8, z + 5.0), 44, 20, m, normal_y=-1.0, seed=51, amp=1.4, res=140, name="cliff",
                      hole=(0, z + 1.6, 1.9, 1.5))
    # the mouth: a real tunnel going into the hill, swallowed by darkness
    CaveTube([(0, 7.0, z + 1.4), (0, 9, z + 1.2), (0.6, 15, z + 0.9), (0, 22, z + 0.6)], lambda u: (2.3, 1.9), step=0.3, res_v=40,
             seed=53, floor=lambda x, y, cz: z - 0.15, m=rock_mat("lime", 1.0), name="mouth", cap=(False, True))
    C.box((0, 23, z + 1), (6, 0.2, 6), C.emission_mat("mouthdark", (0, 0, 0), 0.0), c=coll("env"))
    r = random.Random(5)
    for k in range(8):
        x = r.uniform(-7, 7)
        if abs(x) < 2.6:
            continue
        rock_slab((x, r.uniform(5, 6.4), ter.h(x, 6) + 0.4), (r.uniform(0.8, 2),) * 3, m, 60 + k, "boulder", amp=0.2)
    if flood:
        pts = [(0, 6.6), (0.3, 3), (-0.4, 0), (0.5, -4), (0, -10)]
        P.stream_ribbon([(x, y) for x, y in pts], 2.2, P.water_mat("floodstream", (0.16, 0.1, 0.05), 0.2, 0.8, foam=0.6), ter=ter, z_off=0.15)
    self.mouth_z = z
    return ter


class Entrance(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        light = {"day": "overcast", "storm": "storm", "dawn": "dawn"}.get(time, time)
        ter = mouth_env(self, light, p.get("flood"))
        z = self.mouth_z
        cam = p.get("cam", "wide")
        if cam == "mouth":
            self.cam((2.0, -3.5, z + 1.5), (0, 6.8, z + 1.6), 28)
        else:
            self.cam((5, -14, ter.h(5, -14) + 2.2), (0, 6, z + 2.5), 26)
        if time == "storm":
            self.fx = {"rain": 1.0, "lightning": 0.5}
        if p.get("noah") == "enter":
            n = Character("noah", (0, 0, 0), R(180), helmet=True)
            le = Character("lena", (0, 0, 0), R(180), helmet=True)
            anim_char(n)
            anim_char(le)
            T = self.T

            def f(t):
                k = t / T
                for ch, off in ((n, 0.0), (le, 1.3)):
                    y = -0.8 + off + k * 4.5
                    x = 0.5 - off * 0.6
                    ch.place((x, y, ter.h(x, y)), R(180))
                    ch.pose("walk", t + off, speed=0.7)
                    ch.face(t, "calm")
            self.anims.append(f)
        self.move = (1.0, 1.07, 0, 0, 0, 0)


class Camp(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "night")
        ter = mouth_env(self, "night" if time == "night" else "overcast", flood=time == "night")
        z = self.mouth_z
        r = random.Random(9)
        tents = [((-5, -4), (0.75, 0.25, 0.03)), ((-8, -1), (0.1, 0.2, 0.5)), ((5.5, -5), (0.75, 0.25, 0.03))]
        for (x, y), col in tents:
            o = C.cyl((x, y, ter.h(x, y) + 0.7), 1.0, 2.6, C.mat(f"tent{col[2]}", col, rough=0.7), rot=(0, R(90), 0), verts=3, c=coll("env"))
            o.rotation_euler = (0, R(90), R(r.uniform(-30, 30)))
            o.scale = (1.0, 1.3, 1.0)
        for k, (x, y, col) in enumerate([(-9, -9, (0.85, 0.85, 0.85)), (9, -3, (0.85, 0.85, 0.85)), (-3, -13, (0.08, 0.1, 0.3))]):
            h = ter.h(x, y)
            C.box((x, y, h + 1.1), (2.0, 4.6, 1.9), C.mat(f"van{k}", col, rough=0.35, spec=0.6), bevel=0.15, c=coll("env"))
            C.box((x, y - 2.0, h + 1.4), (1.8, 0.5, 0.7), C.mat("vanglass", (0.02, 0.02, 0.03), rough=0.1), bevel=0.05, c=coll("env"))
            for sx in (1, -1):
                for sy in (1.4, -1.4):
                    C.cyl((x + sx, y + sy, h + 0.35), 0.35, 0.25, C.mat("tyre", (0.02, 0.02, 0.02)), rot=(0, R(90), 0), c=coll("env"))
            if k == 0:
                C.box((x, y, h + 2.12), (0.6, 0.3, 0.12), C.emission_mat("beacon", (0.1, 0.3, 1.0), 20), c=coll("env"))
        for (x, y) in [(-3, 2), (3.5, 1.5)]:
            h = ter.h(x, y)
            C.cyl((x, y, h + 1.6), 0.04, 3.2, C.mat("pole", (0.3, 0.3, 0.3), metal=1.0), c=coll("env"))
            C.box((x, y, h + 3.25), (0.5, 0.2, 0.35), C.emission_mat("flood", (1.0, 0.97, 0.9), 30), c=coll("env"))
            C.spot((x, y - 0.1, h + 3.2), (0, 6.5, z + 1), 6000 if time == "night" else 800, 50, (1.0, 0.95, 0.85), "floodlight", 0.4)
        people = []
        crowd = p.get("crowd")
        spots = [(-1.5, -1), (1.2, -0.5), (-2.5, -3), (2.8, -2.5), (0, -4)] + ([(-4, -6), (-1, -7), (2, -7.5), (4, -6.5), (6, -8)] if crowd else [])
        for k, (x, y) in enumerate(spots):
            kind = "rescuer" if (k < 5 or k % 2) else "noah"
            ch = Character(kind, (x, y, ter.h(x, y)), r.uniform(-0.6, 0.6) + R(180 if y < -5 else 0), helmet=kind == "rescuer")
            anim_char(ch)
            people.append((ch, r.uniform(0, 5)))
        if crowd:
            st = C.box((0.5, -2.2, ter.h(0.5, -2.2) + 0.55), (0.7, 2.0, 0.12), C.mat("stretcher", (0.8, 0.25, 0.03), rough=0.6), c=coll("env"))
            le = Character("lena", (0.5, -1.2, ter.h(0.5, -2.2) + 0.62), R(180))
            anim_char(le)
            le.pose("lie", 0)
            self.anims.append(lambda t: (le.pose("lie", t, look=-30), le.face(t, "smile")))

        def f(t):
            for (ch, ph) in people:
                ch.pose("look" if ch.kind == "rescuer" else "stand", t + ph)
                ch.face(t + ph, "worried" if not crowd else "smile")
        self.anims.append(f)
        if p.get("rain"):
            self.fx = {"rain": 0.8}
        self.cam((7, -17, ter.h(7, -17) + 2.4), (-1, 2, z + 1.2), 26)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class Storm(Shot):
    def build(self):
        p = self.p

        def ridge(x, y):
            return 220 * math.exp(-(math.hypot(x, y - 900) / 500) ** 2) + 140 * math.exp(-(math.hypot(x + 500, y - 600) / 300) ** 2)
        ter = C.Terrain(seed=self.seed % 40, amp=60, scale=0.003, ridge=ridge)
        gm = C.mat("stormground", (0.03, 0.042, 0.02), rough=0.95, noise_amt=0.7, noise_scale=0.02)
        ter.mesh(3000, 200, (0, 800), gm, uv_tile=12)
        to_coll([bpy.data.objects["terrain"]], "env")
        keys = C.impostor_keys()
        r = self.r
        n = 0
        for _ in range(7000):
            x, y = r.uniform(-650, 650), r.uniform(-50, 1200)
            h = ter.h(x, y)
            if h > 170:
                continue
            o = C.inst_key(r.choice(keys), (x, y, h - 0.5), r.uniform(0, 6.28), r.uniform(1.4, 2.4), c=coll("env"))
            n += 1
            if n > 3600:
                break
        C.world("storm", mist=(80, 900, 0.85, (0.2, 0.22, 0.25)))
        if p.get("phase") == "clouds":
            self.cam((-40, -160, 160), (40, 500, 120), 26)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
            self.fx = {"lightning": 0.6, "rain": 0.3}
        else:
            self.cam((30, -120, 80), (0, 300, 40), 30)
            self.move = (1.04, 1.12, 0, 0, 0, 0)
            self.fx = {"rain": 1.0, "lightning": 0.35}


class ShaftTop(Shot):
    def build(self):
        p = self.p
        ter = self.forest_env("overcast", amp=1.2, n_near=36, clear=[(0, 2, 4)])
        z = ter.h(0, 2)
        C.sphere((0, 2, z - 0.1), 1.0, (1.1, 0.8, 0.25), C.emission_mat("holedark", (0, 0, 0), 0.0), c=coll("env"))
        m = rock_mat("lime", 1.0)
        r = random.Random(3)
        for k in range(7):
            a = k / 7 * 6.28
            rock_slab((math.cos(a) * 1.5, 2 + math.sin(a) * 1.1, z + 0.1), (r.uniform(0.5, 1.0),) * 3, m, 70 + k, "rim", amp=0.15)
        pole = C.mat("tripod", (0.6, 0.6, 0.62), metal=1.0, rough=0.3)
        for k in range(3):
            a = k / 3 * 6.28
            o = C.cyl((math.cos(a) * 0.9, 2 + math.sin(a) * 0.9, z + 1.3), 0.03, 2.9, pole, c=coll("env"))
            o.rotation_euler = (math.sin(a) * R(18), -math.cos(a) * R(18), 0)
        C.cyl((0, 2, z + 1.3), 0.01, 2.6, C.mat("rope", (0.8, 0.75, 0.2)), c=coll("env"))
        st = C.cyl((0.4, 2.1, z + 0.6), 0.025, 1.6, P.wood("stick", (0.35, 0.25, 0.15)), c=coll("env"))
        st.rotation_euler = (R(15), 0, 0)
        C.box((0.42, 2.0, z + 1.2), (0.05, 0.45, 0.55), C.mat("noah_jacket", (0.028, 0.07, 0.026), rough=0.75), c=coll("env"))
        people = []
        for k, (x, y) in enumerate([(-2.2, 0.8), (2.4, 1.2), (-1.6, 3.6), (1.8, 3.9)]):
            ch = Character("rescuer", (x, y, ter.h(x, y)), math.atan2(x, -(y - 2)) + math.pi, helmet=True)
            anim_char(ch)
            people.append(ch)
        nk = p.get("noah")
        if nk:
            n = Character("noah", (0.8, -0.6, ter.h(0.8, -0.6)), R(15))
            anim_char(n)
            C.box((0, -0.118, 0.145), (0.2, 0.03, 0.05), C.mat("shades", (0.01, 0.01, 0.01), rough=0.1), parent=n.J["head"])
            self.anims.append(lambda t: (n.pose("arms_up", t), n.face(t, "smile")))
            self.cam((3.0, -4.5, ter.h(3, -4.5) + 1.6), (0.5, 0.5, z + 1.2), 32)
        else:
            self.cam((4, -6, ter.h(4, -6) + 2.0), (0, 2, z + 0.6), 30)
        self.anims.append(lambda t: [ch.pose("kneel" if i % 2 == 0 else "look", t + i) for i, ch in enumerate(people)] and None)
        self.anims.append(lambda t: [ch.face(t + i, "calm") for i, ch in enumerate(people)] and None)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


# ====================================================================== inserts
def rock_table(self, light="lamp"):
    m = rock_mat("lime", 2.5)
    rock_slab((0, 0, -0.1), (3, 2, 0.2), m, 81, "table", amp=0.03)
    cave_world(self)
    if light == "lamp":
        headlamp((0.6, -1.0, 1.4), (0, 0, 0), 160, 50)
        C.point_light((-0.8, 0.6, 0.8), 6, (0.7, 0.75, 0.9), 0.5)
    else:
        self.candle_light = C.point_light((0.4, 0.3, 0.25), 7, (1.0, 0.55, 0.22), 0.05)
        self.flicker = 0.08


class Inventory(Shot):
    def build(self):
        rock_table(self)
        rescue = self.p.get("rescue")
        items = []
        def add(o, a):
            items.append((o, a))
            to_coll([o], "anim")
            return o
        if not rescue:
            yel = C.mat("lampyellow", (0.7, 0.55, 0.05), rough=0.4)
            for k, x in enumerate((-0.55, -0.3)):
                add(C.box((x, 0.3, 0.035), (0.09, 0.06, 0.06), yel, bevel=0.01), 0.05 + k * 0.04)
                add(C.cyl((x, 0.36, 0.01), 0.07, 0.01, C.mat("strapb", (0.05, 0.05, 0.05)), verts=24), 0.05 + k * 0.04)
            for k in range(6):
                add(C.cyl((-0.05 + k * 0.035, 0.32, 0.012), 0.012, 0.05, C.mat("battery", (0.75, 0.6, 0.1), metal=0.5, rough=0.3), rot=(R(90), 0, 0)), 0.15)
            add(C.cyl((0.3, 0.3, 0.05), 0.022, 0.1, C.mat("wax", (0.85, 0.8, 0.65), rough=0.4)), 0.25)
            add(C.box((0.42, 0.3, 0.012), (0.03, 0.06, 0.012), C.mat("lighter", (0.8, 0.1, 0.08), rough=0.3), bevel=0.004), 0.3)
            for k in range(4):
                add(C.box((-0.5 + k * 0.13, -0.05, 0.012), (0.11, 0.035, 0.02), C.mat("bar", (0.1, 0.35, 0.65), rough=0.4), bevel=0.004), 0.4)
            add(C.box((0.1, -0.05, 0.02), (0.12, 0.09, 0.04), C.mat("nuts", (0.55, 0.38, 0.2), rough=0.8), bevel=0.02), 0.5)
            add(C.box((0.3, -0.05, 0.01), (0.09, 0.12, 0.02), C.mat("soup", (0.8, 0.5, 0.1), rough=0.5), bevel=0.005), 0.55)
            add(C.box((0.0, -0.32, 0.01), (0.45, 0.2, 0.02), C.mat("blanket", (0.85, 0.65, 0.2), metal=1.0, rough=0.25), bevel=0.01), 0.65)
            add(C.box((0.45, -0.32, 0.01), (0.14, 0.2, 0.02), C.mat("notebook", (0.1, 0.25, 0.15), rough=0.7), bevel=0.004), 0.78)
            add(C.cyl((0.56, -0.32, 0.008), 0.004, 0.18, C.mat("pencil", (0.85, 0.65, 0.1)), rot=(R(90), 0, 0)), 0.8)
        else:
            add(C.box((-0.35, 0.15, 0.015), (0.22, 0.1, 0.02), C.mat("choc", (0.25, 0.12, 0.05), rough=0.5), bevel=0.004), 0.15)
            add(C.cyl((0.0, 0.2, 0.15), 0.05, 0.3, C.mat("thermos", (0.6, 0.62, 0.65), metal=1.0, rough=0.25)), 0.3)
            add(C.box((0.35, 0.1, 0.04), (0.35, 0.25, 0.08), C.mat("dryclothes", (0.2, 0.3, 0.55), rough=0.9), bevel=0.03), 0.45)
            for k in range(8):
                add(C.cyl((-0.3 + k * 0.035, -0.2, 0.012), 0.012, 0.05, C.mat("battery", (0.75, 0.6, 0.1), metal=0.5, rough=0.3), rot=(R(90), 0, 0)), 0.6)
            add(C.box((0.25, -0.22, 0.03), (0.35, 0.18, 0.06), C.mat("drybag", (0.75, 0.3, 0.03), rough=0.5), bevel=0.02), 0.05)
        T = self.T
        self.cam((0, -0.15, 1.5), (0, 0, 0), 35)

        def f(t):
            for (o, a) in items:
                k = smooth((t / T - a) / 0.06)
                o.scale = (k, k, k)
                o.hide_render = k < 0.01
        self.anims.append(f)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class Watch(Shot):
    def build(self):
        rock_table(self)
        skin = C.mat("skin", (0.56, 0.32, 0.21), rough=0.5, spec=0.3)
        C.cyl((0, 0.1, 0.06), 0.045, 0.5, skin, rot=(R(90), 0, 0), c=coll("env"))
        C.cyl((0, 0.45, 0.07), 0.065, 0.35, C.mat("noah_jacket", (0.028, 0.07, 0.026), rough=0.75), rot=(R(90), 0, 0), c=coll("env"))
        C.cyl((0, 0.05, 0.1), 0.05, 0.075, C.mat("strap", (0.05, 0.05, 0.05), rough=0.6), rot=(0, R(90), 0), c=coll("env"))
        C.cyl((0, 0.05, 0.115), 0.032, 0.02, C.mat("watchcase", (0.6, 0.6, 0.62), metal=1.0, rough=0.25), c=coll("env"))
        C.cyl((0, 0.05, 0.126), 0.028, 0.003, C.mat("deadface", (0.01, 0.012, 0.014), rough=0.05, spec=1.0), c=coll("env"))
        r = random.Random(2)
        for k in range(9):
            C.sphere((r.uniform(-0.04, 0.04), 0.05 + r.uniform(-0.04, 0.04), 0.13), r.uniform(0.002, 0.005), (1, 1, 0.6),
                     C.mat("drop", (0.8, 0.85, 0.9), rough=0.02, spec=1.0), c=coll("env"))
        self.cam((0.12, -0.18, 0.32), (0, 0.05, 0.11), 50, dof=2.4)
        self.move = (1.0, 1.1, 0, 0, 0, 0)


class Notebook(Shot):
    def build(self):
        rock_table(self)
        n = self.p.get("n", 3)
        img = os.path.join(TEX, f"tally_{n}{'_11' if self.p.get('eleven') else ''}.png")
        P.book((0, 0, 0), R(3), open_=True, page_img=img, s=1.6)
        self.cam((0.0, -0.36, 0.66), (0, 0.02, 0.0), 45, dof=4)
        self.camera.data.dof.focus_distance = 0.75
        self.move = (1.0, 1.1, -0.02, 0.02, 0.02, -0.02)


class CandleC(Shot):
    def build(self):
        rock_table(self, "candle")
        self.candle_light.location = (0.06, -0.05, 0.24)
        self.candle_light.data.energy = 2.5
        C.cyl((0, 0, 0.06), 0.02, 0.12, C.mat("wax2", (0.55, 0.48, 0.36), rough=0.4), c=coll("env"))
        C.cyl((0, 0, 0.125), 0.002, 0.012, C.mat("wick", (0.02, 0.02, 0.02)), c=coll("env"))
        fl = C.sphere((0, 0, 0.152), 0.011, (0.8, 0.8, 2.3), C.emission_mat("candleflame3", (1.0, 0.42, 0.08), 2.2), c=coll("anim"))
        glow = C.sphere((0, 0, 0.15), 0.02, (1, 1, 1.6), C.emission_mat("candlehalo", (1.0, 0.5, 0.15), 2.0, alpha=0.25), c=coll("anim"))
        lean = self.p.get("lean")

        def f(t):
            n = noise.noise(Vector((t * 4, 0.3, 0)))
            a = (R(16) + R(5) * n) if lean else R(3) * n
            fl.rotation_euler = (0, a, 0)
            fl.scale = (0.8, 0.8, 2.3 * (1 + 0.15 * n))
        self.anims.append(f)
        self.cam((0.0, -0.32, 0.17), (0, 0, 0.14), 55, dof=2.0)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class SurveyMap(Shot):
    def build(self):
        rock_table(self)
        ph = self.p.get("phase", "crack")
        img = os.path.join(TEX, f"map_{ph}.png")
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.004))
        o = bpy.context.active_object
        o.scale = (0.84, 0.6, 1)
        o.data.materials.append(C.image_mat("map_" + ph, img, rough=0.9))
        to_coll([o], "env")
        if ph == "named":
            self.cam((0.15, -0.35, 0.75), (0.12, 0.05, 0.0), 35)
        else:
            self.cam((0, -0.45, 1.05), (0, 0.0, 0.0), 35)
        self.move = (1.0, 1.1, 0, 0, 0.02, 0.0)


class TitleBG(Shot):
    def build(self):
        cathedral(self, 0.0)
        cave_world(self, glow=0.03, haze_d=0.012)
        headlamp((-9.2, 0.5, 6.6), (10, 8, 9), 2600, 34)
        headlamp((-9.6, -0.5, 6.6), (12, -10, 5), 1800, 34)
        n = Character("noah", (-9.2, -0.4, 5.65), R(100), helmet=True)
        le = Character("lena", (-9.9, 0.7, 5.65), R(80), helmet=True, lamp_on=False)
        anim_char(n)
        anim_char(le)
        self.anims.append(lambda t: (n.pose("sit", t, seat=0.38, warm=False), le.pose("sit", t, seat=0.38, warm=False), n.face(t), le.face(t)))
        self.cam((6, -14, 4.0), (-8, 2, 6.5), 24)
        self.move = (1.1, 1.0, 0, 0.02, 0, -0.01)


class EndBG(Shot):
    def build(self):
        mouth_env(self, "overcast")
        z = self.mouth_z
        self.cam((5, -14, z + 2.2), (0, 6, z + 2.5), 26)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class ChapterBG(Shot):
    def build(self):
        path = [(0, -4, 1.6), (1.2, 6, 1.8), (-0.6, 16, 2.2), (1.5, 28, 2.0), (0, 40, 1.6)]
        CaveTube(path, lambda u: (2.2 + 0.6 * math.sin(u * 9), 2.0 + 0.5 * math.cos(u * 7)), step=0.3, res_v=48, seed=2,
                 floor=lambda x, y, cz: 0.15, m=rock_mat("lime", 1.2), name="passage")
        cave_world(self, glow=0.0, haze_d=0.02, box=((0, 18, 2), (8, 46, 6)))
        C.point_light((0.5, 14, 2.0), 160, (1.0, 0.85, 0.65), 0.5)
        self.cam((0.2, -2.6, 1.55), (0.6, 20, 1.9), 24)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


SHOTS = {
    "cave": Cave, "noah": NoahC, "lena": LenaC, "marko": MarkoC, "entrance": Entrance, "camp": Camp, "storm": Storm,
    "shaft_top": ShaftTop, "inventory": Inventory, "watch": Watch, "notebook": Notebook, "candle": CandleC,
    "map": SurveyMap, "card": Card, "title": TitleBG, "endCard": EndBG, "chapter": ChapterBG,
}
