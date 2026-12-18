"""中南大学 · 麓南校区
WGS84 112.9306 E, 28.1635 N. X east, Y north, Z up, metre.
Plan © OpenStreetMap contributors • ODbL 1.0 (see data/lunan_extract.py).
Stand-alone façades are batched by building so each is editable separately.
"""
import json
import random
import re
from math import sin, cos, tau, pi, atan2, hypot, radians, sqrt
from pathlib import Path
from kit import Batch

ORIGIN=(112.9306,28.1635)
BUILD='麓南 | 教学与后勤'
HALL='麓南 | 楚怡路与礼堂'
PARK='麓南 | 半月湖 · 荷风亭'
FLAT='麓南 | 升华学生公寓'
SITE='麓南 | 南校公共教学楼 · 在建'
SPORT='麓南 | 南校体育场'
RIM='#e3dfcf'
TILE='#525657'
JASPER='#166559'
RED='#9e3328'
STEEL='#333c45'

def local_finishes():
    """Retain the wet and snow layers on copies of the tiled common material."""
    import materials
    for key,colour,pitch,course,lower,upper in [
        ('ln_porcelain','d3d1c6',.112,.112,.92,1.055),
        ('ln_library_stone','bdbcb5',.689,.36,.94,1.049),
        ('ln_ochre','c49676',.567,.27,.914,1.062)]:
        if key in materials.cache:continue
        materials.PALETTE[key]=colour
        mat=materials.get('cs_buff').copy()
        mat.name=key
        for node in mat.node_tree.nodes:
            if node.type=='TEX_BRICK':
                c=materials.c(colour)
                node.inputs[1].default_value=tuple(v*lower for v in c[:3])+(1.,)
                node.inputs[2].default_value=tuple(v*upper for v in c[:3])+(1.,)
                node.inputs[3].default_value=tuple(v*.621 for v in c[:3])+(1.,)
                node.inputs['Brick Width'].default_value=pitch
                node.inputs['Row Height'].default_value=course
                node.inputs['Mortar Size'].default_value=.00235
                node.inputs['Mortar Smooth'].default_value=.00122
            if node.type=='MIX_RGB' and node.blend_type=='OVERLAY':
                node.inputs[0].default_value=.255
        materials.cache[key]=mat
    for key in (JASPER,'#379178','#157867','#206959','#5b947a',RED):
        mat=materials.get(key)
        n=next(n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        n.inputs['Coat Weight'].default_value=.201 if key==RED else .415
        n.inputs['Coat Roughness'].default_value=.214

def ring(p):
    return zip(p,p[1:]+p[:1])

def sign_area(p):
    return sum(x*t-y*s for (x,y),(s,t) in ring(p))

def inside(p,x,y):
    ok=False
    for (u,v),(a,b) in ring(p):
        if (v>y)!=(b>y) and x < u+(a-u)*(y-v)/(b-v):ok=not ok
    return ok

def slab(b,outline,holes,z0,z1,mat):
    if not holes:
        b.poly(outline,z0,z1,mat)
        return
    import shapely as sh
    poly=sh.orient_polygons(sh.Polygon(outline,holes=holes))
    assert poly.is_valid
    for tri in sh.constrained_delaunay_triangles(poly).geoms:
        q=list(sh.orient_polygons(tri).exterior.coords)[:-1]
        b.face([(x,y,z0) for x,y in reversed(q)],mat)
        b.face([(x,y,z1) for x,y in q],mat)
    for boundary in [poly.exterior,*poly.interiors]:
        for u,v in ring(list(boundary.coords)[:-1]):
            b.face([(*u,z0),(*v,z0),(*v,z1),(*u,z1)],mat)

def loop(x,y,r,n=24,a=0):
    return [(x+r*cos(a+i*tau/n), y+r*sin(a+i*tau/n)) for i in range(n)]

def dist(pt,q):
    return hypot(q[0]-pt[0],q[1]-pt[1])

class Local:
    def __init__(self,b,x,y,z,a=0):
        self.b,self.x,self.y,self.z,self.a=b,x,y,z,a
        self.c,self.s=cos(a),sin(a)
    def xy(self,u,v):
        return self.x+u*self.c-v*self.s,self.y+u*self.s+v*self.c
    def p(self,u,v,h):
        return (*self.xy(u,v),self.z+h)
    def box(self,u,v,h,w,d,t,m,a=0):
        self.b.box(*self.p(u,v,h),w,d,t,m,self.a+a)
    def rod(self,start,end,r,m,n=8,r2=None):
        self.b.cyl(self.p(*start),self.p(*end),r,m,n,r2)
    def beam(self,start,end,w,d,m):
        self.b.beam(self.p(*start),self.p(*end),w,d,m)
    def face(self,ps,m):
        self.b.face([self.p(*p) for p in ps],m)
    def sub(self,u,v,h=0,a=0):
        return Local(self.b,*self.p(u,v,h),self.a+a)
    def sign(self,c,t,u,v,h,size,m='#d6b273',a=0,depth=.03):
        c.sign(t,*self.p(u,v,h),size,self.a+a,m,depth)
    def rect(self,u,v,w,d):
        return [self.xy(u+i*w/2,v+j*d/2) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]

def side(b,u,v,z):
    return Local(b,(u[0]+v[0])/2,(u[1]+v[1])/2,z,atan2(v[1]-u[1],v[0]-u[0]))

def hip(g,w,d,h,rise,m=TILE,ridge='#8a8174',flutes=False):
    if w<d: return hip(g.sub(0,0,0,pi/2),d,w,h,rise,m,ridge,flutes)
    l=max(.1,(w-d)/2)
    g.box(0,0,h-.11,w,d,.22,RIM)
    for s in (-1,1):
        pts=[(-w/2,s*d/2,h),(w/2,s*d/2,h),(l,0,h+rise),(-l,0,h+rise)]
        if s>0:pts.reverse()
        g.face(pts,m)
        pts=[(s*w/2,-d/2,h),(s*w/2,d/2,h),(s*l,0,h+rise)]
        if s<0:pts.reverse()
        g.face(pts,m)
        for t in (-1,1):
            g.beam((t*w/2,s*d/2,h+.05),(t*l,0,h+rise+.05),.22,.17,ridge)
        if flutes:
            for j in range(1,int(d*1.4)):
                t=j/int(d*1.4)
                g.beam((s*w*.5,(t-.5)*d,h),(s*(w/2-min(t,1-t)*d),0,h+rise*2*min(t,1-t)),.055,.058,ridge)
            for j in range(1,int(w*1.6)):
                u=(j/int(w*1.6)-.5)*w; t=min(1.,(w/2-abs(u))*2/d)
                g.beam((u,s*d/2,h),(u,s*d/2*(1-t),h+t*rise),.052,.052,ridge)
    g.rod((-l-.15,0,h+rise+.04),(l+.15,0,h+rise+.04),.16,ridge,10)

def stair(g,w,n=4,t=.14,d=.34,landing=1.25):
    g.box(0,-landing/2,n*t*.5,w,landing,n*t,'stone')
    for i in range(n):
        h=(n-i)*t
        g.box(0,-landing-(i+.5)*d,h/2,w,d,h,'marble')

def window(g,x,z,w,h,tint,sill=True,div=1):
    g.box(x,-.03,z,w,.105,h,tint)
    if sill:
        g.box(x,-.125,z-h/2,w+.21,.31,.112,'trim')
        g.box(x,-.092,z+h*.245,w,.061,.063,'metal')
    for j in range(1,div+1):
        g.box(x+w*(j/(div+1)-.5),-.105,z,.065,.065,h,'trim')

def ac(g,x,z):
    g.box(x,-.24,z,.84,.44,.58,'ivory')
    g.box(x-.12,-.469,z,.49,.018,.429,'rail')
    g.box(x-.12,-.483,z,.50,.018,.04,'metal')

def dorm_portal(c,g,n):
    accent='#d3992f' if n==29 else '#72463b' if n==14 else '#39454d'
    stair(g,8.8,4,.122,.34,2.38)
    g.box(0,-.18,1.91,8.2,.42,3.29,'#97643f')
    for s in [-1,1]:
        x=1.8*s
        g.box(x,-.41,1.73,2.31,.26,2.48,'glass3')
        g.box(x,-.589,1.73,.056,.07,2.48,'metal')
        for t in (-.12,.12): g.box(x+t,-.677,1.58,.042,.04,.62,'steel')
        g.box(x,-.42,3.193,.48,.09,.26,'#26436a')
        g.box(s*3.99,-1.28,1.92,.24,2.29,3.1,accent)
        g.box(x,-1.66,3.26,1.13,.18,.045,'glow_walk')
    if n==16:
        for i in (-1,0,1):
            x=3.25*i
            g.beam((x-1.62,-1.4,3.8),(x+1.62,-1.4,3.36),2.8,.28,accent)
            g.box(x-1.46,-1.2,2.01,.22,2.22,3.10,accent)
    else:g.box(0,-1.27,3.49,9.6,2.83,.31,accent)
    left=-2.27 if n in (14,29) else .0
    width=3.1 if n in (14,16) else 8.4
    if n==28:
        for s in (-1,1):
            g.beam((s*3.25,-2.53,.45),(s*4.69,-2.53,3.45),.195,.21,STEEL)
            for j in range(6):
                g.beam((s*(3.28+j*.086),-2.38,.54+j*.39),(s*(3.99+j*.097),-2.38,1.39+j*.39),.05,.055,STEEL)
    for j in range(int(width/.148)):
        x=left-width/2+j*.148
        if n==28 and (1.1<abs(x)<3.1): continue
        g.beam((x,-(2.61 if n==32 else .56),3.58),(x,-.36,6.26),.082,.091,RIM if n==32 else accent)
    label_z=6.49 if n==32 else 5.75
    g.box(left,-.87,label_z-.28,1.42,.21,1.32,'#2a4563')
    g.sign(c,str(n),left,-1.,label_z,.73,'#ffcc44')
    g.sign(c,'升华公寓',left,-1.,label_z-.588,.236,'white')
    c.light(*g.p(0,-2.5,2.92),245)

def facade(c,g,length,h,floors,mode,seed,dorm=0,skip=0):
    width=3.54 if dorm else 4.25 if mode=='canteen' else 3.58
    count=max(1,round(length/width))
    step=(length-.51)/count
    window_w=min(step*.735,2.49) if dorm else step*(.87 if mode=='canteen' else .71)
    for i in range(count):
        x=(i-(count-1)/2)*step
        for j in range(floors):
            if j<=1 and skip and abs(x)<skip:continue
            z=.3+j*h
            tint=('window','window2','window3','glass','window2','glass2')[(seed+i*7+j*3+i*j)%6]
            if mode=='canteen':
                window(g,x,z+h*.53,window_w,h*.73,tint,True,2)
                if i%2==0:g.box(x-step*.5,-.11,z+h*.5,.33,.32,h,RIM)
            elif dorm:
                balcony=(length>12 and j>0 and (i+seed)%4!=1 and (abs(cos(g.a))>.54))
                if balcony:
                    w=window_w
                    g.box(x,-.045,z+1.39,w,.126,2.45,tint)
                    g.box(x+.16,-.125,z+1.39,.07,.06,2.42,'trim')
                    for q in (-1,1):g.box(x+q*w*.5,-.35,z+1.52,.12,.77,3.03,'ivory')
                    if dorm in (14,15,16,25,26,27,31,32,33,34):
                        arc=[(x+w*(i/4-.5),-.63-.39*sin(i*pi/4),z+.49) for i in range(5)]
                        for a,b in zip(arc,arc[1:]):g.beam(a,b,.125,.8,RIM)
                        g.box(x,-.46,z+.103,w,.92,.19,RIM)
                    else:
                        g.box(x,-.67,z+.502,w,.18,.82,'ivory')
                        g.box(x,-.44,z+.096,w+.12,.88,.198,'trim')
                    g.box(x,-.704,z+1.07,w,.064,.063,'rail')
                    if (seed+i*4+j)%7==1:
                        g.box(x-.51,-.54,z+1.73,.51,.05,.93,('#ab8976','#738087','#e7e2d7','#756355')[j%4])
                else:window(g,x,z+1.76,window_w*.75,1.59,tint,False)
                if (i+seed+j)%3==0: ac(g,x-.43*step,z+1.171)
            else:
                window(g,x,z+h*.532,window_w,h*.54,tint,True,2)
                if (i+j)%5==1:ac(g,x+step*.28,z+.56)
        if not dorm and i>0 and i%4==1:
            g.box(x-step*.5,-.172,.29+h*floors/2,.295,.35,h*floors,'ivory')


def masonry(c,record,group,levels,h,wall,mode='',entry=-1,num=0):
    x,y,w,d,a=record['box'];p=record['p']
    if sign_area(p)<0:p=p[::-1]
    z=c.height(x,y)
    c.footprint(p,z)
    tag=record['name']
    b=Batch(group,tag)
    g=Local(b,x,y,z,a)
    top=levels*h+.3
    voids=[record['court']] if 'court' in record else []
    slab(b,p,voids,z-.32,z+top,wall)
    slab(b,p,voids,z+top,z+top+.21,'roof')
    for hole in voids:
        b.poly(hole,z-.025,z+.08,'gravel')
        q=hole if sign_area(hole)<0 else hole[::-1]
        for u,v in ring(q):
            if dist(u,v)>5:
                facade(c,side(b,u,v,z),dist(u,v),h,levels,'',9)
    if num and entry==-1:
        # Prefer the side facing the nearest avenue for the renovated entrances.
        def rate(seg):
            u,v=seg; dx,dy=v[0]-u[0],v[1]-u[1]
            return hypot(dx,dy)+.5*dx
        entry=max(range(len(p)),key=lambda j:rate((p[j],p[(j+1)%len(p)])))
        if num in (4,5,19): entry={4:6,5:7,19:7}[num]
        if num in (14,15,16):entry=-2
    for j,(u,v) in enumerate(ring(p)):
        width=dist(u,v)
        if width<.03:continue
        edge=side(b,u,v,z)
        edge.box(0,0,.315,width,.14,.66,'stone')
        edge.box(0,0,top+.3,width+.16,.224,.57,'trim')
        edge.box(0,-.054,top+.63,width+.19,.32,.099,'ivory')
        if width>1.5:
            for t in (-1,1):
                edge.box(t*(width/2-.35),-.112,top*.5,.103,.107,top,'steel')
        if width<3.25:continue
        if mode not in ('silent','hall') and not (mode=='third' and j==1):
            facade(c,edge,width,h,levels,mode,13*j+int(x),num,4.45 if j==entry else 0)
        if j==entry and num:
            dorm_portal(c,edge,num)
    if num in (14,15,16):
        u,v,a0={14:(-117.65,-199.01,.432),15:(-152.4,-157.42,.312),16:(-190.53,-115.42,.166)}[num]
        corner=Local(b,u,v,z,a0+pi)
        corner.box(0,1.23,2.44,8.57,2.47,4.74,'ivory')
        dorm_portal(c,corner,num)
    if num:
        # Stair headroom and ventilation risers, kept inside the actual outline.
        for u in ((-w*.29,w*.29) if w>47 else (0,)):
            pos=g.xy(u,0)
            if not inside(p,*pos) or any(inside(q,*pos) for q in voids):continue
            if num in (14,15,16):continue
            g.box(u,0,top+1.41,4.84,4.8,2.43,'ivory')
            g.box(u,0,top+2.7,5.17,5.06,.21,'stone')
            for s in (-1,1):
                g.box(u,s*2.417,top+1.41,2.67,.081,.73,'rail')
                for j in range(3):g.box(u,s*2.48,top+1.23+j*.17,2.64,.052,.043,'steel')
        for i in range(int(w//5)):
            u=-w/2+2.45+i*5
            for s in (-1,1):
                v=s*d*.33
                if inside(p,*g.xy(u,v)):g.rod((u,v,top+.21),(u,v,top+.88),.116,'steel',6)
    return g,top

def teaching(c,rows):
    first=rows['382786877'].copy()
    first['name']='文法楼 · 第一教学楼 / 北向主入口'
    g,t=masonry(c,first,BUILD,4,3.93,'ln_library_stone','first')
    hip(g.sub(0,15),107,19.9,t+.61,2.2,'#514d46','#716253',True)
    hip(g.sub(1,-18.7),34,18.9,t+.61,1.82,'#524d48','#736e68')
    g.box(1,-1.8,t+.38,7.3,16.9,.35,'tin')
    l=g.sub(-.68,27.26,0,pi)
    # The front has three upper levels with broad inset aluminium window strips.
    l.box(0,-.52,t/2+.63,13.55,1.21,t+1.36,'#aba99f')
    for x in [-5.85,5.85]:
        l.box(x,-1.21,t/2+.52,1.14,.61,t+1.26,'trim')
        l.box(x,-1.42,t/2,.12,.286,t,'#998f84')
    for j in range(1,4):
        window(l.sub(0,-1.2),0,j*3.93+2.09,9.65,2.27,'glass2',True,8)
        for x in (-3.32,3.32):
            ac(l.sub(0,-1.48),x,j*3.93+.611)
            ac(l.sub(0,-1.48),x+.91,j*3.93+.611)
    l.box(0,-.94,t+1.13,15.6,5.77,.34,RIM)
    hip(l.sub(0,.9),15.55,10.23,t+1.26,1.71,'#524d43','#766556')
    stair(l.sub(0,-.8),16.1,4,.15,.38,3.13)
    l.box(0,-1.72,2.11,8.8,.37,3.07,'glass3')
    for x in range(-4,5):l.box(x,-1.97,2.08,.063,.08,3.02,'steel')
    for x in (-6.94,-5.87,5.87,6.94):l.box(x,-3.45,2.23,.61,.71,3.29,'#5b4640')
    l.box(0,-2.77,4.17,17.4,4.49,1.135,'#62463f')
    l.sign(c,'文 法 楼',0,-5.09,4.21,.754,'#f0d69e')
    c.light(*l.p(0,-4.,3.42),660)
    c.plaza(l.rect(0,-8.43,54,18),'paving')
    c.exclude(l.rect(0,-21.8,30,36.8))
    for x in [-6.86,6.86]:
        for j in range(10):
            l.box(x+(j-4.5)*.347,-5.032,4.15,.057,.068,1.054,'#6d534b')
    for j in (-1,1):
        for k in range(5):
            x=14.76+k*6.78
            g.box(x*j,24.93,8.18,.44,.492,15.98,'#aca89f')
        for k in range(4):
            g.box(27.35*j,24.83,3.94*(k+1)+.017,40.67,.373,.173,'#b2ad9f')
        for k in (0,1):
            x=j*(18.31+24*k)
            g.box(x,24.91,8.04,.121,.295,16.26,'#887f73')
            for h0 in range(1,16,3):g.box(x,25.11,h0,.32,.12,.108,'metal')
        g.box(j*26,24.92,15.98,41.56,.42,.22,'#645b50')
    g.b.finish()
    third=rows['382796820'].copy()
    third['name']='马克思主义学院 · 第三教学楼 / 六排窗'
    g,t=masonry(c,third,BUILD,6,3.72,'ln_ochre','third')
    l=g.sub(0,-12.50)
    for s in (-1,1):
        l.box(s*22.62,-.22,t/2,6.69,.46,t+.44,'#d3b793')
        l.box(s*24.88,-.45,t/2,1.27,.56,t+.41,'#b48a6a')
        for j in range(6):
            q=l.sub(s*(21.+.56*(j%2)),-.49)
            q.box(0,0,2.15+j*3.72,3.56,.14,2.77,'#ac8368' if not j%2 else '#dabe91')
            window(q.sub(0,-.094),0,2.15+j*3.72,1.77,1.56,'window3',False)
    for i in range(11):
        x=(i-5)*3.71
        l.box(x,-.227,t/2+.11,.56,.59,t+.22,'#b68665')
        if i==10:break
        for j in range(6):
            if not j and 3<=i<=6:continue
            z=2.03+3.72*j
            window(l,x+1.86,z,2.21,2.,('glass3','window','window2')[(i+j)%3],True)
            if (i+j)%2==0:ac(l.sub(0,-.15),x+1.12,z-1.3)
    for i in range(1,7):l.box(0,-.187,i*3.72+.2,37,.49,.431,'#bb8f75')
    stair(l,15,6,.143,.32,3.42)
    l.box(0,-.33,2.15,13.71,.64,2.78,'glass3')
    for i in range(-5,6):l.box(i*1.268,-.73,2.13,.095,.1,2.68,'metal')
    for s in (-1,1): l.box(s*6.97,-3.15,2.23,.55,.54,3.51,'#654c40')
    l.box(0,-2.1,4.07,16.12,4.27,.75,'#61483e')
    l.sign(c,'马克思主义学院',0,-4.263,4.08,.427)
    c.plaza(l.rect(0,-8,44.5,16),'paving')
    c.light(*l.p(0,-3.5,3.58),520)
    for s in (-1,1):
        g.box(20*s,6,t+1.25,6,7,2.35,'#ae8669')
        g.box(20*s,6,t+2.55,6.4,7.42,.21,'trim')
    g.b.finish()
    g,t=masonry(c,rows['382863566'],BUILD,4,3.81,'#beb4a0','second')
    hip(g.sub(0,5.74),102.26,13.54,t+.68,1.42,'#575049')
    hip(g.sub(-.87,-2),76.83,14.31,t+.68,1.64,'#52504b')
    l=g.sub(.42,-11.61)
    l.box(0,-.26,8.09,12.9,.62,15.97,'stone')
    for j in range(1,4):
        window(l.sub(0,-.62),0,2.21+3.81*j,8.99,2.33,'window2',True,7)
    stair(l,12.7,5,.137,.31,2.47)
    l.box(0,-.66,2.09,7.51,.4,2.98,'glass')
    for s in (-1,1):l.box(s*4.8,-2.22,2.19,.5,.5,3.29,'ivory')
    l.box(0,-1.73,4.04,12.66,3.63,.705,'#6e544b')
    l.sign(c,'第二教学楼',0,-3.59,4.08,.503)
    c.light(*l.p(0,-2.34,3.63),430)
    c.plaza(l.rect(0,-6,21,12))
    g.b.finish()
    # Auditorium faces west onto Chuyi Road.
    g,t=masonry(c,rows['382863602'],HALL,3,4.37,'#c0aa90','hall')
    hip(g.sub(1.64,-.39),57.86,26.55,t+.61,3.39,'#5b544a','#837f75',True)
    for s in [-1,1]:
        q=g.sub(4,11.85 if s>0 else -12.9,0,pi if s>0 else 0)
        for j in range(-5,6):
            x=j*4.25
            q.box(x,-.188,6.56,.56,.57,13.13,'ivory')
            window(q,x+2.12,8.,1.667,5.327,'glass3',True,1)
            if j%3==0:q.box(x+2.12,-.267,1.64,2.31,.41,3.15,'wood')
    l=g.sub(-30.77,-.91,0,-pi/2)
    stair(l,22,7,.155,.34,2.83)
    l.box(0,-.13,6.89,22.53,.57,13.65,'#d8c5a8')
    for j in range(-2,3):
        l.box(j*3.83,-.43,2.72,2.37,.28,3.46,'#523b2c')
        window(l.sub(0,-.6),j*3.83,8.22,2.46,4.71,'window',True,2)
        l.box(j*3.83,-2.54,5.18,1.363,.22,.045,'glow_walk')
    for j in range(6):
        x=(j-2.5)*3.83
        l.box(x,-2.28,6.32,.71,.89,10.87,'ivory')
        l.box(x,-2.28,1.44,.98,1.06,.85,'stone')
        l.box(x,-2.31,11.26,1.14,1.34,.49,'trim')
    l.box(0,-1.91,5.21,22.59,4.02,.55,'marble')
    l.box(0,-1.44,12.39,23.4,3.03,1.74,'#b0947e')
    l.box(0,-1.48,13.41,24.22,3.56,.35,'ivory')
    l.sign(c,'中 南 大 学 礼 堂',0,-2.98,12.39,.807,'#943829')
    for j in (-1,1):c.light(*l.p(j*6.3,-2.23,4.81),515)
    c.plaza(l.rect(0,-7.1,27.63,14.14),'plaza')
    g.b.finish()


def construction(c,r):
    """Build slabs on the actual non-rectangular envelope. The heights in this
    section, the screen openings and crane positions depict a construction stage."""
    p=r['p'];x,y,w,d,a=r['box']
    z=c.height(x,y)
    c.footprint(p,z)
    b=Batch(SITE,'公共教学楼 · 两翼、连廊及西翼 / 结构与防护网')
    g=Local(b,x,y,z,a)
    bound=g.rect(0,-1.2,w+8.9,d+4.83)
    c.plaza(bound,'#947660')
    for j,(u,v) in enumerate(ring(bound)):
        lane=side(b,u,v,z); width=dist(u,v)
        count=round(width/3.8)
        for k in range(count):
            if j==1 and abs(k-count*.5)<1.5:continue
            a0=(k+.5-count/2)*width/count
            lane.box(a0,0,1.22,width/count-.04,.12,2.44,'#73939f')
            lane.box(a0-width/count/2,0,1.24,.139,.21,2.5,'white')
            lane.box(a0,0,2.46,width/count,.19,.107,'trim')
    # The campus visualisation shows a pair of open roof courts on each long wing.
    atria=[(x0,y0,12.9,8.56) for x0 in (14.1,46.36) for y0 in (32.89,-31.64)]
    holes=[g.rect(*q) for q in atria]
    for j in range(6):
        slab(b,p,holes if j else [],z+4.06*j,z+4.06*j+.225,'concrete')
    for q in holes:
        for u,v in ring(q):
            edge=side(b,u,v,z);W=dist(u,v)
            for k in range(1,6):
                edge.box(0,0,4.06*k-.165,W,.373,.429,'concrete')
            for i in range(5):
                edge.box(W*(i/4-.5),0,10.23,.347,.374,20.49,'concrete')
                edge.box(W*(i/4-.5),0,21.14,.075,.083,1.25,'#c88437')
            for H in (20.85,21.57):edge.box(0,0,H,W,.046,.052,'#c88437')
    for i in range(-9,10):
        for j in range(-7,8):
            X=i*6.4;Y=j*6.22
            if not inside(p,*g.xy(X,Y)) or any(inside(q,*g.xy(X,Y)) for q in holes):continue
            g.box(X,Y,10.33,.62,.64,20.53,'concrete')
            for k in (-1,1):
                g.rod((X+k*.21,Y,20.53),(X+k*.21,Y,21.85),.038,'#7e4835',5)
    for j,(u,v) in enumerate(ring(p)):
        l=side(b,u,v,z); W=dist(u,v)
        if W<.12:continue
        n=max(1,round(W/1.67))
        for k in range(n+1):
            X=(k/n-.5)*W
            l.box(X,-.789,11.52,.055,.056,22.91,'steel')
            if k<n:
                net=1 if j%9 in (2,3) else 0
                l.box(X+W/n*.5,-.722,10.72+net*1.89,W/n-.014,.044,21.44-3.78*net,'cs_net')
                if k%4==0:
                    for K in range(2):
                        U=min(W/2,X+4*W/n)
                        for s in (-1,1):
                            l.beam((X,-.852,5.43+K*10.64+5.28*s),(U,-.852,5.43+K*10.64-5.28*s),.077,.071,'#ba8142')
        for k in range(14):l.box(0,-.821,.28+k*1.678,W+.18,.069,.07,'rail')
        for k in range(max(1,int(W/5))):
            X=((k+.5)/max(1,int(W/5))-.5)*W
            l.box(X,0,10.24,.43,.47,20.45,'concrete')
            if j%3==0:l.box(X,-.85,13.85,4.61,.091,.22,'#bf873a')
    # Partial roofing, hoists and material stacks are indicative of the stage.
    for Y in (32.89,-31.64):
        for X in (1.7,30.5,59.8):
            G=g.sub(X,Y,20.54,pi/2)
            for i in range(9):
                x0=-13.51+3.36*i
                for s in [-1,1]:
                    G.beam((x0,0,2.26),(x0,s*4.16,.03),.185,.188,'steel')
                    G.beam((x0,0,.066),(x0,s*4.16,.031),.13,.14,'rail')
                    G.beam((x0,0,.066),(x0,s*2.07,1.14),.106,.109,'steel')
                G.beam((x0,0,2.26),(x0,0,.05),.116,.127,'metal')
            for j in range(-4,5):
                G.beam((-13.51,j*1.04,2.28-.555*abs(j)),(13.42,j*1.04,2.28-.555*abs(j)),.081,.091,'rail')
        for j in range(5):
            X=7.3+j*9.81
            if j%3==0:
                for k in range(6):g.box(X,Y-10.9,20.625+.142*k,4.51,1.38,.136,'#8d6c4a')
            else:
                for k in range(9):g.box(X,Y+10.81+.168*k,20.59,5.97,.147,.143,'#855345')
        for j in range(2):
            L=g.sub(23.42+j*8.65,Y+(-16.9 if Y<0 else 16.19),0)
            for s in (-1,1):
                L.box(s*1.24,0,10.9,.21,.71,21.8,'#bf702a')
            for k in range(26):L.box(0,0,k*.831,2.59,.167,.092,'#ba862e')
            L.box(0,-.83,8.261+j*5.37,2.58,1.31,2.27,'#c6752a')
            L.box(0,-1.53,8.29+j*5.37,1.81,.16,1.23,'rail')
    for i in range(3):
        g.box(29,-2.6+i*2,.56,10,1.58,1.01,'#a0835d')
        for j in (-1,1):g.box(29+j*3.3,-2.6+i*2,.58,.11,1.6,1.06,'steel')
    for s in (-1,1):
        g.box(7+s*13,0,1.42,9.52,4.79,2.84,'ivory')
        g.box(7+s*13,0,2.87,9.86,4.92,.17,'#4782a2')
    c.crane(*g.xy(31,3),h=37,a=-.46,z=z)
    c.crane(*g.xy(-53,-9),h=30,a=1.23,z=z)
    b.finish()

def other_buildings(c,rows):
    for ref,r in rows.items():
        x,y,w,d,a=r['box']
        if ref in ('382786877','382863602','382863566','382796820'):continue
        name=r['name']
        if ref=='1536430950':
            construction(c,r)
        elif ref=='R11497715':
            g=Local(Batch(FLAT,'三四栋门厅 · 架空连桥'),x,y,c.height(x,y),a)
            g.box(0,0,5.281,w,d,3.31,'ivory')
            g.box(0,0,7.08,w+.63,d+.49,.3,'concrete')
            for j in (-1,1):
                l=g.sub(0,j*d/2,0,pi if j>0 else 0)
                window(l,0,5.4,14,1.86,'glass2',True,12)
                for k in (-1,1):l.box(k*6.32,.26,1.97,.64,.63,3.94,'concrete')
            g.b.finish()
        elif '升华学生公寓' in name:
            num=int(re.search(r'\d+',name)[0])
            f=r['levels'] or (6 if 25<=num<=29 else 7 if num<=24 or num==30 else 5)
            shade='ln_porcelain' if num<=36 else 'cs_buff'
            g,t=masonry(c,r,FLAT,f,3.21,shade,'dorm',-1,num)
            if 'court' in r:
                court=r['court']
                old=g.z+t+.212
                for u,v in ring(court):g.b.beam((*u,old+.215),(*v,old+.215),.222,.428,'trim')
            if num in (14,15,16):
                for j,u in enumerate((r['p'][1],r['p'][3])):
                    X=u[0]+(11 if j==0 else -13)
                    Y=u[1]+(7 if j==0 else 3.6)
                    g.b.box(X,Y,g.z+t+1.32,4.78,4.41,2.36,'ivory',a)
                    g.b.box(X,Y,g.z+t+2.55,5.1,4.81,.22,'concrete',a)
            g.b.finish()
        elif '食堂' in name:
            g,t=masonry(c,r,BUILD,3,4.75,'#dbccba','canteen')
            seg=max(ring(r['p']),key=lambda p:dist(*p))
            l=side(g.b,*seg,g.z)
            stair(l,15,5,.128,.349,3.25)
            l.box(0,-.22,2.19,11.2,.49,3.09,'glass3')
            for i in range(-5,6):l.box(i,-.539,2.27,.095,.14,3.16,'metal')
            for s in (-1,1):l.box(s*5.97,-2.97,2.25,.46,.46,3.72,'trim')
            l.box(0,-2.06,4.19,16.2,4.23,1.16,'#704638')
            l.sign(c,name,0,-4.22,4.23,.722,'#e3ce95')
            c.light(*l.p(0,-3.37,3.39),730)
            for X in (-13,7.1):
                if not inside(r['p'],*g.xy(X,0)):continue
                g.box(X,0,t+1.32,7.26,5,2.3,'marble')
                g.box(X,0,t+2.56,7.51,5.25,.16,'metal')
                for k in range(4):
                    g.rod((X-2.46+1.64*k,0,t+2.61),(X-2.46+1.64*k,0,t+3.39),.617,'tin',12)
                    g.rod((X-2.46+1.64*k,0,t+3.39),(X-2.46+1.64*k,0,t+3.415),.507,'rail',12)
                    g.box(X-2.46+1.64*k,0,t+3.427,.071,1.17,.032,'metal')
            g.b.finish()
        elif ref in ('382863592','382863480','383077655','1029446397','1029446404','1029446392','383077660','383028791'):
            if ref=='382863592':r=dict(r,name='综合实验楼')
            if ref=='382863480':r=dict(r,name='超微结构与超快过程研究所')
            f={'382863592':5,'382863480':3,'383077655':5,'1029446392':6}.get(ref,3)
            g,t=masonry(c,r,BUILD,f,3.59,'cs_weathered' if ref!='382863592' else 'marble')
            if ref in ('382863480','382863592'):hip(g,w+1.06,d+.92,t+.61,1.75)
            g.b.finish()
        elif '留学生' in name:
            c.block(name,x,y,w,d,r['levels'] or 7,'dorm',a,roof='flat')
        elif r['cat']=='residential' or '南校区' in name or '教工' in name:
            f=6 if ('舍' in name or d>12) else 4 if d<=10 else 5
            c.block(name,x,y,w,d,f,'brick' if d<12 or '舍' in name else 'old',a,h=3.17,roof='tile' if d<15 else 'flat')
        elif r['cat']=='apartments':
            c.block(name,x,y,w,d,3 if w<48 else 4,'brick',a,h=3.21,roof='tile')
        else:
            c.block(name,x,y,w,d,2 if w>25 else 1,'old',a,roof='tile' if w>=22 else 'flat')


def turn_roof(g,radius,h,rise,inner=0.11):
    """Eight sectors. Each tile run bends up at the corner and back up to the ridge."""
    def panel(u,v):
        # v=0 at the lantern base, v=1 along the fascia
        t=inner+(1-inner)*v
        x=cos(pi/8)*radius*t; y=sin(pi/8)*radius*t*u
        z=h+rise*(1-v)**1.72+v**2.55*(.22*radius*abs(u)**2.4+.029*cos(10*pi*u))
        return x,y,z
    for i in range(8):
        l=g.sub(0,0,0,i*pi/4)
        for j in range(20):
            u=-1+j*.1
            for k in range(7):
                v=k/7; p=panel(u,v); q=panel(u,(k+1)/7)
                l.face([p,q,panel(u+.1,(k+1)/7),panel(u+.1,v)],'#157867' if j%3 else '#206959')
                if not j%2:
                    l.rod(p,q,.064 if j else .084, '#379178' if j else '#5b947a',6)
                if not j:
                    l.beam((p[0],p[1],p[2]-.123),(q[0],q[1],q[2]-.123),.13,.186,RED)
            p,q=panel(u,1),panel(u+.1,1)
            l.beam((p[0],p[1],p[2]-.069),(q[0],q[1],q[2]-.069),.117,.153,RED)
        p=panel(-1,1)
        l.rod(p,(p[0]*1.043,p[1]*1.043,p[2]+.171),.093,JASPER,7,.011)
    g.b.poly(loop(g.x,g.y,radius*.654,8,pi/8),g.z+h-.11,g.z+h+.05,RED)

def pavilion(c,b,x,y):
    g=Local(b,x,y,0)
    for j,(r,z,h,m) in enumerate([(3.55,-.85,1.07,'stone'),(3.68,.22,.18,'trim'),(2.99,.4,.11,'marble')]):
        b.poly(loop(x,y,r,8,pi/8),z,z+h,m)
    for i in range(8):
        l=g.sub(0,0,0,i*pi/4)
        v=2.04;d=2*v*sin(pi/8)
        l.rod((v,0,.46),(v,0,.77),.196,'stone',12)
        l.rod((v,0,.77),(v,0,3.881),.101,RED,12,.095)
        l.rod((v,0,3.45),(v,0,3.57),.138,'#af7745',10)
        l.rod((v,0,3.65),(v,0,3.79),.208,RED,8)
        sl=l.sub(0,0,0,pi/8)
        sl.box(1.878,0,3.405,.144,d,.211,RED)
        sl.box(1.88,0,3.223,.128,d,.052,'#b99056')
        sl.box(1.88,0,2.99,.116,d,.082,RED)
        for j in range(8):sl.box(1.88,-d/2+d*(j+.5)/8,3.119,.053,.055,.191,RED)
        if i not in (0,3,4,7):
            sl.box(2.91,0,.817,.12,2.314,.141,'stone')
            sl.box(2.91,0,.536,.144,2.314,.134,'stone')
            sl.box(2.91,0,.953,.191,2.314,.077,'stone')
            for u in (-.87,.87):sl.box(2.91,u,.72,.151,.151,.52,'stone')
        sl.box(1.23,0,5.41,.142,1.04,.85,RED)
        for j in range(6):sl.box(1.319,-.416+j*.163,5.41,.047,.099,.49,'#502e21')
        sl.box(1.299,0,5.047,.127,1.057,.075,'#dca451')
    turn_roof(g,3.17,3.67,1.44,.412)
    turn_roof(g,2.36,5.722,1.574,.055)
    g.rod((0,0,7.21),(0,0,7.58),.137,JASPER,12,.158)
    g.rod((0,0,7.54),(0,0,7.829),.171,'#295b50',12,.014)
    c.light(x,y,3.14,240)

def moon_gate(c,b,x,y,a):
    g=Local(b,x,y,.01,a)
    for j in range(64):
        def vertex(k,r,d):
            v=k*pi/32;u,h=cos(v),sin(v);L=r or 1.603/max(abs(u),abs(h))
            return (u*L,d,1.602+h*L)
        for d in [-.211,.211]:
            g.face([vertex(j,1.255,d),vertex(j+1,1.255,d),vertex(j+1,0,d),vertex(j,0,d)],'marble')
        g.face([vertex(j,1.255,.211),vertex(j+1,1.255,.211),vertex(j+1,1.255,-.211),vertex(j,1.255,-.211)],'trim')
    g.box(0,0,3.255,3.57,.73,.139,'stone')
    for j in (-1,1):g.box(j*1.54,.471,1.595,.17,1.22,3.18,'marble')
    stair(g,2.36,2,.15,.31,.68)

def causeway(b,pts):
    # Mitred bends so the cap, deck and balusters run continuously around the lake.
    N=[]
    for u,v in zip(pts,pts[1:]):
        L=dist(u,v)
        N.append(((u[1]-v[1])/L,(v[0]-u[0])/L))
    def pos(i,s,h):
        x,y=pts[i];A=N[max(i-1,0)];B=N[min(i,len(N)-1)]
        s/=1+A[0]*B[0]+A[1]*B[1]
        return x+s*(A[0]+B[0]),y+s*(A[1]+B[1]),h
    edge=[]
    for i in range(len(pts)-1):
        for lo,hi,d,mat in ((-.05,.174,1.13,'stone'),(.174,.221,1.159,'trim')):
            b.face([pos(i,-d,hi),pos(i+1,-d,hi),pos(i+1,d,hi),pos(i,d,hi)],mat)
            b.face([pos(i,d,lo),pos(i+1,d,lo),pos(i+1,-d,lo),pos(i,-d,lo)],mat)
            for s in (-d,d):b.face([pos(i,s,lo),pos(i+1,s,lo),pos(i+1,s,hi),pos(i,s,hi)],mat)
        L=dist(pts[i],pts[i+1])
        for s in (-1.,1.):
            A=pos(i,s,0);B=pos(i+1,s,0)
            n=max(1,round(dist(A,B)/2.19))
            for j in range(n+int(i==len(pts)-2)):
                x=A[0]+j*(B[0]-A[0])/n;y=A[1]+j*(B[1]-A[1])/n
                b.box(x,y,.621,.148,.148,.844,'stone')
                b.box(x,y,1.084,.224,.224,.095,'trim')
                if j%2==0:b.cyl((x,y,-1.301),(x,y,.051),.156,'concrete',8)
            for H in (.554,.896):b.beam(pos(i,s,H),pos(i+1,s,H),.081,.069,RED)
        n=round(L/.78)
        for j in range(1,n):
            t=j/n
            A,B=[tuple(i0+t*(i1-i0) for i0,i1 in zip(pos(i,v,.221),pos(i+1,v,.221))) for v in (-1.13,1.13)]
            b.beam(A,B,.014,.006,'stone')

def flowers(p,bridge):
    from kit import instances
    # Stem, cupped leaf blade, yellow seed receptacle, two layers of petals.
    rng=random.Random(260618);pool=[[] for _ in range(14)]
    for _ in range(19061):
        x=rng.uniform(101,215); y=rng.uniform(161,223)
        if not inside(p,x,y) or hypot(x-143,y-189)<5.1:continue
        if min(hypot(x-u,y-v) for u,v in bridge)<1.78:continue
        if any(abs((x-u)*(k-v)-(y-v)*(h-u))<1.54*dist((u,v),(h,k)) and min(u,h)-.75<x<max(u,h)+.75 and min(v,k)-.75<y<max(v,k)+.75 for (u,v),(h,k) in zip(bridge,bridge[1:])):continue
        factor=sin(x*.24+y*.1)+sin(y*.45-x*.076)+.45*sin(y*.18+x*.422)
        if y>192 and rng.random()>.082:continue
        if y>181 and 114<x<181 and rng.random()>.24:continue
        if factor<-.59 and y>174:continue
        r=rng.uniform(.213,.48);a=rng.random()*tau;f=rng.randrange(7)
        if rng.random()<.127:f+=7
        depth=rng.uniform(.381,.919) if y<181 else rng.uniform(.163,.68)
        pool[f].append(((x,y,-.459),(0.,0.,a),(r,r,depth)))
    for f,rows in enumerate(pool):
        b=Batch(PARK,'莲叶曲面')
        m=('#547335','#608b37','#689f45','#67953c','#53854e','#84a447','#487e41')[f%7]
        phase=rng.random()*tau
        tip=[(0,0,.977)]
        n=24
        for t in [.34,.71,1.]:
            for j in range(n):
                a=tau*j/n
                radius=t*(1+.043*sin(5*a+phase)+.025*sin(10*a))*(.89 if j==1 else 1.)
                z=.978+t**1.67*(.098+.087*cos(a-phase)+.057*sin(3*a+phase)+.017*sin(8*a+phase))
                tip.append((radius*cos(a),radius*sin(a),z))
        faces=[(0,j+1,(j+1)%n+1) for j in range(n)]
        for k in (1,n+1):
            faces.extend([(k+j,k+n+j,k+n+(j+1)%n,k+(j+1)%n) for j in range(n)])
        b.verts(tip,faces,m)
        b.cyl((0,0,-.11),(0,0,.99),.021,'#536536',5)
        if f>=7:
            q=Local(b,.74,.139,0,.2)
            q.rod((0,0,-.051),(0,0,1.29),.016,'#5b7b3a',5)
            q.rod((0,0,1.291),(0,0,1.339),.112,'#dbaf39',8,.137)
            for j in range(18):
                l=q.sub(0,0,1.29,j*tau/9+int(j/9)*.312)
                t=.09 if j<9 else .163
                reach=.409 if j<9 else .27
                l.face([(0,0,0),(.066,-.083,.034),(reach*.706,-.139,t*.75),(reach,0,t+.032),(reach*.712,.132,t*.76),(.066,.08,.03)],'#f9ced1' if j<9 else '#eb95a5')
        master=b.finish(source=True)
        instances(PARK,'半月湖 · 莲花%02d'%f,master,rows)

def lotus(c,p):
    c.lake(p,z=-.464)
    b=Batch(PARK,'荷风亭 · 绿琉璃瓦重檐八角攒尖顶与月洞门')
    pavilion(c,b,143,189)
    moon_gate(c,b,103.44,183.24,1.882)
    west=[(103.44,183.24),(116,187),(126,187),(126,180),(136,180),(136,189),(139.77,189)]
    east=[(146.23,189),(151,189),(158,182),(175,182),(175,192),(181,195),(188,204),(192,216),(200,219),(202,236.8)]
    bridge=west+east
    causeway(b,west);causeway(b,east)
    for x,y in [(117,186.11),(135,190),(164,181),(176,191.37),(199,219.74)]:
        b.cyl((x,y,-.72),(x,y,3.41),.068,'metal',8)
        b.cyl((x,y,3.27),(x,y,3.598),.064,'glow_walk',8,.289)
        b.cyl((x,y,3.598),(x,y,3.763),.386,'#7e6545',8,.03)
        c.light(x,y,3.36,174)
    c.light(141.9,186.72,.612,112)
    c.light(144.99,191.4,.601,112)
    b.finish()
    flowers(p,bridge)
    rng=random.Random(773151)
    for i,(u,v) in enumerate(p):
        x=u+(u-156)*.062; y=v+(v-205)*.065
        if i%2==0 and not inside(p,x,y):
            c.tree(x,y,7.6+rng.random()*4.8,'willow' if i%6==0 else 'tree')
    for q in [[(85,218),(93,208),(98,190),(103,183)],[(103,183),(93,169),(81,168)],[(129,276),(128,258),(127,243),(141,226),(161,221),(185,229),(201,238),(225,232)],[(136,286),(128,276),(82,282)],[(129,276),(155,293),(157,302)],[(179,290),(174,268),(179,249),(167,232),(160,221)],[(127,243),(146,239),(157,245),(177,248)]]:
        c.road(q,2.07,'path',False,False,False)
    c.forest([(103,268),(101,261),(117,244),(127,267)],.018)
    c.forest([(113,262),(128,221),(152,212),(197,235),(199,245),(143,247)],.016)


def athletic(c,d):
    b=Batch(SPORT,'球场群 · 排球、羽毛球、主场地围网与看台')
    c.plaza([(157.1,125.31),(162.04,9.72),(217.67,12.29),(211.34,128.15)],'#346b5f')
    for kind,(x,y,w,dep,a) in d['sports'].values():
        if kind=='running':
            c.track(x+1.07,y,a+pi/2,.979,0)
        elif kind=='basketball':
            # The map shows a tight 3×3 grid with one square converted into
            # smaller courts. The clear in-bounds area is standard 15 by 28.
            c.court(x,y,a+pi/2)
        else:
            volley=kind=='volleyball'
            g=Local(b,x,y,.057,a)
            g.box(0,0,0,w,dep,.034,'#b26b59' if volley else '#487d70')
            for s in (-1,1):
                g.box(0,s*dep/2,.027,w,.075,.024,'mark')
                g.box(s*w/2,0,.027,.082,dep,.023,'white')
                g.box(s*w*.177,0,.027,.063,dep,.023,'mark')
                g.box(s*w*.356,0,.027,w*.284,.063,.024,'mark')
                g.rod((0,s*(dep/2+.212),0),(0,s*(dep/2+.212),2.49 if volley else 1.6),.051,'#376269',7)
            top=2.43 if volley else 1.55
            g.box(0,0,top,.057,dep+.39,.074,'white')
            for j in range(8):g.box(0,0,top-.106*j,.012,dep+.39,.016,'dark')
            for j in range(61):g.box(0,(dep+.37)*(j/60-.5),top-.372,.012,.012,.749,'dark')
    for p1,p2 in [((157.8,124.91),(161.65,14)),((162.12,10.65),(217.23,13.23)),((213.52,126.6),(217.19,16.56)),((157.93,125),(211.59,127.35))]:
        q=side(b,p1,p2,0);L=dist(p1,p2);n=int(L//3)
        for j in range(n+1):q.box((j/n-.5)*L,0,1.9,.08,.08,3.8,'#1d5448')
        for j in range(12):q.box(0,0,.244+j*.31,L,.035,.029,'#446957')
        for j in range(7*n+1):q.box((j/n/7-.5)*L,0,1.9,.016,.019,3.43,'#406354')
    for i in (-1,0,1):
        g=Local(b,310.3-i*1.08,71+i*24,0,.039)
        for j in range(6):
            g.box(j*.79,0,.22+j*.172,.793,22,.439+j*.343,'concrete')
            for l in (-7.5,0,7.5):g.box(j*.79,l,.49+j*.345,.48,6.72,.118,'#786351')
        g.box(4.14,0,2.53,.166,22,.86,'trim')
        for s in (-1,1):
            g.rod((4.18,8*s,2.13),(4.18,8*s,6.24),.12,'steel')
            g.beam((4.18,8*s,4.27),(-.54,8*s,6.69),.151,.165,'rail')
        for j in range(12):
            g.beam((4.68,j*1.84-10.08,6.23),(-2.149,j*1.84-10.08,6.95),1.85,.111,'#c4c7c0' if j%3 else '#aebebb')
    c.exclude([(299,25),(318,26),(315,118),(298,117)])
    b.finish()

def gates(c):
    # Landscaped lintel of Shengyun Gate near the diagonal entry to Shenghua.
    b=Batch(FLAT,'升华公寓 · 升云门与华曦门')
    g=Local(b,-131.6,-256.1,0,-.696)
    c.exclude(g.rect(0,0,29,8))
    for s in (-1,1):
        for j in (6.,11.6):
            g.box(s*j,0,2.58,.83,3.16,5.15,'marble')
            g.box(s*j,0,.53,1.,3.42,1.02,'stone')
        g.box(s*8.64,.23,1.05,4.34,3.14,2.07,'marble')
        window(g.sub(s*8.64,-1.44),0,2.39,3.75,1.42,'glass',True,3)
        g.box(s*8.64,0,3.49,5.09,4.33,.29,'trim')
        g.sign(c,'中南大学',0,-2.208 if s<0 else 2.208,5.43,.821,RED,0 if s<0 else pi)
        c.light(*g.p(s*3,0,4.53),590)
    for h,w,d,t,m in [(4.97,25.9,4.62,.26,'stone'),(5.56,25.44,4.28,1.05,'ivory'),(6.12,25.85,4.66,.146,'trim')]:
        g.box(0,0,h,w,d,t,m)
    for j in range(24):
        x=j-11.5
        c.tree(*g.xy(x,0),1.26+.15*sin(j),'bush',6.19)
    # Huaxi Gate. The bridge section terminates at the campus boundary.
    g=Local(b,-12.03,-388.8,0,-.726)
    c.exclude(g.rect(0,0,34,28))
    for s in (-1,1):
        g.box(8.7*s,0,1.43,1.12,2.33,2.9,'stone')
        for j in range(25):
            g.rod((s*(9.3+j*.23),0,.07),(s*(9.3+j*.23),0,2.43+.1*(j%2)),.04,'ivory',6)
        for h in (.41,2.14):g.box(12*s,0,h,5.7,.11,.085,'metal')
    g.box(-5.63,.1,1.48,3.66,4.89,2.96,'marble')
    g.box(-5.63,.1,3.02,4.03,5.23,.149,'trim')
    window(g.sub(-5.63,-2.36),0,1.77,2.89,1.47,'glass3',True,2)
    g.box(0,0,1.76,.89,4.89,3.54,'ivory')
    g.sign(c,'华曦门',-5.63,-2.556,2.725,.309,STEEL)
    for x in (-3.24,3.24):g.rod((x,.3,.1),(x,.3,5.39),.375,'steel',12)
    for j in range(14):g.box((j-6.5)*.691,-4.43,.087,.284,3.27,.021,'white')
    def canopy(q,length,h1,h2,stairs=False):
        n=max(1,round(length/1.5))
        q.beam((0,0,h1-.23),(length,0,h2-.23),4.12,.45,'#909998')
        if stairs:
            for j in range(30):
                q.box(length/30*(j+.5),0,h1+(h2-h1)*(j+.5)/30,length/30,4.13,.198,'trim')
        for j in range(n+1):
            u=length*j/n;z=h1+j*(h2-h1)/n
            for s in (-1,1):
                q.rod((u,1.89*s,z),(u,1.89*s,z+2.774),.062,'rail',7)
                if j<n:q.box(u+length/(2*n),1.89*s,z+.509,length/n-.089,.049,.89,'#8aa0a7')
            q.box(u,0,z+2.77,.117,4.58,.095,'steel')
            if j%3==0 and j<n:
                q.box(u,0,z+2.668,.205,1.45,.066,'glow_walk')
                c.light(*q.p(u,0,z+2.48),138)
        for s in (-1,1):
            for h in (1.014,2.781):q.beam((0,1.92*s,h1+h),(length,1.92*s,h2+h),.12,.1,'rail')
            q.beam((0,1.131*s,h1+2.842),(length,1.131*s,h2+2.842),2.24,.064,'#25799d')
    canopy(g.sub(0,-10,0,pi/2),12,5.801,5.801)
    for s in (-1,1):
        q=g.sub(-2.025*s,0,0,pi if s>0 else 0)
        canopy(q,13.76,5.8,.262,True)
    b.finish()
    # Chuyi Road north entrance, paired gatehouses and lattice fence.
    b=Batch(HALL,'楚怡路北口 · 门岗')
    g=Local(b,47.3,543.18,c.height(47.3,543.18),pi+.094)
    for s in (-1,1):
        q=g.sub(s*7.85,0)
        q.box(0,0,1.64,3,4,3.29,'#ad997d')
        q.box(0,0,3.37,4.36,5.17,.345,'trim')
        window(q.sub(0,-2.06),0,1.87,2.31,1.63,'glass2',True,2)
        hip(q.sub(0,0,0,pi/2),5.16,4.33,3.59,1.18)
        q.box(0,2.54,2.13,3.73,.99,4.25,'stone')
        c.light(*q.p(0,-2.21,3.04),280)
    g.box(-12.64,-.86,1.18,6.71,.75,2.36,'#604545')
    g.sign(c,'中 南 大 学',-12.64,-1.272,1.42,.78,'#c9a469')
    g.sign(c,'麓 南 校 区',-12.64,-1.272,.626,.315,'#d1c3a3')
    c.exclude(g.rect(0,0,31,8))
    b.finish()


def landscape(c,d):
    # Approximate neighbour, kept on its true triangle outside the campus margin.
    g,t=masonry(c,dict(d['east_neighbour'],name='时习路旁 · 三角形地块'), '98 周边 · 街区、林带与天际线',4,3.26,'cs_weathered')
    g.b.finish()
    for i,(kind,p) in d['roads'].items():
        if i in ('382796826','1029446394','1536606183'):continue
        if i=='970154490':
            c.road(p,3.46,'path',False,False,False)
            continue
        main=kind=='residential'
        walk=kind in ('footway','track')
        split=i in ('153186086','1029568857','381465650','1007901289','1032449160')
        rnd=i in ('1029689202','153188834')
        width=2.4 if walk else 4.18 if split else 7.48 if main else 4.68
        if i=='1029689202':width=3.07
        if i=='153188834':width=6.76
        c.road(p,width,'path' if walk else 'road',not rnd and not walk,not rnd and not walk,not rnd and not walk)
    for i,p in d['paving'].items():
        if i in ('382879472','382879636','382988128','970822829'):c.plaza(p,'paving' if i=='382988128' else 'gravel')
    c.lake(d['water']['153312303'],-.416)
    b=Batch(FLAT,'升华园水景 · 校风框架字与步道')
    g=Local(b,-153.6,-62.3,0,pi+.04)
    c.plaza(g.rect(0,0,17.72,5.67),'plaza')
    for j,t in enumerate(('向善','求真','唯美','有容')):
        x=(j-1.5)*3.62
        g.box(x,0,.158,3.59,.882,.309,'trim')
        g.box(x,0,2.843,3.58,.218,.177,'#6a4538')
        for s in (-1,1):g.box(x+s*1.682,0,1.5,.153,.278,2.69,'#704731')
        g.sign(c,t,x,-.06,1.48,1.089,'#b45730',depth=.124)
        g.box(x,.15,1.54,3.32,.105,.064,'steel')
    for x,y in [(-169,-5),(-177,-19),(-167,-45),(-159,-59),(-146,-57),(-139,-35),(-139,-14),(-155,3)]:c.tree(x,y,7.33,'willow')
    for p in [[(-187,-2),(-171,2),(-151,3),(-138,0),(-133,-28)], [(-133,-28),(-136,-57),(-146,-62),(-160,-62),(-175,-55),(-186,-31)], [(-138,0),(-116,-2),(-91,-4)],[(96,-169),(102,-155),(114,-135),(123,-132)]]:
        c.road(p,2.23,'path',False,False,False)
    g=Local(b,86.61,153.32,0)
    g.rod((0,0,0),(0,0,.51),8.33,'stone',36)
    g.rod((0,0,.511),(0,0,.67),8.17,'#4f702e',36)
    for k in range(22):c.tree(86.61+6.56*cos(tau*k/22),153.32+6.56*sin(tau*k/22),1.22,'bush',.671)
    for s in (-1,1):
        for i in range(4):
            x=29+i*3.11
            b.box(x,-199+.887*s,.288,2.25,.411,.55,'stone')
            b.box(x,-199+.887*s,.63,2.57,.61,.136,'trim')
    for i,(x,y) in enumerate([(27,-189),(45,-192),(13,-201),(37,-209)]):c.lamp(x,y,h=4.6)
    b.finish()
    c.forest([(-12,317),(-40,197),(-13,141),(42,147),(57,312)],.0084)
    c.forest([(97,288),(99,252),(210,225),(215,292)],.0088)
    c.forest([(-32,41),(-10,38),(131,43),(135,85),(-66,71)],.0059)

def ground(x,y):
    # Retain level pads and water. Gentle gradients in the northern residential
    # district and at the western perimeter are indicative, not surveyed.
    return .0157*max(0,y-269)+.022*max(0,-x-199)

def build(c):
    d=json.loads((Path(__file__).resolve().parents[1]/'data'/'lunan.json').read_text(encoding='utf8'))
    local_finishes()
    c.boundary=d['outline'];c.height=ground;c.nature=.00463
    teaching(c,d['buildings'])
    other_buildings(c,d['buildings'])
    landscape(c,d)
    lotus(c,d['water']['153312635'])
    athletic(c,d)
    gates(c)
    c.camera('南校全景 · 升华园至楚怡路',(872,-562,841),(62,-32,6),37)
    c.camera('半月湖 · 荷风亭',(172,168,2.59),(140,186,3.22),47)
    c.camera('文法楼 · 北立面',(98,145,6.78),(90,98,8.21),30)
    c.camera('楚怡路 · 礼堂与二教',(13,228,76),(131,347,8),39)
    c.camera('南校体育场 · 学院与在建教学区',(205,-292,256),(167,51,4),34)
    c.camera('升华公寓 · 水景园区',(-44,-195,142),(-144,-33,6),41)
    c.camera('南校公共教学楼 · 施工中',(152,-196,102),(74,-31,12),36)
    c.camera('半月湖 · 曲桥与红栏',(196,129,53),(153,196,1),34)

