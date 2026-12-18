"""Refine the science, art and teaching courts in the already-updated library model.
Run with Blender 4.5, after the V2 library pass. All dimensions in metres; +Y north.
The working copy is kept outside the release. See 模型与资料/院楼与道路.md.
"""
import bpy,bmesh,numpy as np
import random,math,shutil,os
from math import sin,cos,pi,atan2,hypot,radians
from pathlib import Path
from mathutils import Vector,Matrix
from functools import lru_cache

root=Path(__file__).resolve().parents[1]
dest=root/'models'/'潇湘校区.blend'
base=root/'work'/'arch-v2.blend'
base.parent.mkdir(exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=str(base if base.exists() else dest),load_ui=False,use_scripts=False)
scene=bpy.context.scene
bpy.context.preferences.filepaths.save_version=0
assert any('西正门' in c.name for c in bpy.data.collections), 'Requires V2 campus file'
assert any('东南岸 · 组团 1'==o.name for o in scene.objects), 'Use V2 source file'
if not base.exists():shutil.copyfile(dest,base)
rng=random.Random(231306)
T='04 标识与铭牌 · 院楼'
S='05A 数理楼 · 双院'
A='05B 建筑与艺术学院'
N='02A 教学楼 A 座'
L='08B 树阵、桥头与铺地'
def add(n,data,group):
 c=bpy.data.collections.get(group)
 if c is None:
  c=bpy.data.collections.new(group)
  scene.collection.children.link(c)
 o=bpy.data.objects.new(n,data)
 c.objects.link(o)
 return o
mats={'stone':'d3c8ba','cream':'e2d8cb','gray':'b3a99e','cool':'bcbabb','art':'d0c3ac','joint':'756f6b','black':'253038','frame':'404e53','white':'ecede6','blue':'3c576c','sky':'527182','slate':'324856','greyblue':'73818a','red':'bf513f','clay':'a14e45','court':'26676a','gold':'f1cc8a','golden':'e2c69c','wood':'905836','copper':'866f57','coal':'2e373f','paint':'f1efdb','graphite':'637177'}
@lru_cache(None)
def mat(k):
 if k not in mats:
  assert k in bpy.data.materials,k
  return bpy.data.materials[k]
 typ='glass' if k in ('blue','sky','slate','greyblue') else 'stone' if k in ('stone','cream','gray','cool','art','joint') else 'wood' if k=='wood' else 'metal' if k in ('white','frame','gold','golden','copper','graphite') else 'paint'
 m=bpy.data.materials.new(f'XX_{typ}_court_{k}')
 m.diffuse_color=tuple((v/255.)**2.2 for v in bytes.fromhex(mats[k]))+(1.,)
 m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=m.diffuse_color
 bs.inputs['Roughness'].default_value={'glass':.19,'metal':.34}.get(typ,.69)
 bs.inputs['Metallic'].default_value={'glass':.3,'metal':.45}.get(typ,0)
 return m
def basis(x,y,a):
 return Matrix.Translation((x,y,0)) @ Matrix.Rotation(a,4,'Z')
I=Matrix.Identity(4)
M=basis(362,-220,radians(22))
# World west-front local -X. Positive local Y faces first the physics court.
def pt(K,x,y,z=0):return K@Vector((x,y,z))
def inv(K,x,y):return tuple((K.inverted()@Vector((x,y,0)))[:2])
class B:
 def __init__(self,g,n,K=I):
  self.g=g;self.n=n;self.K=K;self.v=[];self.fs=[];self.mi=[];self.mm={}
 def poly(self,p,fs,k):
  i=len(self.v);self.v.extend(p)
  self.fs.extend(tuple(i+t for t in face) for face in fs)
  self.mi.extend([self.mm.setdefault(k,len(self.mm))]*len(fs))
 def face(self,p,k):self.poly(p,[range(len(p))],k)
 def solid(self,p,k):
  n=len(p)//2
  self.poly(p,[tuple(reversed(range(n))),tuple(range(n,n*2))]+[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)],k)
 def box(self,x,y,z,w,d,h,k,a=0):
  c,s=cos(a),sin(a)
  self.solid([(x+i*c*w*.5-j*s*d*.5,y+i*s*w*.5+j*c*d*.5,z+t*h*.5) for t in [-1,1] for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],k)
 def beam(self,p,q,w,h,k):
  d=Vector(q)-Vector(p)
  if d.length<.0001:return
  d.normalize();v=Vector((-d.y,d.x,0)).normalized() if abs(d.z)<.99999 else Vector((1,0,0))
  u=d.cross(v)*(.5*h);v*=w*.5
  self.solid([tuple(Vector(t)+a) for t in [p,q] for a in (-v-u,v-u,v+u,-v+u)],k)
 def cyl(self,p,q,r,k,n=10):
  d=(Vector(q)-Vector(p)).normalized();u=d.orthogonal().normalized();v=d.cross(u)
  self.solid([tuple(Vector(t)+r*(u*cos(i*2*pi/n)+v*sin(i*2*pi/n))) for t in (p,q) for i in range(n)],k)
 def finish(self):
  if not self.v:return
  d=bpy.data.meshes.new(self.n);d.from_pydata(self.v,[],self.fs)
  for k in self.mm:d.materials.append(mat(k))
  d.polygons.foreach_set('material_index',np.array(self.mi,np.int32));d.update()
  d.transform(self.K)
  return add(self.n,d,self.g)
def array(m):
 a=np.empty((len(m.vertices),3),np.float32);m.vertices.foreach_get('co',a.ravel());return a
def write(m,a):
 m.vertices.foreach_set('co',a.ravel());m.update()
def cut(m,remove):
 bm=bmesh.new();bm.from_mesh(m)
 bad=[f for f in bm.faces if remove(f)]
 print(m.name,'dropped',len(bad),flush=True)
 bmesh.ops.delete(bm,geom=bad,context='FACES')
 bm.to_mesh(m);bm.free();m.update()
font=bpy.data.fonts.load('C:/Windows/Fonts/simhei.ttf')
def label(text,K,x,y,z,w,h,k='black',angle=pi,vertical=True):
 d=bpy.data.curves.new('院楼题字','FONT')
 d.align_x=d.align_y='CENTER';d.font=font;d.body='\n'.join(text) if vertical else text
 d.resolution_u=3;d.space_line=1.21
 ob=add('制字',d,T)
 dep=bpy.context.evaluated_depsgraph_get()
 me=bpy.data.meshes.new_from_object(ob.evaluated_get(dep),depsgraph=dep)
 v=array(me);lo=v.min(0);hi=v.max(0);v-=(lo+hi)*.5;v[:,0]*=w/(hi[0]-lo[0]);v[:,1]*=h/(hi[1]-lo[1]);write(me,v)
 me.materials.append(mat(k));me.name='铝字 · '+text
 me.transform(K @ basis(x,y,angle+pi/2) @ Matrix.Translation((0,0,z)) @ Matrix.Rotation(pi/2,4,'X'))
 add(me.name,me,T);bpy.data.objects.remove(ob,do_unlink=True);bpy.data.curves.remove(d)
def lamp(b,x,y,h=3.46):
 b.cyl((x,y,.08),(x,y,h),.068,'graphite',8)
 b.cyl((x,y,.03),(x,y,.59),.119,'frame',8)
 b.box(x,y,h,.36,.36,.13,'XX_light_night');b.box(x,y,h+.1,.43,.43,.08,'frame')
def bench(b,x,y):
 for i in (-1,1):b.box(x,y+i*.88,.26,.56,.26,.49,'gray')
 for j in range(6):b.box(x+(j-2.5)*.106,y,.53,.098,2.4,.085,'wood')
def repair_bridge():
 # M(362,562) lay west of the curved motor road. Move the first 10 x 2.22 m
 # bays up to the correct shoreline, shortening both rails and deck together.
 x0,y0=-618.8,583.44
 a=atan2(89,98);c=cos(a);s=sin(a);length=hypot(89,98)*1.36
 trim=length*10/round(length/2.22)
 m=bpy.data.objects['桥面、挑檐、石栏及栈桥木格'].data
 # This source mesh consists solely of independent 8-vertex box/beam solids.
 a0=array(m);assert len(a0)%8==0
 spans=a0.reshape(-1,8,3)
 u=(spans[:,:,0]-x0)*c+(spans[:,:,1]-y0)*s
 remove=(spans[:,:,0].max(1)<-400)&(u.max(1)<trim+.002)
 r=(spans[:,:,0]<-400)&(u<trim-.002)&(~remove[:,None])
 spans[:,:,0][r]+=(trim-u[r])*c
 spans[:,:,1][r]+=(trim-u[r])*s
 write(m,a0)
 cut(m,lambda f: bool(remove[f.verts[0].index//8]))
 for o in list(scene.objects):
  if o.type!='LIGHT':continue
  x,y,z=o.location;u=(x-x0)*c+(y-y0)*s
  if abs((y-y0)*c-(x-x0)*s)<2.7 and -.2<u<trim and abs(z-1.155)<.03:bpy.data.objects.remove(o,do_unlink=True)
 b=B(L,'体育场北 · 步桥退让及无障碍接驳',basis(x0,y0,a))
 b.box((trim+16.88)/2,0,.041,trim-16.8,5.13,.041,'paving')
 for i in (1,-1):
  b.box(trim+.19,2.36*i,.643,.34,.39,1.19,'gray')
  b.box(trim+.19,2.36*i,1.255,.41,.45,.083,'XX_light_night')
 b.finish()
 print('bridge shortened',trim,'new stop',x0+c*trim,y0+s*trim)

def ac(b,x,y,z):
 b.box(x,y,z,.59,.94,.68,'white')
 b.cyl((x-.285,y+.079,z),(x-.34,y+.079,z),.25,'gray',12)
 for i in [-2,-1,0,1,2]:
  b.box(x-.348,y+.079,z+i*.078,.03,.39,.024,'frame')
def glazing(b,x,y,z,w,h,cols,rows):
 pitch=w/cols;sh=h/rows
 for i in range(cols):
  for j in range(rows):
   b.box(x,y-w*.5+pitch*(i+.5),z-h*.5+sh*(j+.5),.138,pitch-.045,sh-.062,rng.choice(('slate','blue','blue','sky','greyblue')))
 for j in range(rows+1):b.box(x-.109,y,z-h*.5+sh*j,.141,w+.11,.085,'frame')
 for i in range(cols+1):b.box(x-.113,y-w*.5+pitch*i,z,.153,.094,h+.11,'frame')
def science():
 # Paired science wings, with a taller shared laboratory spine.
 b=B(S,'数理楼 · 中脊、连廊和分层设备屋面',M)
 for yy,w,h in [(0,19.1,24.5),(41.5,12.5,21.5),(-41.5,12.5,21.5)]:
  b.box(31.5,yy,h*.5,49.76,w,h,'stone')
  b.box(31.5,yy,h+.08,50,w+.31,.26,'cream')
  b.box(31.5,yy,h+.23,49.7,w-.1,.2,'gray')
  for ax in [-1,1]:
   b.box(31.5,yy+(w/2-.05)*ax,h+.53,49.75,.26,.65,'cream')
   for col in range(11):
    X=9.52+col*4.23
    b.box(X,yy+ax*(w/2+.19),h*.5,.36,.51,h,'cream')
    if col==10:continue
    for j in range(6 if yy==0 else 5):
     z=2.41+j*(3.95 if yy==0 else 4.15)
     b.box(X+2.105,yy+ax*(w/2+.08),z,3.56,.16,2.54,rng.choice(['slate','sky','blue']))
     b.box(X+2.105,yy+ax*(w/2+.21),z+1.32,3.79,.48,.157,'cool')
     for v in [-.74,.74]:b.box(X+2.105+v,yy+ax*(w/2+.17),z,.058,.14,2.55,'white')
     b.box(X+2.105,yy+ax*(w/2+.23),z+.64,3.61,.073,.075,'frame')
    if col in (1,5,8):
     for j in range(4):
      b.box(X+.85,yy+ax*(w/2+.33),j*4.15+4.52,1.23,.65,.61,'cool')
      b.box(X+.85,yy+ax*(w/2+.67),j*4.15+4.52,1.11,.04,.49,'graphite')
  for i in range(16):
   b.box(8+i*3,yy,h+.337,.036,w-.35,.02,'joint')
  b.box(9.6,yy,h+1.13,6.05,w*.54,2.25,'gray')
  b.box(9.6,yy,h+2.32,6.39,w*.54+.48,.25,'cream')
  for i in range(8):
   b.box(23+i*2.9,yy-1.3,h+1.02,1.6,1.73,1.37,'cool')
   b.cyl((23+i*2.9,yy-1.3,h+1.7),(23+i*2.9,yy-1.3,h+1.82),.687,'graphite',12)
  b.box(35,yy+.72,h+.68,32,.42,.54,'cream')
  b.cyl((14,yy,h+.3),(14,yy,h+4.3),.067,'black')
  b.beam((15.8,yy,h+.3),(14,yy,h+3.7),.05,.05,'frame')
 # South triangular court with paired paving medallions. Adjacent rear gallery.
 b.box(55,0,11.08,9.27,94.8,22.16,'gray')
 for i in range(5):
  b.box(59.7,0,2.57+i*4.14,.22,93.5,2.55,'blue')
 for j in range(31):b.box(59.87,-46.2+j*3.08,11.08,.33,.21,22.15,'cream')
 for sign in [-1,1]:
  b.box(49.83,22.4*sign,10.79,1.47,25.7,21.59,'stone')
  for i in range(5):
   b.box(48.93,22.4*sign,2.57+i*4.14,.39,24.6,2.75,'slate')
   b.box(48.36,22.4*sign,1.07+i*4.14,1.56,25.2,.22,'cream')
   b.box(47.71,22.4*sign,2.06+i*4.14,.066,25.2,.11,'graphite')
  for i in range(6):b.box(47.8,sign*(9.6+i*5),11,.69,.31,22,'cream')
  b.box(46.5,sign*18.36,11.63,4.45,5,23.26,'stone')
  glazing(b,44.22,sign*18.36,11.27,3.88,21.2,3,7)
  b.box(55,sign*44.74,22.24,9.68,5.15,.51,'cream')
 b.beam((7,-45.5,8.61),(56,-64.93,8.61),7,17.22,'gray')
 b.beam((7,-45.5,17.3),(56,-64.93,17.3),7.35,.34,'cream')
 b.box(55,-57,8.51,6,20,17.02,'stone')
 for i in range(4):
  b.beam((7,-49.4,2.34+i*4.08),(56,-68.83,2.34+i*4.08),.5,2.33,'blue')
  b.beam((7,-49.5,3.56+i*4.08),(56,-68.93,3.56+i*4.08),1.22,.23,'cream')
 for i in range(15):b.box(7+i*3.43,-49.65-i*1.36,8.61,.40,.7,17.21,'cream',-.38)
 b.finish()
 for sign,dept in [(-1,'数学与统计学院'),(1,'物理学院')]:
  b=B(S,dept+' · 入口石墙、叠窗、机架与竖向条带',M)
  # The two mirrored halves meet at the vertical slot in the shared central pier.
  for inner in [True,False]:
   off=0 if inner else 45.08
   ori=sign if inner else -sign
   def wall(x,y,z,dx,dy,dz,k):b.box(x,off*sign+ori*y,z,dx,dy,dz,k)
   H=21.95
   if not inner:
    wall(3.58,-.36,H/2,7.1,18.8,H,'stone')
    wall(3.55,-.36,H+.07,7.35,19.01,.21,'cream')
    wall(-.03,-5.61,H*.5,.18,8.01,H,'stone')
    wall(-.2,-5.95,H*.5,.26,2.24,H,'gray')
    for y in (-7.26,-4.62):wall(-.36,y,H/2,.22,.16,H,'cream')
    label(dept,M,-.497,sign*51.03,12.32,1.24,len(dept)*1.81,'golden')
   else:
    wall(3.58,4.78,H/2,7.11,9.56,H,'stone')
    wall(3.54,4.78,H+.081,7.36,9.56,.211,'cream')
   if inner:wall(-.13,2.04,H/2,.38,4.04,H,'stone')
   if not inner:wall(-.12,6.88,H/2,.38,5.06,H,'stone')
   for y in ((.05,9.42) if inner else (4.64,8.98)):wall(-.349,y,H/2,.115,.34,H,'cream')
   if inner:
    wall(-.08,8.05,H/2,.52,3.09,H,'gray')
    wall(-.29,8.11,H/2,.31,2.67,H,'stone')
    label(dept,M,-.584,sign*8.25,14.35,1.16,1.49*len(dept),'black')
    label('数 理 楼' if sign<0 else '物 理 楼',M,-.574,sign*6.98,14.35,.39,7.54,'frame')
   ac_axis = 5.213 if inner else 3.156
   wall(-.07,ac_axis,10.1,.28,2.46,19.46,'coal')
   for j in range(5):
    z=2.04+j*4.09
    for y in (ac_axis-.555,ac_axis+.555):
     ac(b,-.37,sign*off+ori*y,z-.52)
    wall(-.33,ac_axis,z-.95,.71,2.5,.187,'cool')
    wall(-.499,ac_axis,z+.59,.15,2.5,.083,'frame')
    for y in ((.981,2.974) if inner else (5.91,8.016)):
     wall(-.357,y,z+.12,.099,1.29,2.33,'coal')
     wall(-.414,y,z+.15,.041,1.154,2.166,rng.choice(('sky','slate','blue')))
     wall(-.465,y,z+.723,.078,1.155,.097,'white')
     wall(-.461,y,z-.167,.09,.055,1.52,'white')
     wall(-.463,y,z-.998,.25,1.34,.11,'cream')
   for j in range(11):
    wall(-.334,2.01 if inner else 6.91,1.827*j+.88,.026,3.88,.024,'gray')
    if not inner:wall(-.136,-2.74,1.827*j+.88,.025,3.91,.029,'gray')
   wall(-.15,6.86,.39,.44,5.09,.78,'gray')
  b.finish()
  b=B(S,dept+' · 三层玻璃门厅与深竖窗',M)
  b.box(8.6,22.4*sign,6.06,6.9,26.1,12.01,'slate')
  b.box(8.6,22.4*sign,12.21,7.87,26.72,.42,'cream')
  glazing(b,5.04,22.4*sign,6.03,26.06,11.24,16,6)
  b.box(4.68,22.4*sign,11.93,.97,26.51,1.89,'stone')
  for j in range(8):b.box(4.64,(22.34+j*1.835)*sign,5.61,.91,.57,10.93,'cream')
  b.box(4.78,17*sign,2.2,.56,6.06,3.41,'black')
  glazing(b,4.375,17*sign,2.15,5.36,3.15,6,2)
  for j in [-1,1]:
   b.box(3.78,sign*17+2.96*j,2.03,2.25,.39,3.45,'cream')
   b.box(3.981,sign*17+2.47*j,3.42,1.14,.08,.098,'XX_light_night')
   b.box(4.15,sign*17+j*.18,1.62,.106,.067,.85,'white')
  b.box(3.78,sign*17,3.74,2.52,6.32,.47,'cream')
  b.box(3.18,sign*17,3.50,.076,5.61,.063,'XX_light_night')
  b.box(4.29,sign*17,4.31,.12,5.33,.68,'frame')
  label(dept,M,4.202,17*sign,4.33,4.25,.46,'paint',pi,False)
  for j in range(5):
   b.box(3.55-j*.428,sign*18,.55-j*.101,2.14,13,.159,'gray' if j%2 else 'cream')
  # Skylight and badminton court axis.
  b.box(14.21,sign*19.4,11.51,5.3,12.61,.22,'sky')
  for j in range(9):b.box(14.21,sign*(13.2+j*1.55),11.682,5.5,.079,.135,'frame')
  for j in range(5):b.box(11.67+j*1.25,sign*19.4,11.69,.083,12.55,.164,'frame')
  b.finish()
  b=B(S,dept+' · 内院球场与外部景观',M)
  b.box(29,sign*22.45,.055,37,25.9,.091,'paving')
  b.box(29,sign*22.45,.11,13.87,17.11,.065,'clay')
  for j in (-1,1):
   x=29+j*3.25; y=sign*22.45
   b.box(x,y,.138,6.11,13.4,.053,'court')
   for dx in (-3.01,0,3.01):b.box(x+dx,y,.173,.062,13.36,.015,'white')
   for dy in [-6.62,-4.6,4.6,6.62]:b.box(x,y+dy,.173,6.09,.059,.017,'white')
   b.box(x,y,1.47,6.32,.06,.07,'white')
   b.box(x-3.13,y,.826,.077,.094,1.42,'frame')
   b.box(x+3.13,y,.826,.077,.094,1.42,'frame')
   for u in range(6):b.box(x,y,.92+.081*u,6.24,.025,.022,'black')
  b.box(2.24,22*sign,.042,6.11,25.02,.066,'paving')
  b.box(-4.1,21.5*sign,.049,7.01,30.65,.071,'paving')
  b.box(-7.3,17*sign,.043,6.73,9.92,.057,'paving')
  if sign<0:
   b.box(-14.06,-17,.044,7.12,7.26,.061,'paving')
   b.box(-13.2,-6,.045,4.29,15.06,.055,'paving')
  else:
   b.box(-12.21,17,.033,3.17,6.71,.022,'paving')
  for j in (-1,1):
   b.box(-10.2,(17+j*5.09)*sign,.094,5.91,.41,.072,'gray')
   b.box(-8.4,(17+j*5.09)*sign,.324,2.7,.64,.42,'park')
  for j in range(18):
   b.box(-4.19,(6.9+j*1.71)*sign,.087,6.8,.027,.021,'gray')
  for j in range(5):
   b.box(-5.91,(6+j*7.7)*sign,.698,.28,.26,1.08,'graphite')
   b.box(-5.91,(6+j*7.7)*sign,1.133,.31,.28,.11,'XX_light_night')
  for j in (7,28,39):
   lamp(b,-2.49,j*sign)
   bench(b,-4.6,j*sign)
  for j in (12,22,32):
   b.box(-6.01,sign*j,.136,1.42,1.42,.233,'gray')
   b.box(-6.01,sign*j,.23,1.34,1.34,.113,'park')
  b.finish()
 b=B(S,'数理楼 · 三角天井同心铺地',M)
 for xx in (30,43):
  for r in (1.24,2.35,3.72):
   for i in range(28):
    a=i*pi/14;d=(i+1)*pi/14
    b.beam((xx+r*cos(a),-51.04+r*sin(a),.091),(xx+r*cos(d),-51.04+r*sin(d),.091),.326,.044,'golden')
 b.finish()

def art():
 # Recessed art-school front. Big left cheek has tilted lozenges and diagonal reglets.
 K=basis(362,-80,radians(22))
 b=B(A,'建筑与艺术学院 · 院落、折线屋面与长廊',K)
 def wing(x,y,w,d,h,n):
  b.box(x,y,h/2,w,d,h,'art')
  b.box(x,y,h+.14,w+.49,d+.41,.36,'cool')
  b.box(x,y,h+.36,w-.12,d-.12,.15,'gray')
  for i in (-1,1):
   b.box(x,y+i*d/2,h+.55,w+.24,.19,.68,'cream')
   for j in range(n):
    z=(j+.5)*h/n
    b.box(x,y+i*(d/2+.07),z,w-.7,.18,h/n*.589,'slate')
    b.box(x,y+i*(d/2+.22),z+1.32,w-.36,.58,.127,'cream')
   for j in range(round(w/2.4)):
    b.box(x-w/2+.49+j*2.4,y+i*(d/2+.12),h/2,.104,.23,h,'frame')
   for j in range(7):b.box(x-8+j*2.74,y+.56,h+.71,1.64,1.44,.63,'cool')
 wing(31,46.54,53.8,11.5,18,4)
 wing(29.64,-19.89,59,14.63,21.4,5)
 wing(30.11,13.8,57.6,13.82,17.3,4)
 b.box(54,8.5,12.6,11.08,79,15.6,'cool')
 b.box(54,-2.72,2.43,11.08,56.56,4.86,'cool')
 b.box(54,43.04,2.43,11.08,9.92,4.86,'cool')
 for j in range(1,5):
  b.box(59.67,6,2.31+j*4.02,.34,72,2.47,'blue')
  b.box(48.31,6,2.31+j*4.02,.34,72,2.47,'blue')
 for j in range(29):b.box(59.84,6-35+2.5*j,12.64,.22,.14,15.41,'white')
 b.beam((4,54.9,9.75),(54,44.8,9.75),8.5,19.5,'art')
 for j in range(4):
  b.beam((4,59.24,2.62+4.83*j),(54,49.14,2.62+4.83*j),.19,2.36,'blue')
  b.beam((4,59.44,3.82+4.83*j),(54,49.34,3.82+4.83*j),.62,.14,'cream')
 for j in range(15):
  b.box(4+j*3.36,59.31-j*.68,9.75,.14,.39,19.5,'cream')
 # Link galleries at the bend, kept open at street level.
 for v in (-3,28):
  for h in (5.17,9.27,13.37):
   b.box(30,v,h,4.32,26.46 if v==28 else 20.75,.52,'art')
   for i in (-1,1):
    b.box(30+i*2.1,v,h+1.4,.121,20.75,.076,'frame')
    for j in range(11):b.box(30+i*2.1,v+j*2-10,h+.86,.079,.088,1.13,'graphite')
  for i in (-1,1):
   for j in (-1,1):b.box(30+i*1.64,v+(13.5 if v==28 else 6)*j,6.59,.61,.61,13.16,'cool')
 b.finish()
 b=B(A,'建筑与艺术学院 · 悬挑雨棚、斜分缝和异形窗',K)
 b.box(7.5,33.3,12.56,8.14,36.6,14.8,'art')
 b.box(7.5,21.1,2.62,8.14,12.2,5.24,'art')
 b.box(7.5,46.1,2.62,8.14,11,5.24,'art')
 for x in (5.18,9.87):
  for y in (27.37,40.48):
   b.box(x,y,2.58,.92,.88,5.16,'cool')
  b.box(x,34,5.102,.085,12.14,.11,'XX_light_night')
 b.box(6.14,-3.4,11.46,4.72,28.12,22.91,'stone')
 glazing(b,3.71,-4,10.48,19.1,20.24,13,8)
 for j in (-11,-4.5,2):
  b.box(3.27,j,10.2,.91,.81,20.39,'art')
 b.box(2.37,11.99,13.1,9.78,16.37,20.39,'art')
 b.box(2.37,11.99,2.5,7.72,14.8,5.1,'slate')
 b.box(-.31,-3.86,6.14,12.27,17.59,.92,'art')
 for y in (-10.62,.81):
  b.box(-3.73,y,2.88,.79,.92,5.76,'art')
  for x in (-4.,-1.,2.):b.cyl((x,y+1,5.61),(x,y+1,5.72),.224,'XX_light_night')
 for j in range(5):b.box(-4.8-j*.42,-4.6,.54-j*.09,3.72,12.25,.154,'cream')
 for j in range(5):glazing(b,-.081,-21.27,2.43+j*4.11,6.42,2.32,5,2)
 glazing(b,3.28,-4.48,2.77,10.43,4.46,8,2)
 for side in (-1,1):b.box(3.03,-4.48+.21*side,1.79,.11,.064,1.02,'white')
 for x0,z0,x1,z1 in [(4,16,10,3),(8,23,17,3),(15,23,20,11),(4,4,16,23),(5,23,13,3),(20,19,10,3),(19,23,20,16)]:
  b.beam((-2.55,x0,z0),(-2.55,x1,z1),.041,.047,'joint')
 for y,z,w,h in [(7.3,10.1,1.81,3.3),(15.7,19,1.07,2.66),(5.85,20.7,1.15,1.59)]:
  p=[(y-w*.54,z+h*.16),(y-w*.12,z-h*.61),(y+w*.58,z+h*.01),(y+w*.09,z+h*.63)]
  b.face([(-2.61,u,v) for u,v in p],'blue')
  for (u,v),(t,r) in zip(p,p[1:]+p[:1]):b.beam((-2.64,u,v),(-2.64,t,r),.188,.11,'frame')
  b.box(-2.67,y,z,.149,w*.9,.084,'frame')
 label('建筑与艺术学院',K,-2.67,12.33,13.7,1.12,9.29,'black')
 for j in range(1,4):glazing(b,3.27,33.1,j*4.43+2.28,24.72,2.56,11,2)
 glazing(b,3.27,22.44,2.28,7.14,2.56,4,2)
 glazing(b,3.27,45.7,2.28,6.04,2.56,3,2)
 b.box(-6.6,-2,.069,16.02,41.71,.083,'paving')
 b.box(-32.68,-4.49,.031,36.21,6.3,.041,'paving')
 for j in (-1,1):
  b.box(-32.68,-4.49+3.14*j,.052,36.26,.24,.054,'cream')
  lamp(b,-43.12,-4.49+3.9*j)
  lamp(b,-27.5,-4.49+4.1*j)
  bench(b,-13.45,-4.49+6.9*j)
 for i in (-11,10):lamp(b,-10,i)
 b.finish()
 # Detached annexes on the eastern edge of the academic lane.
 for x,y,a,w,d in [(438,-119,.34,19,38),(454,-257,.09,16,43)]:
  b=B(A,'沿街配楼 · 外遮阳与竖向楼梯间',basis(x,y,a))
  b.box(0,0,10,w,d,20,'cool')
  b.box(0,0,20.01,w+.34,d+.37,.31,'cream')
  b.box(0,0,20.3,w-.34,d-.37,.29,'gray')
  for i in (-1,1):
   for j in range(5):
    b.box(i*(w/2+.05),0,j*3.9+2.18,.18,d-1.17,2.45,'blue')
    b.box(i*(w/2+.21),0,j*3.9+3.41,.63,d-.55,.19,'cream')
    b.box(0,i*(d/2+.07),j*3.9+2.18,w-2.2,.19,2.25,'sky')
   for v in range(int(d/2)):b.box(i*(w/2+.22),v*2-d/2+1,10,.41,.13,20,'gray')
   b.box(i*(w/2+.61),-4,10,1.22,4.31,20,'slate')
  b.finish()
def block_a():
 # Official elevation: four occupied levels, three-storey pilasters, double-height
 # diamond screens, 11 central bays, a flat glazed canopy and recessed entry.
 b=B(N,'A座 · 北入口框架、菱纹遮阳与玻璃雨篷')
 b.box(0,146.44,9.04,44.27,.81,18.08,'gray')
 for side in (-1,1):
  for j in range(4):
   z=2.13+j*4.28
   b.box(12.94*side,146.89,z,13.97,.24,2.91,'blue')
   b.box(12.94*side,147.07,z+1.55,14.73,.32,.24,'cream')
   for p in range(10):b.box((6.44+p*1.44)*side,147.14,z,.083,.16,2.95,'white')
  for i in range(5):
   x=(5.83+4*i)*side
   b.box(x,147.68,9.03,.56,1.87,18.06,'cream')
   b.box(x,148.56,9.25,.097,.17,17.44,'stone')
   if i==4:continue
   v=x+2*side
   for p in (-1.41,0,1.41):b.box(v+p,147.41,7.64,.075,.11,5.91,'white')
   for j in range(11):b.box(v,147.45,5.01+j*.52,3.41,.11,.082,'cream')
   for j in range(3):
    z=5.28+j*1.57
    for q in (-1,1):
     b.beam((v,147.53,z),(v+q*1.32,147.53,z+.81),.091,.085,'white')
     b.beam((v+q*1.32,147.53,z+.81),(v,147.53,z+1.59),.091,.085,'white')
  b.box(12.59*side,147.18,.36,12.2,1.61,.61,'cream')
  b.box(12.59*side,147.18,.78,12.0,1.49,.44,'park')
 for z in (3.33,4.07,11.43,12.2,16.61,17.94):b.box(0,147.26,z,44.0,1.23,.29,'cream')
 for j in range(4):
  b.box(0,146.94,2.12+j*4.18,11.42,.22,3.47,'slate' if j==0 else 'sky')
  for i in range(7):b.box(-5.42+i*1.81,147.09,2.12+j*4.18,.097,.22,3.62,'white')
  b.box(0,147.12,2.76+j*4.18,11.2,.22,.136,'white')
 b.box(0,147.52,4.11,10,.42,.93,'stone')
 b.box(0,148.67,3.58,11,3.58,.157,'sky')
 for i in range(9):b.box(-5+i*1.25,148.57,3.52,.115,3.88,.21,'frame')
 b.box(0,147.16,1.61,6.9,.18,3.1,'black')
 for x in (-4.36,4.36):b.box(x,147.21,1.73,.74,.62,3.41,'stone')
 for i in range(7):
  b.box(-3.32+i*1.11,147.31,1.53,.1,.101,2.85,'graphite')
  if i!=6:b.box(-2.76+i*1.11,147.25,1.53,.99,.092,2.77,'slate')
 b.box(0,147.48,3.12,9.34,.076,.06,'XX_light_night')
 for j in range(3):b.box(0,148.23+j*.48,.338-.09*j,8.33,2.06,.146,'cool')
 b.box(0,150.61,3.97,3.23,.26,1.09,'cream')
 label('A座',I,0,150.769,3.96,1.77,.76,'red',pi/2,False)
 for i in (-1,1):
  b.box(i*.18,147.45,1.52,.069,.102,.987,'white')
  b.box(i*2.81,147.44,2.59,.75,.091,.21,'XX_light_night')
 # South entry where the player starts class.
 b.box(0,117.49,2.11,10.76,.31,4.19,'slate')
 for j in range(9):b.box(-5.05+1.26*j,117.22,2.11,.124,.16,4.21,'graphite')
 b.box(0,117.22,3.95,10.3,.24,.19,'XX_light_night')
 b.box(0,113.38,4.61,6.51,.24,.92,'frame')
 label('综合教学楼 A座',I,0,113.20,4.64,5.48,.53,'paint',-pi/2,False)
 for i in [-1,1]:
  b.box(i*8,151,.79,1.47,1.66,1.52,'coal')
  label('A座',I,i*8,151.86,.97,1.09,.63,'white',pi/2,False)
 b.finish()

def grounds():
 # Replant the two approaches to the seminar courts and true up C–D trees.
 replants=[tuple(pt(M,-6.01,j*sign,.29)) for sign in [-1,1] for j in (12,22,32)]
 replants.extend(tuple(pt(M,-4.76,j,.06)) for j in (-48,-40,-36,-3,3,36,40,48))
 replants.extend(tuple(pt(M,x,y,.10)) for y in [-31,31,-14,14] for x in (20.18,39.58))
 replants.extend(tuple(pt(basis(362,-80,radians(22)),-10.8,j,.02)) for j in (-23,-18,17,22,26,41,46))
 b=B(L,'C与D座 · 树池、护木支撑与行路边界')
 removed=0;upright=0
 for o in list(scene.objects):
  if o.type!='MESH' or len(o.data.polygons)>0 or 'size' not in o.data.attributes:continue
  if not o.users_collection or not o.users_collection[0].name.startswith('09'):continue
  m=o.data;v=array(m);sz=np.empty_like(v);rot=np.empty_like(v)
  m.attributes['size'].data.foreach_get('vector',sz.ravel());m.attributes['angles'].data.foreach_get('vector',rot.ravel())
  dead=[];keep=False
  for i,(x,y,z) in enumerate(v):
   h=sz[i,2]
   if -87<x<92 and -55<y<-6 and o.name.startswith(('tree','red')):
    rot[i,:2]=0
    sz[i,:2]=h
    if y>-15.11 and abs(x)<78 and abs(x)>18:
     # Formal allee. Trunks on axis rather than projecting into the path.
     y=-12.95;v[i,1]=y
    if x>37 and x<76 and -31<y<-22:
     x=39.06+round((x-39.06)/5.18)*5.18;v[i,0]=x;v[i,2]=.14;z=.14
    if h<3.72:
     sz[i]=max(h,3.82)
    if h>3 and -33.2<y<-8.3 and (x>36 or x<-22):
     for a in (0,2.094,4.188):
      b.beam((x+cos(a)*.63,y+sin(a)*.63,z+.05),(x+cos(a)*.11,y+sin(a)*.11,z+1.41),.058,.058,'wood')
     b.cyl((x,y,z+1.36),(x,y,z+1.43),.218,'frame')
    upright+=1;keep=True
   if (x-105)**2+(y+100)**2<64:
    dead.append(i);continue
   if abs(x)<12.39 and 143.01<y<158.8:
    dead.append(i);continue
   if 316<x<477 and -296<y<1:
    X,Y=inv(M,x,y)
    u,j=inv(basis(362,-80,radians(22)),x,y)
    clash=(-7.98<X<63.45 and -70<Y<57) or (-13.22<u<62.15 and -28<j<59)
    clash |= -30<X<-6.8 and 3.2<Y<31
    clash |= abs(x-438)<17 and abs(y+119)<24 or abs(x-454)<15 and abs(y+257)<26
    if clash:
     if replants and o.name.startswith('tree '):
      v[i]=replants.pop(0)
      sz[i]=rng.uniform(4.2,5.65)
      rot[i,:2]=0.;keep=True
     else:dead.append(i)
  if keep:
   write(m,v)
   m.attributes['size'].data.foreach_set('vector',sz.ravel());m.attributes['angles'].data.foreach_set('vector',rot.ravel())
   m.update()
  if dead:
   bm=bmesh.new();bm.from_mesh(m);bm.verts.ensure_lookup_table()
   bmesh.ops.delete(bm,geom=[bm.verts[i] for i in dead],context='VERTS')
   bm.to_mesh(m);bm.free();m.update();removed+=len(dead)
 print('upright CD',upright,'shifted or removed',removed,'pending',len(replants),flush=True)
 b.finish()
def cleanup():
 old='水上'+'图书馆'
 for table in [bpy.data.objects,bpy.data.meshes,bpy.data.collections,bpy.data.cameras,bpy.data.lights,bpy.data.materials,bpy.data.curves]:
  for data in table:
   if old in data.name:data.name=data.name.replace(old,'图书馆')
 for data in bpy.data.curves:
  if hasattr(data,'body'):data.body=data.body.replace(old,'图书馆')
 for name in ('东南岸 · 组团 1','东南岸 · 组团 2','东南岸 · 沿街院楼'):
  bpy.data.objects.remove(bpy.data.objects[name],do_unlink=True)
 # Remove the obsolete apron under the former footprints.
 cut(bpy.data.objects['院系散水、广场与踏步'].data,lambda f:f.calc_center_median().x>317 and f.calc_center_median().y<3)
cleanup();repair_bridge();grounds();science();art();block_a()
bpy.ops.outliner.orphans_purge(do_recursive=True)
for g in [T,S,A,N,L]:
 print(g,sum(len(o.data.polygons) for o in bpy.data.collections[g].objects))
bpy.ops.wm.save_as_mainfile(filepath=str(dest),compress=True)
print('Campus V3 ready', flush=True)
