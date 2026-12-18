"""Run with Blender 4.5. Coordinates are converted once to right-handed Y up, north -Z."""
from pathlib import Path
import sys,bpy,json,numpy as np,os
root=Path(__file__).resolve().parents[1]
M=json.loads((root/'tools/anchors.json').read_text(encoding='utf8'))
files=Path(os.environ.get('CSU_MODELS',str(root/'models')))
(root/'work').mkdir(exist_ok=True)
def window(o,co,size,angles):
 a=angles[:,2];v=[]
 def panel(x1,x2,z1,z2,d,name):
  p=np.array([[x1,d,z1],[x2,d,z1],[x2,d,z2],[x1,d,z2]],np.float32)[None,:,:]*size[:,None,:]
  x=p[:,:,0]*np.cos(a)[:,None]-p[:,:,1]*np.sin(a)[:,None]; y=p[:,:,0]*np.sin(a)[:,None]+p[:,:,1]*np.cos(a)[:,None]
  p[:,:,0]=x;p[:,:,1]=y
  p+=co[:,None,:]
  add(p[:,[0,1,2,0,2,3]].reshape(-1,3,3),np.full(2*len(p),key(name)),0)
 if '分体机' in o.name:
  panel(-.42,.42,-.31,.31,-.39,'ivory')
  panel(-.32,.18,-.23,.23,-.405,'rail')
 elif '窗组' in o.name:
  panel(-1.088,1.088,-.994,.994,-.062,'shadow')
  panel(-1.045,1.045,-.93,.93,-.085,o.name.split('/ ')[1].split(' ')[0])
  panel(-.035,.035,-.936,.936,-.127,'metal')
  panel(-1.05,1.05,.47,.523,-.126,'metal')
  panel(-1.13,1.13,-1,-.92,-.168,'trim')
def key(n):
 if n not in keys:keys[n]=len(keys)
 return keys[n]
def add(p,m,f):
 chunks.append(np.ascontiguousarray(p[:,:,[0,2,1]],np.float32))
 chunks[-1][:,:,2]*=-1
 ids.append(np.array(m,dtype=np.int16));flags.append(np.full(len(p),f,dtype=np.uint8))
def getvs(vertices):
 v=np.empty(len(vertices)*3,np.float32);vertices.foreach_get('co',v)
 return v.reshape(-1,3)
which=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
for k in which or ['yuelu','xiaoxiang','xinglin','kaifu','tianxin','lunan']:
 bpy.ops.wm.open_mainfile(filepath=str(files/M[k]['file']),load_ui=False,use_scripts=False)
 s=bpy.context.scene
 keys={a.name:i for i,a in enumerate(bpy.data.materials)}
 cols={a.name:list(a.diffuse_color[:3]) for a in bpy.data.materials}
 chunks=[];ids=[];flags=[];trees=[]
 for o in s.objects:
  if o.hide_render and not o.name.startswith('西门门后'):continue
  g=o.users_collection[0].name if o.users_collection else '-';n=o.name
  if g.startswith(('00 ','10 ','03I','03S')): continue
  if '人群' in n or '出入学生' in n:continue
  if o.type not in ('MESH','CURVE','FONT'):continue
  d=o.data if o.type=='MESH' else o.to_mesh()
  if not d or not len(d.vertices):continue
  v=getvs(d.vertices)
  if not len(d.polygons):
   if 'size' not in d.attributes: continue
   a=np.empty_like(v);size=np.empty_like(v)
   d.attributes['size'].data.foreach_get('vector',size.ravel());d.attributes['angles'].data.foreach_get('vector',a.ravel())
   if '门窗' in g:window(o,v,size,a)
   elif '街坊' in n or '楼群' in n:
    master=next(nd for nd in o.modifiers[0].node_group.nodes if nd.type=='OBJECT_INFO').inputs[0].default_value
    d=master.data;proto=getvs(d.vertices)
    d.calc_loop_triangles();mc=len(d.loop_triangles)
    tris=np.empty(mc*3,np.int32);d.loop_triangles.foreach_get('vertices',tris)
    mats=np.empty(mc,np.int32);d.loop_triangles.foreach_get('material_index',mats)
    lut=np.array([key(m.name if m else 'wall') for m in d.materials])
    for j,loc in enumerate(v):
     if max(abs(loc[0]),abs(loc[1]))>1750:continue
     sa,ca=np.sin(a[j,2]),np.cos(a[j,2])
     vv=(proto*size[j])@np.array([[ca,sa,0],[-sa,ca,0],[0,0,1]],dtype=np.float32)+loc
     add(vv[tris].reshape(-1,3,3),lut[mats],5)
   elif '街旁绿化' in n:
    trees.append(np.stack([v[:,0],v[:,2],-v[:,1],size[:,2],np.full(len(v),6)],axis=1))
   elif g.startswith(('09','12 ')) or any(t in n for t in ['叶簇','风中的树','花檵木']):
    ty=next((j for j,t in enumerate(('bush','azalea','tree','willow','poplar','red','far','花檵木')) if t in n),2)
    trees.append(np.stack([v[:,0],v[:,2],-v[:,1],size[:,2],np.full(len(v),1 if ty==7 else ty)],axis=1))
   continue
  t=np.array(o.matrix_world,dtype=np.float32)
  v=v@t[:3,:3].T+t[:3,3]
  d.calc_loop_triangles();cnt=len(d.loop_triangles)
  p=np.empty(cnt*3,np.int32);d.loop_triangles.foreach_get('vertices',p)
  m=np.empty(cnt,np.int32);d.loop_triangles.foreach_get('material_index',m)
  lut=np.array([key(a.name if a else 'stone') for a in d.materials] or [key('stone')])
  # Flags 1 terrain, 2 possible pedestrian deck, 3 inscriptions, 4 structural roads.
  f=1 if g.startswith(('01 地貌','06 地形','07 路网','12 南麓','13 天际')) else 4 if g.startswith('07 道路') else 3 if g.startswith(('04 标识','03T')) else 2 if any(t in n for t in ['桥','栈道','连廊','步道','坡道','台阶','曲径','曲廊']) else 0
  if '地坪 · 分层' in n:f=1
  if g.startswith(('98 ','11 ')):f=5
  add(v[p].reshape(-1,3,3),lut[m],f)
  if o.type!='MESH':o.to_mesh_clear()
 out=root/'work'/(k+'_raw.npz')
 np.savez(out,p=np.concatenate(chunks),m=np.concatenate(ids),f=np.concatenate(flags),names=np.array(list(keys)),colors=np.array([cols.get(name,(.1,.1,.1)) for name in keys]),trees=np.concatenate(trees).astype(np.float32))
 print(k,sum(map(len,chunks)),len(trees),out.stat().st_size,flush=True)
