"""Render ep9 thumbnail stills (all collections, single image).
usage: blender -b --python thumb.py -- <outdir>"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
import bpy
import core as C
import shots as S
OUT = sys.argv[sys.argv.index("--") + 1]
os.makedirs(OUT, exist_ok=True)


def still(name, shot, t, cam=None):
    if shot.anims:
        shot.update(t, shot.T)
    if cam:
        shot.cam(*cam)
    sc = bpy.context.scene
    for c in (C.coll("env"), C.coll("anim")):
        c.hide_render = False
    sc.render.resolution_x, sc.render.resolution_y = 2560, 1440
    sc.render.resolution_percentage = 100
    sc.eevee.taa_render_samples = 32
    if C.LEGACY:
        sc.eevee.use_soft_shadows = True
        sc.eevee.use_ssr = bool(shot.ssr)
        sc.eevee.shadow_cascade_size = "4096"
    sc.render.film_transparent = False
    sc.render.use_compositing = True
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 95
    sc.render.filepath = os.path.join(OUT, name + ".jpg")
    bpy.ops.render.render(write_still=True)
    print("THUMB", name, flush=True)


which = sys.argv[sys.argv.index("--") + 2:] or ["signal", "bear"]
if "signal" in which:
    C.reset()
    s = S.SHOTS["signal"]({"phase": "smoke"}, 30.0, 98, None)
    s.build()
    ter = bpy.data.objects["terrain"]
    still("signal", s, 25.0)
if "bear" in which:
    C.reset()
    s = S.SHOTS["bear"]({"phase": "face", "noah": True}, 10.0, 64, None)
    s.build()
    still("bear", s, 3.0, cam=((-2.6, -2.4, 0.55), (1.6, 4.5, 1.15), 32))
