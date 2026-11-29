"""AFTER ZERO — Blender pipeline core (episode 9 and later).

Scene helpers: Poly Haven asset instancing, procedural terrain, scattering, lighting presets,
mist compositing, materials, camera paths and the per-frame render loop.
Everything is driven from Python: each shot builds a scene, then `update(t)` poses it per frame.
"""
import bpy, bmesh, math, os, random
from mathutils import Vector, Matrix, Euler, noise

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ASSETS = os.path.join(ROOT, "assets3d")
FONTS = os.path.join(ROOT, "blender", "fonts")

LEGACY = bpy.app.version < (4, 2, 0)
SPEC = "Specular" if bpy.app.version < (4, 0, 0) else "Specular IOR Level"
EMC = "Emission" if bpy.app.version < (4, 0, 0) else "Emission Color"


def set_blend(m, on=True):
    if LEGACY:
        m.blend_method = "BLEND" if on else "OPAQUE"
        m.shadow_method = "HASHED" if on else "OPAQUE"
    else:
        m.surface_render_method = "BLENDED" if on else "DITHERED"


RFPS = 12          # rendered frames per second (held x2.5 to 30 fps in the edit)
RES = (1280, 720)


# ------------------------------------------------------------------ basics
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _proto.clear(); _mats.clear(); _imgs.clear()
    sc = bpy.context.scene
    sc.render.engine = "BLENDER_EEVEE" if LEGACY else "BLENDER_EEVEE_NEXT"
    sc.render.resolution_x, sc.render.resolution_y = RES
    sc.render.resolution_percentage = 100
    sc.render.fps = RFPS
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 93
    if LEGACY:
        sc.view_settings.view_transform = "Filmic"
        sc.view_settings.look = "Medium High Contrast"
    else:
        sc.view_settings.view_transform = "AgX"
        sc.view_settings.look = "AgX - Punchy"
    sc.render.film_transparent = False
    ee = sc.eevee
    ee.taa_render_samples = 8
    if LEGACY:
        ee.use_soft_shadows = False
        ee.shadow_cascade_size = "2048"
        ee.shadow_cube_size = "1024"
        ee.use_ssr = False
        ee.use_bloom = False
    else:
        ee.use_shadows = True
        ee.shadow_ray_count = 1
        ee.shadow_step_count = 3
        ee.use_raytracing = False
    ee.use_gtao = True
    ee.gtao_distance = 0.6
    ee.volumetric_tile_size = "16"
    if LEGACY:
        ee.taa_render_samples = 8
    ee.volumetric_samples = 24
    if not LEGACY:
        ee.clamp_surface_indirect = 10
    return sc


def scene():
    return bpy.context.scene


def rng(seed):
    return random.Random(seed)


def smooth(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def lerp(a, b, t):
    return a + (b - a) * t


def vlerp(a, b, t):
    return Vector(a).lerp(Vector(b), t)


def coll(name):
    c = bpy.data.collections.get(name)
    if not c:
        c = bpy.data.collections.new(name)
        scene().collection.children.link(c)
    return c


def link(o, c=None):
    (c or scene().collection).objects.link(o)
    return o


# ------------------------------------------------------------------ materials
_mats = {}
_imgs = {}


def mat(name, color=(0.5, 0.5, 0.5), rough=0.6, metal=0.0, emit=None, emit_strength=0.0,
        alpha=1.0, spec=0.5, blend=False, noise_amt=0.0, noise_scale=8.0, bump=0.0):
    key = name
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    col = tuple(color) + (1.0,) if len(color) == 3 else tuple(color)
    b.inputs["Base Color"].default_value = col
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs[SPEC].default_value = spec
    if emit is not None:
        b.inputs[EMC].default_value = tuple(emit) + (1.0,)
        b.inputs["Emission Strength"].default_value = emit_strength
    if alpha < 1.0:
        b.inputs["Alpha"].default_value = alpha
        blend = True
    if blend:
        set_blend(m)
    if noise_amt > 0:
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = noise_scale
        nz.inputs["Detail"].default_value = 6
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.inputs[0].default_value = noise_amt
        mix.inputs[6].default_value = col
        dark = tuple(c * 0.55 for c in col[:3]) + (1.0,)
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = dark
        ramp.color_ramp.elements[1].color = tuple(min(1, c * 1.25) for c in col[:3]) + (1.0,)
        nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], mix.inputs[7])
        nt.links.new(mix.outputs[2], b.inputs["Base Color"])
        if bump > 0:
            bp = nt.nodes.new("ShaderNodeBump")
            bp.inputs["Strength"].default_value = bump
            nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
            nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    _mats[key] = m
    return m


def emission_mat(name, color, strength=5.0, alpha=None):
    if name in _mats:
        return _mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = tuple(color) + (1,)
    em.inputs["Strength"].default_value = strength
    out = nt.nodes["Material Output"]
    if alpha is not None:
        tr = nt.nodes.new("ShaderNodeBsdfTransparent")
        mx = nt.nodes.new("ShaderNodeMixShader")
        mx.inputs[0].default_value = alpha
        nt.links.new(tr.outputs[0], mx.inputs[1])
        nt.links.new(em.outputs[0], mx.inputs[2])
        nt.links.new(mx.outputs[0], out.inputs["Surface"])
        set_blend(m)
    else:
        nt.links.new(em.outputs[0], out.inputs["Surface"])
    _mats[name] = m
    return m


def image_mat(name, path, rough=0.8, emit=0.0, alpha=False):
    if name in _mats:
        return _mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(path, check_existing=True)
    nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough
    if emit:
        nt.links.new(tex.outputs["Color"], b.inputs[EMC])
        b.inputs["Emission Strength"].default_value = emit
    if alpha:
        nt.links.new(tex.outputs["Alpha"], b.inputs["Alpha"])
        set_blend(m)
    _mats[name] = m
    return m


def ph_material(asset, name=None):
    """Material shipped inside a Poly Haven texture/model .blend."""
    key = "ph:" + asset + ":" + (name or "")
    if key in _mats:
        return _mats[key]
    path = os.path.join(ASSETS, asset, f"{asset}_1k.blend")
    with bpy.data.libraries.load(path) as (src, dst):
        names = [n for n in src.materials if (name is None and n == asset) or n == name] or src.materials[:1]
        dst.materials = names
    m = dst.materials[0]
    _mats[key] = m
    return m


def set_uv_scale(m, scale):
    """Insert a mapping scale in front of every image texture of a material."""
    nt = m.node_tree
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])
    for n in nt.nodes:
        if n.type == "TEX_IMAGE":
            nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
    for n in nt.nodes:
        if n.type == "DISPLACEMENT":
            for l in list(n.outputs[0].links):
                nt.links.remove(l)


def tint(m, color, fac=0.5):
    """Multiply the base colour of a (Poly Haven) material by a colour."""
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    inp = b.inputs["Base Color"]
    if not inp.links:
        return
    src = inp.links[0].from_socket
    mx = nt.nodes.new("ShaderNodeMix")
    mx.data_type = "RGBA"
    mx.blend_type = "MULTIPLY"
    mx.inputs[0].default_value = fac
    nt.links.new(src, mx.inputs[6])
    mx.inputs[7].default_value = tuple(color) + (1,)
    nt.links.new(mx.outputs[2], inp)


# ------------------------------------------------------------------ Poly Haven assets
_proto = {}


def _proto_coll():
    c = bpy.data.collections.get("_protos")
    if not c:
        c = bpy.data.collections.new("_protos")
        scene().collection.children.link(c)
        bpy.context.view_layer.layer_collection.children["_protos"].exclude = True
    return c


def proto(asset, objname, center=True):
    key = (asset, objname)
    if key in _proto:
        return _proto[key]
    path = os.path.join(ASSETS, asset, f"{asset}_1k.blend")
    with bpy.data.libraries.load(path) as (src, dst):
        if objname not in src.objects:
            raise KeyError(f"{objname} not in {asset}: {[n for n in src.objects][:30]}")
        dst.objects = [objname]
    o = dst.objects[0]
    _proto_coll().objects.link(o)
    o.parent = None
    if o.type == "MESH":
        o.data = o.data.copy()
        o.data.transform(o.matrix_basis)
        o.matrix_basis = Matrix.Identity(4)
        if center:
            vs = [v.co for v in o.data.vertices]
            mn = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
            mx = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
            off = Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, mn.z))
            o.data.transform(Matrix.Translation(-off))
        # Poly Haven LODs carry a "DataTransfer"/"Auto Smooth" stack we do not need
        for md in list(o.modifiers):
            if md.type in ("DATA_TRANSFER",):
                o.modifiers.remove(md)
        for m in o.data.materials:
            if m:
                fix_ph_material(m, asset)
    _proto[key] = o
    return o


_fixed = set()


def fix_ph_material(m, asset):
    """Alpha-clipped foliage for legacy EEVEE + darker, richer greens for conifers."""
    if m.name in _fixed or not m.use_nodes:
        return
    _fixed.add(m.name)
    b = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if b is None:
        return
    if b.inputs["Alpha"].is_linked and LEGACY:
        m.blend_method = "CLIP"
        m.alpha_threshold = 0.45
        m.shadow_method = "CLIP"
    if asset.startswith(("fir_", "pine_")):
        if any(k in m.name.lower() for k in ("twig", "needle", "leaf", "lod", "sapling")) or b.inputs["Alpha"].is_linked:
            tint(m, (0.42, 0.58, 0.40), 1.0)
        else:
            tint(m, (0.7, 0.65, 0.6), 1.0)
    if asset.startswith("fern"):
        tint(m, (0.55, 0.7, 0.5), 1.0)


def inst(asset, objname, loc=(0, 0, 0), rz=0.0, s=1.0, rx=0.0, ry=0.0, c=None, name=None):
    p = proto(asset, objname)
    o = p.copy()
    o.name = name or objname
    o.location = loc
    o.rotation_euler = (rx, ry, rz)
    o.scale = (s, s, s) if isinstance(s, (int, float)) else s
    link(o, c)
    return o


def decimated(asset, objname, ratio):
    """A low-poly copy of a proto (for distant trees)."""
    key = (asset, objname + f"@{ratio}")
    if key in _proto:
        return key
    p = proto(asset, objname)
    o = p.copy()
    o.data = p.data.copy()
    _proto_coll().objects.link(o)
    md = o.modifiers.new("dec", "DECIMATE")
    md.ratio = ratio
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    o.modifiers.clear()
    o.data = me
    _proto[key] = o
    return key


def impostor_keys():
    """Crossed-plane billboards textured with renders of the Poly Haven firs (for distant forest)."""
    keys = []
    for (a, o) in TREES:
        key = ("imp", o)
        keys.append(key)
        if key in _proto:
            continue
        img = os.path.join(ROOT, "blender", "ep9", "tex", f"imp_{o}.png")
        im = bpy.data.images.load(img, check_existing=True)
        w_px, h_px = im.size
        H = {"fir_tree_01_a_LOD2": 18.96, "fir_tree_01_b_LOD2": 14.08, "fir_tree_01_c_LOD2": 14.55}[o] * 1.02
        Wd = H * w_px / h_px
        verts, faces, uvs = [], [], []
        for k in range(2):
            ang = k * math.pi / 2
            ca, sa = math.cos(ang), math.sin(ang)
            b = len(verts)
            for (u, v) in ((0, 0), (1, 0), (1, 1), (0, 1)):
                x = (u - 0.5) * Wd
                verts.append((x * ca, x * sa, v * H))
                uvs.append((u, v))
            faces.append((b, b + 1, b + 2, b + 3))
        me = bpy.data.meshes.new("imp_" + o)
        me.from_pydata(verts, [], faces)
        uvl = me.uv_layers.new()
        for poly in me.polygons:
            for li in poly.loop_indices:
                uvl.data[li].uv = uvs[me.loops[li].vertex_index]
        m = bpy.data.materials.new("impm_" + o)
        m.use_nodes = True
        nt = m.node_tree
        bs = nt.nodes["Principled BSDF"]
        tx = nt.nodes.new("ShaderNodeTexImage")
        tx.image = im
        tx.interpolation = "Closest" if False else "Linear"
        nt.links.new(tx.outputs["Color"], bs.inputs["Base Color"])
        nt.links.new(tx.outputs["Alpha"], bs.inputs["Alpha"])
        bs.inputs["Roughness"].default_value = 0.9
        bs.inputs[SPEC].default_value = 0.1
        if LEGACY:
            m.blend_method = "CLIP"
            m.shadow_method = "CLIP"
            m.alpha_threshold = 0.5
            m.use_backface_culling = False
        me.materials.append(m)
        ob = bpy.data.objects.new("imp_" + o, me)
        _proto_coll().objects.link(ob)
        _proto[key] = ob
    return keys


def inst_key(key, loc, rz=0.0, s=1.0, c=None):
    o = _proto[key].copy()
    o.location = loc
    o.rotation_euler = (0, 0, rz)
    o.scale = (s, s, s)
    link(o, c)
    return o


TREES = [("fir_tree_01", "fir_tree_01_a_LOD2"), ("fir_tree_01", "fir_tree_01_b_LOD2"), ("fir_tree_01", "fir_tree_01_c_LOD2")]
SAPLINGS = [("fir_sapling_medium", "fir_sapling_medium_a_LOD2"), ("fir_sapling_medium", "fir_sapling_medium_b_LOD2"),
            ("fir_sapling_medium", "fir_sapling_medium_c_LOD2")]
FERNS = [("fern_02", f"fern_02_{k}") for k in "abcd"]
ROCKS = [("rock_moss_set_01", f"rock_moss_set_01_rock0{k}") for k in range(1, 7)] + \
        [("rock_moss_set_02", f"rock_moss_set_02_rock{k:02d}") for k in range(7, 14)]
GRASS = [("grass_medium_01", f"grass_medium_01_{k}_LOD2") for k in ("large_a", "large_b", "large_c", "mid_a", "mid_b", "tall_a", "tall_b")]


# ------------------------------------------------------------------ terrain
class Terrain:
    def __init__(self, seed=1, amp=6.0, scale=0.012, flat=None, ridge=None, channel=None, base=0.0):
        self.seed, self.amp, self.scale, self.base = seed, amp, scale, base
        self.flat = flat or []        # [(x, y, r, h)] flattened discs
        self.ridge = ridge            # callable(x,y)->extra height
        self.channel = channel        # [(x0,y0,x1,y1,width,depth)] carved stream bed

    def h(self, x, y):
        p = Vector((x * self.scale, y * self.scale, self.seed * 1.37))
        v = noise.fractal(p, 0.8, 2.1, 4) * self.amp + self.base
        if self.ridge:
            v += self.ridge(x, y)
        for (cx, cy, r, hh) in self.flat:
            d = math.hypot(x - cx, y - cy)
            if d < r * 1.8:
                k = smooth((r * 1.8 - d) / (r * 0.8))
                v = lerp(v, hh, k)
        if self.channel:
            best = 1e9
            for (x0, y0, x1, y1, w, dep) in self.channel:
                dx, dy = x1 - x0, y1 - y0
                L = dx * dx + dy * dy
                t = max(0, min(1, ((x - x0) * dx + (y - y0) * dy) / L))
                d = math.hypot(x - (x0 + dx * t), y - (y0 + dy * t))
                if d < w * 2.2:
                    v -= dep * smooth((w * 2.2 - d) / (w * 1.4))
        return v

    def mesh(self, size=240, res=160, center=(0, 0), mat_=None, uv_tile=6.0, name="terrain"):
        cx, cy = center
        verts, faces, uvs = [], [], []
        n = res + 1
        for j in range(n):
            for i in range(n):
                x = cx - size / 2 + size * i / res
                y = cy - size / 2 + size * j / res
                verts.append((x, y, self.h(x, y)))
        for j in range(res):
            for i in range(res):
                a = j * n + i
                faces.append((a, a + 1, a + n + 1, a + n))
        me = bpy.data.meshes.new(name)
        me.from_pydata(verts, [], faces)
        uvl = me.uv_layers.new()
        for poly in me.polygons:
            for li in poly.loop_indices:
                v = verts[me.loops[li].vertex_index]
                uvl.data[li].uv = (v[0] / uv_tile, v[1] / uv_tile)
        for p in me.polygons:
            p.use_smooth = True
        o = bpy.data.objects.new(name, me)
        link(o)
        if mat_:
            me.materials.append(mat_)
        return o


def ground_material(kind="forest", tile=1.0):
    """Poly Haven forest floor with large-scale colour variation so the tiling disappears."""
    asset = {"forest": "forest_ground_04", "rock": "rock_face"}[kind]
    m = ph_material(asset)
    m = m.copy()
    m.name = f"ground_{kind}"
    set_uv_scale(m, tile)
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    inp = b.inputs["Base Color"]
    if inp.links:
        src = inp.links[0].from_socket
        tc = nt.nodes.new("ShaderNodeTexCoord")
        nz = nt.nodes.new("ShaderNodeTexNoise")
        nz.inputs["Scale"].default_value = 0.04
        nz.inputs["Detail"].default_value = 3
        nt.links.new(tc.outputs["Object"], nz.inputs["Vector"])
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (0.55, 0.62, 0.42, 1) if kind == "forest" else (0.8, 0.8, 0.78, 1)
        ramp.color_ramp.elements[1].color = (1.05, 0.95, 0.85, 1) if kind == "forest" else (1.05, 1.0, 0.95, 1)
        nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
        mx = nt.nodes.new("ShaderNodeMix")
        mx.data_type = "RGBA"
        mx.blend_type = "MULTIPLY"
        mx.inputs[0].default_value = 1.0
        nt.links.new(src, mx.inputs[6])
        nt.links.new(ramp.outputs["Color"], mx.inputs[7])
        nt.links.new(mx.outputs[2], inp)
    return m


def scatter_points(r, n, area, avoid=(), min_d=1.0, tries=30):
    """Poisson-ish points in area=(x0,x1,y0,y1) or callable(x,y)->bool."""
    x0, x1, y0, y1 = area
    pts = []
    for _ in range(n * tries):
        if len(pts) >= n:
            break
        x, y = r.uniform(x0, x1), r.uniform(y0, y1)
        if any(math.hypot(x - ax, y - ay) < ar for (ax, ay, ar) in avoid):
            continue
        if any(math.hypot(x - px, y - py) < min_d for (px, py) in pts[-400:]):
            continue
        pts.append((x, y))
    return pts


def forest(ter, seed, near_area, n_near=60, far_area=None, n_far=0, avoid=(), ferns=60, rocks=10,
           saplings=12, grass=0, cam=None, far_ratio=0.08, min_d=2.7, trunk_scale=(0.75, 1.15), c=None):
    """Populate a terrain with Poly Haven firs, saplings, ferns, rocks and grass."""
    r = rng(seed)
    c = c or coll("forest")
    out = []
    for (x, y) in scatter_points(r, n_near, near_area, avoid, min_d):
        a, o = r.choice(TREES)
        out.append(inst(a, o, (x, y, ter.h(x, y) - 0.15), r.uniform(0, 6.28), r.uniform(*trunk_scale), c=c))
    if n_near:
        for (x, y) in scatter_points(r, n_near // 2, (near_area[0] * 1.6, near_area[1] * 1.6, near_area[2], near_area[3] * 1.4), avoid, min_d * 1.2):
            if near_area[0] < x < near_area[1] and near_area[2] < y < near_area[3]:
                continue
            a, o = r.choice(TREES)
            out.append(inst(a, o, (x, y, ter.h(x, y) - 0.15), r.uniform(0, 6.28), r.uniform(*trunk_scale), c=c))
    if far_area and n_far:
        keys = impostor_keys()
        for (x, y) in scatter_points(r, n_far, far_area, list(avoid) + [(near_area[0] / 2 + near_area[1] / 2, near_area[2] / 2 + near_area[3] / 2, 0)], min_d * 1.1):
            if near_area[0] < x < near_area[1] and near_area[2] < y < near_area[3]:
                continue
            inst_key(r.choice(keys), (x, y, ter.h(x, y) - 0.2), r.uniform(0, 6.28), r.uniform(*trunk_scale), c=c)
    for (x, y) in scatter_points(r, saplings, near_area, avoid, 2.0):
        a, o = r.choice(SAPLINGS)
        inst(a, o, (x, y, ter.h(x, y) - 0.05), r.uniform(0, 6.28), r.uniform(0.35, 0.8), c=c)
    for (x, y) in scatter_points(r, ferns, near_area, avoid, 0.7):
        a, o = r.choice(FERNS)
        inst(a, o, (x, y, ter.h(x, y) - 0.03), r.uniform(0, 6.28), r.uniform(1.3, 2.4), c=c)
    for (x, y) in scatter_points(r, rocks, near_area, avoid, 2.5):
        a, o = r.choice(ROCKS)
        inst(a, o, (x, y, ter.h(x, y) - 0.35), r.uniform(0, 6.28), r.uniform(0.35, 0.9), c=c)
    for (x, y) in scatter_points(r, grass, near_area, avoid, 0.3):
        a, o = r.choice(GRASS)
        inst(a, o, (x, y, ter.h(x, y) - 0.02), r.uniform(0, 6.28), r.uniform(1.5, 3.0), c=c)
    return out


# ------------------------------------------------------------------ lighting / world
LIGHT = {
    #        hdri                                     str   rot   sun(elev, az, energy, color)                 mist(start, depth, strength, color)            exposure
    "day": ("drakensberg_solitary_mountain_puresky", 0.8, 0.0, (48, 140, 2.4, (1.0, 0.95, 0.86)), (25, 260, 0.45, (0.62, 0.72, 0.82)), -0.2),
    "morning": ("kiara_1_dawn", 0.9, 1.2, (18, 80, 2.6, (1.0, 0.8, 0.6)), (15, 200, 0.55, (0.75, 0.72, 0.68)), 0.1),
    "dawn": ("kiara_1_dawn", 0.7, 1.2, (8, 80, 2.0, (1.0, 0.72, 0.5)), (8, 120, 0.65, (0.68, 0.66, 0.66)), 0.2),
    "ridge": ("drakensberg_solitary_mountain_puresky", 0.85, 0.0, (40, 210, 2.6, (1.0, 0.95, 0.85)), (60, 900, 0.55, (0.66, 0.76, 0.86)), -0.2),
    "dusk": ("qwantani_sunset_puresky", 0.9, 2.6, (6, 250, 2.4, (1.0, 0.55, 0.3)), (20, 220, 0.5, (0.85, 0.55, 0.38)), 0.3),
    "fog": ("misty_pines", 0.9, 0.0, (30, 140, 0.5, (0.9, 0.92, 0.95)), (2, 34, 0.93, (0.72, 0.75, 0.76)), 0.3),
    "night": ("rogland_moonlit_night", 0.22, 0.0, (35, 200, 0.14, (0.5, 0.62, 1.0)), (8, 80, 0.6, (0.008, 0.012, 0.025)), 0.0),
    "interior": ("rogland_moonlit_night", 0.2, 0.0, None, (30, 100, 0.0, (0, 0, 0)), 0.4),
    "cave": ("rogland_moonlit_night", 0.0, 0.0, None, (30, 100, 0.0, (0, 0, 0)), 0.0),
    "overcast": ("kloofendal_overcast_puresky", 0.9, 0.0, (40, 160, 0.7, (0.85, 0.88, 0.95)), (18, 220, 0.5, (0.62, 0.66, 0.7)), -0.1),
    "storm": ("kloofendal_overcast_puresky", 0.45, 0.0, (30, 200, 0.25, (0.7, 0.75, 0.85)), (10, 150, 0.7, (0.22, 0.24, 0.27)), -0.5),
}


def world(time="day", hdri_rot=None, strength=None, sun=True, mist=None, exposure=None, sky_override=None):
    sc = scene()
    for o in list(bpy.data.objects):
        if o.type == "LIGHT" and o.data.type == "SUN":
            bpy.data.objects.remove(o)
    hd, st, rot, sn, ms, ex = LIGHT[time]
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes["Background"]
    env = nt.nodes.new("ShaderNodeTexEnvironment")
    env.image = bpy.data.images.load(os.path.join(ASSETS, hd, f"{hd}_1k.hdr"), check_existing=True)
    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0, 0, hdri_rot if hdri_rot is not None else rot)
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
    nt.links.new(mp.outputs["Vector"], env.inputs["Vector"])
    nt.links.new(env.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = strength if strength is not None else st
    sun_obj = None
    if sun and sn:
        elev, az, en, col = sn
        ld = bpy.data.lights.new("sun", "SUN")
        ld.energy = en
        ld.color = col
        ld.angle = math.radians(2.5)
        sun_obj = bpy.data.objects.new("sun", ld)
        sun_obj.rotation_euler = Euler((math.radians(90 - elev), 0, math.radians(az)), "XYZ")
        link(sun_obj)
    sc.view_settings.exposure = exposure if exposure is not None else ex
    m = mist or ms
    setup_mist(*m)
    return sun_obj


def setup_mist(start, depth, strength, color):
    sc = scene()
    sc.world.mist_settings.start = start
    sc.world.mist_settings.depth = depth
    sc.world.mist_settings.falloff = "QUADRATIC"
    vl = bpy.context.view_layer
    vl.use_pass_mist = True
    sc.use_nodes = True
    nt = sc.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    rl = nt.nodes.new("CompositorNodeRLayers")
    comp = nt.nodes.new("CompositorNodeComposite")
    mul = nt.nodes.new("CompositorNodeMath")
    mul.operation = "MULTIPLY"
    mul.inputs[1].default_value = strength
    mul.use_clamp = True
    mix = nt.nodes.new("CompositorNodeMixRGB")
    mix.inputs[2].default_value = tuple(color) + (1,)
    nt.links.new(rl.outputs["Mist"], mul.inputs[0])
    nt.links.new(mul.outputs[0], mix.inputs[0])
    nt.links.new(rl.outputs["Image"], mix.inputs[1])
    # gentle vignette + film grain-free finish
    lens = nt.nodes.new("CompositorNodeEllipseMask")
    lens.width, lens.height = 1.15, 1.15
    blur = nt.nodes.new("CompositorNodeBlur")
    blur.size_x = blur.size_y = 220
    blur.filter_type = "FAST_GAUSS"
    nt.links.new(lens.outputs["Mask"], blur.inputs["Image"])
    vig = nt.nodes.new("CompositorNodeMixRGB")
    vig.blend_type = "MULTIPLY"
    vig.inputs[0].default_value = 0.35
    nt.links.new(mix.outputs[0], vig.inputs[1])
    nt.links.new(blur.outputs["Image"], vig.inputs[2])
    nt.links.new(vig.outputs[0], comp.inputs["Image"])
    sc.render.use_compositing = True


def point_light(loc, energy=100, color=(1, 0.6, 0.3), radius=0.2, name="pl"):
    ld = bpy.data.lights.new(name, "POINT")
    ld.energy = energy
    ld.color = color
    ld.shadow_soft_size = radius
    o = bpy.data.objects.new(name, ld)
    o.location = loc
    link(o)
    return o


def area_light(loc, rot, energy=200, size=2.0, color=(1, 1, 1), name="al"):
    ld = bpy.data.lights.new(name, "AREA")
    ld.energy = energy
    ld.size = size
    ld.color = color
    o = bpy.data.objects.new(name, ld)
    o.location = loc
    o.rotation_euler = rot
    link(o)
    return o


def spot(loc, target, energy=500, angle=40, color=(1, 1, 1), name="spot", radius=0.3):
    ld = bpy.data.lights.new(name, "SPOT")
    ld.energy = energy
    ld.spot_size = math.radians(angle)
    ld.spot_blend = 0.6
    ld.color = color
    ld.shadow_soft_size = radius
    o = bpy.data.objects.new(name, ld)
    o.location = loc
    link(o)
    look_at(o, target)
    return o


# ------------------------------------------------------------------ camera
def camera(lens=35, dof=None):
    cd = bpy.data.cameras.new("cam")
    cd.lens = lens
    cd.clip_start = 0.05
    cd.clip_end = 3000
    o = bpy.data.objects.new("cam", cd)
    link(o)
    scene().camera = o
    if dof:
        cd.dof.use_dof = True
        cd.dof.aperture_fstop = dof
    return o


def look_at(o, target, roll=0.0):
    d = Vector(target) - o.location
    q = d.to_track_quat("-Z", "Y")
    o.rotation_euler = q.to_euler()
    if roll:
        o.rotation_euler.rotate_axis("Z", roll)


class CamPath:
    """Keyframed camera: list of (t, pos, target, lens). Smoothstep between keys + handheld drift."""

    def __init__(self, keys, shake=0.0, seed=0, dof_target=None):
        self.keys = keys
        self.shake = shake
        self.seed = seed
        self.dof_target = dof_target

    def apply(self, cam, t, T):
        ks = self.keys
        if t <= ks[0][0] * T:
            a = b = ks[0]; k = 0
        else:
            a, b, k = ks[-1], ks[-1], 0
            for i in range(len(ks) - 1):
                t0, t1 = ks[i][0] * T, ks[i + 1][0] * T
                if t0 <= t <= t1:
                    a, b = ks[i], ks[i + 1]
                    k = smooth((t - t0) / max(1e-6, t1 - t0))
                    break
        pos = vlerp(a[1], b[1], k)
        tgt = vlerp(a[2], b[2], k)
        lens = lerp(a[3] if len(a) > 3 else 35, b[3] if len(b) > 3 else 35, k)
        if self.shake:
            s = self.shake
            pos = pos + Vector((noise.noise(Vector((t * 0.5, self.seed, 0))) * s,
                                noise.noise(Vector((self.seed, t * 0.5, 3))) * s,
                                noise.noise(Vector((7, self.seed, t * 0.5))) * s * 0.6))
        cam.location = pos
        look_at(cam, tgt)
        cam.data.lens = lens
        if cam.data.dof.use_dof:
            cam.data.dof.focus_distance = (Vector(self.dof_target(t) if callable(self.dof_target) else (self.dof_target or tgt)) - pos).length


# ------------------------------------------------------------------ primitives
def _finish(o, m=None, smooth_=True, sub=0, name=None):
    if name:
        o.name = name
    if m:
        o.data.materials.clear()
        o.data.materials.append(m)
    if smooth_ and o.type == "MESH":
        for p in o.data.polygons:
            p.use_smooth = True
    if sub:
        md = o.modifiers.new("sub", "SUBSURF")
        md.levels = md.render_levels = sub
    return o


def _move_to(o, c):
    for cc in list(o.users_collection):
        cc.objects.unlink(o)
    link(o, c)
    return o


def sphere(loc=(0, 0, 0), r=1.0, scale=(1, 1, 1), m=None, seg=24, ring=16, parent=None, name="sph", c=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=r, location=loc)
    o = bpy.context.active_object
    o.scale = scale
    _finish(o, m, name=name)
    if parent:
        o.parent = parent
    if c:
        _move_to(o, c)
    return o


def box(loc=(0, 0, 0), size=(1, 1, 1), m=None, bevel=0.0, rot=(0, 0, 0), parent=None, name="box", c=None, sub=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        md = o.modifiers.new("bev", "BEVEL")
        md.width = bevel
        md.segments = 3
    _finish(o, m, smooth_=bool(bevel or sub), sub=sub, name=name)
    if parent:
        o.parent = parent
    if c:
        _move_to(o, c)
    return o


def cyl(loc=(0, 0, 0), r=0.5, depth=1.0, m=None, rot=(0, 0, 0), verts=24, parent=None, name="cyl", c=None, cap=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=loc, rotation=rot,
                                        end_fill_type="NGON" if cap else "NOTHING")
    o = bpy.context.active_object
    _finish(o, m, name=name)
    if parent:
        o.parent = parent
    if c:
        _move_to(o, c)
    return o


def cone(loc=(0, 0, 0), r1=0.5, r2=0.0, depth=1.0, m=None, rot=(0, 0, 0), verts=16, parent=None, name="cone", c=None):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    _finish(o, m, name=name)
    if parent:
        o.parent = parent
    if c:
        _move_to(o, c)
    return o


def empty(loc=(0, 0, 0), parent=None, name="e"):
    o = bpy.data.objects.new(name, None)
    o.location = loc
    link(o)
    if parent:
        o.parent = parent
    return o


def text(body, loc=(0, 0, 0), size=1.0, font="InterDisplay-Black.otf", m=None, extrude=0.0, align="CENTER",
         rot=(math.radians(90), 0, 0), parent=None, name="txt", spacing=1.0, bevel=0.0):
    cu = bpy.data.curves.new(name, "FONT")
    cu.body = body
    cu.font = bpy.data.fonts.load(os.path.join(FONTS, font), check_existing=True)
    cu.size = size
    cu.extrude = extrude
    cu.bevel_depth = bevel
    cu.align_x = align
    cu.align_y = "CENTER"
    cu.space_character = spacing
    o = bpy.data.objects.new(name, cu)
    o.location = loc
    o.rotation_euler = rot
    if m:
        cu.materials.append(m)
    link(o)
    if parent:
        o.parent = parent
    return o


def curve_line(points, bevel=0.05, m=None, name="line"):
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = bevel
    cu.bevel_resolution = 2
    sp = cu.splines.new("POLY")
    sp.points.add(len(points) - 1)
    for p, co in zip(sp.points, points):
        p.co = (co[0], co[1], co[2], 1)
    o = bpy.data.objects.new(name, cu)
    if m:
        cu.materials.append(m)
    link(o)
    return o


# ------------------------------------------------------------------ render loop
def render_shot(shot, n_frames, outdir, preview=False):
    """shot: object with .update(t, T) ; renders n_frames JPEGs into outdir."""
    os.makedirs(outdir, exist_ok=True)
    sc = scene()
    T = n_frames / RFPS
    if preview:
        sc.eevee.taa_render_samples = 4
    for i in range(n_frames):
        t = i / RFPS
        shot.update(t, T)
        sc.render.filepath = os.path.join(outdir, f"{i:04d}.jpg")
        bpy.ops.render.render(write_still=True)
