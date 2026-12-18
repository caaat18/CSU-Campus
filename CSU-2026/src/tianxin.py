"""天心校区  |  铁道园 · 世纪楼 · 高铁实验片区

One metre per unit, x east, y north. Survey origin and ODbL provenance in
data/tianxin.json. Landmark assemblies all use local coordinates.
"""
import json
from pathlib import Path
from math import atan2, cos, sin, hypot, sqrt, pi, tau, radians
from random import Random
from kit import Batch

CIVIC = '天心  |  广场与纪念物'
CAMPUS = '天心  |  教学与科研'
RAIL = '天心  |  铁路园'
SPORT = '天心  |  体育设施'
SITE = '天心  |  在建 · 铁道学科发展大楼'
BLACK = '#1d2225'
RUST = '#6b473e'
RED = '#ae211c'
INOX = '#a6a8ab'
GILT = '#cca357'
BOILER = '#242522'


def _finishes():
    import materials
    for color,metal,rough,coat in [(INOX,.94,.225,.07),(GILT,.89,.255,.12),(BOILER,.41,.337,.15),(RED,.28,.328,.22)]:
        mat=materials.get(color)
        shader=next(n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        shader.inputs['Metallic'].default_value=metal
        # Shared precipitation shader has already mixed a default dry roughness
        # with rain and snow. Adjust only its underlying dry surface.
        roughness=shader.inputs['Roughness']
        if roughness.is_linked:
            outer=roughness.links[0].from_node
            if outer.type=='MIX_RGB' and outer.inputs[1].is_linked:
                inner=outer.inputs[1].links[0].from_node
                if inner.type=='MIX_RGB' and not inner.inputs[1].is_linked:
                    inner.inputs[1].default_value=(rough,rough,rough,1)
        else:roughness.default_value=rough
        shader.inputs['Coat Weight'].default_value=coat
        geo=mat.node_tree.nodes.new('ShaderNodeNewGeometry');geo.location=(-1150,-600)
        tex=mat.node_tree.nodes.new('ShaderNodeTexNoise');tex.location=(-920,-600)
        tex.inputs['Scale'].default_value=41
        tex.inputs['Detail'].default_value=4.5
        bump=mat.node_tree.nodes.new('ShaderNodeBump');bump.location=(-490,-600)
        bump.inputs['Distance'].default_value=.0009
        bump.inputs['Strength'].default_value=.17
        mat.node_tree.links.new(geo.outputs[0],tex.inputs['Vector'])
        mat.node_tree.links.new(tex.outputs[0],bump.inputs['Height'])
        mat.node_tree.links.new(bump.outputs[0],shader.inputs['Normal'])

WARM = '#ece7db'
TILE = '#dcd9d1'


def rect(x,y,w,d,a=0):
    c,s=cos(a),sin(a)
    return [(x+i*c-j*s,y+i*s+j*c) for i,j in ((-w/2,-d/2),(w/2,-d/2),(w/2,d/2),(-w/2,d/2))]


def arc(x,y,r,a=0,b=tau,n=48,ry=None):
    return [(x+r*cos(a+(b-a)*i/n),y+(ry if ry else r)*sin(a+(b-a)*i/n)) for i in range(n+1)]


class Work:
    """Rigid transform shared by a mesh assembly, allowing arbitrary rail bearings."""
    def __init__(self,group,name,x=0,y=0,a=0,z=0):
        self.m=Batch(group,name)
        self.x,self.y,self.z=x,y,z
        self.c,self.s,self.a=cos(a),sin(a),a
    def pt(self,x,y,z=0):
        return self.x+x*self.c-y*self.s,self.y+x*self.s+y*self.c,self.z+z
    def xy(self,x,y):
        return self.pt(x,y)[:2]
    def box(self,x,y,z,w,d,h,mat,a=0):
        self.m.box(*self.pt(x,y,z),w,d,h,mat,a+self.a)
    def tube(self,p,q,r,m,n=10,r2=None):
        self.m.cyl(self.pt(*p),self.pt(*q),r,m,n,r2)
    def beam(self,p,q,w,d,m):
        self.m.beam(self.pt(*p),self.pt(*q),w,d,m)
    def poly(self,ps,b,t,m):
        self.m.poly([self.xy(x,y) for x,y in ps],b+self.z,t+self.z,m)
    def face(self,ps,m):
        self.m.face([self.pt(*k) for k in ps],m)
    def chain(self,ps,r,m,n=8):
        for p,q in zip(ps,ps[1:]):
            self.tube(p,q,r,m,n)
    def ball(self,x,y,z,r,m,n=16,h=None):
        h=h or r
        for i in range(n//2):
            a=pi*(2*i/n-.5)
            b=a+tau/n
            self.tube((x,y,z+sin(a)*h),(x,y,z+sin(b)*h),max(.001,r*cos(a)),m,n,max(.001,r*cos(b)))
    def finish(self):
        return self.m.finish()


def _ring_facade(g,ps,stories,h,wall='ivory',pitch=3.5,ratio=.62,glass=('glass','window2','window3','glass2'),z0=0,ribs=False,units=False,no_open=()):
    """True perimeter and recesses, projecting cast sills, split transoms; ps may be concave."""
    rng=Random(72019)
    top=stories*h+z0
    g.poly(ps,z0-.03,top,wall)
    g.poly(ps,top,top+.11,'roof')
    # Generate outward in the local -Y direction for CCW contours.
    rev=sum(x*v-y*u for (x,y),(u,v) in zip(ps,ps[1:]+ps[:1]))<0
    for j,((x,y),(u,v)) in enumerate(zip(ps,ps[1:]+ps[:1])):
        if rev:x,y,u,v=u,v,x,y
        length=hypot(v-y,u-x)
        if length<.1:continue
        a=atan2(v-y,u-x)
        c,s=cos(a),sin(a)
        def piece(k,p,z,w,d,hz,m):
            g.box(x+k*c+p*s,y+k*s-p*c,z,w,d,hz,m,a)
        piece(length*.5,-.08,top+.38,length+.12,.21,.66,wall)
        piece(length*.5,-.05,top+.76,length+.18,.36,.11,'trim')
        piece(length*.5,.08,top-.14,length+.17,.36,.21,'white')
        piece(length*.5,.025,z0+.28,length,.16,.56,'stone')
        if length<2.15 or j in no_open:continue
        n=max(1,round(length/pitch))
        m=length/n
        for i in range(n):
            k=(i+.5)*m
            w=m*ratio
            if ribs:piece(i*m,.075,z0+stories*h/2,.23,.33,h*stories,wall)
            for level in range(stories):
                z=z0+h*(level+.535)
                pane=glass[rng.randrange(len(glass))]
                piece(k,.018,z,w+.21,.115,h*.56,'rail')
                piece(k,.091,z,w,.054,h*.515,pane)
                piece(k,.14,z+.135*h,w,.058,.049,'metal')
                if w>1.65:piece(k,.14,z,.052,.058,h*.51,'metal')
                piece(k,.16,z-h*.29,w+.25,.34,.092,'trim')
                if units and level>0 and rng.random()<.42:
                    piece(k+w*.32,.35,z-h*.355,.75,.49,.43,'trim')
                    piece(k+w*.32,.61,z-h*.355,.57,.06,.31,'rail')
    return top


def _roof_box(g,x,y,z,w,d,h=1.45):
    g.box(x,y,z+h/2,w,d,h,'stone')
    g.box(x,y,z+h+.1,w+.3,d+.3,.22,'tin')
    for j in range(5):
        g.box(x,y-d/2-.08,z+h*(.22+.13*j),w*.79,.15,.065,'rail')


def _entry(c,g,x,y,w,z=0,h=4.7,mat='dark',a=0):
    u,v=cos(a),sin(a)
    def box(k,p,z0,w0,d,h0,m):
        g.box(x+k*u+p*v,y+k*v-p*u,z+z0,w0,d,h0,m,a)
    for i in range(4):box(0,1.65+i*.17,.49-i*.12,w+1.7+i*.44,3.52+i*.42,.14,'concrete')
    box(0,.19,h*.5,w*.74,.25,h*.9,'glass3')
    for i in range(-3,4):box(i*w*.12,.35,h*.48,.09,.15,h*.9,'steel')
    for k in (-w*.42,w*.42):box(k,2.6,h/2,.59,.72,h,mat)
    box(0,1.93,h+.05,w,4.4,.47,mat)
    box(0,1.93,h+.35,w+.2,4.6,.13,'steel')
    for k in (-.32,0,.32):
        box(k*w,3.5,h-.2,.36,.36,.066,'glow_walk')
    c.light(*g.pt(x+v*3.04,y-u*3.04,z+h-.4),power=420)


def _stock(c,F):
    # All labels are taken from the captured footprints unless a neutral descriptive
    # label is specified. Entries with specific surveyed corners are handled separately.
    specs = [
        (646706187,4,'old','tile'), (646706188,2,'old','tile','北侧附房'),
        (1091501082,7,'dorm',None,'荷花村西侧住宅'), (646706193,6,'old'), (1503336472,6,'old'),
        (646741118,4,'old'), (646706202,2,'old',None,'球场北侧附楼'),
        (646706196,3,'ivory'), (646741121,7,'dorm'), (646741120,7,'dorm'),
        (646741124,6,'dorm'),(646741123,6,'dorm'),(646741126,5,'dorm'),(646741129,5,'dorm'),
        (646741122,4,'old',None,'青年路生活服务楼'),(1493853403,2,'old',None,'东侧商业街'),
        (646741116,6,'stone'),(646741130,7,'dorm',None,'新五舍 · 北翼'),
        (646741127,7,'dorm',None,'新五舍 · 南翼'),(1451306421,7,'dorm',None,'新五舍 · 连廊'),
        (1493853397,2,'grey',None,'生活服务 · 西北'),(1493853395,2,'old',None,'生活服务 · 西南'),
        (1493853396,2,'old',None,'生活服务 · 东南'),(646741144,6,'stone'),
        (646741132,6,'dorm',None,'梅岭路东侧建筑'),(646741158,7,'dorm'),
        (646741163,2,'modern',None,'创业路餐饮服务'), (1091505643,4,'hospital',None,'职工医院 · 南楼'),
        (1493853400,2,'ivory',None,'职工医院配套'), (1548779599,4,'old',None,'科研配楼 · 北'),
        (1458428710,6,'dorm',None,'新舍附楼'),(1501760836,3,'lab'),(646741159,7,'dorm'),
        (646741164,3,'brick',None,'四食堂北楼'),(1548779600,4,'old',None,'科研配楼 · 南'),
        (646741161,5,'lab'), (646741165,3,'ivory'),(1458422281,7,'dorm'),
        (646741174,4,'grey',None,'攀登路东侧实验楼'),(646741167,3,'lab'),(646741168,2,'lab',None,'结构实验室南配楼'),
        (646741156,2,'grey'),(1470002851,4,'lab',None,'高铁片区 · 北侧实验楼'),
        (1501760837,2,'old'),(1501760839,2,'lab'),(1470002847,4,'lab'),(1501760843,3,'lab'),
        (1470002850,1,'grey',None,'一二号楼连廊'),(646741157,3,'lab'),(646741180,3,'lab'),
        (646741181,1,'grey',None,'高铁9号楼辅助建筑')]
    for i,n,style,*args in specs:
        f=F[i]; x,y,w,d,a=f['obb']
        if i==646706188:x,y=320,448
        if i==1493853396:y+=.6;d-=.9
        if i==1458428710:y=-9.05;d=17.05
        roof=args[0] if args else None
        name=args[1] if len(args)>1 else f['tags']['name']
        south=i not in (646741116,646741120,646741123,646741124,646741130,646741158,646741165,646706196)
        if i==1470002850:
            # Clear span on the service road under the connector.
            g=Work(CAMPUS,'高铁1/2号楼 · 架空连廊',x,y,a)
            g.box(0,0,6.28,w,d,3.48,'ivory')
            for j in [-1,1]:
                g.box(w*.5*j,0,6.3,.14,d,1.78,'glass')
                for l in range(9):g.box(w*.5*j,1.87*(l-4),6.32,.23,.08,1.89,'metal')
                for k in [-1,1]:g.box(w*.4*j,d*.35*k,2.4,.48,.52,4.8,'concrete')
            g.finish()
            continue
        c.block(name,x,y,w-.19,d-.19,n,style,a=a+(0 if south else pi),roof=roof,front=w>19 and i not in (1451306421,646741181,646741158,1470002850,646741127))
    for i,n,name,t,h in [(646706195,5,'荷花村 · 阶梯住宅','ivory',3.35),
                  (1493853398,2,'创业路 · 服务中心','wall',3.8),
                  (1091505642,3,'职工医院 · 北楼','ivory',3.8),
                  (646741185,5,'梅岭路 · 围合庭院','wall',3.4),
                  (646741160,6,'高速列车研究中心北楼','ivory',3.95),
                  (1470002848,4,'高铁2号楼','wall',4.4),
                  (1470002849,4,'高铁1号楼','ivory',4.4),
                  (1501760844,3,'高铁6号楼','white',4.5),
                  (1501760846,3,'高铁5号楼','stone',4.7)]:
        info=F[i]
        ps=info['xy']
        g=Work(CAMPUS,name)
        x,y,w,d,a=info['obb']
        c.footprint(ps)
        top=_ring_facade(g,ps,n,h,t,3.55,.64,ribs=n<=4,units=n>4)
        if i in (1470002848,1501760844,1501760846):
            for xx in range(-18,19,12):
                _roof_box(g,x+xx,y,top+.1,5.4,4.2,1.75)
                for k in (-1,1):
                    g.tube((x+xx+k,y,top+1.95),(x+xx+k,y,top+2.08),.75,'dark',16)
        if i==646741160:_entry(c,g,-57,-30.45,10)
        g.finish()

def _century(c):
    # White tower, full-height corner returns, two pairs of side classrooms.
    c.footprint([(-123,115),(-98,115),(-98,127),(-49,127),(-49,115),(-24,115),(-24,136),(-47,136),(-47,154),(-24,154),(-24,175),(-49,175),(-49,158),(-97,158),(-97,175),(-122,175),(-122,154),(-98,154),(-98,136),(-123,136)])
    c.plaza([(-125,101),(-96,94),(-21,94),(-21,174),(-122,174)])
    c.exclude(rect(-73,136,108,81))
    c.exclude(rect(-73,89.38,32,13.1))
    g=Work(CAMPUS,'世纪楼 · 15 层主塔 / 角柱及天线',-73.8,144.7)
    h=3.72
    wall='#deded8'
    wing=[(-19,-12.55),(19,-12.55),(24.6,-7.8),(24.6,9.4),(20.5,13.1),(-20.5,13.1),(-24.6,9.4),(-24.6,-7.8)]
    top=_ring_facade(g,wing,15,h,wall,3.14,.727,('glass','window','window2','glass3','window2'),units=True,no_open=(1,3,5,7))
    for sx in (-1,1):
        for sy in (-1,1):
            x,y=22.2*sx,10.85*sy
            a=atan2(1*sy,sx)
            g.box(x,y,top*.5+.45,4.2,6.97,top+1.04,'ivory',a)
            for j in range(15):
                g.box(x+sx*1.52,y+sy*1.52,j*h+2, .16,1.29,1.87,'window',a)
            g.box(x,y,top+1.13,4.45,7.21,.21,'white',a)
            g.tube((x,y,top+1.24),(x,y,top+2.4),.047,'steel')
        g.box(0,12.94*sx,top+.34,40,.46,1.34,wall)
        for j in range(-2,3):
            g.box(j*6.8,13.2*sx,top+.34,5.13,.16,.44,BLACK)
    _entry(c,g,0,-12.6,20.7,h=6.45,mat='#644f42')
    g.box(0,-16.55,7.3,18,.71,1.7,'#514033')
    g.box(0,-17,7.08,16.9,.22,.88,'#2f2025')
    for x0,letter in zip((-5.1,0,5.1),'世纪楼'):
        c.sign(letter,*g.pt(x0,-17.14,8.56),size=1.36,mat=GILT)
    c.sign('知 行 合 一    经 世 致 用',*g.pt(0,-17.169,7.04),size=.43,mat='#cc3327',depth=.011)
    for x in (-9,9):_roof_box(g,x,3,top+.12,5.2,6.4,2.9)
    for i in range(4):
        a=pi*i/2
        def T(j,k=0):
            return (cos(a+k*pi/2)*(2.0-.18*j),sin(a+k*pi/2)*(2.0-.18*j),top+.1+1.6*j)
        for j in range(8):
            g.tube(T(j),T(j+1),.088,'steel',8)
            g.tube(T(j),T(j,1),.044,'rail',6)
            g.tube(T(j),T(j+1,1),.049,'rail',6)
    g.tube((0,0,top+.2),(0,0,top+19.2),.19,'rail',10,.06)
    g.ball(0,0,top+19.23,.13,'glow_tail',8)
    g.finish()
    for sign in [-1,1]:
        name='西' if sign<0 else '东'
        g=Work(CAMPUS,'世纪楼 · '+name+'翼阶梯教室',-73+36*sign,145)
        _ring_facade(g,rect(0,19,25.7,20),6,3.7,wall,3.14,.674,units=True)
        for sx in (-1,1):
            g.box(12.45*sx,28.5,11.56,6.35,6.35,23.14,'ivory',pi/4)
            for j in range(6):
                g.box(12.45*sx+sx*2.29,30.8,j*3.7+2,.075,1.23,1.88,'window',pi*.25*sx)
        # Raised glazed halls on each side of the principal entrance.
        _ring_facade(g,rect(0,-18.9,25.32,20.3),3,4.09,'ivory',4.08,.75,units=False)
        g.box(-12.84*sign,-18.9,7.71,.33,18.5,6.42,'glass')
        for k in range(13):g.box(-13.07*sign,-27.9+1.50*k,7.71,.12,.068,6.44,'metal')
        for k in range(2):g.box(-13.1*sign,-18.9,6.2+2.9*k,.11,18.4,.12,'metal')
        g.box(-10.57*sign,0,5.53,7.45,19.4,11.02,'white')
        for i in range(4):g.box(-14.36*sign,0,2.2+i*2.28,.16,15,1.6,'glass2')
        g.finish()
    g=Work(CIVIC,'春华秋实 · 旋板与圆球',-72.9,117)
    g.poly(arc(0,0,8.33,n=42,ry=5.6)[:-1],.07,.42,'stone')
    g.poly(arc(0,0,7.85,n=42,ry=5.18)[:-1],.42,.95,'hedge')
    g.tube((0,0,.95),(0,0,2.47),2.16,'#4a3935',24,1.87)
    g.box(0,0,2.38,8,1.8,.75,'#4a3935')
    ribbons=[[(0,0,2.7),(.68,.15,3.46),(.89,.3,4.14),(.48,.47,4.8),(-1,.12,5.86),(-1.29,.1,6.49),(-1.19,.1,7.07),(-.24,.06,7.29)],
             [(-4.17,0,8.07),(-3.79,0,7.22),(-2.4,0,6.59),(-1,0,6.28),(.29,0,6.1),(2.34,0,6.21),(3.89,0,6.75),(4.45,0,7.53)]]
    # Swept polished sheet with continuous profile and tapered tips.
    for i,pts in enumerate(ribbons):
        prev=None
        for j in range(len(pts)-1):
            a,b,d,e=pts[max(0,j-1)],pts[j],pts[j+1],pts[min(len(pts)-1,j+2)]
            for k in range(11):
                t=k/10
                u=(j+t)/(len(pts)-1)
                if k==0 and j!=0:continue
                p=[.5*(2*B+(-A+D)*t+(2*A-5*B+4*D-E)*t*t+(-A+3*B-3*D+E)*t**3) for A,B,D,E in zip(a,b,d,e)]
                x0,y0,z0=p
                ag=.96+3.95*u
                w=(sin(pi*u)*.24+.67) if i==0 else (.54*sin(pi*u)+.095)
                edge=[]
                for ax,ay in [(-1,-1),(1,-1),(1,1),(-1,1)]:
                    if i==0:edge.append((x0+w*ax*sin(ag)+ay*.112*cos(ag),y0+w*ax*cos(ag)-.112*ay*sin(ag),z0+.075*ax))
                    else:edge.append((x0+.11*ax,y0+.137*ay,z0+ax*w))
                if prev:
                    for n in range(4):g.face([prev[n-1],prev[n],edge[n],edge[n-1]],INOX)
                else:g.face(edge,INOX)
                prev=edge
        g.face(prev,INOX)
    g.ball(.03,0,8.61,1.41,INOX,48)
    c.light(-73.4,114.4,2.9,power=460)
    g.finish()


def _academic(c,F):
    _century(c)
    # Auditorium crescent at the eastern end belongs to the same building.
    g=Work(CAMPUS,'第一综合楼 · 东端圆弧阶梯教室')
    for key,n in [(646741142,6),(1507621411,3)]:
        ps=F[key]['xy']; c.footprint(ps)
        _ring_facade(g,ps,n,3.86,'ivory',3.33,.65,ribs=True,units=(n>3))
    _entry(c,g,-184,67.8,11.3)
    _roof_box(g,-214,84,23.28,5.66,4.1,2.8)
    _roof_box(g,-164.8,75.3,23.28,5.2,4.5,3)
    g.finish()
    g=Work(CAMPUS,'图书馆 · 新馆 / 原馆 / 阅览连廊')
    c.footprint(F[646741143]['xy'])
    c.plaza([(-129,79),(-121,92),(-97,84),(-20,84),(-20,76),(-128,73)])
    # Room index places the new building entrance on the north-west side.
    west=[(-127.6,76.25),(-79.3,76.76),(-79.3,56.2),(-99,56),(-99,52.2),(-92.83,52.2),(-92.6,39.23),(-113.75,39.2),(-113.75,51.53),(-106.9,51.53),(-106.9,57.1),(-111.8,57.1),(-111.8,59.8),(-127.6,59.8)]
    east=[(-79.25,76.76),(-22,77.32),(-22.27,43.74),(-56.65,43.36),(-56.47,38),(-77.79,37.48),(-77.86,44.06),(-71.17,44.02),(-71.17,51),(-79.25,51)]
    _ring_facade(g,west,6,3.91,'ivory',3.54,.70,ribs=True)
    _ring_facade(g,east,4,4.06,'#b3ab98',3.09,.56,ribs=True,units=True)
    _entry(c,g,-104.3,76.6,15,h=5.46,mat='rail',a=pi)
    for x in (-110,-98.6):
        g.box(x,77.42,12.25,1.02,2.1,24.5,'white')
    g.box(-104.3,77.0,16.24,10.6,.64,15.4,'glass')
    for i in range(7):g.box(-109.22+1.64*i,77.41,16.11,.105,.14,15.69,'metal')
    for j in range(5):g.box(-104.3,77.48,8.59+3.80*j,10.5,.16,.093,'metal')
    g.box(-104.3,77.57,22.74,12.9,.52,2.79,'ivory')
    c.sign('图 书 馆',-104.3,77.91,22.84,1.82,pi,mat='#694f38')
    for x in [-45,-69]:
        _roof_box(g,x,62,16.39,6,6,2.8)
    _roof_box(g,-104,59,23.63,12,8,3.4)
    for x in [-115.1,-89]:
        for y in [65.25,69.6]:
            g.box(x,y,23.89,7.5,3.22,.38,'skyglass')
            for k in range(8):g.box(x-3.42+.98*k,y,24.12,.049,3.28,.08,'steel')
    c.plaza(rect(-75,25,105,15.7))
    g.finish()
    # 攀登楼 has a pair of octagonal stairwells. Keep the separate measured footprints.
    g=Work(CAMPUS,'攀登楼 · 侧翼与双八角楼')
    for key,n in ((1458467104,4),(1458467105,6),(1458467106,6),(1458467107,5)):
        ps=F[key]['xy'];c.footprint(ps)
        _ring_facade(g,ps,n,3.6,'#ccb99e',3.8,.57,ribs=True)
    _entry(c,g,21.2,55.5,8.5,a=-pi/2)
    g.finish()
    _traffic(c,F)
    _shed(c,F[646706197],'礼堂 · 高侧窗与台口',False)
    _shed(c,F[646741119],'体育馆 · 拱肋',True)


def _traffic(c,F):
    x,y,w,d,a=F[646741115]['obb']
    c.reserve(x,y,w,d,a)
    g=Work(CAMPUS,'交通楼 · 蓝色金属屋面 / 南门厅',x,y,a)
    r=Random(74)
    top=5*3.9
    g.box(0,0,top/2,w,d,top,'white')
    for s in (-1,1):
        y0=s*d/2
        for i in range(15):
            xx=(i-7)*(w-.61)/14
            g.box(xx,y0+s*.18,top/2,.45,.56,top+.06,'white')
            if i==14:continue
            xx+=(w-.61)/28
            for k in range(5):
                z=k*3.9+2.19
                g.box(xx,y0+s*.06,z,4.8,.21,2.24,'rail')
                g.box(xx,y0+s*.18,z,4.59,.12,2.07,r.choice(('glass','window','window2','glass2')))
                for dx in [-1.12,0,1.12]:g.box(xx+dx,y0+s*.28,z,.059,.09,2.1,'metal')
                g.box(xx,y0+s*.28,z+.42,4.68,.075,.062,'metal')
                g.box(xx,y0+s*.24,z-1.14,5.03,.49,.10,'trim')
                if k<2:
                    for m in range(-10,11):g.box(xx+m*.219,y0+s*.39,z,.024,.038,2.1,'steel')
                elif r.random()<.63:
                    g.box(xx-1.77,y0+s*.38,z-1.23,.83,.56,.53,'ivory')
                    g.tube((xx-1.87,y0+s*.65,z-1.23),(xx-1.87,y0+s*.69,z-1.23),.22,'rail',12)
            for xx2 in (-.85,.85):
                for j in range(5):g.box(xx+xx2+j*.12-.24,y0+s*.04,19.03,.055,.13,.48,'rail')
        # Standing seam roof pitch and gutter.
        g.beam((-w*.5-.55,y0,19.78),(w*.5+.55,y0,19.78),.36,.32,'steel')
        g.face([(-w*.5-.5,0,21.09),(-w*.5-.5,-abs(y0)*1.04,19.86),(w*.5+.5,-abs(y0)*1.04,19.86),(w*.5+.5,0,21.09)] if s<0 else [(-w*.5-.5,0,21.09),(w*.5+.5,0,21.09),(w*.5+.5,y0*1.04,19.86),(-w*.5-.5,y0*1.04,19.86)],'#2670ad')
        for i in range(128):
            xx=-w*.5+i*w/127
            g.beam((xx,0,21.09),(xx,y0*1.04,19.86),.046,.045,'#3388c0')
        g.face([(s*w/2,-d/2,19.43),(s*w/2,d/2,19.43),(s*w/2,0,21.1)],'white')
        for j in range(5):
            g.box(s*(w/2+.03),0,1.92+3.9*j,.19,3.7,2.31,'glass')
            g.box(s*(w/2+.59),0,.31+3.9*j,1.38,4.86,.21,'ivory')
            g.box(s*(w/2+1.21),0,.72+3.9*j,.16,4.8,.86,'ivory')
        for j,letter in enumerate('交通楼'):
            c.sign(letter,*g.pt(s*(w/2+.17),-6.72,17.82-j*1.39),1.23,a+s*pi/2,mat='#433e37')
    g.box(0,0,19.67,w+1.71,d+.98,.42,'ivory')
    _entry(c,g,0,-d/2,15.68,h=4.65)
    c.sign('交通运输工程学院',*g.pt(0,-d/2-4.22,5.81),1.01,a,mat='#b59465')
    c.sign('School of Traffic & Transportation Engineering',*g.pt(0,-d/2-4.29,4.92),.34,a,mat='white')
    g.box(-22.1,-14.2,.46,7.46,1.42,.97,'concrete')
    g.ball(-22.08,-14.2,1.31,1.033,'#b68a64',14,1.4)
    g.box(-22.1,-14.2,1.61,6.37,1.1,1.48,'#aa8365')
    c.sign('交通运输工程学院',*g.pt(-22.1,-14.79,1.58),.57,a,mat='#94201e')
    g.finish()


def _shed(c,f,name,turn):
    x,y,w,d,a=f['obb']
    if turn:a+=pi/2;w,d=d,w
    c.reserve(x,y,w,d,a)
    g=Work(SPORT if turn else CAMPUS,name,x,y,a)
    h=_ring_facade(g,rect(0,0,w,d),2,5.03,'ivory',4.52,.59,ribs=True)
    roof='#8b9295' if turn else '#875a4f'
    def pt(i,end):
        th=pi*i/22
        return (end*(w*.5+.72),-cos(th)*(d*.5+.94),h+.91+3.93*sin(th))
    for i in range(22):
        g.face([pt(i,-1),pt(i,1),pt(i+1,1),pt(i+1,-1)],roof)
        g.beam(pt(i,-1),pt(i,1),.09,.078,'steel' if turn else '#75433c')
    for end in (-1,1):
        g.face([pt(i,end) for i in range(23)],'white')
    if not turn:
        _entry(c,g,0,d/2,19,h=5.2,a=pi)
        for k in [-2,-1,1,2]:g.box(3.45*k,d/2+2,5.6,.74,.91,11.14,'white')
        g.box(0,d/2+2.23,10.73,20,2.24,1.42,'ivory')
        c.sign('礼 堂',*g.pt(0,d/2+3.42,10.73),1.13,a+pi,mat=RED)
    g.finish()

def _construction(c,F):
    # The newer project tender gives 1 basement + 4 common storeys + 9 tower storeys,
    # 57.8 m nominal height at completion. Exposed frames indicate work in progress.
    site=F[1458467086]
    x,y,_,_,a=site['obb']
    c.plaza(site['xy'],'mud');c.exclude(site['xy'])
    g=Work(SITE,'施工围挡 · 运输道和吊装区',x,y,a)
    w,d=92.0,64.0
    gap=22.75
    c.block('铁道学科发展大楼 · 四层连体裙房',x,y,w,d,4,'site',a=a,h=4.55,front=False)
    for j in (-1,1):
        X,Y=g.xy(0,j*gap)
        count=9 if j==1 else 8
        c.block('铁道学科发展大楼 · '+('北' if j==1 else '南')+'塔施工层',X,Y,w,18.5,count,
                'site',a=a,z=18.2,h=4.4,front=False)
        # Structural cores, hoists, rebar and cross-bracing inside the temporary screens.
        for xo in (-30.8,32.3):
            g.box(xo,j*gap,(18.2+4.4*count)/2,8.73,7.22,18.2+4.4*count,'concrete')
            g.box(xo,j*gap,18.68+4.4*count,6.0,4.75,.93,'stone')
            for i in range(16):
                for q in [-1,1]:
                    z=18.2+4.4*count
                    g.tube((xo-3.2+i*.43,j*gap+q*2.41,z),(xo-3.2+i*.43,j*gap+q*2.41,z+2.11),.025,RUST,5)
        for k in [-1,1]:g.box(0,j*gap+k*4.9,9.14,90,1.09,18.2,'concrete')
        for i in range(12):
            for k in (0,1):g.box(-41+i*7.5,j*gap+k*6,9.06,.77,.77,18.2,'concrete')
        for k in (-1,1):
            g.box(j*16+k*.74,j*34.1,28.94,.11,.12,58,'#b86826')
        for i in range(43):g.box(j*16,j*34.1,1.33*i,1.55,.1,.071,'#b86826')
        g.box(j*16,j*34.07,12.9+7*j,3.53,1.83,2.43,'#be5428')
        g.box(j*16,j*35.03,13.21+7*j,3.22,.165,.84,'#544036')
        for i in range(9):
            g.box(j*16-1.58+.394*i,j*35.12,13.2+7*j,.04,.046,.88,'#b86826')
        top=18.2+count*4.4
        for sx1 in [-1,1]:
            X=22*sx1
            g.box(X,j*gap-3.55,top+.66,5.5,3.27,.83,'#b7a281')
            for dx in [-1.76,1.76]:
                g.box(X+dx,j*gap-3.55,top+1.04,.1,3.44,.12,'rail')
            for k in range(12):
                X1=14.1*sx1+.172*k
                g.tube((X1,j*gap+4.65,top+.45),(X1+1.03,j*gap+4.65,top+.45),.099,'#8a7261')
        for k in range(7):
            X=-25+k*8.1
            for sx1 in [-1,1]:
                Y=j*gap+4*sx1
                for ix in range(3):
                    for iy in range(3):g.tube((X+.27*ix,Y+.24*iy,top+.27),(X+.27*ix,Y+.24*iy,top+2.13),.036,RUST,6)
                g.box(X+.27,Y+.24,top+.46,.92,.91,.54,'concrete')
        # Distinct jib levels avoid a collision across the courtyard.
        c.crane(*g.xy(j*32.8,j*37.46),h=68+j*4.65,a=a+(3.76 if j>0 else .69))
    for i in range(4):
        a0=pi/2*i
        L,B=((122,103) if i%2==0 else (103,122))
        for j in range(round(L/2.36)):
            z=(j+.5)/round(L/2.36)*L-L/2
            if i==0 and -12<z<2:continue
            X=z*cos(a0)+B/2*sin(a0);Y=z*sin(a0)-B/2*cos(a0)
            g.box(X,Y,1.29,2.39,.16,2.56,'#c5d3cc' if j%7 else '#407579',a0)
            g.box(X,Y,2.51,2.50,.22,.11,'#295f61',a0)
            g.box(X,Y,.29,2.50,.23,.57,'#46636b',a0)
    for i in (-12,2):g.box(i,-51.5,2.76,.87,.97,5.5,'#195b84')
    g.box(-5,-51.5,5.53,15,.97,1.52,'#195b84')
    c.sign('中南大学铁道学科发展大楼',*g.pt(-5,-52.06,5.53),.86,a,mat='white')
    c.light(*g.pt(-5,-49.2,4.8),power=1120)
    for i in range(6):
        g.box(-50+i*6.15,46,1.55,6,3.1,3.1,'white')
        g.box(-50+i*6.15,46,3.17,6.17,3.35,.2,'#3f729a')
        g.box(-50+i*6.15,44.36,1.77,2.44,.18,1.28,'window2')
        g.box(-48+i*6.15,44.36,1.13,.85,.17,2.2,'steel')
    for j in range(8):
        X=55 if j<4 else -55
        Y=-25+16*(j%4)
        for k in range(6):
            g.box(X+1.14*(k%3),Y,.35+.49*(k//3),1.03,8.7,.47,'wood' if j%2 else RUST)
    g.finish()


def _west_plaza(c):
    # Axis through the pair of entrances. Street and gate are separate from the monument.
    c.plaza([(-394,65),(-364,65),(-361,43),(-295,43),(-294,138),(-366,139),(-366,116),(-394,116)])
    c.exclude(rect(-338,91.8,122,101))
    c.plaza(rect(-320,91.7,41,8.1),'plaza')
    g=Work(CIVIC,'西大门广场 · 经纬球与五瓣曲面支座',-309.4,91.7)
    for j in range(4):g.tube((0,0,.045+.18*j),(0,0,.24+.18*j),8.62-.39*j,'marble',32)
    for k in range(4):
        a=k*tau/4+pi
        # Four tapered stainless stems with paired arms and open space between them.
        for j in range(18):
            def point(t):
                r=3.17-.96*t+.12*t**4.4
                return (cos(a)*r,sin(a)*r,.74+16.48*t)
            t=j/18
            g.tube(point(t),point((j+1)/18),1.16-.45*t,INOX,32,1.16-.45*(t+1/18))
        for s in [-1,1]:
            def arm(u):
                r=2.47+2.78*u**1.5
                th=a+s*.542*u
                return r*cos(th),r*sin(th),9.74+6.66*u
            for q in range(15):
                g.tube(arm(q/15),arm((q+1)/15),.73-.62*q/15,INOX,16,.73-.62*(q+1)/15)
    # Plinth steps and paved expansion joints read especially well at pedestrian height.
    for i in range(-16,17):
        g.box(-19,i*1.69,.048,68,.019,.009,'stone')
        g.box(-18.5+i*1.69,0,.049,.021,54,.009,'stone')
    z=18.2
    r=5.95
    def sphere(lon,lat,r0=r):
        v=r0*cos(lat)
        x1,y1,z1=cos(lon)*v,sin(lon)*v,r0*sin(lat)
        return x1,y1*cos(.60)+z1*sin(.60),z+z1*cos(.60)-y1*sin(.60)
    for i in range(12):g.chain([sphere(i*tau/12,-pi/2+j*pi/32) for j in range(33)],.08,INOX)
    for i in (-3,-2,-1,0,1,2,3):
        g.chain([sphere(j*tau/48,i*pi/8) for j in range(49)],.09,INOX)
    # Stamped metal silhouettes, simplified at this scale.
    for lon0,lat0,outline in [
        (pi,.28,[(-1,.38),(-.9,.65),(-.3,.92),(-.12,.71),(.22,.85),(.78,.66),(.92,.27),(.58,.14),(.52,-.22),(.22,-.34),(.11,-.12),(-.08,-.45),(-.32,.03),(-.7,.09),(-.83,.29)]),
        (pi-.68,.02,[(-.37,.39),(-.16,.57),(.26,.43),(.51,.12),(.37,-.14),(.07,-.69),(-.11,-.53),(-.15,-.09),(-.39,.02)]),
        (pi+.76,-.49,[(-.32,.08),(.11,.28),(.31,.02),(.21,-.23),(-.28,-.17)]),
        (.48,.54,[(-.81,.22),(-.15,.61),(.82,.31),(.45,-.04),(.09,-.18),(-.04,-.39),(-.39,-.21),(-.67,.13)]),
        (.56,-.31,[(-.15,.5),(.48,.27),(.35,-.07),(-.04,-.66),(-.18,-.28),(-.31,.27)])]:
        for k,(u,v) in enumerate(outline):
            u2,v2=outline[(k+1)%len(outline)]
            def pos(i,j):
                return sphere(lon0+(i*u+j*u2)/9,lat0+(i*v+j*v2)/9,5.995)
            for i in range(9):
                for j in range(9-i):
                    if i+j==8:g.face([pos(i,j),pos(i,j+1),pos(i+1,j)],GILT)
                    else:g.face([pos(i,j),pos(i,j+1),pos(i+1,j+1),pos(i+1,j)],GILT)
    for s in (-1,1):
        for i in range(6):
            p=-48+i*6.5
            g.box(p,31*s,.49,5.6,8,.8,'stone')
            g.box(p,31*s,1.09,5.27,7.59,.57,'hedge')
            if i%2==0:c.tree(*g.xy(p,31*s),8.72+i*.77,'pine')
        c.light(*g.pt(-5.25,s*4.7,1.41),power=1380)
    g.finish()
    # Paired inbound and outbound traffic. Space is left between the two gatehouses.
    g=Work(CIVIC,'西门 · 花岗石校名墙与传达室',-385,92,-pi/2)
    g.box(0,0,.5,10.45,2.3,1,'stone')
    g.box(0,0,1.87,10,1.81,2.41,'#704845')
    g.box(0,0,3.14,10.41,2.27,.25,'#5f4544')
    c.sign('中 南 大 学',*g.pt(0,-.98,2.18),1.34,-pi/2,mat='#e4ba68')
    c.sign('天 心 校 区',*g.pt(0,-.98,1.19),.48,-pi/2,mat='#e4ba68')
    for s in (-1,1):
        g.box(s*16.8,0,1.52,4.2,6.44,3,'ivory')
        g.box(s*16.8,0,1.92,4.34,6.58,1.32,'glass')
        g.box(s*16.8,0,3.21,5.8,7.25,.41,'rail')
        for k in (-1,1):g.box(s*16.8+k*1.9,0,2,.23,6.7,2.3,'white')
        for k in (-1,1):
            g.box(s*10+k*3.1,0,.61,.34,.4,1.23,'yellow')
            g.beam((s*10+k*3.1,0,1.2),(s*10+k*2,0,3.85),.09,.14,'mark')
        c.light(*g.pt(s*10,0,4),power=684)
    g.finish()
    for yy in [-20,-14,-9,-6,6,9,14,20]:c.tree(-292,91.7+yy,10.6+.128*abs(yy),'pine')
    for x,y in [(-318,151),(-300,149),(-316,31),(-302,28),(-279,69),(-279,114)]:
        c.tree(x,y,12,'pine')
    c.road([(-306,91.6),(-259,91.6)],8.1,'path',False,True,False)

def _track(g,L,typ='wood'):
    if typ=='slab':
        g.box(0,0,.10,L,3.66,.21,'concrete')
        for k in range(1,round(L/.62)):
            u=-L/2+.62*k
            for s in (-1,1):g.box(u,s*.72,.242,.33,.65,.09,'trim')
    else:
        g.box(0,0,.14,L,3.7,.24,'gravel')
        for k in range(1,round(L/.62)):
            u=-L/2+.62*k
            g.box(u,0,.27,.23,2.57,.155,'wood' if typ=='wood' else 'stone')
    for j in (-1,1):
        v=j*.753
        g.box(0,v,.353,L,.134,.048,'dark')
        g.box(0,v,.417,L,.039,.12,RUST)
        g.box(0,v,.494,L,.076,.045,'steel')
        for k in range(1,round(L/.62)):
            u=-L/2+.62*k
            g.box(u,v,.353,.143,.273,.076,'rail')



def _gear(g,axles,r=.495,spokes=False):
    for x in axles:
        g.tube((x,-1.06,r),(x,1.06,r),.154,'rail',10)
        for sign in (-1,1):
            g.tube((x,.632*sign,r),(x,sign*.789,r),r,'steel',22)
            g.tube((x,.791*sign,r),(x,sign*.814,r),r*.905,BLACK,22)
            g.tube((x,.815*sign,r),(x,sign*1.01,r),r*.28,RED if spokes else 'rail',12)
            if spokes:
                for j in range(13):
                    a=tau*j/13
                    g.beam((x,.86*sign,r),(x+cos(a)*.9*r,.86*sign,r+sin(a)*.9*r),.058,.063,'#993a32')
            else:
                g.box(x,sign*1.07,r,.48,.24,.36,'rail')
                for j in range(3):
                    g.box(x,sign*1.04,r+.275+.069*j,.49,.285,.037,'dark')


def _js(c,x,y,a):
    g=Work(RAIL,'建设 JS1953 · 锅炉 / 机架 / 动轮 / 煤水车',x,y,a,.516)
    b=BOILER
    # 23.389 by 3.33 by 4.70 m, 2-8-2 wheel arrangement.
    g.box(4.09,0,.922,14.92,1.575,.59,'shadow')
    _gear(g,[.88,2.56,4.24,5.92],.685,True)
    _gear(g,[-1.35,8.64],.467,True)
    for s in (-1,1):
        g.tube((7.01,s*1.12,.94),(8.4,s*1.12,.94),.39,b,17)
        g.tube((6.85,s*1.12,.94),(7.05,s*1.12,.94),.4,'steel',17)
        g.beam((.84,s*1.034,.61),(6.21,s*1.034,.61),.105,.112,'metal')
        g.beam((2.50,s*1.15,.65),(6.97,s*1.15,.93),.121,.114,'steel')
        g.beam((3.84,s*1.24,1.35),(7.97,s*1.24,1.35),.068,.064,'metal')
        g.box(4.15,s*1.28,1.76,12.63,.61,.115,'rail')
        g.box(4.15,s*1.601,1.77,12.68,.057,.098,'mark')
        g.tube((-1,s*1.16,3.35),(9.92,s*1.16,3.35),.042,'steel',9)
        g.tube((.4,s*1.34,2.04),(9.38,s*1.34,2.04),.084,BLACK,10)
        for i in range(8):g.tube((-.04+i*1.25,s*1.05,3.1),(-.04+i*1.25,s*1.16,3.38),.026,'rail',7)
    g.tube((-1.5,0,2.878),(10.3,0,2.878),1.087,b,64)
    for x0 in [-.4,1.31,2.61,4.21,5.84,7.49,9.12,10.24]:
        g.tube((x0,0,2.878),(x0+.077,0,2.878),1.121,'rail' if x0<9 else 'dark',64)
    for u,m in [(1.64,.41),(4.51,.41),(6.63,.318),(9.53,.387)]:
        g.tube((u,0,3.87),(u,0,4.46),m,b,17)
        g.tube((u,0,4.41),(u,0,4.52),m+.059,'dark',17)
        g.tube((u,0,4.51),(u,0,4.61),m,'rail',17,m*.63)
    g.tube((10.3,0,2.878),(10.51,0,2.878),1.035,'shadow',32,.949)
    g.tube((10.51,0,2.878),(10.565,0,2.878),.89,b,32)
    for j in range(20):
        v=cos(tau*j/20)*.929;z=2.878+sin(tau*j/20)*.929
        g.tube((10.495,v,z),(10.61,v,z),.038,'steel',6)
    g.tube((10.06,0,4.06),(10.65,0,4.06),.245,'dark',17)
    g.tube((10.66,0,4.06),(10.695,0,4.06),.201,'metal',17)
    g.box(10.59,0,2.87,.08,1.042,.35,RED)
    c.sign('JS 1953',*g.pt(10.64,0,2.875),.218,a+pi/2,mat='white',depth=.009)
    for side in (-1,1):
        g.chain([(9.87,side*1.26,1.83),(9.87,side*1.26,3.07),(9.42,side*1.26,3.46),(6.79,side*1.26,3.46),(6.51,side*1.29,3.15),(.02,side*1.29,3.15)],.033,'steel',9)
        g.chain([(7.35,side*1.09,1.89),(7.35,side*1.16,2.47),(8.02,side*1.31,2.61),(8.86,side*1.31,2.61)],.053,'rail',9)
        g.box(10.22,side*1.45,1.69,1.49,.16,.147,'#282629')
        for j in range(4):
            g.box(10.66,side*1.38,.83+j*.25,.56,.51,.055,'steel')
        g.box(10.88,side*1.49,1.28,.083,.093,1.25,RED)
        g.tube((10.77,side*1.16,1.75),(10.77,side*1.16,2.44),.027,INOX)
        g.chain([(11.61,side*.438,.87),(11.74,side*.628,.62),(11.72,side*.89,.51),(11.51,side*1.02,.87)],.048,BLACK)
    g.box(11.61,0,.92,.65,.32,.32,BLACK)
    g.box(11.96,0,.93,.22,.47,.44,'rail')
    g.box(10.88,0,1.4,.68,2.64,.95,RED)
    g.box(11.54,0,.923,.29,3.33,.36,RED)
    for i in range(-8,9):g.beam((11.47,i*.177,.75),(11.64,i*.171,.094),.055,.068,RED)
    for s in (-1,1):
        g.tube((10.47,1.09*s,1.9),(10.47,1.09*s,2.68),.052,'metal')
        g.tube((10.56,1.09*s,2.20),(10.81,1.09*s,2.20),.159,'dark')
        g.tube((10.805,1.09*s,2.20),(10.85,1.09*s,2.20),.122,'white')
        g.beam((11.24,.324*s,1.48),(11.24,.035*s,1.32),.052,.063,'mark')
    g.tube((11.24,0,1.586),(11.269,0,1.586),.181,'mark',17)
    g.tube((11.27,0,1.586),(11.28,0,1.586),.128,RED,17)
    g.box(11.25,0,1.428,.061,.069,.32,'mark')
    # Cab and riveted tender.
    g.box(-1.51,0,2.74,3.42,2.94,3.41,b)
    g.box(-1.64,0,4.49,3.98,3.24,.158,BLACK)
    g.box(-1.64,0,4.61,3.85,2.55,.13,'dark')
    g.box(-7.65,0,1.19,7.71,2.85,.45,'dark')
    g.box(-7.60,0,2.52,7.63,2.911,2.49,b)
    for j in range(16):g.box(-11+j*.44,0,3.81+.05*sin(j*18.2),.48,2.54,.28,'shadow')
    _gear(g,[-10.74,-9.21,-6.55,-5.1],.467)
    for s in (-1,1):
        g.box(-1.43,1.50*s,3.4,2.69,.117,1.07,'auto_glass')
        for u in (-2.8,-1.42,-.05):g.box(u,1.56*s,3.4,.068,.09,1.18,'rail')
        g.box(-7.62,1.50*s,2.49,7.66,.079,2.46,'#242827')
        for k in range(13):g.box(-11.35+.62*k,1.56*s,2.56,.047,.048,2.5,'rail')
        c.sign('JS 1953',*g.pt(-1.54,1.57*s,2.34),.32,a+(pi if s>0 else 0),mat='mark',depth=.007)
    g.finish()


def _electric(c,x,y,a,diesel=False):
    L,W,H=(20.49,3.309,4.50) if diesel else (20.,3.10,4.38)
    m='#385048' if diesel else '#465974'
    stripe='#dfba73' if diesel else '#d9ddd8'
    g=Work(RAIL,'东风4 · DF4 1983' if diesel else '韶山3 · SS3 2013',x,y,a,.516)
    g.box(0,0,1.09,L-.64,W-.39,.53,'shadow')
    _gear(g,[-7.95,-6.1,-4.25,4.25,6.1,7.95])
    g.box(0,0,2.48,L-1.17,W,2.51,m)
    g.box(0,0,3.823,L-1.35,W-.21,.32,'rail')
    g.box(0,0,4.02,L-2.03,W-.74,.21,'steel')
    for s in (-1,1):
        x0=L/2*s
        g.box(x0-.33*s,0,2.11,.55,W-.07,1.77,m)
        g.box(x0-.46*s,0,3.001,.31,W-.12,1.16,'auto_glass')
        g.box(x0-.476*s,0,3.719,.46,W-.12,.33,'trim')
        g.box(x0-.19*s,0,2.414,.37,W,.31,stripe)
        g.box(x0-.1*s,0,1.56,.24,W-.03,.23,stripe)
        g.box(x0-.29*s,0,.81,.61,W-.18,.48,RED)
        g.box(x0-.33*s,0,3.29,.28,.12,.81,'steel')
        g.tube((x0-.22*s,0,3.86),(x0+.038*s,0,3.86),.178,'ivory',16)
        for k in (-1,1):
            g.tube((x0-.12*s,k*.99,1.88),(x0+.01*s,k*.99,1.88),.115,'white',12)
            g.box((L/2-1.46)*k,s*W*.5,3.169,1.38,.069,.893,'auto_glass')
            g.box((L/2-2.54)*k,s*W*.5,2.57,.75,.048,2.08,'dark')
            g.box((L/2-2.54)*k,s*(W*.5+.034),3.15,.56,.054,.74,'auto_glass')
        g.box(0,s*(W*.5+.018),2.411,L-1.02,.091,.31,stripe)
        g.box(0,s*(W*.5+.018),1.56,L-1.02,.071,.235,stripe)
        for k in range(-3,4):
            g.box(k*1.766,s*(W*.5+.029),3.18,1.36,.077,.859,'dark')
            for l in range(6):g.box(k*1.766,s*(W*.5+.085),2.84+.126*l,1.35,.033,.036,'steel')
        name='DF4   1983' if diesel else 'SS3   2013'
        c.sign(name,*g.pt(x0+s*.026,0,2.015),.238,a+pi/2*s,mat='white',depth=.009)
        c.sign(name,*g.pt(0,s*(W*.5+.08),2.01),.327,a+(pi if s>0 else 0),mat='white',depth=.01)
        if diesel:
            for j in (1.6,4.33):
                g.tube((j*s,0,4.04),(j*s,0,4.23),.91,'dark',20)
                for k in range(-4,5):
                    g.box(j*s,.18*k,4.261,2*sqrt(.90**2-(.18*k)**2),.05,.068,'steel')
        else:
            for k in (-1,1):
                for y1 in (-.73,.73):
                    g.tube((5.3*s+.93*k,y1,4.09),(5.3*s+.93*k,y1,4.28),.112,'#864e39',12)
            for dy in (-.54,.54):
                g.chain([(5.29*s,dy,4.25),(3.89*s,dy,4.61),(5.28*s,dy,5.07),(6.65*s,dy,4.62),(5.29*s,dy,4.25)],.045,'rail')
            g.tube((5.27*s,-1.22,5.09),(5.27*s,1.22,5.09),.047,'rail')
    g.finish()


def _railpark(c,F):
    # The three heads look towards the same fan of steps at the crossing.
    c.exclude(F[1458428714]['xy'])
    c.plaza(rect(118.7,58.26,27.4,14.54),'plaza')
    c.plaza(arc(123,58.2,11.38,n=42)[:-1],'concrete')
    for key,typ,L in [(1458467103,'wood',33.72),(646741184,'twin',29.7),(1458467102,'slab',29.9)]:
        x,y,w,d,a=F[key]['obb']
        if key!=1458467103:a+=pi
        g=Work(RAIL,'机车展线 · '+dict(wood='木枕',twin='混凝土枕',slab='无砟板')[typ],x,y,a)
        _track(g,L,typ)
        if typ!='slab':
            rng=Random(key)
            for kk in (-1,1):
                g.face([(-L*.5,kk*1.34,.284),(-L*.5,kk*2.16,.081),(L*.5,kk*2.16,.081),(L*.5,kk*1.34,.284)],'gravel')
                for j in range(1340):
                    d1=rng.uniform(1.02,2.03)
                    hh=rng.uniform(.03,.083)
                    g.box(rng.uniform(-L*.499,L*.499),d1*kk,.26-.19*max(0,d1-1.4),hh*1.66,hh*1.24,hh*1.25,
                          rng.choice(('concrete','rail','gravel','stone','bank','dark')),rng.random()*pi)
        for s in (-1,1):
            g.box(0,s*2.27,.11,L,.59,.12,'trim')
            g.box(0,s*3.44,.115,L,1.58,.12,'#8a5142')
            for k in range(round(L/1.2)):
                g.box(-L/2+k*1.2,s*2.27,.174,.026,.59,.013,'stone')
        g.finish()
        if key==1458467103:_js(c,x,y,a)
        else:_electric(c,x,y,a,key==646741184)
    g=Work(RAIL,'铁路园 · 弧形阶台与景观线')
    _track4=Work(RAIL,'景观线 · 演示轨枕',140.64,58.21,0)
    _track(_track4,9.4,'slab');_track4.finish()
    for i in range(5):
        r0=7.4+.48*i
        for j in range(31):
            p0=-.96+j*1.85/31
            p1=-.96+(j+1)*1.85/31
            g.poly([(123+rr*cos(a),58.22+rr*sin(a)) for rr,a in [(r0,p0),(r0+.49,p0),(r0+.49,p1),(r0,p1)]],.037,.19+.14*i,'stone' if j%2 else 'trim')
    pool=[(146,59.8),(144.1,62.32),(146.37,64),(151.2,64.4),(155.74,62.12),(154.1,58.22),(155.08,53.5),(148.82,49.8),(145.13,52),(143.14,55.15),(146,55.15)]
    c.lake(pool,z=-.275)
    for j in range(2):
        p=(66+j*22,58.3)
        for s in (-1,1):
            g.beam((p[0],p[1]+s*3.7,.095),(p[0]+19,p[1]+s*18.7,.095),1.47,.052,'#975540')
    for s in (-1,1):
        for i in range(4):
            X=68.45+12*i;Y=58.3+s*10.72
            c.tree(X,Y,1.87 if i%2 else 1.34,'bush')
            c.tree(X-2.3,Y+s*8.32,7.6+i*1.19,'red' if i%3==0 else 'tree')
        for X in (69.6,105.5):
            Y=58.31+s*7
            g.tube((X,Y,.01),(X,Y,5.19),.125,'rail',9,.071)
            for m in range(6):
                a=tau*m/6
                g.tube((X,Y,4.43),(X+.87*cos(a),Y+.87*sin(a),4.93),.052,'rail',7)
                g.ball(X+.87*cos(a),Y+.87*sin(a),5.03,.204,'glow_walk',10)
            g.tube((X,Y,4.55),(X,Y,5.19),.325,'glow_walk',8,.407)
            g.tube((X,Y,5.19),(X,Y,5.26),.438,'#5e4831',8,.245)
            for m in range(8):
                a=tau*m/8
                g.tube((X+.337*cos(a),Y+.337*sin(a),4.53),(X+.446*cos(a),Y+.446*sin(a),5.20),.025,'rail',6)
            g.ball(X,Y,5.47,.222,'glow_walk',12)
            g.tube((X,Y,.01),(X,Y,.62),.283,'rail',10,.185)
            c.light(X,Y,5.15,power=676)
        for j in range(3):
            X=130.04+j*1.61
            c.tree(X,58.12+s*(16+j*.91),5.14+j,'tree')
    for x0,y0 in ((115,40),(116,79),(157,49),(160,57),(160,63),(138,17),(101,79),(78,35)):
        c.tree(x0,y0,10.43)
    for X,Y in [(66,35.2),(67,81.2),(88,83.5),(105,79.41),(110,32.31),(102,37.71),(88,32.1),(73,44.81),(74,68.35)]:
        c.tree(X,Y,10.67+.031*X,'pine' if X<75 else 'tree')
    # Benches, small interpretation boards and a pedestrian shelter on the south side.
    for x0,y0 in [(91.32,46.32),(101.3,70.85),(81.2,73.15),(71,48.3)]:
        for u in [-1.07,1.07]:
            g.box(x0+u,y0,.29,.172,.52,.48,'rail')
        for j in range(4):g.box(x0,y0+.11*j-.165,.56,2.91,.094,.080,'wood')
        for j in range(3):g.box(x0,y0+.252,.68+j*.11,2.91,.084,.088,'wood')
        for u in [-1.10,1.10]:g.box(x0+u,y0+.216,.73,.065,.073,.54,'rail')
    for j in range(4):
        g.box(81.4+j*3,51.54,1.34,.149,.18,2.63,'wood')
        g.beam((81.4+j*3,51.54,1.98),(81.4+j*3,52.5,2.84),.084,.12,'wood')
    for i in range(11):
        g.box(85.85,50.79+.189*i,2.74+.026*i,10.6,.192,.081,'#644b40')
    for i in range(6):
        for s in (-1,1):
            g.box(69+6*i,58+s*4.42,.393,.12,.13,.8,'rail')
        g.box(69+6*i,53.53,.86,1.17,.506,.083,'metal')
        g.box(69+6*i,53.53,.905,1.07,.406,.015,'#45595c')
        for j in range(3):g.box(69+6*i,53.39+j*.081,.917,.79,.018,.011,'mark')
    for j in range(-4,5):
        g.box(111.38,58.26+1.69*j,.048,13.87,.042,.008,'#8e7972')
        g.box(111.38+1.68*j,58.26,.048,.045,14.23,.008,'#8e7972')
    for j in range(5):
        for i in (-1,1):c.tree(104.11-5.12*j,58.17+i*(9.12+j*.154),1.67+.093*j,'bush')
    for j in (108.21,101.58,96.22,86.23):
        for k in (-1,1):
            c.tree(j+.34,58.16+k*12.23,1.38,'azalea')
            c.tree(j+1.42,58.16+k*12.22,1.85,'bush')
    g.finish()

def _rail_fence(g,x,y,w,d,h=3,mat='#426b60'):
    for k in (-1,1):
        for l in (-1,1):
            if l<0:x0,y0,dx,dy=x-w*.5,y+k*d*.5,w,0
            else:x0,y0,dx,dy=x+k*w*.5,y-d*.5,0,d
            n=max(2,round((dx+dy)/2.7))
            for i in range(n+1):
                p=x0+i*dx/n;q=y0+i*dy/n
                g.tube((p,q,.02),(p,q,h),.044,mat,7)
            for j in range(1,1+round(h*3.5)):
                z=j*h/round(h*3.5)
                g.tube((x0,y0,z),(x0+dx,y0+dy,z),.035 if z==h else .012,mat,5)


def _bullet(c):
    # The white nose and blue glazing are visible on the north side of the
    # transport building in the school's high oblique photograph (traffic7).
    x,y=-237.8,259.6
    c.plaza(rect(x,y,11.61,34),'concrete')
    g=Work(SPORT,'复兴号车头展示 · 场边实训段',x,y,-pi/2)
    _track(g,30,'slab')
    _rail_fence(g,0,0,32,9.4,h=2.18)
    # Cross sections perpendicular to direction of travel: roof, window belt, belly.
    profile=[(.0,.0),(.80,.0),(.94,.065),(1,.198),(1,.428),(.986,.701),(.93,.867),
             (.79,.977),(.58,1),(-.58,1),(-.79,.977),(-.93,.867),(-.986,.701),
             (-1,.428),(-1,.198),(-.94,.065),(-.80,0)]
    cuts=[(-13.5,1.642,4.11),(-12.6,1.642,4.11),(2.86,1.642,4.11),(4.56,1.626,4.09),
          (6.11,1.593,3.91),(7.41,1.57,3.53),(8.91,1.489,2.96),(10.8,1.31,2.27),
          (12.16,1.086,1.837),(12.81,.789,1.495),(13.32,.346,1.336),(13.43,.091,1.31)]
    def pt(i,j):
        u,w,h=cuts[i]
        v,t=profile[j%len(profile)]
        return u,w*v,1.12+(h-1.12)*t
    for i in range(len(cuts)-1):
        for j in range(len(profile)):
            m='white'
            if j in (0,1,15,16):m='rail'
            if i in (3,4,5) and j in range(5,12):m='auto_glass'
            if j in (4,12) and 1<=i<=5:m='#1e3b56'
            g.face([pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)],m)
    for i in (0,-1):g.face([pt(i,j) for j in range(len(profile))],'dark' if i==0 else 'white')
    for k in (-1,1):
        for j in range(11):g.box(-11.8+1.42*j,1.646*k,2.819,1.16,.044,.752,'auto_glass')
        g.chain([pt(i,4 if k==1 else 13) for i in range(10)],.068,'#24496b')
        g.box(-11.49,k*1.651,2.64,1.131,.046,2.68,'#cccfcf')
        g.box(-11.49,k*1.689,2.746,.687,.055,.791,'auto_glass')
        g.tube((10.4,k*1.238,1.9),(11.19,k*1.174,1.69),.135,'skyglass')
        c.sign('复 兴 号',*g.pt(1.47,1.668*k,2.02),.43,-pi/2+(pi if k>0 else 0),mat='#202833')
    g.box(-3,0,.989,21.1,2.08,.37,'dark')
    # Wheel centre and railhead at 0.516.
    for xo in (-10.43,-8.32,2.67,4.82):
        g.tube((xo,-.8,.945),(xo,.8,.945),.43,'rail',12)
    g.finish()


def _sports(c,F):
    for i in (1458467087,1458467097):
        x,y,w,d,a=F[i]['obb']
        c.track(x,y,a,min(w/96.6,d/181.4))
    g=Work(SPORT,'田径场 · 主席台与西看台',-364.05,271.18,pi/2+.011)
    c.reserve(-364.05,271.18,99,12.35,pi/2+.011)
    g.box(0,0,1.65,99.3,12.79,3.36,'stone')
    for j in range(8):
        g.box(0,-5.14+j*1.08,3.41+j*.352,99.32,1.18,.45,'ivory')
        for k in (-1,1):
            for i in range(22):
                g.box(k*(13.92+1.56*i),-5.39+j*1.08,3.66+j*.352,1.42,.38,.142,'#849e95')
    for i in range(25):
        g.box(-46+i*3.81,-6.48,1.72,1.44,.14,2.87,'window3')
    g.box(0,-1.64,5.04,21.75,7.15,3.46,'white')
    g.box(0,-5.32,5.35,19.61,.31,1.39,'glass')
    for i in range(-6,7):g.box(1.49*i,-5.51,5.36,.087,.11,1.51,'metal')
    for i in range(-4,5):
        g.box(3.55*i,.92,7.43,.23,.21,8.08,'steel')
        g.beam((i*3.55,1.045,8.33),(i*3.55,-4.5,11.74),.21,.18,'metal')
    for i in range(24):
        g.beam((-16.15,-7.3+i*.56,12.04-.048*i),(16.15,-7.3+i*.56,12.04-.048*i),.58,.15,'#c6d9d8')
    c.sign('中 南 大 学', *g.pt(0,-5.54,6.47),.71,pi/2+.011,mat='#b22222')
    g.finish()
    _bullet(c)
    # Covered and outdoor courts and the two parallel pools.
    g=Work(SPORT,'梧桐路 · 球场围网和双泳池')
    for x,y,w,d,cells in [
        (31,252.72,80.6,86.5,[(2+19.1*i,227+j*33.6,'basket',0) for i in range(4) for j in range(2)]),
        (280.63,288.45,44.17,81.1,[(270.64+19.58*i,270+37.28*j,'basket',0) for i in range(2) for j in range(2)]),
        (153.3,288.9,44.63,77.21,[(143+20.6*i,270.33+37.13*j,'tennis',0) for i in range(2) for j in range(2)]),
        (-153.81,255.09,39.73,33.79,[(-163.35,255,'basket',0),(-144.27,255,'basket',0)])]:
        c.plaza(rect(x,y,w,d),'#567e70')
        _rail_fence(g,x,y,w,d,h=3.44)
        for X,Y,k,a in cells:c.court(X,Y,a,k)
        for j in (-1,1):
            for h in (-1,1):
                c.lamp(x+j*w/2,y+h*d/2,h=7.71,a=atan2(-h,-j))
    for i in range(5):
        x=-1+i*15.86
        g.box(x,285.88,.089,13.4,6.17,.012,'#658b6a')
        for sx in [-1,1]:
            g.box(x+6.61*sx,285.88,.114,.06,6.21,.016,'white')
            g.box(x,285.88+3.05*sx,.114,13.25,.071,.016,'white')
            g.box(x+1.96*sx,285.88,.114,.06,6.12,.016,'white')
            g.tube((x,285.88+3.14*sx,.1),(x,285.88+3.14*sx,1.61),.047,'steel')
        g.box(x,285.88,1.58,.047,6.24,.064,'white')
    c.plaza(F[1458467098]['xy'],'concrete')
    for i in (1458467100,1458467099):
        x,y,w,d,a=F[i]['obb']
        # Track lane ropes, a shallow cyan pool liner and a low reflecting surface.
        g.box(x,y,.216,w,d,.37,'#a4d3d8')
        g.box(x,y,.402,w-.32,d-.39,.04,'#498c9e')
        for j in range(9):
            X=x+(j-4)*(w-1)/8
            g.box(X,y,.441,.08,d-.51,.053,'mark' if j%3 else 'yellow')
            if j<8:
                for k in [-1,1]:
                    Y=y+k*(d/2+.54)
                    g.box(X+(w-1)/16,Y,.31,.51,.54,.52,'white')
                    g.box(X+(w-1)/16,Y,.59,.65,.66,.08,'#386075')
        for s in (-1,1):
            g.box(x+s*w/2,y,.35,.43,d,.31,'marble')
            g.box(x,y+s*d/2,.35,w,.43,.31,'marble')
    _rail_fence(g,208.2,288.54,52.1,55.4,h=2.53)
    g.finish()


def _monuments(c):
    x,y=287.96,362.24
    c.plaza(arc(x,y,15.24)[:-1],'plaza')
    c.plaza(rect(252,361,127,6.9))
    c.plaza(rect(288,360.2,6,50))
    c.exclude(rect(287,360.2,49,40))
    g=Work(CIVIC,'华表 · 双翼云板与柱础栏杆',x,y)
    for i in range(3):g.box(0,0,.18+i*.198,8.25-i*.52,8.25-i*.52,.21,'marble')
    g.tube((0,0,.64),(0,0,1.27),1.58,'white',8,1.32)
    g.tube((0,0,1.26),(0,0,11.69),.734,'marble',20,.654)
    g.chain([(.743*cos(i*.157),.743*sin(i*.157),1.42+i*.049) for i in range(207)],.086,'white')
    for j in range(32):
        t=j*tau/32;g.tube((.851*cos(t),.851*sin(t),11.45),(.98*cos(t),.98*sin(t),12.16),.064,'white')
    for z,w in [(1.28,1.05),(10.45,.93),(11.24,1.04),(11.41,1.18),(12.28,1.18)]:
        g.tube((0,0,z-.11),(0,0,z+.08),w,'white',18)
    g.box(0,0,10.39,5.73,.67,.77,'white')
    for s in (-1,1):
        for k in range(3):g.ball((2.68-.46*k)*s,0,10.83+.06*k,.38,'marble',10,.29+.12*k)
        for j in range(8):
            u=-3.33+j*.95
            for X,Y in [(u,3.31*s),(3.31*s,u)]:
                g.tube((X,Y,.67),(X,Y,1.59),.082,'marble')
                g.ball(X,Y,1.66,.11,'white',8)
        for zz in (1,1.51):
            g.box(3.31*s,0,zz,.11,6.55,.12,'marble')
            g.box(0,3.31*s,zz,6.55,.11,.12,'marble')
    g.ball(0,0,12.86,.57,'marble',12,.7)
    g.ball(0,0,13.54,.39,'white',12,.51)
    for k in range(4):
        for i in range(13):
            a=k*pi/2+.2+i*1.16/12
            g.box(7.8*cos(a),7.8*sin(a),.57,3.73,.89,.99,'hedge',a)
        a=k*pi/2+.75
        X,Y=g.xy(cos(a)*9,sin(a)*9)
        c.tree(X,Y,2.72,'bush')
        c.light(X,Y,1.73,power=490)
    g.finish()
    for X,Y in [(211,370),(216,348),(244,350),(266,375),(268,349),(307,347),(309,377)]:
        c.tree(X,Y,13.4)
    # Small portrait sculpture is a scale proxy, not a scan.
    g=Work(CIVIC,'詹天佑铜像 · 基座与人物轮廓',357.3,361.77)
    c.plaza(arc(357.3,361.77,8.7)[:-1])
    g.box(0,0,.37,4.82,3.25,.64,'stone')
    g.box(0,0,1.73,2.44,1.74,2.43,'#74574b')
    g.box(0,0,3,2.75,1.9,.31,'#8a7568')
    c.sign('詹 天 佑',*g.pt(0,-.924,1.97),.43,mat='#d3aa69')
    g.tube((0,0,3.14),(0,0,4.38),.68,'#4e473b',12,.52)
    g.ball(0,0,4.81,.397,'#5e594d',12,.56)
    g.ball(0,-.29,4.79,.156,'#4e473b',12,.19)
    c.light(357,358.6,2.51,power=448)
    g.finish()

def _roads(c,data):
    widths={'青年路':6.45,'创业路':7.38,'梅岭路':6.4,'梧桐路':7.3,'攀登路':6.88,'天佑路':7.44,'朝阳路':6.18,'以升路':6.2,'求知路':7.12}
    for feat in data['roads']:
        i=feat['id'];ps=feat['points']
        if i in (1458467094,1458467093,1493853399):continue
        if i==1185456473:ps=[(-249,238.4),(-226.2,238.4),(-220.6,269.34),(-189,268.7),(-157.12,289.35)]
        if i==1458436054:ps=ps[:2]+[(206.52,29),(206.52,-23)]+ps[2:]
        if len(ps)<2:continue
        named=feat.get('name') or ''
        lane=feat['kind']
        path=lane in ('steps','footway','path')
        width=widths.get(named,6.22 if lane=='unclassified' else 4.71)
        if path:width=2.11 if lane=='footway' else 2.63
        arb=i not in (1091507367,1458436060,1192735214,1192735213,1458436065,1458428713)
        if i in (1192735213,1192735214):width=6.43
        if i==1458436060:width=4.31
        c.road(ps,width,'path' if path else 'road',arb and not path,True,not path and i!=1458436060)
    for path in [[(-128,20),(-114,19),(-74,19),(-23,17),(-14,18)],
                 [(-104,86),(-104,71)],[(123,-113),(53,-112),(25,-118),(16,-126),(-18,-127)],
                 [(-15,-76),(-79,-79),(-113,-115),(-115,-208),(-105,-211)],
                 [(27,-89),(27,-106),(48,-116)],[(211,51),(179,51),(176,43)],
                 [(310,361),(343,362),(362,361),(379,372)],[(286,362),(303,400),(305,415.8)],
                 [(-351,17),(-285,17),(-285,90),(-285,153),(-351,153)]]:
        if path[0]==(-104,86):path[-1]=(-104,77)
        c.road(path,3.07,'path',False,True,False)
    for path in [[(-129,122),(-171,122),(-233,119),(-254,123)],
                 [(-95,-83),(-85,-131),(-74,-172),(-18,-168)],
                 [(-20,-244),(-100,-242)],[(98,368),(118,368)],[(293,125),(285,124),(248,124)],
                 [(364,358),(363,382),(354,388)],[(369,192),(391,222),(397.5,241),(398,298)]]:
        c.road(path,3.92,'road',False,True,False)
    # True north-south avenue with whitewashed trunks and stone spheres on the stadium side.
    g=Work(CIVIC,'梧桐路 · 白灰树基与防车石球')
    rng=Random(9881)
    for s in (-1,1):
        for j in range(18):
            y=213.3+8.91*j+rng.uniform(-.59,.59)
            x=-13.21+5.26*s+rng.uniform(-.23,.16)
            if (s<0 and y>303 and y<324) or (s>0 and y>306 and y<321):continue
            c.tree(x,y,13.5+rng.uniform(-1.5,2.23))
            g.tube((x,y,.02),(x,y,1.54),.41,'mark',10,.297)
            if s<0:
                for offset in (2.3,6.3):
                    g.tube((x+.52,y+offset,.02),(x+.52,y+offset,.23),.37,'concrete',14)
                    g.ball(x+.52,y+offset,.469,.302,'stone',10)
    g.finish()
    c.forest([(-406,315),(-391,150),(-372,150),(-374,313),(-346,354),(-361,349)],.015)
    c.forest([(-248,337),(-224,329),(-206,310),(-167,301),(-143,280),(-114,281),(-175,314),(-220,353)],.009)
    c.forest([(-132,-95),(-119,-180),(-87,-182),(-77,-102)],.011)
    c.forest([(35,-230),(28,-223),(28,-270),(57,-271)],.008)
    c.forest([(216,344),(256,344),(255,380),(215,381)],.008)
    for x,y in [(-349,32),(-308,159),(-289,125),(-282,110),(-279,61),(-266,69),(-276,134),(-340,155),
                (-226,190),(-212,175),(-202,191),(-155,191),(-151,175),(-142,191)]:
        c.tree(x,y,11.81)
    c.nature=.0046


def build(c):
    data=json.loads((Path(__file__).resolve().parents[1]/'data'/'tianxin.json').read_text(encoding='utf-8'))
    F={int(i):v for i,v in data['features'].items()}
    c.boundary=F[data['boundary']]['xy']
    _finishes()
    _roads(c,data)
    _stock(c,F)
    _academic(c,F)
    _construction(c,F)
    _west_plaza(c)
    _railpark(c,F)
    _sports(c,F)
    _monuments(c)
    c.camera('梧桐路与教学区',(-332,-249,245),(-45,142,12),35)
    c.camera('铁路园 · 三代机车',(117.1,45.54,92.66),(117.6,52.09,1.2),26)
    c.camera('建设型 · JS1953',(116.31,58.24,1.79),(95.21,58.07,2.9),22.1)
    c.camera('世纪楼与春华秋实',(-73.34,84.15,2.16),(-73.5,132.4,25.23),16.4)
    c.camera('西大门广场',(-346.3,91.7,1.45),(-309.4,91.7,12.94),25)
    c.camera('体育场与交通楼',(-136,342,89),(-275,244,8.85),29.6)
    c.camera('铁道学科发展大楼 · 在建',(208,366,171),(31,159,21),35)
    c.camera('天心校园全景',(-426,-703,681),(-41,102,9),26.9)
