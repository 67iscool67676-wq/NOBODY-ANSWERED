"""Shared helpers for building The Crawler's models with Blender (bpy). Game space is metres, Y up, Z forward."""
import base64, io, json, os
import numpy as np
import bpy
from PIL import Image

# ---------- noise ----------
_rng = np.random.RandomState(7)
_perm = np.tile(_rng.permutation(256), 3)
_grad = _rng.normal(size=(256, 3)); _grad /= np.linalg.norm(_grad, axis=1)[:, None]
def noise(p):
    p = np.asarray(p, np.float64); i = np.floor(p).astype(int); f = p - i; i &= 255
    u = f * f * f * (f * (f * 6 - 15) + 10); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                h = _perm[_perm[_perm[i[:, 0] + dx] + i[:, 1] + dy] + i[:, 2] + dz]
                g = (_grad[h] * (f - (dx, dy, dz))).sum(1)
                r = r + g * (u[:, 0] if dx else 1 - u[:, 0]) * (u[:, 1] if dy else 1 - u[:, 1]) * (u[:, 2] if dz else 1 - u[:, 2])
    return r * 1.6
def fbm(p, o=4):
    r = 0; a = .5
    for k in range(o): r = r + a * noise(np.asarray(p) * 2 ** k + 17.3 * k); a *= .5
    return r
def ridge(p, o=3):
    r = 0; a = .5
    for k in range(o): r = r + a * (1 - np.abs(noise(np.asarray(p) * 2 ** k + 9.1 * k)) * 2); a *= .5
    return r
def ss(a, b, x):
    t = np.clip((np.asarray(x) - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t):
    t = np.asarray(t)[..., None]; return np.asarray(a) * (1 - t) + np.asarray(b) * t
def rgb(h): return np.array([(h >> 16 & 255), (h >> 8 & 255), h & 255]) / 255.

# ---------- texture painter: every texel knows where it sits on the body ----------
def raster(uv, tris, attrs, size):
    """uv (corner uvs per tri [T,3,2]), attrs [T,3,K] -> image [size,size,K], mask"""
    K = attrs.shape[2]; out = np.zeros((size, size, K), np.float32); msk = np.zeros((size, size), bool)
    P = uv * size - .5
    for t in range(len(tris)):
        a, b, c = P[t]; x0 = max(int(np.floor(min(a[0], b[0], c[0]) - 1)), 0); x1 = min(int(np.ceil(max(a[0], b[0], c[0]) + 1)), size - 1)
        y0 = max(int(np.floor(min(a[1], b[1], c[1]) - 1)), 0); y1 = min(int(np.ceil(max(a[1], b[1], c[1]) + 1)), size - 1)
        if x1 < x0 or y1 < y0: continue
        d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(d) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1))
        w1 = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / d
        w2 = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / d; w0 = 1 - w1 - w2
        e = -.6 / max(1., np.sqrt(abs(d))); ins = (w0 >= e) & (w1 >= e) & (w2 >= e)
        if not ins.any(): continue
        yy, xx = Y[ins], X[ins]; W = np.stack([w0[ins], w1[ins], w2[ins]], 1)
        out[yy, xx] = W @ attrs[t]; msk[yy, xx] = True
    return out, msk
def dilate(img, msk, n=6):
    img = img.copy(); msk = msk.copy()
    for _ in range(n):
        acc = np.zeros_like(img); cnt = np.zeros(msk.shape, np.float32)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            m2 = np.roll(msk, (dy, dx), (0, 1)); acc += np.roll(img, (dy, dx), (0, 1)) * m2[..., None]; cnt += m2
        new = ~msk & (cnt > 0); img[new] = acc[new] / cnt[new][:, None]; msk |= new
    return img
def normal_from_height(h, msk, scale):
    """h metres per texel image, scale = texels per metre (per texel)"""
    H = dilate(h[..., None], msk, 4)[..., 0]
    gx = (np.roll(H, -1, 1) - np.roll(H, 1, 1)) * .5 * scale; gy = (np.roll(H, -1, 0) - np.roll(H, 1, 0)) * .5 * scale
    gx = np.clip(gx, -2, 2); gy = np.clip(gy, -2, 2)
    n = np.stack([-gx, -gy, np.ones_like(gx)], -1); n /= np.linalg.norm(n, axis=-1)[..., None]; n[~msk] = (0, 0, 1)
    return n * .5 + .5
def save_img(a, path, q=84):   # a is bottom-up (uv space)
    Image.fromarray((np.clip(a[::-1], 0, 1) * 255 + .5).astype(np.uint8)).save(path, quality=q, subsampling=0 if 'nor' in path else 2)

# ---------- blender ----------
def reset(): bpy.ops.wm.read_factory_settings(use_empty=True)
def y2b(p): p = np.asarray(p); return np.stack([p[..., 0], -p[..., 2], p[..., 1]], -1)
def b2y(p): p = np.asarray(p); return np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)
def mesh_obj(name, V, F, uvs=None, uv2=None, mats=None, mat_idx=None):
    me = bpy.data.meshes.new(name); me.from_pydata(y2b(V).tolist(), [], [list(map(int, f)) for f in F]); me.validate(clean_customdata=False)
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    if uvs is not None:
        l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', np.asarray(uvs, np.float32).ravel())
    if uv2 is not None:
        l = me.uv_layers.new(name='UV2'); l.data.foreach_set('uv', np.asarray(uv2, np.float32).ravel())
    for m in mats or []: me.materials.append(m)
    if mat_idx is not None: me.polygons.foreach_set('material_index', np.asarray(mat_idx, np.int32))
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update(); return ob
def only(ob):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
def mat(name, col=None, nor=None, rough=.7, color=(.8, .8, .8, 1), rgh=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Roughness'].default_value = rough; b.inputs['Base Color'].default_value = color
    if col:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(col); nt.links.new(t.outputs['Color'], b.inputs['Base Color'])
    if rgh:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(rgh); t.image.colorspace_settings.name = 'Non-Color'; sp = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(t.outputs['Color'], sp.inputs[0]); nt.links.new(sp.outputs['Green'], b.inputs['Roughness'])
    if nor:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(nor); t.image.colorspace_settings.name = 'Non-Color'
        n = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(t.outputs['Color'], n.inputs['Color']); nt.links.new(n.outputs['Normal'], b.inputs['Normal'])
    return m
def armature(joints, parents):
    ad = bpy.data.armatures.new('rig'); ao = bpy.data.objects.new('rig', ad); bpy.context.scene.collection.objects.link(ao); only(ao)
    bpy.ops.object.mode_set(mode='EDIT')
    for n, p in joints.items():
        b = ad.edit_bones.new(n); h = y2b(np.array(p, float)); b.head = h; b.tail = h + np.array([0, 0, .08])
    for n, p in parents.items():
        if p: ad.edit_bones[n].parent = ad.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT'); return ao
def skin(ob, ao, names, W):
    """W [verts, bones] -> top 4 vertex groups"""
    gs = [ob.vertex_groups.new(name=n) for n in names]; idx = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, idx, 1); w /= w.sum(1)[:, None]
    for v in range(len(W)):
        for k in range(4):
            if w[v, k] > .004: gs[idx[v, k]].add([v], float(w[v, k]), 'REPLACE')
    ob.parent = ao; m = ob.modifiers.new('rig', 'ARMATURE'); m.object = ao
def bake_ao(ob, size, samples=24, dist=.25):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.device = 'CPU'
    if not sc.world: sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = dist
    img = bpy.data.images.new('ao', size, size, float_buffer=True); keep = list(ob.data.materials); m = bpy.data.materials.new('aob'); m.use_nodes = True
    t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; m.node_tree.nodes.active = t
    for i in range(len(ob.data.materials)): ob.data.materials[i] = m
    only(ob); ob.data.uv_layers.active_index = 0; bpy.ops.object.bake(type='AO', margin=4)
    a = np.empty(size * size * 4, np.float32); img.pixels.foreach_get(a)
    for i, k in enumerate(keep): ob.data.materials[i] = k
    return a.reshape(size, size, 4)[..., 0]
def export(path_glb, path_js, key, info):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path_glb, export_format='GLB', export_image_format='AUTO', export_animations=False, export_skins=True, export_morph=True,
                              export_morph_normal=False, export_try_sparse_sk=True, export_yup=True, export_texcoords=True, export_normals=True)
    b = open(path_glb, 'rb').read()
    if path_js:
        open(path_js, 'w').write('(window.ZDATA=window.ZDATA||{})[%s]=%s;\n(window.ZINFO=window.ZINFO||{})[%s]=%s;\n' % (json.dumps(key), json.dumps(base64.b64encode(b).decode()), json.dumps(key), json.dumps(info)))
    print(key, 'glb', len(b) // 1024, 'KB')
