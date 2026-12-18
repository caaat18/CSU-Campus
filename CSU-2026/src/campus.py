"""Campus topography, access, civic space and athletic surfaces."""
import bpy,math,random,collections
import shapely as sh
from shapely import Polygon,Point,LineString
import numpy as np
from math import cos,sin,ceil,tau,pi,hypot,atan2
from kit import Batch,tree,trees,instances,instance,add
import kit,materials,climate,lamps,scene,architecture
from architecture import Local
def valid(p):return Polygon(p).buffer(0)
def rect(x,y,w,d,a):
    return [(x+i*w*cos(a)/2-j*d*sin(a)/2,y+i*w*sin(a)/2+j*d*cos(a)/2) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))]
def merge(lst):
    return sh.union_all(lst) if lst else Polygon()
def pts(obj):return list(obj.coords)[:-1] if obj.is_ring else list(obj.coords)
def parts(obj):
    if obj.is_empty:return
    if obj.geom_type in ('Polygon','LineString','LinearRing'):yield obj
    elif hasattr(obj,'geoms'):
        for g in obj.geoms:yield from parts(g)
def surface(b,g,h,m,step=5):
    for poly in parts(g):
        if poly.geom_type!='Polygon' or poly.area<.00001:continue
        if step and poly.area>step**2:
            x,y,u,v=poly.bounds
            # Clipped patches share the height samples on their edges
            px,py=np.meshgrid(np.arange(x,u,step),np.arange(y,v,step))
            px=px.ravel();py=py.ravel()
            cells=sh.box(px,py,px+step,py+step)
            sh.prepare(poly)
            yes=sh.contains(poly,cells)
            for X,Y in zip(px[yes],py[yes]):
                b.face([(i,j,h(i,j)) for i,j in [(X,Y),(X+step,Y),(X+step,Y+step),(X,Y+step)]],m)
            cells=cells[~yes&sh.intersects(poly,cells)]
            for k in sh.intersection(cells,poly):surface(b,k,h,m,0)
        elif not poly.interiors and len(poly.exterior.coords)<9:
            b.face([(x,y,h(x,y)) for x,y in pts(sh.orient_polygons(poly).exterior)],m)
        else:
            for tri in sh.constrained_delaunay_triangles(poly).geoms:
                b.face([(x,y,h(x,y)) for x,y in pts(sh.orient_polygons(tri).exterior)],m)
def sample(line,dist):
    t=min(line.length,max(.0,dist))
    p=line.interpolate(t);a=line.interpolate(max(t-.22,0));b=line.interpolate(t+.22)
    return p.x,p.y,atan2(b.y-a.y,b.x-a.x)
def side(x,y,a,d):return x-sin(a)*d,y+cos(a)*d

class Campus:
    def __init__(self,slug,cn):
        self.slug=slug;self.cn=cn
        self.boundary=[];self.islands=[];self.height=lambda x,y:0.
        self.nature=.003;self.r=random.Random(1678)
        self.cams=[];self.roads=[];self.lakes=[];self.plazas=[]
        self.plots=[];self.exclusion=[];self.forests=[];self.foot=[];self.signs=[]
        self.bld=architecture.Architect()
        self.furniture=Batch('08 道路设施与照明','路灯 · 基座、灯臂与面罩')
        self.street=[];self.olympic=[];self.zone_extra=[]
        self.font=None
    def at(self,x,y,z=None):return float(self.height(x,y) if z is None else z)
    def footprint(self,pts,z=None):
        p=valid(pts)
        if not p.is_empty:
            self.foot.append((p,self.at(p.centroid.x,p.centroid.y,z)))
    def reserve(self,x,y,w,d,a=0,z=None):
        self.footprint(rect(x,y,w,d,a),self.at(x,y,z))
    def block(self,name,x,y,w,d,floors,style='stone',a=0,z=None,h=None,roof=None,front=True):
        z=self.at(x,y,z)
        if w<=0 or d<=0:raise ValueError(name)
        if z<=self.height(x,y)+1.5 or not any(p.contains(Point(x,y)) and zz<z-1.5 for p,zz in self.foot):
            self.reserve(x,y,w,d,a,z)
        if style=='site':self.exclude(rect(x,y,w+2.6,d+2.6,a))
        return self.bld.building(str(name),x,y,z,w,d,int(floors),style,a,h or (3.3 if style=='dorm' else 3.75),roof or 'flat',front)
    def road(self,pts,w=8,kind='road',trees=True,lamps=True,cars=True):
        if len(pts)<2:return
        line=LineString([p[:2] for p in pts])
        if line.length>.01:self.roads.append((line,w,kind,trees,lamps,cars and kind not in ('path','red')))
    def plaza(self,pts,mat='paving',z=None):self.plazas.append((valid(pts),mat,z))
    def lake(self,pts,z=None):
        g=valid(pts)
        if not g.is_empty:self.lakes.append((g,self.height(g.centroid.x,g.centroid.y)-.45 if z is None else z))
    def tree(self,x,y,h=8,kind='tree',z=None):tree(x,y,h,kind,self.at(x,y,z))
    def light(self,x,y,z=0,power=780):return lamps.fixture('环境补光',(x,y,z),power,lamps.WARM,.53)
    def lamp(self,x,y,z=None,h=6,a=0):
        z=self.at(x,y,z)
        self.street.append((x,y,z,h))
        l=Local(self.furniture,x,y,z,a)
        l.tube((0,0,0),(0,0,h),.066,'steel')
        l.tube((0,0,0),(0,0,.85),.109,'rail')
        l.box(0,0,.13,.342,.342,.26,'concrete')
        long=h>5;reach=1.37 if long else .41
        l.beam((0,0,h-.84),(reach*.41,0,h-.124),.081,.078,'steel')
        l.tube((0,0,h-.123),(reach,0,h-.123),.055,'metal')
        l.box(reach,0,h-.141,.74 if long else .48,.314,.146,'rail')
        l.box(reach,0,h-.22,.62 if long else .38,.256,.043,'glow_street' if long else 'glow_walk')
        return lamps.fixture('道路 · 截光' if long else '林荫 · 照明',l.p(reach,0,h-.284),1320 if long else 405,lamps.NEUTRAL if long else lamps.WARM,.316,l.p(2.96 if long else 1.46,0,0),132)
    def forest(self,pts,density=.012,kind='tree'):self.forests.append((valid(pts),density,kind))
    def exclude(self,pts):self.exclusion.append(valid(pts))
    def crane(self,x,y,h=42,a=0,z=None):architecture.crane(x,y,self.at(x,y,z),h,a)
    def sign(self,text,x,y,z,size,a=0,mat='#b82219',depth=.04):
        if self.font is None:self.font=bpy.data.fonts.load('C:/Windows/Fonts/simhei.ttf')
        cu=bpy.data.curves.new('匾额','FONT');cu.font=self.font;cu.body=text
        cu.align_x='CENTER';cu.align_y='CENTER';cu.size=size;cu.extrude=depth*.5;cu.bevel_depth=min(.005,size*.005);cu.bevel_resolution=1
        q=add('校名 · '+text,cu,'04 标识与铭牌')
        q.location=(x,y,z);q.rotation_euler=(pi/2,0,a)
        cu.materials.append(materials.get(mat));self.signs.append(q)
        return q
    def camera(self,name,eye,target,lens=35):
        number=len(self.cams)+1
        label=str(name)
        if label[:2].isdigit():label=label[2:].lstrip(' .·-|')
        ob=scene.camera('%02d · '%number+label,eye,target,lens)
        if not self.cams:bpy.context.scene.camera=ob
        ob['观察点']=tuple(float(x) for x in target);self.cams.append(ob)
        return ob
    def track(self,x,y,a=0,scale=1,z=None):
        z=self.at(x,y,z);s=scale
        b=Batch('05 运动场地','400 米跑道 · 天然草、标线与球门')
        l=Local(b,x,y,z+.075,a)
        def p(x,y,z=0):return l.p(x*s,y*s,z*s)
        def line(a,b0,w=.108,m='mark',k=.061):b.beam(p(*a,k),p(*b0,k),w*s,.011,m)
        def ring(x,y,r,u=0,v=tau,w=.105,k=.063):
            t=lambda a:(x+r*cos(a),y+r*sin(a))
            for j in range(56):line(t(u+(v-u)*j/56),t(u+(v-u)*(j+1)/56),w,'mark',k)
        def oval(r):
            return [(r*cos(i*pi/48),42.195+r*sin(i*pi/48)) for i in range(49)]+[(-r*cos(i*pi/48),-42.195-r*sin(i*pi/48)) for i in range(49)]
        shape=[p(*t)[:2] for t in oval(48.52)]
        self.footprint(shape,z);self.olympic.append(valid(shape))
        for j,(r,m) in enumerate([(48.3,'#768a83'),(46.41,'#b45646'),(36.5,'#4b8568')]):
            b.poly([p(*t)[:2] for t in oval(r)],z,z+.075+(.006+.014*j)*s,m)
        for i in range(9):
            row=oval(36.5+i*1.22)
            for u,v in zip(row,row[1:]+row[:1]):line(u,v,.054,'white',.043)
        for i in range(14):l.box(0,(i-6.5)*7.5*s,.044*s,68*s,7.5*s,.012*s,'#588446' if i%2 else '#658e50')
        for i in (-1,1):
            line((i*33.8,-52.25),(i*33.8,52.25));line((-33.8,i*52.25),(33.8,i*52.25))
            for w,d in [(20.16,16.5),(9.16,5.5)]:
                for t in [-w,w]:line((t,i*52.25),(t,i*(52.25-d)))
                line((-w,i*(52.25-d)),(w,i*(52.25-d)))
            ring(0,i*41.25,9.15,-pi if i>0 else 0,0 if i>0 else pi)
            for t in (-3.66,3.66):
                b.cyl(p(t,i*52.25),p(t,i*52.25,2.49),.061*s,'white',7)
                b.beam(p(t,i*54.4,.07),p(t,i*52.25,2.49),.033,.033,'mark')
            b.cyl(p(-3.66,i*52.25,2.49),p(3.66,i*52.25,2.49),.063*s,'white',7)
            for t in range(-18,19):b.beam(p(t*.2,i*54.4,.07),p(t*.2,i*52.25,2.49),.012,.013,'white')
            for j in range(4):
                line((36.5*i,38.56-j*.85),(46.27*i,38.56-j*.85),.063)
            for j in (-1,1):
                x1,y1,_=p(i*46,j*57)
                b.cyl((x1,y1,z),(x1,y1,z+18*s),.173,'rail',9,.101)
                l.box(i*46*s,j*57*s,18*s,.41,3,1.78,'steel')
                for j1 in range(5):
                    for j2 in range(3):l.box(i*(46*s-.22),j*57*s+.576*(j1-2),18*s+.553*(j2-1),.086,.47,.45,'glow_court')
                lamps.fixture('运动场 · 泛光',(x1-.45*i*cos(a),y1-.45*i*sin(a),z+18*s),7600,lamps.COOL,.78,p(i*21,j*19),111)
        line((-33.8,0),(33.8,0));ring(0,0,9.15)
        b.finish()
    def court(self,x,y,a=0,kind='basket',z=None):
        z=self.at(x,y,z);b=Batch('05 运动场地','网球场' if kind=='tennis' else '篮球场')
        l=Local(b,x,y,z,a);ten=kind=='tennis'
        W,H=(5.485,11.885) if ten else (7.5,14.)
        self.reserve(x,y,17,35 if ten else 31,a,z)
        l.box(0,0,.033,17,35 if ten else 31,.066,'#54816f')
        l.box(0,0,.076,W*2,H*2,.021,'#487383' if ten else self.r.choice(('#a75e4e','#4c7a7d','#997565')))
        for i in (-1,1):
            l.box(i*W,0,.101,.082,2*H,.021,'white');l.box(0,i*H,.101,2*W,.021,.021,'white')
            if ten:
                l.box(i*4.115,0,.101,.07,2*H,.018,'white');l.box(0,i*6.4,.101,8.23,.065,.018,'white')
                l.box(0,i*3.2,.101,.073,6.4,.018,'white')
                l.box(i*6.2,0,.635,.103,.103,1.27,'rail')
            else:
                l.box(0,i*(H-2.9),.089,4.9,5.8,.008,'#537768')
                for u in (-2.45,2.45):l.box(u,i*(H-2.9),.103,.065,5.8,.015,'mark')
                l.box(0,i*(H-5.8),.103,4.9,.068,.015,'mark')
                l.box(0,14.98*i,1.565,.2,.21,3.13,'#23675b')
                l.beam((0,14.98*i,2.54),(0,12.94*i,3.54),.165,.165,'#23675b')
                l.box(0,12.95*i,3.515,1.82,.073,1.071,'white')
                for r,cy,t,m,z0 in [(1.8,i*(H-5.8),tau,'mark',.104),(6.75,i*(H-1.5),pi,'mark',.105),(.225,12.56*i,tau,'#d15128',3.15),(1.81,0,pi,'white',.104)]:
                    def p(j):return r*cos(t*j/34),cy-i*r*sin(t*j/34),z0
                    for j in range(34):l.beam(p(j),p(j+1),.073 if z0<1 else .025,.017,m)
        if ten:
            for j in range(13):l.box(0,0,.12+.082*j,12.39,.015,.015,'rail')
            for j in range(91):l.box(.135*(j-45),0,.61,.014,.013,1.02,'rail')
        l.box(0,0,1.139 if ten else .103,W*2+.08,.064,.019,'white')
        b.finish()
    def terrain(self):
        print('TERRAIN',len(self.foot),len(self.roads),flush=True)
        self.zone=merge([valid(p) for p in [self.boundary]+self.islands])
        self.water=merge([p for p,z in self.lakes])
        self.houses=merge([p for p,z in self.foot])
        ground=self.zone-self.water-self.houses
        z=self.height
        b=Batch('01 地貌与水体','校界内 · 场地与岸坡')
        flat=len(set(round(z(x,y),4) for x,y in pts(self.zone.convex_hull.exterior)+[(0,0)]))==1
        self.flat=flat
        surface(b,ground,z,'grass',0 if flat else 4)
        for line in parts(self.zone.boundary):
            ps=list(line.segmentize(5).coords)
            for (x,y),(u,v) in zip(ps,ps[1:]):
                b.face([(x,y,z(x,y)),(x,y,-23),(u,v,-23),(u,v,z(u,v))],'bank')
        b.finish()
        b=Batch('01 地貌与水体','地坪 · 分层基座')
        for p,h in self.foot:
            for poly in parts(p):
                if poly.geom_type!='Polygon':continue
                b.poly(pts(poly.exterior),min(h-.31,min(z(*pt) for pt in pts(poly.exterior))-.34),h-.009,'stone')
        b.finish()
        for i,(p,h) in enumerate(self.lakes):
            b=Batch('01 地貌与水体','水面 %02d · 驳岸与压顶'%(i+1))
            surface(b,p,lambda x,y:h,'water',0)
            for line in parts(p.boundary):
                ps=list(line.segmentize(3.4).coords)
                for (x,y),(u,v) in zip(ps,ps[1:]):
                    m=(x,y,z(x,y)+.04);n=(u,v,z(u,v)+.04)
                    b.face([m,n,(u,v,h-.3),(x,y,h-.3)],'bank')
                    b.beam(m,n,.34,.13,'stone')
            b.finish()
        b=Batch('07 路网与铺地','广场、花园与天井')
        seen=Polygon()
        for p,mat,h in reversed(self.plazas):
            g=(p-seen)-self.water
            if g.is_empty:continue
            surface(b,g,lambda x,y:self.at(x,y,h)+.04,mat,0 if self.flat else 3.77)
            seen=seen.union(g)
        self.hard=seen
        b.finish()
    def paths(self):
        groups=collections.defaultdict(list)
        for line,w,k,*_ in self.roads:
            groups[k if k in ('path','red') else 'road'].append(line.buffer(w*.5,quad_segs=4))
        self.pave=merge([g for group in groups.values() for g in group])
        busy=Polygon()
        for i,(k,mat) in enumerate([('road','asphalt'),('red','#af473c'),('path','paving')]):
            if not groups[k]:continue
            g=merge(groups[k])
            b=Batch('07 路网与铺地',{'road':'沥青车道','path':'校园步道','red':'红色慢行道'}[k])
            surface(b,g-busy,lambda x,y:self.height(x,y)+.065,mat,0 if self.flat else 3.5)
            busy=busy.union(g)
            b.finish()
        b=Batch('07 路网与铺地','路沿石 · 连通交叉口')
        for path in parts(self.pave.boundary):
            ps=list(path.segmentize(3.8).coords)
            for (x,y),(u,v) in zip(ps,ps[1:]):
                b.beam((x,y,self.height(x,y)+.091),(u,v,self.height(u,v)+.091),.157,.114,'trim')
        b.finish()
        self.shade=merge([self.water,self.houses.buffer(.69),self.pave,self.hard,*self.exclusion])
        self.excl=merge([self.water.buffer(.4),self.houses.buffer(1.57),self.pave.buffer(.62),self.hard,*self.exclusion])
        self.pole_block=merge([self.houses.buffer(.51),self.water,self.pave.buffer(.15),*self.exclusion])
        for geom in [self.pole_block,self.zone,self.excl,self.shade,self.water,self.houses]:sh.prepare(geom)
        r=self.r; coord=self.height
        b=Batch('07 路网与铺地','车道标线与过街线')
        for index,(line,w,k,g,l,c) in enumerate(self.roads):
            main=k not in ('path','red')
            if main and w>5.65:
                pos=4.4
                while pos<line.length-3:
                    x,y,a=sample(line,pos)
                    u,v,_=sample(line,pos+2.04)
                    b.beam((x,y,coord(x,y)+.079),(u,v,coord(u,v)+.079),.121,.008,'yellow' if w>9 else 'mark')
                    pos+=5.03
                if line.length>84 and w>7:
                    for dist in [min(10,w+1.2),line.length-min(10,w+1.2)]:
                        x,y,a=sample(line,dist)
                        for j in range(-int((w-.6)/1.32),int((w-.6)/1.32)+1):
                            u,v=side(x,y,a,j*.66)
                            b.box(u,v,coord(u,v)+.088,2.74,.307,.009,'mark',a)
            if l:
                n=round(line.length/(27 if main else 21))
                for j in range(n):
                    x,y,a=sample(line,(j+.45)*line.length/n)
                    for j0 in ((1,-1) if w>=11 else ((-1)**j,)):
                        u,v=side(x,y,a,j0*(w*.5+.52))
                        if sh.contains_xy(self.pole_block,u,v) or any((u-X)**2+(v-Y)**2<31 for X,Y,*_ in self.street):continue
                        self.lamp(u,v,h=7.54 if main else 4.17,a=a-j0*pi/2)
            if g:
                n=round(line.length/r.uniform(6.1,9.45))
                for j in range(n):
                    x,y,a=sample(line,(j+.57)*line.length/n)
                    for sign in (-1,1):
                        u,v=side(x,y,a,sign*(w*.5+r.uniform(1.46,2.51)))
                        if not sh.contains_xy(self.zone,u,v) or sh.contains_xy(self.excl,u,v):continue
                        self.tree(u,v,r.uniform(6.77,11.35) if main else r.uniform(4.73,8.57),'tree' if r.random()<.966 else 'red')
        b.finish()
    def scatter(self):
        import detail,mobility
        r=self.r
        cells=set()
        for x,y,h,k,z in trees:cells.add((round(x/3.3),round(y/3.3)))
        for p,den,kind in self.forests+[(self.zone,self.nature,'tree')]:
            x,y,u,v=p.bounds;sh.prepare(p)
            n=round((u-x)*(v-y)*den)
            if n<=0:continue
            ps=np.random.default_rng(r.randrange(99872)).uniform([x,y],[u,v],(n,2))
            xx,yy=ps.T
            for X,Y in ps[sh.contains_xy(p,xx,yy)&~sh.contains_xy(self.excl,xx,yy)]:
                k=round(X/3.3),round(Y/3.3)
                if k in cells:continue
                cells.add(k)
                ty=r.choice(['tree']*12+['red','poplar']) if kind=='tree' and den<.009 else kind
                if den>=.009 and ty=='tree' and r.random()<.78:ty='far'
                self.tree(X,Y,r.uniform(6.2,13.5) if ty!='bush' else r.uniform(.73,1.82),ty)
                if den<.009 and r.random()<.49:
                    for j in range(4):
                        x1=X+r.uniform(-2.8,2.8);y1=Y+r.uniform(-2.8,2.8)
                        if not sh.contains_xy(self.shade,x1,y1):self.tree(x1,y1,r.uniform(.43,1.75),'azalea' if r.random()<.088 else 'bush')
        prop=collections.defaultdict(list)
        def item(key,x,y,a,s=1):prop[key].append(((x,y,self.height(x,y)+.075),(0,0,a),(s,s,s)))
        moving=[];walks=[]
        for line,w,k,_,_,c in self.roads:
            if line.length<10:continue
            if w>5.5 and c:
                n=int(line.length/56+r.random())
                for j in range(n):
                    d=(j+r.uniform(.2,.8))*line.length/n
                    x,y,a=sample(line,d)
                    s=r.choice([-1,1])
                    u,v=side(x,y,a,s*w*.229)
                    if not sh.contains_xy(self.houses,u,v):item(('car',r.randrange(6)),u,v,a+pi if s>0 else a)
                if line.length>88 and w>6.7:moving.append((line,w))
            if k in ('red','path') and line.length>24:walks.append((line,0))
            if w>=6 and line.length>25:walks.append((line,w*.414))
            for t in range(int(line.length/21+r.random())):
                x,y,a=sample(line,r.uniform(3.6,line.length-3.6));sign=r.choice([-1,1])
                x,y=side(x,y,a,(.412*w if w>5 else .19*w)*sign)
                az=a+r.uniform(-.13,.13)+(pi if sign==1 else 0)
                if not sh.contains_xy(self.houses,x,y):item(('student',r.randrange(16)),x,y,az)
                if r.random()<.29:
                    u,v=side(x,y,a,-.67*sign)
                    item(('student',r.randrange(16)),u,v,az+.12)
            if w>6 and line.length>50 and r.random()<.26:
                d=r.uniform(8,line.length-8)
                for j in range(r.randrange(4,12)):
                    x,y,a=sample(line,d+.68*j);x,y=side(x,y,a,-w*.5-.9)
                    if sh.contains_xy(self.shade,x,y):continue
                    item(('cycle',r.randrange(4)),x,y,a+1.35+r.uniform(-.11,.11))
        cars=[]
        for (ty,i),arr in prop.items():
            if ty=='car':
                me=mobility.sedan(['ivory','#b5bbc0','#3c4b57','#484746','#e9e9e5','#8b443d'][i],i%2)
                cars.append(me)
            elif ty=='cycle':me=mobility.cycle(['#37749e','#e4aa3f','metal','rail'][i],i==3)
            else:
                b=Batch(None,'师生 · '+str(i));detail.person(b,(0,0,0),0,'walk' if i<13 else 'stand');me=b.finish(source=True)
                for p in me.polygons:p.use_smooth=True
            instances('10 通行与日常',{'student':'师生','cycle':'非机动车','car':'通勤'}[ty]+' · %d'%len(arr),me,arr)
        r.shuffle(moving);r.shuffle(walks)
        for line,w in moving[:4]:
            if not cars:break
            car=instance('10 通行与日常','通勤 · 驶入',r.choice(cars),(0,0,0))
            lamps.vehicle(car)
            prev=0;start=r.uniform(5,line.length-57)
            for i in range(0,241,6):
                x,y,a=sample(line,start+i*.208);x,y=side(x,y,a,-w*.227)
                prev+=atan2(sin(a-prev),cos(a-prev))
                car.location=(x,y,self.height(x,y)+.076);car.rotation_euler[2]=prev
                car.keyframe_insert('location',frame=1+i);car.keyframe_insert('rotation_euler',frame=1+i)
        for i,(line,off) in enumerate(walks[:4]):
            d0=r.uniform(2,line.length-16);heading=sample(line,d0)[2]
            def route(s):
                x,y,a=sample(line,d0+s);x,y=side(x,y,a,off)
                return x,y,self.height(x,y)+.078,heading+atan2(sin(a-heading),cos(a-heading))
            detail.walker('散步 · %d'%i,route,r.random(),r.uniform(1.16,1.355),detail.costume())
    def finish(self,quick=False):
        self.terrain()
        # Keep a clear visual corridor through procedural plantings. Never delete surveyed trees.
        for cam in self.cams:
            x,y,z=cam.location;u,v,t=cam['观察点']
            if z>self.height(x,y)+19:continue
            d=hypot(x-u,y-v)
            if d<1:continue
            f=min(1,48/d)
            self.exclusion.append(LineString([(x,y),(x+f*(u-x),y+f*(v-y))]).buffer(min(5.2,2.75+d*.035)))
        self.paths();self.bld.finish()
        if not quick:self.scatter()
        self.furniture.finish()
        if self.signs:
            deps=bpy.context.evaluated_depsgraph_get()
            for ob in self.signs:
                data=bpy.data.meshes.new_from_object(ob.evaluated_get(deps),depsgraph=deps)
                data.name=ob.name
                o=add(ob.name[5:],data,'04 标识与铭牌');o.location=ob.location;o.rotation_euler=ob.rotation_euler
                old=ob.data
                bpy.data.objects.remove(ob,do_unlink=True)
                if not old.users:bpy.data.curves.remove(old)
            if self.font and not self.font.users:bpy.data.fonts.remove(self.font)
        for li in bpy.data.lights:
            if li.type=='SUN':continue
            li['夜景功率']=li.energy
            climate.use(li,'energy',str(round(li.energy,6))+'*lamp+'+str(li.get('营业基光',0.0))+'*day')
        print('FINISH',len(self.street),'poles',len(self.bld.modules),'families',len(trees),'trees',flush=True)
