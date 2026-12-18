"""Xiaoxiang • common metric mesh and instance builders. Z up. All angles in radians."""
import bpy, math, random, os, sys
from math import sin,cos,tau
import numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon

import functools
def col(name):
    c=bpy.data.collections.get(name)
    if not c:
        c=bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(c)
    return c
def add(name,data,group):
    o=bpy.data.objects.new(name,data)
    col(group).objects.link(o)
    return o
class Batch:
    def __init__(self,group,name):
        self.group=group
        self.name=name
        self.v=[]; self.f=[]; self.mi=[]; self.mats={}
    def verts(self,ps,fs,m):
        i=len(self.v)
        self.v.extend(ps)
        self.f.extend(tuple(v+i for v in face) for face in fs)
        self.mi.extend([self.mats.setdefault(m,len(self.mats))]*len(fs))
    def face(self,ps,mat):
        i=len(self.v); self.v.extend(ps)
        self.f.append(tuple(range(i,len(self.v))))
        self.mi.append(self.mats.setdefault(mat,len(self.mats)))
    def box(self,x,y,z,sx,sy,sz,mat,a=0):
        c,s=cos(a)*sx*.5,sin(a)*sx*.5
        e,f=-sin(a)*sy*.5,cos(a)*sy*.5
        self.verts([(x+i*c+j*e,y+i*s+j*f,zz) for zz in (z-sz*.5,z+sz*.5) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],BOX,mat)
    def beam(self,p1,p2,width,height,mat):
        d=Vector(p2)-Vector(p1)
        if d.length_squared<1e-10: return
        d.normalize()
        v=Vector((-d.y,d.x,0)).normalized() if abs(d.z)<.999999 else Vector((1,0,0))
        h=d.cross(v)*(.5*height);v*=.5*width
        self.verts([tuple(Vector(p)+a) for p in [p1,p2] for a in (-v-h,v-h,v+h,-v+h)],BOX,mat)
    def cyl(self,p1,p2,r,mat,n=8,r2=None,caps=True):
        d=Vector(p2)-Vector(p1)
        if d.length_squared<1e-10:return
        d.normalize()
        v=d.orthogonal().normalized()
        h=d.cross(v)
        ring=[v*c+h*s for c,s in angles(n)]
        self.verts([tuple(Vector(p)+a*rad) for p,rad in [(p1,r),(p2,r if r2==None else r2)] for a in ring],tube(n,caps),mat)
    def poly(self,pts,z0,z1,mat):
        q=[(p[0],p[1]) for p in pts]
        if q[-1]==q[0]:q.pop()
        n=len(q)
        if n<3:return
        if sum(x*v-y*u for (x,y),(u,v) in zip(q,q[1:]+q[:1]))<0:q.reverse()
        self.verts([(x,y,z) for z in [z0,z1] for x,y in q],tube(n,True),mat)
    def finish(self,source=False):
        if not self.f:return
        me=bpy.data.meshes.new(self.name)
        me.from_pydata(self.v,[],self.f)
        for m in self.mats:me.materials.append(mat(m))
        if len(self.mats)>1:me.polygons.foreach_set('material_index',np.asarray(self.mi,dtype=np.int32))
        me.update()
        self.f.clear();self.v.clear();self.mi.clear()
        if source:return me
        return add(self.name,me,self.group)
BOX=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
@functools.lru_cache(None)
def angles(n):return [(cos(tau*i/n),sin(tau*i/n)) for i in range(n)]
@functools.lru_cache(None)
def tube(n,caps):
    return ([tuple(reversed(range(n))),tuple(range(n,2*n))] if caps else [])+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]

from pathlib import Path
import bmesh
from mathutils import Matrix
from math import radians,pi
R=Path(__file__).resolve().parents[2]
O=R/'模型与资料'
src=R/'models'/'原始'/'潇湘校区.blend'
bpy.ops.wm.open_mainfile(filepath=str(src),load_ui=False,use_scripts=False)
bpy.context.preferences.filepaths.save_version=0
s=bpy.context.scene
DEP='03W 西正门 ∙ 图书馆'
TXT='03T 铭牌和题字'
INS='03I 馆内 ∙ 门厅与阅览层'
STU='03S 摄影机与内景照明'
def get(k): return next(o for o in s.objects if k in o.name)
def vlist(m):
    v=np.empty((len(m.vertices),3),np.float32);m.vertices.foreach_get("co",v.ravel());return v
def vset(m,v):
    m.vertices.foreach_set("co",v.ravel());m.update()
def cut(m,reject):
    bm=bmesh.new();bm.from_mesh(m);bm.faces.ensure_lookup_table()
    bad=[f for f in bm.faces if reject(f)]
    bmesh.ops.delete(bm,geom=bad,context='FACES')
    bm.to_mesh(m);bm.free();m.update()
def original():
    bpy.data.objects.remove(get('西入口门廊与主体窗阵'),do_unlink=True)
    body=get('七层主体与四角石材').data
    # Open the solid shell and shorten the SW return to make the glazed recess.
    cut(body,lambda f: f.index<6)
    v=vlist(body);i=(v[:,0]<220.4)&(v[:,1]>11.8)&(v[:,1]<20.2)&(v[:,2]<33)&(v[:,0]>212.7)
    i &= (v[:,2]<31.44)|(v[:,2]>32.7)
    v[i,1]=12+(v[i,1]-12)*.254
    vset(body,v)
    m=get('北办公翼、设备层和竖向遮阳').data
    v=vlist(m);i=v[:,1]<76;v[i,1]=59.47+(v[i,1]-47.35)*16.53/28.65
    vset(m,v)
    m=get('半圆嵌石广场与入馆前庭').data
    cut(m,lambda f:203.5<f.calc_center_median().x<205.01 and 34.2<f.calc_center_median().y<44.4 and .082<f.calc_center_median().z<.9 and f.calc_area()<.15)
    v=vlist(m);i=(v[:,0]>196)&(v[:,0]<206)&(v[:,1]>25)&(v[:,1]<35)&(v[:,2]>=.119)
    v[i,1]-=14;vset(m,v)
    for o in s.objects:
        if o.type!='MESH' or 'size' not in o.data.attributes or len(o.data.polygons):continue
        m=o.data;v=vlist(m)
        i=(np.hypot(v[:,0]-201,v[:,1]-30)<3.7)
        j=(np.hypot(v[:,0]-189.43,v[:,1]-49)<1.)
        if i.any() or j.any():
            v[i,1]-=14;v[j,1]+=12;vset(m,v)
    print('Replaced western envelope',flush=True)
original()
def rgb(h):return tuple((k/255.)**2.2 for k in bytes.fromhex(h))
palette={
 'pale':('stone','ded7cf'), 'buff':('stone','cdc3b9'), 'grey':('stone','b1a89c'), 'trim':('stone','e8e1d7'),
 'step':('stone','bfb8aa'),'slate':('stone','797776'),'joint':('concrete','655f5a'),'dark':('concrete','232833'),'base':('stone','908c83'),
 'silver':('metal','abc0c6'), 'steel':('metal','53616a'),'nickel':('metal','c2beb4'),'alu':('metal','efebe2'),'gold':('metal','eec46b'),
 'pane':('glass','3f6175'),'ice':('glass','87adb2'),'mirror':('glass','314f66'),'blue':('glass','426473'),'frost':('glass','bbd0cc'),
 'night':('light','fff0bd'),'verm':('paint','e4392a'),'led':('light','ff4a24'),'paint':('paint','fbf9ea'),
 'rubber':('rubber','171c23'),'saddle':('fabric','322d2a'),'grass':('grass','76953e'),'leaves':('plant','445a23'),
 'cedar':('wood','84482f'),'label':('paint','272327'),'jade':('paint','538b89'),'indigo':('paint','313d4a'),
}
@functools.lru_cache(None)
def mat(n):
    if n in bpy.data.materials:return bpy.data.materials[n]
    kind,c=palette[n];m=bpy.data.materials.new('XX_'+kind+'_'+n)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    m.diffuse_color=(*rgb(c),1)
    def inp(k,v):p.inputs[k].default_value=v
    inp('Base Color',m.diffuse_color)
    inp('Roughness',.36)
    if kind=='stone':
        inp('Roughness',.59)
        nodes=m.node_tree.nodes;links=m.node_tree.links
        q=nodes.new('ShaderNodeTexCoord');q.location=(-900,110)
        tex=nodes.new('ShaderNodeTexNoise');tex.location=(-680,100)
        tex.inputs['Scale'].default_value=53;tex.inputs['Detail'].default_value=3
        bump=nodes.new('ShaderNodeBump');bump.location=(-400,-110)
        bump.inputs['Strength'].default_value=.21;bump.inputs['Distance'].default_value=.007
        links.new(q.outputs['Object'],tex.inputs[0]);links.new(tex.outputs[0],bump.inputs['Height']);links.new(bump.outputs[0],p.inputs['Normal'])
        ramp=nodes.new('ShaderNodeValToRGB');ramp.location=(-400,155)
        for e,w in zip(ramp.color_ramp.elements,[.775,1.14]):e.color=(*[x*w for x in rgb(c)],1)
        links.new(tex.outputs[0],ramp.inputs[0]);links.new(ramp.outputs[0],p.inputs[0])
    if kind=='glass':
        inp('Roughness',.112 if n!='frost' else .36)
        inp('Metallic',.38 if n!='ice' else .03)
        inp('Transmission Weight',.62 if n in ('ice','frost') else .09)
        inp('IOR',1.46)
    if kind=='metal':
        inp('Metallic',.75 if n in ('steel','silver','gold','nickel') else .275)
        inp('Roughness',.23 if n!='alu' else .34)
    if kind=='light':
        inp('Emission Color',(*rgb(c),1));inp('Emission Strength',2.15)
    return m

def batch(n,group=DEP):return Batch(group,'图书馆 ∙ '+n)
def finish(b,bevel=.0):
    o=b.finish()
    if bevel:
        mo=o.modifiers.new('切边微高光','BEVEL');mo.width=bevel;mo.segments=2;mo.limit_method='ANGLE'
        mo.harden_normals=True
    return o
def panel(b,x,X,y,Y,z,Z,m):
    b.box((x+X)*.5,(y+Y)*.5,(z+Z)*.5,X-x,Y-y,Z-z,m)
def tile(b,x,y,Y,z,Z,ny,nz,m='pale',d=.095,r=.017):
    panel(b,x+.064,x+d+.056,y,Y,z,Z,'joint')
    w=(Y-y)/ny;h=(Z-z)/nz
    for i in range(ny):
        for j in range(nz):
            b.box(x+d*.5,y+w*(i+.5),z+h*(j+.5),d,w-r,h-r,m)
def frame(b,x,y,Y,z,Z,n,r,m='pane',edge='steel',depth=.081,alt=False):
    dy=(Y-y)/n;dz=(Z-z)/r
    for i in range(n):
        for j in range(r):
            b.box(x+.03,y+(i+.5)*dy,z+(j+.5)*dz,.045,dy-.026,dz-.027,m if not alt else [m,'blue',m,'mirror',m][(7*i+3*j+i*j)%5])
    for i in range(n+1):b.box(x-.042,y+dy*i,(z+Z)/2,.148,depth,Z-z,edge)
    for i in range(r+1):b.box(x-.05,(y+Y)/2,z+dz*i,.156,Y-y,depth,edge)
def grill(b,x,y,z0,z1,w,rows=4,n=8):
    # Paired alternating I ornaments below the uninterrupted top openings.
    for i in range(n):
        u=y+w*(i/(n-1)-.5)
        b.box(x,u,(z0+z1)*.5,.129,.059,z1-z0,'alu')
        if i==n-1:continue
        for j in range(rows):
            q=(z1-z0)/rows;zc=z0+q*j
            bar=q*(.18 if i%2==0 else .28)
            for zz in (zc+bar,zc+q-bar):
                b.box(x+.004,u+w/(n-1)*.5,zz,.093,w/(n-1),.053,'alu')
    for j in range(rows+1):b.box(x+.08,y,z0+(z1-z0)*j/rows,.08,w+.1,.065,'nickel')
def rib(b,x,y,z,Z,w=.56):
    b.box(x+.68,y,(Z+z)/2,1.32,w,Z-z,'pale')
    b.box(x-.021,y,(Z+z)/2,.087,.094,Z-z,'joint')
    for sig in [-1,1]:
        b.box(x-.067,y+sig*w*.286,(Z+z)/2,.18,w*.432,Z-z,'trim')
    for i in range(1,round((Z-z)/1.23)):
        b.box(x-.159,y,z+(Z-z)*i/round((Z-z)/1.23),.006,w,.018,'base')
font=bpy.data.fonts.load('C:/Windows/Fonts/simkai.ttf')
def lettering(word,x,y,z,h,advance,m='gold',vertical=False):
    data=bpy.data.curves.new('铸字 · '+word,'FONT')
    data.body=word if not vertical else '\n'.join(word)
    data.align_x='CENTER';data.align_y='CENTER';data.font=font
    data.size=1.;data.space_line=1.09;data.resolution_u=4
    if h>.3:data.extrude=.022;data.bevel_depth=.004;data.bevel_resolution=1
    o=add('题字 · '+word,data,TXT);data.materials.append(mat(m))
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),depsgraph=dg)
    v=vlist(me);mi=v.min(0);ma=v.max(0)
    w=h if vertical else advance*len(word)
    v-=(mi+ma)*.5;v[:,0]*=w/(ma[0]-mi[0]);v[:,1]*=(advance*len(word) if vertical else h)/(ma[1]-mi[1]);v[:,2]*=h
    vset(me,v)
    obj=add('铭牌 · '+word,me,TXT);obj.location=(x,y,z)
    obj.rotation_mode='QUATERNION';obj.rotation_quaternion=Matrix(((0,0,-1),(-1,0,0),(0,1,0))).to_quaternion()
    bpy.data.objects.remove(o,do_unlink=True);bpy.data.curves.remove(data)
C=43.3
def elevation():
    b=batch('门厅上部 ∙ 十一开间与双层遮阳')
    # Low walls either side of the open west vestibule. The main volume is hollow up to the lightwell.
    panel(b,216,264.9,12.44,75.56,20.25,31.64,'pale')
    panel(b,216,264.8,12.46,75.5,.93,1.923,'slate')
    for y,Y in [(12.4,40.35),(46.25,75.58)]:panel(b,216,218.58,y,Y,1.91,20.27,'buff')
    panel(b,216,218.58,40.3,46.3,5.55,20.26,'buff')
    panel(b,213.51,216.12,27.09,59.51,8.74,31.57,'pale')
    panel(b,212.25,213.6,27.1,59.5,8.73,9.17,'buff')
    panel(b,212.85,215.95,27.04,59.56,31.04,33.02,'pale')
    tile(b,212.62,27.07,59.53,30.62,33.06,22,3)
    frame(b,213.15,27.1,59.5,28.94,30.62,22,1,'mirror',alt=True)
    b.box(212.95,C,30.09,.23,32.4,.115,'nickel')
    dy=32.4/11
    for i in range(12):
        y=27.1+dy*i
        rib(b,211.45,y,8.63,29.08,.545)
        b.box(212.9,y,29.925,.42,.20,2.14,'pale')
        if i==11:break
        k=y+dy/2
        for sign in [-1,1]:b.box(212.96,k+sign*.23,29.73,.33,.085,1.96,'alu')
        panel(b,212.19,213.5,y+.08,y+dy-.08,27.03,29.41,'pale')
        tile(b,211.98,y+.22,y+dy-.22,27.09,29.36,2,3)
        frame(b,213.35,y+.22,y+dy-.22,9.1,27.12,2,5,'pane',alt=True)
        for j in range(5):
            h=9.14+j*3.7
            b.box(212.99,k,h,.97,dy-.28,.79,'buff')
            b.box(213.11,k,h+2.9,.22,dy-.35,.089,'steel')
        grill(b,212.055,k,9.01,25.,dy-.7)
    finish(b,.009)
    b=batch('南侧石框 ∙ 通高玻璃楼梯塔与悬廊')
    panel(b,211.08,218.68,20.1,26.95,.2,37.46,'pale')
    tile(b,210.86,20.1,26.95,30.63,37.5,5,8,'buff')
    tile(b,210.89,25.04,27.18,.27,30.64,2,33)
    tile(b,210.9,23.14,23.82,.27,30.72,1,34)
    frame(b,210.81,23.66,25.14,.56,37.52,1,17,'mirror','steel',.09)
    frame(b,210.82,20.04,23.05,.67,30.64,2,14,'blue',alt=True)
    for i in range(4):
        for j in range(7):b.box(211.81+i*1.868,19.986,3.28+j*4.19,1.83,.091,4.14,'mirror' if (i+j)%3 else 'pane')
    for j in range(15):b.box(214.96,19.91,1.18+j*2.11,8.03,.14,.102,'steel')
    for i in range(5):b.box(211+i*1.96,19.913,15.74,.09,.13,29.38,'steel')
    panel(b,212.75,216.1,13.27,20.46,24.48,31.54,'trim')
    frame(b,212.61,13.66,20.46,25.28,27.62,6,1,'blue','nickel')
    frame(b,215.74,13.88,20.19,5.17,23.83,5,6,'mirror','steel',.124,True)
    for i in range(6):b.box(215.06,14+i*1.208,14.5,.14,.07,18.27,'silver')
    frame(b,215.75,13.9,20.1,1,5.17,5,1,'mirror')
    panel(b,212.45,216.21,12,13.95,1.17,27.94,'pale')
    finish(b,.013)
elevation()

def west():
    b=batch('正门台阶 ∙ 花岗岩踏面与分缝')
    for i in range(12):
        x=203.35+i*.38;h=.136+(i+1)*.15
        panel(b,x,x+.38,27.22,59.38,.115,h,'step')
        b.box(x+.023,C,h-.017,.061,32.16,.04,'buff')
        for q in range(1,22):
            y=27.22+q*32.16/22
            b.box(x+.196,y,h-.0002,.365,.017,.009,'slate')
            b.box(x-.001,y,h-.074,.007,.016,.14,'slate')
    panel(b,207.91,218.99,27.22,59.38,.11,1.936,'step')
    for i in range(19):b.box(208.15+i*.56,C,1.938,.013,32.1,.006,'grey')
    for i in range(27):b.box(211.64,27.4+i*1.195,1.937,7.15,.014,.008,'grey')
    for side in (-1,1):
        y=C+side*16.285
        b.beam((203.43,y,.29),(207.93,y,1.99),.26,.19,'base')
        b.box(210.59,y,1.047,5.43,.26,1.864,'buff')
        for i in range(6):
            x=204.04+i*1.67;z=min(1.917,.32+(x-203.45)*.38)
            b.cyl((x,y,z-.2),(x,y,z+1.),.039,'silver',10)
        for h in (.52,1.02):
            b.cyl((203.55,y,.305+h),(207.94,y,1.96+h),.037,'silver',12)
            b.cyl((207.94,y,1.96+h),(212.92,y,1.96+h),.037,'silver',12)
    finish(b,.008)
    b=batch('首层门面 ∙ 磨砂玻璃、明框和折扇门')
    for sign in [-1,1]:
        l,r=sorted((C+sign*5.675,C+sign*16.1))
        frame(b,213.55,l,r,2.05,5.07,9,1,'frost','steel',.053)
        b.box(213.444,(l+r)/2,3.11,.018,r-l,.05,'silver')
        for i in range(8):
            y=l+(r-l)/8*(i+.5)
            b.box(213.428,y,3.147,.018,.031,.06,'label')
        y=C+sign*5.27
        tile(b,213.22,y-.41,y+.41,1.96,5.28,1,4,'buff')
        for u in ([y-.186,y+.186] if sign==1 else [y]):
            b.box(213.14,u,3.557,.084,.344,2.82,'nickel')
        panel(b,213.62,218.88,y-.2,y+.2,1.94,5.69,'grey')
        y=C+sign*4.26
        frame(b,211.92,y-.65,y+.65,1.98,4.88,1,1,'ice','nickel',.078)
        b.box(212.85,y+sign*.67,3.43,1.86,.08,2.96,'ice')
        for j in range(3):
            for k in [-1,1]:
                u=C+sign*3.52-sign*j*.152+sign*k*.041
                b.box(212.25,u,3.415,.715,.048,2.866,'ice',k*.146)
                for xx in (211.88,212.61):
                    b.box(xx,u+k*(xx-212.25)*.147,3.415,.067,.057,2.886,'silver')
                for zz in (2.02,4.82):b.box(212.25,u,zz,.789,.058,.077,'steel',k*.146)
        for u in (y+sign*.69,y-sign*.69,C+1.47*sign):
            b.box(211.927,u,3.41,.11,.088,2.96,'silver')
            for z in (2.95,3.42):b.cyl((211.76,u,z),(211.93,u,z),.017,'silver',10)
            b.cyl((211.762,u,2.85),(211.762,u,3.5),.023,'silver',10)
    b.box(212.8,C,4.954,2,10.03,.138,'silver')
    b.box(215.13,C,5.266,6.98,9.97,.4,'buff')
    b.box(213.34,C,5.261,.182,32.16,.774,'buff')
    b.box(211.587,C,5.314,.18,9.5,.577,'dark')
    b.box(215.72,C,2.007,4.8,5.26,.031,'indigo')
    for j in range(7):
        b.box(214.05+j*.63,C,5.051,.045,8.63,.034,'night')
    for y in (27.22,31.53,35.4,39.47,43.3,47.13,51.2,55.07,59.38):
        b.box(213.66,y,7.307,.67,.435,3.24,'pale')
    frame(b,213.55,27.2,59.4,5.97,8.87,24,1,'mirror','steel',.045,True)
    for sign in [-1,1]:
        b.box(213.29,C+sign*16.055,5.45,1.26,.67,7.14,'pale')
    finish(b,.012)
    for msg,y in [('高校国家知识产权信息服务中心',48.756),('教育部科技查新工作站',48.384),('中南大学图书馆',38.03)]:
        lettering(msg,213.084,y,3.58,.189 if y>40 else .228,.184 if y>40 else .296,'label',True)
    lettering('知 行 合 一　 经 世 致 用',211.472,C,5.318,.335,.414,'led')
    # The game transitions to the detailed hall on E. Give the threshold architectural depth.
    b=batch('门后预览', '03G 门厅预览')
    b.box(218.53,C,3.43,.06,9.83,3.13,'slate')
    for j in range(6):
        y=C+1.29*(j-2.5)
        b.box(217.693,y,2.36,1.3,.225,.876,'silver')
        b.box(217.42,y,2.817,.682,.18,.047,'dark')
        b.box(217.26,y,2.85,.14,.148,.04,'jade')
        b.box(218.431,y,3.748,.074,.155,2.27,'pale')
    o=b.finish();o.name='西门门后 ∙ 游戏过渡';o.hide_render=True;o.hide_viewport=True
    b=batch('雨棚 ∙ 分片点支玻璃与悬臂不锈钢驳接爪')
    for i in range(23):
        y=27.4+31.8*i/22
        b.beam((213.63,y,5.66),(210.73,y,5.91),.097,.17,'steel')
        b.beam((213.53,y,5.858),(210.71,y,5.963),.135,.073,'silver')
        for xx in [211.13,212.86]:
            for sign in (-1,1):
                b.cyl((xx,y,5.894),(xx,y+.131*sign,6.043),.022,'steel',8)
                b.cyl((xx,y+.131*sign,6.015),(xx,y+.131*sign,6.142),.024,'silver',8)
                b.cyl((xx,y+.131*sign,6.114),(xx,y+.131*sign,6.13),.063,'steel',10)
        if i<22:b.box(212.02,y+31.8/44,6.092,3.255,31.8/22-.035,.047,'ice')
    for x in [210.635,211.92,213.41]:b.cyl((x,27.27,5.988),(x,59.33,5.988),.028,'silver',12)
    finish(b,.005)
west()

def wings():
    b=batch('北馆 ∙ 方柱列廊、外梯与阳台')
    panel(b,194.88,197.89,59.48,78.36,18.76,20.74,'pale')
    tile(b,194.66,59.48,78.36,18.74,20.75,12,3)
    panel(b,194.77,197.78,59.53,60.3,.135,18.86,'trim')
    for i in range(7):
        y=59.87+i*3.02
        b.box(195.715,y,10.03,1.65,.574,18.87,'pale')
        tile(b,194.737,y-.296,y+.296,.42,18.85,1,23,'trim')
        if i==6:continue
        frame(b,196.55,y+.295,y+2.77,2,18.76,2,4,'mirror')
        grill(b,194.974,y+1.49,10.68,17.43,2.17,2,7)
        b.box(195.05,y+1.49,10.68,.22,2.52,.143,'nickel')
    for j in range(23):
        y=60.4+j*.706
        h=.365+j*.191
        b.box(195.781,y,h,1.97,.713,.212,'pale')
        b.box(194.693,y,h+.41,.17,.724,.776,'buff')
    for i in range(7):
        y=60.55+i*2.59;z=.56+i*.7
        b.cyl((194.576,y,z),(194.576,y,z+.994),.036,'silver',8)
    for k in (.7,1.,1.33):
        b.cyl((194.576,60.52,.55+k),(194.576,76,4.771+k),.031,'steel',10)
    for i in range(10):
        y=78.4+i*3.02
        b.box(195.985,y,10.06,2.405,.55,19.22,'pale')
        frame(b,196.51,y+.19,y+2.94,.72,19.21,2,5,'blue')
        grill(b,195.18,y+1.491,1.21,17.25,2.327,4,7)
        tile(b,194.85,y,y+3.02,18.42,19.83,2,2)
    panel(b,194.9,197.91,108.28,109.29,.04,19.83,'pale')
    panel(b,193,194.77,59.57,75.4,.125,1.39,'grey')
    tile(b,192.91,59.57,75.4,.164,1.401,12,2)
    for j in range(38):b.box(193.91,59.9+j*.397,1.656,1.41,.462,.61+sin(j*11)*.09,'leaves')
    lettering('图书馆',192.837,63.345,.864,.749,.91,'silver')
    finish(b,.009)
    b=batch('中南讲堂 ∙ 凹缝石材与八跨门廊')
    tile(b,209.93,-31.3,13.73,12.147,15.346,31,4,'pale')
    for j in range(9):
        y=10.91-5.14*j
        b.box(210.23,y,7.11,1.812,1.124,12.31,'pale')
        tile(b,209.102,y-.591,y+.591,1.093,14.056,1,16,'pale')
        b.box(209.053,y,7.702,.083,.139,11.5,'slate')
        for gap in (-.31,.31):
            b.box(209.038,y+gap,7.515,.11,.443,12.9,'pale')
        if j==8:continue
        k=y-2.57
        frame(b,211.283,y-4.69,y-.45,1.2,4.94,3,1,'ice','nickel')
        frame(b,211.361,y-4.69,y-.45,8.36,11.456,2,1,'ice','nickel')
        panel(b,210.67,211.97,y-4.55,y-.55,4.96,8.37,'buff')
        tile(b,209.385,y-4.55,y-.55,11.39,13.906,3,3,'pale')
        b.box(210.15,k,11.87,1.34,4.18,.863,'buff')
        if j in range(2,6):lettering('中南讲堂'[j-2],209.224,k,12.78,1.52,1.62)
    for j in range(6):
        h=.14+.164*(j+1)
        panel(b,206.83+.36*j,209.083,-30.85,11.65,.119,h,'step')
    finish(b,.011)
wings()
def plaza():
    b=batch('广场 ∙ 径向木座椅、植坡与防撞锥')
    for j in range(92):
        a=tau*j/92
        x=201+4.245*cos(a);y=16+4.245*sin(a)
        b.box(x,y,.459,.496,.268,.457,'cedar',a)
    b.cyl((201,16,.779),(201,16,1.531),3.72,'grass',56,1.35)
    b.cyl((201,16,1.525),(201,16,1.687),1.36,'grass',42,.46)
    for i in range(13):
        x=194.63;y=19.4+i*4.56
        if 39<y<48 or y>58:continue
        b.box(x,y,.168,.413,.41,.061,'rubber')
        h0=.199
        for j,(m,h) in enumerate(zip(['rubber','paint','verm' if i%3 else 'rubber','paint','rubber'],[.174,.122,.157,.127,.106])):
            b.cyl((x,y,h0),(x,y,h0+h),.19-.17*h0,m,14,.19-.17*(h0+h))
            h0+=h
    finish(b,.007)
    b=batch('自行车区 ∙ 电瓶车与车架')
    rng=random.Random(21155)
    for row in range(3):
        for j in range([14,11,8][row]):
            x,y=[(190.35,60.65+j*.957),(187.69,61.43+j*.943),(204.09,21.681+j*.765)][row]
            if rng.random()<.11:continue
            t=rng.uniform(-.16,.17)+(.61 if row==2 else .0)
            def loc(u,v,k):return (x+u*cos(t)-v*sin(t),y+u*sin(t)+v*cos(t),k+.119)
            paint=rng.choice(['indigo','jade','paint','indigo','verm','silver'])
            for u in (-.594,.594):
                b.cyl(loc(u,-.094,.245),loc(u,.094,.245),.226,'rubber',12)
                b.cyl(loc(u,-.105,.245),loc(u,.105,.245),.125,'silver',12)
            b.box(*loc(-.344,0,.486),.788,.42,.42,paint,t)
            b.box(*loc(-.29,0,.752),.801,.406,.133,'saddle',t)
            b.box(*loc(.189,0,.234),.616,.393,.094,'steel',t)
            b.beam(loc(.496,0,.244),loc(.582,0,.872),.381,.196,paint)
            b.beam(loc(.607,0,.619),loc(.492,0,1.021),.057,.052,'steel')
            b.beam(loc(.488,-.365,.99),loc(.488,.365,1.00),.047,.036,'rubber')
            b.box(*loc(.592,0,.844),.16,.27,.095,'silver',t)
            for sign in (-1,1):
                b.cyl(loc(.515,.211*sign,.992),loc(.61,.347*sign,1.22),.013,'steel',6)
                b.box(*loc(.602,.349*sign,1.212),.052,.147,.091,'steel',t)
    finish(b,.024)
plaza()

def interior():
    import shutil
    f=O/'一层空间.glb'
    if (R/'work/hall.glb').exists():shutil.copyfile(R/'work/hall.glb',f)
    if not f.is_file():raise RuntimeError(f)
    # GLB is Y-up in metres; after Blender's importer Z is up.
    old=set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(f),import_pack_images=True)
    born=set(bpy.data.objects)-old
    root=add('室内 • 西门、咨询与阅览、庭院',None,INS)
    for ob in born:
        for c in list(ob.users_collection):c.objects.unlink(ob)
        col(INS).objects.link(ob)
        if not ob.parent:ob.parent=root
    root.location=(241,C,1.94);root.scale=(44/66,1,1)
    b=batch('西门通道至闸机',INS)
    b.box(216.185,C,1.907,5.72,6.83,.062,'buff')
    for y in [40.38,46.22]:
        b.box(216.24,y,3.627,5.61,.118,3.501,'trim')
    b.box(216.44,C,5.25,5.21,6.02,.256,'pale')
    finish(b)
    for name,x,y,z,w,l,energy in [
        ('迎宾',216,C,4.972,4,4.9,216),('入口长厅',223.36,43.45,10,6.6,29,2800),
        ('树池',223.47,57,10.19,4.9,6,1300),('长廊',239,41.35,5.589,24,4.31,1680),
        ('总台',232.68,35.32,5.63,6.83,5.72,639),('展厅',236.81,23,5.59,8,15.6,1100),
        ('侧厅',231,58.7,5.58,6,26,1450),('书架',241.42,59,5.58,8,27,1730),
        ('庭院漫射天光',252,60.4,20.02,7.58,26.4,8600),('阅览区',253.2,28.55,5.572,18,23,2100)]:
        a=bpy.data.lights.new(name,'AREA');a.shape='RECTANGLE';a.size=w;a.size_y=l;a.energy=energy
        a.color=(.89,.94,1.) if z>12 else (1,.957,.91)
        o=add(name,a,STU);o.location=(x,y,z)
    print('Hall imported',len(born),flush=True)
interior()
def cam(name,a,b,lens=23,shift=0):
    d=bpy.data.cameras.new(name);d.lens=lens;d.shift_y=shift;d.clip_end=3500
    c=add(name,d,STU);c.location=a;c.rotation_euler=(Vector(b)-Vector(a)).to_track_quat('-Z','Y').to_euler()
    return c
front=cam('01 西门正立面',(158,43.3,2.15),(213,43.3,2.15),23,.165)
angle=cam('02 树池与讲堂',(140,-2,4.75),(213,37,4.75),30,.14)
cam('03 玻璃雨棚',(202.8,51,2.31),(213.4,43.3,5.48),18,.1)
cam('04 天窗与报告厅',(115,-64,50),(228,37,12),38)
cam('05 门厅树池',(223.55,42.27,3.625),(223.44,59,4.63),19,.028)
cam('06 文化长廊',(228.47,41.25,3.5),(249,41.25,3.49),19,.033)
cam('07 书庭',(252.05,48.84,3.43),(252,70.0,5.2),17,.118)
cam('08 东岸回望',(351,9,10),(245,38,8),31,.077)
s.camera=front
for mark in s.timeline_markers:
    if mark.camera:mark.camera=None
s['图书馆说明']='X 增大向东。西门中心 (212,43.3)，向东进馆。独立机位在 03S。实景参照与室内设计推拟见依据.md。'
bpy.context.view_layer.update()
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':area.spaces.active.region_3d.view_perspective='CAMERA'
if os.environ.get('NO_CAMPUS')!='1':
    bpy.ops.wm.save_as_mainfile(filepath=str(R/'models'/'潇湘校区.blend'),compress=True)
print('Full model saved',flush=True)
# Isolated presentation file. Retain library, its embankment, the east bridge and the forecourt.
targets=[o for o in bpy.data.objects if not any(c.name.startswith('03') for c in o.users_collection)]
bpy.data.batch_remove(ids=targets)
for c in list(bpy.data.collections):
    if not c.name.startswith('03') and not len(c.all_objects):bpy.data.collections.remove(c)
s.world=bpy.data.worlds.new('远山晴昼');s.world.use_nodes=True
w=s.world.node_tree;bg=w.nodes['Background']
sky=w.nodes.new('ShaderNodeTexSky');sky.sky_type='NISHITA';sky.sun_elevation=radians(30);sky.sun_rotation=radians(221)
sky.sun_disc=False;sky.altitude=300;sky.dust_density=.66
w.links.new(sky.outputs['Color'],bg.inputs['Color']);bg.inputs[1].default_value=.29
l=bpy.data.lights.new('斜阳','SUN');l.energy=3.45;l.angle=.045;l.color=(1.,.88,.737)
o=add('斜阳',l,STU);o.rotation_euler=Vector((1,.48,-.74)).to_track_quat('-Z','Y').to_euler()
b=batch('建筑摄影 ∙ 灰瓦面',STU)
b.box(114,40,-.137,162.94,180,.27,'base')
for i in range(77):
    b.box(147+i*.62,40,.002,.012,173,.007,'slate')
for i in range(140):b.box(170.53,-39+i*1.04,.001,49.22,.014,.009,'slate')
b.box(116,22,-1.474,700,630,.152,'mirror')
finish(b)
# Shade tree of the southwest circular bench, only needed for the isolated model.
b=batch('前庭 ∙ 香樟',STU)
rng=random.Random(329843)
for key,code in [('bark','5d493b'),('a','5e7435'),('b','506833'),('c','85964e'),('d','435526')]:
    palette['tree_'+key]=('wood' if key=='bark' else 'plant',code)
def branch(p,theta,tilt,r,depth):
    d=Vector((cos(theta)*sin(tilt),sin(theta)*sin(tilt),cos(tilt)))
    q=p+d*(.779+depth*.34)*rng.uniform(.78,1.17)
    b.cyl(p,q,r,'tree_bark',9,r*.681)
    if depth:
        for i in range(3):
            branch(q,theta+tau*i/3+rng.uniform(-.6,.6),rng.uniform(.34,1.4),r*.57,depth-1)
    else:
        for j in range(25):
            base=q+Vector((rng.uniform(-.47,.47),rng.uniform(-.47,.47),rng.uniform(-.37,.32)))
            a=rng.random()*tau
            v=Vector((cos(a),sin(a),rng.uniform(-.6,.6)))
            b.cyl(q,base+v*.52,.007,'tree_bark',4,.003,False)
            for k in range(7):
                t=base+v*(k*.082)
                w=a+(-1)**k*rng.uniform(.74,1.55)
                u=Vector((cos(w),sin(w),rng.uniform(-.41,.56)))*.213
                side=Vector((-sin(w),cos(w),rng.uniform(-.55,.55)))*.066
                b.face([t,t+u*.51-side,t+u,t+u*.51+side],rng.choice(['tree_a','tree_b','tree_c','tree_d']))
b.cyl((201,16,1.48),(201.12,16,2.95),.414,'pale',16,.333)
branch(Vector((201.12,16,2.91)),1.09,.086,.343,4)
finish(b)
s.use_nodes=False;s.render.use_compositing=False;s.render.use_sequencer=False
s.render.resolution_x=2400;s.render.resolution_y=1350;s.render.resolution_percentage=100
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.render.film_transparent=False;s.render.engine='CYCLES';s.cycles.samples=30;s.cycles.use_denoising=True
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast';s.view_settings.exposure=.04
s.camera=front
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=str(O/'潇湘图书馆.blend'),compress=True)
print('READY',len(s.objects),flush=True)

