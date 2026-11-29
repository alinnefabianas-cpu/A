"""Props for episode 9: floatplane, log cabins, fire lookout, fire, smoke, sparks, journal, messenger, stream water."""
import bpy, math, os, random
from mathutils import Vector, noise
import core as C
from core import (sphere, box, cyl, cone, empty, mat, emission_mat, image_mat, text, smooth, lerp, inst, coll, link, set_blend)

R = math.radians


def wood(name="wood", col=(0.36, 0.24, 0.14), rough=0.8):
    col = tuple(c * 0.42 for c in col)
    return mat(name, col, rough=rough, noise_amt=0.55, noise_scale=6, bump=0.35)


# ------------------------------------------------------------------ floatplane
class Floatplane:
    """A small high-wing bush plane on floats: white fuselage, red wings."""

    def __init__(self, loc=(0, 0, 0), heading=0.0, c=None):
        c = c or coll("anim")
        self.root = empty(loc, name="plane")
        self.root.rotation_euler = (0, 0, heading)
        white = mat("plane_white", (0.85, 0.85, 0.82), rough=0.35, spec=0.6)
        red = mat("plane_red", (0.62, 0.05, 0.04), rough=0.35, spec=0.6)
        glass = mat("plane_glass", (0.05, 0.07, 0.09), rough=0.08, spec=1.0)
        metal = mat("plane_metal", (0.5, 0.5, 0.52), rough=0.3, metal=1.0)
        dark = mat("plane_dark", (0.05, 0.05, 0.05), rough=0.5)
        B = self.body = empty((0, 0, 2.2), self.root, "pbody")
        parts = []
        parts.append(sphere((0, 0.2, 0), 1.0, (0.7, 4.3, 0.78), white, parent=B, name="fuse"))
        parts.append(box((0, -1.5, 0.35), (1.18, 1.6, 0.6), glass, bevel=0.2, parent=B, name="windows"))
        parts.append(box((0, -0.3, 0.92), (13.5, 1.9, 0.16), red, bevel=0.05, parent=B, name="wing"))
        for sx in (1, -1):
            parts.append(box((sx * 6.7, -0.3, 0.92), (0.12, 1.9, 0.18), white, parent=B, name="wingtip"))
            st = cyl((sx * 1.6, -0.4, 0.15), 0.04, 2.0, metal, rot=(0, R(55 * sx), 0), parent=B, name="strut")
        parts.append(box((0, 4.2, 0.9), (0.12, 1.3, 1.5), red, bevel=0.05, rot=(R(-15), 0, 0), parent=B, name="fin"))
        parts.append(box((0, 4.3, 0.25), (3.6, 0.9, 0.1), red, bevel=0.03, parent=B, name="stab"))
        parts.append(cone((0, -4.45, 0), 0.45, 0.12, 0.6, dark, rot=(R(90), 0, 0), parent=B, name="cowl"))
        self.prop = empty((0, -4.8, 0), B, "prop")
        for k in range(2):
            box((0, 0, 0), (0.12, 0.04, 2.1), dark, rot=(0, R(90 * k), 0), parent=self.prop, name="blade")
        self.disc = cyl((0, -4.82, 0), 1.05, 0.01, mat("propdisc", (0.1, 0.1, 0.1), alpha=0.18), rot=(R(90), 0, 0), parent=B, name="disc")
        for sx in (1, -1):
            sphere((sx * 1.3, -0.2, -1.85), 1.0, (0.28, 3.4, 0.3), white, parent=B, name="float")
            for yy in (-1.4, 1.2):
                cyl((sx * 0.75, yy, -1.0), 0.035, 1.9, metal, rot=(0, R(-30 * sx), 0), parent=B, name="fstrut")
        # registration letters
        for sx, rz in ((1, R(90)), (-1, R(-90))):
            t = text("C-FWBN", (sx * 0.72, 1.6, 0.15), 0.42, "InterDisplay-Bold.otf", mat("reg", (0.1, 0.1, 0.12)),
                     rot=(R(90), 0, rz), parent=B, name="reg")
        for o in [self.root] + list(self.root.children_recursive):
            for cc in list(o.users_collection):
                cc.objects.unlink(o)
            c.objects.link(o)

    def update(self, t, spin=True, bank=0.0, pitch=0.0, prop_fast=True):
        self.prop.rotation_euler = (0, t * (60 if prop_fast else 6), 0)
        self.disc.hide_render = not prop_fast
        for b in self.prop.children:
            b.hide_render = prop_fast
        self.body.rotation_euler = (R(pitch), R(bank), 0)


# ------------------------------------------------------------------ log cabin
def log_cabin(loc=(0, 0, 0), rz=0.0, w=5.0, d=4.0, h=2.4, old=False, c=None, window_light=0.0, door_open=False):
    c = c or coll("env")
    root = empty(loc, name="cabin")
    root.rotation_euler = (0, 0, rz)
    logm = wood("log_old" if old else "log", (0.22, 0.2, 0.17) if old else (0.42, 0.27, 0.15))
    endm = wood("logend", (0.55, 0.42, 0.28) if not old else (0.32, 0.29, 0.24))
    roofm = mat("roof_moss", (0.16, 0.22, 0.08), rough=0.95, noise_amt=0.8, noise_scale=3, bump=0.8) if old else \
        mat("roof_tin", (0.26, 0.24, 0.22), rough=0.55, metal=0.4, noise_amt=0.4, noise_scale=4)
    r_ = 0.16
    n = int(h / (r_ * 1.8))
    for i in range(n):
        z = r_ + i * r_ * 1.8
        for (x, y, L, rot) in ((0, -d / 2, w + 0.5, (0, R(90), 0)), (0, d / 2, w + 0.5, (0, R(90), 0)),
                               (-w / 2, 0, d + 0.5, (R(90), 0, 0)), (w / 2, 0, d + 0.5, (R(90), 0, 0))):
            if y == -d / 2 and abs(x) < 0.6 and z < 2.0:   # door gap front
                for seg_x, seg_L in ((-(w + 0.5) / 4 - 0.3, (w + 0.5) / 2 - 0.6), ((w + 0.5) / 4 + 0.3, (w + 0.5) / 2 - 0.6)):
                    cyl((seg_x, y, z), r_, seg_L, logm, rot=rot, parent=root, verts=12, name="log", c=c)
                continue
            if x == w / 2 and 0.8 < z < 1.7 and False:
                continue
            cyl((x, y, z), r_ * (0.95 + 0.1 * random.random()), L, logm, rot=rot, parent=root, verts=12, name="log", c=c)
    # gable ends (explicit triangles)
    gh = 1.4
    top = n * r_ * 1.8
    for y in (-d / 2, d / 2):
        me = bpy.data.meshes.new("gable")
        hw = w / 2 + 0.1
        vs = [(-hw, y - 0.12, top), (hw, y - 0.12, top), (0, y - 0.12, top + gh), (-hw, y + 0.12, top), (hw, y + 0.12, top), (0, y + 0.12, top + gh)]
        me.from_pydata(vs, [], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)])
        g = bpy.data.objects.new("gable", me)
        me.materials.append(logm)
        g.parent = root
        link(g, c)
    sag = R(4) if old else 0
    ang = math.atan2(gh, w / 2)
    L = math.hypot(gh, w / 2) + 0.5
    for sx in (1, -1):
        rf = box((sx * (w / 4 + 0.08), 0, top + gh / 2 - 0.05 + 0.08), (L, d + 0.9, 0.12), roofm, bevel=0.02,
                 rot=(sag * sx, ang * sx, 0), parent=root, name="roof", c=c)
    cyl((w * 0.25, d * 0.2, top + gh * 0.5 + 0.6), 0.12, 1.4, mat("pipe", (0.1, 0.1, 0.1), rough=0.6, metal=0.6), parent=root, name="chimney", c=c)
    # door
    door = box((0, -d / 2 - 0.05, 0.98), (0.95, 0.08, 1.95), wood("door", (0.3, 0.2, 0.12) if not old else (0.2, 0.18, 0.15)), bevel=0.01, parent=root, name="door", c=c)
    if old or door_open:
        door.location = (0.5, -d / 2 - 0.5, 0.92)
        door.rotation_euler = (0, R(6 if old else 0), R(-65))
    else:
        dark = box((0, -d / 2 + 0.02, 0.98), (0.9, 0.1, 1.9), mat("doorway", (0.01, 0.01, 0.01)), parent=root, name="doorway", c=c)
    if old or door_open:
        box((0, -d / 2 + 0.05, 0.98), (0.92, 0.12, 1.92), mat("doorway", (0.01, 0.01, 0.01)), parent=root, name="doorway", c=c)
    # window (front right)
    wm = emission_mat("window_lit", (1.0, 0.62, 0.3), window_light) if window_light else mat("window_dark", (0.03, 0.04, 0.05), rough=0.1, spec=1.0)
    box((w * 0.3, -d / 2 - 0.12, 1.3), (0.9, 0.06, 0.7), wm, parent=root, name="window", c=c)
    box((w * 0.3, -d / 2 - 0.16, 1.3), (1.0, 0.04, 0.06), endm, parent=root, name="wframe", c=c)
    box((w * 0.3, -d / 2 - 0.16, 1.3), (0.06, 0.04, 0.8), endm, parent=root, name="wframe", c=c)
    if not old:
        # porch deck
        box((0, -d / 2 - 0.9, 0.12), (w + 0.4, 1.6, 0.12), wood("deck", (0.45, 0.31, 0.18)), parent=root, name="porch", c=c)
    if window_light:
        pl = C.point_light((w * 0.3, -d / 2 + 0.6, 1.4), 60 * window_light, (1, 0.6, 0.3), 0.3, "winlight")
        pl.parent = root
    return root


def dock(loc=(0, 0, 0), rz=0.0, L=10.0, c=None):
    c = c or coll("env")
    root = empty(loc, name="dock")
    root.rotation_euler = (0, 0, rz)
    pm = wood("dock", (0.4, 0.3, 0.2))
    for i in range(int(L / 0.32)):
        box((0, i * 0.32, 0.45), (1.8, 0.28, 0.07), pm, rot=(0, 0, R(random.uniform(-1.5, 1.5))), parent=root, name="plank", c=c)
    for i in range(0, int(L / 2) + 1):
        for sx in (1, -1):
            cyl((sx * 0.85, i * 2.0, -0.2), 0.1, 1.5, wood("post", (0.25, 0.2, 0.15)), parent=root, verts=10, name="post", c=c)
    return root


# ------------------------------------------------------------------ fire lookout tower
def lookout(loc=(0, 0, 0), rz=0.0, H=11.0, repaired=False, c=None, broken_rung=False):
    c = c or coll("env")
    root = empty(loc, name="lookout")
    root.rotation_euler = (0, 0, rz)
    tm = wood("timber_new" if repaired else "timber", (0.55, 0.4, 0.25) if repaired else (0.3, 0.27, 0.23))
    a0, a1 = 2.6, 1.6
    for sx in (1, -1):
        for sy in (1, -1):
            p0 = Vector((sx * a0, sy * a0, 0))
            p1 = Vector((sx * a1, sy * a1, H))
            mid = (p0 + p1) / 2
            dvec = p1 - p0
            leg = box(mid, (0.26, 0.26, dvec.length), tm, parent=root, name="leg", c=c)
            leg.rotation_euler = dvec.to_track_quat("Z", "Y").to_euler()
    # cross braces on each side
    for k in range(4):
        ang = k * math.pi / 2
        for lv in range(3):
            z0, z1 = lv * H / 3, (lv + 1) * H / 3
            ax0 = lerp(a0, a1, z0 / H)
            ax1 = lerp(a0, a1, z1 / H)
            for s_ in (1, -1):
                p0 = Vector((-ax0 * s_, -ax0, z0))
                p1 = Vector((ax1 * s_, -ax1, z1))
                p0.rotate(C.Euler((0, 0, ang)))
                p1.rotate(C.Euler((0, 0, ang)))
                dvec = p1 - p0
                b_ = box((p0 + p1) / 2, (0.12, 0.12, dvec.length), tm, parent=root, name="brace", c=c)
                b_.rotation_euler = dvec.to_track_quat("Z", "Y").to_euler()
            hz = box((0, 0, z1), (2 * ax1 + 0.3, 0.14, 0.14), tm, parent=root, name="ring", c=c)
            hz.rotation_euler = (0, 0, ang)
            hz.location = Vector((0, -ax1, z1))
            hz.location.rotate(C.Euler((0, 0, ang)))
    # cab
    cw = 4.2
    box((0, 0, H + 0.1), (cw + 0.8, cw + 0.8, 0.22), tm, parent=root, name="floor", c=c)
    wall = wood("cabwall_new" if repaired else "cabwall", (0.62, 0.48, 0.32) if repaired else (0.36, 0.33, 0.29))
    glass = mat("lookout_glass", (0.12, 0.16, 0.2), rough=0.05, spec=1.0, alpha=0.35) if True else None
    for k in range(4):
        ang = k * math.pi / 2
        for (z, hh, m_) in ((H + 0.75, 1.1, wall), (H + 1.95, 1.3, glass)):
            pnl = box((0, -cw / 2, z), (cw, 0.1, hh), m_, parent=root, name="cabwall", c=c)
            pnl.location.rotate(C.Euler((0, 0, ang)))
            pnl.rotation_euler = (0, 0, ang)
        for xx in (-cw / 2, -cw / 6, cw / 6, cw / 2):
            mul = box((xx, -cw / 2 - 0.02, H + 1.95), (0.1, 0.14, 1.3), wall, parent=root, name="mullion", c=c)
            mul.location.rotate(C.Euler((0, 0, ang)))
            mul.rotation_euler = (0, 0, ang)
    rm = mat("lookout_roof", (0.18, 0.2, 0.19) if not repaired else (0.25, 0.12, 0.08), rough=0.6, metal=0.3)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=cw * 0.95, depth=1.4, location=(0, 0, H + 3.3), rotation=(0, 0, R(45)))
    rf = bpy.context.active_object
    rf.data.materials.append(rm)
    rf.parent = root
    C._move_to(rf, c)
    # catwalk rails
    for k in range(4):
        ang = k * math.pi / 2
        r_ = box((0, -(cw / 2 + 0.38), H + 1.0), (cw + 0.8, 0.08, 0.08), tm, parent=root, name="rail", c=c)
        r_.location.rotate(C.Euler((0, 0, ang)))
        r_.rotation_euler = (0, 0, ang)
    # ladder up the front (-y), slanted
    lad = empty((0, -a0 - 0.6, 0), root, "ladder")
    tilt = math.atan2(a0 - a1 + 0.3, H)
    lad.rotation_euler = (-tilt, 0, 0)
    for sx in (1, -1):
        box((sx * 0.3, 0, H / 2 / math.cos(tilt)), (0.09, 0.09, H / math.cos(tilt)), tm, parent=lad, name="rail", c=c)
    nr = int(H / math.cos(tilt) / 0.3)
    for i in range(1, nr):
        if broken_rung and i == int(nr * 0.55):
            continue
        box((0, 0, i * 0.3), (0.6, 0.06, 0.05), tm, parent=lad, name="rung", c=c)
    root["H"] = H
    root["ladder_tilt"] = tilt
    if repaired:
        sg = box((0, -cw / 2 - 0.12, H + 1.0), (1.6, 0.06, 0.5), wood("sign", (0.5, 0.36, 0.2)), parent=root, name="sign", c=c)
        text("DANIEL'S LOOKOUT", (0, -cw / 2 - 0.16, H + 1.05), 0.17, "NationalPark-Bold.ttf", mat("carve", (0.95, 0.9, 0.78), rough=0.6),
             parent=root, name="signtxt")
    return root


# ------------------------------------------------------------------ fire, smoke, sparks
def flame_mat(k):
    name = f"flame{k}"
    if name in C._mats:
        return C._mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(tc.outputs["Generated"], sep.inputs[0])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (1.0, 0.55, 0.12, 1)
    ramp.color_ramp.elements[1].position = 0.7
    ramp.color_ramp.elements[1].color = (0.8, 0.09, 0.01, 1)
    nt.links.new(sep.outputs["Z"], ramp.inputs["Fac"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 2.2
    nt.links.new(ramp.outputs["Color"], em.inputs["Color"])
    ramp2 = nt.nodes.new("ShaderNodeValToRGB")
    ramp2.color_ramp.elements[0].color = (0.1, 0.1, 0.1, 1)
    ramp2.color_ramp.elements[1].position = 0.95
    ramp2.color_ramp.elements[1].color = (1, 1, 1, 1)
    nt.links.new(sep.outputs["Z"], ramp2.inputs["Fac"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(ramp2.outputs["Color"], mx.inputs[0])
    nt.links.new(em.outputs[0], mx.inputs[1])
    nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    set_blend(m)
    if hasattr(m, "shadow_method"):
        m.shadow_method = "NONE"
    C._mats[name] = m
    return m


class Fire:
    """Logs + animated flame tongues + flickering light. size: 0 embers .. 1 big."""

    def __init__(self, loc=(0, 0, 0), size=1.0, pit=True, light=True, c_env=None, c_anim=None, logs=True, seed=0):
        c_env = c_env or coll("env")
        c_anim = c_anim or coll("anim")
        self.loc = Vector(loc)
        self.size = size
        self.seed = seed
        if pit:
            inst("stone_fire_pit", "stone_fire_pit", loc, 0.3, 0.9, c=c_env)
        if logs:
            lm = wood("firelog", (0.18, 0.12, 0.08))
            for k in range(5):
                a = k * 2.0 / 5 * math.pi
                cyl(self.loc + Vector((math.cos(a) * 0.12, math.sin(a) * 0.12, 0.12)), 0.045, 0.6, lm,
                    rot=(R(70), 0, a + R(90)), verts=8, name="firelog", c=c_env)
        self.coals = sphere(self.loc + Vector((0, 0, 0.04)), 0.22, (1, 1, 0.25),
                            mat("coals", (0.05, 0.02, 0.01), rough=0.9, emit=(1.0, 0.22, 0.03), emit_strength=3.0 if size > 0 else 1.5,
                                noise_amt=0.8, noise_scale=25), name="coals", c=c_env)
        self.tongues = []
        r = random.Random(seed)
        if size > 0.05:
            for k in range(14):
                a = r.uniform(0, 6.28)
                d = r.uniform(0, 0.14)
                o = cone(self.loc + Vector((math.cos(a) * d, math.sin(a) * d, 0.08)), 0.07, 0.0, 0.5, flame_mat(0), verts=10,
                         name="flame", c=c_anim)
                o.data.transform(C.Matrix.Translation((0, 0, 0.25)))
                o.location.z = self.loc.z + 0.04
                self.tongues.append((o, a, d, r.uniform(0.6, 1.3), r.uniform(0, 10)))
        self.light = None
        if light:
            self.light = C.point_light(self.loc + Vector((0, 0, 0.45)), 180 * max(size, 0.15), (1.0, 0.52, 0.2), 0.25, "firelight")
            self.base_energy = self.light.data.energy

    def update(self, t, size=None):
        s = self.size if size is None else size
        for (o, a, d, h, ph) in self.tongues:
            n1 = noise.noise(Vector((t * 3.1 + ph, ph, 0)))
            n2 = noise.noise(Vector((ph, t * 2.3, 1.7)))
            hh = max(0.05, s * h * (0.8 + 0.45 * n1))
            o.scale = (s * (0.8 + 0.25 * n2), s * (0.8 + 0.25 * n1), hh * 1.4)
            o.rotation_euler = (n1 * 0.25, n2 * 0.25, a)
            o.hide_render = s < 0.05
        if self.light:
            f = 0.8 + 0.3 * noise.noise(Vector((t * 6.0, self.seed, 0.3))) + 0.1 * math.sin(t * 17)
            self.light.data.energy = self.base_energy * f * (s / max(self.size, 1e-3) if self.size else 1)


def smoke_mat(col=(0.85, 0.86, 0.88)):
    m = mat("smoke", col, rough=1.0, spec=0.0, alpha=0.5)
    return m


class Smoke:
    """Rising column of puffs (cheap, readable at a distance)."""

    def __init__(self, base, height=40, n=26, width=1.6, drift=(0.06, 0.02), seed=0, c=None, col=(0.86, 0.87, 0.9)):
        c = c or coll("anim")
        self.base = Vector(base)
        self.height, self.width, self.drift = height, width, Vector((drift[0], drift[1], 0))
        r = random.Random(seed)
        self.puffs = []
        m = mat(f"smoke{seed % 3}", tuple(c * 0.75 for c in col), rough=1.0, spec=0.0, alpha=0.35)
        for i in range(n):
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1, location=self.base)
            o = bpy.context.active_object
            o.data.materials.append(m)
            for p in o.data.polygons:
                p.use_smooth = True
            dm = o.modifiers.new("disp", "DISPLACE")
            tx = bpy.data.textures.new(f"cl{seed}_{i}", "CLOUDS")
            tx.noise_scale = 0.6
            dm.texture = tx
            dm.strength = 0.35
            C._move_to(o, c)
            if hasattr(o, "visible_shadow"):
                o.visible_shadow = False
            self.puffs.append((o, i / n, r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(0.8, 1.2)))

    def update(self, t, amount=1.0, speed=0.06):
        for (o, ph, ox, oy, sc_) in self.puffs:
            k = (ph + t * speed) % 1.0
            z = k * self.height
            w = self.width * (0.6 + k * 3.0) * sc_
            o.location = self.base + Vector((ox * w * 0.3, oy * w * 0.3, z)) + self.drift * z * z * 0.6
            s = w * amount * (1 - smooth((k - 0.8) / 0.2) * 0.4)
            o.scale = (s, s, s * 0.85)
            o.hide_render = amount < 0.02


class Sparks:
    def __init__(self, base, n=40, seed=0, c=None):
        c = c or coll("anim")
        self.base = Vector(base)
        r = random.Random(seed)
        m = emission_mat("spark", (1.0, 0.35, 0.05), 6)
        self.p = []
        for i in range(n):
            o = sphere(self.base, 0.012, (1, 1, 1), m, seg=6, ring=4, name="spark", c=c)
            self.p.append((o, Vector((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(2.5, 5.0))), r.uniform(0, 1)))

    def update(self, t, burst_t=0.0, life=1.6):
        for (o, v, ph) in self.p:
            tt = t - burst_t - ph * 0.25
            if tt < 0 or tt > life:
                o.hide_render = True
                continue
            o.hide_render = False
            o.location = self.base + Vector((v.x * tt * 0.8, v.y * tt * 0.8, v.z * tt - 1.5 * tt * tt))
            o.scale = (1, 1, 1) if tt < life * 0.7 else ((life - tt) / (life * 0.3),) * 3


# ------------------------------------------------------------------ water
def water_mat(name="water", col=(0.02, 0.05, 0.06), rough=0.04, ripple=0.25, foam=0.0):
    if name in C._mats:
        return C._mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = tuple(col) + (1,)
    b.inputs["Roughness"].default_value = rough
    b.inputs[C.SPEC].default_value = 0.9
    tc = nt.nodes.new("ShaderNodeTexCoord")
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = 1.2
    nz.inputs["Detail"].default_value = 8
    nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = ripple
    bp.inputs["Distance"].default_value = 0.05
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    if foam:
        nz2 = nt.nodes.new("ShaderNodeTexNoise")
        nz2.inputs["Scale"].default_value = 3.0
        nz2.inputs["Detail"].default_value = 4
        mp = nt.nodes.new("ShaderNodeMapping")
        mp.inputs["Scale"].default_value = (1, 4, 1)
        nt.links.new(tc.outputs["Object"], mp.inputs["Vector"])
        nt.links.new(mp.outputs["Vector"], nz2.inputs["Vector"])
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = 0.55
        ramp.color_ramp.elements[0].color = tuple(col) + (1,)
        ramp.color_ramp.elements[1].position = 0.7
        ramp.color_ramp.elements[1].color = (0.75, 0.8, 0.8, 1)
        nt.links.new(nz2.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    C._mats[name] = m
    return m


def water_plane(loc, size, m=None, c=None, name="water"):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    o = bpy.context.active_object
    o.scale = (size[0], size[1], 1)
    o.name = name
    o.data.materials.append(m or water_mat())
    C._move_to(o, c or coll("env"))
    return o


def stream_ribbon(points, width=2.0, m=None, c=None, z_off=0.05, ter=None):
    """Water ribbon following a polyline (x, y); z from terrain channel floor."""
    verts, faces = [], []
    for i, (x, y) in enumerate(points):
        if i < len(points) - 1:
            dx, dy = points[i + 1][0] - x, points[i + 1][1] - y
        else:
            dx, dy = x - points[i - 1][0], y - points[i - 1][1]
        L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        zc = (ter.h(x, y) if ter else 0) + z_off
        verts.append((x + nx * width / 2, y + ny * width / 2, zc))
        verts.append((x - nx * width / 2, y - ny * width / 2, zc))
        if i:
            a = (i - 1) * 2
            faces.append((a, a + 1, a + 3, a + 2))
    me = bpy.data.meshes.new("stream")
    me.from_pydata(verts, [], faces)
    o = bpy.data.objects.new("stream", me)
    me.materials.append(m or water_mat("stream", (0.03, 0.06, 0.06), 0.05, 0.4, foam=1.0))
    link(o, c or coll("env"))
    return o


# ------------------------------------------------------------------ small props
def messenger(loc, rz=0.0, on=True, c=None, scale=1.0):
    c = c or coll("env")
    root = empty(loc, name="messenger")
    root.rotation_euler = (0, 0, rz)
    root.scale = (scale,) * 3
    orange = mat("msg_orange", (0.95, 0.32, 0.03), rough=0.45)
    box((0, 0, 0.018), (0.07, 0.12, 0.036), orange, bevel=0.012, parent=root, name="msg", c=c)
    scr = emission_mat("msg_screen_on", (0.35, 0.9, 0.45), 2.0) if on else mat("msg_screen_off", (0.01, 0.01, 0.012), rough=0.1, spec=1.0)
    box((0, -0.015, 0.037), (0.05, 0.05, 0.004), scr, parent=root, name="screen", c=c)
    cyl((0, 0.035, 0.038), 0.012, 0.006, mat("sos", (0.8, 0.05, 0.03), rough=0.4), parent=root, name="sos", c=c)
    cyl((0.02, 0.055, 0.045), 0.004, 0.06, mat("antenna", (0.05, 0.05, 0.05)), rot=(R(90), 0, 0), parent=root, name="ant", c=c)
    return root


def book(loc, rz=0.0, open_=True, page_img=None, c=None, s=1.0):
    c = c or coll("env")
    root = empty(loc, name="book")
    root.rotation_euler = (0, 0, rz)
    root.scale = (s, s, s)
    lea = mat("leather", (0.2, 0.1, 0.05), rough=0.75, noise_amt=0.6, noise_scale=20, bump=0.4)
    if open_:
        box((0, 0, 0.004), (0.34, 0.24, 0.008), lea, bevel=0.003, parent=root, name="cover", c=c)
        pm = image_mat("page_" + os.path.basename(page_img or "blank"), page_img, rough=0.9) if page_img else mat("paper", (0.85, 0.8, 0.68), rough=0.9)
        # two gently curved pages as one subdivided plane
        bpy.ops.mesh.primitive_grid_add(x_subdivisions=24, y_subdivisions=2, size=1, location=(0, 0, 0))
        pg = bpy.context.active_object
        pg.scale = (0.33, 0.23, 1)
        bpy.ops.object.transform_apply(scale=True)
        for v in pg.data.vertices:
            x = v.co.x / 0.165
            v.co.z = 0.012 + 0.012 * max(0.0, 1 - abs(x)) ** 0.5 * (abs(x) > 0.02) - 0.006 * (abs(x) < 0.04)
        pg.data.materials.append(pm)
        for p in pg.data.polygons:
            p.use_smooth = True
        pg.parent = root
        C._move_to(pg, c)
        box((0, 0, 0.008), (0.325, 0.225, 0.008), mat("pagestack", (0.78, 0.72, 0.6), rough=0.9), parent=root, name="stack", c=c)
    else:
        box((0, 0, 0.012), (0.17, 0.24, 0.024), lea, bevel=0.004, parent=root, name="closed", c=c)
        if page_img:
            bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0.0245))
            lab = bpy.context.active_object
            lab.scale = (0.15, 0.22, 1)
            lab.data.materials.append(image_mat("cover_" + os.path.basename(page_img), page_img, rough=0.8))
            lab.parent = root
            C._move_to(lab, c)
    return root
