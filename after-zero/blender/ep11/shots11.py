"""Episode 11 shot library (WHAT IF YOU WERE STRANDED ON A VOLCANIC ISLAND?).

Built on the episode-9/10 pipeline. A procedural volcanic island (cone + crater + black-sand shore) in an
ocean, lava flows (emissive crust shader), stylised ash plumes, steam vents, the fishing boat, the night swim,
and the inserts (solar still, candle test, seismograph tablet, island map).
Island frame: beach at the origin, sea towards -y, volcano summit at (0, 1400).
"""
import bpy, math, os, random, sys
from mathutils import Vector, noise

HERE = os.path.dirname(__file__)
sys.path.insert(0, os.path.join(HERE, "..", "ep9"))
sys.path.insert(0, os.path.join(HERE, "..", "ep10"))
import core as C
import props as P
import shots as S9
from chars import Character
from core import coll, smooth, lerp
from shots import Shot, to_coll, anim_obj, anim_char, Card
from shots10 import tex_material, fill, rock_slab

R = math.radians
TEX = os.path.join(C.ROOT, "blender", "ep11", "tex")
IC = (0.0, 1400.0)          # summit

C.LIGHT.update({
    "tropic": ("kloofendal_43d_clear_puresky", 1.0, 0.6, (52, 200, 3.2, (1.0, 0.95, 0.85)), (300, 9000, 0.3, (0.62, 0.74, 0.88)), -0.3),
    "tdusk": ("qwantani_dusk_2_puresky", 1.0, 0.0, (7, 290, 2.2, (1.0, 0.55, 0.32)), (300, 9000, 0.35, (0.8, 0.55, 0.42)), 0.2),
    "tdawn": ("qwantani_dawn_puresky", 0.9, 0.0, (8, 100, 2.0, (1.0, 0.68, 0.45)), (300, 9000, 0.4, (0.75, 0.62, 0.55)), 0.2),
    "tnight": ("qwantani_night_puresky", 0.1, 0.0, (40, 210, 0.08, (0.5, 0.6, 1.0)), (400, 9000, 0.45, (0.008, 0.009, 0.015)), -0.1),
    "ash": ("kloofendal_overcast_puresky", 0.35, 0.0, (30, 200, 0.5, (0.85, 0.7, 0.5)), (8, 260, 0.82, (0.3, 0.27, 0.23)), 0.1),
})


_cam9 = Shot.cam


def _cam11(self, pos, target, lens=35, dof=None):
    c = _cam9(self, pos, target, lens, dof)
    c.data.clip_end = 30000 if pos[2] > 40 else 12000
    c.data.clip_start = 1.0 if pos[2] > 40 else 0.1
    return c


Shot.cam = _cam11


# ====================================================================== island
def island_h(x, y):
    d = math.hypot(x - IC[0], y - IC[1])
    k = max(0.0, 1.0 - d / 1500.0)
    h = 640.0 * min(k, 0.92) ** 1.55
    h -= 200.0 * math.exp(-(d / 120.0) ** 4)                # crater (flat-bottomed bowl)
    h += -16.0 * smooth((d - 1360.0) / 180.0) + 2.0          # shore shelf
    h -= 30.0 * smooth((d - 1500.0) / 400.0)                 # sea floor
    a = math.atan2(y - IC[1], x - IC[0])
    h += 9.0 * k ** 0.8 * smooth((d - 180.0) / 300.0) * math.sin(a * 14 + 3 * noise.noise(Vector((x * 0.003, y * 0.003, 1.0))))   # gullies
    h += noise.fractal(Vector((x * 0.004, y * 0.004, 3.1)), 0.8, 2.1, 4) * 20.0 * k ** 0.7
    h += noise.fractal(Vector((x * 0.06, y * 0.06, 7.7)), 0.7, 2.0, 3) * 0.35
    return h


def shore_y(x, y0=-200.0, y1=200.0):
    """y where the island surface crosses sea level along a line of constant x (south of the summit)."""
    for _ in range(40):
        m = (y0 + y1) / 2
        if island_h(x, m) > 0:
            y1 = m
        else:
            y0 = m
    return (y0 + y1) / 2


def sand_mat():
    return tex_material("coast_sand_02", (0.085, 0.08, 0.075), "blacksand", 0.6)


def rock_mat11(scale=0.25):
    return tex_material("moon_02", (0.075, 0.06, 0.055), f"lavarock{scale}", scale)


def far_mat():
    return tex_material("moon_02", (0.2, 0.15, 0.13), "islandfar", 0.006)


def ocean_mat(night=False, ash=False):
    col = (0.004, 0.012, 0.02) if (night or ash) else (0.005, 0.03, 0.06)
    m = P.water_mat("ocean_n" if night else ("ocean_a" if ash else "ocean"), col, 0.06 if night else 0.14, 0.35)
    m.node_tree.nodes["Principled BSDF"].inputs[C.SPEC].default_value = 0.9 if night else 0.4
    return m


def ocean(night=False, ash=False, z=0.0):
    P.water_plane((0, 0, z), (30000, 30000), ocean_mat(night, ash), c=coll("env"), name="ocean")


def drop_underwater(o, zmin=-1.5):
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(o.data)
    kill = [v for v in bm.verts if v.co.z < zmin]
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    bm.to_mesh(o.data)
    bm.free()


def island(self, near_center=(0, 30), near_size=260, near_res=220, near="sand", far=True):
    ter = C.Terrain(seed=1, amp=0.0, ridge=island_h)
    if near:
        ter.mesh(near_size, near_res, near_center, sand_mat() if near == "sand" else rock_mat11(), uv_tile=4)
        o = bpy.data.objects["terrain"]
        drop_underwater(o, -3.0)
        to_coll([o], "env")
    if far:
        tf = C.Terrain(seed=1, amp=0.0, ridge=island_h, base=-0.6)
        tf.mesh(3400, 300, IC, far_mat(), uv_tile=40, name="islandfar")
        o = bpy.data.objects["islandfar"]
        drop_underwater(o, -2.0)
        to_coll([o], "env")
    self.ter = ter
    return ter


def lava_mat(name="lava", strength=7.0, crust=0.55):
    if name in C._mats:
        return C._mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.02, 0.016, 0.014, 1)
    b.inputs["Roughness"].default_value = 0.9
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexVoronoi")
    nz.feature = "DISTANCE_TO_EDGE"
    nz.inputs["Scale"].default_value = 0.6
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    nz2 = nt.nodes.new("ShaderNodeTexNoise")
    nz2.inputs["Scale"].default_value = 0.25
    nz2.inputs["Detail"].default_value = 6
    nt.links.new(tc.outputs["Object"], nz2.inputs["Vector"])
    mx = nt.nodes.new("ShaderNodeMath")
    mx.operation = "MULTIPLY_ADD"
    nt.links.new(nz.outputs["Distance"], mx.inputs[0])
    mx.inputs[1].default_value = 2.2
    nt.links.new(nz2.outputs["Fac"], mx.inputs[2])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    e = ramp.color_ramp.elements
    e[0].position = crust - 0.12
    e[0].color = (1.0, 0.75, 0.25, 1)
    e[1].position = crust
    e[1].color = (0.0, 0.0, 0.0, 1)
    mid = e.new(crust - 0.06)
    mid.color = (0.9, 0.18, 0.02, 1)
    nt.links.new(mx.outputs[0], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs[C.EMIT] if hasattr(C, "EMIT") else b.inputs["Emission"])
    if "Emission Strength" in b.inputs:
        b.inputs["Emission Strength"].default_value = strength
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = 0.6
    nt.links.new(mx.outputs[0], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    C._mats[name] = m
    return m


def lava_ribbon(pts, width, ter, z_off=0.4, name="lava", strength=7.0, crust=0.55):
    o = P.stream_ribbon(pts, width, lava_mat(name, strength, crust), ter=ter, z_off=z_off)
    return o


def lava_lights(pts, ter, energy=3000, step=2, z=3.0, col=(1.0, 0.36, 0.08)):
    for (x, y) in pts[::step]:
        C.point_light((x, y, ter.h(x, y) + z), energy, col, 3.0, "lavalight")


def puff_mat(col=(0.16, 0.15, 0.14), name="ashpuff", emit=None):
    if name in C._mats:
        return C._mats[name]
    m = C.mat(name, col, rough=1.0, spec=0.0, noise_amt=0.35, noise_scale=0.8)
    C._mats[name] = m
    return m


def cloud(center, radius, n, seed, m, spread=(1.0, 1.0, 0.7), c=None, smin=0.35, smax=0.65):
    r = random.Random(seed)
    out = []
    for k in range(n):
        off = Vector((r.gauss(0, 0.45) * spread[0], r.gauss(0, 0.45) * spread[1], r.gauss(0, 0.35) * spread[2])) * radius
        s = radius * r.uniform(smin, smax)
        o = C.sphere(Vector(center) + off, 1.0, (s, s, s * r.uniform(0.75, 1.0)), m, seg=32, ring=16, name="puff", c=c or coll("env"))
        dm = o.modifiers.new("d", "DISPLACE")
        tx = bpy.data.textures.get("cloudtex") or bpy.data.textures.new("cloudtex", "CLOUDS")
        tx.noise_scale = 0.6
        dm.texture = tx
        dm.texture_coords = "LOCAL"
        dm.strength = 0.45
        out.append(o)
    return out


def plume(base, height, amount, seed=3, night=False, glow=0.0, drift=(1.0, 0.25), m=None):
    """Stylised eruption column: stacked cauliflower puffs, widening and drifting with height."""
    if amount <= 0:
        return
    m = m or puff_mat((0.12, 0.115, 0.11) if not night else (0.05, 0.045, 0.045), "ashpuff_n" if night else "ashpuff")
    n = int(6 + 26 * amount)
    for k in range(n):
        u = k / max(1, n - 1)
        z = base[2] + height * u * amount
        rad = (70 + 380 * u ** 1.2) * (0.4 + 0.6 * amount)
        x = base[0] + drift[0] * height * 0.5 * u ** 2 * amount
        y = base[1] + drift[1] * height * 0.5 * u ** 2 * amount
        cloud((x, y, z), rad, 8 if u < 0.5 else 12, seed + k, m, spread=(1.2, 1.2, 0.9), smin=0.5, smax=0.9)
    if night and glow:
        for k in range(3):
            C.point_light((base[0], base[1], base[2] + 60 + k * 140), 4e6 * glow / (k + 1), (1.0, 0.32, 0.06), 40, "plumeglow")


def crater_glow(self, glow, fountain=False, scale=1.0):
    if glow <= 0:
        return
    z = island_h(*IC)
    C.sphere((IC[0], IC[1], z + 4), 70 * scale, (1, 1, 0.12), lava_mat("lavalake", 9.0, 0.6), c=coll("env"), name="lavalake")
    C.point_light((IC[0], IC[1], z + 40), 6e6 * glow, (1.0, 0.35, 0.07), 30, "craterlight")
    if fountain:
        r = random.Random(4)
        em = C.emission_mat("fountain", (1.0, 0.32, 0.05), 5.0)
        for k in range(160):
            a = r.uniform(0, 6.28)
            v = r.uniform(0.2, 1.0)
            t = r.uniform(0, 1)
            h = 260 * v * (4 * t * (1 - t))
            rr = 70 * v * t
            C.sphere((IC[0] + math.cos(a) * rr, IC[1] + math.sin(a) * rr, z + 10 + h), r.uniform(2, 5) * scale, (1, 1, 1.6), em, seg=8, ring=6, c=coll("env"))


def flank_flow(self, ter, side=-1, n=40, width=22, lights=True):
    """A lava river from the crater rim down the south-west flank towards the sea."""
    pts = []
    for k in range(n):
        u = k / (n - 1)
        y = IC[1] - 150 - u * 1250
        x = side * (60 + 260 * math.sin(u * 2.2) + 40 * math.sin(u * 9))
        pts.append((x, y))
    o = P.stream_ribbon(pts, width, lava_mat("flowlava", 8.0, 0.62), ter=C.Terrain(seed=1, amp=0, ridge=island_h), z_off=1.0)
    if lights:
        for (x, y) in pts[::5]:
            C.point_light((x, y, island_h(x, y) + 15), 3e5, (1.0, 0.35, 0.07), 10, "flowlight")
    return pts


def steam(loc, h=6.0, n=8, seed=1, col=(0.85, 0.84, 0.8), s=1.0, c=None, alpha=0.55):
    m = C.mat(f"steam{alpha}", col, rough=1.0, spec=0.0, alpha=alpha)
    r = random.Random(seed)
    for k in range(n):
        u = k / max(1, n - 1)
        o = C.sphere((loc[0] + r.gauss(0, 0.3) * s + u * 0.8 * s, loc[1] + r.gauss(0, 0.3) * s, loc[2] + u * h), (0.25 + u * 1.2) * s,
                     (1, 1, 0.8), m, seg=16, ring=10, name="steam", c=c or coll("env"))
        if hasattr(m, "shadow_method"):
            m.shadow_method = "NONE"


def setup_light(self, time, glow=0.0):
    light = {"day": "tropic", "dusk": "tdusk", "dawn": "tdawn", "night": "tnight", "glow": "tnight", "ash": "ash"}.get(time, time)
    self.sun = C.world(light)
    sc = bpy.context.scene
    if C.LEGACY:
        sc.eevee.volumetric_end = 400
    if glow and time in ("night", "glow"):
        # warm key from the erupting summit (behind / above the scene)
        C.area_light((0, 300, 400), (R(-50), 0, R(180)), 3e5 * glow, 300, (1.0, 0.35, 0.08), "volcanoglow")
    return light


def boat_model(loc, heading=0.0, spot=False, c=None, lamp=True):
    c = c or coll("env")
    root = C.empty(loc, name="boat")
    root.rotation_euler = (0, 0, heading)
    hull = C.mat("hull", (0.75, 0.74, 0.7), rough=0.45, spec=0.5)
    blue = C.mat("hullstripe", (0.05, 0.15, 0.4), rough=0.5)
    wood = P.wood("deck", (0.32, 0.22, 0.13))
    h = C.box((0, 0, 0.4), (2.8, 9.0, 1.4), hull, bevel=0.5, parent=root, name="hull")
    C.cone((0, -5.3, 0.55), 1.35, 0.05, 2.2, hull, rot=(R(90), 0, 0), verts=16, parent=root, name="bow")
    C.box((0, 0, 0.95), (2.86, 9.05, 0.12), blue, bevel=0.05, parent=root, name="stripe")
    C.box((0, 0.2, 1.1), (2.5, 8.6, 0.06), wood, parent=root, name="deck")
    C.box((0, 1.2, 2.1), (2.0, 2.6, 1.9), hull, bevel=0.12, parent=root, name="cabin")
    C.box((0, -0.12, 2.4), (1.8, 0.05, 0.7), C.mat("cabinglass", (0.02, 0.03, 0.04), rough=0.05, spec=1.0), parent=root, name="glass")
    C.cyl((0, 2.0, 4.6), 0.06, 4.6, C.mat("mast", (0.6, 0.6, 0.6), metal=1.0, rough=0.3), parent=root, name="mast")
    for k in range(4):
        C.cyl((1.42, -3 + k * 1.8, 1.2), 0.18, 0.12, C.mat("tyre", (0.02, 0.02, 0.02)), rot=(0, R(90), 0), parent=root, name="fender")
    if lamp:
        C.sphere((0, 2.0, 6.9), 0.15, (1, 1, 1), C.emission_mat("masthead", (1.0, 0.95, 0.85), 30), parent=root, name="mastlamp")
        C.sphere((0.9, 0.2, 3.2), 0.1, (1, 1, 1), C.emission_mat("cablamp", (1.0, 0.8, 0.5), 15), parent=root, name="cablamp")
    for o in [root] + list(root.children_recursive):
        to_coll([o], c.name)
    if spot:
        p = Vector(loc)
        fw = Vector((math.sin(heading), -math.cos(heading), 0))
        C.spot(p + Vector((0, 0, 3.3)) + fw * 0.5, p + fw * 60 + Vector((0, 0, -3)), 2.5e5, 18, (1.0, 0.95, 0.85), "boatspot", 0.2)
        fill(p + Vector((0, 0, 4)), 400, (1.0, 0.85, 0.6), 1.0)
    return root


def foam_line(ter, x0=-140, x1=140, step=4.0, off=0.0, width=1.6, z=0.03, name="foam"):
    pts = [(x, shore_y(x) - off) for x in [x0 + k * step for k in range(int((x1 - x0) / step) + 1)]]
    m = C.mat(name, (0.75, 0.78, 0.78), rough=0.6, alpha=0.35, noise_amt=0.9, noise_scale=2.0)
    o = P.stream_ribbon(pts, width, m, ter=None, z_off=z)
    return pts


# ====================================================================== shots
class Island(Shot):
    """Aerial / distant views of Tavu."""

    def build(self):
        p = self.p
        time = p.get("time", "day")
        night = time == "night"
        setup_light(self, time)
        island(self, near=None)
        ocean(night, time == "ash")
        plume_amt = p.get("plume", 0.2)
        z = island_h(*IC)
        glow = p.get("glow", 0.0)
        if p.get("after"):
            # the new land: an extra lobe of fresh black rock pushed into the sea in the south-west
            nm = C.mat("newrock", (0.02, 0.019, 0.018), rough=0.9)
            for k in range(7):
                a = R(225 + k * 6)
                rr = 1380 + 60 * math.sin(k * 1.7)
                o = C.sphere((IC[0] + math.cos(a) * rr, IC[1] + math.sin(a) * rr, -2), 1.0, (240, 200, 14), nm, seg=32, ring=16, c=coll("env"))
        plume((IC[0], IC[1], z + 10), 2200 if plume_amt > 0.6 else 1200, plume_amt, seed=self.idx, night=night, glow=glow,
              m=puff_mat((0.75, 0.75, 0.74), "steampuff") if plume_amt < 0.35 else None)
        if glow:
            crater_glow(self, glow, fountain=True, scale=1.3 if p.get("blast") else 1.0)
        if p.get("flow") or glow:
            flank_flow(self, None, side=-1)
        if p.get("blast"):
            em = C.emission_mat("blastcol", (1.0, 0.5, 0.12), 25.0)
            C.cone((IC[0], IC[1], z + 400), 120, 30, 800, em, verts=16, c=coll("env"))
            self.fx = {"lightning": 0.4, "flash_col": [1.0, 0.55, 0.25], "shake": 0.6}
        cam = p.get("cam", "far")
        if cam == "far":
            self.cam((-2600, -2100, 420), (0, 1300, 220), 32)
            self.move = (1.0, 1.06, 0, 0, 0, 0)
        elif cam == "close":
            self.cam((-1100, -350, 160), (0, 1350, 260), 30)
            self.move = (1.02, 1.1, 0, 0, 0, 0)
        elif cam == "beach":
            self.cam((8, -28, 2.0), (0, 1400, 300), 30)
            self.move = (1.0, 1.08, 0, 0, 0, 0)
            if p.get("time") == "night" and glow:
                self.fx = {"shake": 0.25}
        elif cam == "sea":
            self.cam((350, -1100, 2.5), (0, 1300, 260), 34)
        else:  # from the boat, running north... looking back
            self.cam((900, -2600, 9), (0, 1300, 240), 36)
        if time == "ash":
            self.fx = {"ash": 0.5}
        self.ssr = night


def beach_env(self, p, time):
    night = time in ("night", "glow")
    glow = p.get("glow", 0.0)
    setup_light(self, time, glow)
    ter = island(self)
    ocean(night, time == "ash")
    foam_line(ter, width=1.4)
    z = island_h(*IC)
    if glow:
        crater_glow(self, glow, fountain=False)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=glow)
    elif time == "ash":
        plume((IC[0], IC[1], z), 1800, 1.0, seed=7)
    elif time == "day" and not p.get("after"):
        plume((IC[0], IC[1], z), 500, 0.07, seed=7, m=puff_mat((0.8, 0.8, 0.8), "steampuff"))
    r = random.Random(11)
    rm = rock_mat11(0.5)
    for k in range(14):
        x = r.uniform(-60, 60)
        y = shore_y(x) + r.uniform(-4, 30)
        if abs(x) < 18 and y < shore_y(0) + 32:
            continue
        rock_slab((x, y, ter.h(x, y)), (r.uniform(0.6, 2.5),) * 3, rm, 300 + k, "basalt", amp=0.25)
    if p.get("cove"):
        for sx in (-1, 1):
            for k in range(5):
                x = sx * (26 + k * 3)
                y = shore_y(x) + 6 + k * 5
                rock_slab((x, y, ter.h(x, y) + 4), (8, 8, 14 + k * 2), rm, 400 + k + (sx > 0) * 9, "cliff", amp=0.6)
    return ter


class Beach(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        ter = beach_env(self, p, time)
        y0 = shore_y(0) + 9
        z0 = ter.h(0, y0)
        T = self.T
        if p.get("camp"):
            tm = C.mat("tent", (0.75, 0.3, 0.04), rough=0.7)
            if p.get("shake") or time == "ash":
                o = C.box((5, y0 + 6, ter.h(5, y0 + 6) + 0.2), (2.5, 2.0, 0.4), tm, bevel=0.1, c=coll("env"))
            else:
                o = C.cyl((5, y0 + 6, ter.h(5, y0 + 6) + 0.75), 1.1, 2.6, tm, rot=(0, R(90), R(10)), verts=3, c=coll("env"))
            for k in range(6):
                x, y = -4 + (k % 3) * 0.9, y0 + 5 + (k // 3) * 0.7
                C.box((x, y, ter.h(x, y) + 0.25), (0.75, 0.5, 0.45), C.mat("case", (0.85, 0.35, 0.03), rough=0.4), bevel=0.04, c=coll("env"))
            if time == "night" and not p.get("shake"):
                C.point_light((2, y0 + 3, z0 + 1.2), 60, (1.0, 0.75, 0.45), 0.4, "lantern")
                C.sphere((2, y0 + 3, z0 + 0.3), 0.08, (1, 1, 1.4), C.emission_mat("lanternbulb", (1.0, 0.75, 0.4), 20), c=coll("env"))
        if p.get("boat") == "leave":
            b = boat_model((40, shore_y(40) - 160, 0.3), R(200), c=coll("anim"), lamp=False)
            self.anims.append(lambda t: setattr(b, "location", (40 + t * 1.5, shore_y(40) - 160 - t * 9.0, 0.3)))
        if p.get("bag"):
            C.box((1.5, y0 - 1.0, ter.h(1.5, y0 - 1) + 0.2), (0.6, 0.4, 0.35), C.mat("dropbag", (0.9, 0.55, 0.02), rough=0.5), bevel=0.08, c=coll("env"))
        if p.get("sprout"):
            sprout((0.6, y0 - 0.4, ter.h(0.6, y0 - 0.4)))
        people = []
        poses = {"stand": "stand", "work": "kneel", "sit": "ground", "kneel": "kneel", "fall": "fall", "watch": "look"}
        for kind, x, hd in (("noah", -0.8, R(10)), ("amara", 0.9, R(-15))):
            ps = p.get(kind)
            if not ps:
                continue
            y = y0 - (0.5 if kind == "amara" else 0)
            ch = Character(kind, (x, y, ter.h(x, y)), hd)
            anim_char(ch)
            people.append((ch, poses.get(ps, ps), kind))
        mood = {"night": "worried", "ash": "worried", "dawn": "tired", "dusk": "worried"}.get(time, "calm")
        if p.get("glow"):
            mood = "scared"

        def f(t):
            for (ch, ps, kind) in people:
                ch.pose(ps, t + (1.3 if kind == "amara" else 0), look=-25 if (p.get("boat") or p.get("plane")) else 0)
                ch.face(t, mood)
        if people:
            self.anims.append(f)
        g = lambda x, y, dz: (x, y, max(ter.h(x, y), 0.0) + dz)  # noqa: E731
        if p.get("high"):
            self.cam(g(-30, y0 + 40, 26), (0, y0 - 6, z0), 30)
        elif p.get("boat") == "leave":
            self.cam(g(3.5, y0 + 8, 1.7), (-2, y0 - 30, z0 + 1.0), 30)
        elif p.get("plane") or p.get("glow"):
            self.cam(g(-2.5, y0 - 9, 1.4), (0.5, y0 + 30, z0 + 9), 28)
        elif p.get("camp") and p.get("noah") == "sit":
            self.cam(g(-6, y0 - 7, 1.6), (1, y0 + 4, z0 + 1.2), 30)
        else:
            self.cam(g(-3.0, y0 - 9.5, 1.5), (0.4, y0 + 2, z0 + 1.0), 32)
        if p.get("shake"):
            self.fx = {"shake": 1.0}
        if time == "ash" or p.get("ash", 0) > 0.4:
            self.fx = dict(getattr(self, "fx", {}), ash=p.get("ash", 1.0))
        if p.get("glow"):
            self.flicker = 0.05
        self.ssr = time in ("night", "glow")
        self.move = (1.0, 1.07, 0, 0, 0, 0)


def sprout(loc):
    g = C.mat("sprout", (0.08, 0.35, 0.05), rough=0.6)
    for k in range(5):
        a = k / 5 * 6.28
        o = C.sphere((loc[0] + math.cos(a) * 0.03, loc[1] + math.sin(a) * 0.03, loc[2] + 0.05), 0.035, (1.0, 0.4, 0.12), g, c=coll("env"))
        o.rotation_euler = (R(30) * math.cos(a), R(30) * math.sin(a), a)
    C.cyl((loc[0], loc[1], loc[2] + 0.025), 0.004, 0.05, g, c=coll("env"))


SLOPE_Y = 650.0


def pebbles(ter, center, spread, n, seed=0, m=None):
    """Lots of small scoria lumps (one shared mesh) so the ground reads as rough volcanic rubble."""
    m = m or C.mat("scoria", (0.05, 0.035, 0.03), rough=0.95, noise_amt=0.6, noise_scale=6)
    base = C.sphere((0, 0, -500), 1.0, (1, 1, 0.7), m, seg=8, ring=6, name="pebble_proto")
    r = random.Random(seed)
    for k in range(n):
        x, y = center[0] + r.uniform(-spread, spread), center[1] + r.uniform(-spread * 0.4, spread * 1.2)
        o = base.copy()
        s_ = r.uniform(0.06, 0.35)
        o.location = (x, y, ter.h(x, y) + s_ * 0.2)
        o.scale = (s_ * r.uniform(0.7, 1.3), s_, s_ * 0.6)
        o.rotation_euler = (r.uniform(0, 1), r.uniform(0, 1), r.uniform(0, 6.28))
        coll("env").objects.link(o)


def slope_env(self, time, near_center=(0, SLOPE_Y), size=220, glow=0.0):
    night = time in ("night", "glow")
    setup_light(self, time, glow)
    ter = island(self, near_center=near_center, near_size=size, near="rock")
    ocean(night, time == "ash")
    z = island_h(*IC)
    if night:
        crater_glow(self, max(glow, 0.8))
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
    else:
        plume((IC[0], IC[1], z), 500, 0.07, seed=7, m=puff_mat((0.8, 0.8, 0.8), "steampuff"))
    r = random.Random(21)
    rm = rock_mat11(0.5)
    for k in range(70):
        x, y = near_center[0] + r.uniform(-60, 60), near_center[1] + r.uniform(-30, 90)
        if abs(x - near_center[0]) < 6 and abs(y - near_center[1]) < 14:
            continue
        s_ = r.uniform(0.4, 1.6) if r.random() < 0.8 else r.uniform(2.5, 5.0)
        rock_slab((x, y, ter.h(x, y)), (s_, s_ * r.uniform(0.7, 1.3), s_ * 0.7), rm, 500 + k, "scoria", amp=0.3)
    pebbles(ter, near_center, 70, 420, seed=31)
    return ter


class Slope(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        ter = slope_env(self, time, glow=1.0 if time == "glow" else 0.0)
        x0, y0 = 0.0, SLOPE_Y
        z0 = ter.h(x0, y0)
        T = self.T
        people = []
        poses = {"climb": "climbhill", "walk": "walk", "kneel": "kneel", "stand": "look"}
        for kind, dx, dy in (("noah", -0.9, 0.0), ("amara", 0.9, 1.6)):
            ps = p.get(kind)
            if not ps:
                continue
            ch = Character(kind, (x0 + dx, y0 + dy, ter.h(x0 + dx, y0 + dy)), R(180))
            anim_char(ch)
            people.append((ch, poses.get(ps, ps), kind, dx, dy))
        moving = any(ps in ("climbhill", "walk") for (_c, ps, *_r) in people)
        mood = "worried" if time == "glow" else ("tired" if p.get("low") else "calm")

        def f(t):
            for (ch, ps, kind, dx, dy) in people:
                yy = y0 + dy + (t * (0.5 if ps == "climbhill" else 0.8) if moving else 0)
                xx = x0 + dx
                if kind == "amara" and p.get("cracks"):
                    xx, yy = x0 + 0.25, y0 + (t * 0.8 if moving else 0)
                if moving:
                    ch.place((xx, yy, ter.h(xx, yy)), R(180))
                ch.pose("limp" if (kind == "amara" and p.get("cracks")) else ps, t + (1.1 if kind == "amara" else 0), speed=0.7)
                ch.face(t, mood)
        if people:
            self.anims.append(f)
        if p.get("sensor"):
            C.box((x0 + 0.9, y0 + 0.9, ter.h(x0 + 0.9, y0 + 0.9) + 0.12), (0.3, 0.22, 0.2), C.mat("sensor", (0.4, 0.42, 0.44), rough=0.4), bevel=0.02, c=coll("env"))
            C.cyl((x0 + 0.95, y0 + 0.9, ter.h(x0 + 0.9, y0 + 0.9) + 0.6), 0.008, 0.8, C.mat("antenna", (0.1, 0.1, 0.1)), c=coll("env"))
        if p.get("cracks"):
            r = random.Random(5)
            for k in range(26):
                x, y = x0 + r.uniform(-14, 14), y0 + r.uniform(-6, 30)
                o = C.box((x, y, ter.h(x, y) + 0.02), (r.uniform(0.6, 3), 0.12, 0.05), lava_mat("cracklava", 6.0, 0.7), rot=(0, 0, r.uniform(0, 3.14)), c=coll("env"))
            for k in range(6):
                x, y = x0 + r.uniform(-10, 10), y0 + r.uniform(0, 25)
                C.point_light((x, y, ter.h(x, y) + 0.5), 120, (1.0, 0.35, 0.08), 0.5, "cracklight")
        if p.get("gas"):
            # the invisible danger, made visible only as a faint, low, rolling haze drawn downhill
            gm = C.mat("co2haze", (0.7, 0.72, 0.75), rough=1.0, alpha=0.18)
            for k in range(14):
                y = y0 - 10 - k * 18
                x = random.Random(k).uniform(-30, 30)
                o = C.sphere((x, y, ter.h(x, y) + 0.5), 14, (1.6, 1.0, 0.08), gm, c=coll("env"))
        if p.get("low"):
            self.cam((x0 + 4, y0 - 7, z0 + 1.0), (x0, y0 + 4, z0 + 2.2), 30)
        elif moving:
            self.cam((x0 + 3.5, y0 - 8, z0 + 2.2), (x0, y0 + 40, z0 + 9), 30)
        elif p.get("gas"):
            self.cam((x0 + 20, y0 + 30, z0 + 14), (x0, y0 - 120, z0 - 60), 30)
        else:
            self.cam((x0 - 3.5, y0 - 4.5, z0 + 1.7), (x0 + 0.3, y0 + 1.5, z0 + 0.8), 32)
        if time == "glow":
            self.flicker = 0.05
            self.ssr = False
        self.move = (1.0, 1.07, 0, 0, 0, 0)


class Vents(Shot):
    def build(self):
        ter = slope_env(self, "day", near_center=(0, 300 + 900), size=120)
        x0, y0 = 0.0, 1180.0
        z0 = ter.h(x0, y0)
        sul = C.mat("sulfur", (0.62, 0.5, 0.08), rough=0.8, noise_amt=0.8, noise_scale=14, bump=0.4)
        r = random.Random(3)
        for k in range(9):
            x, y = x0 + r.uniform(-4, 4), y0 + r.uniform(0, 8)
            rock_slab((x, y, ter.h(x, y)), (r.uniform(0.4, 1.2), r.uniform(0.4, 1.2), 0.18), sul, 900 + k, "sulfur", amp=0.08)
            if k % 2 == 0:
                steam((x, y, ter.h(x, y)), h=4.0, n=9, seed=k, s=0.9, alpha=0.14)
        self.cam((x0 + 1.5, y0 - 3.5, z0 + 1.2), (x0, y0 + 4, z0 + 0.4), 30)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class Crater(Shot):
    def build(self):
        p = self.p
        time = p.get("time", "day")
        night = time == "night"
        setup_light(self, time)
        ter = island(self, near_center=IC, near_size=520, near_res=240, near=None if night else "rock")
        ocean(night)
        z = island_h(*IC)
        if night:
            crater_glow(self, p.get("glow", 1.0), fountain=p.get("fountain"), scale=2.0)
            plume((IC[0], IC[1], z + 320), 1400, 1.0, seed=2, night=True, glow=1.0)
            flank_flow(self, None, side=-1)
            self.fx = {"shake": 0.3, "lightning": 0.25, "flash_col": [1.0, 0.5, 0.2]}
            self.flicker = 0.06
        else:
            acid = C.mat("acidlake", (0.25, 0.6, 0.25), rough=0.15, emit=(0.15, 0.5, 0.2), emit_strength=0.4)
            zl = max(island_h(IC[0] + 50 * math.cos(a_), IC[1] + 50 * math.sin(a_)) for a_ in [k * 0.785 for k in range(8)]) + 1.5
            C.cyl((IC[0], IC[1], zl), 85, 0.5, acid, verts=64, c=coll("env"))
            steam((IC[0] + 10, IC[1] + 5, z + 4), h=60, n=10, seed=4, s=12, alpha=0.35)
        if night:
            cp = (IC[0] - 260, IC[1] - 950)
            self.cam((cp[0], cp[1], island_h(*cp) + 6), (IC[0], IC[1], z + 140), 30)
        else:
            rim = (IC[0] - 10, IC[1] - 146)
            hz = ter.h(*rim)
            self.cam((rim[0], rim[1], hz + 4), (IC[0] + 20, IC[1] + 45, island_h(IC[0] + 20, IC[1] + 45)), 30)
        self.move = (1.0, 1.06, 0, 0, 0, 0)
        self.ssr = True


class Lava(Shot):
    def build(self):
        p = self.p
        x0, y0 = -40.0, 820.0
        setup_light(self, "night", 0.6)
        ter = island(self, near_center=(x0, y0), near_size=200, near="rock")
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
        pts = [(x0 + 30 - k * 1.2 + 6 * math.sin(k * 0.3), y0 + 60 - k * 3.0) for k in range(45)]
        lava_ribbon(pts, 9, ter, z_off=0.5, name="riverlava", strength=8.0, crust=0.62)
        lava_lights(pts, ter, energy=2500, step=3)
        flank_flow(self, ter, side=-1, lights=False)
        people = []
        for kind, dx in (("noah", -0.7), ("amara", 0.7)):
            if p.get(kind):
                xx, yy = x0 - 14 + dx, y0 + 2
                ch = Character(kind, (xx, yy, ter.h(xx, yy)), R(-110))
                anim_char(ch)
                people.append(ch)
        self.anims.append(lambda t: [(c_.pose("stand", t + i, look=10), c_.face(t, "shock")) for i, c_ in enumerate(people)] and None)
        if p.get("cam") == "close":
            self.cam((x0 + 4, y0 - 6, ter.h(x0 + 4, y0 - 6) + 1.2), (x0 + 12, y0 + 30, ter.h(x0 + 12, y0 + 30)), 28)
        elif people:
            self.cam((x0 - 22, y0 - 8, ter.h(x0 - 22, y0 - 8) + 1.8), (x0 + 6, y0 + 10, ter.h(x0 + 6, y0 + 10) + 1), 28)
        else:
            self.cam((x0 - 30, y0 - 40, ter.h(x0 - 30, y0 - 40) + 6), (x0 + 6, y0 + 40, ter.h(x0 + 6, y0 + 40)), 30)
        self.flicker = 0.05
        self.fx = {"shake": 0.12}
        self.move = (1.0, 1.07, 0, 0, 0, 0)


class SeaLava(Shot):
    def build(self):
        setup_light(self, "night", 0.5)
        x0 = -500.0
        y0 = shore_y(x0, -400, 400)
        ter = island(self, near_center=(x0, y0 + 40), near_size=200, near="rock")
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
        pts = [(x0 + 4 * math.sin(k * 0.4), y0 + 80 - k * 4) for k in range(26)]
        lava_ribbon(pts, 14, ter, z_off=0.6, name="seaentry", strength=8.0, crust=0.6)
        lava_lights(pts, ter, energy=4000, step=3)
        sm = C.mat("lavasteam", (0.8, 0.7, 0.62), rough=1.0, alpha=0.75)
        for k in range(10):
            cloud((x0 + k * 4 - 10, y0 - 6 + k * 1.5, 6 + k * 9), 10 + k * 3, 3, 40 + k, sm, spread=(1.2, 1.0, 0.5))
        C.point_light((x0, y0 - 4, 4), 2e4, (1.0, 0.4, 0.1), 4, "steamglow")
        self.cam((x0 + 70, y0 - 90, 6), (x0, y0, 14), 30)
        self.flicker = 0.06
        self.ssr = True
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class Boat(Shot):
    holdout = True

    def build(self):
        p = self.p
        time = p.get("time", "day")
        cam = p.get("cam", "beach")
        night = time == "night"
        setup_light(self, time, 1.0 if night else 0.0)
        z = island_h(*IC)
        if cam == "sea" and time == "ash":
            ocean(ash=True)
            island(self, near=None)
            plume((IC[0], IC[1], z), 2200, 1.0, seed=9)
            b = boat_model((0, -2400, 0.2), R(170), c=coll("env"))
            mt = Character("mateo", (0.35, -2400 + 1.2, 1.25), R(170))
            anim_char(mt)
            self.anims.append(lambda t: (mt.pose("look", t), mt.face(t, "worried")))
            self.cam((14, -2420, 4.5), (0, -2400, 2.5), 30)
            self.fx = {"ash": 0.9}
            self.move = (1.0, 1.07, 0, 0, 0, 0)
            return
        ter = beach_env(self, dict(p, glow=1.0 if night else 0.0, cove=night), time)
        sy = shore_y(0)
        mt = None
        if cam == "beach":
            b = boat_model((6, sy - 9, 0.15), R(-70), c=coll("env"))
            mt = Character("mateo", (3.2, sy - 10.0, 1.18), R(-120))
            anim_char(mt)
            for k in range(4):
                x, y = 1 + k * 0.8, sy + 3 + (k % 2) * 0.6
                C.box((x, y, ter.h(x, y) + 0.25), (0.75, 0.5, 0.45), C.mat("case", (0.85, 0.35, 0.03), rough=0.4), bevel=0.04, c=coll("env"))
            self.cam((-9, sy + 6, ter.h(-9, sy + 6) + 1.8), (5, sy - 8, 1.2), 30)
        elif cam == "cove":
            b = boat_model((-20, sy - 200, 0.2), R(70), spot=True, c=coll("env"))
            self.cam((2, sy + 9, ter.h(2, sy + 9) + 1.7), (-20, sy - 200, 2), 40)
        elif cam == "close":
            b = boat_model((0, sy - 90, 0.2), R(0), spot=True, c=coll("env"))
            mt = Character("mateo", (0.3, sy - 90 - 1.4, 1.25), R(0))
            anim_char(mt)
            self.cam((18, sy - 70, 3), (0, sy - 90, 2.2), 32)
        else:   # sea: from the water, the boat driving at us
            b = boat_model((0, sy - 160, 0.2), R(10), spot=True, c=coll("env"))
            mt = Character("mateo", (0.3, sy - 160 - 1.4, 1.25), R(10))
            anim_char(mt)
            self.cam((6, sy - 120, 0.6), (0, sy - 160, 2.5), 34)
            self.fx = {"shake": 0.15}
        if mt is not None:
            self.anims.append(lambda t: (mt.pose("wave" if cam != "beach" else "look", t), mt.face(t, "worried" if night else "smile")))
        self.ssr = night
        self.move = (1.0, 1.07, 0, 0, 0, 0)


class Sea(Shot):
    holdout = True

    def build(self):
        p = self.p
        setup_light(self, "night", 0.8)
        island(self, near=None)
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
        flank_flow(self, None, side=-1)
        sy = shore_y(0)
        stage = p.get("stage", "start")
        y0 = sy - (12 if stage == "start" else 90)
        b = boat_model((10, y0 - 120, 0.2), R(20), spot=False, c=coll("env"))
        C.point_light((10, y0 - 120, 5), 3000, (1.0, 0.9, 0.7), 1, "boatlight")
        n = Character("noah", (0, y0, -1.6), R(160))
        a = Character("amara", (0.55, y0 - 0.25, -1.66), R(160))
        anim_char(n)
        anim_char(a)
        self.anims.append(lambda t: (n.root.location.__setitem__(2, -1.6 + 0.12 * math.sin(t * 1.6)),
                                     a.root.location.__setitem__(2, -1.66 + 0.12 * math.sin(t * 1.6 + 0.5)),
                                     n.pose("stand", t, tilt=-15), a.pose("stand", t, tilt=-35), n.face(t, "worried"), a.face(t, "tired")))
        fill((1.5, y0 + 1.5, 1.2), 25, (1.0, 0.55, 0.3), 1.0)
        if stage == "start":
            rm = rock_mat11(0.5)
            for k in range(6):
                rock_slab((-6 + k * 2.5, y0 + 6 + (k % 2) * 2, 0.3), (1.5, 1.5, 1.0), rm, 600 + k, "shore", amp=0.3)
        self.cam((0.6, y0 + 2.4, 0.45), (0.3, y0 - 4, 0.25), 32)
        self.ssr = True
        self.fx = {"shake": 0.35}
        self.move = (1.0, 1.05, 0, 0, 0, 0)


class Deck(Shot):
    holdout = True

    def build(self):
        setup_light(self, "night", 0.6)
        island(self, near=None)
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
        y0 = shore_y(0) - 300
        boat_model((0, y0, 0.2), R(180), c=coll("env"))
        n = Character("noah", (-0.55, y0 + 2.6, 1.24), R(180))
        a = Character("amara", (0.5, y0 + 2.2, 1.24), R(90))
        m = Character("mateo", (0.3, y0 + 1.2, 1.24), R(0))
        for c_ in (n, a, m):
            anim_char(c_)
        C.point_light((0, y0 + 0.6, 3.2), 120, (1.0, 0.8, 0.5), 0.3, "decklamp")
        self.anims.append(lambda t: (n.pose("ground", t), a.pose("lie", t), m.pose("kneel", t), n.face(t, "cry"), a.face(t, "tired"), m.face(t, "cry")))
        self.cam((2.2, y0 - 0.2, 3.1), (0, y0 + 2.6, 1.5), 30)
        self.ssr = True
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class CoveTop(Shot):
    holdout = True

    def build(self):
        ter = beach_env(self, {"cove": True}, "day")
        sy = shore_y(0)
        x0, y0 = -18.0, sy + 24
        z0 = ter.h(x0, y0) + 4
        rm = rock_mat11(0.6)
        rock_slab((x0, y0, z0 - 2.2), (10, 8, 4), rm, 701, "ledge", amp=0.15)
        om = C.mat("tarp", (0.95, 0.35, 0.02), rough=0.6)
        shaft = C.box((x0, y0 + 0.4, z0 + 0.03), (0.9, 3.0, 0.02), om, c=coll("env"))
        head = C.cyl((x0, y0 - 1.6, z0 + 0.03), 1.3, 0.02, om, verts=3, rot=(0, 0, R(-90)), c=coll("env"))
        for k in range(6):
            C.sphere((x0 + (-0.5 if k % 2 else 0.5), y0 + 1.5 - k * 0.7, z0 + 0.08), 0.12, (1, 1, 0.7), rm, c=coll("env"))
        n = Character("noah", (x0 + 1.2, y0 + 0.5, z0), R(80))
        anim_char(n)
        self.anims.append(lambda t: (n.pose("kneel", t), n.face(t, "calm")))
        self.cam((x0 + 4.5, y0 + 6, z0 + 6), (x0, y0 - 1, z0), 30)
        self.move = (1.0, 1.07, 0, 0, 0, 0)


class Sky(Shot):
    def build(self):
        p = self.p
        ter = beach_env(self, {"cove": True}, "day")
        T = self.T
        pl = C.empty((0, 0, 0), name="plane")
        wm = C.mat("planebody", (0.85, 0.85, 0.85), rough=0.4)
        C.box((0, 0, 0), (1.4, 9, 1.4), wm, bevel=0.5, parent=pl)
        C.box((0, -0.5, 0.2), (13, 1.6, 0.18), wm, bevel=0.05, parent=pl)
        C.box((0, 4.0, 0.9), (0.15, 1.3, 2.0), wm, bevel=0.05, parent=pl)
        C.box((0, 4.0, 0.2), (4.0, 1.0, 0.12), wm, parent=pl)
        anim_obj(pl)
        mirror = p.get("mirror")

        def f(t):
            u = t / T
            pl.location = (-180 + 360 * u, -260, 160)
            pl.rotation_euler = (0, R(25) * math.sin(t * 3.2) * smooth((u - 0.55) / 0.1) if mirror else 0, R(90))
        self.anims.append(f)
        if p.get("flare"):
            fm = C.emission_mat("flare", (1.0, 0.1, 0.05), 40)
            fl = C.sphere((0, 0, 0), 3.0, (1, 1, 1), fm, c=coll("anim"))
            trail = []
            sm = C.mat("flaresmoke", (0.8, 0.8, 0.8), rough=1.0, alpha=0.4)
            for k in range(14):
                trail.append(C.sphere((0, 0, 0), 2.5, (1, 1, 1), sm, c=coll("anim")))

            def g(t):
                u = min(1.0, t / (T * 0.6))
                pos = Vector((-20, -400, 30 + 320 * math.sin(u * 1.4)))
                fl.location = pos
                for k, o in enumerate(trail):
                    uu = max(0.0, u - k * 0.02)
                    o.location = (-20, -400, 30 + 320 * math.sin(uu * 1.4))
                    o.hide_render = u < k * 0.02
            self.anims.append(g)
        if mirror:
            gl = C.sphere((0, 0, 0), 1.0, (1, 1, 1), C.emission_mat("glint", (1.0, 1.0, 0.95), 60), c=coll("anim"))

            def h(t):
                on = (int(t * 2.2) % 4) != 3 and math.sin(t * 14) > -0.2
                gl.location = (-0.6, shore_y(0) + 2, ter.h(0, shore_y(0) + 2) + 1.3)
                gl.scale = (0.6, 0.6, 0.6) if on else (0.01, 0.01, 0.01)
            self.anims.append(h)
        sy = shore_y(0)
        self.cam((0, sy + 6, ter.h(0, sy + 6) + 1.6), (0, -600, 140), 34)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


# ====================================================================== close-ups
def close_bg(self, time):
    """Return (char_loc, light) for a close-up background in the island world."""
    if time == "boat":
        setup_light(self, "night", 0.7)
        island(self, near=None)
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0)
        plume((IC[0], IC[1], z), 1600, 1.0, seed=7, night=True, glow=1.0)
        y0 = -700.0
        C.box((0, y0 + 0.2, 1.1), (4.0, 3.0, 0.12), P.wood("deck", (0.32, 0.22, 0.13)), c=coll("env"))
        C.box((0, y0 + 0.9, 1.6), (4.0, 0.08, 0.08), C.mat("hull", (0.75, 0.74, 0.7), rough=0.45, spec=0.5), c=coll("env"))
        fill((1.0, y0 - 1.2, 3.2), 40, (1.0, 0.8, 0.55), 0.6)
        return (0, y0, 1.24)
    if time == "slope":
        ter = slope_env(self, "day")
        fill((1.5, SLOPE_Y - 2, island_h(0, SLOPE_Y) + 2.5), 30, (1.0, 0.95, 0.9), 1.0)
        return (0, SLOPE_Y, ter.h(0, SLOPE_Y))
    if time == "glow":
        ter = slope_env(self, "glow", glow=1.0)
        C.point_light((1.4, SLOPE_Y - 0.6, island_h(0, SLOPE_Y) + 0.5), 140, (1.0, 0.35, 0.08), 0.6, "lavabounce")
        fill((-1.0, SLOPE_Y - 1.5, island_h(0, SLOPE_Y) + 2.2), 8, (0.5, 0.6, 1.0), 0.6)
        self.flicker = 0.06
        return (0, SLOPE_Y, ter.h(0, SLOPE_Y))
    t = {"night": "night", "ash": "ash", "dusk": "dusk", "day": "day"}.get(time, "day")
    glow = 0.7 if t == "night" else 0.0
    ter = beach_env(self, {"glow": glow}, t)
    y0 = shore_y(0) + 9
    if t == "night":
        fill((1.0, y0 - 1.4, ter.h(0, y0) + 2.2), 10, (0.55, 0.62, 1.0), 0.6)
        C.point_light((1.0, y0 + 2.0, ter.h(0, y0) + 1.7), 60, (1.0, 0.45, 0.15), 0.6, "rimglow")
    elif t == "ash":
        fill((1.0, y0 + 1.4, ter.h(0, y0) + 2.2), 25, (1.0, 0.85, 0.7), 1.0)
        self.fx = {"ash": 0.6}
    else:
        fill((1.0, y0 + 1.4, ter.h(0, y0) + 2.2), 20, (1.0, 0.95, 0.9), 1.0)
    return (0, y0, ter.h(0, y0))


class Close(Shot):
    who = "noah"

    def build(self):
        p = self.p
        time = p.get("time", "day")
        mood = p.get("mood", "calm")
        loc = close_bg(self, time)
        kind = self.who
        x0, y0, z0 = loc
        seaward = time in ("day", "dusk", "ash")
        ch = Character(kind, (x0, y0, z0), R(155) if seaward else R(-25))
        anim_char(ch)
        if kind == "amara" and mood in ("cry",) and time == "glow":
            C.box((0, -0.03, -0.08), (0.11, 0.09, 0.09), C.mat("bandage", (0.85, 0.82, 0.78), rough=0.9), parent=ch.J["wrR"])
        side = 1 if self.idx % 2 else -1
        sy = 1.3 if seaward else -1.3
        self.cam((x0 + 0.42 * side + 0.12, y0 + sy, z0 + 1.76), (x0, y0, z0 + 1.66), 55, dof=2.0)
        self.camera.data.dof.focus_distance = 1.4
        self.move = (1.0, 1.06, 0, 0, 0, 0)

        def f(t):
            ch.pose("stand", t, look=math.sin(t * 0.35) * 8, tilt=4 if mood in ("tired", "scared", "cry") else 0)
            ch.face(t, mood, self.talking(t, kind), look=(math.sin(t * 0.6) * 6, 0))
            if kind == "mateo" and time == "boat":
                ch.root.location.z = z0 + 0.04 * math.sin(t * 1.1)
        self.anims.append(f)
        self.ssr = time in ("night", "boat", "glow")


class NoahC(Close):
    who = "noah"


class AmaraC(Close):
    who = "amara"


class MateoC(Close):
    who = "mateo"


# ====================================================================== inserts
def sand_table(self, light="day", size=4.0):
    ter = C.Terrain(seed=3, amp=0.04, scale=1.2)
    ter.mesh(size, 120, (0, 0), tex_material("coast_sand_02", (0.17, 0.155, 0.14), "blacksand_macro", 2.2), uv_tile=1)
    to_coll([bpy.data.objects["terrain"]], "env")
    self.ter = ter
    if light == "day":
        setup_light(self, "day")
    elif light == "ash":
        setup_light(self, "ash")
    elif light == "dawn":
        setup_light(self, "dawn")
    else:
        setup_light(self, "night")
    C.setup_mist(10, 100, 0.0, (0, 0, 0))
    return ter


class Sand(Shot):
    def build(self):
        ter = sand_table(self, "day", 6)
        r = random.Random(2)
        rm = rock_mat11(3.0)
        for k in range(14):
            x, y = r.uniform(-1.2, 1.2), r.uniform(-0.4, 1.6)
            C.sphere((x, y, ter.h(x, y)), r.uniform(0.01, 0.04), (1, 0.8, 0.6), rm, c=coll("env"))
        for k in range(60):
            x, y = r.uniform(-1.5, 1.5), r.uniform(-0.6, 2.5)
            C.sphere((x, y, ter.h(x, y)), r.uniform(0.003, 0.012), (1, 1, 0.8), C.mat("glassgrain", (0.02, 0.02, 0.025), rough=0.05, spec=1.0), c=coll("env"))
        self.cam((0.0, -0.75, 0.32), (0, 0.4, 0.0), 40, dof=2.8)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class Still(Shot):
    def build(self):
        p = self.p
        ter = sand_table(self, "dawn", 6)
        C.cyl((0, 0, -0.04), 0.42, 0.1, C.mat("hole", (0.01, 0.01, 0.01), rough=1.0), c=coll("env"))
        cup = C.cyl((0, 0, 0.02), 0.06, 0.12, C.mat("cup", (0.2, 0.45, 0.8), rough=0.3), c=coll("env"))
        drip = p.get("stage") == "drip"
        if drip:
            C.cyl((0, 0, 0.05), 0.055, 0.03, P.water_mat("cupwater", (0.05, 0.08, 0.1), 0.02, 0.1), c=coll("env"))
        bpy.ops.mesh.primitive_grid_add(x_subdivisions=30, y_subdivisions=30, size=1.3, location=(0, 0, 0.18))
        tarp = bpy.context.active_object
        for v in tarp.data.vertices:
            d = math.hypot(v.co.x, v.co.y)
            v.co.z = -0.1 * max(0, 1 - d / 0.65)
        tarp.data.materials.append(C.mat("clearplastic", (0.55, 0.62, 0.7), rough=0.15, spec=0.5, alpha=0.18))
        to_coll([tarp], "env")
        C.sphere((0, 0, 0.1), 0.035, (1, 1, 0.7), rock_mat11(4.0), c=coll("env"))
        for k in range(10):
            a = k / 10 * 6.28
            C.sphere((math.cos(a) * 0.62, math.sin(a) * 0.62, 0.17), 0.05, (1, 1, 0.6), rock_mat11(4.0), c=coll("env"))
        if drip:
            dm = P.water_mat("drop", (0.6, 0.7, 0.75), 0.02, 0.0)
            d_ = C.sphere((0, 0, 0.07), 0.008, (1, 1, 1.4), dm, c=coll("anim"))
            self.anims.append(lambda t: setattr(d_, "location", (0, 0, 0.065 - 0.04 * ((t * 0.9) % 1.0) ** 2)))
        self.cam((0.95, -1.3, 0.85), (0, 0, 0.05), 40, dof=4.0)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class CandleS(Shot):
    def build(self):
        ter = sand_table(self, "day", 5)
        C.cyl((0, 0, 0.06), 0.02, 0.12, C.mat("wax2", (0.75, 0.68, 0.55), rough=0.4), c=coll("env"))
        C.cyl((0, 0, 0.125), 0.002, 0.012, C.mat("wick", (0.02, 0.02, 0.02)), c=coll("env"))
        fl = C.sphere((0, 0, 0.152), 0.011, (0.8, 0.8, 2.3), C.emission_mat("candleflame3", (1.0, 0.42, 0.08), 3.0), c=coll("anim"))
        bl = C.sphere((0, 0, 0.142), 0.009, (0.8, 0.8, 1.2), C.emission_mat("blueflame", (0.15, 0.35, 1.0), 4.0), c=coll("anim"))
        sm = C.mat("wisp", (0.75, 0.75, 0.75), rough=1.0, alpha=0.35)
        wisp = [C.sphere((0, 0, 0.16 + k * 0.025), 0.006 + k * 0.002, (1, 1, 1.5), sm, c=coll("anim")) for k in range(8)]
        T = self.T
        out = self.p.get("out")

        def f(t):
            u = t / T
            n = noise.noise(Vector((t * 4, 0.3, 0)))
            k1 = 1.0 - smooth((u - 0.3) / 0.25) if out else 1.0
            fl.scale = (0.8 * k1, 0.8 * k1, 2.3 * k1 * (1 + 0.15 * n)) if k1 > 0.01 else (0.001,) * 3
            k2 = (smooth((u - 0.35) / 0.1) * (1 - smooth((u - 0.58) / 0.1))) if out else 0.0
            bl.scale = (k2, k2, k2) if k2 > 0.01 else (0.001,) * 3
            for j, o in enumerate(wisp):
                on = out and u > 0.66
                o.hide_render = not on
                o.location.x = 0.01 * math.sin(t * 2 + j)
        self.anims.append(f)
        self.cam((0.0, -0.32, 0.17), (0, 0, 0.14), 55, dof=2.0)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class Seismo(Shot):
    def build(self):
        st = self.p.get("state", "calm")
        ter = sand_table(self, "night" if st in ("swarm", "big") else ("dawn" if st == "tremor" else "day"), 4)
        C.box((0, 0, 0.012), (0.42, 0.3, 0.02), C.mat("tabletbody", (0.03, 0.03, 0.035), rough=0.3), bevel=0.01, c=coll("env"))
        img = os.path.join(TEX, f"seismo_{st}.png")
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.0235))
        o = bpy.context.active_object
        o.scale = (0.39, 0.27, 1)
        o.data.materials.append(C.image_mat("seismo_" + st, img, rough=0.9, emit=1.5))
        to_coll([o], "env")
        if st != "calm":
            C.point_light((0, -0.1, 0.25), 0.4, (0.4, 1.0, 0.5), 0.2, "screenglow")
        self.cam((0.05, -0.38, 0.45), (0, 0.0, 0.0), 40)
        self.move = (1.0, 1.1, 0, 0, 0.02, 0.0)


class Inventory11(Shot):
    def build(self):
        p = self.p
        broken = p.get("broken")
        ter = sand_table(self, "night" if broken else ("dawn" if p.get("cove") else "ash"), 5)
        if broken:
            fill((0.3, -0.5, 1.2), 25, (1.0, 0.6, 0.35), 1.0)
        items = []
        orange = C.mat("case", (0.85, 0.35, 0.03), rough=0.4)
        if broken:
            rm = rock_mat11(3.0)
            C.box((0, 0.05, 0.08), (0.42, 0.28, 0.16), C.mat("radio", (0.12, 0.13, 0.12), rough=0.5), rot=(R(8), R(-12), R(20)), bevel=0.01, c=coll("env"))
            C.box((0.06, -0.06, 0.17), (0.12, 0.01, 0.05), C.mat("radioscreen", (0.04, 0.06, 0.05), rough=0.1), rot=(R(20), 0, R(20)), c=coll("env"))
            r = random.Random(4)
            for k in range(9):
                x, y = r.uniform(-0.5, 0.5), r.uniform(-0.2, 0.5)
                rock_slab((x, y, 0.05), (r.uniform(0.1, 0.25),) * 3, rm, 800 + k, "debris", amp=0.05)
            C.cyl((-0.3, 0.3, 0.3), 0.006, 0.5, C.mat("antenna", (0.1, 0.1, 0.1)), rot=(R(60), 0, R(30)), c=coll("env"))
        else:
            tarp = C.box((-0.35, 0.25, 0.01), (0.5, 0.4, 0.015), C.mat("tarp", (0.95, 0.35, 0.02), rough=0.6), rot=(0, 0, R(8)), c=coll("env"))
            C.box((0.3, 0.3, 0.06), (0.22, 0.16, 0.1), C.mat("firstaid", (0.85, 0.85, 0.82), rough=0.4), bevel=0.01, c=coll("env"))
            C.box((0.3, 0.219, 0.07), (0.06, 0.003, 0.02), C.mat("cross", (0.8, 0.05, 0.05)), c=coll("env"))
            C.box((0.3, 0.219, 0.07), (0.02, 0.003, 0.06), C.mat("cross", (0.8, 0.05, 0.05)), c=coll("env"))
            g = C.box((0.0, -0.05, 0.03), (0.2, 0.05, 0.05), orange, rot=(0, 0, R(-15)), c=coll("env"))
            C.box((-0.06, -0.06, -0.0), (0.04, 0.04, 0.1), orange, rot=(R(10), 0, R(-15)), c=coll("env"))
            nb = 1 if p.get("cove") else 3
            for k in range(nb):
                C.cyl((-0.35 + k * 0.1, -0.2, 0.1), 0.035, 0.2, P.water_mat(f"bottle{k}", (0.6, 0.75, 0.85), 0.05, 0.0), c=coll("env"))
            if p.get("cove"):
                C.box((0.05, -0.28, 0.01), (0.22, 0.15, 0.012), C.mat("tabletbody", (0.03, 0.03, 0.035), rough=0.2), rot=(0, 0, R(10)), c=coll("env"))
            else:
                for k in range(3):
                    C.box((0.2 + k * 0.08, -0.25, 0.02), (0.06, 0.12, 0.025), C.mat("bar", (0.75, 0.6, 0.1)), rot=(0, 0, R(5 * k)), c=coll("env"))
        self.cam((0.0, -0.65, 0.9), (0, 0.05, 0.0), 35)
        self.move = (1.0, 1.08, 0, 0, 0, 0)


class IslandMap(Shot):
    def build(self):
        ter = sand_table(self, "dawn", 4)
        ph = self.p.get("phase", "route")
        img = os.path.join(TEX, f"map_{ph}.png")
        rock_slab((0, 0, -0.02), (2.2, 1.6, 0.1), rock_mat11(2.0), 77, "maptable", amp=0.01)
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.1))
        o = bpy.context.active_object
        o.scale = (0.84, 0.6, 1)
        o.data.materials.append(C.image_mat("imap_" + ph, img, rough=0.9))
        to_coll([o], "env")
        fill((0.3, -0.4, 1.0), 30, (1.0, 0.85, 0.7), 1.0)
        self.cam((0, -0.45, 1.15), (0, 0.0, 0.1), 35)
        self.move = (1.0, 1.1, 0, 0, 0.02, 0.0)


class Sign(Shot):
    def build(self):
        ter = beach_env(self, {"after": True}, "day")
        y0 = shore_y(0) + 7
        z0 = ter.h(0, y0)
        wood = P.wood("signwood", (0.42, 0.3, 0.18))
        C.box((0, y0, z0 + 0.45), (0.06, 0.06, 0.9), wood, c=coll("env"))
        C.box((0, y0 - 0.04, z0 + 0.85), (0.8, 0.04, 0.32), wood, bevel=0.01, c=coll("env"))
        t_ = C.text("NOAH'S SHORE", (0, y0 - 0.065, z0 + 0.85), 0.105, "NothingYouCouldDo-Regular.ttf", C.mat("signink", (0.03, 0.02, 0.015), rough=0.9), extrude=0.003)
        to_coll([t_], "env")
        sprout((0.35, y0 - 0.3, ter.h(0.35, y0 - 0.3)))
        self.cam((0.6, y0 - 2.0, z0 + 0.7), (0.05, y0, z0 + 0.6), 40, dof=2.8)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class TitleBG(Shot):
    def build(self):
        setup_light(self, "night")
        island(self, near=None)
        ocean(True)
        z = island_h(*IC)
        crater_glow(self, 1.0, fountain=True)
        plume((IC[0], IC[1], z), 2200, 1.0, seed=5, night=True, glow=1.0)
        flank_flow(self, None, side=-1)
        flank_flow(self, None, side=1, lights=False)
        self.cam((-1800, -1500, 60), (0, 1300, 300), 30)
        self.ssr = True
        self.flicker = 0.04
        self.move = (1.08, 1.0, 0, 0.02, 0, -0.01)


class EndBG(Shot):
    def build(self):
        setup_light(self, "dusk")
        island(self, near=None)
        ocean()
        z = island_h(*IC)
        plume((IC[0], IC[1], z), 700, 0.12, seed=5, m=puff_mat((0.8, 0.8, 0.8), "steampuff"))
        self.cam((-2600, -2100, 300), (0, 1300, 200), 32)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


class ChapterBG(Shot):
    def build(self):
        setup_light(self, "night")
        ter = C.Terrain(seed=8, amp=0.4, scale=0.15)
        ter.mesh(60, 160, (0, 15), rock_mat11(1.0), uv_tile=2)
        to_coll([bpy.data.objects["terrain"]], "env")
        pts = [(1.5 * math.sin(k * 0.3), -4 + k * 1.5) for k in range(30)]
        lava_ribbon(pts, 3.5, ter, z_off=0.15, name="chlava", strength=6.0, crust=0.6)
        lava_lights(pts, ter, energy=400, step=4, z=1.0)
        self.cam((-2.5, -6, 1.2), (0.5, 14, 0.2), 26)
        self.move = (1.0, 1.06, 0, 0, 0, 0)


SHOTS = {
    "island": Island, "beach": Beach, "noah": NoahC, "amara": AmaraC, "mateo": MateoC, "sand": Sand, "slope": Slope,
    "vents": Vents, "crater": Crater, "seismo": Seismo, "inventory": Inventory11, "boat": Boat, "card": Card,
    "still": Still, "candle": CandleS, "map": IslandMap, "cove_top": CoveTop, "sky": Sky, "sea_lava": SeaLava,
    "sea": Sea, "deck": Deck, "sign": Sign, "lava": Lava, "title": TitleBG, "endCard": EndBG, "chapter": ChapterBG,
}
