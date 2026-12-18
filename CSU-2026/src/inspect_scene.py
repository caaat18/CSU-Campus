import bpy,sys,json
from pathlib import Path
s=bpy.context.scene
out=Path(__file__).resolve().parents[1]/'work'
print(s.name,len(s.objects),len(bpy.data.images),len(bpy.data.fonts))
for col in s.collection.children:
    print(col.name,len(col.objects),len(col.children))
print('pack',[(k.name,k.users,k.filepath) for k in list(bpy.data.fonts)+[q for q in bpy.data.images if q.source=='FILE'] if not k.packed_file])
def bounds(o):
    from mathutils import Vector
    ps=list(zip(*(o.matrix_world @ Vector(pt) for pt in o.bound_box)))
    return [int(j(v)) for j in (min,max) for v in ps]
rows=[(o.name,o.users_collection[0].name if o.users_collection else '',bounds(o)) for o in s.objects if o.type=='MESH']
(out/('objects-'+s.get('索引','xx')+'.json')).write_text(json.dumps(rows,ensure_ascii=False),encoding='utf8')
print('controls',[(o.name,o.type) for o in s.objects if o.name.startswith(('☀','· ','日照'))][:14])
print('total mesh',sum(len(m.polygons) for m in bpy.data.meshes))
