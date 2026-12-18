"""Read-only project audit for a reopened Blender scene."""
import bpy,json,sys,numpy as np,os,math
from pathlib import Path
root=Path(__file__).resolve().parent.parent
s=bpy.context.scene
report={'blender':bpy.app.version_string,'objects':len(s.objects),'meshes':len(bpy.data.meshes),'polygons':sum(len(m.polygons) for m in bpy.data.meshes),'materials':len(bpy.data.materials),'collections':{c.name:len(c.objects) for c in bpy.data.collections},'cameras':sorted(o.name for o in s.objects if o.type=='CAMERA'),'images':{},'invalid':[],'broken_nodes':[],'motion':{},'instances':{}}
report['scenes']={sc.name:[sc.camera.name,sc.render.resolution_x,sc.render.resolution_y,len(sc.objects),sum(o.type=='LIGHT' for o in sc.objects)] for sc in bpy.data.scenes}
report['west_lot']={sc.name:sc.get('西侧临水地块','') for sc in bpy.data.scenes}
report['texts']=sorted(t.name for t in bpy.data.texts)
report['all_scene_data']=len(bpy.data.objects)
report['wrong_viewlayers']=[sc.name for sc in bpy.data.scenes if any(node.type=='R_LAYERS' and node.scene!=sc for node in sc.node_tree.nodes)]
for m in bpy.data.meshes:
    pts=np.empty(len(m.vertices)*3,dtype='f')
    m.vertices.foreach_get('co',pts)
    if not np.isfinite(pts).all() or m.validate(verbose=False,clean_customdata=False):report['invalid'].append(m.name)
for im in bpy.data.images:
    if im.type!='RENDER_RESULT' and im.source=='FILE':report['images'][im.name]={'packed':bool(im.packed_file),'pixels':list(im.size)}
for obj in s.objects:
    if obj.type!='MESH':continue
    for m in obj.modifiers:
        if m.type=='NODES':
            for n in m.node_group.nodes:
                if n.type=='OBJECT_INFO' and n.inputs['Object'].default_value is None:report['broken_nodes'].append(obj.name)
            report['instances'][obj.name]=len(obj.data.vertices)
for frame in (1,120,240):
    s.frame_set(frame)
    report['motion'][frame]={o.name:[round(v,3) for v in o.location] for o in s.objects if o.animation_data and o.animation_data.action}
report['shapekeys']=len(bpy.data.shape_keys)
report['animated_materials']=[k.name for k in bpy.data.materials if k.node_tree and k.node_tree.animation_data]
report['elements']=sum(report['instances'].values())
print('AUDIT', {k:v for k,v in report.items() if k not in ('motion','instances')},flush=True)
out='audit.json' if Path(bpy.data.filepath).name=='Xiaoxiang.blend' else 'test_audit.json'
(root/'work'/out).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
