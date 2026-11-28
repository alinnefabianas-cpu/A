import bpy, sys, time, os
A=os.path.abspath("assets3d")
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def append(blend):
    with bpy.data.libraries.load(blend) as (src,dst): dst.objects=src.objects
    out=[]
    for o in dst.objects:
        if o: sc.collection.objects.link(o); out.append(o)
    return out
for i,(x,y) in enumerate([(-6,10),(5,14),(-12,22),(10,25),(0,30),(-3,18)]):
    for o in append(f"{A}/pine_tree_01/pine_tree_01_1k.blend" if i%2 else f"{A}/fir_tree_01/fir_tree_01_1k.blend"):
        if o.parent is None: o.location=(x,y,0)
for o in append(f"{A}/stone_fire_pit/stone_fire_pit_1k.blend"):
    if o.parent is None: o.location=(0,4,0)
bpy.ops.mesh.primitive_plane_add(size=200)
w=bpy.data.worlds.new("w");sc.world=w;w.use_nodes=True
nt=w.node_tree;env=nt.nodes.new("ShaderNodeTexEnvironment");env.image=bpy.data.images.load(f"{A}/forest_slope/forest_slope_1k.hdr")
nt.links.new(env.outputs[0],nt.nodes["Background"].inputs[0])
cam=bpy.data.objects.new("cam",bpy.data.cameras.new("cam"));sc.collection.objects.link(cam);sc.camera=cam
cam.location=(0,-3,1.7);cam.rotation_euler=(1.5,0,0)
sc.render.engine=sys.argv[-1]
sc.render.resolution_x=1920;sc.render.resolution_y=1080
if sc.render.engine=="CYCLES": sc.cycles.samples=16; sc.cycles.use_denoising=True
else: sc.eevee.taa_render_samples=16
sc.render.filepath="/tmp/claude-0/-home-user-A/0d951c5f-482f-51c4-95e9-5f528ef5c551/scratchpad/bt_"+sc.render.engine+".png"
for k in range(2):
    t=time.time();bpy.ops.render.render(write_still=True);print("RENDER",sc.render.engine,k,round(time.time()-t,2))
