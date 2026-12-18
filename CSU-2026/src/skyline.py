"""Intermediate-distance townscape. Real OSM streets and external footprints; inferred heights
and infill beyond the campus are scenery and can be switched off with this collection."""
from math import pi,tau,hypot,cos,sin,atan2,sqrt,exp
from pathlib import Path
from collections import defaultdict
import json,random,shapely as sh
from shapely import Polygon,Point,LineString
import kit,materials
from kit import Batch,instances
from campus import valid,merge,surface,parts,rect
from architecture import Local
import canopy
G='98 周边 · 街区、林带与天际线'
def mass(idx):
    b=Batch(None,'长沙 / 城市背景 · '+str(idx))
    floor=(5,7,9,13,18,26,31,7,6,19,11,8)[idx];h=floor*3.17
    wall=('wall','ivory','marble','concrete','brick','trim','tile','stone')[idx%8]
    b.box(0,0,h*.5-1.5,32,14,h+3,wall)
    b.box(0,0,h,32.6,14.7,.45,'trim')
    b.box(0,0,h+.3,31.8,13.9,.42,'roof')
    b.box(6,1,h+1.45,6,6,2.85,'concrete')
    for i in range(4):
        angle=i*pi/2
        w,d=(7,32) if i%2 else (16,14)
        l=Local(b,sin(angle)*d/2,-cos(angle)*d/2,0,angle)
        for k in range(floor):
            col=('window2','window','window3','glass2')[(k%5+idx+i)%4]
            l.box(0,-.033,k*3.17+1.71,w*2-1,.17,1.73,col)
            if idx%3==1:l.box(0,-.14,k*3.17+.72,w*2,.45,.22,'trim')
        for j in range(1,round(w/1.7)):
            l.box(2*w*j/round(w/1.7)-w,-.137,h*.5,.85 if j%3 else 1.51,.253,h,wall)
        if i%2==0:
            for u in (-8,8):
                l.box(u,-.62,h*.5,3.45,1.25,h,wall)
                for k in range(floor):
                    l.box(u,-1.31,k*3.17+1.7,2.69,.125,1.97,'window2')
                    l.box(u,-1.49,k*3.17+.63,3.68,.58,.159,'trim')
    return b.finish(source=True)
def build(c):
    d=json.loads((Path(__file__).resolve().parents[1]/'data'/(c.slug+'-surround.json')).read_text(encoding='utf8'))
    r=random.Random(3653)
    x0,y0,x1,y1=c.zone.bounds
    site=merge([c.zone]+[valid(p) for p in c.zone_extra])
    avoid=merge([site,c.houses,c.pave.buffer(.1)])
    outer=sh.box(-1600,-1600,1600,1600)
    def z(x,y):
        return -.092 if c.flat else max(-6,min(31,c.height(min(x1,max(x0,x)),min(y1,max(y0,y)))))-.151
    # Inner landscape, sealed without an overlapping ground plane
    b=Batch(G,'城区 · 建成区基面')
    surface(b,outer-site,z,'park',0 if c.flat else 22)
    surface(b,sh.box(-5200,-5200,5200,5200)-outer,lambda x,y:-6,'forest',0)
    b.finish()
    roads=[]
    for t in d['streets']:
        kind=t['kind']
        if kind in ('construction','steps','proposed','motorway_link'):continue
        line=LineString(t['pts'])
        if line.distance(avoid)>790:continue
        w={'primary':12,'secondary':8.4,'tertiary':9.1,'residential':6.1,'footway':2.3,'service':4.2,'trunk':13,'path':1.9}.get(kind,5.1)
        roads.append(line.buffer(w*.5,quad_segs=2))
    urban=merge(roads).intersection(outer)-avoid
    b=Batch(G,'城市道路 · 按外部路网铺设')
    surface(b,urban,lambda x,y:z(x,y)+.059,'asphalt',0 if c.flat else 7.8);b.finish()
    avoid=avoid.buffer(3)
    sh.prepare(avoid)
    blocked=[];typ=defaultdict(list)
    for obj in d['buildings']:
        geom=valid(obj['pts'])
        if geom.area<49 or geom.distance(site)>760 or geom.intersects(avoid):continue
        if not outer.contains(geom):continue
        obb=geom.minimum_rotated_rectangle
        if obb.intersects(avoid):continue
        corners=list(obb.exterior.coords)[:4]
        lengths=[(hypot(x-u,y-v),atan2(v-y,u-x)) for (x,y),(u,v) in zip(corners,corners[1:]+corners[:1])]
        w,a=max(lengths);depth=min(lengths)[0]
        if depth<3 or w>196:continue
        x,y=obb.centroid.coords[0]
        try:n=float(obj['levels'])
        except:n=r.choice([5,6,6,7,7,9,11,13,15] if geom.area<810 else [5,6,7,8,9,11])
        n=max(1,min(42,n));blocked.append(geom)
        choice=r.choice([0,1,2,7,8,10,11]) if n<12 else r.choice([3,4,5,6,9])
        height=(5,7,9,13,18,26,31,7,6,19,11,8)[choice]
        typ[choice].append(((x,y,z(x,y)),(0,0,a),(w/32,depth/14,n/height)))
    no=merge([avoid,urban.buffer(.52),merge(blocked).buffer(3)])
    # Distant residential groups, with the west bank hills kept clear.
    sh.prepare(no)
    proced=[]
    for j in range(827):
        x=r.uniform(-2180,2180);y=r.uniform(-2180,2180)
        if c.slug=='yuelu' and (y>405 or x<-440):continue
        if c.slug=='lunan' and y>600 and x<210:continue
        if c.slug=='kaifu' and -1450<x<-674:continue
        a=r.uniform(-.19,.23);t=r.choice([2,3,4,5,6,8,9,11]);w=r.uniform(.81,1.72);dep=r.uniform(.79,1.45)
        if hypot(x,y)<870 and t in (4,5,6,9):t=r.choice([1,2,7,8])
        for k in range(r.randint(1,4)):
            u=x+(w*34+13)*k*cos(a);v=y+(w*34+13)*k*sin(a)
            if site.distance(Point(u,v))<215 or sh.intersects_xy(no,u,v):continue
            if any((u-i)**2+(v-h)**2<44**2 for i,h in proced):continue
            proced.append((u,v))
            typ[t].append(((u,v,z(u,v)-.51 if max(abs(u),abs(v))<1590 else -6.1),(0,0,a),(w,dep,r.uniform(.91,1.09))))
    for i,arr in typ.items():instances(G,'城区 · 街坊 %02d · %d'%(i,len(arr)),mass(i),arr)
    b=Batch(G,'外围生活区 · 远景宅旁道路')
    for u,v in proced:
        if max(abs(u),abs(v))>1550:continue
        # Urban paving clusters break up repeated grass texture
        b.box(u,v,z(u,v)-.063,58,41,.18,'#85847d')
        b.box(u,v-16,z(u,v)+.063,65,6.56,.048,'asphalt')
    b.finish()
    near=site.buffer(818)
    sh.prepare(near);treebank=defaultdict(list)
    for j in range(29000):
        buf=270 if j<9700 else 820
        x=r.uniform(x0-buf,x1+buf);y=r.uniform(y0-buf,y1+buf)
        if not sh.contains_xy(near,x,y) or sh.intersects_xy(no,x,y):continue
        h=r.uniform(5.3,14.7) if j<9700 else r.uniform(9,19)
        treebank[j%4].append(((x,y,z(x,y)),(0,0,r.uniform(0,tau)),(h,h*.935,h)))
    for i,arr in treebank.items():instances(G,'街旁绿化 '+str(i),canopy.model('far',i),arr)
    b=Batch(G,'远山 · 光照轮廓')
    for j in range(3):
        def point(i):
            a=i*tau/206
            d=2550+j*860+75*sin(11*a+j)
            h=(61+47*j+28*sin(6*a+j*13)+19*cos(15*a+2*j)+9*sin(43*a+1.4*j)+4*sin(67*a))*(1.28-.38*cos(a))
            return d*cos(a),d*sin(a),h
        for i in range(206):
            p,q=point(i),point(i+1)
            b.face([(p[0]*.81,p[1]*.81,-13),p,q,(q[0]*.81,q[1]*.81,-13)],'hill'+str(j+1))
    b.finish()
    print('CONTEXT',len(blocked),'neighbour buildings',len(proced),'distant',flush=True)
