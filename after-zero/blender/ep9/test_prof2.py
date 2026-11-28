import sys, os, time, math, bpy
sys.path.insert(0, os.path.dirname(__file__))
import core as C
from chars import Character
near_ratio=float(sys.argv[-3]); samples=int(sys.argv[-2]); ground=sys.argv[-1]
sc=C.reset()
sc.eevee.taa_render_samples=samples
ter=C.Terrain(seed=3, amp=4)
m=C.ph_material(ground).copy(); C.set_uv_scale(m,1.0)
ter.mesh(160,120,(0,20),m,uv_tile=3)
if near_ratio<1:
    C.TREES=[C.decimated(a,o,near_ratio) for (a,o) in C.TREES]
    import core
    _orig=core.inst
    def inst2(a,o,*args,**kw):
        if isinstance(a,tuple): return core.inst_key(a,*args[:3]) if False else None
        return _orig(a,o,*args,**kw)
# custom forest with keys
r=C.rng(5)
keys=C.TREES if near_ratio<1 else None
for (x,y) in C.scatter_points(r,45,(-25,25,-5,45),[(0,0,3),(0,8,3)],3.2):
    if keys: C.inst_key(r.choice(keys),(x,y,ter.h(x,y)-0.15),r.uniform(0,6.28),r.uniform(.75,1.15))
    else: a,o=r.choice(C.TREES); C.inst(a,o,(x,y,ter.h(x,y)-0.15),r.uniform(0,6.28),r.uniform(.75,1.15))
far=[C.decimated(a,o,0.04) for (a,o) in [("fir_tree_01","fir_tree_01_a_LOD2"),("fir_tree_01","fir_tree_01_b_LOD2"),("fir_tree_01","fir_tree_01_c_LOD2")]]
for (x,y) in C.scatter_points(r,250,(-90,90,-5,130),[(0,20,32)],4):
    o=C.inst_key(r.choice(far),(x,y,ter.h(x,y)-0.2),r.uniform(0,6.28),r.uniform(.8,1.2)); o.visible_shadow=False
C.forest(ter, 6, (-25,25,-5,45), n_near=0, ferns=160, rocks=8, saplings=10, grass=150, avoid=[(0,0,2)])
C.world("day")
if C.LEGACY:
    for l in bpy.data.lights:
        if l.type=="SUN": l.shadow_cascade_count=2; l.shadow_cascade_max_distance=45
n=Character("noah",(0,2,ter.h(0,2)),heading=0); n.pose("walk",0.3); n.face(0.3)
cam=C.camera(32); cam.location=(1.6,-3.2,ter.h(0,0)+1.6); C.look_at(cam,(0,3,ter.h(0,3)+1.0))
sc.render.filepath=f"/tmp/claude-0/-home-user-A/0d951c5f-482f-51c4-95e9-5f528ef5c551/scratchpad/prof2_{ground}.jpg"
bpy.ops.render.render(write_still=True)
t=time.time(); bpy.ops.render.render(write_still=True); print("RENDER",sys.argv[-3:],round(time.time()-t,1))
def T(label):
    t=time.time(); bpy.ops.render.render(write_still=False); print("RENDER",label,round(time.time()-t,1),flush=True)
sc.render.use_compositing=False; T("nocomp")
sc.eevee.use_gtao=False; T("nogtao")
for l in bpy.data.lights: l.use_shadow=False
T("noshadow")
for o in bpy.data.objects:
    if o.name.startswith(("fern","grass")): o.hide_render=True
T("noferns")
sc.eevee.taa_render_samples=1; T("s1")
