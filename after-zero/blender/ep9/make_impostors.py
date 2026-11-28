"""Render side views of the Poly Haven firs (RGBA) to use as billboard impostors for distant forest."""
import sys, os, math, bpy
sys.path.insert(0, os.path.dirname(__file__))
import core as C
OUT = os.path.join(C.ROOT, "blender", "ep9", "tex")
for (a, o) in C.TREES:
    sc = C.reset()
    p = C.inst(a, o, (0, 0, 0))
    vs = [v.co for v in p.data.vertices]
    w = max(max(v.x for v in vs) - min(v.x for v in vs), max(v.y for v in vs) - min(v.y for v in vs)); h = max(v.z for v in vs)
    cam = C.camera()
    cam.data.type = "ORTHO"
    cam.data.ortho_scale = h * 1.02
    cam.location = (0, -50, h / 2)
    cam.rotation_euler = (math.radians(90), 0, 0)
    sc.render.resolution_x = int(1024 * w / h * 1.02) // 2 * 2
    sc.render.resolution_y = 1024
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = "PNG"
    sc.render.image_settings.color_mode = "RGBA"
    w_ = bpy.data.worlds.new("w"); sc.world = w_; w_.use_nodes = True
    w_.node_tree.nodes["Background"].inputs[0].default_value = (0.55, 0.62, 0.7, 1)
    w_.node_tree.nodes["Background"].inputs[1].default_value = 0.8
    ld = bpy.data.lights.new("s", "SUN"); ld.energy = 2.2
    so = bpy.data.objects.new("s", ld); so.rotation_euler = (math.radians(50), 0, math.radians(30)); C.link(so)
    sc.eevee.taa_render_samples = 16
    sc.render.filepath = os.path.join(OUT, f"imp_{o}.png")
    bpy.ops.render.render(write_still=True)
    print("IMP", o, w, h, flush=True)
