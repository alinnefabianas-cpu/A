"""Render episode-11 shots: background plate (once, high quality) + animated layer (per frame, transparent).

usage: blender -b --python render.py -- <timeline.json> <outdir> <first> <last> [--preview]
"""
import sys, os, json, time, math, shutil
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "ep9"))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "ep10"))
sys.path.insert(0, os.path.dirname(__file__))
import bpy
import core as C
import shots11 as S

argv = sys.argv[sys.argv.index("--") + 1:]
tl = json.load(open(argv[0]))
OUT = argv[1]
first, last = int(argv[2]), int(argv[3])
PREVIEW = "--preview" in argv
ONLY_BG = "--bg" in argv
BG_RES = (2400, 1350)
BG_S = 6 if PREVIEW else 16
LAYER_S = 4 if PREVIEW else 6


def has_objects(c):
    return any(True for _ in c.all_objects)


def render_one(i, shot_d):
    vis, p = shot_d["visual"], shot_d["p"]
    T = shot_d["dur"] / tl["fps"]
    d = os.path.join(OUT, f"shot_{i:03d}")
    if os.path.exists(os.path.join(d, "meta.json")) and not PREVIEW:
        print("skip", i, flush=True)
        return
    os.makedirs(d, exist_ok=True)
    lock = os.path.join(d, "lock")
    if os.path.exists(lock) and not PREVIEW:
        print("locked", i, flush=True)
        return
    open(lock, "w").write(str(os.getpid()))
    t0 = time.time()
    sc = C.reset()
    cls = S.SHOTS[vis]
    shot = cls(p, T, i, shot_d.get("talk"))
    shot.build()
    env, anim = C.coll("env"), C.coll("anim")
    cache = os.path.join(OUT, "chapter_bg.jpg")
    # ---------------- background plate
    anim.hide_render = True
    sc.render.resolution_x, sc.render.resolution_y = BG_RES
    sc.render.resolution_percentage = 100 if not PREVIEW else 50
    sc.eevee.taa_render_samples = BG_S
    if C.LEGACY:
        sc.eevee.use_soft_shadows = True
        sc.eevee.use_ssr = bool(shot.ssr)
        sc.eevee.shadow_cascade_size = "4096" if not PREVIEW else "2048"
        for l in bpy.data.lights:
            if l.type == "SUN":
                l.shadow_cascade_count = 3
                l.shadow_cascade_max_distance = 120
                l.shadow_cascade_fade = 0.2
    sc.render.film_transparent = False
    sc.render.use_compositing = True
    sc.render.image_settings.file_format = "JPEG"
    sc.render.image_settings.quality = 95
    if shot.anims:
        shot.update(0.0, T)
    if vis == "chapter" and os.path.exists(cache):
        shutil.copy(cache, os.path.join(d, "bg.jpg"))
    else:
        sc.render.filepath = os.path.join(d, "bg.jpg")
        bpy.ops.render.render(write_still=True)
        if vis == "chapter":
            shutil.copy(os.path.join(d, "bg.jpg"), cache)
    tb = time.time() - t0
    # ---------------- animated layer
    n = 0
    if shot.anims and has_objects(anim) and not ONLY_BG:
        anim.hide_render = False
        if getattr(shot, "holdout", False):
            env.hide_render = False
            bpy.context.view_layer.layer_collection.children[env.name].holdout = True
        else:
            env.hide_render = True
        sc.render.film_transparent = True
        sc.render.use_compositing = False
        sc.render.resolution_percentage = 70 if not PREVIEW else 40
        sc.eevee.taa_render_samples = LAYER_S
        if C.LEGACY:
            sc.eevee.use_soft_shadows = False
            sc.eevee.use_ssr = False
        sc.render.image_settings.file_format = "PNG"
        sc.render.image_settings.color_mode = "RGBA"
        sc.render.image_settings.compression = 15
        n = max(1, int(math.ceil(T * C.RFPS)))
        if PREVIEW:
            n = min(n, 3)
        ld = os.path.join(d, "layer")
        os.makedirs(ld, exist_ok=True)
        for k in range(n):
            t = k / C.RFPS
            shot.update(t, T)
            sc.render.filepath = os.path.join(ld, f"{k:04d}.png")
            bpy.ops.render.render(write_still=True)
    meta = {"visual": vis, "p": p, "move": list(shot.move), "flicker": shot.flicker, "layer_frames": n, "rfps": C.RFPS,
            "dur": shot_d["dur"], "fx": getattr(shot, "fx", {}), "bg_time": round(tb, 1), "total_time": round(time.time() - t0, 1)}
    json.dump(meta, open(os.path.join(d, "meta.json"), "w"))
    print(f"SHOT {i:03d} {vis:10s} bg {tb:6.1f}s layer {n:4d} fr total {time.time()-t0:7.1f}s", flush=True)


for i in range(first, min(last, len(tl["shots"]) - 1) + 1):
    try:
        render_one(i, tl["shots"][i])
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"FAIL {i:03d} {tl['shots'][i]['visual']}: {e}", flush=True)
