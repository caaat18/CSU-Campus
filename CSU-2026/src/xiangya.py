"""Shared details across the two schools of medicine."""
from math import sin,cos,hypot,atan2,pi,tau
import json,random,math
from pathlib import Path
import shapely as sh
from shapely import Polygon
from architecture import Local
from kit import Batch
import kit
from campus import valid,parts,rect
ROOT=Path(__file__).resolve().parents[1]
traces=json.loads((ROOT/'data'/'inscriptions.json').read_text(encoding='utf8'))
def inscription(L,k,x,y,z,width,mat,depth=.059):
    # Front and back are constrained Delaunay meshes. Counters remain true holes.
    for ring,*holes in traces[k]:
        geo=Polygon(ring,holes).buffer(0)
        for p in parts(geo):
            if p.geom_type!='Polygon':continue
            for t in sh.constrained_delaunay_triangles(p).geoms:
                arr=[(x+u*width,z+v*width) for u,v in list(sh.orient_polygons(t).exterior.coords)[:-1]]
                L.face([(u,y-depth,v) for u,v in arr],mat)
                L.face([(u,y,v) for u,v in reversed(arr)],mat)
            for boundary in [p.exterior]+list(p.interiors):
                a=list(boundary.coords)
                for (u,v),(w,h) in zip(a,a[1:]):
                    L.face([(x+u*width,y,z+v*width),(x+w*width,y,z+h*width),(x+w*width,y-depth,z+h*width),(x+u*width,y-depth,z+v*width)],mat)
def read(c):
    data=json.loads((ROOT/'data'/(c.slug+'-campus.json')).read_text(encoding='utf8'))
    c.boundary=data['boundary'];c.nature=.0047
    return data
def boxof(ps):
    q=valid(ps).minimum_rotated_rectangle
    p=list(q.exterior.coords)
    sides=sorted((hypot(i-x,j-y),atan2(j-y,i-x)) for (x,y),(i,j) in zip(p,p[1:]))
    return q.centroid.x,q.centroid.y,sides[-1][0],sides[0][0],(sides[-1][1]+pi/2)%pi-pi/2
def coords(ps):
    q=valid(ps)
    return list(sh.orient_polygons(q).exterior.coords)[:-1]
def block(c,d,idx,f,style='dorm',roof='flat',name=None,h=None):
    b=d['buildings'][idx];ps=b['pts']
    x,y,w,l,a=boxof(ps)
    tag=name or b['label'] or '校舍 %02d'%idx
    return c.block(tag,x,y,w,l,f,style=style,a=a,h=h,roof=roof)
def articulated(c,name,ps,f,h=3.67,m='cs_buff',style='other',ratio=.618,equip=.26,seed=18):
    r=random.Random(seed);b=Batch('湘雅 · 教学与生活',name)
    ps=coords(ps);geo=Polygon(ps)
    c.footprint(ps)
    H=h*f
    b.poly(ps,0,H,m)
    b.poly(ps,H,H+.11,'roof')
    b.poly(ps,.04,.48,'stone')
    for (x,y),(u,v) in zip(ps,ps[1:]+ps[:1]):
        w=hypot(u-x,v-y);a=atan2(v-y,u-x)
        L=Local(b,(x+u)*.5,(y+v)*.5,0,a)
        L.box(0,-.05,H+.285,w+.085,.232,.683,m)
        L.box(0,-.026,H+.643,w+.175,.317,.086,'trim')
        L.box(0,-.115,H-.234,w+.135,.324,.213,'ivory')
        if w<2.9:continue
        L.tube((-w*.5+.207,-.113,.15),(-w*.5+.207,-.113,H-.24),.077,'steel')
        n=max(1,round((w-.75)/3.51))
        span=(w-.68)/n
        for j in range(f):
            if j>0 and (j==f-1 or j==1 or style=='modern'):
                L.box(0,-.051,j*h,w+.1,.19,.194,'trim')
            for i in range(n):
                t=(i+.5-.5*n)*span
                g=r.choice(('glass','glass2','window','window2','window3'))
                c.bld.emit(L,(style,g,'white',3),t,-.021,(j+.513)*h,(span*ratio/2.22,1,h*.562/1.99))
                if j and r.random()<equip:
                    c.bld.emit(L,'air',t+.53,-.044,j*h+.39,(.81,.81,.81))
                if not j and i%4==0 and i>0:L.box(t-span*.5,-.098,H/2,.287,.196,H,'ivory')
    x,y=geo.representative_point().coords[0]
    for i in (-1,0,1):
        if geo.contains(sh.Point(x+i*2.34,y)):c.bld.emit(Local(b,x,y,0,0),'plant',i*2.34,0,H+.14)
    o=b.finish();o['层数']=f;o['名称']=name
def stair(L,x,y,z,w,d,rise,n):
    for j in range(n):
        L.box(x,y+d*(j+.5)/n,z+rise*(j+1)/(2*n),w,d/n+.01,rise*(j+1)/n,'concrete')
        L.box(x,y+d*j/n-.025,z+rise*(j+1)/n,w,.095,.031,'trim')
    for sign in (-1,1):
        t=x+sign*(w/2+.14)
        L.beam((t,y,z+.087),(t,y+d,z+rise+.087),.266,.331,'marble')
        L.tube((t,y,z+.92),(t,y+d,z+rise+.92),.041,'metal')
        for j in range(n//3+1):
            off=j/max(n//3,1)
            L.tube((t,y+d*off,z+rise*off),(t,y+d*off,z+rise*off+.94),.032,'steel')
def curtain(L,x,y,z,w,h,n,nf):
    L.box(x,y,z+h*.5,w,.198,h,'glass')
    for i in range(n):
        L.box(x+w*((i+.5)/n-.5),y-.135,z+h*.5,w/n-.042,.08,h-.056,('glass','glass2','mirr','glass3','glass')[i%5])
    for i in range(n+1):L.box(x+w*(i/n-.5),y-.19,z+h*.5,.059,.161,h,'metal')
    for j in range(nf+1):
        L.box(x,y-.195,z+h*j/nf,w,.155,.088,'metal')
        if j:L.box(x,y-.212,z+h*j/nf-.67,w,.153,.057,'steel')
def plaque(c,L,text,x,y,z,size,m='#812821',d=.039):
    return c.sign(text,*L.p(x,y,z),size,L.a,m,d)
def railing(L,x,y,z,w,h=.99):
    for i in range(round(w/.23)+1):
        t=x+w*(i/round(w/.23)-.5)
        L.box(t,y,z+h/2,.029,.036,h,'steel')
    for a in (.12,h):L.box(x,y,z+a,w,.067,.048,'metal')
def park(c,rows):
    import mobility
    r=random.Random(1873)
    sets=[[] for j in range(6)]
    b=Batch('湘雅 · 校园生活','停车位与挡车墩')
    for x,y,a,n in rows:
        l=Local(b,x,y,0,a)
        c.plaza([l.p(u,v,0)[:2] for u,v in [(-1.44,-2.95),(n*2.59-1.135,-2.95),(n*2.59-1.135,2.95),(-1.44,2.95)]],'asphalt')
        for j in range(n+1):
            l.box(j*2.59-1.295,0,.063,.079,5.36,.018,'mark')
            if j==n:continue
            l.box(j*2.59,2.61,.062,2.52,.081,.018,'mark')
            l.box(j*2.59,1.98,.107,1.82,.15,.137,'rail')
            for t in (-.56,.56):l.box(j*2.59+t,1.98,.178,.34,.17,.018,'yellow')
            if r.random()<.83:sets[r.randrange(6)].append((l.p(j*2.59+r.uniform(-.08,.08),r.uniform(-.25,.25),.074),(0,0,a-pi*.5+r.uniform(-.044,.044)),(1,1,1)))
    b.finish()
    for i,arr in enumerate(sets):
        if arr:kit.instances('湘雅 · 校园生活','泊车 · '+str(i),mobility.sedan(['ivory','#353946','#6d706d','white','#14253e','#893b2c'][i],i%2),arr)
def lane(c,ps,w=7.2,trees=True,cars=True):c.road(ps,w,'road',trees,True,cars)
def path(c,ps,w=2.66,trees=False):c.road(ps,w,'path',trees,False,False)
