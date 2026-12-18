"""Xiaoxiang • common metric mesh and instance builders. Z up. All angles in radians."""
import bpy, math, random, os, sys
from math import sin,cos,tau
import numpy as np
from mathutils import Vector
from mathutils.geometry import tessellate_polygon
import materials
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
        distant=self.name.startswith(('长沙 / 城市背景','后湖片区与周边街道'))
        for m in self.mats:
            if distant and m in ('glass','glass2','glass3','window','mirr','window2','window3'):
                materials.PALETTE['city_'+m]=materials.PALETTE[m];m='city_'+m
            me.materials.append(materials.get(m))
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
trees=[]
def tree(x,y,size,kind='tree',z=0):
    trees.append((x,y,size,kind,z))
def instance(group,name,me,loc,rot=0,scale=(1,1,1)):
    o=add(name,me,group)
    o.location=loc
    o.rotation_euler[2]=rot
    o.scale=scale
    return o
def instances(group,name,me,items):
    """Point geometry / editable scale and euler attributes. Master is embedded as a node dependency."""
    if not items:return
    master=bpy.data.objects.new('原型 · '+name,me)
    pts=bpy.data.meshes.new(name+' · 种植点')
    pts.from_pydata([p[0] for p in items],[],[])
    for n,i in [('angles',1),('size',2)]:
        attr=pts.attributes.new(name=n,type='FLOAT_VECTOR',domain='POINT')
        attr.data.foreach_set('vector',np.asarray([p[i] for p in items],dtype=np.float32).ravel())
    obj=add(name,pts,group)
    mod=obj.modifiers.new('共享网格 · 旋转与尺度','NODES')
    nt=bpy.data.node_groups.new('散布 / '+name,'GeometryNodeTree')
    mod.node_group=nt
    for k in ('INPUT','OUTPUT'):nt.interface.new_socket(name='Geometry',in_out=k,socket_type='NodeSocketGeometry')
    def node(t,x,y):
        a=nt.nodes.new(t);a.location=(x,y);return a
    src=node('NodeGroupInput',-420,200);out=node('NodeGroupOutput',300,150)
    inst=node('GeometryNodeInstanceOnPoints',0,150)
    oi=node('GeometryNodeObjectInfo',-430,0)
    oi.inputs['Object'].default_value=master
    oi.inputs['As Instance'].default_value=True
    nt.links.new(src.outputs[0],inst.inputs['Points'])
    nt.links.new(oi.outputs['Geometry'],inst.inputs['Instance'])
    for j,(n,k) in enumerate([('angles','Rotation'),('size','Scale')]):
        a=node('GeometryNodeInputNamedAttribute',-225,-130-j*180)
        a.data_type='FLOAT_VECTOR';a.inputs['Name'].default_value=n
        nt.links.new(a.outputs['Attribute'],inst.inputs[k])
    nt.links.new(inst.outputs[0],out.inputs[0])
    return obj
