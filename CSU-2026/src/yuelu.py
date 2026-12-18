"""岳麓山校区 · 校本部. Local WGS84 metric x east, y north, z relative to central campus.
OpenStreetMap © contributors, ODbL. Mapzen Terrain Tiles. See docs/岳麓山.md for sources.
"""
import json, math, random
from math import pi, sin, cos, atan2, hypot, sqrt, tau
from pathlib import Path
import bpy, kit, materials
from kit import Batch
from architecture import Local, styles
from shapely import Polygon, LineString, Point, orient_polygons
from shapely.ops import unary_union
import numpy as np

ORIGIN=(112.924,28.174)
A=.137
DATA=Path(__file__).resolve().parents[1]/'data'
def read(k):return json.loads((DATA/('yuelu-'+k+'.json')).read_text(encoding='utf8'))
R=random.Random(195409)
G='03 岳麓山 · 历史建筑'
E='03 岳麓山 · 景观与小品'
T='03 岳麓山 · 交叉学科大楼施工'
def local(name,x,y,z=0,a=A,g=G):return Local(Batch(g,name),x,y,z,a)
def xy(t,u,v):return t.p(u,v,0)[:2]
def rectangle(t,x,y,w,d):return [xy(t,x+i*w/2,y+j*d/2)for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
def area(c,t,x,y,w,d,m='paving'):c.plaza(rectangle(t,x,y,w,d),m,t.z)
def record(c,t,name,w,d,f,h,kind='定制'):
    c.bld.blocks.append([name,t.x,t.y,t.z,w,d,f,kind,t.a,h,'复合'])
def complete(t,src=''):
    o=t.b.finish()
    if o and src:o['建模参考']=src
    return o
def sign(c,t,title,x,y,z,h,m='#87683f',a=0):return c.sign(title,*t.p(x,y,z),h,t.a+a,m,depth=min(.06,h*.135))
def vert(c,t,title,x,y,z,h,m):
    for k,ch in enumerate(title):sign(c,t,ch,x,y,z-h*1.4*k,h,m)
def fixture(c,t,x,y,z,w):c.light(*t.p(x,y,z),power=w)
def strip(t,points,w,h,m):
    for a,b in zip(points,points[1:]):t.beam(a,b,w,h,m)
def cylinder(t,x,y,z,r,h,m,n=16):t.tube((x,y,z),(x,y,z+h),r,m,n)
def ball(t,p,r,m,ns=14,nv=8,scale=(1,1,1)):
    # Continuous indexed rings keep highlights continuous across the globe.
    x,y,z=p
    points=[t.p(x,y,z-r*scale[2]),t.p(x,y,z+r*scale[2])]
    faces=[]
    for j in range(1,nv):
        b=pi*(j/nv-.5)
        for i in range(ns):
            a=tau*i/ns
            points.append(t.p(x+r*cos(a)*cos(b)*scale[0],y+r*sin(a)*cos(b)*scale[1],z+r*sin(b)*scale[2]))
            u=2+(j-1)*ns+i;v=2+(j-1)*ns+(i+1)%ns
            if j==1:faces.append((0,v,u))
            if j<nv-1:faces.append((u,v,v+ns,u+ns))
            else:faces.append((u,v,1))
    t.b.verts(points,faces,m)
def sm(t):return 0. if t<=0 else 1. if t>=1 else (3-2*t)*t*t
def heightfield():
    # Suppress roofs, tree canopy and quantisation before imposing flat lake borders, track and construction platforms.
    a=np.array(read('elevation'))
    for _ in range(3):
        a=np.pad(a,1,'edge')
        a=(a[1:-1,1:-1]*4+(a[1:-1,:-2]+a[1:-1,2:]+a[:-2,1:-1]+a[2:,1:-1])*2+a[:-2,:-2]+a[:-2,2:]+a[2:,2:]+a[2:,:-2])/16
    a=a.tolist()
    def height(x,y):
        u=min(len(a[0])-1.0001,max(0,(x+880)*.025));v=min(len(a)-1.0001,max(0,(y+880)*.025))
        i=int(u);j=int(v);u-=i;v-=j
        height=((1-v)*(a[j][i]*(1-u)+a[j][i+1]*u)+v*(a[j+1][i]*(1-u)+a[j+1][i+1]*u)-55)*(.75+.25*sm((y-280)/440))
        if y<-442 and x>80:
            p=sm((-442-y)/95)*sm((x-80)/65)
            height=height*(1-p)-2.*p
        # Main garden, library plinth, central lecture district and lotus garden
        if x>84 and y<2:
            p=sm((x-84)/76)*sm((350-x)/50)*sm((-y+2)/96)*sm((y+529)/70)
            height=height*(1-p)+p*2.35
        if y>-157 and x>-349:
            p=sm((x+349)/77)*sm((398-x)/97)*sm((y+157)/85)*sm((232-y)/51)
            height=height*(1-p)+p*(8.2+3.85*sm((y-72)/40))
        if x<-383 and y<0:
            p=sm((x+584)/68)*sm((-383-x)/44)*sm((y+240)/44)*sm((-y)/58)
            height=height*(1-p)-.6*p
        if x<-110 and x>-320:
            p=sm((x+320)/72)*sm((-110-x)/25)*sm((y+124)/70)*sm((185-y)/54)
            height=height*(1-p)+p*8.2
        return height
    return height

def window(c,t,x,z,w,h,mode='other',frame='white',n=2,shade=None,y=-.006):
    c.bld.emit(t,(mode,shade or R.choice(('window','window2','window3','glass','window')),frame,n),x,y,z,(w/2.22,1,h/1.99))
def curtain(t,x,y,z,w,h,n,rows,rail='metal',glasses=('glass','glass2','glass','glass3')):
    for i in range(n):
        for j in range(rows):
            t.box(x+w*((i+.5)/n-.5),y,z+h*((j+.5)/rows-.5),w/n-.018,.066,h/rows-.018,R.choice(glasses))
    for j in range(rows+1):t.box(x,y-.06,z+h*(j/rows-.5),w+.025,.128,.062,rail)
    for i in range(n+1):t.box(x+w*(i/n-.5),y-.06,z,.068,.121,h,rail)
def arched(t,x,y,z,w,h,frame='trim',rays=True):
    r=w*.5
    t.box(x,y,z+h*.5,w,.091,h,'glass')
    points=[(x+r*cos(j*pi/20),y-.054,z+h+r*sin(j*pi/20))for j in range(21)]
    t.face(points,'glass3')
    strip(t,points,.117,.083,frame)
    if rays:
        for point in points[4:20:4]:t.beam((x,y-.061,z+h),point,.061,.041,frame)
    for xx in [-r,0,r]:t.box(x+xx,y-.066,z+h*.5,.068,.096,h,frame)
    for j in range(1,round(h/.56)+1):t.box(x,y-.066,z+h*j/round(h/.56),w,.108,.035,frame)
def hip(t,x,y,z,w,d,r,m,top=.0,eaves=.61,fine=False,deck='greenroof'):
    # Hip with X-axis ridge, or a flat roof inset with sloping skirt.
    u=w*.5+eaves;v=d*.5+eaves
    p=t.child(x,y,z,0)
    if u<v:p=p.child(0,0,0,pi/2);u,v=v,u
    b=max(top,0);a=max(.001,u-v+b)
    p.box(0,0,.044,u*2,v*2,.17,'trim')
    p.box(0,0,.17,u*2+.06,v*2+.06,.092,'rail')
    for k in (0,pi):
        q=p.child(0,0,.205,k)
        q.face([(-u,-v,0),(u,-v,0),(a,-b,r),(-a,-b,r)],m)
        q.face([(u,-v,0),(u,v,0),(a,b,r),(a,-b,r)] if b else [(u,-v,0),(u,v,0),(a,0,r)],m)
        for j in (-1,1):q.tube((u,j*v,0),(a,j*b,r),.109,m,7)
        q.tube((-u,-v,.01),(u,-v,.01),.088,'rail')
        q.tube((-a,-b,r),(a,-b,r),.14,m,7)
        n=max(4,round((v-b)/(.32 if fine else .76)))
        for i in range(1,n):
            f=i/n;xx=u+(a-u)*f;yy=v+(b-v)*f
            q.beam((-xx,-yy,r*f),(xx,-yy,r*f),.054,.049,m)
            q.beam((xx,-yy,r*f),(xx,yy,r*f),.054,.049,m)
        if fine:
            for i in range(1,int(2*u/.299)):
                xx=-u+i*.299;f=min(1,(u-abs(xx))/max(.01,u-a))
                q.beam((xx,-v,.003),(xx,-v+(v-b)*f,r*f+.003),.049,.043,R.choice((m,m,'#6f6254')))
    if b:p.box(0,0,r+.182,2*a,2*b,.08,deck)
def facades(c,t,w,d,f,h,style='brick',faces=(0,1,2,3),z=0,skip=0):
    m,trim,frame,ratio,pitch=styles[style]
    for i,(x,y,width) in enumerate(((0,-d/2,w),(w/2,0,d),(0,d/2,w),(-w/2,0,d))):
        if i in faces:bay(c,t.child(x,y,z,i*pi/2),width,f,h,style,skip=skip if i==0 else 0)
def bay(c,q,w,f,h,style,skip=0,entry=False):
    m,trim,frame,ratio,pitch=styles[style]
    if w<2.1:return
    n=max(1,round((w-.65)/pitch));span=(w-.65)/n
    old=style in ('brick','red','old')
    mode=style if style in ('modern','old','dorm','hospital') else 'other'
    for x in (-w*.5+.19,w*.5-.19):
        if w>5:cylinder(q,x,-.095,.14,.071,f*h-.14,'stone' if old else 'metal',6)
    for j in range(f):
        if j or old:q.box(0,-.073,j*h+(.82 if old else .06),w+.06,.146,.118,trim)
        for i in range(n):
            x=(i-(n-1)*.5)*span
            if (entry and j==0 and abs(x)<3) or (skip and abs(x)<skip+.46*span):continue
            if style in ['lab','modern','hospital'] and j==0:q.box(x-span/2,-.118,f*h*.5,.237,.28,f*h,trim)
            hh=h*(.58 if style not in ('modern','lab') else .747)
            ww=span*ratio
            window(c,q,x,(j+.51)*h,ww,hh,mode,'white' if old else frame,2 if ww<2.1 else 3 if ww<3.14 else 4)
            if span>2.4 and h-hh>1. and R.random()<(.64 if style in ('dorm','old') else .24):
                c.bld.emit(q,'air',x+.37*ww,-.025,(j+.51)*h-hh*.5-.47,(.87,.87,.87))
    if entry:c.bld.entry(q,h,min(5.5,w-.75),trim,old)

def plaque(t,ink,x,y,z,scale=1):
    """Raised calligraphy. Even-odd contours preserve the holes in each character."""
    curve=bpy.data.curves.new('校门题名 · 手书轮廓','CURVE')
    curve.dimensions='2D';curve.fill_mode='BOTH';curve.extrude=.034;curve.bevel_depth=.006;curve.bevel_resolution=1
    for outline in ink:
        q=curve.splines.new('POLY');q.points.add(len(outline)-1)
        for v,(u,w) in zip(q.points,outline):v.co=(u*scale,w*scale,0,1)
        q.use_cyclic_u=True
    ob=kit.add('中南大学 · 据实拍匾额描线',curve,'04 标识与铭牌')
    ob.location=t.p(x,y,z);ob.rotation_euler=(pi/2,0,t.a);curve.materials.append(materials.get('#292724'))
    ob['来源']='实景参考图，仅文字轮廓'
def palette():
    # Keep the linked snow/wet controls installed by surface.adapt().
    for col,metal,rough,tex in [('#ba877b',.006,.776,.017),('#9c6960',.013,.78,.02),('#dcb78c',.015,.68,.011),('#e2bd89',.012,.624,.016),('#e4d2b9',.004,.753,.013),('#c9876b',.032,.82,.035),('#433d38',.177,.478,.009),('#af0719',.44,.248,.0),('#edb44f',.68,.24,.0),('#b8b9ba',.974,.089,.0)]:
        nt=materials.get(col).node_tree
        p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
        p.inputs['Metallic'].default_value=metal
        p.inputs['Roughness'].default_value=rough
        for n in nt.nodes:
            if n.type=='MIX_RGB' and 430<n.location.x<570 and n.location.y<0:
                n.inputs[1].default_value=(rough,rough,rough,1)
        if not tex:continue
        def n(tag,x,y):
            a=nt.nodes.new('ShaderNode'+tag);a.location=(x,y);return a
        geo=n('NewGeometry',-1630,-550)
        noise=n('TexNoise',-1410,-590)
        noise.inputs['Scale'].default_value=1.8
        noise.inputs['Detail'].default_value=6
        noise.inputs['Roughness'].default_value=.773
        nt.links.new(geo.outputs['Position'],noise.inputs[0])
        a=n('ValToRGB',-1150,-606)
        nt.links.new(noise.outputs[0],a.inputs[0])
        rgb=materials.c(col)
        for k,f in enumerate((.49,1.25) if col=='#c9876b' else (.716,1.154)):
            e=a.color_ramp.elements[k]
            e.color=tuple(x*f for x in rgb[:3])+(1,)
            e.position=(.29,.641)[k]
        target=p.inputs['Base Color']
        if target.is_linked and target.links[0].from_node.type=='MIX_RGB':target=target.links[0].from_node.inputs[1]
        nt.links.new(a.outputs[0],target)
        grain=n('TexNoise',-1210,-890)
        grain.inputs['Scale'].default_value=46
        grain.inputs['Detail'].default_value=3.62
        nt.links.new(geo.outputs['Position'],grain.inputs[0])
        bump=n('Bump',-945,-842);bump.inputs['Strength'].default_value=.39
        bump.inputs['Distance'].default_value=tex
        nt.links.new(grain.outputs[0],bump.inputs['Height'])
        nt.links.new(bump.outputs[0],p.inputs['Normal'])

def parking(t,centre,spots,cycles=False):
    import mobility
    r=random.Random(round(t.x*41+t.y))
    paints=['#aaa59b','#444346','#cfccc4','#e1ddd7','#b04f48','#677484'] if not cycles else ['#4079ae','#b09847','#aeae9c','#2f404e']
    for j,col in enumerate(paints):
        positions=[]
        for i,(x,y,a) in enumerate(spots):
            if i%len(paints)!=j:continue
            fac=r.uniform(.903,1.032)
            positions.append((t.p(x,y,.077),(0,0,t.a+a+r.uniform(-.085,.085)),(fac,fac,fac)))
        if not positions:continue
        me=mobility.cycle(col,j%2) if cycles else mobility.sedan(col,j%2)
        kit.instances('10 通行与日常',centre+' · '+str(j+1),me,positions)

def gate(c):
    t=local('岳麓山校区南门 · 1954 牌楼',281.26,-705.82,-2,.135)
    ink=read('ink')
    peach='#ba877b'; rose='#9c6960';buff='#e2bd89';cream='#e4d2b9'
    record(c,t,'岳麓山校区牌楼',10.37,3,1,9.445)
    c.exclude(rectangle(t,0,0,23,20));area(c,t,0,0,17.3,11.7,'grass')
    for y in (-5.94,5.94):
        t.box(0,y,.105,17.6,.255,.19,'concrete')
        for i in range(-4,5):
            for z,w,h,m in [(.31,.42,.56,'stone'),(.48,.438,.031,'rail'),(.536,.435,.027,'rail'),(.68,.42,.19,'concrete')]:
                t.box(i*1.96,y,z,w,w,h,m)
    for side in (-1,1):
        x=4.165*side
        c.reserve(*xy(t,x,0),1.76,3.66,t.a,t.z)
        t.box(x,0,3.41,1.38,1.84,5.88,buff)
        t.box(x,0,7.64,1.25,1.84,3.18,peach)
        # Layered socle, cornice and square lantern caps.
        for z,w,d,h,m in [(.183,1.68,3.23,.31,'concrete'),(.36,1.78,3.34,.094,'stone'),(.46,1.95,3.5,.12,'concrete'),(.54,2.05,3.69,.08,'trim'),(5.913,1.46,3.12,.142,buff),(6.142,1.59,3.23,.201,rose),(6.3,1.81,3.45,.13,peach),(6.41,1.91,3.51,.121,buff),(6.58,1.54,3.17,.21,buff),(6.85,1.79,3.31,.14,peach),(7.02,1.64,3.17,.17,rose),(8.43,1.68,3.05,.14,rose),(8.6,1.79,3.19,.14,buff),(8.86,1.42,2.95,.38,peach),(9.087,1.57,3.1,.11,rose),(9.241,1.71,3.27,.18,peach),(9.391,1.924,3.37,.108,buff)]:
            t.box(x,0,z,w,d,h,m)
        for a in (0,pi):
            l=t.child(x,0,0,a)
            cylinder(l,0,-.918,.573,.543,5.28,peach,32)
            cylinder(l,0,-.918,5.774,.593,.127,buff,32)
            for j in (-1,1):
                cylinder(l,.574*j,-.963,7.051,.102,1.341,rose)
                for z in (7.104,8.3,8.34):cylinder(l,.574*j,-.963,z,.135,.057,buff)
            for j in range(10):
                ball(l,((j-4.5)*.138,-1.529,8.424),.046,buff,7,4,(1,1,1.53))
            # Scalloped leaf reliefs are attached individually to the circular pink shafts.
            vine=[]
            for i in range(141):
                a0=1.344*sin(i*.105)
                vine.append((.551*sin(a0),-.918-.551*cos(a0),.636+i*.036))
            strip(l,vine,.029,.036,cream)
            for j in range(13):
                th=(-1 if j%2 else 1)*(.428+.184*sin(j*4.86))
                f=l.child(.556*sin(th),-.918-.556*cos(th),.835+j*.384,th)
                points=[]
                for i in range(40):
                    angle=i*tau/40; r=.22+.021*cos(10*angle)+.014*sin(j*4.72)
                    dx=r*cos(angle);dz=r*.687*sin(angle)
                    points.append((dx,-.024+.94*dx*dx,dz+dx*th*.77))
                for i,p in enumerate(points):f.face([(0,-.058,0),p,points[(i+1)%len(points)]],cream)
                f.beam((-.211,.001,-th*.15),(0,-.06,0),.015,.017,buff)
                f.beam((0,-.06,0),(.211,.001,th*.15),.015,.017,buff)
                for z0 in (-.071,.057):
                    f.beam((0,-.066,0),(.131,-.027,z0),.008,.009,buff)
                v=vine[round((.835+j*.384-.636)/.036)]
                p1=atan2(v[0],-(v[1]+.918))
                trail=[]
                for k in range(10):
                    ang=p1+(th-p1)*k/9
                    trail.append((.563*sin(ang),-.918-.563*cos(ang),v[2]+.017*sin(.344*k)))
                strip(l,trail,.019,.025,cream)
            for j in range(4):
                for i in range(11-j):
                    th=(i-(10-j)*.5)*.246
                    ball(l,(.541*sin(th),-.918-.541*cos(th),5.91+.09*j),.083,buff,6,4,(1,1,1.16))
            # Scrolls, upper relief plaque and period light cluster
            for j in (-1,1):
                ps=[(j*(.659+.0134*i*cos(.545*i)),-1.562,6.126+.0134*i*sin(.545*i))for i in range(19)]
                strip(l,ps,.035,.042,buff)
            l.box(0,-.94,7.709,.914,.066,1.104,cream)
            ball(l,(.06,-.98,7.96),.171,'trim',9,6,(.74,.34,1))
            l.beam((-.09,-.99,7.231),(.055,-.99,7.8),.128,.251,'trim')
            l.beam((-.245,-.994,7.812),(.288,-.994,7.629),.095,.168,'trim')
            for d in (-.338,0,.338):
                l.beam((0,-1.54,6.72),(d,-2.05,7.236-abs(d)*.62),.046,.044,'rail')
                l.tube((d,-2.05,7.22-abs(d)*.62),(d,-2.05,7.304-abs(d)*.62),.172,'rail',12)
                ball(l,(d,-2.05,7.31-abs(d)*.62),.147,'glow_street',10,5,(1,1,.52))
            fixture(c,l,0,-2.16,7.31,193)
            l.box(.694,0,3.025,.016,.956,4.536,peach)
            for s in (-1,1):l.box(.702,s*.502,3.025,.05,.096,4.59,cream)
        for y in (-1.84,1.84):
            t.box(x,y,.602,1.802,.041,.092,'rail')
            fixture(c,t,x,y,.821,88)
    for z,w,d,h,m in [(6.935,7.79,2.3,.221,rose),(7.11,7.28,2.377,.139,buff),(7.653,7.426,2.12,1.038,'#dcb78c'),(8.185,7.323,2.31,.128,rose),(8.355,7.697,2.405,.176,peach),(8.502,7.894,2.538,.127,buff)]:t.box(0,0,z,w,d,h,m)
    for a in (0,pi):
        l=t.child(0,0,0,a)
        plaque(l,ink,0,-1.089,7.629)
        for j in range(-20,21):
            for z in (7.11,8.492):
                for s in (-1,1):l.beam((j*.17,-1.283,z-.052),(j*.17+.082*s,-1.264,z+.056),.054,.059,buff)
        for x in (-2.65,-.91,.91,2.65):
            l.tube((x,-1.084,8.5),(x,-2.238,8.77),.021,'rail')
            l.box(x,-2.238,8.78,.286,.221,.18,'dark')
            l.box(x,-2.231,8.696,.25,.17,.04,'glow_street')
    # Diagonal white guidance marking and raised corner edging.
    for s in (-1,1):
        for k in range(6):
            x=s*(2.33+1.597*k)
            t.box(x,-8.563,.087,.31,2.553,.014,'mark',-.63*s)
        t.box(s*8.748,0,.103,.151,11.841,.188,'stone')
        for y in (-3.74,-1.87,0,1.87,3.74):
            t.box(8.433*s,y,.304,.463,.463,.538,'stone')
            t.box(8.433*s,y,.604,.471,.471,.081,'trim')
        for j in range(4):
            t.box(s*4.165,-1.593-j*.093,.212+j*.073,1.692+j*.129,.117,.089,'#aea7a2' if j%2 else 'concrete')
    # Security bay inside the entrance plaza.
    t.box(-.04,28,.142,2,10.2,.283,'concrete')
    for z,w,d,h,m in [(.56,1.69,3.8,.8,'metal'),(1.81,1.54,3.64,1.71,'glass3'),(2.737,2.1,4,.181,'steel'),(2.9,2.29,4.42,.17,'metal')]:
        t.box(0,29,z,w,d,h,m)
    for j in (-1,1):
        for y in (27.2,29.,30.8):t.box(j*.776,y,1.75,.092,.092,1.89,'metal')
        for i in range(9):t.box(j*(.9+i*.476),24,.941,.469,.094,.121,'mark' if i%2 else '#ac4a32')
    complete(t,'实景参考图 · 1954 牌楼及浮雕、灯架、题字')
    c.camera('南门 · 校名牌楼',t.p(0,-17.8,1.52),t.p(0,0,4.317),27.5)
def cross_discipline(c):
    # Wing dimensions inferred from the render on the 2025 foundation notice.
    t=local('交叉学科大楼 · 围挡与施工组织',281.26,-705.82,-2,.135,T)
    area(c,t,54.5,63,82,116,'gravel')
    area(c,t,34,38,25,49,'mud')
    zones=[(54,102,77,20,4),(74.6,68,36,47.9,4),(63.6,23.9,57.6,38.8,3)]
    for i,(x,y,w,d,f) in enumerate(zones):
        title='交叉学科大楼 · '+'北翼 中段 南翼'.split()[i]+'（在建推定）'
        a=local(title,*xy(t,x,y),t.z,t.a,T)
        h=3.91 if f==4 else 3.96
        c.reserve(a.x,a.y,w,d,a.a,t.z)
        record(c,a,title,w,d,f,h,'在建')
        a.box(0,0,f*h*.5,w,d,f*h,'cs_brick')
        facades(c,a,w,d,f,h,'red')
        height=h*f
        if i!=1:
            hip(a,0,0,height,w,d,2.15,'#555356',min(w,d)*.5-3.3,.51,deck='gravel')
            top=height+2.375
        else:
            a.box(0,0,height+.092,w+.774,d+.732,.18,'gravel')
            top=height+.187
        for k in range(int((w-7)/3.2)):
            xx=-w*.5+4.126+3.2*k
            a.box(xx,0,top,.045,d-7.53,.024,'rail')
            for s in (-1,1):
                a.box(xx,s*(d*.5-4),top+.318,.248,.261,.678,'concrete')
                for v in (-.082,.082):cylinder(a,xx+v,s*(d*.5-4),top,.019,.922,'#916247',5)
        a.box(0,0,top+.886,4.84,5.09,1.77,'concrete')
        a.box(0,0,top+1.836,5.1,5.31,.13,'metal')
        a.box(0,-2.583,top+.823,1.29,.06,1.616,'shadow')
        for k in range(min(7,int((w-17)/3.7))):
            a.box(-w*.5+5+k*.45,0,top+.18,.319,7.82,.364,'#946143')
        for k in range(5):a.box(4.57+.406*k,.8,top+.131,.371,6.11,.29,'#856a4c',.083)
        for j,(u,v,W)in enumerate(((0,-d*.5,w),(w*.5,0,d),(0,d*.5,w),(-w*.5,0,d))):
            l=a.child(u,v,0,j*pi/2)
            for k in range(1,round(W/3.64)):
                p=W*(k/round(W/3.64)-.5)
                l.box(p,-.131,h*f*.5,.366,.38,h*f,'#b77a60')
            # The foreground part of south wing is already stripped on two sides.
            if (i,j) in ((0,1),(1,2),(2,0),(2,3)):
                for k in range(round(W/6.41)):
                    xx=(k+.5)*W/round(W/6.41)-W*.5
                    l.box(xx,-.46,2.13,4.78,.11,4.26,'cs_brick')
                    arched(l,xx,-.538,.33,3.22,2.106,'#b6957c',False)
                l.box(0,-.255,h+.131,W,.718,.594,'#a08c7b')
                l.box(0,-.349,h*f-.13,W,.832,.369,'trim')
                for k in range(round(W/3.64)+1):
                    xx=k*W/round(W/3.64)-W*.5
                    l.box(xx,-.513,h*f*.5,.384,.371,h*f,'cs_red')
                    l.box(xx,-.566,.419,.484,.376,.796,'stone')
                continue
            H=h*f+.94
            for k in range(int(W/1.84)+1):
                p=k*1.84-W*.5
                cylinder(l,p,-.933,0,.036,H,'steel',5)
                if k%3==0:l.beam((p,-.944,.23),(p+min(5.51,W/2-p),-.944,H-.18),.04,.049,'#9e6c43')
            for k in range(1,round(H/1.6)+1):
                l.box(0,-.939,k*1.6,W+.51,.053,.067,'steel')
            if i==0 and j==0:
                for n in range(2):
                    L=.428*W
                    l.box((1 if n else -1)*(W-L)*.5,-.844,H*.5,L+.41,.048,H,'cs_net')
                l.box(0,-.844,H-3.354,.144*W,.048,6.707,'cs_net')
            else:l.box(0,-.844,H*.5,W+.41,.048,H,'cs_net')
            for yloc in (3.92,7.942,11.876):
                l.box(0,-1.06,yloc,W+.49,.273,.227,'#c88c38')
                for k in range(int(W*1.73)):
                    l.box(k*.58-W*.5+.246,-1.201,yloc,.343,.043,.237,'rail')
        complete(a,'基建处 2025-09-30 鸟瞰方案，工程状态参考 2026-12-11 配电采购意向')
    for x,y,L,a in [(13,64,115,pi/2),(95,64,115,pi/2),(53,5.7,84,0),(53,121,84,0)]:
        q=t.child(x,y,0,a)
        for j in range(round(L/2.4)):
            u=-L*.5+j*2.4
            if x==13 and abs(u)<4.5:continue
            q.box(u,0,1.16,2.36,.096,2.33,'#468181' if j%4 else 'ivory')
            q.box(u+1.2,0,1.2,.1,.17,2.4,'metal')
            q.box(u,0,2.35,2.4,.14,.064,'white')
    c.crane(*xy(t,36,77),h=28,a=t.a-.733,z=t.z)
    for x,y in [(22,19),(23.5,31),(20,69),(26,83),(46,82)]:
        for j in range(12):t.box(x,y+j*.31,.276,6,.249,.504,'#a16b46')
        for k in (x-1.91,x+1.87):t.box(k,y+1.686,.558,.19,3.821,.058,'rail')
    for j in range(8):
        for k in range(6):cylinder(t,38+j*.536,61.6+k*.52,.088,.236,1.03,'#916548' if k%2 else 'concrete',8)
    for s in range(2):
        for j in range(5):
            q=t.child(22+3.412*j,53.5,3.16*s,0)
            q.box(0,0,1.565,3.382,7,3.1,'ivory')
            q.box(0,-.5,3.133,3.412,8.189,.127,'#4c7792')
            q.box(-.748,-3.511,1.238,1.02,.043,2.432,'#35556b')
            curtain(q,.773,-3.523,1.526,1.34,1.42,2,1)
            for dx in (-1.666,1.666):q.box(dx,-3.517,1.564,.074,.106,3.118,'#426e8c')
            q.box(0,-4.456,1.022,3.41,.062,.073,'metal')
            for n in range(8):cylinder(q,-1.605+n*.41,-4.456,.012,.031,1.01,'steel',5)
    for k in range(18):t.box(37.398,49.514+k*.326,k*.176,1.66,.381,.188,'steel')
    for x,y,z in ((35.28,76,22.68),(24,48.86,6.4),(45,53,3.7)):
        fixture(c,t,x,y,z,1104)
    q=t.child(50.57,69.17,.163,pi*.5)
    q.box(0,0,.51,5.54,2.081,.658,'rail')
    q.box(.99,0,1.226,3.18,2.161,1.183,'yellow')
    q.box(-.469,.434,1.986,1.529,1.142,1.802,'glass3')
    q.box(-.469,.434,2.886,1.663,1.231,.186,'yellow')
    q.beam((-.54,-.641,1.226),(-3.74,-.641,4.473),.525,.428,'yellow')
    q.beam((-3.74,-.641,4.473),(-4.91,-.641,.689),.452,.407,'yellow')
    q.box(-4.911,-.64,.427,1.622,1.151,.829,'rail')
    for s in (-1,1):
        for j in range(6):q.tube((-2.253+.9*j,s*.989,.511),(-2.253+.9*j,s*1.232,.511),.486,'shadow',10)
    complete(t,'中南大学基建处项目公告，脚手架及分区进度为示意')
    c.camera('南门东北 · 交叉学科大楼工地',t.p(-55,-33,69),t.p(49,56,7),34)

def library(c):
    t=local('本部图书馆 · 观云池中轴',210.62,-155.37,2.35)
    record(c,t,'本部图书馆',70.35,51.19,9,4.29)
    for x,y,w,d,h in [(0,43.7,70.17,14.6,33.34),(0,26.22,20.8,21.1,37.57),(-32.15,26.22,5.85,21.1,29.8),(32.02,26.22,6.13,21.1,29.8),(0,7.96,70.18,16,35.9)]:
        q=t.child(x,y,0,0)
        c.reserve(q.x,q.y,w,d,q.a,q.z)
        q.box(0,0,h*.5,w,d,h,'#dfded9')
        q.box(0,0,h+.17,w+.37,d+.34,.34,'#dadad7')
        q.box(0,0,h+.373,w-.48,d-.5,.07,'gravel')
        sides=(1,2,3) if y>40 else (1,3) if y>20 else (1,2,3)
        facades(c,q,w,d,7 if h>=30 else 6,4.25,'lab',sides,z=.38)
        for j in range(1,7):
            if h>j*4.25+.3:q.box(0,0,j*4.25,w+.12,d+.2,.062,'#c0c3c4')
        if y>40:
            for j in range(10):c.bld.emit(q,'plant',-27+j*5.61,-2,h+.416)
            q.box(0,1.21,h+1.54,17,7.5,2.7,'stone')
    # Stepped central void and portico.
    t.box(0,-.169,18.41,70.36,.54,34.48,'#d6d8d8')
    t.box(0,-.281,2.54,70.45,.7,5.15,'#858890')
    t.box(0,-.87,4.212,70.29,2.43,1.19,'#d4d4ce')
    for s in (-1,1):
        x=s*22.19
        t.box(x,-.581,19.829,25.94,.546,24.108,'#eeeae1')
        for j in range(5):
            z=10.754+4.22*j
            curtain(t,s*20.22,-.91,z,13.78,1.97,13,1,rail='#d8d9d6',glasses=('glass','glass2','window2'))
            window(c,t,30.34*s,z,2.06,1.98,'other','white',2,y=-.91)
            t.box(x,-.995,z+1.076,24.92,.46,.17,'#e5e5df')
            t.box(x,-.878,z-1.003,23.58,.16,.085,'#bfc4c5')
        for j in range(12):t.box(x,-.871,8.78+2.116*j,25.85,.02,.042,'#bdbebc')
        t.box(x,-.764,35.248,25.92,1.11,2.21,'#efede7')
        t.box(31.144*s,-.828,36.52,8,1.22,.78,'white')
        curtain(t,s*21,-.927,32.877,20.64,2.33,8,1,'#6a777f')
        for xx in (13.47,20.65,27.67):t.box(xx*s,-1,32.973,.536,.526,2.31,'ivory')
        curtain(t,x,-.686,6.61,25.5,2.54,16,1)
        curtain(t,x,-.691,2.035,25.4,1.46,16,1,'#50555a')
        t.box(22.1*s,-1.713,3.883,25.64,2.969,.79,'#deddd8')
        for xx in (11.8,18.65,26.66,32.39):t.box(xx*s,-2.666,1.947,.575,.619,3.85,'white')
    curtain(t,0,-.728,25.767,18.372,13.256,16,7,'#4e5960')
    curtain(t,0,-.707,17.34,18.592,1.827,14,1)
    t.box(0,-1.497,19.413,18.7,2.371,1.85,'#b8b7b4')
    t.box(0,-.647,13.78,18.731,.594,5.375,'white')
    t.box(0,-1.045,14.12,18.83,.205,.054,'#b5b8bb')
    curtain(t,0,-1.043,8.069,18.55,7.79,14,3,'#8d8980')
    curtain(t,0,-1.22,6.285,8.14,3.53,7,1)
    for x in (-5.87,5.87):
        cylinder(t,x,-1.27,4.4,.379,7.58,'#9e5746',22)
        fixture(c,t,x,-2.7,10.8,490)
    sign(c,t,'图 书 馆',0,-1.228,9.42,1.58,'#ded2a8')
    for x in (-8.59,8.59):t.beam((x,-17.39,.395),(x,-4.599,4.84),.6,.571,'ivory')
    t.box(0,-3.04,2.23,17.77,4.39,4.458,'stone')
    for j in range(29):
        z=(j+1)*4.446/29
        t.box(0,-17.647+j*.442,z*.5,16.93,.451,z,'#adaba7' if j%3 else '#b4b0ad')
        t.box(0,-17.85+j*.442,z,16.94,.089,.024,'ivory')
    # Open upper loggia beneath the oversized silver roof.
    t.box(0,8.36,37.51,34.33,16.93,4.77,'glass3')
    curtain(t,0,-.61,36.96,32.4,6.422,13,2,'#5f656d')
    for x in (-19.5,-12.78,-5.18,5.18,12.78,19.5):
        cylinder(t,x,-.923,35.97,.332,4.886,'#dadbd7',16)
    t.box(0,10.61,40.67,44.292,24.043,2.04,'#c4c5c4')
    t.box(0,10.61,41.758,44.553,24.361,.213,'#e5e6e6')
    hip(t,0,10.61,41.77,43.94,23.94,4.336,'#b2b8be',4.491,.201,deck='metal')
    t.box(0,10.46,44.079,27,22.58,4.712,'#b9bec1')
    for s in (-1,1):
        t.box(s*13.98,10.689,44.33,3.,23.65,5.94,'#d1d1d0')
        for j in range(6):t.box(s*13.98,-1.143,42.24+j*.9,3.012,.037,.033,'stone')
    for j in range(22):t.box(-21.37+2.04*j,-1.436,40.732,.041,.027,1.993,'#a6aaac')
    # Forecourt parking rows, steps, access walk and framed view of the library.
    area(c,t,0,-20.5,80,41,'paving')
    for j in range(-13,14):
        for y in (-23.,-35.9):
            if abs(j)<=1 or abs(j)>12:continue
            t.box(j*2.79,y,.072,.088,4.82,.014,'white')
            if j%3:t.box(j*2.79+1.196,y+1.845,.131,1.72,.14,.136,'#b7b29f')
    parking(t,'图书馆前坪',[(x*2.79+1.398,y,pi*.5 if x%3 else -pi*.5) for y in (-23.,-35.9) for x in range(-12,12) if abs(x+.5)>3 and abs(x+.5)<11.9 and not (x%4==0 and y==-23. or x%3==0 and y==-35.9)])
    for s in (-1,1):
        for x,y,h in [(26,-11,12),(32,-9,14),(31,-18,11)]:
            c.tree(*xy(t,s*x,y),h,'poplar')
        for j in range(4):
            fixture(c,t,s*(17+3*j),-3.93,3.24,263)
    complete(t,'校方招标项目高度 47.3 米 · 用户图书馆照片2-5，校方相册 03、15、24、25、39')
    c.camera('图书馆 · 观云池倒影',t.p(5.92,-248.1,4.06),t.p(.35,0,7.16),50)
    axis(c,t)
def axis(c,q):
    t=local('观云池 · 升旗台与花圃',q.x,q.y,q.z,A,E)
    c.exclude(rectangle(t,-1.8,-164,82,251))
    area(c,t,-1.8,-134.4,85.4,17,'plaza')
    area(c,t,-1.8,-83.1,78.7,85,'grass')
    area(c,t,-2,-151,5.36,46,'paving')
    for s in (-1,1):
        for j in range(18):
            c.tree(*xy(t,39*s-1,-47-j*4.48),R.uniform(1.72,2.7),'bush')
        for j in range(9):
            if j>=1 and j<=7:continue
            for k in range(6):c.tree(*xy(t,s*(8+k*5.41)-1,-47-j*9.49),R.uniform(1.69,2.74),'bush')
        f=t.child(-2.3+19.71*s,-155.4,0,0)
        area(c,f,0,0,34.45,23.12,'#57652a')
        for j in range(14):
            a=j*tau/14
            L=min(16.75/max(.001,abs(cos(a))),11.22/max(.001,abs(sin(a))))
            f.beam((cos(a)*2.55,sin(a)*2.55,.391),(cos(a)*L,sin(a)*L,.391),1.01,.844,'hedge')
        for y in (-11.3,11.3):f.box(0,y,.467,33.97,.74,.81,'hedge')
        for x in (-16.63,16.63):f.box(x,0,.467,.67,22.65,.81,'hedge')
        cylinder(f,0,0,0,2.99,.703,'hedge',24)
        c.tree(f.x,f.y,3.5,'bush')
        x=s*30-2
        cylinder(t,x,-140.1,.01,.127,13.4,'metal')
        for j in range(4):
            a=pi*.5*j
            t.beam((x,-140.1,12.93),(x+.756*cos(a),-140.1+.756*sin(a),13.411),.066,.082,'steel')
            t.box(x+.756*cos(a),-140.1+.756*sin(a),13.41,.47,.253,.23,'glow_court',a)
        fixture(c,t,x,-140.1,13.23,2450)
    # Mature trees define the two flanks of the vista. Trunks stay south of the vehicle access.
    for side in (-1,1):
        for i in range(25):
            x=side*(38.42+1.36*cos(i*2.73))-.84
            y=-51-i*8.01
            if abs(y+138)<7 or y<-168:continue
            c.tree(*xy(t,x,y),11.32+2.36*cos(i*1.7),'tree' if i%6 else 'poplar')
    # Flag and flagstone dais; hand-built cloth folds on the five-star flag.
    x,y=-2.364,-155
    for i in range(5):t.box(x,y,.12+.142*i,6.2-i*.49,10.7-i*.48,.15,'concrete')
    cylinder(t,x,y,.75,.111,20.9,'metal',12)
    ball(t,(x,y,21.691),.143,'#cba852')
    def cloth(u,v):return (x-u,y+.124*sin(4.3*u+.9*v),21.5-v-.12*(u**1.15)+.075*sin(u*3+v))
    for i in range(28):
        for j in range(12):t.face([cloth((i+a)*.14,(j+b)*.217)for a,b in ((0,0),(1,0),(1,1),(0,1))],'#cb2522')
    for X,Y,r in [(.638,.636,.357),(1.248,.187,.123),(1.511,.482,.123),(1.511,.855,.123),(1.248,1.148,.123)]:
        for j in range(5):
            a=tau*j/5
            pts=[]
            for d,p in [(a-.44,r*.36),(a,r),(a+.44,r*.36),(a,0)]:
                u,v,h=cloth(X+p*sin(d),Y-p*cos(d));pts.append((u,v-.042,h))
            t.face(pts,'#f8ce43')
    # Rough red garden monolith, left shoulder high and a receding right flank.
    f=t.child(-2.42,-123.75,.021,0)
    cylinder(f,0,0,0,3.27,.145,'concrete',42)
    heights=[.13,.82,1.41,1.628,1.729,1.59,1.376,1.148,1.106,.996,.926,.844,.814,.893,.862,.815,.613,.366,.097]
    def rock(i,j):
        a=tau*(j%20)/20
        w=max(.087,min(.84,i/2.34,(18-i)/3.14))
        h=heights[i]
        u=1+.048*cos(5*i+2.8*j)
        return (-2.66+.296*i+.061*sin(2.7*i+2.4*j),.11*sin(i*.53)-w*u*cos(a),h*(.475+.533*u*sin(a)))
    for i in range(18):
        for j in range(20):f.face([rock(i,j),rock(i+1,j),rock(i+1,j+1),rock(i,j+1)],'#c9876b')
    for j,name in enumerate('云麓园'):sign(c,f,name,-1.864+.318*j,-.884,1.22-.295*j,.381,'#812523')
    for u in (-3,3):c.tree(*xy(f,u,0),1.19,'azalea')
    # South memorial garden: paved spine, round planter, landmark and memorial lawn.
    area(c,t,-1,-258,82,10,'paving');area(c,t,-1.1,-273.7,11.2,28,'plaza')
    cylinder(t,-1,-272,.04,6.62,.171,'plaza',32)
    cylinder(t,-1,-272,.211,2.982,.37,'stone',32)
    cylinder(t,-1,-272,.581,2.74,.08,'hedge',32)
    for i in range(18):
        a=tau*i/18;c.tree(*xy(t,-1+2.5*cos(a),-272+2.5*sin(a)),1.04,'azalea',z=2.9)
    for s in (-1,1):
        for i in range(8):
            u=-1.18+s*(7.21+3.891*i)
            for v in (-258,-265.64):c.tree(*xy(t,u,v),R.uniform(1.22,1.91),'bush')
    t.box(-1,-289.8,.295,11.29,1.96,.546,'dark')
    t.box(-1,-289.8,1.625,10.84,1.36,2.311,'marble')
    plaque(t,read('ink'),-1,-290.526,1.89,1.33)
    sign(c,t,'CENTRAL  SOUTH  UNIVERSITY',-1,-290.537,.998,.416,'#784b3e')
    for j in (-1,1):fixture(c,t,-1+j*3,-291.691,.92,210)
    for j in range(31):
        x=-37.2+j*2.367
        for y in [-169.38]:
            t.box(x,y,.661,.213,.214,1.239,'stone');t.box(x,y,1.309,.269,.279,.118,'trim')
            if j<30:
                for h in (.347,1.037):t.box(x+1.185,y,h,2.21,.167,.168,'concrete')
                for i in range(6):t.box(x+.27+i*.36,y,.703,.075,.079,.579,'trim')
    complete(t,'官方俯瞰图 15、22、23、26')

def heritage(c,x,y,title):
    t=local(title+' · 前庭、三联拱窗与灰瓦歇山',x,y,8.2)
    hp=title=='和平楼'
    w=63.1 if not hp else 62.1
    h=4.06
    m='cs_brick'
    clay='#665d58'
    record(c,t,title,95.8,64.2,3,h)
    for j,(u,v,W,D) in enumerate([(-.95,11.6,w,18.35),(-40.71,2.77,17.39,37.04),(38.63,2.74,16.61,36.46),(-.73,26.05,17.66,10.95),(-1.25,39.35,49.98,17.75)]):
        q=t.child(u,v,0,0)
        c.reserve(q.x,q.y,W,D,q.a,q.z)
        q.box(0,0,h*1.5,W,D,3*h,m)
        q.box(0,0,.31,W+.12,D+.12,.612,'#806652')
        hip(q,0,0,h*3,W,D,2.93 if j!=3 else 1.76,clay,0,.814,fine=True)
        if j>0:
            facades(c,q,W,D,3,h,'brick',(0,1,2,3))
            continue
        facades(c,q,W,D,3,h,'brick',(2,))
        row=q.child(0,-D/2,0,0)
        for z in (.87,4.97,9.11):row.box(0,-.122,z,W+.05,.335,.153,'trim')
        for z in (4.05,8.153,11.837):row.box(0,-.161,z,W+.269,.646,.13,'stone')
        for s in (-1,1):
            for k in range(7):
                xx=s*(5.83+k*3.806)
                for z in (2.071,6.186,10.29):
                    for b in (-1,1):
                        window(c,row,xx+.704*b,z,1.043,2.269,'other','ivory',2)
                        for dz in (-.614,-.225,.083):
                            row.box(xx+.704*b,-.118,z+dz,1.052,.056,.036,'trim')
                    if z>3 and R.random()<.82:
                        dx=xx+R.choice((-.706,.706))
                        c.bld.emit(row,'air',dx,-.074,z-1.723,(.88,.88,.88))
                        row.tube((dx+.411,-.115,z-1.717),(dx+.633,-.129,z-.218),.026,'rail')
                if k in (0,5):row.tube((xx-1.67,-.148,.077),(xx-1.67,-.148,12.59),.078,'#975636')
        for j in range(2):
            for s in (-1,1):
                row.box(28*s,-.39,1.546+j*.165,.317,.29,.384,'concrete')
    t.box(0,.891,6.253,9.319,3.154,12.505,m)
    hip(t,0,1.7,12.44,9.5,6.58,2.41,clay,eaves=.74,fine=True)
    for xx in (-1.56,0,1.56):
        arched(t,xx,-.743,3.417,1.272,7.894,'#87837d' if hp else 'white')
    vert(c,t,title,3.24 if hp else -3.24,-.815,9.661,1.085,'#d8b780')
    t.box(0,-.71,1.442,3.898,.21,2.91,'shadow')
    for s in (-1,1):
        t.box(1.68*s,-1.034,1.5,.54,.59,2.956,'#6b5f57')
        t.box(.791*s,-.881,1.373,1.39,.1,2.72,'window3')
        t.box(.169*s,-.982,1.31,.06,.042,.494,'metal')
    area(c,t,0,-11.9,58.11,24.151,'plaza')
    c.exclude(rectangle(t,0,-9.6,47,28))
    for j in range(3):t.box(0,-1.473+j*.159,.04+j*.066,4.31,1.84-j*.296,.121,'stone')
    if hp:
        t.box(0,-1.286,3.033,6.301,2.966,.313,'rail')
        for x0 in (-4.5,4.5):
            cylinder(t,x0,-2.121,.05,.613,.627,'#b78949')
            c.tree(*xy(t,x0,-2.121),1.845,'bush',z=t.z+.539)
    else:
        t.box(0,-2.357,3.539,10.46,4.051,.8,'metal')
        for j in (-1,1):cylinder(t,j*4.023,-3.217,.028,.401,3.17,'concrete',18)
        for i in range(9):t.box(0,-4.322,3.996+i*.112,10.397,.043,.033,'rail')
        sign(c,t,'自 动 化 学 院',0,-4.389,4.41,.746,'#257eaa')
        sign(c,t,'SCHOOL  OF  AUTOMATION',0,-4.401,3.932,.206,'#39729b')
    for s in (-1,1):
        fixture(c,t,s*1.29,-2.1,2.76,133)
        for j in range(2):
            u=s*(13+10*j)
            c.tree(*xy(t,u,-4.28),R.uniform(7.65,10),'tree')
            for k in range(5):t.box(u+(k-2)*2.03,-5.11,.511,.106,.197,.928,'metal')
            for h1 in (.426,.845):t.box(u,-5.11,h1,8.15,.078,.073,'white')
    # Bicycle racks on both sides of the front steps.
    spots=[]
    for s in (-1,1):
        for k in range(21):
            X=s*(6.311+k*.746)
            t.tube((X,-6.117,.044),(X,-6.117,.422),.026,'steel')
            strip(t,[(X,-6.117,.422),(X+s*.102,-6.117,.532),(X+s*.444,-6.117,.532),(X+s*.55,-6.117,.422)],.051,.057,'metal')
            t.tube((X+s*.55,-6.117,.044),(X+s*.55,-6.117,.432),.026,'steel')
            if k not in (0,4,9,10,16,20):spots.append((X+s*.291,-5.404,-pi*.5+.076*cos(k*3.719)))
        for k in (0,12):
            x0=s*(6.3+k*.75)
            t.box(x0,-6.483,.516,.788,.12,1.016,'#9e4234')
            t.box(x0,-6.56,.566,.628,.051,.64,'#d1b590')
            sign(c,t,'停 放',x0,-6.61,.584,.133,'#783538')
        for k in (-1,0,1):
            x0=5.2*s+k*3.38
            for j in range(3):
                t.box(x0,-9.666+j*.203,.072,3.322,.146,.012,'#aaa29a')
    parking(t,title+'前非机动车',spots,True)
    complete(t,'实景参考图 和校方相册 07、13、14、41、44')
    if hp:c.camera('和平楼 · 砖墙与三联拱',t.p(-.55,-22.9,2.174),t.p(.15,.02,6.71),22)

def shenghua(c,objects):
    t=local('升华楼 · 银灰双弧翼与天桥',7.,4.,8.2,.119)
    record(c,t,'升华楼南翼',83.35,34.97,5,4.06)
    for key in [382877677,402503731,402503733]:
        ps=objects[key]['p']
        c.footprint(ps,t.z)
        z=t.z
        t.b.poly(ps,z,z+20.25 if key==382877677 else z+15.21,'marble')
        if key==382877677:t.b.poly(ps,z+20.25,z+20.46,'gravel')
    t.box(0,-.81,9.84,24.25,1.32,19.64,'#767d83')
    curtain(t,0,-1.63,10.264,24,18.565,12,5,'#d7d7ce')
    t.box(0,-2.316,3.65,23.64,3.781,.413,'ivory')
    for u in (-9.5,9.5):cylinder(t,u,-3.385,0,.294,3.56,'#898683')
    for side in (-1,1):
        # Quadrant with low strip lights and repeating aluminium facing bays.
        def vp(i,z,dr=.0):
            a=i*pi/48
            return (side*(11.937+(20.981+dr)*sin(a)),-8.592+(14.672+dr)*(1-cos(a)),z)
        for i in range(24):
            for a,b,m in [(0,1.608,'#5b5752'),(1.608,2.482,'#818486'),(2.482,17.925,'#d7d5cc'),(17.925,20.227,'ivory')]:
                ps=[vp(i,a),vp(i+1,a),vp(i+1,b),vp(i,b)]
                t.face(ps if side>0 else ps[::-1],m)
            if i%3==0:t.beam(vp(i,1.639,.032),vp(i,20.19,.032),.046,.042,'stone')
            t.beam(vp(i,20.268),vp(i+1,20.268),.244,.138,'rail')
            t.face([vp(i,20.225),vp(i+1,20.225),(side*12,6.089,20.225)] if side>0 else [vp(i+1,20.225),vp(i,20.225),(side*12,6.089,20.225)],'ivory')
        t.box(side*11.96,-4.448,10.134,.266,8.28,20.248,'trim')
        for a,b in [(-8.51,-.91)]:
            q=t.child(side*11.82,.5*(a+b),0,-side*pi/2)
            curtain(q,0,-.161,10.59,7.59,17.64,4,5)
        if side>0:
            vert(c,t,'升华楼',14.351,-8.616,16.846,1.251,'#585750')
            sig=sign(c,t,'SHENGHUA BUILDING',15.617,-8.406,15.403,.361,'#5c5750')
            from mathutils import Matrix
            sig.rotation_euler=(Matrix.Rotation(t.a+.088,3,'Z')@Matrix.Rotation(pi*.5,3,'X')@Matrix.Rotation(-pi*.5,3,'Z')).to_euler()
        for i in range(6):window(c,t,side*(18.67+i*1.75),2.953,1.293,.561,shade='window3',y=-8.59+.0241*(i*1.75+5.6)**2)
        q=t.child(side*6.13,31.378,0,0)
        facades(c,q,6.12,21.47,4,3.74,'modern',(1,3))
    area(c,t,0,-14.,74,21,'paving')
    c.exclude(rectangle(t,0,-14,55,26))
    f=t.child(0,-18.514,.025,0)
    f.box(0,0,.642,4.667,3.642,1.283,'#433d38')
    f.box(0,0,.526,4.72,3.699,.086,'#59524c')
    sign(c,f,'昇 華',0,-1.868,.91,.563,'#edb44f')
    ball(f,(0,0,4.843),1.083,'#b8b9ba',56,30)
    for i in range(4):
        for j in (-1,1):
            f.box((i-1.5)*1.153,1.829*j,.898,1.146,.021,.707,'#443c36')
            f.box((i-1.5)*1.153,1.829*j,.276,1.146,.021,.496,'#3e3730')
    # Rolled steel ribbons: bottom edges converge on the granite, pointed
    # ends project outward, with two distinct courses of hand-varied flags.
    for n,R0,v0,d in [(10,1.939,1.23,.546),(9,1.31,2.159,.434)]:
        for k in range(n):
            a=(k+.15)*tau/n+(v0-1.23)*.269
            q=f.child(R0*cos(a),R0*sin(a),v0,a)
            H=1.55+.318*sin(3*a)+.092*cos(a*2.44)
            def shell(u,v):
                x=-d*cos(u*pi*.5)+(v-.42)*.386-.059*sin(v*pi)
                y=.872*d*sin(u*pi*.5)
                z=(.52-.39*cos(u*pi*.5))*(1-v)+(H+.92*(1-cos(u*pi*.5)))*v
                return (x,y,z)
            pts=[q.p(*shell(-1+2*i/26,j/8)) for i in range(27) for j in range(9)]
            faces=[(k,k+9,k+10,k+1) for k in range(26*9) if k%9!=8]
            q.b.verts(pts,faces,'#af0719')
            for s in (-1,1):
                strip(q,[shell(s,j*.125)for j in range(9)],.027,.026,'#af0719')
            q.tube((-.28,0,1.24-v0),(-.11,0,.58),.064,'#af0719')
    for j,(x0,y0,h) in enumerate(((1.216,-.46,6.42),(-1.311,.82,5.82),(1.61,.817,5.53),(-1.68,-.19,4.92))):
        cylinder(f,x0,y0,1.183,.033,h-1.182,'#af0719')
        for k in range(12):
            def pt(k,z):return (x0-k*.071,.18*sin(k*.388)+y0,h-z-.143*sin(.56*k))
            f.face([pt(k,0),pt(k+1,0),pt(k+1,.497),pt(k,.497)],'#af0719')
    for u in (-3.4,3.4):fixture(c,t,u,-16,.91,352)
    parking(t,'升华楼前坪',[(s*(7.9+k*2.72),-18.4,pi/2*(1 if k%3 else -1))for s in (-1,1)for k in [0,1,2,4,5,6]])
    ob=complete(t,'实景参考图 · 校方相册 05、32、33、45、46')
    smooth={i for i,mat in enumerate(ob.data.materials) if mat.name in ('#b8b9ba','#af0719')}
    for face in ob.data.polygons:
        if face.material_index in smooth:face.use_smooth=True
    c.camera('升华大道 · 昇华',t.p(-.91,-27.34,1.93),t.p(.26,-15.47,4.42),18.5)

def office(c):
    t=local('第二办公楼 · 红瓦五连拱',197,-72,8.2,.132)
    record(c,t,'第二办公楼',85,40,4,3.95)
    for x,y,w,d in ((-.6,12.5,85,15.87),(-.68,32.961,26.15,14.946),(-.29,22.873,11.5,5.23)):
        q=t.child(x,y,0,0)
        c.reserve(q.x,q.y,w,d,q.a,q.z)
        q.box(0,0,7.896,w,d,15.786,'cs_brick');facades(c,q,w,d,4,3.895,'brick',skip=9.52 if w>60 else 0)
        hip(q,0,0,15.79,w,d,3.302,'#985948' if w>20 else '#806254',fine=True)
    q=t.child(-.7,10.814,0,0)
    c.reserve(q.x,q.y,18.77,20.92,q.a,q.z)
    q.box(0,0,9.71,18.77,20.92,19.42,'cs_brick')
    hip(q,0,0,19.42,18.77,20.92,4.244,'#876251',fine=True)
    q.box(0,-10.506,9.212,13.896,.275,16.312,'ivory')
    for i in range(-2,3):
        arched(q,i*2.531,-10.719,15.461,1.94,1.51,'trim',True)
        for j in range(3):window(c,q,i*2.531,5.172+j*3.863,1.78,2.599,'other','ivory',3,y=-10.761)
    q.box(0,-11.411,3.104,13.3,2.67,.376,'trim')
    for s in (-1,1):q.box(5.91*s,-12.493,1.553,.532,.539,3.132,'marble')
    curtain(q,0,-10.811,1.367,6.1,2.74,5,1)
    sign(c,q,'第二办公楼',0,-12.769,3.105,.327,'#684831')
    complete(t,'校方相册 18、19、24、40')
def teaching(c):
    t=local('科教楼 · 透空拱架和四柱雨棚',-93.91,-32.79,8.2,.139)
    q=t.child(0,0,0,0)
    q.box(0,-.31,14.31,20.24,1.577,28.47,'#bdc6cb')
    curtain(q,0,-1.148,16.41,20.02,18.46,9,5)
    for u in (-10.25,-3.404,3.404,10.25):q.box(u,-1.403,17.2,.653,.65,21.89,'ivory')
    for z in (8.1,12.73,17.34,21.92,25.49,28.23):q.box(0,-1.494,z,21.13,.705,.661,'ivory')
    arc=[(3.39*cos(i*pi/22),-1.66,25.02+2.81*sin(i*pi/22))for i in range(23)]
    strip(q,arc,.621,.622,'ivory')
    q.box(0,-3.746,8.119,21.274,8.01,1.21,'ivory')
    for x in (-8.69,-3.,3.,8.69):
        cylinder(q,x,-6.48,.87,.641,6.741,'marble',16)
        cylinder(q,x,-6.48,.19,.713,1.249,'dark',16)
    for i in range(6):q.box(0,-10.61+.33*i,.14+i*.175,20.95,.383,.31,'concrete')
    q.box(0,-7.096,.516,20.95,3.743,1.066,'stone')
    sign(c,q,'科 教 楼',0,-7.821,8.236,.852,'#5e4a36')
    complete(t,'实景参考图 · 校方相册 09')

def kiosk(c,t,double=False,rooftone='#505658'):
    red='#942b28';n=6 if double else 4
    def ring(r,z):return [(r*cos(tau*(j+.5)/n),r*sin(tau*(j+.5)/n),z)for j in range(n)]
    radius=2.267 if double else 2.031
    p=ring(radius,0)
    for j,(a,b) in enumerate(zip(p,p[1:]+p[:1])):
        x,y,z=a
        cylinder(t,x,y,.01,.154,3.47,red,14)
        cylinder(t,x,y,.024,.201,.213,'stone',10)
        cylinder(t,x,y,3.147,.214,.265,red,10)
        for z in (2.65,2.93,3.21,3.43):t.beam((*a[:2],z),(*b[:2],z),.144,.129,red)
        for i in range(12):
            u=(i+.5)/12
            cylinder(t,x+(b[0]-x)*u,y+(b[1]-y)*u,2.658,.024,.296,red,4)
        if j!=n//2-1 and j!=n-1:
            for z in (.139,.519,.939):
                t.beam((*a[:2],z),(*b[:2],z),.249 if z==.519 else .128,.083,'stone' if not double else red)
            for i in range(12):
                u=(i+.5)/12
                cylinder(t,x+(b[0]-x)*u,y+(b[1]-y)*u,.177,.031,.776,red if double else 'stone',5)
    def tier(r,z,h):
        for j in range(n):
            v=t.child(0,0,0,j*tau/n)
            def at(i,k):
                m=2*i-1
                return (r*cos(pi/n)*k,m*r*sin(pi/n)*k,z+h*max(0.,1-k)**2.03+.763*abs(m)**3.21*k**2.87)
            def down(p):return (*p[:2],p[2]-.146)
            for i in range(13):
                a,b=i/13,(i+1)/13
                v.beam(at(a,1),at(b,1),.097,.121,rooftone)
                for k in range(10):
                    u=k/10;w=(k+1)/10
                    ps=[at(a,u),at(a,w),at(b,w),at(b,u)] if k else [at(a,u),at(a,w),at(b,w)]
                    v.face(ps,rooftone)
                    v.face([down(vv)for vv in reversed(ps)],red if double else 'ivory')
                    v.tube(at(a,u),at(a,w),.092 if i==0 else .047,rooftone,5)
                v.face([at(a,1),down(at(a,1)),down(at(b,1)),at(b,1)],'#9b4b3d')
            v.tube(at(0,1),at(0,1.077),.079,rooftone)
        for rr,q in [(.31,.04),(.176,.19),(.128,.41),(.101,.491)]:cylinder(t,0,0,z+h+q,rr,.141,rooftone,10)
        ball(t,(0,0,z+h+.646),.142,rooftone,9,7)
    tier(3.655 if not double else 3.74,3.364,2.11)
    if double:
        p=ring(1.619,4.28)
        for a,b in zip(p,p[1:]+p[:1]):
            t.face([a,b,(*b[:2],5.973),(*a[:2],5.973)],red)
            for z in (4.8,5.44):t.beam((*a[:2],z),(*b[:2],z),.081,.108,'#c98c58')
            for i in range(7):
                m=i/7;cylinder(t,a[0]*(1-m)+b[0]*m,a[1]*(1-m)+b[1]*m,4.8,.051,.621,'#472b28')
        tier(2.709,5.579,2.03)
    fixture(c,t,0,0,3.03,203)
def pier(t,P,w,m,luminous=False):
    for a,b in zip(P,P[1:]):
        u,v=b[0]-a[0],b[1]-a[1]
        L=hypot(u,v)
        q=t.child(a[0],a[1],0,atan2(v,u))
        q.box(L*.5,0,.172,L+.224,w,.27,m)
        for j in range(1+int(L//4.1)):q.box(j*4.08,0,-.491,.596,w*.83,1.124,'stone')
        n=max(1,round(L/2))
        for s in (-1,1):
            y=s*(w*.5-.051)
            if luminous:q.box(L/2,y+s*.084,.126,L,.052,.079,'glow_rail')
            for z in (.593,1.11):q.box(L/2,y,z,L,.114,.099,'stone' if luminous else '#995047')
            for i in range(n+1):q.box(i*L/n,y,.743,.149,.165,1.013,'trim')
            if luminous:
                for j in range(2*n):
                    for dx in (-.176,.176):q.beam(((j+.5)*L*.5/n-dx,y,.64),((j+.5)*L*.5/n+dx,y,1.05),.062,.079,'rail')
def lotus(c,pond):
    t=local('荷花池 · 双亭与曲桥',0,0,12.05,0,E)
    # East and west basins are divided by the north–south through walk.
    pier(t,[(36.81,113),(34.8,141),(34.14,150),(33.14,162),(30.67,200)],4.24,'stone',True)
    pier(t,[(34.18,152),(29.73,150.7),(28.73,153.1),(25.11,151.74),(24.12,154.16),(20.58,152.53),(19.61,154.81),(13.55,152.04)],1.74,'concrete',True)
    pier(t,[(33.14,162),(42,162),(52.9,162.68),(67.04,163.91)],2.017,'concrete')
    for x,y,r in [(34,152.49,3.11),(43,162,2.57),(53,162.71,4.761),(13.05,151.96,3.27)]:
        t.box(x,y,-.209,r*1.34,r*1.346,.815,'stone')
        t.box(x,y,.194,r*1.57,r*1.57,.288,'concrete')
    kiosk(c,t.child(13.05,151.96,.363,.21))
    kiosk(c,t.child(53.,162.67,.361,.074),True,'#1f7062')
    for x,y in [(35,143),(33,171),(24.13,154.82),(43,162)]:
        fixture(c,t,x,y,.58,87)
    # Circular opening in the limewashed wall, a real through-hole.
    m=t.child(48.8,179.72,.04,.16)
    for j in range(44):
        a=j*tau/44;b=(j+1)*tau/44
        def p(a,r=1.291):return (r*cos(a),0,1.344+r*sin(a))
        def edge(a):return p(a,min(2.57/max(.01,abs(cos(a))),1.414/max(.01,abs(sin(a)))))
        m.face([p(a),edge(a),edge(b),p(b)],'white')
        m.face([p(a),p(b),(p(b)[0],.31,p(b)[2]),(p(a)[0],.31,p(a)[2])],'ivory')
    m.box(0,0,2.868,5.42,.426,.191,'roof')
    for j in (-1,1):m.box(j*2.51,.916,1.39,.239,1.949,2.78,'white')
    # Layered evergreen and willow crowns frame the pavilion. The planting
    # gaps keep clear of the circular doorway and the approach to the pier.
    for x,y,h,ty in [(39.9,184.2,16,'tree'),(44,182.1,12.4,'tree'),(51.8,183.2,16.3,'tree'),(54.6,184.2,11.4,'willow'),(58.6,180.9,14.1,'tree'),(63.2,177.9,16.5,'tree'),(66.4,174.7,12.7,'willow'),(68.7,169.7,13.4,'tree'),(69.3,164.7,9.2,'tree'),(67.5,158.9,9.74,'willow'),(55,184,5,'bush'),(65.3,177,4.11,'bush'),(65,156,2.69,'azalea')]:
        c.tree(x,y,h,ty)
    for n in range(35):
        a=.2+2.01*n/34
        x=50.8+17.5*cos(a);y=163.8+19.91*sin(a)
        if abs(x-49)<3 or Polygon(pond).contains(Point(x,y)):continue
        c.tree(x,y,1.41+1.1*sin(n*2.37)**2,'bush')
    # Loose drifts of cupped leaves and pink blossoms, kept away from the bridge.
    walkway=LineString([(35,129),(33,175)]).buffer(2.65).union(LineString([(13,152),(35,152)]).buffer(3)).union(LineString([(33,162),(64,163)]).buffer(2.3))
    available=Polygon(pond).buffer(-.42)-walkway
    for i in range(4900):
        x=R.uniform(-11.5,65);y=R.uniform(126,180)
        if not available.contains(Point(x,y)) or (x<26 and R.random()>.32):continue
        if y>153 and i%3:continue
        h=R.uniform(-.38,.422) if i%3 else R.uniform(.16,.603)
        cylinder(t,x,y,-.497,.0124,.497+h,'#455e2e',5)
        r=R.uniform(.196,.473)
        close=(x-38.41)**2+(y-144.09)**2<15.2**2 or (x+8)**2+(y-135.91)**2<11.0**2
        count,depth=(44,4) if close else (18,1)
        def leafpt(k,d):
            a=k*tau/count+i*2.476
            q=cos(3*a+i)*.064+.036*sin(7*a)+sin(13*a+i)*.013
            u=r*d*(1+q*d*cos(i))
            rise=.075*cos(a+i)+.066*sin(a*2+i)
            z=rise*d+.098*d**1.8+.047*sin(5*a+i)*d**2+.016*cos(11*a-i)*d**4
            return t.p(x+u*cos(a),y+u*sin(a),h+z)
        mat=R.choice(['leaf_508646','leaf_7aa845','leaf_6b9238','leaf_80a04e'])
        pts=[t.p(x,y,h)]+[leafpt(k,j/depth)for j in range(1,depth+1)for k in range(count)]
        faces=[]
        for k in range(count):
            j=(k+1)%count
            faces.append((0,k+1,j+1))
            for level in range(depth-1):
                u=level*count+1+k;v=level*count+1+j
                faces.append((u,u+count,v+count,v))
            if close and i%3==0 and k%4==0:
                vein=[leafpt(k,j*.215) for j in range(5)]
                for a,b in zip(vein,vein[1:]):t.b.beam(a,b,.0028,.0026,'#98b959')
        t.b.verts(pts,faces,mat)
        if i%8==0:
            cylinder(t,x,y,h,.012,.352,'#476637',6)
            cylinder(t,x,y,h+.347,.041,.05,'#e5b13f',11)
            for k in range(14):
                a=k*tau/7+.38*(k//7)
                R1=.096 if k>=7 else .148
                j=.011*sin(k*2.3)
                def petal(u,v):
                    d=R1*(.091+.98*v**.88-.157*(1-u*u)*sin(pi*v))
                    b=.058*u*(.093+sin(v*pi)**.674)
                    z=h+.322+v*(.137+j+(.038 if k>=7 else 0))-.034*sin(pi*v)*(.87-u*u)
                    return t.p(x+d*cos(a)-b*sin(a),y+d*sin(a)+b*cos(a),z)
                m1='leaf_db94a5' if k%3 else 'leaf_f5bbbf'
                if close:
                    pts=[petal(u*.666667-1,v*.25)for u in range(4)for v in range(5)]
                    faces=[(p,p+1,p+6,p+5)for p in range(15)if p%5!=4]
                    t.b.verts(pts,faces,m1)
                else:t.b.face([petal(0,0),petal(1,.5),petal(0,1),petal(-1,.5)],m1)
    ob=complete(t,'实景参考图；校方夜间俯视 11 和雪景 12')
    smooth={i for i,mat in enumerate(ob.data.materials) if mat.name.startswith('leaf_')}
    for face in ob.data.polygons:
        if face.material_index in smooth:face.use_smooth=True
    c.camera('荷花池 · 双檐水榭',t.p(38.41,144.09,1.68),t.p(52.92,162.69,3.35),27.5)
    c.camera('曲桥 · 亭影',t.p(-8,135.91,7.42),t.p(15.4,152.08,2.),42)

def sports(c):
    # Axial relationship verified by CSU's cultural map and site photographs.
    c.track(-187.93,40.66,.118,1,8.2)
    for xy1 in [(-30,150),(-28,120),(-48,-338),(-55.6,-287)]:
        c.court(*xy1,.136)
    # Attached school has a short east–west track.
    c.track(-201.07,-279.07,-1.43,.449)
    t=local('老体育馆 · 弧面钢屋盖',-103.69,-337.15,c.height(-103.69,-337.15),.165)
    c.reserve(t.x,t.y,46.91,61.25,t.a,t.z)
    record(c,t,'体育馆',46.91,61.25,1,17.2)
    t.box(0,0,5.271,46.83,61.25,10.56,'ivory')
    def arc(k):return (k*1.984,17.591-.0149*(k*1.984)**2)
    for i in range(-12,12):
        x,z=arc(i);u,v=arc(i+1)
        t.face([(x,-31.56,z),(u,-31.56,v),(u,31.57,v),(x,31.57,z)],'#9fa6ae')
        for s in (-1,1):
            y=s*30.68
            t.face([(x,y,7.65),(u,y,7.65),(u,y,v),(x,y,z)],'glass')
            t.box(x,y,(z+4.4)/2,.292,.36,z-4.41,'ivory')
            t.beam((x,y,z),(u,y,v),.619,.591,'white')
            for h in [9.73,12.742,14.921]:
                if h<min(z,v):t.box((x+u)/2,y,.0+h,u-x,.188,.128,'metal')
        t.beam((x,-31.6,z),(x,31.6,z),.126,.141,'metal')
    for a in (0,pi):
        q=t.child(0,0,0,a)
        sign(c,q,'体    育    馆',0,-30.74,6.284,1.766,'#926f40')
        for s in (-1,1):curtain(q,s*15,-30.716,2.13,6.38,3.861,5,1,'white')
        q.box(0,-31.44,4.694,45.9,3.264,.32,'trim')
        for j in range(-4,5):q.box(j*4.82,-32.292,2.31,.412,.366,4.612,'ivory')
    facades(c,t,46.83,61.25,2,4.24,'ivory',(1,3))
    complete(t,'校方相册 04 老体育馆')
    t=local('校本部室外游泳池 · 泳道与看台',-92.95,-416.44,c.height(-92.95,-416.44),.15)
    c.reserve(t.x,t.y,59.8,89.93,t.a,t.z)
    t.box(0,0,.017,59.88,89.92,.089,'plaza')
    for y,L in [(-14.73,48.8),(31.356,18.28)]:
        t.box(0,y,.099,26.48,L,.121,'water')
        for j in range(-5,6):t.box(j*2.452,y,.162,.096,L,.057,'#689ac8' if j%2 else '#b93929')
        for j in range(9):t.box((j-4)*2.466,y-L/2-.522,.296,.714,.784,.495,'white')
    for side in (-1,1):
        q=t.child(21.424*side,0,0,pi/2)
        for i in range(6):q.box(0,-side*i*1.024,.24*i,82,1.147,.349,'#7d8f91' if i%2 else 'concrete')
        for i in range(10):cylinder(q,-35+i*7.96,-side*5.319,0,.116,5.136,'steel')
        q.box(0,-2.65*side,5.221,79,6.493,.179,'#477e9d')
    complete(t,'OSM 泳池场院')
def campus_landscape(c):
    t=local('憩园亭与林间石阶',-153.63,225.75,c.height(-153.63,225.75),.146,E)
    t.box(0,0,.086,5.839,6.146,.204,'stone')
    kiosk(c,t.child(0,0,.153,0),False,'#a2623c')
    c.exclude(rectangle(t,0,-4.8,7.81,17.09))
    for i in range(16):
        u=-(i*.46+3.23)
        x,y=xy(t,0,u)
        z=min(0.,.032+c.height(x,y)-t.z)
        t.box(0,u,z,3.23,.471,.224,'concrete')
    complete(t,'实景参考图，憩园林间位置据图推定')
    c.road([(-196,307),(-171,276),(-153,238),(-139,211),(-132,177),(-145,139),(-152,107)],3.6,'path',False,True,False)
    c.road([(-282,222),(-232,220),(-178,204),(-138,193),(-90,181),(-56,175)],3.36,'path',False,True,False)
    c.road([(-284,173),(-236,159),(-211,138),(-176,124),(-142,109)],2.35,'path',False,False,False)
    c.road([(-22,164),(8,178),(53,188),(62,184),(72,169),(61,149),(10,119),(-6,120),(-19,132),(-22,164)],2.91,'path',False,True,False)
    c.road([(-408,74),(-506,78),(-581,59),(-622,8),(-627,-74)],5.12,'road')
    c.road([(-641,194),(-547,122),(-505,78),(-508,32)],2.96,'path')
    c.road([(264.68,-709.46),(222,-715),(182,-722)],10.12,'road',False,False,False)
    for p in [[(-237,147),(-179,121),(-96,133),(-102,267),(-172,282),(-219,251)],[(-646,-8),(-610,74),(-510,199),(-399,194),(-417,47),(-508,42)],[(76,-141),(83,-97),(128,-94),(137,-125),(122,-154)]]:
        c.forest(p,.0097)
    for s in (-1,1):
        for k in range(13):
            y=-647+14.08*k
            if abs(y+575)<7:continue
            x=281-.132*(y+706)+s*9.026
            c.tree(x,y,R.uniform(9.65,14.66),'poplar' if k%4==0 else 'tree')
        for i in range(16):c.tree(-187.93+s*55.89-(i-7)*1.11,-33.+9*i,12.17,'poplar')
    # Paved corner square and street trees along the academic promenade.
    for x in (-194,-104,-42,46,164,234):
        y=-34.35+x*.117
        q=local('升华大道 · 路牌',x,y+9.25,c.height(x,y+9.25),.119,E)
        cylinder(q,0,0,0,.067,3.121,'steel')
        q.box(0,0,2.663,2.711,.143,.883,'#854539')
        q.box(0,-.056,2.378,2.717,.111,.248,'#283339')
        sign(c,q,'升 华 大 道',0,-.094,2.788,.381,'white')
        sign(c,q,'SHENGHUA ROAD',0,-.124,2.359,.119,'white')
        complete(q,'官方相册 30、31、33')
    # At the west campus entrance the avenue narrows into a staffed gate.
    t=local('西门 · 双向岗亭与栏杆',-637.7,-81.17,c.height(-637.7,-81.17),-1.467,E)
    t.box(0,0,.54,3.09,4.59,1.08,'stone')
    t.box(0,0,1.86,2.848,4.278,1.667,'glass')
    t.box(0,0,2.81,3.62,5.54,.29,'ivory')
    for s in (-1,1):
        for i in range(13):t.box((2.1+i*.433)*s,-.469,.779,.43,.11,.133,'#b83228' if i%2 else 'mark')
    complete(t)
def grade(c):
    # A soft cut / fill shoulder, sampled only within the school site.
    # Road and grass meshes share this interpolation surface at their edges.
    import shapely as sh
    from campus import parts
    g=sh.union_all([p for p,z in c.foot])
    old=c.height
    ox,oy=-814,-762
    step=1.21
    shape=(1120,1137)
    best=np.full(shape,100.,dtype='f')
    target=np.zeros(shape,dtype='f')
    entries=[(p,z) for p,m,z in c.plazas if z is not None]+c.foot+[(p,z+.45) for p,z in c.lakes]
    for p,z in entries:
        x,y,u,v=p.buffer(14).bounds
        il=max(0,int((x-ox)/step));ir=min(shape[1],int((u-ox)/step+1.1))
        jl=max(0,int((y-oy)/step));jr=min(shape[0],int((v-oy)/step+1.1))
        if ir<=il or jr<=jl:continue
        xx,yy=np.meshgrid(np.arange(il,ir)*step+ox,np.arange(jl,jr)*step+oy)
        d=sh.distance(sh.points(xx,yy),p)
        cur=best[jl:jr,il:ir];a=target[jl:jr,il:ir]
        use=d<=cur
        a[use]=z
        cur[use]=d[use]
    weight=np.clip((12-best)/10.2,0,1)
    fade=np.clip((best-.38)/3.2,0,1)
    target*=weight;target0=target.copy();weight0=weight.copy()
    for a,pin in ((weight,weight0),(target,target0)):
        for i in range(5):
            s=np.pad(a,1,'edge')
            a[:]=fade*((s[:-2,1:-1]+s[2:,1:-1]+s[1:-1,:-2]+s[1:-1,2:])*.25)+(1-fade)*pin
    # Store samples bilinearly for the generated terrain, curbs, and tree stems.
    def gradeheight(x,y):
        x0=(x-ox)/step;y0=(y-oy)/step
        if x0<0 or y0<0 or x0>=shape[1]-1 or y0>=shape[0]-1:return old(x,y)
        i=int(x0);j=int(y0);u=x0-i;v=y0-j
        def at(a):return float(((1-u)*a[j,i]+u*a[j,i+1])*(1-v)+((1-u)*a[j+1,i]+u*a[j+1,i+1])*v)
        w=at(weight)
        if w<=.0001:return old(x,y)
        return at(target)+(1-w)*old(x,y)
    c.height=gradeheight
    roads=[]
    for l,w,k,*other in c.roads:
        if g.distance(l)<w*.5:
            # Keep clear of projecting wings of the surveyed dormitory blocks.
            blocked=sh.union_all([p.buffer(w*.5+.16,quad_segs=3) for p,z in c.foot if p.distance(l)<w*.5+.2])
            for leg in parts(l-blocked):
                if leg.length>1.4:roads.append((leg,w,k,*other))
        else:roads.append((l,w,k,*other))
    c.roads=roads
    sh.prepare(g)
    kit.trees[:]=[(x,y,h,k,z+gradeheight(x,y)-old(x,y)) for x,y,h,k,z in kit.trees if not sh.contains_xy(g,x,y)]

def mountain(c):
    # The south face of Mount Yuelu is covered by the same georeferenced tiles.
    import shapely as sh
    from campus import surface, parts
    mask=[(-536,184),(-427,288),(-352,450),(-428,830),(-502,1271),(-462,1720),(-179,1938),(923,1936),(1220,1355),(1118,701),(934,324),(832,83),(691,-82),(566,-235),(379,-206),(278,-108),(198,105),(18,240)]
    p=Polygon(mask).buffer(0).difference(Polygon(c.boundary).buffer(0))
    b=Batch('12 南麓山林','岳麓山南坡 · Mapzen 地形')
    # Blend the outer hill edge to the surrounding terrain. At the inner
    # edge the elevations are shared with the cut and fill on the school site.
    from functools import lru_cache
    border=LineString(mask+[mask[0]])
    school=Polygon(c.boundary).boundary
    x0,y0,x1,y1=school.bounds
    @lru_cache(maxsize=84000)
    def slope(x,y):
        z=c.height(x,y)
        if y>1780:return -6.
        edge=border.distance(Point(x,y))
        if edge<248:
            r=min(248,school.distance(Point(x,y)))
            f=sm(edge/max(1.,min(248.,edge+r)))
            base=max(-6,min(31,c.height(min(x1,max(x0,x)),min(y1,max(y0,y)))))-.151
            z=z*f+(1-f)*base
        if y>1360:z=(z+6)*sm((1598-y)/238)-6
        return z
    surface(b,p,slope,'forest',step=17.8)
    for poly in parts(p):
        if poly.geom_type!='Polygon':continue
        c.zone_extra.append(list(poly.exterior.coords)[:-1])
        ps=list(poly.exterior.segmentize(11).coords)
        for (x,y),(u,v) in zip(ps,ps[1:]):
            b.face([(x,y,slope(x,y)),(x,y,-23),(u,v,-23),(u,v,slope(u,v))],'hill1')
    r=random.Random(43)
    sh.prepare(p)
    for j in range(34800):
        x=r.uniform(-528,1180);y=r.uniform(-222,1930)
        if not sh.contains_xy(p,x,y) or (y>530 and j%2):continue
        kit.tree(x,y,r.uniform(10.8,20.87),'far',slope(x,y)-1.1)
    o=b.finish()
    o['高程']='Mapzen Terrain Tiles · AWS Open Data · 13/6665/3427 + 3428 · 40m 栅格平滑'

def attached_levels(c,collection):
    # Use one podium level for touching/linked wings. The raster DEM includes
    # roofs and tree canopies and cannot resolve the grades of narrow alleys.
    import shapely as sh
    ps=[Polygon(o['p']) for o in collection]
    table=sh.STRtree(ps)
    todo=set(range(len(ps)))
    while todo:
        root=todo.pop(); cluster=[root]
        for i in cluster:
            for j in table.query(ps[i],predicate='dwithin',distance=2.25):
                if j not in todo:continue
                todo.remove(j);cluster.append(j)
        z=sum(c.height(*collection[i]['bb'][:2])*ps[i].area for i in cluster)/sum(ps[i].area for i in cluster)
        if any(collection[i]['n']=='逸夫楼' or collection[i]['id']==1025492041 for i in cluster):z=8.2
        for i in cluster:collection[i]['level']=z
def regular(c,d):
    i,name,typ=d['id'],d['n'],d['t']
    x,y,w,v,a,ratio=d['bb']
    if name.isnumeric():name='中南大学科技园 '+name+' 栋'
    if not name:name=('幼儿园' if i==1050849301 else '静宜园 1 栋' if i==1009657129 else '院落附楼')+' · '+str(i)[-4:]
    if typ=='commercial':kind='modern'
    elif typ=='hospital':kind='hospital'
    elif typ=='school':kind='stone'
    elif typ=='residential' or typ=='dormitory' or any(s in name for s in ('栋','舍','公寓','宿舍')):kind='dorm'
    elif typ in ('university','house','college'):kind='brick'
    elif typ in ('retail','garage'):kind='grey'
    else:kind='old'
    kind={'计算机楼':'red','中南大学九食堂':'red','科教南楼':'brick','科技楼':'red','科教北楼':'lab','地信学院':'brick','物理楼':'stone','文法楼':'lab','管理楼':'ivory','逸夫楼':'lab','升华北楼':'lab','国际报告厅':'stone','中南大学出版社':'stone','米塔尔金属工业研究院':'modern','饮食文化城':'ivory','三一研究院大楼':'grey','冶金馆':'brick','生物楼':'brick'}.get(name,kind)
    f=d['fl'] or {'国际报告厅':3,'饮食文化城':3,'三一研究院大楼':6,'科教南楼':6,'采矿楼':4,'科教北楼':5,'升华北楼':5,'地信学院':4,'冶金馆':3,'计算机楼':4,'中南大学九食堂':3,'机械楼':4,'力学馆':3,'特冶楼':4,'一办':3,'三办':3,'云麓山庄':5,'中南大学汽车队':1}.get(name,6 if typ in ['dormitory','residential'] else 5 if kind in ['dorm','lab','modern'] else 2 if w*v<540 or typ=='retail' else 4)
    h=3.236 if kind=='dorm' else 3.936 if kind in ('red','brick','lab') else 3.71
    if i==382987492:h=3.92
    if i==382877686:f,h=3,3.74
    roof='red' if name in ('理学楼','一办','力学馆','化学楼','冶金馆','特冶楼','采矿楼','机械楼','地信学院','中南大学出版社','生物楼') else 'tile' if ('桃花村'in name or '建设新村'in name or '胜利' in name) and i%4 else 'flat'
    if i==382877686:roof='tile'
    z=d['level']
    if ratio>.935 and i not in (382877691,382877668):
        c.block(name,x,y,w,v,f,kind,a,z,h,roof,front=w>=20)
        return
    t=local(name,x,y,z,a,'02 校舍 · 分栋可编辑')
    record(c,t,name,w,v,f,h,kind)
    ps=d['p'];p=Polygon(ps)
    c.footprint(ps,z)
    m,trim=styles[kind][:2]
    H=f*h;b=t.b
    b.poly(ps,z-.02,z+H,m)
    b.poly(ps,z+H,z+H+.153,'gravel')
    entry=max(range(len(ps)),key=lambda j:math.dist(ps[j],ps[(j+1)%len(ps)])*(1+(ps[(j+1)%len(ps)][0]-ps[j][0])*.007))
    for j,(r,s) in enumerate(zip(ps,ps[1:]+ps[:1])):
        dx=s[0]-r[0];dy=s[1]-r[1]
        l=hypot(dx,dy)
        q=Local(b,(s[0]+r[0])*.5,(s[1]+r[1])*.5,z,atan2(dy,dx))
        q.box(0,0,.364,l+.084,.156,.726,'stone')
        q.box(0,0,H+.04,l+.24,.426,.268,trim)
        q.box(0,0,H+.393,l+.163,.214,.558,m)
        q.box(0,0,H+.686,l+.211,.292,.094,'trim')
        if i==382987492 and q.x>-296 and 20<q.y<56:continue
        if i==541068251 and q.y<-24 and -109<q.x<-84:continue
        if i==541068249 and l<3.42:continue
        use_entry=entry==j and l>12 and i not in (382987492,541068251)
        bay(c,q,l,f,h,kind,entry=use_entry)
        if use_entry and (kind in ('lab','red','brick') or name=='三办'):
            sign(c,q,name if name!='计算机楼' else '计算机学院',0,-2.19,h*.86,.713,'#764a28')
    if roof!='flat':
        if i==382877669:
            hip(t,-8.37,18.252,H+.705,68.23,17.21,3.291,'#a85942')
            hip(t,33.61,-.057,H+.71,17.125,54.11,3.291,'#a85942')
        elif i==382877686:
            hip(t,0,3.39,H+.69,68.35,14.36,2.91,'#625955',fine=True)
            for X in (-28.05,28.58):hip(t,X,-4.5,H+.694,11.57,12.03,2.462,'#645e5b',fine=True)
        elif i==382877692:
            hip(t,0,-21.75,H+.688,63,17.25,3.11,'#97664e')
            hip(t,23.16,4.24,H+.689,16.47,52.22,3.202,'#97664e')
        else:hip(t,0,0,H+.682,w-.285,max(7,v*ratio-.11),3.1,'#975a49' if roof=='red' else '#655d58')
    else:
        for k in range(max(2,int(w/6))):
            X=(k*6-w*.5+2.5)
            if p.contains(Point(*xy(t,X,0)).buffer(1.2)):c.bld.emit(t,'plant',X,0,H+.16)
    if i==382987492:
        q=Local(b,-288.13,38.3,z,-1.454)
        cylinder(q,0,0,H+.5,14.468,.458,'metal',44)
        for k in range(-6,7):
            l=q.child(0,0,0,k*.193)
            for j2 in range(6):
                l.box(0,-14.299,2.72+j2*h,2.815,.282,2.421,'glass' if j2%2 else 'glass2')
                l.box(0,-14.356,3.86+j2*h,2.892,.48,1.283,'ivory')
            cylinder(l,-1.385,-14.415,0,.138,H,'metal',8)
        sign(c,q,'中 南 大 学  三 一 大 楼',0,-14.77,H-.23,1.04,'#d6b676')
    if i==541068249:
        cylinder(t,0,0,H+.6,15.321,.198,'metal',44)
    o=complete(t,'OpenStreetMap 轮廓 '+str(i))
    o['层数']=f;o['类别']=kind;o['名称']=name
def roads(c,data):
    for i,n,k,ps in data['roads']:
        if i==1024575519:ps=[(x,y-3.1) for x,y in ps]
        if k in ('path','steps','footway'):
            c.road(ps,2.4 if k=='steps' else 3.21,'path',False,True,False)
        elif k=='service':c.road(ps,3.79,'road',False,len(ps)>2,False)
        elif i==1023634494:
            # Gate stop-line is an uninterrupted protected turn apron.
            c.road(ps,9.16,'road',False,False,False)
            edge=LineString([ps[-1],ps[0]])
            for n in range(3):
                q=[edge.interpolate((n+j)/3,normalized=True).coords[0] for j in (0,1)]
                c.road(q,9.16,'road',False,False,False)
        elif i in [601172632,601512554]:
            c.road(ps,5.19,'road',False,True,False)
        elif n in ('升华大道','求知路','新民路'):
            c.road(ps,6.193 if n=='升华大道' else 7.41,'avenue',True,True,True)
        else:c.road(ps,6.31 if n else 5.11,'road',bool(n),True,True)
def build(c):
    R.seed(195409)
    palette()
    data=read('plan')
    c.height=heightfield()
    c.boundary=data['bounds'];c.nature=.0046
    c.camera('岳麓山 · 观云池中轴', (360,-678,183),(160,-157,3.19),38)
    c.camera('校本部 · 总览', (180,-1766,1410),(-104,-218,25),37)
    roads(c,data)
    for p in data['water']:c.lake(p)
    objs={q['id']:q for q in data['structures']}
    special={1023634498,791601351,1032071233,1032071234,382877674,382877694,382877677,402503731,402503733,382877672,224711918,278010222}
    typical=[q for i,q in objs.items() if i not in special]
    attached_levels(c,typical)
    for q in typical:regular(c,q)
    gate(c)
    cross_discipline(c)
    library(c)
    heritage(c,111,-1,'民主楼')
    heritage(c,265,21,'和平楼')
    office(c)
    shenghua(c,objs)
    teaching(c)
    lotus(c,data['water'][1])
    sports(c)
    campus_landscape(c)
    grade(c)
    mountain(c)
