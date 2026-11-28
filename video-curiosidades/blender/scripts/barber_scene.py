# Cena 3D do Short "Barber pole" (Blender 5.x como módulo Python: pip install bpy).
# Modelos, texturas e HDRI do Poly Haven (CC0) em blender/polyhaven/.
# Uso:
#   python blender/scripts/barber_scene.py <SHOT> preview <saida.png>      -> 1 quadro do meio, rápido
#   python blender/scripts/barber_scene.py <SHOT> full <pasta_saida>       -> todos os quadros (15 fps)
# Shots: A interior, B tigela, C bastão, D poste com ataduras, E poste listrado, F fachada, G cadeira
import bpy, sys, math, pathlib
from mathutils import Vector

RAIZ = pathlib.Path(__file__).resolve().parent.parent / 'polyhaven'
ALTURA_BANCO = 0.6
SHOT, MODO, SAIDA = sys.argv[-3], sys.argv[-2], sys.argv[-1]

FRAMES = {'A': 92, 'B': 96, 'C': 58, 'D': 96, 'E': 90, 'F': 114, 'G': 60}

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.fps = 15
sc.frame_start, sc.frame_end = 1, FRAMES[SHOT]


# ---------- utilidades ----------
def fcurves(o):
    act = o.animation_data.action
    if hasattr(act, 'fcurves'):
        return list(act.fcurves)
    from bpy_extras import anim_utils
    cb = anim_utils.action_get_channelbag_for_slot(act, o.animation_data.action_slot)
    return list(cb.fcurves) if cb else []


def mat_pbr(nome, pasta, escala=1.0, tint=None):
    m = bpy.data.materials.new(nome); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (escala, escala, escala)
    nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
    def img(arquivo, cor=True):
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(str(RAIZ / 'textures' / pasta / arquivo))
        if not cor: n.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(mp.outputs['Vector'], n.inputs['Vector']); return n
    d = img('diff.jpg')
    if tint:
        mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
        nt.links.new(d.outputs['Color'], mx.inputs['A']); mx.inputs['B'].default_value = tint
        nt.links.new(mx.outputs['Result'], bsdf.inputs['Base Color'])
    else:
        nt.links.new(d.outputs['Color'], bsdf.inputs['Base Color'])
    r = img('rough.jpg', False); nt.links.new(r.outputs['Color'], bsdf.inputs['Roughness'])
    n = img('nor.jpg', False); nm = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(n.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    return m

def mat_cor(nome, cor, rough=0.5, metal=0.0, emis=0.0):
    m = bpy.data.materials.new(nome); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*cor, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emis: b.inputs['Emission Color'].default_value = (*cor, 1); b.inputs['Emission Strength'].default_value = emis
    return m

def plano(nome, tam, loc, rot, mat, uv=1.0):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = nome; o.scale = (tam[0], tam[1], 1)
    bpy.ops.object.transform_apply(scale=True)
    # UV proporcional ao tamanho (textura não estica)
    for loop in o.data.uv_layers.active.data:
        loop.uv = (loop.uv[0] * tam[0] * uv, loop.uv[1] * tam[1] * uv)
    o.data.materials.append(mat); return o

def importar(aid, loc, rot_z=0.0, escala=1.0):
    antes = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(RAIZ / 'models' / aid / f'{aid}_1k.gltf'))
    novos = [o for o in bpy.data.objects if o not in antes]
    raiz = bpy.data.objects.new(aid, None); sc.collection.objects.link(raiz)
    for o in novos:
        if o.parent is None: o.parent = raiz
    raiz.location = loc; raiz.rotation_euler = (0, 0, rot_z); raiz.scale = (escala,) * 3
    bpy.context.view_layer.update()
    return raiz, novos

def topo(novos):
    zs = [(o.matrix_world @ Vector(c)).z for o in novos if o.type == 'MESH' for c in o.bound_box]
    return max(zs) if zs else 0

def cilindro(nome, r, h, loc, mat, rot=(0, 0, 0), verts=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name = nome; o.data.materials.append(mat)
    bpy.ops.object.shade_smooth(); return o

def luz_area(loc, alvo, energia, cor=(1, 0.85, 0.7), tam=2.0):
    l = bpy.data.objects.new('area', bpy.data.lights.new('area', 'AREA')); l.data.energy = energia; l.data.color = cor; l.data.size = tam
    l.location = loc; sc.collection.objects.link(l)
    d = Vector(alvo) - Vector(loc); l.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); return l

def mundo_hdri(forca=0.6):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree
    env = nt.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(str(RAIZ / 'hdri' / 'abandoned_workshop_1k.hdr'))
    bg = nt.nodes['Background']; bg.inputs['Strength'].default_value = forca; nt.links.new(env.outputs['Color'], bg.inputs['Color'])

def mundo_ceu(forca=0.8):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']; bg.inputs['Color'].default_value = (0.55, 0.7, 0.95, 1); bg.inputs['Strength'].default_value = forca

def camera(de, para, alvo_de, alvo_para, lente=35):
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.data.lens = lente; sc.collection.objects.link(cam); sc.camera = cam
    alvo = bpy.data.objects.new('alvo', None); sc.collection.objects.link(alvo)
    tr = cam.constraints.new('TRACK_TO'); tr.target = alvo; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
    for f, p, a in [(sc.frame_start, de, alvo_de), (sc.frame_end, para, alvo_para)]:
        cam.location = p; cam.keyframe_insert('location', frame=f)
        alvo.location = a; alvo.keyframe_insert('location', frame=f)
    for o in (cam, alvo):
        for fc in fcurves(o):
            for k in fc.keyframe_points: k.interpolation = 'BEZIER'; k.easing = 'EASE_IN_OUT'
    return cam


# ---------- interior da barbearia ----------
def interior():
    mundo_hdri(0.5)
    piso = mat_pbr('piso', 'old_wood_floor', 1.0)
    parede = mat_pbr('parede', 'painted_plaster_wall', 1.0, tint=(0.95, 0.88, 0.75, 1))
    plano('piso', (8, 8), (0, 0, 0), (0, 0, 0), piso, 0.5)
    plano('fundo', (8, 4), (0, 2.2, 2), (math.radians(90), 0, 0), parede, 0.4)
    plano('esq', (8, 4), (-2.6, 0, 2), (math.radians(90), 0, math.radians(90)), parede, 0.4)
    importar('BarberShopChair_01', (0, 0.7, 0), math.radians(0))
    importar('ornate_mirror_01', (0, 2.15, 1.05), 0)
    _, cab = importar('vintage_cabinet_01', (1.55, 1.75, 0), 0)
    importar('Lantern_01', (1.0, 1.9, 0), 0)
    # banquinho ao lado da cadeira com a tigela de sangria
    _, banco = importar('wooden_stool_01', (0.85, 0.45, 0), 0.4)
    h = topo(banco)
    _, tig = importar('wooden_bowl_01', (0.85, 0.45, h), 0)
    ht = topo(tig)
    sangue = mat_cor('sangue', (0.16, 0.004, 0.004), rough=0.05)
    cilindro('sangue', 0.115, 0.004, (0.85, 0.45, h + (ht - h) * 0.55), sangue)
    importar('wooden_candlestick', (0.98, 0.52, h), 0)
    global ALTURA_BANCO; ALTURA_BANCO = h
    importar('wooden_bucket_01', (-1.95, 1.75, 0), 0)
    # bastão de madeira que o paciente apertava, encostado na cadeira
    madeira = mat_cor('bastao', (0.33, 0.18, 0.08), rough=0.6)
    cilindro('bastao', 0.025, 1.5, (-0.62, 0.95, 0.72), madeira, rot=(0, math.radians(-12), 0), verts=24)
    luz_area((1.8, -1.0, 2.6), (0.2, 0.9, 0.8), 260)
    luz_area((-2.0, -0.5, 1.8), (0, 0.9, 0.8), 90, cor=(0.8, 0.85, 1.0))
    pt = bpy.data.objects.new('lamp', bpy.data.lights.new('lamp', 'POINT')); pt.data.energy = 25; pt.data.color = (1, 0.65, 0.3)
    pt.location = (1.0, 1.9, 0.6); sc.collection.objects.link(pt)


# ---------- poste listrado (o clássico) ----------
def poste_listrado(loc, gira=True):
    m = bpy.data.materials.new('listras'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Object'], sep.inputs['Vector'])
    at = nt.nodes.new('ShaderNodeMath'); at.operation = 'ARCTAN2'; nt.links.new(sep.outputs['Y'], at.inputs[0]); nt.links.new(sep.outputs['X'], at.inputs[1])
    mz = nt.nodes.new('ShaderNodeMath'); mz.operation = 'MULTIPLY'; mz.inputs[1].default_value = 14.0; nt.links.new(sep.outputs['Z'], mz.inputs[0])
    so = nt.nodes.new('ShaderNodeMath'); so.operation = 'ADD'; nt.links.new(at.outputs[0], so.inputs[0]); nt.links.new(mz.outputs[0], so.inputs[1])
    sn = nt.nodes.new('ShaderNodeMath'); sn.operation = 'SINE'; nt.links.new(so.outputs[0], sn.inputs[0])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = (0.75, 0.02, 0.02, 1)
    ramp.color_ramp.elements[1].position = 0.0; ramp.color_ramp.elements[1].color = (0.95, 0.95, 0.95, 1)
    nt.links.new(sn.outputs[0], ramp.inputs['Fac']); nt.links.new(ramp.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.25; b.inputs['Coat Weight'].default_value = 0.8
    p = cilindro('poste', 0.09, 0.9, loc, m, verts=64)
    lat = mat_cor('latao', (0.85, 0.62, 0.25), rough=0.25, metal=1.0)
    for dz in (-0.48, 0.48):
        cilindro('tampa', 0.11, 0.06, (loc[0], loc[1], loc[2] + dz), lat, verts=48)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.08, location=(loc[0], loc[1], loc[2] + 0.56)); s = bpy.context.object; s.data.materials.append(lat); bpy.ops.object.shade_smooth()
    if gira:
        p.rotation_euler = (0, 0, 0); p.keyframe_insert('rotation_euler', frame=sc.frame_start)
        p.rotation_euler = (0, 0, -math.radians(360) * (FRAMES[SHOT] / 45)); p.keyframe_insert('rotation_euler', frame=sc.frame_end)
        for fc in fcurves(p):
            for k in fc.keyframe_points: k.interpolation = 'LINEAR'
    return p

def rua(cx):
    mundo_ceu(0.9)
    tij = mat_pbr('tijolo', 'red_brick_03', 1.0)
    pedra = mat_pbr('pedra', 'cobblestone_01', 1.0)
    plano('chao', (12, 12), (cx, -3, 0), (0, 0, 0), pedra, 0.4)
    plano('muro', (12, 6), (cx, 0.6, 3), (math.radians(90), 0, 0), tij, 0.4)
    sol = bpy.data.objects.new('sol', bpy.data.lights.new('sol', 'SUN')); sol.data.energy = 3.5; sol.data.color = (1, 0.93, 0.82)
    sol.rotation_euler = (math.radians(55), math.radians(10), math.radians(-35)); sc.collection.objects.link(sol)

def poste_ataduras(cx):
    madeira = mat_cor('pau', (0.36, 0.2, 0.09), rough=0.7)
    cilindro('pau', 0.05, 2.2, (cx, 0.2, 1.1), madeira, verts=32)
    # atadura: hélice com faixas brancas manchadas de vermelho
    curva = bpy.data.curves.new('atadura', 'CURVE'); curva.dimensions = '3D'; curva.bevel_depth = 0.0; curva.extrude = 0.05
    sp = curva.splines.new('NURBS'); n = 80; sp.points.add(n - 1)
    for i in range(n):
        t = i / (n - 1); a = t * math.pi * 2 * 5
        sp.points[i].co = (math.cos(a) * 0.065, math.sin(a) * 0.065, 0.5 + t * 1.4, 1)
    sp.order_u = 4
    ob = bpy.data.objects.new('atadura', curva); ob.location = (cx, 0.2, 0); sc.collection.objects.link(ob)
    m = bpy.data.materials.new('pano'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    noise = nt.nodes.new('ShaderNodeTexNoise'); noise.inputs['Scale'].default_value = 7
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position = 0.47; ramp.color_ramp.elements[0].color = (0.92, 0.9, 0.85, 1)
    ramp.color_ramp.elements[1].position = 0.53; ramp.color_ramp.elements[1].color = (0.45, 0.02, 0.02, 1)
    nt.links.new(noise.outputs['Fac'], ramp.inputs['Fac']); nt.links.new(ramp.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.9
    ob.data.materials.append(m)
    # balanço do vento
    for f, ang in [(1, -4), (30, 4), (60, -3), (96, 3)]:
        ob.rotation_euler = (math.radians(ang * 0.4), 0, math.radians(ang)); ob.keyframe_insert('rotation_euler', frame=f)

def fachada(cx):
    rua(cx)
    madeira = mat_cor('moldura', (0.12, 0.22, 0.16), rough=0.5)
    vidro = mat_cor('vidro', (0.35, 0.45, 0.5), rough=0.05, metal=0.3)
    for (x, z, w, hh, m) in [(cx - 0.6, 1.3, 1.9, 2.1, madeira), (cx - 0.6, 1.35, 1.6, 1.8, vidro), (cx + 1.1, 1.1, 1.0, 2.2, madeira)]:
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0.58 if m is madeira else 0.55, z)); o = bpy.context.object; o.scale = (w, 0.06, hh); o.data.materials.append(m)
    bpy.ops.object.text_add(location=(cx - 0.6, 0.5, 2.6), rotation=(math.radians(90), 0, 0)); t = bpy.context.object
    t.data.body = 'BARBER'; t.data.align_x = 'CENTER'; t.data.size = 0.42; t.data.extrude = 0.03
    t.data.materials.append(mat_cor('ouro', (0.95, 0.75, 0.3), rough=0.3, metal=1.0))
    poste_listrado((cx + 0.35, 0.42, 1.75))


# ---------- monta o shot ----------
if SHOT in 'ABCG':
    interior()
    if SHOT == 'A': camera((0.3, -3.4, 1.6), (0.1, -2.2, 1.35), (0, 0.9, 0.85), (0, 0.8, 0.8))
    if SHOT == 'B': hb = ALTURA_BANCO; camera((0.55, -0.15, hb + 0.55), (0.68, 0.1, hb + 0.35), (0.85, 0.45, hb + 0.02), (0.87, 0.47, hb + 0.03), lente=50)
    if SHOT == 'C': camera((-1.6, -0.6, 1.2), (-1.1, -0.9, 1.0), (-0.6, 0.95, 0.8), (-0.6, 0.95, 0.75), lente=40)
    if SHOT == 'G': camera((0.6, -1.4, 1.3), (0.3, -0.9, 1.15), (0, 0.7, 0.75), (0, 0.7, 0.8), lente=40)
elif SHOT == 'D':
    rua(40); poste_ataduras(40)
    camera((40.6, -1.6, 1.0), (40.3, -1.1, 1.5), (40, 0.2, 1.0), (40, 0.2, 1.3), lente=40)
elif SHOT == 'E':
    rua(20); poste_listrado((20, 0.3, 1.5))
    camera((20.35, -1.05, 1.55), (20.25, -0.85, 1.5), (20, 0.3, 1.5), (20, 0.3, 1.5), lente=45)
elif SHOT == 'F':
    fachada(60)
    camera((60.2, -7.0, 1.7), (60.0, -4.6, 1.6), (60.0, 0.5, 1.6), (60.1, 0.5, 1.65), lente=35)

# ---------- render ----------
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = 8 if MODO == 'preview' else 12
sc.render.use_persistent_data = True
sc.cycles.adaptive_threshold = 0.05
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 4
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
