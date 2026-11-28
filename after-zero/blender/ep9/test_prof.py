import sys, os, time, math, bpy
sys.path.insert(0, os.path.dirname(__file__))
import core as C
from chars import Character
mode=sys.argv[-1]
sc=C.reset()
C.RES=(640,360); sc.render.resolution_x=640; sc.render.resolution_y=360
ter=C.Terrain(seed=3, amp=4)
gm=C.ground_material("forest", 1.0)
ter.mesh(160,120,(0,20),gm,uv_tile=3)
if mode!="notrees":
    C.forest(ter, 5, (-25,25,-5,45), n_near=45, far_area=(-80,80,-5,120), n_far=200, avoid=[(0,0,3),(0,8,3)], ferns=80, rocks=8, saplings=10)
C.world("day")
n=Character("noah",(0,2,ter.h(0,2)),heading=math.radians(180)); n.pose("walk",0.3)
cam=C.camera(32); cam.location=(1.2,-2.5,ter.h(0,0)+1.5); C.look_at(cam,(0,3,ter.h(0,3)+1.1))
if mode=="noshadow": sc.eevee.use_shadows=False
if mode=="nocomp": sc.render.use_compositing=False
if mode=="opaque":
    for m in bpy.data.materials:
        m.surface_render_method="DITHERED"
        if hasattr(m,"use_transparent_shadow"): m.use_transparent_shadow=False
if mode=="lowshadow" and not C.LEGACY:
    sc.eevee.shadow_resolution_scale=0.25
    for l in bpy.data.lights: l.use_shadow_jitter=False
if mode=="s1": sc.eevee.taa_render_samples=1
sc.render.filepath="/tmp/claude-0/-home-user-A/0d951c5f-482f-51c4-95e9-5f528ef5c551/scratchpad/prof.jpg"
bpy.ops.render.render(write_still=True)
t=time.time(); bpy.ops.render.render(write_still=True); print("RENDER",mode,round(time.time()-t,1))
