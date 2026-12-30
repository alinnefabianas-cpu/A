# Cena 3D do Short "Rip current" (Blender 5.x como módulo Python).
# Praia com mar (Ocean modifier), faixas de espuma com um "buraco" (a corrente de retorno), pedras, árvores e céu HDRI
# do Poly Haven (CC0).
# Uso:
#   python blender/scripts/beach_scene.py <SHOT> preview <saida.png>
#   python blender/scripts/beach_scene.py <SHOT> full <pasta_saida>
# Shots: A da areia olhando o mar, B na água sendo levado para longe da praia, C aérea, D nadando paralelo à praia
import bpy, sys, math, random, pathlib
from mathutils import Vector

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'polyhaven'
SHOT, MODO, SAIDA = sys.argv[-3], sys.argv[-2], sys.argv[-1]
FRAMES = {'A': 75, 'B': 75, 'C': 60, 'D': 60}
RIP = 7.0  # meia-largura do canal da corrente (m), centrado em x=0

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 15
sc.frame_start, sc.frame_end = 1, FRAMES[SHOT]
random.seed(3)


def fcurves(o, dado=None):
    ad = (dado or o).animation_data
    act = ad.action
    if hasattr(act, 'fcurves'):
        return list(act.fcurves)
    from bpy_extras import anim_utils
    cb = anim_utils.action_get_channelbag_for_slot(act, ad.action_slot)
    return list(cb.fcurves) if cb else []


def linear(o):
    for fc in fcurves(o):
        for k in fc.keyframe_points: k.interpolation = 'LINEAR'


def mat_pbr(nome, pasta, tint=None):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    def img(arquivo, cor=True):
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(str(RAIZ / 'textures' / pasta / arquivo))
        if not cor: n.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(tc.outputs['UV'], n.inputs['Vector']); return n
    d = img('diff.jpg'); cor = d.outputs['Color']
    if tint:
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
        nt.links.new(cor, mx.inputs['A']); mx.inputs['B'].default_value = (*tint, 1); cor = mx.outputs['Result']
    nt.links.new(cor, bsdf.inputs['Base Color'])
    r = img('rough.jpg', False); nt.links.new(r.outputs['Color'], bsdf.inputs['Roughness'])
    n = img('nor.jpg', False); nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    return m


def plano(nome, sx, sy, loc, mat, uv=1.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = nome; o.scale = (sx, sy, 1)
    bpy.ops.object.transform_apply(scale=True)
    for loop in o.data.uv_layers.active.data:
        loop.uv = (loop.uv[0] * sx * uv, loop.uv[1] * sy * uv)
    o.data.materials.append(mat); return o


def importar_colecao(aid):
    antes = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(RAIZ / 'models' / aid / f'{aid}_1k.gltf'))
    novos = [o for o in bpy.data.objects if o not in antes]
    col = bpy.data.collections.new(aid)
    for o in novos:
        for c in list(o.users_collection): c.objects.unlink(o)
        col.objects.link(o)
    return col


def instanciar(col, loc, rot_z=0.0, escala=1.0):
    e = bpy.data.objects.new(col.name + '_i', None); e.instance_type = 'COLLECTION'; e.instance_collection = col
    e.location = loc; e.rotation_euler = (0, 0, rot_z); e.scale = (escala,) * 3
    sc.collection.objects.link(e); return e


def mundo(hdri, forca=1.0, rot=0.0):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value = (0, 0, rot)
    env = nt.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(str(RAIZ / 'hdri' / f'{hdri}_2k.hdr'))
    nt.links.new(tc.outputs['Generated'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], env.inputs['Vector'])
    bg = nt.nodes['Background']; bg.inputs['Strength'].default_value = forca; nt.links.new(env.outputs['Color'], bg.inputs['Color'])


def camera(de, para, alvo_de, alvo_para, lente=26, balanco=0.0):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.lens = lente; cam.data.clip_end = 3000
    sc.collection.objects.link(cam); sc.camera = cam
    alvo = bpy.data.objects.new('alvo', None); sc.collection.objects.link(alvo)
    tr = cam.constraints.new('TRACK_TO'); tr.target = alvo; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
    n = sc.frame_end
    for f in range(1, n + 1, 3 if balanco else n - 1):
        t = (f - 1) / (n - 1)
        p = Vector(de).lerp(Vector(para), t); a = Vector(alvo_de).lerp(Vector(alvo_para), t)
        if balanco:  # balanço de quem está boiando
            p.z += math.sin(f / 4.0) * balanco; p.x += math.sin(f / 7.0) * balanco * 0.6
            a.z += math.sin(f / 4.0 + 0.8) * balanco * 1.5
        cam.location = p; cam.keyframe_insert('location', frame=f)
        alvo.location = a; alvo.keyframe_insert('location', frame=f)
    if not balanco:
        for o in (cam, alvo):
            for fc in fcurves(o):
                for k in fc.keyframe_points: k.interpolation = 'BEZIER'; k.easing = 'EASE_IN_OUT'
    return cam


# ---------- areia (um plano inclinado que entra no mar) ----------
areia = mat_pbr('areia', 'coast_sand_01', tint=(1.05, 0.98, 0.85))
plano('areia', 600, 100, (0, -40, 0.55), areia, uv=0.25, rot=(math.radians(-0.8), 0, 0))

# ---------- mar (Ocean modifier) ----------
bpy.ops.mesh.primitive_plane_add(size=2, location=(0, 0, 0))
mar = bpy.context.object; mar.name = 'mar'
oc = mar.modifiers.new('ocean', 'OCEAN')
oc.geometry_mode = 'GENERATE'; oc.resolution = 8; oc.spatial_size = 30; oc.repeat_x = 20; oc.repeat_y = 16
oc.wave_scale = 0.5; oc.choppiness = 1.4; oc.wind_velocity = 9; oc.wave_alignment = 0.5; oc.wave_direction = math.radians(-90)
oc.time = 1.0; oc.keyframe_insert('time', frame=1)
oc.time = 1.0 + FRAMES[SHOT] / 15.0; oc.keyframe_insert('time', frame=FRAMES[SHOT])
for fc in fcurves(mar):
    for k in fc.keyframe_points: k.interpolation = 'LINEAR'
mar.location = (-285, 19, -0.05)  # o Ocean gera a malha a partir do canto (-15, -15)
bpy.ops.object.shade_smooth()

agua = bpy.data.materials.new('agua'); agua.use_nodes = True
nt = agua.node_tree; b = nt.nodes['Principled BSDF']
b.inputs['IOR'].default_value = 1.33; b.inputs['Specular IOR Level'].default_value = 0.5
geo = nt.nodes.new('ShaderNodeNewGeometry'); sw = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(geo.outputs['Position'], sw.inputs['Vector'])
def faixa(entrada, de, ate):  # 0 em "de", 1 em "ate" (clamp)
    r = nt.nodes.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = de; r.inputs['From Max'].default_value = ate
    nt.links.new(entrada, r.inputs['Value']); return r.outputs['Result']
def mult(a, bb):
    m = nt.nodes.new('ShaderNodeMath'); m.operation = 'MULTIPLY'; nt.links.new(a, m.inputs[0])
    if isinstance(bb, float): m.inputs[1].default_value = bb
    else: nt.links.new(bb, m.inputs[1])
    return m.outputs['Value']
# cor: turquesa no raso, azul profundo longe
rmp = nt.nodes.new('ShaderNodeValToRGB')
rmp.color_ramp.elements[0].color = (0.03, 0.26, 0.28, 1); rmp.color_ramp.elements[1].color = (0.01, 0.08, 0.16, 1)
nt.links.new(faixa(sw.outputs['Y'], 2, 70), rmp.inputs['Fac'])
absx = nt.nodes.new('ShaderNodeMath'); absx.operation = 'ABSOLUTE'; nt.links.new(sw.outputs['X'], absx.inputs[0])
canal = mult(faixa(absx.outputs['Value'], RIP, RIP - 2.5), faixa(sw.outputs['Y'], 45, 30))  # 1 dentro do canal da corrente
cor_canal = nt.nodes.new('ShaderNodeMix'); cor_canal.data_type = 'RGBA'
nt.links.new(mult(canal, 0.45), cor_canal.inputs['Factor']); nt.links.new(rmp.outputs['Color'], cor_canal.inputs['A'])
cor_canal.inputs['B'].default_value = (0.03, 0.1, 0.12, 1)
# espuma das ondas quebrando: faixas paralelas à praia que andam para a areia, só no raso e FORA do canal
onda = nt.nodes.new('ShaderNodeTexWave'); onda.wave_type = 'BANDS'; onda.bands_direction = 'Y'
onda.inputs['Scale'].default_value = 0.11; onda.inputs['Distortion'].default_value = 4; onda.inputs['Detail'].default_value = 3
onda.inputs['Phase Offset'].default_value = 0.0; onda.inputs['Phase Offset'].keyframe_insert('default_value', frame=1)
onda.inputs['Phase Offset'].default_value = 0.9 * FRAMES[SHOT] / 15.0; onda.inputs['Phase Offset'].keyframe_insert('default_value', frame=FRAMES[SHOT])
for fc in agua.node_tree.animation_data.action.fcurves if hasattr(agua.node_tree.animation_data.action, 'fcurves') else fcurves(agua, agua.node_tree):
    for k in fc.keyframe_points: k.interpolation = 'LINEAR'
nt.links.new(geo.outputs['Position'], onda.inputs['Vector'])
crista = nt.nodes.new('ShaderNodeValToRGB'); crista.color_ramp.elements[0].position = 0.72; crista.color_ramp.elements[1].position = 0.9
nt.links.new(onda.outputs['Fac'], crista.inputs['Fac'])
nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.6; nz.inputs['Detail'].default_value = 10
nt.links.new(geo.outputs['Position'], nz.inputs['Vector'])
nzr = nt.nodes.new('ShaderNodeValToRGB'); nzr.color_ramp.elements[0].position = 0.4; nzr.color_ramp.elements[1].position = 0.6
nt.links.new(nz.outputs['Fac'], nzr.inputs['Fac'])
fora = nt.nodes.new('ShaderNodeMath'); fora.operation = 'SUBTRACT'; fora.inputs[0].default_value = 1.0; nt.links.new(canal, fora.inputs[1])
esp = mult(mult(mult(crista.outputs['Color'], nzr.outputs['Color']), faixa(sw.outputs['Y'], 34, 26)), fora.outputs['Value'])
espraia = mult(faixa(sw.outputs['Y'], 4.5, 2.0), nzr.outputs['Color'])  # espuma na beira da areia
soma = nt.nodes.new('ShaderNodeMath'); soma.operation = 'ADD'; soma.use_clamp = True
nt.links.new(esp, soma.inputs[0]); nt.links.new(espraia, soma.inputs[1])
final = nt.nodes.new('ShaderNodeMix'); final.data_type = 'RGBA'
nt.links.new(soma.outputs['Value'], final.inputs['Factor']); nt.links.new(cor_canal.outputs['Result'], final.inputs['A'])
final.inputs['B'].default_value = (0.92, 0.95, 0.97, 1)
nt.links.new(final.outputs['Result'], b.inputs['Base Color'])
rough = nt.nodes.new('ShaderNodeMapRange'); rough.inputs['To Min'].default_value = 0.03; rough.inputs['To Max'].default_value = 0.8
nt.links.new(soma.outputs['Value'], rough.inputs['Value']); nt.links.new(rough.outputs['Result'], b.inputs['Roughness'])
# marolas pequenas (bump) para tirar o aspecto de espelho
nzb = nt.nodes.new('ShaderNodeTexNoise'); nzb.inputs['Scale'].default_value = 2.5; nzb.inputs['Detail'].default_value = 6
nt.links.new(geo.outputs['Position'], nzb.inputs['Vector'])
bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.25
nt.links.new(nzb.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
mar.data.materials.append(agua)

# ---------- praia: pedras, árvores, boia ----------
arvore = importar_colecao('island_tree_01'); boia = importar_colecao('ocean_buoy')
for x in range(-90, 100, 12):
    instanciar(arvore, (x + random.uniform(-3, 3), random.uniform(-38, -26), 0.3), random.uniform(0, 6.28), random.uniform(0.9, 1.4))
instanciar(boia, (18, 40, 0), 0.3, 1.0)

# ---------- shots ----------
mundo('kloofendal_48d_partly_cloudy_puresky', 1.0, math.radians(30))
if SHOT == 'A':
    camera((9, -16, 2.0), (7, -11, 1.9), (0, 40, 0), (0, 40, 0), lente=24)
elif SHOT == 'B':
    camera((0.5, 18, 1.0), (0.5, 34, 1.0), (0, -40, 3), (0, -40, 3), lente=24, balanco=0.2)
elif SHOT == 'C':
    camera((0, -6, 75), (0, 0, 70), (0, 16, 0), (0, 18, 0), lente=24)
elif SHOT == 'D':
    camera((-2, 37, 1.0), (14, 36, 1.0), (40, 26, 1.0), (56, 25, 1.0), lente=24, balanco=0.2)

sol = bpy.data.objects.new('sol', bpy.data.lights.new('sol', 'SUN')); sol.data.energy = 3.0
sol.data.angle = math.radians(1.5); sol.data.color = (1, 0.96, 0.88); sol.rotation_euler = (math.radians(45), 0, math.radians(160)); sc.collection.objects.link(sol)

# ---------- render ----------
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = 8
sc.render.use_persistent_data = False  # o mar muda a cada quadro
sc.cycles.adaptive_threshold = 0.08
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 3
sc.render.resolution_x, sc.render.resolution_y = 540, 960
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
if MODO == 'preview':
    sc.frame_set((sc.frame_start + sc.frame_end) // 2)
    sc.render.filepath = SAIDA; bpy.ops.render.render(write_still=True)
else:
    pathlib.Path(SAIDA).mkdir(parents=True, exist_ok=True)
    sc.render.filepath = str(pathlib.Path(SAIDA) / '####'); sc.render.image_settings.file_format = 'PNG'
    bpy.ops.render.render(animation=True)
print('OK', SHOT, MODO)
