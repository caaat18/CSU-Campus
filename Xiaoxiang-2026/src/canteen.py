"""Canteen 1, in service. Coordinates in metres, with north at +Y.
Five occupied levels and a technical plinth under the site grade.
The floor plates, access and shutters are editable by facade, as are the lamps.
"""
from math import atan2,ceil,cos,hypot,pi,radians,sin,tau
from pathlib import Path
from random import Random
import bpy
import shapely as sh
from mathutils import Vector
import materials
from kit import Batch,add,tree,trees
import terrain as t

CX,CY=-138.,-20.5
G='14 一食堂 · 综合餐饮大楼'
L='14A 一食堂 · 室内与洗墙照明'
F=(.47,5.19,9.85,14.36,18.87,23.10)
STONE=('白砂石A','白砂石B','白砂石C','白砂石D')
M='炭灰铝框'
P='幕墙釉背板'
U='clear_dining'
K='营业吊灯'
R=Random(27811)
materials.PALETTE.update({
    '白砂石A':'e1dbd0','白砂石B':'dcd7ce','白砂石C':'e4dfd5','白砂石D':'e6e0d6',
    '瓷缝':'766f65','炭灰铝框':'30383d','幕墙釉背板':'354853','深锌灰':'23292a',
    '暖色木饰':'946443','细木条':'b48d5c','发丝钢':'979e9b','混凝土芯':'d3cabc',
    '分区黄管':'da9129','管箍':'a26421','止步带':'b69c65','餐桌':'d6b189',
    '软椅':'856854','砖红织物':'b42b2e','金墨':'f5cb70','顶层蓝玻':'325267',
    'glow_dining':'ffdd9c','lit_dining':'ffddab','lit_kiosk':'ffd28b',
    'clear_dining':'416474','clear_stair':'30526b','pane_dining':'3d5969',
    '营业吊灯':'ffebc6','营业筒灯':'fffcf7','天光帘':'637f92','帘背':'4b657c',
    '蓝玻透光':'567187','门廊壁灯':'fff3d3','石缝木色':'805838',
    '亮灰砖':'c4bcb2','暖灰砖':'b6afa6','褐灰砖':'9c948a','冷灰砖':'b3aeaa'})

def footprint():
    return sh.union_all([sh.box(CX-27,CY-30,CX+27,CY+30),
        sh.box(CX+27,CY-11,CX+28.2,CY-4),
        sh.box(CX-27.3,CY-30.8,CX+26.5,CY-27.8)])

def put(b):
    o=b.finish()
    if o:o.parent=origin
    return o

def lamp(name,loc,watts,colour=(1.,.715,.394),area=0,target=None):
    d=bpy.data.lights.new('一食堂 · '+name,'AREA' if area else 'POINT')
    d.energy=watts;d.color=colour
    # Leave a small amount of local light under the deep entrance during the day.
    if name in ('架空层筒灯','北侧餐厅','湖畔餐厅','扶梯地灯','门厅导视'):
        d['营业基光']=round(watts*(.64 if name in ('架空层筒灯','门厅导视') else .21),2)
    if area:
        d.shape='DISK';d.size=area
        if hasattr(d,'spread') and target:d.spread=radians(60)
    else:d.shadow_soft_size=.18
    o=add('餐饮楼 · '+name,d,L);o.parent=origin
    o.location=loc
    if target:o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return o

def light_surfaces():
    """LED lens, backlit fabric and shaded glazing. Native drivers stay in the saved file."""
    import climate
    for name,rgb,expr in [
        ('营业吊灯',(1.,.77,.465),'12.5*lamp+1.15*day'),
        ('营业筒灯',(1.,.887,.735),'13.8*lamp+3.3*day'),
        ('天光帘',(.38,.648,.89),'.176*day+.053*lamp'),
        ('帘背',(.362,.577,.75),'.131*day+.036*lamp'),
        ('蓝玻透光',(.235,.528,.956),'.128*day+.16*lamp'),
        ('门廊壁灯',(1.,.688,.445),'1.97*lamp+.42*day')]:
        mat=materials.get(name)
        p=next(n for n in mat.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        p.inputs['Emission Color'].default_value=(*rgb,1.)
        if climate.S:
            climate.use(p.inputs['Emission Strength'],'default_value',expr)
        else:p.inputs['Emission Strength'].default_value=.19
    for k,power,tint in [('clear_stair','.126*day+.021*lamp',(.22,.56,.88)),
                          ('clear_dining','.047*day+.008*lamp',(.32,.63,.83))]:
        p=next(n for n in materials.get(k).node_tree.nodes if n.type=='BSDF_PRINCIPLED')
        p.inputs['Emission Color'].default_value=(*tint,1.)
        if climate.S:climate.use(p.inputs['Emission Strength'],'default_value',power)

def block(b,x0,y0,x1,y1,z0,z1,m):
    b.box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,m)

def stone(b,x0,y0,x1,y1,z0,z1,faces='sn',pitch=1.03,rise=.565):
    """Thin joint returns on the inclined views use real panel edges."""
    block(b,x0,y0,x1,y1,z0,z1,'瓷缝')
    nz=max(1,round((z1-z0)/rise));dh=(z1-z0)/nz
    for f in faces:
        h=f in 'sn'
        a0,a1=(x0,x1) if h else (y0,y1)
        n=max(1,round((a1-a0)/pitch))
        da=(a1-a0)/n
        plane={'s':y0-.009,'n':y1+.009,'w':x0-.009,'e':x1+.009}[f]
        for j in range(nz):
            for i in range(n):
                u=a0+(i+.5)*da
                z=z0+(j+.5)*dh
                m=R.choice(STONE)
                if h:b.box(u,plane,z,da-.014,.025,dh-.013,m)
                else:b.box(plane,u,z,.025,da-.014,dh-.013,m)
    b.box((x0+x1)/2,(y0+y1)/2,z1,x1-x0,y1-y0,.015,STONE[0])
    b.box((x0+x1)/2,(y0+y1)/2,z0,x1-x0,y1-y0,.015,STONE[1])

def guard(b,a,d,z,height=1.06,slats=False,glass=True):
    x,y=a;xx,yy=d
    rate=hypot(xx-x,yy-y)
    if rate<.05:return
    def v(u,h):return x+(xx-x)*u,y+(yy-y)*u,z+h
    b.beam(v(0,height),v(1,height),.06,.054,M)
    b.beam(v(0,.07),v(1,.07),.05,.08,M)
    n=max(1,round(rate/(.138 if slats else 1.46)))
    for i in range(n+1):
        w=.034 if not slats or i%9==0 else .018
        b.beam(v(i/n,0),v(i/n,height),w,w,'rail' if slats else M)
        if glass and i:
            u=1/n
            b.face([v((i-.985)*u,.09),v((i-.015)*u,.09),v((i-.015)*u,height-.025),v((i-.985)*u,height-.025)],'clear_stair')

def curtain(b,x0,x1,y,sg,lo,hi,n,smoked=False,transom=False):
    """Single skin so reflected sky can coexist with the occupied interior."""
    w=(x1-x0)/n
    for i in range(n+1):
        x=x0+i*w
        b.box(x,y,(hi+lo)/2,.068,.135,hi-lo,M)
        if i==n:break
        for j in range(len(F)-1):
            z=max(lo,F[j]);e=min(hi,F[j+1])
            if e-z<1.1:continue
            dark=smoked or j==4
            m='clear_stair' if dark else U
            cuts=(z,z+1.09,e-.95,e-.29,e)
            for k,(a,d) in enumerate(zip(cuts,cuts[1:])):
                pane=P if k==3 else m
                ox=.18*sg if (i,j,k) in ((3,3,1),(9,4,1),(18,2,1),(22,3,1),(17,4,1),(25,2,1)) else 0
                # Sporadic awning lights. Edges are framed, the hinge stays fixed.
                ps=[(x+.019,y+ox,a),(x+w-.019,y+ox,a),(x+w-.019,y,d),(x+.019,y,d)]
                b.face(ps if sg==-1 else list(reversed(ps)),pane)
                if ox:
                    b.beam(ps[0],ps[1],.055,.05,M)
                    b.beam(ps[1],ps[2],.05,.04,M)
                    b.beam(ps[3],ps[0],.05,.04,M)
                if k in (0,2) or transom:
                    b.box(x+w/2,y+sg*.022,d,w,.127,.05 if k!=2 else .08,M)
            if (i+3*j)%17==2:
                for k in range(4):
                    b.box(x+w*.5,y+sg*.063,e-.425+.047*k,w-.08,.039,.033,'深锌灰')
    for j,z in enumerate(F):
        if lo<=z<=hi:b.box((x0+x1)/2,y+sg*.018,z,x1-x0,.172,.115,M)

def frame():
    b=Batch(G,'01 · 基座、楼板、挑空与柱网')
    # The basement is represented by its closed envelope below grade.
    block(b,-26.6,-29.6,26.6,29.55,-3.68,.2,'concrete')
    for j,z in enumerate(F):
        south=-28.92 if j<2 else -29.10
        front=21.5 if j<2 else 29.54
        end=26.58
        # Rectangular central light well, tiled parapet on the roof.
        m='混凝土芯' if j!=5 else 'gravel'
        if j==0:block(b,-26.7,-29,26.7,29.6,.19,z,'tile')
        else:
            for x0,y0,x1,y1 in [(-end,south,end,-5.5),(-end,-5.5,-8,7),(6,-5.5,end,7),(-end,7,end,front)]:
                block(b,x0,y0,x1,y1,z-.33,z,m)
            if j==1:block(b,-end,front,-11,29.66,z-.33,z,m)
            for yy in (-5.5,7):guard(b,(-8,yy),(6,yy),z,1.,False,j!=5)
            for xx in (-8,6):guard(b,(xx,-5.5),(xx,7),z,1.,False,j!=5)
        if j==5:continue
        for x in (-24,-16,-8,0,8,16,24):
            for y in (-25.3,-17.2,-9.3,-1,7.,15.,20.4):
                if -8<x<6 and -5.5<y<7:continue
                block(b,x-.295,y-.295,x+.295,y+.295,z,F[j+1]-.31,'ivory')
                b.box(x,y,z+.13,.63,.63,.25,'stone')
        # Downstand beams above the glazed facades.
        for y in (-25.3,-17.2,15.,20.4):b.box(0,y,F[j+1]-.51,53,.55,.43,'混凝土芯')
        for x in (-24,-16,-8,8,16,24):b.box(x,-2.5,F[j+1]-.515,.55,50,.40,'混凝土芯')
    # Kitchen and service runs at the core provide depth behind the glazed gallery.
    block(b,-23.8,-12.3,23.5,-10.2,.47,22.74,'wall')
    block(b,-23.8,11.,23.5,13.65,.47,22.74,'wall')
    for x in (-16,14):block(b,x-1.5,-10.2,x+1.5,11.,.47,22.74,'wall')
    for x in (-24,22):block(b,x-.35,-25.35,x+.35,-10,.47,22.76,'ivory')
    put(b)

def lake():
    b=Batch(G,'02 · 临水幕墙、石框、两层露台')
    # 36 bays, split through the upper gallery where the west terrace returns.
    curtain(b,-26.32,21.12,-28.93,-1,.47,F[2],36)
    curtain(b,-26.32,-8.94,-28.93,-1,F[2],F[5],13)
    curtain(b,-8.94,21.12,-29.18,-1,F[2],F[5],23)
    stone(b,-27,-30,27,-28.61,22.37,23.90,'swe')
    stone(b,-27,-30,-26.18,-27.81,13.53,22.37,'swe')
    stone(b,21.12,-30,27,-28.67,9.78,22.37,'swe')
    # Granite terrace fronts with dark drip reveals.
    for x0,x1,y,z in [(-27.3,26.5,-30.75,F[2]),(-27,-9,-30.36,F[3])]:
        stone(b,x0,y,x1,-28.51,z-1.02,z+.015,'swe')
        b.box((x0+x1)/2,y+.105,z-1.045,x1-x0-.18,.057,.025,'深锌灰')
        guard(b,(x0+.08,y+.092),(x1-.08,y+.092),z+.04,.99)
        for x in (x0+.08,x1-.08):guard(b,(x,y+.092),(x,-29.16),z+.04,.99)
    # Horizontal insulated cassettes frame each floor behind the glass.
    for j,z in enumerate(F[1:5]):
        b.box(-2.59,-28.83,z-.215,47.32,.24,.60,P)
        for i in range(37):b.box(-26.31+i*1.3178,-28.969,z-.24,.053,.058,.61,M)
    for j,z in enumerate(F[:-1]):
        guard(b,(-26.,-28.45),(21.22,-28.45),z,1.06,True,False)
        if j<2:curtain(b,21.12,26.6,-28.93,-1,z,F[j+1],4)
    stone(b,-27,-29.2,-26.3,-26.5,.22,13.52,'swe')
    stone(b,26.15,-29.18,27,-25.4,.24,F[2],'swe')
    guard(b,(-26.7,-29.68),(26.7,-29.68),23.93,1.03)
    put(b)
    for xx in (-26.03,19.31):
        lamp('檐下石框',(xx,-30.85,10.34),488,(1,.76,.51),.42,(xx,-29.6,20.5))
    for x,y,tx,ty in ((25.8,-32,25,-29.65),(29.5,-27.6,26.65,-27.44),
                       (29.71,-9.97,27.5,-10.27),(29.42,18.49,26.63,18.58)):
        lamp('湖侧立面射灯',(x,y,.81),793,(1,.64,.32),.4,(tx,ty,10.7))

def wings():
    b=Batch(G,'03 · 分翼窄窗、上悬通风扇、东楼梯塔')
    # Front and rear sections differ, separated by a blue glazed vertical strip.
    for sg in (1,-1):
        xx=27.*sg
        def wall(a,c,z0,z1):
            stone(b,min(xx,sg*26.42),a,max(xx,sg*26.42),c,z0,z1,'e' if sg==1 else 'w')
        def slits(a,c,count,ground=False):
            pitch=(c-a)/count
            top=22.26
            bottom=.56 if ground else 5.55
            wall(a,c,top,23.90)
            if not ground:wall(a,c,4.62,bottom)
            else:wall(a,c,.1,bottom)
            for i in range(count):
                y=a+i*pitch
                width=pitch-.54
                yc=y+.54+width/2
                wall(y,y+.54,bottom,top)
                for j in range(0 if ground else 1,5):
                    z,e=max(F[j],bottom),min(F[j+1],top)
                    b.box(26.87*sg,yc,z+.11,.2,width,.22,P)
                    b.box(26.78*sg,yc,e-.125,.22,width,.25,P)
                    b.box(26.76*sg,yc,z+.93,.16,width,.064,M)
                    for fy in (yc-width*.499,yc,yc+width*.499):
                        b.box(26.76*sg,fy,(z+e)/2,.129,.063,e-z,M)
                    for h in (-1,1):
                        dy=yc+width*.25*h
                        awning=.328 if (j+3*i+h)%6==2 else 0.
                        y0=dy-width*.25;y1=dy+width*.25
                        x=26.73*sg;u=x+awning*sg
                        b.face([(x,y0,z+.18),(x,y1,z+.18),(x,y1,z+.92),(x,y0,z+.92)],U)
                        b.face([(u,y0,z+.94),(u,y1,z+.94),(x,y1,e-.12),(x,y0,e-.12)],'clear_stair' if j==4 else U)
                        if awning:
                            b.beam((u,y0,z+.94),(u,y1,z+.94),.05,.065,M)
                            for v in (y0,y1):b.beam((u,v,z+.94),(x,v,e-.12),.045,.052,M)
            if not ground:
                b.face([(sg*26.59,a,.47),(sg*26.59,c,.47),(sg*26.59,c,4.62),(sg*26.59,a,4.62)],U)
                for i in range(count+1):b.box(26.66*sg,a+i*pitch,2.55,.16,.089,4.2,M)
        wall(-28.65,-26.08,.45,23.9)
        slits(-26.08,-11.61,8)
        wall(-11.61,-10.39,.45,23.9)
        if sg==-1:slits(-10.39,-3.42,4,True)
        wall(-3.42,-1.6,.45,23.9)
        slits(-1.6,17.88,11,True)
        wall(17.88,18.83,.45,23.9)
        if sg==1:
            wall(18.83,21.48,.45,23.9)
            wall(21.48,29.6,9.10,23.9)
        else:slits(18.83,29.50,6,True)
        guard(b,(26.68*sg,-29.63),(26.68*sg,29.48),23.93,1.00)
    stone(b,26.47,-10.39,28.21,-9.87,.2,25.1,'esw')
    stone(b,26.47,-3.94,28.21,-3.42,.2,25.1,'enw')
    stone(b,26.47,-9.87,28.21,-3.94,24.32,25.1,'e')
    b.box(26.93,-6.9,25.17,2.6,6.86,.155,'roof')
    for i in range(7):
        y=-9.87+i*5.93/6
        b.box(28.1,y,12.34,.161,.078,24.02,M)
        if i==6:break
        for j in range(15):
            z=.47+j*1.592
            b.box(28.1,y+.494,z,.15,.99,.064,M)
            v=28.08+.32*((i,j) in ((1,13),(4,12),(3,7),(2,7),(3,8),(1,4)))
            ps=[(v,y,z),(v,y+.99,z),(28.08,y+.99,z+1.592),(28.08,y,z+1.592)]
            b.face(ps,'clear_stair')
            if v>28.2:
                for k in [0,1,3]:b.beam(ps[k],ps[(k+1)%4],.055,.055,M)
    # Backing, half-landings and alternating flights behind glazing.
    b.box(23.58,-6.84,12.28,.21,7.16,24.,'蓝玻透光')
    for j,z in enumerate(F[:-1]):
        h=F[j+1]-z
        for i in range(2):
            u=26.92-2.24*i
            e=z+h*.5*i
            y=-6.93
            for k in range(14):
                b.box(u,y+(k-6.5)*.286*(1-2*i),e+(k+.5)*h/28,1.86,.31,.202,'stone')
            b.box(25.84,y+2.51*(1-2*i),e+h*.5-.12,4.17,1.03,.255,'concrete')
            b.beam((u+.82,y-1.94*(1-2*i),e+.99),(u+.82,y+1.94*(1-2*i),e+h*.5+.99),.053,.067,M)
        b.box(25.1,-5.93,z+h-.47,1.7,.087,.054,K)
        lamp('东梯厅',(25.9,-6.72,z+3.23),151 if j<4 else 53,(.54,.77,1.),1.6)
    b.box(25.53,-6.9,23.34,5.,6.95,.32,'roof')
    put(b)

def entrance():
    b=Batch(G,'04 · 北门通高架空层、折叠梯与坡道')
    stone(b,-7.3,28.61,27,30.,22.37,23.90,'nwe')
    stone(b,-7.3,28.60,-6.57,30.,10.14,22.37,'nwe')
    stone(b,-7.3,20.9,27.,30.46,9.02,10.16,'nwe')
    curtain(b,-6.57,26.52,29.67,1,10.16,22.37,29,True,True)
    for j in (2,3,4):guard(b,(-6.43,29.22),(26.31,29.22),F[j],1.07,True,False)
    for xx in (26.36,17.94,9.52,1.10,-6.35):
        stone(b,xx-.51,28.89,xx+.51,29.99,.4,9.02,'nwes',.49)
        for e in (-.324,.324):b.box(xx+e,30.02,4.77,.046,.054,8.47,'stone')
        b.box(xx,29.45,.7,1.11,1.22,.48,'stone')
    # Two-storey doors, above and below the mezzanine.
    curtain(b,-6.61,26.64,21.53,1,.47,F[2],24,False,True)
    for x in (-1,6.42,17.35,22.87):
        for y in (21.72,):
            for j,z in enumerate(F[:2]):
                for dx in (-1.29,-.02,.02,1.29):
                    b.box(x+dx,y,z+1.49,.071,.104,2.99,'steel')
                b.box(x,y,z+2.98,2.77,.144,.107,'steel')
                b.box(x,y,z+.07,2.66,.153,.133,'steel')
                for dx in (-.15,.15):
                    b.cyl((x+dx,y+.111,z+.79),(x+dx,y+.111,z+1.91),.023,'metal')
    stone(b,-7.22,21.53,11.68,27.70,4.36,5.20,'nwe')
    guard(b,(-7.07,27.64),(8.29,27.64),5.2,1.09)
    # Paired escalators from the raised forecourt to the open second-level walk.
    for i in range(2):
        y0=22.62+i*2.07
        x0,x1=19.87,11.68
        b.beam((x0,y0,.04),(x1,y0,4.76),1.94,.74,'metal')
        for k in range(27):
            x=x0-(x0-x1)*(k+.5)/27;z=.47+4.72*(k+1)/27
            b.box(x,y0,z-.113,.312,1.375,.222,'rail')
            b.box(x+.139,y0,z+.001,.014,1.362,.013,'止步带')
        for h in (-1,1):
            y=y0+.773*h
            b.beam((x0,y,.57),(x1,y,5.29),.213,.43,'steel')
            b.face([(x0,y,.68),(x1,y,5.4),(x1,y,6.21),(x0,y,1.49)],'clear_stair')
            b.beam((x0,y,1.5),(x1,y,6.22),.093,.083,'深锌灰')
            b.beam((x0,y,1.5),(x0+.81,y,1.5),.091,.083,'深锌灰')
            b.beam((x1,y,6.22),(x1-1.,y,6.22),.091,.083,'深锌灰')
            b.beam((x0,y+.045*h,.71),(x1,y+.045*h,5.43),.039,.049,'门廊壁灯')
        b.box(x0+.6,y0,.506,1.22,1.65,.067,'metal')
        lamp('扶梯地灯',(x0+.35,y0,.94),11,(1.,.81,.62))
    for x in (-4.03,1.05,6.9,12.72,18.54,23.9):
        for y in (23.,26.01,28.35):
            b.cyl((x,y,8.949),(x,y,9.017),.16,'rail',14)
            b.cyl((x,y,8.932),(x,y,8.956),.135,'营业筒灯',14)
        lamp('架空层筒灯',(x,27.71,8.71),344,(1,.78,.52),.54)
    for x in (-4.2,3.87,9.28):
        lamp('门厅导视',(x,25.46,4.16),114,(1,.835,.619),.62)
        for y in (22.89,25.39,27.19):
            b.cyl((x,y,4.29),(x,y,4.36),.152,'rail',14)
            b.cyl((x,y,4.274),(x,y,4.294),.128,'营业筒灯',14)
    # Individually capped side tower fins.
    stone(b,-27.,27.89,-24.83,30.78,.32,23.9,'nwe')
    stone(b,-13.28,27.89,-11.12,30.78,4.56,23.9,'nwe')
    stone(b,-24.83,28.61,-13.28,30.78,22.35,23.90,'n')
    stone(b,-24.83,28.61,-13.28,30.78,4.38,5.6,'n')
    stone(b,-27,21.61,-11.12,29.45,.32,4.45,'nwe')
    curtain(b,-24.83,-13.28,29.56,1,5.6,22.35,7,False,False)
    for j in range(1,7):
        x=-24.83+11.55*j/7
        stone(b,x-.29,29.73,x+.29,30.77,5.6,22.35,'nwe')
    b.box(-9.23,22.08,11.69,4.11,1.25,23.54,'concrete')
    for j in range(1,6):
        z=F[j]
        stone(b,-11.13,22.1,-7.3,28.22,z-.52,z+.05,'n')
        guard(b,(-11.,28.08),(-7.38,28.08),z+.058,1.11)
    guard(b,(-26.6,29.49),(-11.25,29.49),23.93,1.)
    # Slender ochre service runs follow the edge and cross the glazed bays.
    for x in (-10.57,-3.77,4.69,13.16,21.63):
        if x<-10:
            ps=[(x,30.84,23.91),(x,30.84,4.81),(-23.15,30.84,4.81),(-23.15,30.84,.51)]
        else:
            ps=[(x,28.9,23.55),(x,28.9,24.21),(x,30.09,24.21),(x,30.09,16.48),
                (x+.62,30.09,16.24),(x+.62,30.09,15.59)]
        for u,v in zip(ps,ps[1:]):b.cyl(u,v,.028,'分区黄管',8)
    put(b)

def rooms():
    b=Batch(G,'05 · 临窗餐台、暖光吊顶与取餐窗口')
    for j,z in enumerate(F[:-1]):
        e=F[j+1]
        for i in range(8):
            x=-21.4+i*5.63
            # Serving niches with cloudy glass, end panels and overhead blade signs.
            b.box(x,-13.27,(z+e)*.5,5.62,1.59,e-z-.36,'暖色木饰')
            b.box(x,-14.09,z+1.93,5.16,.092,2.71,'lit_dining' if j<4 else '顶层蓝玻')
            b.box(x,-14.54,z+.57,5.,1.2,1.1,'细木条')
            b.box(x,-14.60,z+1.15,5.14,1.32,.12,'ivory')
            b.box(x,-14.39,z+2.57,5.54,.66,.72,'暖色木饰')
            for edge in (-2.41,-.28,2.41):b.box(x+edge,-14.96,z+1.73,.051,.046,1.09,M)
            for g in range(4):
                b.box(x+g*1.21-1.79,-14.76,z+2.58,1.1,.06,.59,'lit_kiosk' if j<4 and R.random()>.14 else 'dark')
            for g in range(9):
                b.box(x-2.25+g*.56,-14.69,z+1.25,.471,.626,.091,'steel')
            # A dark curtain/partition gives oblique views a backdrop from the entrance.
            b.box(x,13.81,z+1.75,5.42,.203,3.4,'lit_dining' if j in (0,1,2,3) and i%3!=0 else 'ivory')
            for m in range(6):b.box(x-2.25+m*.79,13.94,z+1.53,.053,.15,3.02,'细木条')
        for i in range(15):
            x=-21.65+i*3.07
            for r in range(4):
                y=-27.13+r*3.02
                b.box(x,y,e-.49,2.25,.17,.114,'metal')
                if j<4 and R.random()>.08:
                    b.box(x,y,e-.56,2.055,.151,.024,K)
                if r%2==1:
                    b.cyl((x,y,e-.33),(x,y,e-1.12),.013,M,6)
                    b.cyl((x,y,e-1.16),(x,y,e-.95),.196,'ivory',10,.052)
                    b.cyl((x,y,e-1.18),(x,y,e-1.14),.162,K if j<4 else 'ivory',10)
                if (i in (6,12) or r==1 and i%5==2):continue
                # Two opposing benches and a central trestle.
                b.box(x,y,z+.75,1.54,.795,.079,'餐桌')
                for dx in (-.54,.54):
                    b.box(x+dx,y,z+.36,.097,.096,.715,M)
                    b.box(x+dx,y,z+.045,.15,.705,.09,M)
                for sg in (-1,1):
                    b.box(x,y+.69*sg,z+.445,1.27,.401,.087,'软椅')
                    b.box(x,y+.857*sg,z+.626,1.27,.09,.467,'软椅')
                    for dx in (-.52,.52):b.box(x+dx,y+.69*sg,z+.221,.053,.12,.44,M)
                if R.random()<.34:
                    b.cyl((x,y,z+.802),(x,y,z+.886),.064,'white',7,.099)
                    b.box(x+.3,y+.24,z+.866,.226,.12,.142,'wall')
        for i in range(10):
            x=-6.11+3.34*i
            y=18.4 if j<2 else 26.15
            b.box(x,y,e-.592,2.15,.189,.065,K if j<4 else 'ivory')
            b.box(x,y-1.42,e-.55,.045,3.85,.214,'rail')
            b.box(x,y-1.14,z+.833,1.66,.761,.077,'餐桌')
            for dx in (-.49,.49):b.box(x+dx,y-1.14,z+.38,.081,.113,.76,M)
        if j<4:
            for v in (-22.,-13.,-4.,5.,14.,22.):
                lamp('湖畔餐厅', (v,-24.76,e-.85),R.uniform(315,489),
                     R.choice(((1,.742,.445),(1,.781,.55),(1,.704,.368))),4.71)
            for u in (-12,2,16):
                lamp('北侧餐厅',(u,17.86 if j<2 else 24.59,e-.82),425,(1,.81,.58),4.25)
            for v in (-19.83,2.82,14.54):
                lamp('靠窗走廊',(25.49,v,e-.77),194,(1,.76,.51),2.52)
        # Wood-clad service wall behind eastern slots. Top level stays darker.
        for y0,y1 in ((-25.49,-12.64),(-2.79,17.92)):
            b.box(23.93,(y0+y1)/2,z+1.84,.21,y1-y0,3.67,'lit_dining' if j<4 else '顶层蓝玻')
            for i in range(int((y1-y0)/.594)):
                b.box(24.12,y0+.594*i,z+1.86,.115,.044,3.73,'暖色木饰')
    # The uppermost reception floor in the lakeside photo is much dimmer.
    # Angular folds behind the guardrail retain highlights from the blue sky.
    for i in range(34):
        x=-26.2+i*1.381
        for j in range(4):
            dy=.051*(-1)**j
            u=x+j*.34525
            b.face([(u,-25.98+dy,18.99),(u+.34525,-25.98-dy,18.99),
                    (u+.34525,-25.98-dy,22.71),(u,-25.98+dy,22.71)],
                   '天光帘' if i%7 not in (1,4) else '帘背')
    for j in range(2,5):
        for i in range(5):
            x=-5.86+i*6.57
            b.box(x+2.67,23.154,F[j]+2.075,5.88,.09,3.88,'天光帘' if j==4 or i==1 else '帘背')
            if (i+j)%4==1:continue
            b.box(x+2.64,22.88,F[j+1]-.68,5.61,.59,.48,'幕墙釉背板')
            b.box(x+2.64,23.18,F[j+1]-.76,5.48,.09,.113,'门廊壁灯')
    # Narrow raking light under the perimeter of the recessed top level.
    for x in (-21,-15,-9,-3,3,9,15,20):
        b.box(x,-28.54,22.231,5.82,.186,.089,'steel')
        b.box(x,-28.62,22.182,5.74,.086,.045,'门廊壁灯')
    for x in (-17.1,-6.5,4.57,14.21):
        lamp('五层休闲区',(x,-27.57,22.39),36,(.64,.829,1.),3.34)
    put(b)

def mechanical():
    b=Batch(G,'06 · 屋顶设备、组合水箱与检修道')
    # Screed slab joints run to the central light well.
    for x in range(-24,25,4):
        for y0,y1 in ([(-28.5,-5.58),(7.08,28.5)] if -8<=x<=6 else [(-28.5,28.5)]):
            b.box(x,(y0+y1)*.5,23.11,.034,y1-y0,.025,'roof')
    for y in range(-28,29,4):
        for x0,x1 in ([(-26.4,-8.0),(6.0,26.4)] if -5.5<y<7 else [(-26.4,26.4)]):
            b.box((x0+x1)/2,y,23.11,x1-x0,.034,.025,'roof')
    for x0,y0,x1,y1 in ((-23.,-21.,-15.,-14.),(-21,12,-9,20.1),(12,5,21,9.9)):
        block(b,x0,y0,x1,y1,23.10,25.84,'ivory')
        block(b,x0-.14,y0-.14,x1+.14,y1+.14,25.84,26.01,'stone')
        block(b,x0+.16,y0+.17,x1-.16,y1-.17,26.01,26.09,'roof')
        for i in range(12):
            b.box((x0+x1)/2,y0-.038,24.01+.103*i,x1-x0-1.76,.076,.077,'rail')
        b.box(x1+.049,y0+1.19,24.24,.106,1.29,2.26,M)
    # The pressed stainless-steel service tank is visible above the west corner.
    for i in range(4):
        for k in range(3):
            for j in range(2):
                x=-20.76+.996*i;y=-19.11+.996*k;z=26.74+j*.996
                b.box(x,y,z,.983,.983,.983,'steel')
                if k==0:b.cyl((x,y-.479,z),(x,y-.61,z),.409,'metal',14,.246)
                if i==3:b.cyl((x+.479,y,z),(x+.61,y,z),.409,'metal',14,.246)
    for y in (-18.82,-17.25):
        b.box(-19.33,y,26.16,4.71,.229,.224,'rail')
        b.cyl((-16.09,y,23.21),(-16.09,y,26.76),.079,'steel',10)
        b.cyl((-16.09,y,26.76),(-17.91,y,26.76),.079,'steel',10)
    for i in range(11):
        x=-22.11+4.45*i
        for y in ((22.47,25.02) if i in (1,3,7,9) else (22.47,)):
            b.box(x,y,23.29,3.42,1.81,.34,'stone')
            b.box(x,y,23.95,3.13,1.57,1.04,'trim')
            for v in (-.731,.731):
                b.cyl((x+v,y,24.41),(x+v,y,24.57),.67,'rail',14)
                for ang in range(8):
                    q=ang*pi/8
                    b.box(x+v,y,24.59,1.29,.036,.024,'steel',q)
                b.cyl((x+v,y,24.566),(x+v,y,24.63),.112,'metal',10)
            for k in range(7):b.box(x,y-.819,23.571+.112*k,2.94,.075,.06,'roof')
    for x in (-23.6,23.52):
        for h in (0,.37):
            b.cyl((x+h,-11,23.41),(x+h,25.1,23.41),.112,'steel',8)
            b.cyl((x+h,25.1,23.41),(-x-h,25.1,23.41),.112,'steel',8)
        for y in range(-11,25,3):b.box(x+.17,y,23.231,1.13,.188,.26,'stone')
    # Skylight raised above the open central atrium.
    b.box(-1.,.75,23.61,13.72,12.22,.126,'skyglass')
    for i in range(12):b.box(-7.87+i*1.25,.75,23.69,.084,12.26,.122,'metal')
    for i in range(10):b.box(-1.,-5.35+i*1.356,23.69,13.71,.075,.119,'metal')
    put(b)

def typeface_word(label,x,y,z,w,h,mat,font):
    """Convert the caption into mesh outlines to keep the scene self-contained."""
    if not font:return
    cv=bpy.data.curves.new('食堂标识','FONT')
    cv.font=font;cv.body=label
    cv.align_x='CENTER';cv.align_y='CENTER'
    cv.extrude=.011;cv.resolution_u=4
    o=add('餐厅字样 '+label,cv,G)
    bpy.context.view_layer.update()
    mesh=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    dx=max(.01,o.dimensions.x);dy=max(.01,o.dimensions.y)
    bpy.data.objects.remove(o,do_unlink=True);bpy.data.curves.remove(cv)
    if not mesh.vertices:return
    mesh.materials.append(materials.get(mat))
    o=add('北立面 · '+label,mesh,G);o.parent=origin
    o.location=(x,y,z);o.rotation_euler=(pi/2,0,pi);o.scale=(w/dx,h/dy,.69)
    return o

def promenade(font):
    """Pedestrian median between the two access drives. Keep the roadway clear."""
    import mobility
    import detail
    b=Batch(G,'09 · 入口外街、院旗、停放区与排水篦子')
    r=Random(98214)
    block(b,4.9,43.31,27.87,51.93,.028,.106,'stone')
    for j in range(17):
        for i in range(23):
            x=5.4+i*.998
            y=43.57+j*.506
            m=r.choice(('亮灰砖','暖灰砖','暖灰砖','冷灰砖')) if j not in (0,6,11,16) else '褐灰砖'
            b.box(x,y,.111,.991,.498,.025,m)
    for y0 in (43.225,51.99):
        for i in range(23):
            b.box(5.397+i*.998,y0,.075,.99,.184,.116,'stone')
    # Grade flush with the public walk at both ends of the crosswalk.
    block(b,-27.8,35.28,27.8,35.51,.036,.108,'paving')
    for x in (-18.,-8.,2.,12.,22.):
        b.box(x,35.85,.102,1.5,.395,.022,'dark')
        for i in range(25):
            b.box(x-.719+.06*i,35.85,.116,.031,.389,.016,'rail')
    for x in (6.89,10.6):
        b.box(x,50.39,.333,2.92,1.87,.422,'stone')
        b.box(x,50.39,.569,2.75,1.73,.065,'mud')
        for k in range(9):
            tree(CX+x+r.uniform(-1.11,1.11),CY+50.39+r.uniform(-.62,.62),
                 r.uniform(.51,.81),'bush',.565)
        for dx in (-1.,1.):
            b.box(x+dx,49.15,.307,.19,.418,.387,'stone')
        for k in range(4):b.box(x,48.953+.116*k,.523,2.82,.102,.073,'石缝木色')
    # Poles and tensioned opening-day silk. The print is mesh geometry on both faces.
    flags=[(7.02,44.31),(13.44,44.36),(20.05,44.25)]
    for i,(x,y) in enumerate(flags):
        b.box(x,y,.169,.61,.58,.096,'steel')
        b.cyl((x,y,.201),(x,y,4.61),.029,'steel',12,.024)
        b.cyl((x,y,.21),(x,y,.326),.087,'rail',12,.046)
        for z in (1.65,4.54):b.cyl((x-.849,y,z),(x+.05,y,z),.027,'steel')
        for j in range(20):
            z1=1.65+j*2.89/20;z2=z1+2.89/20
            def edge(v,z):return x-v,y+.022*sin(5.07*z+.46*i)*v,z
            b.face([edge(.044,z1),edge(.844,z1),edge(.844,z2),edge(.044,z2)],'砖红织物')
        for z in (1.86,1.93,2.005,3.878,4.32):
            b.box(x-.45,y+.023,z,.675,.017,.012,'金墨')
    if font:
        labels=[]
        for dx,caption in ((.638,'食在中南'),(.249,'盘启未来')):
            labels.extend((letter,dx,3.509-k*.362,.232,.241) for k,letter in enumerate(caption))
        labels.extend([('中南大学',.445,4.211,.513,.106),('一食堂',.445,4.057,.367,.11)])
        for label,dx,z,w,h in labels:
            x0,y0=flags[0]
            src=typeface_word(label,x0-dx,y0+.025,z,w,h,'金墨',font)
            if not src:continue
            for j,(x,y) in enumerate(flags):
                for back in (0,1):
                    if j==0 and not back:continue
                    o=add('院旗 · '+label,src.data,G);o.parent=origin
                    o.location=(x-(.882-dx if back else dx),y+(-.025 if back else .025),z)
                    o.rotation_euler=(pi/2,0,0 if back else pi)
                    o.scale=src.scale
    # Drop-off detail remains clear of the curb returns and the pedestrian crossing.
    for x in (6.44,11.06,15.49):
        for j in (0,1):
            b.cyl((x+j*.67,46.72,.115),(x+j*.67,46.72,.899),.029,'steel',10)
        b.cyl((x,46.72,.899),(x+.67,46.72,.899),.031,'steel',10)
    for k,(x,y,e,col) in enumerate([(6.88,46.12,1,'white'),(7.84,46.09,0,'metal'),
                                   (9.11,46.14,1,'#546a7c'),(10.11,46.21,1,'#ad4439'),
                                   (11.33,46.08,0,'#d8bd5c'),(12.17,46.15,1,'#3d4c59'),
                                   (15.87,46.15,0,'#ded8cb')]):
        o=add('停放区 · '+str(k+1),mobility.cycle(col,bool(e)),G)
        o.parent=origin;o.location=(x,y,.125)
        o.rotation_euler=(.065 if k%2 else -.046,0,pi/2+r.uniform(-.33,.19))
    put(b)
    b=Batch(G,'10 · 扶梯队列与出入学生')
    for i in range(7):
        for side in (0,1):
            u=.072+.139*i
            if any(abs(u-v)<.078 for v in (.18+.09*side,.459+.09*side,.738+.09*side)):continue
            j=round(u*27)
            detail.person(b,(19.87-8.19*(j-.5)/27,22.62+side*2.07,.47+4.72*j/27),pi,'stand')
    for k in range(16):
        y=23.146+1.178*(k%6)
        x=20.53+1.92*(k//6)+r.uniform(-.241,.241)
        detail.person(b,(x,y,.47),pi+r.uniform(-.66,.66),'stand')
    for k in range(17):
        x=-8.15+1.37*k+r.uniform(-.17,.17)
        y=r.uniform(26.27,28.21)
        if any(abs(x-a)<.42 for a in (-3.27,5.84,16.28)):continue
        detail.person(b,(x,y,.47),r.uniform(-pi,pi))
    q=put(b)
    for f in q.data.polygons:f.use_smooth=True

def plaza():
    b=Batch(G,'07 · 灰砖前坪、入口字牌与雨棚下的生活')
    # Keep both curb lines. Remove the old generated trees that stood on the new platform.
    trees[:]=[p for p in trees if not (
        (-166.6<p[0]<-109 and -55.4<p[1]<16.1) or
        (-164.3<p[0]<-111.1 and -69.1<p[1]<-53.1) or
        (-134<p[0]<-106.9 and 17<p[1]<34.8))]
    # Keep the lower crowns of the riverbank beside the stair tower, as seen in photo 02.
    trees[:]=[(x,y,h*.53 if -108<x<-100 and -93<y<-69 and h>4.5 else h,k,z)
              for x,y,h,k,z in trees]
    block(b,-28.76,30,28.72,35.32,.03,.135,'rail')
    for i in range(59):
        for j in range(10):
            b.box(-28.24+.974*i,30.267+j*.532,.148,.962,.522,.029,
                  R.choice(('亮灰砖','暖灰砖','冷灰砖')) if j not in (4,9) else '褐灰砖')
    block(b,-27.,29.54,27.,30.71,.075,.47,'paving')
    for i in range(2):
        b.box(0,31.19-.35*i,.227+.153*i,54.,.367,.17,'stone')
        b.box(0,31.34-.35*i,.31+.153*i,54.,.038,.013,'trim')
    for x in (22.75,11.4,-2.3,-14.23):
        b.box(x,32.39,.166,5.09,.574,.013,'止步带')
        for i in range(20):b.box(x-2.39+i*.249,32.39,.176,.052,.44,.013,'#d4bc88')
    # Small free-standing signs and powder-coated queue rails.
    for x in (-3.27,5.84,16.28):
        for j in (0,1):
            y=27.64+j*1.85
            for yy in (y,y+1.67):
                b.cyl((x,yy,.47),(x,yy,1.45),.038,'rail',8)
                b.box(x,yy,.528,.39,.088,.12,'rail')
            for z in (.68,1.419):b.box(x,y+.82,z,.048,1.73,.052,'rail')
            for k in range(9):b.box(x,y+.14+k*.171,1.036,.026,.025,.745,'rail')
    b.box(-18.91,30.25,2.136,11.19,1.12,3.67,'砖红织物')
    for x in (-24.23,-13.59):b.box(x,30.83,2.13,.03,.034,3.2,'金墨')
    for z in (.55,3.71):b.box(-18.91,30.83,z,10.68,.034,.031,'金墨')
    for x in (-25.92,-17.04,-8.16,2.17,12.82,23.35):
        b.cyl((x,34.51,.18),(x,34.51,4.62),.031,'steel',10)
        b.box(x,34.51,.185,.617,.61,.092,'steel')
        for z in (1.83,4.51):b.box(x-.392,34.51,z,.864,.047,.042,'steel')
        for j in range(12):
            a=1.83+j*2.68/12;d=a+2.68/12
            b.face([(x-.08,34.51,a),(x-.77,34.51+.08*sin(5.78*a),a),(x-.77,34.51+.08*sin(5.78*d),d),(x-.08,34.51,d)],'砖红织物')
        for z in (2.03,2.14,4.32):b.box(x-.43,34.606,z,.564,.013,.016,'金墨')
    for x in (-22,-12,-3,6,15,24):
        for y in (-32.34,):
            b.box(x,y,.292,5.39,1.47,.47,'stone')
            b.box(x,y,.549,5.3,1.42,.21,'hedge')
            for i in range(7):tree(CX+x-2.34+i*.78,CY+y+R.uniform(-.29,.29),R.uniform(.74,1.16),'bush',.57)
    for x,y,h,q in [(-26,-40,7.21,'tree'),(-21,-41.61,4.7,'tree'),(-14,-39.43,5.28,'tree'),(-4,-41.02,7.3,'tree'),
                    (3.12,-39.44,5.36,'tree'),(15,-41.81,4.48,'tree'),(25,-42.57,5.37,'tree'),
                    (31.19,-40.88,5.28,'red'),(30.38,-45.72,4.72,'tree')]:
        tree(CX+x,CY+y,h,q)
        b.cyl((x,y,.038),(x,y,1.14),.023*h,'white',8,.019*h)
    for x in (-21.,-13.,-4.,4.,13.,24.):
        b.cyl((x,-40.,.04),(x,-40.,2.61),.045,M)
        b.cyl((x,-40.,2.61),(x,-40.,2.74),.136,K)
        b.cyl((x,-40.,2.74),(x,-40.,2.786),.18,M)
        lamp('庭院灯',(x,-39.78,2.59),87,(1,.757,.436))
    put(b)
    font=None
    for path in ('C:/Windows/Fonts/simhei.ttf','C:/Windows/Fonts/simkai.ttf'):
        if not Path(path).is_file():continue
        try:font=bpy.data.fonts.load(path);break
        except RuntimeError:pass
    if font:
        typeface_word('中南大学一食堂',-18.91,30.864,2.425,8.85,1.04,'金墨',font)
        typeface_word('食 在 中 南',-18.91,30.866,1.36,3.26,.42,'金墨',font)
        for x in (-25.92,-17.04,-8.16,2.17,12.82,23.35):
            for i,label in enumerate('食在中南'):typeface_word(label,x-.424,34.611,3.874-i*.398,.302,.285,'金墨',font)
    promenade(font)
    if font:bpy.data.fonts.remove(font)
    # Visitors at the first and second floor entry routes, using the existing study figures.
    import detail
    b=Batch(G,'08 · 前坪与扶梯上的人群')
    for i in range(21):
        x=-25.1+i*2.41+R.uniform(-.53,.53);y=R.uniform(31.52,34.13)
        detail.person(b,(x,y,.163),R.uniform(-pi,0) if i%3 else R.uniform(0,pi))
    for i in range(6):
        side=i%2;u=.18+.279*(i//2)+.09*side
        detail.person(b,(19.87-8.19*u,22.62+2.07*side,.47+4.72*u+.053),pi,'stand')
    for x in (1.56,3.77,5.98):
        detail.person(b,(x,26.48,5.22),R.uniform(-1.47,2.71))
    q=put(b)
    for f in q.data.polygons:f.use_smooth=True

def build():
    global origin
    origin=add('综合餐饮大楼 · 主体高 23.9 m',None,G)
    origin.location=(CX,CY,0)
    origin['地上层数']=5
    origin['层标高 m']=list(F)
    origin['地下一层']='地下只示意结构外包，不表达车库内部'
    origin['参考']='2025 北入口和临水实景 · 校基建处公布的总高与层数'
    light_surfaces()
    frame();lake();wings();entrance();rooms();mechanical();plaza()
