"""Run in Blender to inventory modeled buildings. Bounds are Three.js X min/max, Y min/max, Z min/max."""
from pathlib import Path
import json,sys
import bpy,mathutils
home=Path(__file__).resolve().parents[1]
(home/'work').mkdir(exist_ok=True)
meta=json.loads((home/'tools/anchors.json').read_text('utf8'))
only=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
for ident,c in meta.items():
 if only and ident not in only:continue
 bpy.ops.wm.open_mainfile(filepath=str(home/'models'/c['file']),load_ui=False,use_scripts=False)
 rows=[]
 for o in bpy.context.scene.objects:
  if o.hide_render or o.type not in ('MESH','CURVE','FONT'):continue
  name=o.name
  group=o.users_collection[0].name if o.users_collection else '-'
  corners=[o.matrix_world@mathutils.Vector(v) for v in o.bound_box]
  points=[(v.x,v.z,-v.y) for v in corners]
  extents=[round(fn(a),2) for a in zip(*points) for fn in (min,max)]
  rows.append([group,name,*extents])
 (home/'work'/('sky-'+ident+'.json')).write_text(json.dumps(rows,ensure_ascii=False),'utf8')
