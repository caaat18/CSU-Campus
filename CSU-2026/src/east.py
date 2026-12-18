"""Xiaoxiang east gate • a film insert in the 2026 scene, measured in metres.
Primary elevation and planted aprons, May 2025: zhaosheng.csu.edu.cn/xyfc/xxxq/6.htm (DJI_0115).
Side bays and cladding: bsh.csu.edu.cn/images/banner/weibiaoti-4.png and clj.csu.edu.cn/images/banner3.jpg.
The station, gateway and island share a local axis through the end of the library bridge.
These proportions are photographic estimates, the night lighting is an interpretation.
"""
import bpy
from pathlib import Path
from math import sin,cos,tau,pi,hypot,atan2,atan
from collections import defaultdict
import random
import numpy as np
import kit,materials,lamps,climate
G='20 东门 · 潇湘中路'
ORIGIN=(735.,153.)
AZ=atan2(57.,275.)
C,S=cos(AZ),sin(AZ)
R=random.Random(9308)
U=R.uniform
BASE=.192
def pt(x,y,z=0):
    return ORIGIN[0]+x*C-y*S,ORIGIN[1]+x*S+y*C,z+BASE
def uv(p):
    dx=p[0]-ORIGIN[0];dy=p[1]-ORIGIN[1]
    return dx*C+dy*S,dy*C-dx*S
def lamp(name,p,w,t=None,diam=.23,cone=0,area=0,rgb=lamps.WARM):
    o=lamps.fixture('东门 · '+name,pt(*p),w,rgb,diam,pt(*t) if t else None,cone,area,G)
    # Luminous glass and street heads stay visible in glossy rays, the broad
    # photographic bounce sources have no physical emitting rectangle on site.
    if area:
        o.visible_glossy=False
        o.data.specular_factor=0.
    return o
def finish_lights():
    for d in lamps.lights.values():
        if not d.name.startswith('东门 · '):continue
        d['夜景功率']=d.energy
        climate.expr(d,'energy',str(d.energy)+'*lamp',{'lamp':(bpy.data.objects['· 夜间调光'],'lamp')})
class Frame:
    def __init__(self,name,x=0.,y=0.,a=0.):
        self.b=kit.Batch(G,'东门 / '+name) if isinstance(name,str) else name.b
        self.x=x;self.y=y;self.a=a;self.c=cos(a);self.s=sin(a)
    def __call__(self,x,y,z=0):
        return self.x+x*self.c-y*self.s,self.y+x*self.s+y*self.c,z
    def point(self,p):return pt(*self(*p))
    def box(self,x,y,z,dx,dy,dz,m,a=0):
        self.b.box(*self.point((x,y,z)),dx,dy,dz,m,self.a+AZ+a)
    def beam(self,p,q,w,h,m):self.b.beam(self.point(p),self.point(q),w,h,m)
    def tube(self,p,q,r,m,n=12,r2=None):self.b.cyl(self.point(p),self.point(q),r,m,n,r2)
    def poly(self,pts,z0,z1,m):self.b.poly([self.point(p)[:2] for p in pts],z0+BASE,z1+BASE,m)
    def face(self,pts,m):self.b.face([self.point(p) for p in pts],m)
    def done(self):return self.b.finish()
def setup():
    # Reuse the packed concrete, paver, glass, weather and lighting shaders from the master.
    for m in bpy.data.materials:materials.cache.setdefault(m.name,m)
    def rock(name,col,rough=.57,metal=.0):
        q=materials.get(col)
        n=q.node_tree
        q.name=name
        p=next(j for j in n.nodes if j.type=='BSDF_PRINCIPLED')
        p.inputs['Roughness'].default_value=rough
        p.inputs['Metallic'].default_value=metal
        b=n.nodes.new('ShaderNodeNewGeometry');b.location=(-975,170)
        f=n.nodes.new('ShaderNodeTexNoise');f.location=(-748,200)
        f.inputs['Scale'].default_value=3.1;f.inputs['Detail'].default_value=5.5
        f.inputs['Roughness'].default_value=.72
        n.links.new(b.outputs['Position'],f.inputs['Vector'])
        r=n.nodes.new('ShaderNodeValToRGB');r.location=(-470,195)
        n.links.new(f.outputs['Fac'],r.inputs[0])
        for j,k in enumerate([.67,1.25]):
            a=r.color_ramp.elements[j];a.position=.24+.54*j
            a.color=[k*v for v in materials.c(col)[:3]]+[1.]
        n.links.new(r.outputs[0],p.inputs['Base Color'])
        d=n.nodes.new('ShaderNodeBump');d.location=(-211,-62)
        d.inputs['Strength'].default_value=.22;d.inputs['Distance'].default_value=.012
        n.links.new(f.outputs['Fac'],d.inputs['Height'])
        n.links.new(d.outputs['Normal'],p.inputs['Normal'])
    for i,k in enumerate(ASH):rock('东门 · 米黄花岗石 %02d'%(i+1),k,.43)
    rock('东门 · 凹缝',GROUT,.56)
    rock('东门 · 涂层钢',STL,.41,.58)
    rock('东门 · 黄铜',GILT,.39,.52)
    rock('东门 · 温灰石',PAVE,.45)
    rock('东门 · 磨光石',PAVE2,.39)
    rock('东门 · 玄色',INK,.47,.23)
    rock('东门 · 明板',SIGN,.37)
ASH=['#ccb587','#d0b887','#d3bd94','#c5aa7b','#c5b38d','#cbb286','#c1a97f']
GROUT='#7b6e58';STL='#22303c';GILT='#b38344';INK='#0b1018';SIGN='#d5d5d1'
PAVE='#9d9b96';PAVE2='#ada9a1'
def clear_entry():
    # Remove the old approximate east filler only in the open campus model.
    # The original .blend file on disk is never modified.
    o=bpy.data.objects.get('东门北侧 · 临江院楼')
    if o:o.hide_render=True;o.hide_viewport=True
    for tag in ('东门南侧 · 折角院落','东门接待与展示空间'):
        o=bpy.data.objects.get(tag)
        if not o:continue
        for v in o.data.vertices:
            x,y,z=v.co
            if '折角' in tag:v.co.y=76+.64*(y-76)
            elif x>625:v.co.y=99+.47*(y-100)
        o.data.update()
    for o in bpy.context.scene.objects:
        if o.type=='MESH' and len(o.modifiers) and o.modifiers[0].type=='NODES':
            if not o.name.startswith(('tree / ','bush / ','red / ','弯臂路灯','小轿车','旅行车','far / ','长沙 / ')):continue
            a=o.data.attributes.get('size')
            if a is None:continue
            changed=False
            for i,v in enumerate(o.data.vertices):
                u,t=uv(o.matrix_world@v.co)
                if (-56<u<110 and abs(t)<76) or (-281<u<-56 and abs(t)<13.8):
                    a.data[i].vector=(0,0,0);changed=True
            if changed:o.data.update()
        elif o.type=='LIGHT' and '路灯' in o.name:
            u,t=uv(o.location)
            if (-56<u<110 and abs(t)<76) or (-281<u<-56 and abs(t)<12.2):
                o.hide_render=True;o.hide_viewport=True
def panel(d,x,y,z,w,h,m,a=0):
    d.box(x,y,z,.054,w-.012,h-.012,m,a)
def pillar(d,width,height,depth=None,portal=False):
    depth=depth or width
    mid=-depth*.5
    d.box(mid,0,height/2,depth-.052,width-.052,height-.025,GROUT)
    for x,y,w,a in [(0,0,width,0),(-depth,0,width,pi),(mid,width*.5,depth,pi/2),(mid,-width*.5,depth,-pi/2)]:
        f=Frame(d,*d(x,y)[:2],d.a+a)
        n=6 if portal or w>3.26 else 5
        for j in range(10):
            gap=.13 if j==2 else .0
            for i in range(n):
                panel(f,0,w*((i+.5)/n-.5),height*(j+.5)/10+gap*.5,w/n,height/10-gap,R.choice(ASH))
        f.box(-.01,0,height*.2+.064,.038,w+.02,.13,'#8c795b')
        f.box(.018,0,.044,.048,w+.03,.083,GROUT)
        f.box(.028,0,height*.2+.144,.041,w+.08,.043,GILT)
    d.box(mid,0,height+.032,depth+.054,width+.054,.059,'wall')
    d.box(mid,0,height+.066,depth-.38,width-.38,.034,'roof')
def letter_mesh(d,x,y,z):
    # Use the alpha boundary of the original published wordmark as a vector extrusion.
    # The inscription is four separate, dimensioned sculptural letters rather than a billboard.
    src=Path(__file__).resolve().parents[1]/'assets'/'east'/'CSU-name.png'
    img=bpy.data.images.load(str(src),check_existing=True)
    w,h=img.size
    buf=np.empty(w*h*4,dtype=np.float32);img.pixels.foreach_get(buf)
    a=buf.reshape(h,w,4)[::-1,:,3]
    if not img.packed_file:img.pack()
    names='中南大学'
    for k,(x0,x1) in enumerate(((0,110),(110,274),(274,417),(417,553))):
        f=np.pad(a[:169,x0:x1],1)
        m=f>.5
        yy,xx=np.where(m)
        cx=(xx.min()+xx.max())*.5;cy=(yy.min()+yy.max())*.5
        pts=defaultdict(list)
        mask=m[:-1,:-1].astype(int)+m[:-1,1:]*2+m[1:,1:]*4+m[1:,:-1]*8
        for j,i in zip(*np.where((mask!=0)&(mask!=15))):
            corners=[(i,j),(i+1,j),(i+1,j+1),(i,j+1)]
            sect=[]
            for (l,r),(s,t) in zip(corners,corners[1:]+corners[:1]):
                if m[r,l]==m[t,s]:continue
                b=(.5-f[r,l])/(f[t,s]-f[r,l])
                sect.append((round(float(l+(s-l)*b),3),round(float(r+(t-r)*b),3)))
            for p,q in zip(sect[::2],sect[1::2]):
                if p!=q:pts[p].append(q);pts[q].append(p)
        cr=bpy.data.curves.new('校铭 · '+names[k],'CURVE')
        cr.dimensions='2D';cr.fill_mode='BOTH';cr.extrude=.023;cr.resolution_u=1
        cr.materials.append(materials.get(INK))
        while pts:
            p=next(iter(pts));loop=[]
            while p in pts:
                q=pts[p].pop();pts[q].remove(p)
                if not pts[p]:del pts[p]
                if q in pts and not pts[q]:del pts[q]
                loop.append(p);p=q
            if len(loop)<4:continue
            sp=cr.splines.new('POLY')
            sp.points.add(len(loop)-1)
            for j,(i,l) in enumerate(loop):sp.points[j].co=((i-cx)*.00833,(cy-l)*.00833,0,1)
            sp.use_cyclic_u=True
        o=kit.add('东门 / 王羲之碑体 · '+names[k],cr,G)
        o.location=d.point((x,y,z+(1.5-k)*1.19))
        o.rotation_euler=(pi/2,0,pi/2+d.a+AZ)
def entrance():
    s=Frame('双门厅 · 挂石与金属龙骨')
    for sign in (-1,1):
        d=Frame(s,0,17.3*sign)
        pillar(d,3.55,7.46,3.55,True)
        pillar(Frame(s,-8.69,sign*17.3),3.55,7.46,3.55,True)
        d.box(-6.12,0,6.73,5.19,3.45,1.47,GROUT)
        for k in (-1,1):
            f=Frame(s,-6.12,sign*17.3+k*1.775,k*pi/2)
            for i in range(8):
                for j in (8,9):panel(f,0,(i-3.5)*5.14/8,.746*(j+.5),5.14/8,.746,R.choice(ASH))
            f.box(-.245,0,3,.089,5.2,6.03,'glass3')
            for i in range(6):
                f.box(-.103,(i-2.5)*1.017,3,.149,.101,6,STL)
                f.box(-.019,(i-2.5)*1.017,3,.018,.04,5.96,'rail')
            for i in range(10):
                f.box(-.087,0,.12+i*.64,.087,5.13,.075,STL)
            f.box(-.035,0,.12,.176,5.12,.22,GROUT)
            for side in [-1,1]:
                f.box(-.02,.56*side,1.25,.12,.037,2.34,'steel')
                f.box(.08,.41*side,1.26,.049,.05,.54,'metal')
                f.box(.021,.41*side,1.47,.114,.04,.046,'metal')
                f.box(.021,.41*side,1.04,.114,.04,.046,'metal')
            for j in (1,3,5,7):f.box(-.175,0,.12+j*.64,.029,4.94,.041,'glow_rail')
            lamp('门厅 · 檐灯',f(.5,0,5.78),154,f(1.63,0,0),.26,97)
        d.box(-6.12,0,7.492,5.15,3.47,.06,'roof')
        for h in (-1,1):d.box(-6.12,h*1.70,7.52,5.15,.174,.094,'wall')
        if sign==1:
            d.box(.083,0,4.308,.122,1.342,4.994,'#807c73')
            d.box(.164,0,4.308,.065,1.294,4.943,SIGN)
            letter_mesh(d,.22,0,4.308)
        for k in (-1,1):
            d.box(1.93,k*.747,.064,.231,.29,.14,STL)
            d.box(1.93,k*.747,.141,.21,.25,.018,'glow_rail')
        lamp('石门 · 立面',d(3.04,.39,3.67),223 if sign>0 else 282,d(0,0,4.12),3.18,area=2.66,rgb=lamps.NEUTRAL)
        lamp('石门 · 檐口',d(1.85,0,.185),122,d(-.59,0,6.26),.32,62,rgb=lamps.AMBER)
    s.done()
def curve(v):return .00283*(v*v-17.3**2)
def colonnade():
    h=Frame('弧形柱阵与镂空墙')
    for side in (-1,1):
        for i in range(1,6):
            v=side*(17.3+10.8*i);u=curve(v)
            a=-atan(v*.00566)
            f=Frame(h,u,v,a)
            pillar(f,3.04,7.23)
            f.box(1.6,0,.165,.37,.36,.085,'rail')
            f.box(1.6,0,.227,.311,.31,.071,'glow_rail')
            lamp('灯洗石柱',f(2.32,0,.33),328,f(-.48,0,5.4),.55,68,rgb=lamps.AMBER)
            lamp('影墙补光',f(3.,0,3.1),127,f(0,0,4.8),1.12,area=1.94)
        for j in range(21):
            # Angular, pierced rhythm between the solid shafts, some open, some solid.
            v=side*(19.4+3.05*j);u=curve(v)-6.21
            d=Frame(h,u,v,-atan(.00566*v))
            m=R.choice(['#c39b61','#c5a264','#caab74'])
            d.beam((0,-.74*side,0),(0,.21*side,2.5),.8,.33,m)
            if j%2:
                d.beam((0,1.42*side,0),(0,.77*side,2.51),.4,.39,m)
                d.box(0,.52*side,2.5,.34,1.27,.158,m)
            else:
                d.box(0,.81*side,2.41,.38,1.98,.22,m)
                d.beam((0,.94*side,.15),(0,1.74*side,2.47),.42,.25,m)
                for k in range(3):
                    d.beam((0,1.1*side,.29+.154*k),(0,(.17-.09*k)*side,.91),.39,.395,m)
            d.box(0,0,.078,1.61,3.42,.154,'stone')
            if j%3==0:lamp('纹饰反光',d(1.06,1,.51),76,d(-1,1,2.2),.22,103)
        for k in range(31):
            v=side*(16.7+2*k)
            f=Frame(h,curve(v)-8,v,-atan(.00566*v))
            for z in (.33,1.68):f.box(0,0,z,.045,2.22,.038,'rail')
            for j in range(14):f.box(0,(j-6.5)*.149,.96,.022,.022,1.51,'rail')
            f.box(0,1.035,.98,.063,.07,1.78,'dark')
    h.done()
def ribbon(d,ab,depth,width,z,h,k):
    # stone coping along a sequence of measured landings
    for p,q in zip(ab,ab[1:]):d.beam((*p,z+h*.5),(*q,z+h*.5),width,h,k)
def line(d,ps,w,z,m):
    for x,y in zip(ps,ps[1:]):d.beam((*x,z),(*y,z),w,.016,m)
def arc(d,cx,cy,rx,ry,start,end,w,z,m,n=36):
    pts=[(cx+rx*cos(start+i*(end-start)/n),cy+ry*sin(start+i*(end-start)/n)) for i in range(n+1)]
    line(d,pts,w,z,m)
def base():
    b=Frame('主入口 · 通行中轴与落客庭')
    b.box(-162.55,0,-.11,236.,15.4,.213,PAVE)
    b.box(-38.2,0,-.113,33.52,68.,.21,'paving')
    for j in range(140):
        k=j*1.67-278.8
        b.box(k,0,.001,.015,15.3,.011,'stone')
    for s in (-1,1):
        for v in (1.81,3.62,5.43,7.24):
            b.box(-162.,s*v,.001,235.44,.029 if v<7 else .24,.018,'stone')
        b.box(-163.25,s*12.,-.127,176,7.11,.183,'asphalt')
        b.box(-162.47,s*14.93,-.029,174.8,.139,.011,'mark')
        b.box(-163.25,s*7.925,.017,177.5,.59,.116,'concrete')
        for j in range(22):b.box(-246+j*8,s*11.95,-.03,3.15,.119,.016,'mark')
        for v in (8.33,15.77):
            b.box(-142.,s*v,.021,220.,.27,.123,'stone')
            b.box(-141.8,s*v,.1,220.,.19,.036,'wall')
    # Library bridge connection, forecourt and transverse lanes.
    b.box(-19.6,0,-.101,11.8,142.,.192,'asphalt')
    for i in range(-8,9):
        for sg in (-1,1):
            b.box(-19.6+sg*2.7,i*.81,.012,3.31,.376,.022,'mark')
            b.box(-11.06,sg*24.80+i*.82,.018,4.7,.311,.021,'mark',pi/2)
    for i in range(-5,6):
        b.tube((-26.51,i*1.87,.16),(-26.51,i*1.87,.77),.114,'steel',12)
        for h in (.34,.57,.71):b.tube((-26.51,i*1.87,h-.023),(-26.51,i*1.87,h+.023),.117,'yellow')
        b.tube((-26.51,i*1.87,.774),(-26.51,i*1.87,.806),.118,'glow_walk')
    b.box(10.96,0,-.11,49.75,21.77,.225,'asphalt')
    for sg in (-1,1):
        b.box(10.84,sg*10.12,.016,49.58,.139,.017,'yellow')
        for j in range(8):b.box(j*6.02-11,sg*5.85,.017,3.156,.134,.017,'mark')
        for j in [-9.65,33.85]:
            for y in (3.9,7.95):
                x=j;u=x-sg*1.;v=y*sg
                b.box(x,v,.024,1.953,.191,.016,'mark')
                b.poly([(u-.79*sg,v),(u,v+.436),(u+.044*sg,v-.436)],.012,.03,'mark')
        b.box(11.5,sg*11.0,.031,50.5,.29,.157,'stone')
        b.box(10.6,sg*11,.119,48.9,.27,.021,'wall')
        b.box(-47.,sg*11.3,-.091,48.,6.97,.144,'asphalt')
        b.box(-43.1,sg*8.1,.028,35.29,.23,.066,'stone')
        b.box(-43.1,sg*14.8,.028,35.29,.23,.066,'stone')
        for j in range(6):b.box(-65+j*6.,sg*11.37,.009,3.1,.107,.016,'mark')
        # Planting beds offset from the tiled pavement. All insets share the outer pillar line.
        for j in range(5):
            v=sg*(22.7+10.8*j)
            pts=[(curve(v+i*sg)-4.14,v+i*sg) for i in (-3.88,-2,0,2,3.88)]
            pts+=[(curve(v+i*sg)+6.4,v+i*sg) for i in (3.88,2,0,-2,-3.88)]
            b.poly(pts,.035,.142,'grass')
            ribbon(b,pts+[pts[0]],0,.195,.046,.158,'wall')
            for i in range(3):
                yy=v+(i-1)*2.4*sg
                xx=curve(yy)+3.7+U(-1.18,.7)
                b.tube((xx,yy,.14),(xx,yy,1.02),.064,'bark',8,.04)
                plant('bush',xx,yy,.84,.73,1.18)
            if j%2:
                b.box(curve(v)+6.18,v,.48,.278,.278,.88,'rail')
                b.box(curve(v)+6.18,v,.786,.303,.303,.234,'glow_walk')
                b.box(curve(v)+6.18,v,.952,.329,.329,.106,'rail')
                lamp('花园', (curve(v)+6.,v,1.07),44,diam=.23)
    b.done()
    e=Frame('外场路面 · 横向铺装与弧线收边')
    for sg in (-1,1):
        # Surface follows the perspective-fitted pillar ellipse.
        for j in range(69):
            v=sg*(10.88+j*.98);w=v+sg*.98
            for a,f,n,m in [(-14.,6.65,14,PAVE2),(6.65,18.92,10,PAVE),(18.92,28.16,8,PAVE2),(28.16,40.,9,PAVE)]:
                for i in range(n):
                    def corner(t,q):
                        k=(i+t)/n;d=a*(1-k)+f*k
                        return (d+curve(q)*min(1.,max(0.,(d+14)/18)),q,.019)
                    ps=[corner(.007,v+.007*sg),corner(.992,v+.007*sg),corner(.992,w-.007*sg),corner(.007,w-.007*sg)]
                    e.face(ps if sg>0 else ps[::-1],m if R.random()>.095 else 'concrete')
        e.box(18.58,46.85*sg,-.083,65.58,71.06,.179,'stone')
        # Long curved parterres each side, burgundy clipped forms and clipped lime border.
        for a,f,y0,y1,mat in [(18.67,29.13,13,59,'grass'),(1.55,15.32,11.2,15.7,'hedge')]:
            pts=[(a+curve(v),sg*v) for v in range(y0,int(y1)+1)] if type(y0)==int else [(a,sg*y0),(a,sg*y1)]
            pts+=[(f+curve(v),sg*v) for v in range(int(y1),y0-1,-1)] if type(y0)==int else [(f,sg*y1),(f,sg*y0)]
            e.poly(pts,.024,.165,mat)
            ribbon(e,pts+[pts[0]],0,.235,.032,.183,'stone')
            ribbon(e,pts+[pts[0]],0,.256,.205,.066,'trim')
        for k in range(88):
            v=sg*(14.+k*.5);u=curve(v)+23.51+2.62*sin(k*.173)
            plant('redhedge',u,v,.164,.82,2.9,.81)
            if k%11<6:
                plant('redhedge',u-sg*1.25,v,.159,.83,1.54,.78)
        for j in range(21):
            for side in (-1,1):plant('redhedge' if side>0 else 'bush',2.12+.624*j,sg*(13.49+side),.164,.55,1.95,.6)
        for j in range(6):plant('bush',3.13+2.1*j,sg*13.41,.216,1.08,1.29,1.11)
        for j in range(3):
            u=4.26+4.63*j
            lamp('花坛埋灯',(u,sg*14.42,.84),39,(u,sg*12.42,.51),.23,89,rgb=lamps.AMBER)
    e.done()
    f=Frame('潇湘中路 · 沿江车道与白色护栏')
    f.box(53.1,0,-.135,37.07,254,.26,'asphalt')
    for sg in (-1,1):
        f.box(48.85,sg*67.,.023,.111,101.3,.012,'mark')
        for j in range(13):
            for i in range(4):
                f.box(52.44+4.04*i,sg*(3.52+j*8.72),.015,.14,4.73,.012,'mark' if i!=2 else 'yellow')
        for j in range(31):
            v=sg*(13.42+2.52*j);a=-atan(.0039*v)
            b=Frame(f,35.13+v*v*.00196,v,a)
            for i in (0,1):
                b.box(.0,0,.281+.802*i,.076,2.63,.065,'ivory')
                b.box(.0,1.26*(1-i*2),.6,.106,.101,1.19,'ivory')
            for i in range(-6,7):
                b.box(0,i*.181,.68,.032,.033,.831,'white')
            b.box(0,1.26,.067,.53,.234,.134,'dark')
            b.box(.07,1.26,.8,.038,.069,.196,'yellow')
        for j in range(5):
            for v in (-1,1):
                f.box(32.11-j*.42,sg*(10.98+v*.078),.82,.139,.105,1.4,'ivory')
                f.beam((31.69-j*.42,sg*(10.98+v*.078),.221),(32.11-j*.42,sg*(10.98+v*.078),1.45),.05,.045,'yellow')
                f.beam((31.69-j*.42,sg*(10.98+v*.078),1.45),(32.11-j*.42,sg*(10.98+v*.078),.221),.05,.045,'yellow')
        # A few kerbside cars, tied to the same wheelbase as the rest of the campus.
        if sg<0:
            for j in range(3):park(38.52+j*.74,sg*(18.82+7.6*j),.006,pi/2-.079)
        for j in range(2):park(-4.87+j*12.7,sg*(3.92+3.87*j),.007,pi if sg>0 else 0)
    f.done()
def median():
    d=Frame('绿岛 · 门岗与道闸')
    pts=[(29.88+1.75*cos(t*pi/16),1.75*sin(t*pi/16)) for t in range(-8,9)]
    pts+=[(-6.98-1.75*cos(t*pi/16),-1.75*sin(t*pi/16)) for t in range(-8,9)]
    d.poly(pts,.005,.218,'concrete');ribbon(d,pts+[pts[0]],0,.163,.054,.189,'ivory')
    for j in range(12):
        t=j*pi/12-pi/2
        d.beam((29.83+1.53*cos(t),1.53*sin(t),.238),(29.83+1.53*cos(t+pi/12),1.53*sin(t+pi/12),.238),.369,.022,'yellow' if j%2 else INK)
    d.box(6.6,0,.23,29.32,3.29,.04,'hedge')
    for i in range(42):
        for k in (-1,0,1):plant('redhedge' if k==0 else 'bush',-7.74+i*.68,k*.969,.255,.76 if k else .89,.945,1.12)
    for k in range(4):plant('bush',-4.64+6.26*k,0,.602,1.027,1.56)
    d.box(26.5,0,1.803,4.96,2.457,3.175,'wall')
    d.box(26.5,0,.49,5.05,2.516,.551,'stone')
    for sg in (-1,1):
        d.box(26.5,sg*1.238,1.92,4.71,.06,1.98,'glass')
        d.box(26.5+sg*2.48,0,1.92,.07,1.97,1.99,'glass')
        d.box(26.5,sg*1.274,2.649,4.68,.015,.334,'lit_kiosk')
        d.box(26.5+sg*2.518,0,2.649,.02,1.96,.334,'lit_kiosk')
        for dv in (-.99,-.49,0,.49,.99):
            d.box(26.5+sg*2.522,dv,1.906,.05,.038,2.03,STL)
        for du in range(-4,5):
            d.box(26.5+du*.58,sg*1.28,1.92,.054,.081,2.14,STL)
        for z in (.984,2.46,2.871):
            d.box(26.5,sg*1.289,z,4.82,.076,.07,STL)
            d.box(26.5+sg*2.529,0,z,.067,2.034,.07,STL)
        for dy in (-1.148,1.148):d.box(26.5+2.39*sg,dy,1.84,.292,.317,3.173,'ivory')
        d.box(26.52,sg*1.308,.914,4.92,.255,.077,'stone')
        d.box(26.5,sg*1.305,3.329,5.28,.109,.08,'glow_walk')
        d.box(26.5+sg*2.595,0,3.332,.089,2.72,.082,'glow_walk')
        lamp('门岗',(26.1,sg*1.84,3.24),74)
    d.box(26.52,0,3.534,5.52,3.1,.346,PAVE2)
    d.box(26.52,0,3.727,5.72,3.23,.12,'#536775')
    for i in range(18):d.box(26.52,-1.535+.181*i,3.813,5.75,.059,.059,'#6989a1')
    d.tube((30.28,0,.235),(30.28,0,3.68),.043,'steel')
    d.box(30.28,0,2.08,.091,.821,1.561,STL)
    d.box(30.34,0,2.08,.041,.78,1.515,'#2663a0')
    for dd in (-.291,.291):
        d.box(30.371,dd,2.09,.013,.021,1.236,'white')
    # White direction arrow and the two-character entrance pictogram.
    d.box(30.374,0,2.45,.016,.056,.353,'white')
    for k in (-1,1):
        d.beam((30.374,0,2.634),(30.374,k*.151,2.461),.022,.058,'white')
        d.box(30.374,.118*k,1.721,.016,.036,.247,'white')
        d.box(30.374,0,1.721+k*.109,.016,.245,.032,'white')
    d.beam((30.374,.064,2.16),(30.374,-.048,2.07),.022,.041,'white')
    d.beam((30.374,.064,2.16),(30.374,-.092,1.91),.022,.038,'white')
    d.beam((30.374,.007,2.072),(30.374,.139,1.91),.022,.041,'white')
    for sign in (1,-1):
        for j in range(2):
            x=26.44+3.68*j-.18*sign
            y=sign*(1.972+j*4.16)
            d.box(x,y,.614,.513,.45,1.224,'yellow')
            d.box(x,y,1.02,.538,.48,.43,'dark')
            d.box(x,y,.068,.701,.628,.121,'steel')
            d.box(x+.288,y,1.091,.055,.217,.121,'glow_walk')
            d.box(x-.43,y,1.783,.21,.195,.15,'dark')
            d.tube((x-.44,y,.081),(x-.44,y,1.729),.029,'steel')
            d.tube((x-.29,y,1.8),(x-.323,y,1.8),.05,'glass3')
            for k in range(13):
                # Keep one inbound and one outbound lane open, as in the commission.
                def bar(l):return (x,y+sign*(.155+l*(.378 if j==0 else .994)),1.018+(.926 if j==0 else .078)*l)
                d.beam(bar(k*.285),bar((k+1)*.285),.088,.094,'yellow' if k%2 else 'shadow')
            for k in range(10):
                d.box(x-.723,sign*(2.416+j*4.14+k*.328),.047,.382,.31,.072,'yellow' if k%2 else 'dark')
    d.done()
def prototypes():
    global bank,stock
    bank=defaultdict(list);stock=defaultdict(list)
    for o in list(bpy.context.scene.objects):
        if o.type!='MESH' or not o.modifiers or o.modifiers[0].type!='NODES':continue
        if not o.name.startswith(('tree / ','bush / ','red / ','小轿车','旅行车','自行车')):continue
        key=o.name.split(' / ')[0] if '/' in o.name else 'car' if o.name.startswith(('小轿车','旅行车')) else 'bike'
        if o.users_collection[0].name.startswith('09A'):key='hi_'+key
        n=next((n for n in o.modifiers[0].node_group.nodes if n.type=='OBJECT_INFO'),None)
        if n:
            v=n.inputs['Object'].default_value
            if v:bank[key].append(v.data)
    for i,src in enumerate(bank['bush'][:2]):
        m=src.copy();m.name='红花檵木 · '+str(i+1)
        for j,v in enumerate(m.materials):
            if v.name.startswith('leaf'):
                m.materials[j]=materials.get(['#4d2931','#683438','#662432','#782339','#90424a','#5b3924'][j%6])
        bank['redhedge'].append(m)
def plant(kind,x,y,z,h,w=1.,l=None):
    if not bank[kind]:kind=kind.removeprefix('hi_')
    if not bank[kind]:return
    me=R.choice(bank[kind])
    a=U(0,tau) if l is None else AZ+U(-.113,.113)
    stock[me].append((pt(x,y,z),(.031*U(-1,1),.031*U(-1,1),a),(h*w,(l or w)*h,h)))
def park(x,y,z,a):
    if not bank['car']:return
    me=R.choice(bank['car'])
    stock[me].append((pt(x,y,z),(0,0,AZ+a+U(-.028,.028)),(1,1,1)))
def landscape():
    for sg in (-1,1):
        for j in range(30):
            u=-48.-j*6.59
            if -118<u<-71 and sg<0:continue
            plant('hi_tree' if j<12 else 'tree',u,sg*10.143+U(-.56,.49),-.18,U(5.3,8.22))
            if j%3!=2:
                plant('bush',u-1.4,sg*9.966+U(-.31,.38),-.05,U(1.88,2.49),1.12)
            plant('tree',u+2,sg*18.7+U(-1.3,1.2),-.14,U(6.61,10.15))
        for i in range(51):
            y=sg*U(18.56,73.18);u=U(-54.,-28.61)
            if -23.1 < u < -15.:continue
            plant('hi_tree' if i%5==1 else 'tree',u,y,-.176,U(3.28,10.3))
        for j in range(22):
            y=sg*(20.42+2.52*j)
            plant('bush',curve(y)-10.1,y,.017,U(2.24,3.45),1.28)
            if j%3==0:plant('hi_tree',curve(y)-10.81,y,0.,U(5.35,9.48))
        for j in range(27):
            u=U(-16,52.41);v=sg*U(76.,83.)
            plant('tree' if j%2 else 'hi_tree',u,v,.01,U(5.6,9.2))
        for j in range(2):
            plant('hi_tree',-8.95+j*2.,sg*(21.32+j*1.6),0,U(8.55,10.11))
        for j in range(10):
            u=-36.95+2.44*j
            if -27<u<-15:continue
            plant('hi_tree',u,sg*14.69,-.15,U(5.,6.97))
        for j in range(36):
            y=sg*(16.4+j*1.714)
            plant('bush',curve(y)-8.24,y,.008,U(1.12,1.73),1.43)
    for j in range(53):plant('tree',U(-256.,-78.),U(26.4,61.5),-.139,U(5.72,11.2))
    # Existing species meshes remain instances; the insert does not duplicate their leaf geometry.
    for me,pts in stock.items():
        ext=any(uv(x[0])[0]>33.3 for x in pts)
        kit.instances(G,('外场路面 / ' if ext else '东门 / ')+me.name,me,pts)
def standards():
    d=Frame('门区灯具 · 沿街与中轴')
    def pole(x,y,h,a=0):
        f=Frame(d,x,y,a)
        f.tube((0,0,.006),(0,0,.431),.142,'rail',12,.119)
        f.tube((0,0,.431),(0,0,h),.102,'white',12,.063)
        for sg in (-1,1):
            f.tube((0,0,h-.83),(0,sg*1.123,h-.053),.052,'white',10,.036)
            f.box(0,sg*1.35,h-.02,.28,.735,.095,'steel')
            f.box(0,sg*1.35,h-.083,.216,.65,.045,'glow_street')
        lamp('人行道',f(0,0,h-.3),1150,f(0,0,.02),.28,141)
    for s in (-1,1):
        for u,t in ((6.4,11.7),(-9.7,11.96),(-33.47,8.28)):pole(u,s*t,7.63)
        for j in range(8):pole(-58.-26.4*j,s*8.26,7.29)
        for j in range(3):
            v=s*(27.0+12.7*j)
            u=curve(v)+12.61
            d.box(u,v,.393,.331,.31,.793,'rail')
            d.box(u,v,.664,.315,.333,.214,'glow_walk')
            d.box(u,v,.811,.357,.381,.085,'dark')
            lamp('步行广场',(u,v,.981),61)
        for j in range(5):
            v=s*(15.66+10.48*j)
            u=curve(v)+17.98
            lamp('园景',(u,v,1.11),93,(u+8.21,v,.33),.65,134)
    d.done()
def approach_details():
    d=Frame('外场路面 · 入口与灯影')
    # Spill of luminaires along Xiaoxiang Road. Fixtures stay beyond the frame edges.
    for sg in (-1,1):
        for j in range(3):
            v=(17.+j*17.)*sg
            u=curve(v)
            lamp('路侧',(u+36.2,v,9.81),512,(u+37.7,v,0),4.65,area=6.82,rgb=lamps.NEUTRAL)
            lamp('花境',(u+27.42,v,4.94),168,(u+22.74,v,.34),3.62,area=4.11,rgb=lamps.AMBER)
        for j in range(2):
            x=-4.87+j*12.7
            y=sg*(3.92+3.87*j)
            for r in (-1,1):
                if sg<0:
                    d.box(x+2.24,y+r*.58,.668,.04,.311,.084,'glow_car')
                else:
                    d.box(x+2.28,y+r*.57,.741,.042,.291,.11,'glow_tail')
            if sg<0:lamp('行车',(x+2.46,y,.641),47,(x+9.3,y,.01),.124,64,rgb=lamps.COOL)
        # Flush marker lights along the curb of the retaining wall.
        for j in range(11):
            y=sg*(14.57+j*4.)
            x=curve(y)+29.27
            d.box(x,y,.211,.115,.143,.048,'glow_walk')
    d.done()
    from detail import person
    s=Frame('校园生活 · 骑行与同行')
    for u,v,a in [(-43.,3.8,.13),(-42.41,2.73,-.08),(-84.,-2.86,3.24),(-97.,-3.37,3.27),(-121.,2.08,-.17),(-122.3,1.23,.13),(-153.7,-3.41,2.99),(-184.1,2.22,.33),(-195.6,-3.2,.15),(-223.41,3.2,2.91),(-245.1,-2.45,2.83),(-244.6,-3.47,3.02),(8.46,19.64,2.79),(7.63,20.43,2.95),(15.21,-26.57,.43),(16.3,-25.66,.54),(-18.97,22.17,-1.62)]:
        person(s.b,pt(u,v,.024 if u>0 else .012),a+AZ)
    for j in range(5):
        if bank['bike']:
            me=R.choice(bank['bike'])
            stock[me].append((pt(-31.18-j*.936,15.62,.03),(0,0,AZ+1.26+U(-.14,.12)),(1,1,1)))
    o=s.done()
    o.data.polygons.foreach_set('use_smooth',np.ones(len(o.data.polygons),dtype=bool))
def build():
    if bpy.data.objects.get('东门 / 双门厅 · 挂石与金属龙骨'):return
    R.seed(9308)
    setup();prototypes();clear_entry()
    entrance();colonnade();median();base();standards();approach_details();landscape();finish_lights()
    bpy.context.view_layer.update()
    print('XIAOXIANG EAST',len(bpy.data.collections[G].objects),'objects,',sum(len(q) for q in stock.values()),'instances',flush=True)
