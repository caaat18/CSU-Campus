import bpy,json,sys
from pathlib import Path
here=Path(__file__).resolve().parents[1]
M=json.loads((here/'tools/anchors.json').read_text(encoding='utf8'))
(here/'work').mkdir(exist_ok=True)
for k in ('yuelu','xiaoxiang','tianxin','lunan','kaifu','xinglin'):
 bpy.ops.wm.open_mainfile(filepath=str(here/'models'/M[k]['file']),load_ui=False,use_scripts=False)
 s=bpy.context.scene; obs=[]
 for o in s.objects:
  if o.type not in ['MESH','FONT','CURVE']:continue
  d=o.data
  obs.append([o.name,o.users_collection[0].name if o.users_collection else '-',o.type,len(d.vertices) if o.type=='MESH' else 0,len(d.polygons) if o.type=='MESH' else 0, [round(j,2) for j in o.location], [round(j,1) for j in o.dimensions], [a.name for a in d.materials if a], o.hide_render])
 m={a.name:[round(j,4) for j in a.diffuse_color[:3]] for a in bpy.data.materials}
 (here/'work'/(k+'.json')).write_text(json.dumps(dict(obs=obs,m=m),ensure_ascii=False),encoding='utf8')
 print(k,len(obs),len(m),flush=True)
