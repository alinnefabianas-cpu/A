import sys, os, time, math
sys.path.insert(0, os.path.dirname(__file__))
import core as C
from chars import Character
t0=time.time()
sc=C.reset()
ter=C.Terrain(seed=3, amp=4)
gm=C.ground_material("forest", 1.0)
ter.mesh(160,120,(0,20),gm,uv_tile=3)
C.forest(ter, 5, (-25,25,-5,45), n_near=45, far_area=(-80,80,-5,120), n_far=200, avoid=[(0,0,3),(0,8,3)], ferns=80, rocks=8, saplings=10)
C.world(sys.argv[-1])
n=Character("noah",(0,2,ter.h(0,2)),heading=math.radians(180))
n.pose("walk",0.3); n.face(0.3,"calm")
cam=C.camera(32)
cam.location=(1.2,-2.5,ter.h(0,0)+1.5); C.look_at(cam,(0,3,ter.h(0,3)+1.1))
print("BUILD",round(time.time()-t0,1))
sc.render.filepath=f"/tmp/claude-0/-home-user-A/0d951c5f-482f-51c4-95e9-5f528ef5c551/scratchpad/tf_{sys.argv[-1]}.jpg"
for k in range(2):
    t=time.time(); import bpy; bpy.ops.render.render(write_still=True); print("RENDER",round(time.time()-t,1))
