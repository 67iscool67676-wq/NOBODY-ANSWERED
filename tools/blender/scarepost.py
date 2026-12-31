"""Light copies of the scarecrow that hang on posts in the field. They use the pictures of the real one, so nobody can tell them apart.
python scarepost.py scarecrow.blend out.js"""
import sys, bpy, bmesh, json, base64, math, numpy as np
from mathutils import Euler, Matrix
f, out = sys.argv[1:3]; R = {}
POSE = {'co_crow': {'chest': (.06, 0, .03), 'n0': (.25, 0, .12), 'head': (.30, .05, .42), 'a0': (-.05, 0, .0), 'a0e': (-.12, 0, -.04), 'a0h': (.05, .5, .10), 'a1': (-.03, 0, .02), 'a1e': (-.16, 0, .02), 'l0': (0, 0, -.02), 'l1': (.05, 0, .03)},
        'co_crow2': {'chest': (.16, .04, -.05), 'n0': (.32, 0, -.15), 'head': (.38, -.1, -.40), 'a0': (.10, 0, -.02), 'a0e': (-.22, 0, .05), 'a0h': (-.08, .9, .05), 'a1': (-.12, 0, .0), 'a1e': (-.10, 0, .05), 'l0': (.05, 0, .0), 'l1': (-.03, 0, .04)}}
for nm, P in POSE.items():
    bpy.ops.wm.open_mainfile(filepath=f); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
    for n, (x, y, z) in P.items(): pb = rig.pose.bones[n]; E = Euler((x, -z, y)).to_matrix(); m = pb.bone.matrix_local.to_3x3(); pb.rotation_mode = 'QUATERNION'; pb.rotation_quaternion = (m.inverted() @ E @ m).to_quaternion()
    bpy.context.view_layer.update(); R[nm] = []
    for o in sorted([o for o in bpy.data.objects if o.type == 'MESH'], key=lambda o: o.name == 'straw'):
        st = o.name == 'straw'; dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); q = bpy.data.objects.new('q', me); bpy.context.collection.objects.link(q)
        if st:      # every third straw, each one flat
            bm = bmesh.new(); bm.from_mesh(me); seen = set(); kill = []; k = 0; bm.verts.ensure_lookup_table()
            for v in bm.verts:
                if v in seen: continue
                L = [v]; seen.add(v)
                for w in L:
                    for e in w.link_edges:
                        x = e.other_vert(w)
                        if x not in seen: seen.add(x); L.append(x)
                k += 1
                if k % 3: kill += L
            bmesh.ops.delete(bm, geom=kill, context='VERTS'); bm.to_mesh(me); bm.free()
        else:
            bpy.context.view_layer.objects.active = q; q.select_set(True); m = q.modifiers.new('d', 'DECIMATE'); m.ratio = .20; bpy.ops.object.modifier_apply(modifier='d')
        me = q.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; V = {}; p, n, u, ix = [], [], [], []
        for t in me.loop_triangles:
            for li, vi in zip(t.loops, t.vertices):
                a = uv[li].uv; k = (vi, round(a[0], 4), round(a[1], 4))
                if k not in V: V[k] = len(p); c = me.vertices[vi].co; d = me.vertices[vi].normal; p.append((c[0], c[2], -c[1])); n.append((d[0], d[2], -d[1])); u.append((a[0], 1 - a[1]))
                ix.append(V[k])
        b = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode(); p = np.array(p); assert len(p) < 65536
        R[nm].append({'p': b(np.round(p / 3 * 32767), '<i2'), 'n': b(np.round(np.array(n) * 127), 'i1'), 'u': b(np.round(np.clip(np.array(u), 0, 1) * 65535), '<u2'), 'i': b(ix, '<u2')}); print(nm, o.name, len(ix) // 3, 'tris', len(p), 'verts', p.min(0).round(2), p.max(0).round(2))
open(out, 'w').write('window.SCPOST=' + json.dumps(R, separators=(',', ':')) + ';\n')
