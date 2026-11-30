# Cena 3D do Short "Highway hypnosis" (Blender 5.x como módulo Python).
# Estrada reta infinita (loop de 40 m) com texturas, grama, postes e céu HDRI do Poly Haven (CC0).
# Uso:
#   python blender/scripts/road_scene.py <SHOT> preview <saida.png>
#   python blender/scripts/road_scene.py <SHOT> full <pasta_saida>
# Shots: A POV dirigindo ao pôr do sol (loop), B beira da estrada (dia), C faixas sonoras (rumble strips),
#        D POV à noite com faróis (loop), E vista aérea (dia)
import bpy, sys, math, random, pathlib
from mathutils import Vector

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'polyhaven'
SHOT, MODO, SAIDA = sys.argv[-3], sys.argv[-2], sys.argv[-1]
FRAMES = {'A': 90, 'B': 60, 'C': 60, 'D': 60, 'E': 60, 'G': 75, 'H': 60}
PER = 40.0  # período do loop (m): postes a cada 40 m, faixas a cada 10 m
VEL = 20.0  # m/s (72 km/h)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 15
sc.frame_start, sc.frame_end = 1, FRAMES[SHOT]
random.seed(7)


def fcurves(o):
    act = o.animation_data.action
    if hasattr(act, 'fcurves'):
        return list(act.fcurves)
    from bpy_extras import anim_utils
    cb = anim_utils.action_get_channelbag_for_slot(act, o.animation_data.action_slot)
    return list(cb.fcurves) if cb else []


def mat_pbr(nome, pasta, variacao=False):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    def img(arquivo, cor=True):
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(str(RAIZ / 'textures' / pasta / arquivo))
        if not cor: n.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(tc.outputs['UV'], n.inputs['Vector']); return n
    d = img('diff.jpg')
    cor = d.outputs['Color']
    if variacao:  # manchas grandes para quebrar a repetição da textura
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.02
        nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
        rmp = nt.nodes.new('ShaderNodeValToRGB')
        rmp.color_ramp.elements[0].color = (0.5, 0.85, 0.28, 1); rmp.color_ramp.elements[1].color = (0.8, 1.15, 0.42, 1)
        nt.links.new(nz.outputs['Fac'], rmp.inputs['Fac'])
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
        nt.links.new(cor, mx.inputs['A']); nt.links.new(rmp.outputs['Color'], mx.inputs['B']); cor = mx.outputs['Result']
    nt.links.new(cor, bsdf.inputs['Base Color'])
    r = img('rough.jpg', False); nt.links.new(r.outputs['Color'], bsdf.inputs['Roughness'])
    n = img('nor.jpg', False); nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    return m


def mat_cor(nome, cor, rough=0.5, emis=0.0):
    m = bpy.data.materials.new(nome); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*cor, 1); b.inputs['Roughness'].default_value = rough
    if emis: b.inputs['Emission Color'].default_value = (*cor, 1); b.inputs['Emission Strength'].default_value = emis
    return m


def plano(nome, sx, sy, loc, mat, uv=1.0):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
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
    # coleção fica fora da cena; usada só como instância
    return col, novos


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


def camera(de, para, alvo_de, alvo_para, lente=28, linear=False):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.lens = lente; cam.data.clip_end = 2000
    sc.collection.objects.link(cam); sc.camera = cam
    alvo = bpy.data.objects.new('alvo', None); sc.collection.objects.link(alvo)
    tr = cam.constraints.new('TRACK_TO'); tr.target = alvo; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
    # loop: posição no quadro final+1 = início + PER (o último quadro não repete o primeiro)
    for f, p, a in [(sc.frame_start, de, alvo_de), (sc.frame_end + (1 if linear else 0), para, alvo_para)]:
        cam.location = p; cam.keyframe_insert('location', frame=f)
        alvo.location = a; alvo.keyframe_insert('location', frame=f)
    for o in (cam, alvo):
        for fc in fcurves(o):
            for k in fc.keyframe_points:
                if linear: k.interpolation = 'LINEAR'
                else: k.interpolation = 'BEZIER'; k.easing = 'EASE_IN_OUT'
    return cam, alvo


# ---------- estrada ----------
Y0, Y1 = -60.0, 900.0
COMP = Y1 - Y0
asf = mat_pbr('asfalto', 'asphalt_02')
plano('asfalto', 7.2, COMP, (0, (Y0 + Y1) / 2, 0), asf, uv=0.25)
cascalho = asf
for s in (-1, 1):
    plano('acost', 1.6, COMP, (s * 4.4, (Y0 + Y1) / 2, -0.005), cascalho, uv=0.25)
grama = mat_pbr('grama', 'sparse_grass', variacao=True)
plano('campo', 1200, COMP + 400, (0, (Y0 + Y1) / 2, -0.03), grama, uv=0.12)

branco = mat_cor('tinta', (0.85, 0.85, 0.82), 0.6)
amarelo = mat_cor('tinta_am', (0.85, 0.62, 0.08), 0.6)
for s in (-1, 1):
    plano('borda', 0.15, COMP, (s * 3.35, (Y0 + Y1) / 2, 0.004), branco)
y = Y0
while y < Y1:
    plano('faixa', 0.15, 3.0, (0, y, 0.004), amarelo); y += 10.0

# faixas sonoras (rumble strips) no acostamento direito: sulcos escuros a cada 0,3 m
if SHOT == 'C':
    sulco = mat_cor('sulco', (0.06, 0.06, 0.065), 0.95)
    y = -10.0
    while y < 200:
        plano('sulco', 0.45, 0.07, (4.35, y, 0.003), sulco); y += 0.3

# postes a cada 40 m (lado direito), grama e arbustos repetidos a cada 40 m (loop sem emenda)
postes, _ = importar_colecao('modular_electricity_poles')
capim, _ = importar_colecao('grass_medium_01')
arbusto, _ = importar_colecao('shrub_01')
y = Y0
while y < Y1:
    instanciar(postes, (7.5, y, 0), math.pi / 2)
    y += PER
tufos = [(s * random.uniform(6.2, 22), random.uniform(0, PER), random.uniform(0, 6.28), random.uniform(1.4, 2.8), s) for s in (-1, 1) for _ in range(160)]
arbs = [(s * random.uniform(9, 30), random.uniform(0, PER), random.uniform(0, 6.28), random.uniform(0.6, 1.3)) for s in (-1, 1) for _ in range(4)]
alcance = 260 if SHOT in ('A', 'D', 'C') else 160
base = -20.0
while base < alcance:
    for x, yy, r, e, _s in tufos:
        if SHOT == 'G' and 4.5 < x < 13 and base + yy > 10: continue  # área da rampa limpa
        instanciar(capim, (x, base + yy, 0), r, e)
    for x, yy, r, e in arbs: instanciar(arbusto, (x, base + yy, 0), r, e)
    base += PER

# ---------- shots ----------
if SHOT == 'A':
    mundo('evening_road_01_puresky', 1.0, math.radians(180))
    camera((1.75, 0, 1.25), (1.75, VEL * 6, 1.25), (1.6, 60, 1.0), (1.6, 60 + VEL * 6, 1.0), lente=24, linear=True)
elif SHOT == 'D':
    mundo('evening_road_01_puresky', 0.03, math.radians(180))
    cam, _ = camera((1.75, 0, 1.25), (1.75, PER * 2, 1.25), (1.6, 60, 1.0), (1.6, 60 + PER * 2, 1.0), lente=24, linear=True)
    for dx in (-0.7, 0.7):
        l = bpy.data.objects.new('farol', bpy.data.lights.new('farol', 'SPOT')); l.data.energy = 9000; l.data.spot_size = math.radians(55)
        l.data.spot_blend = 0.6; l.data.color = (1, 0.93, 0.8); sc.collection.objects.link(l)
        l.parent = cam; l.location = (dx, -0.6, 0.3); l.rotation_euler = (math.radians(6), 0, 0)
elif SHOT == 'B':
    mundo('evening_road_01_puresky', 1.0, math.radians(180))
    camera((10, -6, 1.6), (9.6, -3.5, 1.5), (2.5, 45, 1.2), (2.5, 45, 1.1), lente=24)
elif SHOT == 'C':
    mundo('evening_road_01_puresky', 1.0, math.radians(180))
    camera((3.9, 0, 0.55), (3.9, 10 * 4, 0.55), (3.6, 6, 0.0), (3.6, 6 + 10 * 4, 0.0), lente=24, linear=True)
elif SHOT == 'E':
    mundo('farm_field_puresky', 1.0, math.radians(200))
    camera((-25, -20, 45), (-25, 10, 45), (0, 40, 0), (0, 70, 0), lente=28)

elif SHOT == 'G':  # desvia para a rampa de escape de caminhões (cascalho subindo)
    mundo('evening_road_01_puresky', 1.0, math.radians(180))
    rampa_mat = mat_pbr('rampa', 'gravel_road')
    ang = math.radians(6)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(8.5, 50 + 60 * math.cos(ang), 60 * math.sin(ang)), rotation=(ang, 0, 0))
    r = bpy.context.object; r.scale = (6, 120, 1); bpy.ops.object.transform_apply(scale=True)
    for loop in r.data.uv_layers.active.data: loop.uv = (loop.uv[0] * 6 * 0.4, loop.uv[1] * 120 * 0.4)
    r.data.materials.append(rampa_mat)
    plano('entrada', 6, 20, (8.5, 40, 0.002), rampa_mat, uv=0.4)
    for sx in (5.5, 11.5):  # barreiras de concreto nas laterais
        bpy.ops.mesh.primitive_cube_add(size=1, location=(sx, 110, 3.4), rotation=(ang, 0, 0))
        b = bpy.context.object; b.scale = (0.4, 140, 0.9); b.data.materials.append(mat_cor('concreto', (0.6, 0.6, 0.58), 0.9))
    # placa amarela
    bpy.ops.mesh.primitive_cylinder_add(radius=0.06, depth=3.2, location=(5.2, 28, 1.6)); bpy.context.object.data.materials.append(mat_cor('poste', (0.5, 0.5, 0.5), 0.4))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(5.2, 28, 3.6)); pl = bpy.context.object; pl.scale = (2.6, 0.06, 1.4)
    pl.data.materials.append(mat_cor('placa', (0.95, 0.75, 0.05), 0.5))
    for i, linha in enumerate(('RUNAWAY', 'TRUCK RAMP')):
        bpy.ops.object.text_add(location=(5.2, 27.95, 3.85 - i * 0.55), rotation=(math.radians(90), 0, 0))
        t = bpy.context.object; t.data.body = linha; t.data.align_x = 'CENTER'; t.data.size = 0.42; t.data.extrude = 0.01
        t.data.materials.append(mat_cor('tinta_preta', (0.02, 0.02, 0.02), 0.6))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.lens = 24; cam.data.clip_end = 2000
    sc.collection.objects.link(cam); sc.camera = cam
    alvo = bpy.data.objects.new('alvo', None); sc.collection.objects.link(alvo)
    tr = cam.constraints.new('TRACK_TO'); tr.target = alvo; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
    for f, p, a in [(1, (1.75, 0, 1.25), (1.8, 60, 1.0)), (35, (4.0, 30, 1.25), (8.5, 90, 2.5)), (75, (8.5, 85, 1.25 + 35 * math.tan(ang)), (8.5, 150, 1.25 + 100 * math.tan(ang)))]:
        cam.location = p; cam.keyframe_insert('location', frame=f); alvo.location = a; alvo.keyframe_insert('location', frame=f)
elif SHOT == 'H':  # colado no guard-rail (para as faíscas)
    mundo('evening_road_01_puresky', 1.0, math.radians(180))
    aco = mat_cor('aco', (0.75, 0.76, 0.78), 0.25); aco.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 1.0
    bpy.ops.mesh.primitive_cube_add(size=1, location=(3.9, 120, 0.65)); g = bpy.context.object; g.scale = (0.12, 400, 0.32); g.data.materials.append(aco)
    y = -40.0
    while y < 320:
        bpy.ops.mesh.primitive_cube_add(size=1, location=(4.05, y, 0.4)); p = bpy.context.object; p.scale = (0.15, 0.15, 0.8); p.data.materials.append(aco); y += 2.0
    camera((2.7, 0, 1.15), (2.7, 60, 1.15), (3.4, 25, 0.8), (3.4, 85, 0.8), lente=22, linear=True)

# sol forte (sombras nítidas, look ensolarado)
sol = bpy.data.objects.new('sol', bpy.data.lights.new('sol', 'SUN')); sol.data.energy = 0.3 if SHOT == 'D' else 3.0
sol.data.angle = math.radians(1.5); sol.data.color = (1, 0.95, 0.85); sol.rotation_euler = (math.radians(50), 0, math.radians(150)); sc.collection.objects.link(sol)
if SHOT == 'D': sol.data.energy = 0.0

# ---------- render ----------
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = 8
sc.render.use_persistent_data = True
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
