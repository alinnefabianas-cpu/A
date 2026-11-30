"""Stylized 3D characters for AFTER ZERO (Noah, Walt, a grizzly bear).

Characters are built from smooth primitives on a hierarchy of joint empties and posed
procedurally every frame (no armatures needed): `char.pose(name, t, **kw)`.
Character faces -Y. Its left side is +X.
"""
import math
from mathutils import Vector, Euler, noise
import bpy
from core import (sphere, box, cyl, cone, empty, mat, link, smooth, lerp, curve_line, proto, inst, _mats, set_blend)

R = math.radians


def _blob_mat():
    """Soft radial dark disc used as a contact shadow."""
    if "blob" in _mats:
        return _mats["blob"]
    m = bpy.data.materials.new("blob")
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    tc = nt.nodes.new("ShaderNodeTexCoord")
    gr = nt.nodes.new("ShaderNodeTexGradient")
    gr.gradient_type = "SPHERICAL"
    nt.links.new(tc.outputs["Object"], gr.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.0
    ramp.color_ramp.elements[0].color = (1, 1, 1, 1)
    ramp.color_ramp.elements[1].position = 0.65
    ramp.color_ramp.elements[1].color = (0.6, 0.6, 0.6, 1)
    nt.links.new(gr.outputs["Fac"], ramp.inputs["Fac"])
    tr = nt.nodes.new("ShaderNodeBsdfTransparent")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0, 0, 0, 1)
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(ramp.outputs["Color"], mx.inputs[0])
    nt.links.new(em.outputs[0], mx.inputs[1])
    nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
    set_blend(m)
    m.shadow_method = "NONE" if hasattr(m, "shadow_method") else None
    _mats["blob"] = m
    return m


def _skin():
    return mat("skin", (0.56, 0.32, 0.21), rough=0.5, spec=0.3)


class Character:
    def __init__(self, kind="noah", loc=(0, 0, 0), heading=0.0, c=None, helmet=False, lamp_on=True):
        self.kind = kind
        self.root = empty(loc, name=f"{kind}_root")
        self.root.rotation_euler = (0, 0, heading)
        self.base_loc = Vector(loc)
        self.heading = heading
        self.mood = "calm"
        self.talk = None
        if kind == "noah":
            jacket = mat("noah_jacket", (0.028, 0.07, 0.026), rough=0.75, noise_amt=0.25, noise_scale=40, bump=0.15)
            pants = mat("noah_pants", (0.03, 0.035, 0.055), rough=0.8, noise_amt=0.2, noise_scale=60)
            hair = mat("noah_hair", (0.022, 0.011, 0.005), rough=0.6, noise_amt=0.4, noise_scale=90, bump=0.3)
            self.hair_col = hair
            boots = mat("boots", (0.07, 0.035, 0.015), rough=0.7)
            belly = 1.0
        elif kind in ("lena", "marko", "rescuer"):
            suit = {"lena": (0.32, 0.035, 0.025), "marko": (0.012, 0.012, 0.014), "rescuer": (0.55, 0.16, 0.02)}[kind]
            jacket = mat(kind + "_suit", suit, rough=0.55 if kind == "marko" else 0.75, noise_amt=0.25, noise_scale=40, bump=0.12)
            pants = jacket
            hair = mat(kind + "_hair", (0.06, 0.028, 0.012) if kind == "lena" else (0.03, 0.02, 0.012), rough=0.6, noise_amt=0.4, noise_scale=90, bump=0.3)
            boots = mat("boots_c", (0.03, 0.03, 0.03), rough=0.7)
            belly = 0.93 if kind == "lena" else 1.0
        elif kind == "amara":
            jacket = mat("amara_shirt", (0.34, 0.27, 0.14), rough=0.8, noise_amt=0.25, noise_scale=40, bump=0.12)
            pants = mat("amara_pants", (0.07, 0.065, 0.05), rough=0.85, noise_amt=0.2, noise_scale=60)
            hair = mat("amara_hair", (0.012, 0.008, 0.006), rough=0.65, noise_amt=0.5, noise_scale=120, bump=0.4)
            boots = mat("boots_a", (0.05, 0.035, 0.02), rough=0.7)
            belly = 0.92
        elif kind == "mateo":
            jacket = mat("mateo_shirt", (0.05, 0.12, 0.3), rough=0.8, noise_amt=0.25, noise_scale=40, bump=0.12)
            pants = mat("mateo_pants", (0.25, 0.22, 0.16), rough=0.85, noise_amt=0.2, noise_scale=60)
            hair = mat("mateo_hair", (0.45, 0.43, 0.4), rough=0.7, noise_amt=0.3, noise_scale=90, bump=0.3)
            boots = mat("boots_m", (0.03, 0.03, 0.03), rough=0.7)
            belly = 1.1
        else:  # walt
            jacket = self._plaid()
            pants = mat("walt_pants", (0.06, 0.05, 0.035), rough=0.85, noise_amt=0.2, noise_scale=60)
            hair = mat("walt_hair", (0.6, 0.58, 0.54), rough=0.7, noise_amt=0.3, noise_scale=90, bump=0.3)
            boots = mat("boots_w", (0.04, 0.025, 0.015), rough=0.7)
            belly = 1.12
        skin = {"amara": mat("skin_amara", (0.3, 0.16, 0.09), rough=0.5, spec=0.3),
                "mateo": mat("skin_mateo", (0.42, 0.24, 0.14), rough=0.55, spec=0.3)}.get(kind) or _skin()
        self.jacket, self.pants, self.hair, self.skin = jacket, pants, hair, skin
        J = {}
        J["pelvis"] = empty((0, 0, 0.95), self.root, "pelvis")
        J["spine"] = empty((0, 0, 0.02), J["pelvis"], "spine")
        J["neck"] = empty((0, 0, 0.6), J["spine"], "neck")
        J["head"] = empty((0, 0, 0.07), J["neck"], "head")
        for side, sx in (("L", 1), ("R", -1)):
            J["sh" + side] = empty((0.215 * sx * belly, 0, 0.5), J["spine"], "sh" + side)
            J["el" + side] = empty((0, 0, -0.3), J["sh" + side], "el" + side)
            J["wr" + side] = empty((0, 0, -0.27), J["el" + side], "wr" + side)
            J["hip" + side] = empty((0.1 * sx, 0, -0.02), J["pelvis"], "hip" + side)
            J["kn" + side] = empty((0, 0, -0.44), J["hip" + side], "kn" + side)
            J["an" + side] = empty((0, 0, -0.44), J["kn" + side], "an" + side)
        self.J = J
        # ---- torso
        box((0, 0, 0.3), (0.40 * belly, 0.25 * belly, 0.62), jacket, parent=J["spine"], name="torso", bevel=0.1)
        box((0, 0, -0.02), (0.36 * belly, 0.24 * belly, 0.2), pants, parent=J["pelvis"], name="hips", bevel=0.07)
        cyl((0, 0, 0.64), 0.056, 0.14, skin, parent=J["spine"], name="neckm")
        sphere((0, -0.02, 0.6), 0.1, (1.2, 1.0, 0.45), jacket, parent=J["spine"], name="collar")
        box((0, -0.125 * belly, 0.3), (0.012, 0.01, 0.5), mat("zip", (0.05, 0.05, 0.05), rough=0.4), parent=J["spine"], name="zip")
        # pockets
        for sx in (1, -1):
            box((0.11 * sx * belly, -0.122 * belly, 0.12), (0.11, 0.02, 0.1), jacket, parent=J["spine"], name="pocket", bevel=0.01)
        if kind == "noah":
            pack = mat("pack", (0.1, 0.105, 0.11), rough=0.8, noise_amt=0.2, noise_scale=50, bump=0.1)
            box((0, 0.2, 0.32), (0.34, 0.2, 0.5), pack, parent=J["spine"], name="pack", bevel=0.07)
            box((0, 0.3, 0.18), (0.26, 0.08, 0.18), pack, parent=J["spine"], name="packpocket", bevel=0.03)
            for sx in (1, -1):
                box((0.12 * sx, -0.01, 0.5), (0.05, 0.27, 0.04), mat("strap", (0.15, 0.15, 0.16)), parent=J["spine"], name="strap", bevel=0.01)
        # ---- head
        H = J["head"]
        sphere((0, 0, 0.13), 0.125, (0.94, 1.0, 1.1), skin, parent=H, name="headm", seg=32, ring=20)
        for sx in (1, -1):
            sphere((0.122 * sx, 0.0, 0.12), 0.03, (0.5, 0.9, 1.2), skin, parent=H, name="ear")
        sphere((0, -0.122, 0.11), 0.022, (0.9, 1.1, 1.0), skin, parent=H, name="nose")
        white = mat("eyewhite", (0.75, 0.72, 0.68), rough=0.3)
        iris = mat("iris_" + kind, {"walt": (0.18, 0.28, 0.36), "lena": (0.16, 0.24, 0.12), "amara": (0.05, 0.03, 0.02)}.get(kind, (0.12, 0.07, 0.04)), rough=0.15, spec=1.0)
        self.eyes, self.lids, self.brows = [], [], []
        brow_m = mat("brow_" + kind, (0.78, 0.76, 0.72) if kind == "walt" else (0.06, 0.035, 0.02), rough=0.7)
        lid_m = skin
        for sx in (1, -1):
            e = empty((0.045 * sx, -0.098, 0.145), H, "eye")
            sphere((0, 0, 0), 0.024, (1, 0.7, 1), white, parent=e, name="eyew")
            sphere((0, -0.018, 0), 0.013, (1, 0.6, 1), iris, parent=e, name="iris")
            self.eyes.append(e)
            lid = sphere((0.045 * sx, -0.099, 0.148), 0.0265, (1, 0.75, 1), lid_m, parent=H, name="lid")
            lid.scale = (1, 0.75, 0.01)
            self.lids.append(lid)
            b = box((0.048 * sx, -0.118, 0.195), (0.05, 0.012, 0.013), brow_m, parent=H, name="brow", bevel=0.005)
            self.brows.append(b)
        self.mouth = sphere((0, -0.115, 0.06), 0.03, (1.0, 0.3, 0.25), mat("mouth", (0.16, 0.03, 0.025), rough=0.5), parent=H, name="mouth")
        if kind == "noah":
            sphere((0, 0.018, 0.17), 0.133, (0.97, 1.0, 1.03), hair, parent=H, name="hair", seg=32, ring=20)
            sphere((0.02, -0.07, 0.235), 0.07, (1.25, 0.8, 0.45), hair, parent=H, name="fringe")
            sphere((0, 0.05, 0.1), 0.12, (1.0, 0.9, 0.9), hair, parent=H, name="hairback")
        elif kind == "lena":
            sphere((0, 0.02, 0.165), 0.132, (0.97, 1.02, 1.02), hair, parent=H, name="hair", seg=32, ring=20)
            sphere((0, -0.06, 0.225), 0.075, (1.3, 0.75, 0.45), hair, parent=H, name="fringe")
            sphere((0, 0.15, 0.1), 0.06, (0.9, 1.0, 1.6), hair, parent=H, name="bun")
            sphere((0, 0.17, -0.02), 0.045, (0.8, 0.9, 2.0), hair, parent=H, name="ponytail")
        elif kind == "amara":
            sphere((0, 0.02, 0.17), 0.14, (1.0, 1.04, 1.02), hair, parent=H, name="hair", seg=32, ring=20)
            for k in range(14):
                a_ = k / 14 * 6.28
                sphere((math.cos(a_) * 0.115, 0.035 + math.sin(a_) * 0.105, 0.19 + 0.04 * math.sin(k * 1.7)), 0.045, (1, 1, 1), hair, parent=H, name="curl")
            sphere((0, 0.11, 0.27), 0.08, (1.0, 1.0, 0.85), hair, parent=H, name="bun")
        elif kind == "mateo":
            sphere((0, 0.03, 0.15), 0.13, (0.98, 0.98, 0.95), hair, parent=H, name="hair", seg=32, ring=20)
            sphere((0, -0.07, 0.03), 0.1, (1.0, 0.75, 0.8), hair, parent=H, name="beard")
            sphere((0, -0.11, 0.075), 0.03, (1.6, 0.6, 0.5), hair, parent=H, name="moustache")
            cap = mat("cap_m", (0.02, 0.03, 0.08), rough=0.85, noise_amt=0.2, noise_scale=40)
            sphere((0, 0.01, 0.235), 0.135, (1.0, 1.05, 0.6), cap, parent=H, name="cap")
            box((0, -0.125, 0.235), (0.2, 0.12, 0.012), cap, parent=H, name="brim", bevel=0.004)
        elif kind in ("marko", "rescuer"):
            sphere((0, 0.02, 0.16), 0.131, (0.97, 1.0, 1.0), hair, parent=H, name="hair", seg=32, ring=20)
            if kind == "marko":
                hood = mat("hood", (0.01, 0.01, 0.012), rough=0.45)
                sphere((0, 0.01, 0.12), 0.142, (1.0, 1.0, 1.12), hood, parent=H, name="hood", seg=32, ring=20)
                glass = mat("maskglass", (0.05, 0.07, 0.08), rough=0.05, spec=1.0)
                box((0, -0.125, 0.145), (0.2, 0.05, 0.1), mat("maskframe", (0.02, 0.02, 0.02), rough=0.4), parent=H, name="mask", bevel=0.03)
                box((0, -0.15, 0.145), (0.17, 0.01, 0.075), glass, parent=H, name="maskglass", bevel=0.01)
                cyl((0, 0.2, 0.35), 0.09, 0.62, mat("tank", (0.75, 0.6, 0.05), rough=0.3, metal=0.6), parent=J["spine"], name="tank")
        else:
            sphere((0, 0.03, 0.15), 0.13, (0.98, 0.98, 0.95), hair, parent=H, name="hair", seg=32, ring=20)
            sphere((0, -0.07, 0.03), 0.105, (1.05, 0.8, 0.85), hair, parent=H, name="beard")
            sphere((0, -0.11, 0.075), 0.03, (1.6, 0.6, 0.5), hair, parent=H, name="moustache")
            cap = mat("cap", (0.05, 0.06, 0.03), rough=0.85, noise_amt=0.2, noise_scale=40)
            sphere((0, 0.01, 0.235), 0.135, (1.0, 1.05, 0.6), cap, parent=H, name="cap")
            box((0, -0.125, 0.235), (0.2, 0.12, 0.012), cap, parent=H, name="brim", bevel=0.004)
        # ---- limbs (tapered cylinders with sphere joints -> continuous shapes)
        for side, sx in (("L", 1), ("R", -1)):
            sphere((0, 0, 0.0), 0.078, (1, 1, 1), jacket, parent=J["sh" + side], name="shoulder")
            cone((0, 0, -0.15), 0.072, 0.062, 0.3, jacket, parent=J["sh" + side], name="uarm")
            sphere((0, 0, 0.0), 0.062, (1, 1, 1), jacket, parent=J["el" + side], name="elbow")
            cone((0, 0, -0.12), 0.062, 0.054, 0.25, jacket, parent=J["el" + side], name="farm")
            cyl((0, 0, -0.245), 0.058, 0.04, jacket, parent=J["el" + side], name="cuff")
            sphere((0, 0, -0.06), 0.044, (0.75, 0.95, 1.35), skin, parent=J["wr" + side], name="hand")
            sphere((0.03 * sx, -0.022, -0.035), 0.017, (1, 1, 1.7), skin, parent=J["wr" + side], name="thumb")
            sphere((0, 0, -0.01), 0.09, (1, 1, 1), pants, parent=J["hip" + side], name="hipball")
            cone((0, 0, -0.22), 0.09, 0.07, 0.44, pants, parent=J["hip" + side], name="thigh")
            sphere((0, 0, 0.0), 0.071, (1, 1, 1), pants, parent=J["kn" + side], name="knee")
            cone((0, 0, -0.2), 0.07, 0.058, 0.4, pants, parent=J["kn" + side], name="shin")
            box((0, -0.045, -0.035), (0.12, 0.27, 0.11), boots, parent=J["an" + side], name="boot", bevel=0.04)
            box((0, -0.045, -0.088), (0.125, 0.28, 0.025), mat("sole", (0.05, 0.04, 0.035), rough=0.9), parent=J["an" + side], name="sole", bevel=0.008)
        if kind == "noah":
            for k, (x, y, z, sc_) in enumerate([(0.04, -0.06, 0.262, 0.045), (-0.04, -0.045, 0.265, 0.045), (0.0, 0.02, 0.272, 0.05),
                                                (-0.015, -0.095, 0.24, 0.04)]):
                t_ = sphere((x, y, z), sc_, (1.3, 0.9, 0.55), hair, parent=H, name="tuft")
                t_.rotation_euler = (R(15 * (k % 2) - 8), R(20 * x * 10), R(k * 50))
        self.lamp_lens = None
        if helmet or kind in ("marko", "rescuer"):
            hcol = {"noah": (0.8, 0.78, 0.72), "lena": (0.75, 0.3, 0.02), "marko": (0.05, 0.05, 0.05), "rescuer": (0.85, 0.75, 0.05)}.get(kind, (0.8, 0.8, 0.8))
            hm = mat("helmet_" + kind, hcol, rough=0.35, spec=0.6)
            sphere((0, 0.012, 0.262), 0.148, (1.0, 1.08, 0.8), hm, parent=H, name="helmet", seg=32, ring=16)
            box((0, 0.012, 0.212), (0.27, 0.29, 0.01), hm, parent=H, name="helmetrim", bevel=0.005)
            box((0, -0.15, 0.29), (0.06, 0.04, 0.045), mat("lampbody", (0.08, 0.08, 0.09), rough=0.4), parent=H, name="lampbody", bevel=0.01)
            lens = mat("lamplens_on", (1, 1, 1), emit=(1.0, 0.92, 0.75), emit_strength=8.0) if lamp_on else mat("lamplens_off", (0.4, 0.4, 0.4), rough=0.1)
            self.lamp_lens = cyl((0, -0.172, 0.29), 0.017, 0.01, lens, rot=(R(90), 0, 0), parent=H, name="lamplens")
            if kind == "marko":
                for sx in (1, -1):
                    cyl((0.09 * sx, -0.11, 0.3), 0.02, 0.07, mat("lampbody", (0.08, 0.08, 0.09)), rot=(R(90), 0, 0), parent=H, name="sidelamp")
                    cyl((0.09 * sx, -0.148, 0.3), 0.016, 0.01, lens, rot=(R(90), 0, 0), parent=H, name="sidelens")
        # blob shadow (composited with the character layer)
        self.blob = sphere((0, 0, 0.012), 0.42, (1.0, 0.75, 0.01), _blob_mat(), parent=self.root, name="blob")
        self.t_blink = 0
        self.walk_phase = 0.0

    def _plaid(self):
        import bpy
        m = mat("plaid", (0.55, 0.06, 0.05), rough=0.85)
        nt = m.node_tree
        b = nt.nodes["Principled BSDF"]
        tc = nt.nodes.new("ShaderNodeTexCoord")
        ck = nt.nodes.new("ShaderNodeTexChecker")
        ck.inputs["Scale"].default_value = 32
        ck.inputs["Color1"].default_value = (0.35, 0.02, 0.015, 1)
        ck.inputs["Color2"].default_value = (0.03, 0.008, 0.008, 1)
        nt.links.new(tc.outputs["Object"], ck.inputs["Vector"])
        nt.links.new(ck.outputs["Color"], b.inputs["Base Color"])
        return m

    # ------------------------------------------------------------ posing
    def rot(self, j, x=0, y=0, z=0):
        self.J[j].rotation_euler = (R(x), R(y), R(z))

    def reset(self):
        for j in self.J.values():
            j.rotation_euler = (0, 0, 0)
        self.J["pelvis"].location = (0, 0, 0.95)
        self.root.rotation_euler = (0, 0, self.heading)

    def place(self, loc, heading=None):
        self.root.location = loc
        if heading is not None:
            self.heading = heading
            self.root.rotation_euler = (0, 0, heading)

    def face(self, t, mood=None, talking=False, look=(0, 0)):
        mood = mood or self.mood
        # blink every ~3.7 s
        bl = (t % 3.7) < 0.12
        brow = {"calm": (0, 0), "smile": (6, 0.006), "worried": (-14, 0.012), "scared": (-18, 0.022), "tired": (4, -0.008),
                "shock": (0, 0.026), "hope": (-8, 0.014), "cry": (-20, 0.008), "angry": (16, -0.004)}.get(mood, (0, 0))
        for i, b in enumerate(self.brows):
            sx = 1 if i == 0 else -1
            b.rotation_euler = (0, R(brow[0] * sx), 0)
            b.location.z = 0.195 + brow[1]
        lid = {"tired": 0.55, "cry": 0.5, "smile": 0.25, "calm": 0.15}.get(mood, 0.05)
        for l in self.lids:
            l.scale.z = 1.0 if bl else max(0.01, lid)
            l.location.z = 0.148 + (0.0 if bl else 0.02 * (1 - lid))
        for e in self.eyes:
            e.rotation_euler = (R(look[1]), 0, R(look[0]))
        mw, mh = {"smile": (1.25, 0.32), "scared": (0.8, 0.9), "shock": (0.75, 1.1), "worried": (0.85, 0.3),
                  "cry": (1.0, 0.5), "hope": (1.05, 0.45), "tired": (0.9, 0.22)}.get(mood, (1.0, 0.25))
        if talking:
            o = 0.5 + 0.5 * noise.noise((t * 9.0, 1.3, 0.2))
            mh = mh + o * 0.9
        self.mouth.scale = (mw, 0.3, mh)

    def pose(self, name, t, **kw):
        """Procedural poses. t in seconds."""
        self.reset()
        self.blob.hide_render = name not in ("stand", "idle", "look", "back", "walk", "limp", "climbhill", "arms_up", "wave",
                                             "carry", "reach", "hug", "drink", "run", "look_up", "squeeze")
        J = self.J
        br = math.sin(t * 2.0) * 1.2
        self.rot("spine", x=br * 0.6)
        self.rot("neck", x=-br * 0.3)
        look = kw.get("look", 0)
        if name in ("stand", "idle", "look", "back"):
            sway = math.sin(t * 0.7) * 1.5
            self.rot("shL", x=3 + br, y=-6)
            self.rot("shR", x=3 + br, y=6)
            self.rot("elL", x=12)
            self.rot("elR", x=12)
            self.rot("spine", x=br * 0.6, y=sway * 0.5)
            hz = look
            if name == "look":
                hz = math.sin(t * 0.8) * 45
            self.rot("neck", x=-br * 0.3 + kw.get("tilt", 0), z=hz)
        elif name in ("walk", "limp", "climbhill"):
            spd = kw.get("speed", 1.0) * (0.75 if name == "limp" else 1.0)
            ph = t * 2 * math.pi * 0.9 * spd + kw.get("phase", 0)
            s = math.sin(ph)
            amp = 28 if name != "limp" else 18
            lean = 4 if name == "walk" else 12
            self.rot("hipL", x=-s * amp)
            self.rot("hipR", x=s * amp)
            self.rot("knL", x=max(0, math.sin(ph + 1.6)) * 40 + 5)
            self.rot("knR", x=max(0, math.sin(ph + 1.6 + math.pi)) * 40 + 5)
            self.rot("anL", x=-5)
            self.rot("anR", x=-5)
            self.rot("shL", x=s * amp * 0.8, y=-5)
            self.rot("shR", x=-s * amp * 0.8, y=5)
            self.rot("elL", x=20)
            self.rot("elR", x=20)
            self.rot("spine", x=lean, z=s * 4)
            self.rot("neck", x=-lean * 0.6, z=look)
            J["pelvis"].location.z = 0.95 - abs(math.cos(ph)) * 0.03 + 0.02
        elif name == "sit":   # sitting on a log / rock, knees up, hands on knees or towards fire
            J["pelvis"].location.z = kw.get("seat", 0.45)
            self.rot("hipL", x=-85, y=-6)
            self.rot("hipR", x=-85, y=6)
            self.rot("knL", x=95)
            self.rot("knR", x=95)
            self.rot("spine", x=18 + br * 0.6)
            self.rot("neck", x=-8, z=look)
            warm = kw.get("warm", True)
            self.rot("shL", x=-50 if warm else -20, y=-10)
            self.rot("shR", x=-50 if warm else -20, y=10)
            self.rot("elL", x=-55 if warm else -60)
            self.rot("elR", x=-55 if warm else -60)
        elif name == "ground":  # sitting on the ground, arms around knees
            J["pelvis"].location.z = 0.18
            self.rot("hipL", x=-110, y=-10)
            self.rot("hipR", x=-110, y=10)
            self.rot("knL", x=140)
            self.rot("knR", x=140)
            self.rot("spine", x=25 + br)
            self.rot("neck", x=10 + kw.get("tilt", 0), z=look)
            self.rot("shL", x=-60, y=-20)
            self.rot("shR", x=-60, y=20)
            self.rot("elL", x=-70, z=20)
            self.rot("elR", x=-70, z=-20)
        elif name == "kneel":  # kneeling, working with hands in front (fire, peeling)
            J["pelvis"].location.z = 0.5
            self.rot("hipL", x=-95)
            self.rot("hipR", x=-5)
            self.rot("knL", x=95)
            self.rot("knR", x=100)
            self.rot("anR", x=40)
            self.rot("spine", x=32 + br)
            self.rot("neck", x=20)
            k = math.sin(t * kw.get("work", 5.0))
            self.rot("shL", x=-55 + k * 6, y=-15)
            self.rot("shR", x=-50 - k * 10, y=15)
            self.rot("elL", x=-50)
            self.rot("elR", x=-45 + k * 12)
        elif name == "blow":
            J["pelvis"].location.z = 0.42
            self.rot("hipL", x=-100)
            self.rot("hipR", x=-100)
            self.rot("knL", x=140)
            self.rot("knR", x=140)
            self.rot("spine", x=55)
            self.rot("neck", x=10)
            self.rot("shL", x=-60, y=-25)
            self.rot("shR", x=-60, y=25)
            self.rot("elL", x=-60, z=20)
            self.rot("elR", x=-60, z=-20)
        elif name == "sleep":  # lying on side
            J["pelvis"].location.z = 0.2
            self.root.rotation_euler = (0, R(90), self.heading)
            self.rot("hipL", x=-40)
            self.rot("hipR", x=-30)
            self.rot("knL", x=60)
            self.rot("knR", x=55)
            self.rot("shL", x=-60)
            self.rot("shR", x=-70)
            self.rot("elL", x=-60)
            self.rot("elR", x=-60)
            self.rot("spine", x=10 + br * 0.4)
        elif name == "arms_up":
            k = smooth(t / 1.2) if kw.get("ramp", True) else 1
            self.rot("shL", x=-20 * k, y=-150 * k + math.sin(t * 3) * 6 * k)
            self.rot("shR", x=-20 * k, y=150 * k - math.sin(t * 3) * 6 * k)
            self.rot("elL", x=-15 * k)
            self.rot("elR", x=-15 * k)
            self.rot("spine", x=-4 * k + br * 0.6)
            self.rot("neck", x=-5)
        elif name == "wave":
            self.rot("shL", y=-160 + math.sin(t * 7) * 18)
            self.rot("shR", y=160 + math.sin(t * 7 + 1) * 18 if kw.get("both", True) else 6)
            self.rot("elL", x=-10)
            self.rot("elR", x=-10)
            self.rot("neck", x=-15)
            J["pelvis"].location.z = 0.95 + abs(math.sin(t * 3.5)) * 0.06
        elif name == "climb":
            ph = t * 2 * math.pi * 0.55
            s = math.sin(ph)
            self.rot("shL", x=-150 + s * 25)
            self.rot("shR", x=-150 - s * 25)
            self.rot("elL", x=-20 - max(0, s) * 50)
            self.rot("elR", x=-20 - max(0, -s) * 50)
            self.rot("hipL", x=-35 - max(0, -s) * 45)
            self.rot("hipR", x=-35 - max(0, s) * 45)
            self.rot("knL", x=45 + max(0, -s) * 50)
            self.rot("knR", x=45 + max(0, s) * 50)
            self.rot("neck", x=-20)
        elif name == "reach":   # picking berries / peeling bark: one hand reaching forward
            k = math.sin(t * 1.6)
            self.rot("spine", x=18 + br)
            self.rot("shR", x=-70 + k * 15, y=10)
            self.rot("elR", x=-30)
            self.rot("shL", x=-40, y=-10)
            self.rot("elL", x=-70)
            self.rot("neck", x=15, z=look)
        elif name == "carry":
            self.rot("shL", x=-45, y=-10)
            self.rot("shR", x=-45, y=10)
            self.rot("elL", x=-50, z=25)
            self.rot("elR", x=-50, z=-25)
        elif name == "crouch":  # searching in water / looking at ground
            J["pelvis"].location.z = 0.48
            self.rot("hipL", x=-110, y=-10)
            self.rot("hipR", x=-110, y=10)
            self.rot("knL", x=135)
            self.rot("knR", x=135)
            self.rot("spine", x=45 + br)
            self.rot("neck", x=20 + math.sin(t * 0.9) * 5, z=math.sin(t * 0.6) * 25)
            k = math.sin(t * 2.5)
            self.rot("shL", x=-60 + k * 15, y=-10)
            self.rot("shR", x=-60 - k * 15, y=10)
            self.rot("elL", x=-20)
            self.rot("elR", x=-20)
        elif name == "fall":
            k = smooth(t / 0.7)
            J["pelvis"].location.z = lerp(0.95, 0.42, k)
            self.rot("spine", x=lerp(0, 50, k))
            self.rot("hipL", x=lerp(0, -90, k))
            self.rot("hipR", x=lerp(0, -20, k))
            self.rot("knL", x=lerp(0, 100, k))
            self.rot("knR", x=lerp(0, 110, k))
            self.rot("shL", x=lerp(0, -80, k), y=-10)
            self.rot("shR", x=lerp(0, -80, k), y=10)
            self.rot("neck", x=lerp(0, -10, k))
        elif name == "read":    # sitting, holding a book
            J["pelvis"].location.z = kw.get("seat", 0.48)
            self.rot("hipL", x=-85, y=-6)
            self.rot("hipR", x=-85, y=6)
            self.rot("knL", x=92)
            self.rot("knR", x=92)
            self.rot("spine", x=14 + br * 0.5)
            self.rot("neck", x=24)
            self.rot("shL", x=-45, y=-12)
            self.rot("shR", x=-45, y=12)
            self.rot("elL", x=-75, z=25)
            self.rot("elR", x=-75, z=-25)
        elif name == "eat":
            J["pelvis"].location.z = kw.get("seat", 0.48)
            self.rot("hipL", x=-85, y=-6)
            self.rot("hipR", x=-85, y=6)
            self.rot("knL", x=92)
            self.rot("knR", x=92)
            self.rot("spine", x=10)
            k = 0.5 + 0.5 * math.sin(t * 2.2)
            self.rot("shR", x=-40 - 35 * k, y=10)
            self.rot("elR", x=-90 - 30 * k)
            self.rot("shL", x=-40, y=-10)
            self.rot("elL", x=-80, z=25)
        elif name == "hug":
            self.rot("shL", x=-75, y=-20, z=-20)
            self.rot("shR", x=-75, y=20, z=20)
            self.rot("elL", x=-30, z=-60)
            self.rot("elR", x=-30, z=60)
            self.rot("spine", x=6 + math.sin(t * 1.3) * 2)
            self.rot("neck", x=10, z=20)
        elif name == "hands_face":   # crying
            J["pelvis"].location.z = kw.get("seat", 0.5)
            self.rot("hipL", x=-85)
            self.rot("hipR", x=-85)
            self.rot("knL", x=92)
            self.rot("knR", x=92)
            self.rot("spine", x=30 + math.sin(t * 5) * 2)
            self.rot("neck", x=30)
            self.rot("shL", x=-95, y=-15)
            self.rot("shR", x=-95, y=15)
            self.rot("elL", x=-120, z=35)
            self.rot("elR", x=-120, z=-35)
        elif name == "kneel_cairn":
            J["pelvis"].location.z = 0.5
            self.rot("hipL", x=-95)
            self.rot("hipR", x=-5)
            self.rot("knL", x=95)
            self.rot("knR", x=100)
            self.rot("anR", x=40)
            self.rot("spine", x=12 + br)
            self.rot("neck", x=15)
            self.rot("shR", x=-80, y=10)
            self.rot("elR", x=-20)
            self.rot("shL", x=-10, y=-10)
        elif name == "drink":
            self.rot("shR", x=-80, y=20)
            self.rot("elR", x=-110)
            self.rot("neck", x=-20)
            self.rot("shL", x=0, y=-5)
        elif name == "crawl":   # on hands and knees
            ph = t * 2 * math.pi * 0.6 * kw.get("speed", 1.0)
            s_ = math.sin(ph)
            J["pelvis"].location.z = 0.5
            self.rot("spine", x=75 + br * 0.3)
            self.rot("neck", x=-58)
            self.rot("hipL", x=s_ * 12)
            self.rot("hipR", x=-s_ * 12)
            self.rot("knL", x=92)
            self.rot("knR", x=92)
            self.rot("anL", x=30)
            self.rot("anR", x=30)
            self.rot("shL", x=-75 - s_ * 12, y=-6)
            self.rot("shR", x=-75 + s_ * 12, y=6)
            self.rot("elL", x=-4)
            self.rot("elR", x=-4)
        elif name == "prone":   # lying face down, sliding forward (the Throat)
            self.root.rotation_euler = (R(90), 0, self.heading)
            J["pelvis"].location = (0, 0.13, 0.95)
            k = math.sin(t * 2.2)
            self.rot("neck", x=-35)
            self.rot("hipL", x=k * 8)
            self.rot("hipR", x=-k * 8)
            self.rot("knL", x=10 + max(0, k) * 30)
            self.rot("knR", x=10 + max(0, -k) * 30)
            self.rot("shL", x=-165 + k * 12, y=-12)
            self.rot("shR", x=-165 - k * 12, y=12)
            self.rot("elL", x=-25)
            self.rot("elR", x=-25)
        elif name == "squeeze":  # sideways in a crack, arms reaching ahead
            k = math.sin(t * 1.3) * kw.get("effort", 1.0)
            self.rot("spine", x=5, z=8 * k)
            self.rot("neck", x=-5, z=-80)
            self.rot("shL", y=-80 - k * 10)
            self.rot("elL", x=-10)
            self.rot("shR", x=10, y=20)
            self.rot("elR", x=-20)
            self.rot("hipL", y=-12 - k * 4)
            self.rot("hipR", y=8)
        elif name == "look_up":
            self.rot("shL", x=3 + br, y=-8)
            self.rot("shR", x=3 + br, y=8)
            self.rot("elL", x=14)
            self.rot("elR", x=14)
            self.rot("spine", x=-8)
            self.rot("neck", x=-45 + math.sin(t * 0.5) * 4)
        elif name == "lie":    # lying on back
            J["pelvis"].location = (0, -0.13, 0.95)
            self.root.rotation_euler = (R(-90), 0, self.heading)
            self.rot("spine", x=br * 0.3)
            self.rot("neck", x=-10, z=kw.get("look", 0))
            self.rot("hipL", x=-6)
            self.rot("hipR", x=-14)
            self.rot("knL", x=10)
            self.rot("knR", x=25)
            self.rot("shL", y=-20)
            self.rot("shR", y=20)
            self.rot("elL", x=-30)
            self.rot("elR", x=-30)
        elif name == "bang":   # kneeling, hitting the wall with a stone
            J["pelvis"].location.z = 0.5
            self.rot("hipL", x=-95)
            self.rot("hipR", x=-5)
            self.rot("knL", x=95)
            self.rot("knR", x=100)
            self.rot("anR", x=40)
            self.rot("spine", x=10 + br)
            k = max(0, math.sin(t * 2 * math.pi * 1.1)) ** 3
            self.rot("shR", x=-110 + k * 40, y=12)
            self.rot("elR", x=-40 + k * 30)
            self.rot("shL", x=-30, y=-10)
            self.rot("elL", x=-50)
        elif name == "run":
            ph = t * 2 * math.pi * 1.5
            s_ = math.sin(ph)
            self.rot("hipL", x=-s_ * 40)
            self.rot("hipR", x=s_ * 40)
            self.rot("knL", x=max(0, math.sin(ph + 1.6)) * 70 + 10)
            self.rot("knR", x=max(0, math.sin(ph + 1.6 + math.pi)) * 70 + 10)
            self.rot("shL", x=s_ * 45, y=-8)
            self.rot("shR", x=-s_ * 45, y=8)
            self.rot("elL", x=-70)
            self.rot("elR", x=-70)
            self.rot("spine", x=14, z=s_ * 5)
            self.rot("neck", x=-10)
            J["pelvis"].location.z = 0.95 - abs(math.cos(ph)) * 0.06 + 0.03
        elif name == "huddle":   # sitting on the ground, arms around knees, shivering
            J["pelvis"].location.z = 0.18
            sh = math.sin(t * 31) * kw.get("shiver", 1.5)
            self.rot("hipL", x=-110, y=-10)
            self.rot("hipR", x=-110, y=10)
            self.rot("knL", x=140)
            self.rot("knR", x=140)
            self.rot("spine", x=30 + br + sh * 0.5, z=sh)
            self.rot("neck", x=15, z=look)
            self.rot("shL", x=-60, y=-20)
            self.rot("shR", x=-60, y=20)
            self.rot("elL", x=-70, z=20)
            self.rot("elR", x=-70, z=-20)
        elif name == "pilot":   # sitting in cockpit, hands on yoke
            J["pelvis"].location.z = 0.5
            self.rot("hipL", x=-80)
            self.rot("hipR", x=-80)
            self.rot("knL", x=80)
            self.rot("knR", x=80)
            self.rot("spine", x=-4 + br)
            self.rot("shL", x=-55 + math.sin(t * 0.7) * 3, y=-10)
            self.rot("shR", x=-55 - math.sin(t * 0.7) * 3, y=10)
            self.rot("elL", x=-40)
            self.rot("elR", x=-40)
            self.rot("neck", z=look)


# ------------------------------------------------------------------ bear
class Bear:
    def __init__(self, loc=(0, 0, 0), heading=0.0):
        fur = mat("fur", (0.06, 0.03, 0.014), rough=0.9, noise_amt=0.6, noise_scale=30, bump=0.6)
        dark = mat("fur_dark", (0.02, 0.012, 0.008), rough=0.9, noise_amt=0.5, noise_scale=30, bump=0.5)
        self.root = empty(loc, name="bear")
        self.root.rotation_euler = (0, 0, heading)
        self.heading = heading
        self.hipj = empty((0, 0.55, 0.85), self.root, "bhip")       # rear pivot (stand-up axis)
        body = empty((0, -0.55, 0.15), self.hipj, "bbody")
        self.body = body
        sphere((0, 0.1, 0.0), 0.55, (0.95, 1.6, 0.85), fur, parent=body, name="btorso")
        sphere((0, -0.35, 0.22), 0.45, (1.0, 1.0, 0.85), fur, parent=body, name="hump")
        self.neck = empty((0, -0.75, 0.15), body, "bneck")
        sphere((0, -0.22, 0.0), 0.28, (1.0, 1.1, 0.95), fur, parent=self.neck, name="bhead")
        sphere((0, -0.48, -0.06), 0.13, (1.0, 1.4, 0.85), mat("snout", (0.25, 0.17, 0.11), rough=0.9, noise_amt=0.3, noise_scale=30), parent=self.neck, name="snout")
        sphere((0, -0.66, -0.03), 0.045, (1.3, 0.8, 0.9), mat("bnose", (0.02, 0.02, 0.02), rough=0.25), parent=self.neck, name="bnose")
        for sx in (1, -1):
            sphere((0.18 * sx, -0.12, 0.22), 0.08, (1, 0.6, 1), dark, parent=self.neck, name="bear_ear")
            self.eye = sphere((0.11 * sx, -0.42, 0.08), 0.025, (1, 1, 1), mat("beye", (0.01, 0.01, 0.01), rough=0.1, emit=(0.9, 0.5, 0.1), emit_strength=0.0), parent=self.neck, name="beye")
        self.legs = {}
        for name, (x, y) in {"FL": (0.32, -0.55), "FR": (-0.32, -0.55), "BL": (0.33, 0.55), "BR": (-0.33, 0.55)}.items():
            par = body if name[0] == "F" else self.hipj
            yy = y if name[0] == "F" else 0.0
            j = empty((x, yy, -0.05 if name[0] == "F" else 0.0), par, "bleg" + name)
            sphere((0, 0, -0.32), 0.16, (1, 1.1, 2.4), fur, parent=j, name="bleg")
            sphere((0, -0.06, -0.72), 0.15, (1, 1.4, 0.6), dark, parent=j, name="bpaw")
            self.legs[name] = j
        sphere((0, 0.42, 0.05), 0.12, (1, 1, 1), fur, parent=self.hipj, name="btail")

    def pose(self, name, t, stand=0.0):
        """stand: 0 all fours .. 1 upright on hind legs."""
        s = smooth(stand)
        self.hipj.rotation_euler = (R(-75 * s), 0, 0)
        self.hipj.location.z = 0.85 + 0.15 * s
        for k in ("BL", "BR"):
            self.legs[k].rotation_euler = (R(75 * s), 0, 0)
        if name == "walk":
            ph = t * 2 * math.pi * 0.7
            for k, off in (("FL", 0), ("BR", 0), ("FR", math.pi), ("BL", math.pi)):
                self.legs[k].rotation_euler = (R(math.sin(ph + off) * 22), 0, 0)
            self.body.rotation_euler = (0, R(math.sin(ph) * 3), 0)
            self.neck.rotation_euler = (R(8 + math.sin(ph * 2) * 3), 0, R(math.sin(ph) * 6))
        elif name == "sniff":
            self.neck.rotation_euler = (R(-15 * s + math.sin(t * 6) * 4), 0, R(math.sin(t * 0.9) * 20))
            for k in ("FL", "FR"):
                self.legs[k].rotation_euler = (R(-40 * s + math.sin(t * 2 + (k == "FL")) * 8 * s), 0, R(15 * s * (1 if k == "FL" else -1)))
        else:
            self.neck.rotation_euler = (R(math.sin(t * 0.8) * 4), 0, R(math.sin(t * 0.5) * 8))
