"""CSU Xiaoxiang campus · 水上图书馆、九孔桥和两组场馆。可重建的分构件网格。

The east elevation is dimensioned in metres along +Y. The sports precinct is
located in reference 09 pixel space, with all of its detail drawn in metres.
See docs/landmarks.md for the observed and inferred parts of the geometry.
"""
import math
from math import sin, cos, tau, pi, atan2, hypot
from random import Random

from kit import Batch, tree

LIB = '03 图书馆'
ATH = '04 体育中心'
IV = 'ivory'
TR = 'trim'
DK = 'dark'
PC = 'concrete'
SS = 'steel'
SH = 'shadow'
SW = ('glass2', 'glass', 'glass', 'glass3', 'glass')
READING_GLASS = ('window2','window2','glass2','glass2','glass','window')
AL = '#c6c9cc'
COPING = '#b9b7ae'
BASALT = '#505259'
GRANITE = '#a09c96'
CURTAIN = '#2e4656'
WET = '#606363'
RND = Random(2297)


def build():
    RND.seed(2297)
    _library_main()
    _library_roof()
    _library_wings()
    _plaza()
    _bridge()
    _track()
    _track(True)
    _bowl()
    _canopy()
    _arena()
    _arena(True)
    _courts()


class Local:
    """2D drawing frame for a rotated building or an individual façade."""
    def __init__(self, batch, x=0, y=0, angle=0, scale=1.0):
        self.b, self.x, self.y, self.a = batch, x, y, angle
        self.k = scale
        self.c, self.s = cos(angle) * scale, sin(angle) * scale

    def xy(self, x, y):
        return self.x + self.c*x-self.s*y, self.y + self.s*x+self.c*y

    def pt(self, p):
        return (*self.xy(*p[:2]), p[2])

    def face(self, ps, m):
        self.b.face([self.pt(p) for p in ps], m)

    def box(self, x, y, z, w, l, h, m, a=0):
        self.b.box(*self.xy(x,y),z,w*self.k,l*self.k,h,m,a+self.a)

    def beam(self, p, q, w, h, m):
        self.b.beam(self.pt(p), self.pt(q), w*self.k, h, m)

    def cyl(self, p, q, r, m, n=8):
        self.b.cyl(self.pt(p), self.pt(q), r*self.k, m, n)

    def poly(self, ps, low, high, m):
        self.b.poly([self.xy(*p[:2]) for p in ps], low, high, m)

    def finish(self):
        self.b.finish()


def _block(b, x0, x1, y0, y1, z0, z1, mat):
    b.box((x0+x1)/2, (y0+y1)/2, (z0+z1)/2, x1-x0, y1-y0, z1-z0, mat)


def _slab(b, x0, x1, y0, y1, z, mat):
    b.face([(x0,y0,z), (x1,y0,z), (x1,y1,z), (x0,y1,z)], mat)


def _stripe(b, p, q, z, w=.09, mat='white'):
    """A single face for painted lines and paving joints."""
    x,y=p
    u,v=q
    d=w/(2*hypot(u-x,v-y))
    a,bv=(v-y)*d,(x-u)*d
    b.face([(x+a,y+bv,z), (u+a,v+bv,z), (u-a,v-bv,z), (x-a,y-bv,z)], mat)


def _arc(b,x,y,r,z,start=0,end=tau,w=.085,m='white',n=40):
    def arc_vertex(i,h):
        t=start+(end-start)*i/n
        return x+(r+h)*cos(t), y+(r+h)*sin(t), z
    for i in range(n):
        b.face([arc_vertex(i,-w/2),arc_vertex(i,w/2),
                arc_vertex(i+1,w/2),arc_vertex(i+1,-w/2)],m)


def _coping(b,x0,x1,y0,y1,z,h=1.05,t=.35,m=IV):
    for x in (x0+t/2,x1-t/2):
        b.box(x,(y0+y1)/2,z+h/2,t,y1-y0,h,m)
        b.box(x,(y0+y1)/2,z+h,t+.1,y1-y0+.075,.1,COPING)
    for y in (y0+t/2,y1-t/2):
        b.box((x0+x1)/2,y,z+h/2,x1-x0-t*2,t,h,m)
        b.box((x0+x1)/2,y,z+h,x1-x0-t*2-.1,t+.10,.1,COPING)


def _plant(b,x,y,z,scale=1):
    k=scale
    b.box(x,y,z+.14*k,2.05*k,1.22*k,.28*k,BASALT)
    b.box(x,y,z+.86*k,1.93*k,1.15*k,1.23*k,AL)
    b.box(x,y,z+1.52*k,1.99*k,1.21*k,.1*k,'metal')
    for a in (-.46,.46):
        X=x+a*k
        b.cyl((X,y,z+1.54*k),(X,y,z+1.62*k),.383*k,BASALT,12)
        for n in range(3):
            b.box(X,y,z+1.645*k,.77*k,.033*k,.04*k,AL,n*pi/3)
    for i in range(5):
        b.box(x,y-.58*k,z+(.49+.167*i)*k,1.61*k,.025*k,.079*k,WET)


def _glazed(b,y0,y1,z0,z1,n,m,x=0,heavy=False):
    """Curtain wall with projecting aluminium caps. The outward normal is +X."""
    d=(y1-y0)/n
    e=(z1-z0)/m
    for i in range(n):
        y=y0+d*i
        for j in range(m):
            z=z0+e*j
            b.face([(x,y,z), (x,y+d,z), (x,y+d,z+e), (x,y,z+e)],
                   RND.choice(SW) if not heavy else RND.choice(('glass','glass',CURTAIN, 'glass2')))
            if heavy:
                b.box(x+.06,y+d/2,z+e*.78,.12,d,.074,'metal')
        if heavy:
            for f in (.333,.667):
                b.box(x+.048,y+d*f,(z0+z1)/2,.1,.055,z1-z0,'metal')
    for i in range(n+1):
        b.box(x+.082,y0+i*d,(z0+z1)/2,.158,.185 if heavy else .097,z1-z0,AL)
    for j in range(m+1):
        b.box(x+.079,(y0+y1)/2,z0+j*e,.145,y1-y0,.165 if heavy else .105,AL)


def _portals(b,y0,y1,x,n,z=.22,h=3.32):
    _glazed(b,y0,y1,z,z+h,n,1,x)
    b.box(x+.13,(y0+y1)/2,z+h*.76,.18,y1-y0,.14,SS)
    for i in range(n):
        Y=y0+(i+(.87 if not i%2 else .13))*(y1-y0)/n
        b.box(x+.18,Y,z+1.1,.045,.045,1.04,TR)
    b.box(x+.12,(y0+y1)/2,z+.16,.11,y1-y0,.3,SS)


def _windows(b,y0,y1,z0,z1,n,m,x=0,fin=True):
    """Shallow, pale stone grids in front of deeply shadowed reading-room glass."""
    w=(y1-y0)/n
    h=(z1-z0)/m
    b.box(x-.13,(y0+y1)/2,(z0+z1)/2,.26,y1-y0,z1-z0,'stone')
    for i in range(n):
        y=y0+(i+.5)*w
        for j in range(m):
            z=z0+(j+.5)*h+.05
            ww=w*.745
            hh=h*.596
            b.box(x+.029,y,z,.062,ww,hh,SH)
            b.face([(x+.072,y-ww/2+.05,z-hh/2+.04), (x+.072,y+ww/2-.05,z-hh/2+.04),
                    (x+.072,y+ww/2-.05,z+hh/2-.04), (x+.072,y-ww/2+.05,z+hh/2-.04)],RND.choice(READING_GLASS))
            # Partial blinds break the repeated highlights on the central face.
            if RND.random()<.24:
                depth=hh*RND.uniform(.24,.77)
                top=z+hh*.5-.08
                b.face([(x+.078,y-ww*.465,top-depth),(x+.078,y+ww*.465,top-depth),
                        (x+.078,y+ww*.465,top),(x+.078,y-ww*.465,top)],
                       RND.choice(('#797d78','#777c7a','#85837a')))
                b.box(x+.086,y,top-depth,.02,ww*.956,.059,BASALT)
            b.box(x+.105,y,z+hh*.22,.086,ww,.063,AL)
            b.box(x+.106,y,z-hh*.49,.22,ww+.065,.089,COPING)
            for t in (-.24,0,.24):
                b.box(x+.124,y+t*ww,z,.106,.057,hh,SS)
    for i in range(n+1):
        y=y0+i*w
        b.box(x+.14,y,(z0+z1)/2,.415,w*.21,z1-z0,IV)
        if fin:
            b.box(x+.36,y,(z0+z1)/2,.54,.194,z1-z0+.06,TR)
    for j in range(m+1):
        b.box(x+.03,(y0+y1)/2,z0+j*h,.184,y1-y0,.118,IV)


def _stonejoint(b,y0,y1,h,x=0):
    b.box(x-.365,(y0+y1)/2,h/2,.73,y1-y0,h,IV)
    b.box(x+.04,(y0+y1)/2,.51,.105,y1-y0,1.02,BASALT)
    for z in (1.51,h-1.63,h-1.24):
        b.box(x+.06,(y0+y1)/2,z,.168,y1-y0,.142,AL)
    # Stacked porcelain rainscreen with fine recessed horizontal joints
    for i in range(2,int(h/.77)):
        b.face([(x+.008,y0,i*.77), (x+.008,y1,i*.77),
                (x+.008,y1,i*.77+.043), (x+.008,y0,i*.77+.043)],GRANITE)
    for i in range(1,5):
        y=y0+(y1-y0)*i/5
        b.face([(x+.009,y,1.04),(x+.009,y+.032,1.04),
                (x+.009,y+.032,h-.05),(x+.009,y,h-.05)],COPING)
    for y in (y0+.065,y1-.065):
        b.box(x+.016,y,h*.51,.069,.117,h*.96,TR)


def _library_main():
    b=Batch(LIB,'图书馆 • 七层主体与四角石材筒体')
    _block(b,216,265,12.44,75.56,.02,31.63,'wall')
    _block(b,215.96,265.08,12.42,75.58,.04,.96,BASALT)
    for x0,x1 in ((213,220),(263.8,269.6)):
        for yy in (12,68):
            _block(b,x0,x1,yy,yy+8,.04,32.90,IV)
            _block(b,x0-.04,x1+.04,yy-.06,yy+8.06,.04,1.08,DK)
            for h in (1.57,31.25,31.71):
                _block(b,x0-.065,x1+.065,yy-.056,yy+8.056,h,h+.11,COPING)
    _block(b,212.95,269.65,11.97,76.03,31.5,31.86,TR)
    _block(b,213.01,269.59,12.05,75.95,31.86,31.93,'roof')
    _coping(b,212.94,269.66,11.96,76.04,31.91,1.12,.515)
    b.finish()
    # In reference 08 the central projecting bank has nine bays, with a
    # full-height void to its south and a shallower three-bay inset to its north.
    b=Local(Batch(LIB,'图书馆 • 东立面通高幕墙、九开间与凹廊'),269.7,0)
    for y in (12,68):
        _stonejoint(b,y,y+8,32.95)
        b.box(.08, y+7.66 if y==12 else y+.34,16.38,.17,.18,32.65,BASALT)
    _block(b,-4.93,-.51,35.82,60.28,.015,27.16,'wall')
    _windows(b,36.0,60.1,4.43,26.93,9,5,-.43)
    b.box(-.24,48.05,4.42,.76,24.3,.72,TR)
    _glazed(b,36,60.10,1.21,3.96,9,1,-.48)
    for i in range(10):
        b.box(-.071,36+i*24.1/9,2.59,.55,.61,3.2,IV)
    b.box(-.084,48,1.04,.89,24.29,1.98,'wall')
    b.box(-.045,48,.38,1.0,24.34,.72,DK)
    _glazed(b,20.1,35.8,4.95,26.86,4,4,-3.08,True)
    _glazed(b,20.08,35.8,.2,4.84,5,1,-4.62)
    for y in (20.28,31.95,35.64):
        b.box(-3.08,y,2.62,.66,.63,5.18,IV)
    b.box(-3.77,27.87,4.84,1.83,15.8,.45,BASALT)
    b.box(-4.27,24.3,2.12,.58,2.46,2.33,'#ab8237')
    b.box(-3.95,24.3,2.16,.13,1.35,1.31,'#e2ca70')
    _block(b,-4.98,-2.27,60.1,68.33,4.32,27.24,IV)
    _windows(b,60.41,68,4.45,26.91,3,5,-2.19)
    _portals(b,60.52,67.7,-4.58,6,.27,3.62)
    b.box(-3.26,64.15,4.15,3.02,8.11,.56,TR)
    b.box(-2.01,64,3.93,.4,8.31,.19,DK)
    for i in range(3):
        b.box(-1.1-i*.41,64,.084+.04*i,.42,7.73,.135+i*.08,'paving')
    # Horizontal continuous crown ribbon, set back between the blank piers.
    b.box(-2.42,44,27.08,4.62,48.1,.38,IV)
    _glazed(b,20.03,67.97,27.24,30.79,24,1,-1.08,True)
    for z in (27.44,30.25,30.79):
        b.box(-.72,44,z,.52,48.2,.17,TR)
    for y in (20.22,28.1,35.92,44,52,60,67.8):
        b.box(-.62,y,29,.51,.32,3.71,IV)
    b.box(-1.97,44,31.19,3.8,48.04,.87,IV)
    b.finish()
    # Main doors face west onto the teaching precinct. The south entrance
    # slot is kept dark and recessed rather than painted onto the front.
    b=Local(Batch(LIB,'图书馆 • 西入口门廊与主体窗阵'),213,76,pi)
    for y in (0,56):
        _stonejoint(b,y,y+8,32.94,.1)
    _block(b,-3.35,-.57,8.0,34.38,.1,31.53,'wall')
    _windows(b,8,34.26,4.64,27.14,10,5,-.5,False)
    _glazed(b,8,34.24,.84,4.02,12,1,-.46)
    _glazed(b,34.35,38.17,.21,31.51,2,7,-1.64)
    for y in (34.33,38.18):
        b.box(-.21,y,15.82,1.19,.44,31.61,IV)
    _glazed(b,38.47,55.84,6.04,26.75,5,4,-2.26,True)
    _portals(b,38.47,55.84,-2.88,12,.94,4.58)
    b.box(-.49,47.19,5.82,5.03,17.73,.55,IV)
    b.box(2.04,47.19,5.91,.22,17.94,.24,'metal')
    for y in (38.53,47.16,55.81):
        b.box(1.05,y,3.1,.79,.61,5.49,IV)
    for j in range(6):
        b.box(2.75-j*.43,47.17,.12+j*.081,.44,17.99,.18+j*.162,'paving')
    _block(b,-3.08,.11,38.35,56.14,26.69,29.91,IV)
    _glazed(b,8,34.26,27.34,30.96,13,1,-.48,True)
    _glazed(b,38.24,56.04,29.98,31.46,9,1,-1.0)
    b.finish()
    for x,y,sign,name in ((269.69,12,-1,'南'),(213,76,1,'北')):
        b=Local(Batch(LIB,'图书馆 • '+name+'立面分层窗与檐带'),x,y,sign*pi/2)
        # +Y tangent points east on the south side and west on the north side.
        _windows(b,-49.48,-6.92,5.02,27.12,16,5,-.36,False)
        _glazed(b,-49.48,-6.92,27.49,30.87,18,1,-.385,True)
        _glazed(b,-49.48,-6.92,.93,4.87,15,1,-.398)
        for z in (4.84,27.16,31.29):
            b.box(-.07,-28.2,z,.51,43.55,.42,IV)
        b.finish()


def _library_roof():
    b=Batch(LIB,'图书馆 • 36格天窗、弧顶采光筒与屋面管线')
    for i in range(1,16):
        _slab(b,213.54,269.03,12+i*4,12.045+i*4,31.946,WET)
    for i in range(1,14):
        _slab(b,213+i*4,213.04+i*4,12.61,75.39,31.945,WET)
    _block(b,240.31,257.66,20.15,36.91,31.91,32.68,IV)
    _block(b,240.72,257.25,20.52,36.55,32.68,32.81,'glass3')
    for i in range(7):
        b.box(240.61+2.809*i,28.535,33.16,.53,16.79,.83,TR)
        b.box(248.98,20.42+2.71*i,33.12,17.41,.56,.76,IV)
    # Vault spans the EW atrium. Parallel standing seams follow the curvature.
    _block(b,231.54,259.41,41.56,53.31,31.9,33.18,'glass2')
    for y in (41.48,53.39):
        for i in range(16):
            b.box(231.52+i*1.86,y,32.74,.105,.175,1.43,AL)
    def vault(u):
        return 47.435+6.19*u,33.39+2.27*(1-u*u)
    for i in range(20):
        y,z=vault((i-10)/10)
        Y,Z=vault((i-9)/10)
        b.face([(231,y,z),(259.89,y,z),(259.89,Y,Z),(231,Y,Z)],'#e5d9b8')
        for x in (231.16,259.73):
            b.face([(x,y,33.1),(x,Y,33.1),(x,Y,Z),(x,y,z)] if x>240 else
                   [(x,y,z),(x,Y,Z),(x,Y,33.1),(x,y,33.1)],'glass')
            if not i%2:
                b.box(x,y,(33.03+z)/2,.155,.102,z-33.02,AL)
        for j in range(20):
            x=231.04+1.516*j
            b.beam((x,y,z+.012),(x,Y,Z+.012),.056,.061,COPING if j%5 else TR)
    for y,z in (vault(-1),vault(1)):
        b.box(245.43,y,z,29.12,.23,.263,IV)
    for x,y,w,l,h in ((218,28,6.51,12.53,2.45),(217.92,59,6.81,10.2,2.22),
                      (220.4,46.2,7.53,10.41,5.57),(259,71,5,4.78,1.83),
                      (265.45,51.66,4.04,6.45,1.1)):
        b.box(x,y,31.9+h/2,w,l,h,'wall')
        b.box(x,y,31.96+h,w+.29,l+.34,.14,'metal')
        b.box(x+w/2+.09,y,31.9+h*.49,.19,l*.65,h*.61,BASALT)
        for j in range(6):
            b.box(x+w/2+.182,y,31.9+h*(.23+j*.101),.087,l*.67,.083,SS)
    for x,y,dy in ((218,15,1.49),(263,16,1.54),(246,70,-1.58),(228.5,54,1.52),(228.5,37,-1.46)):
        b.box(x-1.57,y+2*dy,32.18,.53,abs(dy)*4.96,.4,AL)
        for i in range(5):
            _plant(b,x,y+dy*i,31.93,.81)
    for x in (223.6,264.7):
        b.box(x,43.4,32.088,.38,57.23,.254,SS)
        for j in range(14):
            b.box(x,15+4.12*j,32.21,.64,.21,.42,AL)
    for x,y in ((229.67,41.8),(229.67,51.96),(261.66,36.77),(255.24,68.87)):
        b.cyl((x,y,31.9),(x,y,33.13),.37,'metal')
        b.cyl((x,y,33.09),(x,y,33.33),.62,AL,12)
    b.finish()


def _library_wings():
    # Three levels on the terraced platform at the southern water's edge.
    b=Batch(LIB,'图书馆 • 南报告厅、滨水挑台与折板屋面')
    _block(b,209.22,263.28,-32.68,14.12,-2.38,.82,WET)
    _block(b,209.01,263.56,-32.98,14.11,.82,1.12,'paving')
    _block(b,212.03,260.08,-30.74,13.58,1.12,13.95,'wall')
    for z in (1.38,5.54,12.24,13.95):
        _block(b,210.32,261.26,-31.54,13.85,z,z+.37,IV)
    _block(b,210.46,261.33,-31.75,13.83,14.25,14.56,'roof')
    _coping(b,210.24,261.42,-31.76,13.95,14.48,1.09,.49)
    # East face. A projecting glass corner beside precast mullions.
    f=Local(b,260.11,0)
    _glazed(f,-30.81,11.91,1.49,5.36,16,1,.09)
    _glazed(f,-30.81,5.51,5.94,12.23,13,2,.08)
    _glazed(f,5.61,12,5.94,12.16,3,2,.08,True)
    for i in range(15):
        y=-17.64+i*1.55
        f.box(.63,y,9.08,.91,.33,6.42,IV)
    for y in (-30.56,-18.4,5.58,11.37):
        f.box(.59,y,7.03,.79,.59,11.58,IV)
    f.box(.46,-9.38,13.32,.9,42.91,1.72,IV)
    f.box(.93,-9.38,13.35,.11,42.91,.058,GRANITE)
    # South and west: high columns at the assembly entrances.
    f=Local(b,0,-30.76,-pi/2)
    _glazed(f,212,259.96,1.49,5.33,16,1,.04)
    _glazed(f,212,259.96,5.92,12.17,18,2,.02)
    for i in range(12):
        x=212.55+3.37*i
        f.box(.5,x,9.03,.87,.55,6.51,IV)
        if i%2==0:
            f.box(.55,x,3.44,.85,.55,4.32,IV)
    f.box(.41,235.99,13.49,.78,48.18,2.03,IV)
    f=Local(b,212,0,pi)
    _portals(f,-10.9,29.24,0,23,1.19,4.29)
    _glazed(f,-10.9,29.24,5.93,12.18,15,1,.01,True)
    for i in range(9):
        f.box(1.25,-10.91+5.14*i,6.69,1.33,.88,11.11,IV)
    for i in range(7):
        f.box(2.16+i*.34,10.46,.61-.068*i,.36,39.81,1.01-.136*i,'paving')
    f.box(.97,9.59,13.35,1.91,42.63,1.94,IV)
    _block(b,225.18,253.18,-20.03,8.53,14.49,15.41,SS)
    _coping(b,225.04,253.26,-20.15,8.65,14.55,.96,.225,'metal')
    for i in range(24):
        x=225.81+i*1.163
        b.box(x,-5.77,15.49,1.162,28.47,.26,'#9fb8c2' if i%2 else '#a5bdc7')
        b.box(x+.54,-5.77,15.66,.067,28.47,.143,AL)
        for y in (-14.3,-7.92):
            if 2<i<14 and RND.random()<.93:
                _slab(b,x-.461,x+.47,y-2.19,y+2.22,15.642,RND.choice(('#9e7162','#b37c6d','#a78d81')))
    # Boxed-in skylight / light-coloured equipment strip on the west.
    _block(b,214.91,224.1,-19.98,8.6,14.5,15.01,SS)
    for i in range(6):
        b.box(214.99+1.79*i,-5.7,15.11,.153,28.51,.14,IV)
    for j in range(17):
        b.box(219.49,-19.94+j*1.78,15.09,9.07,.092,.13,TR)
    for i in range(6):
        _plant(b,214.1+2.26*i,-27.74,14.56,.78)
    for x in (210.11,262.97):
        b.beam((x,-32.47,2.09),(x,8.33,2.09),.077,.078,'rail')
        for i in range(27):
            b.box(x,-32.47+i*1.569,1.59,.072,.072,1.03,'rail')
    b.beam((210.11,-32.47,2.09),(262.97,-32.47,2.09),.084,.079,'rail')
    for i in range(36):
        b.box(210.11+i*1.51,-32.47,1.6,.069,.071,1.02,'rail')
    b.finish()
    # Northern four-storey wing, with an exposed plinth and service terrace.
    b=Batch(LIB,'图书馆 • 北办公翼、设备层和竖向遮阳')
    _block(b,197.59,235.25,74.6,109.46,.08,19.29,'wall')
    _block(b,197.22,235.39,74.62,109.75,.04,1.29,BASALT)
    _block(b,197.28,235.37,74.59,109.72,19.21,19.61,IV)
    _block(b,197.44,235.23,74.77,109.59,19.61,19.69,'gravel')
    _coping(b,197.19,235.49,74.55,109.89,19.62,1,.39)
    _block(b,197.61,215.62,48.45,76.14,.13,19.74,'wall')
    _block(b,197.39,215.56,48.38,76.19,19.7,19.99,IV)
    _block(b,197.51,213.71,48.52,74.25,19.99,20.03,'roof')
    _coping(b,197.38,213.56,48.38,74.26,20.01,.81)
    f=Local(b,235.24,0)
    _windows(f,76.24,102.83,3.3,19.22,9,4,.03)
    _glazed(f,76.21,102.83,1.24,3.05,9,1,.024)
    _stonejoint(f,103.31,109.71,20.36,.57)
    f.box(.23,102.88,9.8,.05,.37,18.51,DK)
    f=Local(b,197.53,0,pi)
    _windows(f,-87.71,-49.14,3.33,19.21,13,4,.05,False)
    _glazed(f,-87.71,-49.14,.97,3.24,13,1,.061)
    _glazed(f,-108.72,-87.79,.95,19.16,7,5,.049)
    for i in range(12):
        f.box(.87,-108.75+i*1.89,10.06,1.51,.39,18.19,IV)
    f.box(.91,-98.34,19.67,1.82,21.42,1.15,IV)
    f=Local(b,0,109.46,pi/2)
    _windows(f,-229.22,-198.84,3.26,19.22,10,4,.042,False)
    _glazed(f,-229.22,-198.84,.99,3.21,10,1,.032)
    _block(b,229.58,235.52,104.91,110.1,.1,20.67,IV)
    f=Local(b,0,48.44,-pi/2)
    _glazed(f,197.84,212.87,1.29,19.4,6,4,.07,True)
    for i in range(6):
        f.box(.61,198.23+2.88*i,10.45,.86,.65,18.31,IV)
    _block(b,214.84,223.56,90.61,103.84,19.66,22.31,'wall')
    _block(b,214.69,223.78,90.5,104.11,22.3,22.49,AL)
    _block(b,222.81,231.96,77.27,89,19.64,20.26,'roof')
    for x in (205.19,210.33,226.54,230.52):
        for j in range(6):
            _plant(b,x,93.24+1.86*j,19.68,.97)
        b.box(x-1.43,98.08,19.93,.42,13.6,.37,'metal')
    for y in (55,61.33,67.66):
        b.box(203.58,y,20.17,6.45,2.58,.24,'glass')
        for dx in range(5):
            b.box(200.43+dx*1.56,y,20.29,.137,2.61,.18,AL)
    b.finish()


def _plaza():
    b=Batch(LIB,'图书馆 • 半圆嵌石广场与入馆前庭')
    cx,cy=269.,44.
    radius=27.7
    p=[(cx+radius*cos(i*pi/90-pi/2),cy+radius*sin(i*pi/90-pi/2)) for i in range(91)]
    b.poly(p,-.36,.135,'plaza')
    _block(b,235.4,269,12.36,78.45,-.29,.127,'paving')
    _block(b,234.95,264.68,77.03,106.84,-.12,.089,'plaza')
    for i in range(8):
        _stripe(b,(235,79.69+i*3.4),(264.6,79.69+i*3.4),.097,.059,GRANITE)
    for x in (237,241,245,249,253,257,261):
        _stripe(b,(x,78.74),(x,106.84),.101,.066,GRANITE)
    for x in (235.85,246.04,257):
        _stripe(b,(x,76.12),(x,107),.126,.092,COPING)
    # The side garden in reference 08 sits between the office and the water.
    for x,y,h,k in ((267,4.9,6.9,'tree'),(268.33,10.83,5.86,'tree'),
                    (271.4,14.42,4.9,'red'),(276.42,15.21,6.52,'tree'),
                    (267.4,76.34,5.79,'willow'),(271.72,79.41,8.32,'tree'),
                    (268.3,86.74,7.51,'tree'),(267.32,94.65,6.75,'tree'),
                    (261.68,101.73,7.51,'tree'),(266.6,98.86,6.04,'red')):
        tree(x,y,h,k)
        for i in range(4):
            a=i*pi/2+.29
            tree(x+1.45*cos(a),y+1.45*sin(a),RND.uniform(1.15,2.18),'bush')
    for i in range(14):
        tree(242.16+i*1.72,80.12+RND.uniform(-.4,.4),RND.uniform(1.2,2.44),'bush',.19)
    _block(b,241.02,266.8,79.09,81.33,.08,.31,'stone')
    _block(b,241.4,266.58,79.41,81.02,.285,.56,'hedge')
    # Keep the inlaid concentric arcs visible even in steep backlighting.
    for r in (4.1,14.36,21.73,26.95):
        _arc(b,cx,cy,r,.153,-pi/2,pi/2,.235,BASALT,90)
    b.poly([(cx+4.01*cos(i*pi/30-pi/2),cy+4.01*sin(i*pi/30-pi/2)) for i in range(31)],.136,.151,'#b57f71')
    for i in range(-3,4):
        a=i*pi/7
        _stripe(b,(cx+4.13*cos(a),cy+4.13*sin(a)),(cx+26.93*cos(a),cy+26.93*sin(a)),.158,.21,BASALT)
    for i in range(1,14):
        x=cx+2*i
        yy=math.sqrt(radius**2-4*i*i)
        _stripe(b,(x,cy-yy),(x,cy+yy),.142,.033,GRANITE)
    for i in range(27):
        d=26-2*i
        _stripe(b,(cx,cy+d),(cx+math.sqrt(radius**2-d*d),cy+d),.143,.029,GRANITE)
    for i in range(4,23):
        a=(i-13)*pi/26
        if abs(a-.263)<.34:continue
        _stripe(b,(cx+21.87*cos(a),cy+21.87*sin(a)),(cx+27.46*cos(a),cy+27.46*sin(a)),.16,.092,'mark')
    for i in range(16):
        y=23.7+i*2.6
        if 30<y<36: continue
        _stripe(b,(270.57,y),(275.33,y),.174,.083,'mark')
    for y0,y1 in ((23.7,28.9),(36.7,62.7)):
        _stripe(b,(270.57,y0),(270.57,y1),.173,.094,'mark')
    for j,(p0,q) in enumerate(zip(p,p[1:])):
        if 40<p0[1]<57:continue
        b.beam((*p0,.171),(*q,.171),.32,.26,COPING)
        if (p0[1]<38 or p0[1]>59) and j%2:
            tree(p0[0]+.78,p0[1],RND.uniform(1.11,1.91),'bush')
    # West forecourt. Darker rows are granite bands in the pale paving.
    _block(b,194.52,216.05,-31.7,89.85,-.23,.111,'paving')
    for y in range(-31,90,6):
        _stripe(b,(194.54,y),(215.96,y),.122,.12,GRANITE)
    for x in (195.59,198.45,203.39,208.63):
        _stripe(b,(x,-31.64),(x,89.71),.125,.09,GRANITE)
    for r,z,m in ((4.82,.21,GRANITE),(4.5,.59,TR),(4.17,.68,'brick'),(3.7,.82,'hedge')):
        b.cyl((201,30,.12),(201,30,z),r,m,48)
    tree(201,30,8.14,'tree',.83)
    for i in range(12):
        t=i*tau/12
        tree(201+3.51*cos(t),30+3.51*sin(t),1.35,'bush',.62)
    for x in (203.74,204.8):
        for i in range(9):
            y=34.37+1.23*i
            b.cyl((x,y,.09),(x,y,.87),.096,SS)
            b.cyl((x,y,.72),(x,y,.81),.104,'yellow')
    b.finish()


def _bridge():
    length=hypot(167,47.85)
    b=Local(Batch(LIB,'九孔桥 • 九跨拱腹、伸缩缝与两侧栏板'),293,48.15,atan2(49,171))
    h=lambda x:.16+1.23*sin(x*pi/length)
    def ribbon(x,u,y,v,d,m):
        b.face([(x,y,h(x)+d),(u,y,h(u)+d),(u,v,h(u)+d),(x,v,h(x)+d)],m)
    # Shallow crown in the deck, including an expansion joint at each pier.
    span=length/9
    for i in range(10):
        x=i*span
        b.box(x,0,(-3+h(x)-.5)*.5,1.44,14.43,h(x)+2.5,WET)
        for y in (-7.11,7.11):
            b.cyl((x,y,-2.39),(x,y,h(x)-.31),.73,PC,12)
            b.box(x,y,h(x)-.48,1.65,1.21,.31,IV)
        ribbon(x-.11,x+.11,-7.18,7.18,.027,WET)
    for i in range(9):
        for j in range(18):
            x=(i+j/18)*span
            u=x+span/18
            z=h(x)-.47-1.84*(1-math.sqrt(max(0,1-(j/9-1)**2)))
            Z=h(u)-.47-1.84*(1-math.sqrt(max(0,1-((j+1)/9-1)**2)))
            ribbon(x,u,-7.28,7.28,0,'paving')
            b.face([(x,7.17,z),(u,7.17,Z),(u,-7.17,Z),(x,-7.17,z)],'stone')
            for sign in (-1,1):
                y=sign*7.17
                ps=[(x,y,z),(u,y,Z),(u,y,h(u)),(x,y,h(x))]
                b.face(ps if sign==-1 else ps[::-1],PC)
                b.beam((x,y,z+.082),(u,y,Z+.082),.27,.21,TR)
                b.beam((x,y,h(x)-.12),(u,y,h(u)-.12),.33,.26,IV)
            if j%2==0:
                ribbon(x,x+.032,-7.11,7.11,.012,GRANITE)
            for y in (-6.12,-3,0,3,6.12):
                ribbon(x,u,y-.016,y+.016,.014,GRANITE)
    # Separate stone posts and painted dark bars read as a dotted rhythm.
    for sign in (-1,1):
        y=6.97*sign
        for i in range(82):
            x=length*i/81
            b.box(x,y,h(x)+.51,.28,.3,1.18,TR)
            b.box(x,y,h(x)+1.11,.38,.38,.155,IV)
            if not i%9:
                b.box(x,y,h(x)+.68,.49,.49,1.34,AL)
                b.box(x,y,h(x)+1.39,.59,.59,.18,IV)
            if i==81: continue
            u=x+length/81
            for dz,w,m in ((.087,.235,IV),(.26,.088,DK),(.86,.064,'rail'),(1.025,.098,DK)):
                b.beam((x,y,h(x)+dz),(u,y,h(u)+dz),w,w,m)
            for j in range(1,9):
                t=x+(u-x)*j/9
                b.box(t,y,h(t)+.64,.041,.048,.781,'rail')
    b.finish()


# Sports precinct. References 06, 09 and 10 show the roof edges most clearly.
def _map(u,v):
    return (u-817)*1.36,(991-v)*1.36


def _sport(name,u=345,v=698,angle=0.,scale=1.):
    return Local(Batch(ATH,name),*_map(u,v),math.radians(angle),scale)


def _capsule(b,r,h,z,m):
    p=[(r*cos(i*pi/52),r*sin(i*pi/52)+s*h)
       for a,s in ((0,1),(52,-1)) for i in range(a,a+53)]
    b.poly(p,z-.037,z,m)


def _goal(b,s,z):
    y=52.5*s
    for k in (-1,1):
        x=k*3.66
        b.cyl((x,y,z),(x,y,z+2.44),.068,'white')
        b.cyl((x,y+1.89*s,z),(x,y,z),.046,SS,6)
        b.cyl((x,y+1.89*s,z),(x,y+.77*s,z+2.42),.038,AL,6)
        b.cyl((x,y+.77*s,z+2.42),(x,y,z+2.44),.048,AL,6)
        for j in range(10):
            h=2.4*j/10
            b.beam((x,y,z+h),(x,y+(1.89-h*.451)*s,z+h),.015,.015,TR)
    b.cyl((-3.66,y,z+2.44),(3.66,y,z+2.44),.065,'white')
    b.cyl((-3.66,y+1.89*s,z),(3.66,y+1.89*s,z),.046,SS,6)
    for j in range(37):
        x=j*7.32/36-3.66
        b.beam((x,y+1.89*s,z),(x,y+.77*s,z+2.42),.017,.015,TR)
        b.beam((x,y+.77*s,z+2.42),(x,y,z+2.44),.015,.015,TR)
    for j in range(14):
        h=2.42*j/13
        d=y+(1.89-h*.4628)*s
        b.beam((-3.66,d,z+h),(3.66,d,z+h),.015,.015,TR)


def _light_mast(b,x,y,z,head=3):
    a=atan2(y,x)
    import lamps
    lamps.mast(b,x,y,z,a)
    b.cyl((x,y,.03),(x,y,z),.19 if z<20 else .41,SS)
    b.cyl((x,y,.03),(x,y,.87),.46 if z<20 else .73,PC)
    if z>20:
        b.box(x,y,z-.81,1.28,head*.72,.12,SS,a)
        for i in (-1,1):
            dx,dy=-sin(a)*i*head*.32,cos(a)*i*head*.32
            b.box(x+dx,y+dy,z+.21,.12,.12,2.41,SS,a)
            b.beam((x,y,z-3.26),(x+dx,y+dy,z-.81),.158,.194,SS)
        for j in range(4):
            b.cyl((x,y,6.6*j+3.7),(x,y,6.6*j+3.96),.494,'rail')
    for row in range(1 if z<20 else 3):
        hh=z+.7*row
        b.box(x,y,hh,.13,head*.71,.165,SS,a)
        for i in range(head):
            d=(i-(head-1)/2)*.69
            X,Y=x-sin(a)*d,y+cos(a)*d
            b.box(X,Y,hh,.28,.603,.435,DK,a)
            b.box(X-.17*cos(a),Y-.17*sin(a),hh,.08,.54,.371,'glow_court',a)


def _lane_digit(b,index,x,y,orientation):
    segments=(((0,1),(1,1)),((1,1),(1,.5)),((1,.5),(1,0)),((1,0),(0,0)),
              ((0,0),(0,.5)),((0,.5),(0,1)),((0,.5),(1,.5)))
    strokes=('12','01643','01623','5612','05623','056432','012','0123456')
    def orient(p):
        return x+orientation*(p[0]-.5)*.58,y+orientation*(p[1]-.5)*1.48
    for k in strokes[index]:
        u,v=segments[int(k)]
        _stripe(b,orient(u),orient(v),.211,.13,'white')


def _track(aux=False):
    # Reference 09 contains a compressed secondary ground north of the courts.
    b=_sport('副田径场 • 跑道、训练足球场与灯柱',260,442,21.8,.821) if aux else _sport('主田径场 • 八道分道、足球场与球网')
    h=42.195
    _capsule(b,51.1,h,.129,'#589285' if aux else '#963e43')
    _capsule(b,46.68,h,.15,'#b8584d' if aux else '#b24f4f')
    for i in range(9):
        r=36.5+1.22*i
        for s in (-1,1):
            _arc(b,0,h*s,r,.182,0 if s>0 else pi,pi if s>0 else tau,
                 .127 if i else .178,'mark',60)
            _stripe(b,(s*r,-h),(s*r,h),.182,.14 if i else .177,'mark')
        if i==8: continue
        # Staggered break lines on opposite bends.
        for s in (-1,1):
            a=(i*1.22*tau)/r+(pi if s==-1 else 0)
            _stripe(b,(r*cos(a),h*s+r*sin(a)),((r+1.2)*cos(a),h*s+(r+1.2)*sin(a)),.186,.131)
            for y in range(-34,40,10):
                _stripe(b,(s*(r+.15),y),(s*(r+.52),y),.187,.162,'yellow')
            _lane_digit(b,i,s*(r+.61),s*(h-1.72),s)
        _lane_digit(b,i,-r-.61,57.31,-1)
    _slab(b,-46.39,-36.33,-57.11,59.7,.165,'#ae514d')
    for i in range(9):
        r=-36.5-i*1.22
        _stripe(b,(r,-57),(r,59.7),.191,.149)
    for y in (-55.82,-44,-40.9,40.97,54.17,59.17):
        _stripe(b,(-46.26,y),(-36.5,y),.198,.177)
    for y in (h,-h):
        _stripe(b,(36.45,y),(46.36,y),.202,.192)
        for i in range(8):
            x=-36.5-i*1.22
            b.face([(x-.22,y+.35,.222),(x-.98,y+.35,.222),(x-.61,y+.91,.222)],'mark')
    for x,y in ((-13,63.4),(13,-64.26)):
        _stripe(b,(x-17,y),(x+17,y),.19,.123)
        _stripe(b,(x-17,y+1.28),(x+17,y+1.28),.19,.123)
        X=x-13 if x>0 else x+13
        _slab(b,X-4,X+4,y-.79,y+2.23,.202,'#c09069')
    # Turf and lines together follow the reference north–south long axis.
    colors=('#408259','#498b63','#45865c') if aux else ('#6b713d','#777e43','#7d7242')
    for j in range(16):
        _slab(b,-34.96,34.96,-53.73+j*6.72,-53.73+(j+1)*6.72,.192,colors[j%2 if j%7 else 2])
    wear=Random(69001 if aux else 70378)
    for j in range(1650):
        if j<310:
            x,y=wear.gauss(0,3.13),wear.choice((-1,1))*(52-abs(wear.gauss(0,2.7)))
        else:
            x,y=wear.uniform(-34.34,34.34),wear.uniform(-53.09,53.09)
        w,h0=wear.uniform(.09,.44),wear.uniform(.04,.21)
        b.face([(x-w,y,.196),(x+.92*w,y-h0,.196),(x+w*.41,y+h0,.196)],
               wear.choice(colors) if j>310 else '#a89358')
    for x in (-34,34):
        _stripe(b,(x,-52.5),(x,52.5),.209,.142)
    _stripe(b,(-34,0),(34,0),.213,.131)
    _arc(b,0,0,9.15,.215,w=.144,n=48)
    b.cyl((0,0,.189),(0,0,.212),.22,'white')
    for s in (-1,1):
        y=52.5*s
        _stripe(b,(-34,y),(34,y),.213,.145)
        b.cyl((0,41.5*s,.192),(0,41.5*s,.213),.21,'white')
        for x,d in ((20.16,16.5),(9.16,5.5)):
            yy=(52.5-d)*s
            _stripe(b,(-x,yy),(x,yy),.212,.142)
            for x0 in (-x,x):
                _stripe(b,(x0,y),(x0,yy),.211,.14)
        a=-s*pi/2
        _arc(b,0,41.5*s,9.15,.212,a-.926,a+.926,.144,n=24)
        _goal(b,s,.193)
        for k in (-1,1):
            a=atan2(-s,-k)
            _arc(b,k*34,y,1,.212,a-pi/4,a+pi/4,.112,n=10)
            b.cyl((k*34,y,.191),(k*34,y,1.68),.024,'white',6)
            b.face([(k*34,y,1.66),(k*34+.48,y+.12,1.54),(k*34,y,1.32)],'#efab32')
            if aux:
                _light_mast(b,k*50,s*52,15,4)
        if aux:
            _light_mast(b,s*51,0,15,4)
        else:
            for x in (-18,18):
                _stripe(b,(x,55*s),(x,61*s),.188,.12)
    b.finish()


def _bowl():
    # The bowl is fuller along the straights than a mathematically exact
    # ellipse. The ends remain low and the large western bank rises above it.
    def rim(a,t,z=None):
        x,y=cos(a),sin(a)
        row=(.307+.066*x*x+.112*max(0,-x)**3)
        return (x*(56+(.22*56*y*y)+t*(22.7-4.6*x)),
                y*(94.2+t*13.49),1.46+20*t*row if z is None else z)
    def raised(p,z):
        return p[0],p[1],p[2]+z
    n=192
    da=tau/n
    b=_sport('体育场 • 环廊、外露斜撑和放射混凝土框架')
    seats=_sport('体育场 • 20排看台、楼梯与独立座面')
    lots=[]
    for i in range(n):
        a=i*da
        d=a+da
        b.face([rim(a,-.69,.101),rim(a,1.24,.101),rim(d,1.24,.101),rim(d,-.69,.101)],'paving')
        b.face([rim(a,0,.08),rim(a,0),rim(d,0),rim(d,0,.08)],PC)
        b.face([rim(a,.33,.04),rim(d,.33,.04),rim(d,.33,3.28),rim(a,.33,3.28)],
               'glass' if i%8 in (3,4,5) else 'wall')
        # At the exterior, galleries sit on a ring of exposed concrete frames.
        for row in (0,1):
            t=1+.115*row
            p=raised(rim(a,t),-1.04-.26*row)
            q=raised(rim(d,t),-1.04-.26*row)
            b.beam(p,q,.68,.87,IV if row else PC)
        b.face([raised(rim(a,.1),-.88),raised(rim(d,.1),-.88),raised(rim(d,1.11),-1.39),
                raised(rim(a,1.11),-1.39)],PC)
        b.face([rim(a,1),rim(a,1.11),rim(d,1.11),rim(d,1)],TR)
        b.face([raised(rim(a,1.11),-1.6),raised(rim(d,1.11),-1.6),rim(d,1.11),rim(a,1.11)],IV)
        b.beam(rim(a,.8,.34),raised(rim(a,1.12),-1.35),.39,.59,PC)
        for t in (.54,.61):
            b.beam(rim(a,t,3.31),rim(d,t,3.31),.84,.36,'stone')
        if i%8 in (1,2,3):
            b.face([rim(a,.55,.14),rim(d,.55,.14),rim(d,.55,3.16),rim(a,.55,3.16)],'glass')
            b.beam(rim(a,.55,.06),rim(a,.55,3.24),.13,.16,SS)
        if not i%2:
            b.beam(rim(a,.96,.1),raised(rim(a,.96),-.85),.69,.7,IV)
            b.beam(rim(a,.01,.31),raised(rim(a,1.11),-1.04),.58,.83,PC)
            b.beam(rim(a,.16,.12),rim(a,1.24,.12),.22,.045,GRANITE)
        for t in (0.,1.099):
            p,q=rim(a,t),rim(d,t)
            b.beam(raised(p,.97),raised(q,.97),.083,.092,'rail')
            b.beam(raised(p,.44),raised(q,.44),.057,.058,'rail')
            for f in (0,.5):
                v=rim(a+da*f,t)
                b.beam(v,raised(v,1),.071,.076,SS)
        for row in range(20):
            t=row/20
            u=(row+1)/20
            p,q=rim(a,t),rim(d,t)
            r,s=rim(a,u),rim(d,u)
            e,f=(*r[:2],p[2]),(*s[:2],q[2])
            seats.face([p,e,f,q],TR if i%8==0 else '#928e83')
            seats.face([e,r,s,f],PC)
            # Aisles, concourse break and tunnel openings interrupt the seats.
            if i%8==0:
                seats.beam(raised(e,.047),raised(f,.047),.129,.052,COPING)
                if row==0:
                    seats.beam(raised(rim(a+.5*da,0),.88),raised(rim(a+.5*da,1),.87),.084,.085,'rail')
                if row%3==0:
                    pt=rim(a+.5*da,t)
                    seats.beam(pt,raised(pt,.92),.068,.068,SS)
                continue
            if i%16 in (1,2) and row in (6,7,8,9):
                seats.face([raised(p,.015),raised(r,.018),raised(s,.018),raised(q,.015)],DK)
                edge=a if i%16==1 else d
                for hh in (.08,.42,.91):
                    seats.beam(raised(rim(edge,t),hh),raised(rim(edge,u),hh),.12,.12,SS)
                seats.beam(rim(edge,t),raised(rim(edge,t),.91),.12,.12,SS)
                if row==9:
                    seats.beam(raised(r,.62),raised(s,.62),.22,1.38,SH)
                    seats.beam(raised(r,1.41),raised(s,1.41),.36,.22,IV)
                continue
            left,right=rim(a,t+.026,p[2]+.276),rim(d,t+.026,q[2]+.276)
            lots.append((math.dist(left,right),left,right,i,row))
            seats.beam(raised(left,-.075),raised(right,-.075),.175,.12,'rail')
            for frac in (.17,.83):
                post=rim(a+frac*da,t+.026,p[2]*(1-frac)+q[2]*frac)
                seats.beam(post,raised(post,.241),.086,.104,SS)
    # Cumulative allocation preserves exactly 18,000 independent seats, while
    # varying seats per segment with the local circumference and aisle widths.
    total=sum(L[0] for L in lots)
    paid=0
    used=0
    for length,p,q,i,row in lots:
        paid+=length
        count=round(18000*paid/total)-used
        used+=count
        dx,dy,dz=((q[k]-p[k])/count for k in range(3))
        a=atan2(dy,dx)
        tx,ty=cos(a),sin(a)
        w=min(.233,.446*length/count)
        for j in range(count):
            x,y,z=(p[k]+(j+.5)*v for k,v in enumerate((dx,dy,dz)))
            def seat(k,r,h):
                return x+w*k*tx+r*ty,y+w*k*ty-r*tx,z+h
            tone=RND.choice(('#829ba4','#9cabb3','#adbbbf','#bdc6ca','#879fa3'))
            if (i//8)%3==1:
                tone=RND.choice(('#89a5b6','#92a4b2','#8fa8b0'))
            if i//8 in (0,11,12,23) and row in (9,10,11):
                tone='#8497a1'
            if 88<i<104 and 8<=row<=12:
                tone='#9a5045'
            seats.face([seat(-1,-.21,0),seat(-1,.171,0),seat(1,.171,0),seat(1,-.21,0)],tone)
            seats.face([seat(-1,.171,0),seat(-.93,.215,.345),seat(.93,.215,.345),seat(1,.171,0)],tone)
            seats.face([seat(-1,-.21,-.061),seat(-1,-.21,0),seat(1,-.21,0),seat(1,-.21,-.061)],tone)
    # Side stairs and the media deck under the principal canopy.
    for x,dx in ((-1,1),(1,-1)):
        for y in (-46,0,46):
            for i in range(16):
                base=rim(atan2(y/94.,x*math.sqrt(1-(y/94.)**2)),1.04)
                b.box(base[0]+x*(6.75-.39*i),y,.16+.09*i,.43,6.91,.28+.18*i,'paving')
    b.box(-75,0,12.59,6.2,25.45,3.98,IV)
    b.box(-71.84,0,13.02,.26,24.43,2.41,'glass')
    for j in range(14):
        b.box(-71.66,-12+j*1.84,13.01,.16,.098,2.39,TR)
    b.box(-74.48,0,14.64,8.5,26.19,.37,'metal')
    for s in (-1,1):
        for k in (-1,1):
            _light_mast(b,k*51,s*86,35.8,9)
        for x in (-6.8,6.8):
            b.box(x,s*104.4,10.1,.88,.86,6.8,SS)
        b.box(0,s*104.36,15.1,18,1.29,7.87,SS)
        b.box(0,s*103.64,15.11,17.46,.25,7.33,SH)
    b.finish()
    seats.finish()


def _canopy():
    b=_sport('体育场 • 西看台月牙形大挑檐、钢桁架与咬口板')
    def chord(t,r,z=0):
        s=t*t
        x=-50+16*s-r*(52-39*s)
        y=(77.1+10.71*r)*t
        h=30.1-15*s-r*(10.2-6*s)+1.33*sin(pi*r)+z
        return x,y,h
    for i in range(96):
        t,u=i/48-1,(i+1)/48-1
        for j in range(12):
            r,s=j/12,(j+1)/12
            b.face([chord(t,r),chord(u,r),chord(u,s),chord(t,s)],
                   'metal' if i%16 else '#b1b7bc')
            b.face([chord(t,s,-.27),chord(u,s,-.27),chord(u,r,-.27),chord(t,r,-.27)],'#8d979d')
            if j%2==0:
                b.beam(chord(t,r,.018),chord(u,r,.018),.088,.069,AL)
            if not i%4:
                lower=lambda a,h:chord(a,h,-.72-1.95*sin(pi*h))
                b.beam(chord(t,r,-.36),chord(t,s,-.36),.34,.37,TR)
                b.beam(lower(t,r),lower(t,s),.24,.25,TR)
                b.beam(chord(t,r,-.36),lower(t,s),.148,.153,SS)
                b.beam(chord(t,s,-.36),lower(t,r),.139,.154,SS)
                if i<93 and not j%3:
                    b.beam(lower(t,r),lower(t+1/12,r),.16,.21,SS)
            if i in (0,95):
                q=t if i==0 else u
                b.beam(chord(q,r,-.15),chord(q,s,-.15),.26,.61,IV)
        for r in (0.,1.):
            b.beam(chord(t,r,-.24),chord(u,r,-.24),.31,.67,IV)
        if not i%4:
            x,y,h=chord(t,.84,-1.14)
            foot=(x+5.19,y*.95,.13)
            b.cyl(foot,(x,y,h),.49,SS,10)
            b.cyl(foot,chord(t,.634,-.81),.31,IV)
            b.cyl((x+5.19,y*.95,1.1),chord(t,1,-.41),.33,TR)
            if i<93:
                b.beam((x,y,h-2.27),chord(t+1/12,.84,-.94),.21,.28,SS)
            b.cyl((x+5.19,y*.95,.03),(x+5.19,y*.95,1.57),.82,PC,10)
    x,y,z=chord(1,.84,-.89)
    b.cyl((x+5.19,y*.95,.08),(x,y,z),.49,SS,10)
    b.cyl((x+5.19,y*.95,.08),chord(1,.634,-.81),.31,IV)
    b.finish()


def _arena(small=False):
    """The two separate steel-framed halls have different axes and heights."""
    if small:
        b=_sport('游泳馆与羽毛球馆 • 斜向副馆和南侧踏步',423.2,577,19.7)
        w,l,H,h,n=28.,28.,18.2,4.54,6
    else:
        b=_sport('综合体育馆 • 斜面主馆、连续屋脊和玻璃门廊',489,606,1.38)
        w,l,H,h,n=49.5,63.,29.15,5.63,12
    d=w-2.1 if small else 46.05
    t=l-(3.1 if small else 8.2)
    e=(t*2)/n
    # Offset terrace, dark pedestal stone, narrow concourse under the main shell.
    b.box(0,0,.064,w*2+5,l*2+4.8,.102,'paving')
    # Articulate the wide south approach with stone joints and low planters.
    runout=13.66 if small else 20.27
    end=-l-runout
    b.box(0,(end-l)*.5,.044,w*2+.06,runout+.03,.082,'paving')
    for j in range(8):
        y=end+j*runout/8
        _stripe(b,(-w,y),(w,y),.099,.046,GRANITE)
    for j in range(-8,9):
        x=w*j/8
        _stripe(b,(x,end),(x,-l),.101,.058,GRANITE)
    for sign in (-1,1):
        x=sign*w*.702
        y=end+runout*.4
        b.box(x,y,.34,2.45,runout*.57,.61,PC)
        b.box(x,y,.665,2.58,runout*.58,.15,TR)
        b.box(x,y,.8,2.17,runout*.53,.26,'hedge')
        for j in range(-3,4):
            tree(*b.xy(x,y+j*runout*.076),1.28+RND.random()*.62,'bush',.7)
        tree(*b.xy(x,y+runout*.181),5.72 if small else 6.51,'tree',.79)
        for j in range(4):
            b.box(x-sign*1.72,y+(j-1.5)*runout*.122,.375,.63,runout*.11,.53,COPING)
            b.box(x-sign*1.72,y+(j-1.5)*runout*.122,.69,.76,runout*.116,.12,'wood')
    b.box(0,0,h/2,w*2-2.84,l*2-7.1,h,DK)
    b.box(0,0,h-.26,w*2,l*2,.74,TR)
    b.box(0,0,h+.11,w*2-.22,l*2-.14,.06,'paving')
    b.box(0,0,8.34,w*2-9.24,t*2-2.2,6.68,'glass')
    # Clear the lowest eaves of the sawtooth roof by a full metre.
    b.box(0,0,(H+2)/2,d*2-5,t*2-2.4,H-13,SH)
    for s in (-1,1):
        for i in range(n):
            Y=-t+i*e
            _block(b,*(sorted((s*(w-1.37),s*(w-1.21)))),Y+.66,Y+e-.66,.48,h-.56,
                   'glass' if i%3 else 'glass2')
            for j in range(1,5):
                b.box(s*(w-1.19),Y+.28+(e-.56)*j/5,h/2,.18,.089,h-.98,SS)
            b.box(s*(w-1.1),Y+.27,h/2,.82,.65,h,PC)
            # Silver envelope over the long sides. Each bay is slanted in its
            # own plane. The dark recessed strips continue onto the roof.
            X0=s*(w-.25)
            X1=s*d
            def side(u,v,eps=0.):
                return (X0*(1-v)+X1*v+s*eps, Y+e*u-4.76*v+(2.38*v if small else 0),
                        h+3.39+(H-2.91-h-3.39)*v)
            for k in range(7):
                v=k/7
                vv=(k+1)/7
                pts=[side(.027,v),side(.969,v),side(.969,vv),side(.027,vv)]
                b.face(pts if s==1 else pts[::-1],'metal' if k%2 else AL)
                b.beam(side(0,v),side(1,v),.074,.076,SS)
            b.beam(side(0,0,.04),side(0,1,.04),.36,.39,'glass3')
            for p in (.023,.977):
                b.beam(side(p,0,.14),side(p,1,.14),.17,.17,IV)
            b.beam(side(0,0,.086),side(1,0,.086),.44,.39,TR)
            b.beam(side(0,1),side(1,1),.46,.81,TR)
            b.beam((s*(w-.71),Y,h+.04),side(0,1),.54,.59,SS)
            b.box(s*(w-4.29),Y+e/2,h+1.78,.157,e-.12,3.61,'glass')
            for k in range(3):
                b.box(s*(w-4.10),Y+e*k/3,h+1.78,.26,.17,3.61,SS)
            b.box(s*(w-.41),Y+e/2,h+.89,.09,e, .086,'rail')
            for f in range(4):
                b.box(s*(w-.41),Y+f*e/4,h+.51,.075,.083,.92,SS)
        b.beam((s*(w-.25),t,h+3.37),(s*d,t-(2.38 if small else 4.76),H-2.9),.61,.69,IV)
        for i in range(4):
            b.box(s*(w-3.31),-t+i*t*.61,h+1.66,.74,.67,3.32,IV)
    # Both entrances have generous steps, intermediate landings and bronze railings.
    for s in (-1,1):
        f=Local(b,0,s*t,s*pi/2)
        _portals(f,-w*.76,w*.76,.07,20 if small else 36,h+.16,3.58)
        f.box(.37,0,h+3.87,1.07,w*1.84,.54,TR)
        _glazed(f,-w*.88,w*.88,h+4.22,H-3.24,16 if small else 28,2 if small else 4,.06)
        for j in range(8):
            u=-w*.88+1.76*w*j/7
            f.box(.61,u,h+2.02,.93,.68,3.66,IV)
        # The recess reads as a continuous blue slit inside a light shell.
        for i in (-1,1):
            xx=3.02 if small else 5.15
            f.beam((.8,i*(w-1.18),h+2.43),(s*-xx,i*(d-.71),H-.51),1.07,1.01,TR)
            f.beam((.71,i*(w-3.22),h+3.94),(s*-xx,i*(d-2.55),H-1.08),.57,.71,SS)
            f.box(.38,i*(w-3.56),h+2.01,2.1,3.13,3.7,DK)
        f.box(1.42,0,h+4.24,2.96,w*1.74,.64,'metal')
        f.box(.02,0,H-2.19,1.6,d*1.99,2.17,AL)
        for z in (H-3.15,H-2.05,H-1.36):
            f.box(.93,0,z,.36,1.95*d,.23,IV)
        run=28 if small else 34
        width=20 if small else 41
        start=l-t
        for j in range(run):
            x=start+(run-1-j)*.344+(1.32 if j<run//2 else 0)
            z=.128+(h+.012)*(j+1)/run
            f.box(x,0,z/2,.351,width,z,'paving')
            f.box(x+.161,0,z-.04,.04,width,.068,GRANITE)
            if j==run//2-1:
                f.box(x-.84,0,z*.5,1.35,width,z,TR)
        for j in range(-3,4):
            if small and abs(j)==1: continue
            y=j*width/6
            for k in range(2):
                a=start+(run//2*.344+1.32)*k
                u=a+run//2*.344
                z=h*(1-.5*k)+.95
                f.beam((a,y,z),(u,y,z-h*.5),.076,.09,'rail')
                for m in range(5):
                    f.box(a+(u-a)*m/4,y,z-h*.5*m/4-.45,.063,.073,1.02,'rail')
                if not k:
                    f.beam((u,y,z-h*.5),(u+1.32,y,z-h*.5),.073,.088,SS)
        for m in (-1,1):
            for k in range(4 if not small else 2):
                y=m*(width/2+2.1+k*4.63)
                f.box(start-.32,y,h+.53,.088,4.62,.096,SS)
                for j in (-1,0,1):
                    f.box(start-.32,y+j*1.67,h+.32,.068,.069,.52,SS)
    # Folded roof. The glints are raised metal seams; clerestories form the
    # narrow dark side of each fold rather than parallel painted rectangles.
    off=2.38 if small else 4.76
    for i in range(n):
        y=-t+i*e-off
        for side in (-1,1):
            def panel(x,v,dz=0):
                return side*x*d,y+v*e,H-2.22*x-1.19*abs(.805-v)/.805+dz
            for a,c,m in ((0,.748,'metal'),(.748,.805,'#507388'),(.805,1,'glass')):
                p=[panel(0,a),panel(1,a),panel(1,c),panel(0,c)]
                b.face(p if side==1 else p[::-1],m if m=='metal' else 'glass2')
                b.beam(panel(1,a),panel(1,c),.51,.48,IV)
            for j in range(1,9 if small else 15):
                x=j/(9 if small else 15)
                b.beam(panel(x,.018,.021),panel(x,.747,.021),.06,.056,AL)
                b.beam(panel(x,.81,.019),panel(x,.998,.019),.08,.081,SS)
            for v in (.017,.747):
                b.beam(panel(0,v),panel(1,v),.17,.156,IV)
            b.face([panel(0,1),panel(1,1),panel(1,1,-.93),panel(0,1,-.93)],'glass')
            if i==0:
                b.face([panel(1,0),panel(0,0),panel(0,0,-2.55),panel(1,0,-2.55)],'metal')
    b.box(0,t-off*.5,H-2.71,2*d,off+.73,.52,'metal')
    for s in (-1,1):
        b.box(s*(w*.76),l-4.48,h+.18,5.3,6.41,.59,'stone')
        _plant(b,s*(w*.76),l-4.48,h+.46,.94)
    b.finish()


def _fence(b,x,y,u,v,H):
    count=max(1,round(hypot(u-x,v-y)/3.59))
    for i in range(count+1):
        b.box(x+(u-x)*i/count,y+(v-y)*i/count,H*.5,.106,.106,H,'#315952')
    for j in range(7):
        z=.21+(H-.31)*j/6
        r=.068 if j in (0,6) else .018
        b.beam((x,y,z),(u,v,z),r,r,'#315952')
    for i in range(count*6):
        p=x+(u-x)*i/(6*count)
        q=y+(v-y)*i/(6*count)
        b.box(p,q,(H+.11)/2,.015,.015,H-.31,'#315952')


def _net(b,w,h):
    for s in (-1,1):
        b.cyl((s*w,0,.13),(s*w,0,h+.14),.073,'#365652',6)
    for j in range(8):
        z=h-j*.12
        b.beam((-w,0,z),(w,0,z),.036,.048,'white' if not j else DK)
    for i in range(-30,31):
        b.box(w*i/30,0,h-.42,.018,.02,.85,DK)


def _hoop(b,s):
    # Backboard, tubular rim and cantilever above the paint.
    y=s*13.01
    b.box(0,y,.35,1.46,.92,.48,'#38575d')
    b.box(0,y,1.34,.22,.31,2.49,'#288172')
    b.beam((0,y,2.43),(0,s*11.12,3.56),.21,.19,'#288172')
    b.beam((0,y,1.46),(0,s*11.12,3.08),.118,.132,'#288172')
    b.box(0,s*11.08,3.48,1.8,.089,1.05,'glass2')
    for k in (-1,1):
        b.box(.88*k,s*11.08,3.48,.052,.12,1.06,'white')
        b.box(.29*k,s*11.023,3.32,.043,.033,.43,'white')
    for z in (2.98,4.01):
        b.box(0,s*11.08,z,1.81,.12,.049,'white')
    b.box(0,s*11.023,3.55,.59,.035,.041,'white')
    b.box(0,s*10.97,3.05,.18,.29,.06,'#cd5226')
    _arc(b,0,s*10.76,.233,3.05,w=.057,m='#c94c22',n=15)
    for j in range(7):
        a=tau*j/7
        b.beam((.214*cos(a),s*10.76+.214*sin(a),3.05),
               (.141*cos(a),s*10.76+.141*sin(a),2.68),.017,.018,TR)


def _courts():
    # Resolve the unusual tapered end of the court compound in ref. 09.
    # The tennis courts share a continuous outer fence.
    tennis=Batch(ATH,'网球场 • 八联球场、球网与围网')
    for i in range(8):
        b=Local(tennis,*_map(241.62+11.16*i,507.94-.11*i),.0102)
        _block(b,-7.59,7.59,-15.7,15.7,.013,.116,'#4c917f')
        _slab(b,-5.47,5.47,-11.9,11.9,.134,'#3e7897')
        for d in (-1,1):
            for x in (4.115,5.48):
                _stripe(b,(x*d,-11.9),(x*d,11.9),.143,.076)
            _stripe(b,(-5.48,11.9*d),(5.48,11.9*d),.148,.075)
            _stripe(b,(-4.11,6.4*d),(4.11,6.4*d),.148,.075)
            _fence(b,-7.59,d*15.68,7.59,d*15.68,3.75)
            if not i%2:
                _light_mast(b,-7.24,d*15.34,11.86,3)
        _stripe(b,(0,-6.39),(0,6.39),.144,.079)
        _net(b,6.42,1.13)
        _fence(b,-7.589,-15.62,-7.589,15.62,3.37 if not i else 2.46)
        if i==7:
            _fence(b,7.589,-15.62,7.589,15.62,3.37)
    tennis.finish()
    balls=Batch(ATH,'室外篮排球场 • 三排篮架、隔离网、灯柱与排球网')
    for j,count in enumerate((7,7,9)):
        for i in range(count):
            u,v=252.8+12.71*i,535.18+20.23*j-.148*i
            b=Local(balls,*_map(u,v),.01166)
            _block(b,-8.645,8.645,-13.74,13.74,.013,.128,'#35565f')
            _slab(b,-7.36,7.36,-12.32,12.32,.147,'#476a71' if j%2 else '#3f6875')
            volley=j==2 and i>=5
            if volley:
                _slab(b,-5.62,5.62,-10.21,10.21,.155,'#a96257')
                _net(b,5.59,2.43)
                for s in (-1,1):
                    for y in (3,9):
                        _stripe(b,(-4.5,y*s),(4.5,y*s),.172,.073)
                    _stripe(b,(s*4.5,-9),(s*4.5,9),.173,.071)
            else:
                _stripe(b,(-7.31,0),(7.31,0),.171,.068)
                b.cyl((0,0,.147),(0,0,.169),1.68,'#ac6251',18)
                _arc(b,0,0,1.68,.185,w=.074,n=24)
                for s in (-1,1):
                    _slab(b,-2.43,2.43,min(s*7.21,s*12.31),max(s*7.21,s*12.31),.154,'#ba644f')
                    _stripe(b,(-7.31,12.31*s),(7.31,12.31*s),.167,.075)
                    _stripe(b,(s*7.3,-12.33),(s*7.3,12.33),.173,.075)
                    _stripe(b,(-2.43,s*7.21),(2.43,s*7.21),.169,.076)
                    for k in (-1,1):
                        _stripe(b,(2.43*k,s*7.21),(2.43*k,s*12.31),.17,.072)
                        _stripe(b,(6.31*k,s*10.76),(6.31*k,s*12.31),.17,.068)
                    _arc(b,0,s*7.21,1.73,.186,w=.071,n=22)
                    _arc(b,0,s*10.76,6.31,.179,-pi if s==1 else 0,0 if s==1 else pi,.072,n=26)
                    _hoop(b,s)
            if j==0:
                _fence(b,-8.62,13.68,8.62,13.68,3.9)
            _fence(b,-8.62,-13.68,8.62,-13.68,3.9)
            if i in (0,2,5):
                _fence(b,-8.53,-13.7,-8.53,-1.59,3.66)
                _fence(b,-8.53,1.59,-8.53,13.7,3.66)
                _light_mast(b,-8.44,-2,11.96,3)
            if i==count-1:
                _fence(b,8.54,-13.7,8.54,13.7,3.73)
                _light_mast(b,8.36,-1.87,12.1,3)
    balls.finish()
