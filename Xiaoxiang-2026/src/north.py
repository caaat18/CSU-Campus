"""CSU · linked teaching courts on the north side of the lecture fans.

Envelope dimensions read from the 2024 nadir image.  The central circular
skylight is the origin.  Dimensions are working estimates, not survey data.
Window patterns and galleries follow the architect's published photographs.
"""
from math import cos, sin, pi, tau, sqrt, ceil
from random import Random
from kit import Batch, tree

GROUP = '02 综合教学楼'
P, H = 4.4, 4.2                     # open ground floor, typical upper storey
TOP, LOW = P + H*5, P + H*4
RAND = Random(4527)
GLASS = ['glass','glass','glass3','window','glass','window2','glass2']

class Building(Batch):
    """Match upper window spacing to plate 03. Keep the bridge datum unchanged."""
    def finish(self):
        if hasattr(self,'v'):
            self.v[:]=[(x,y,z-.104*max(0,z-8.6)) for x,y,z in self.v]
        return super().finish()

def new(name):
    category=Batch if name.startswith(('交通轴','庭院','桥廊')) else Building
    return category(GROUP,name)

def rect(b,x0,x1,y0,y1,z0,z1,mat):
    b.box((x0+x1)/2,(y0+y1)/2,(z0+z1)/2, x1-x0,y1-y0,z1-z0,mat)

def top(b,x0,x1,y0,y1,z,mat):
    b.face([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)],mat)

def grid(a,c,n):
    return [a+(c-a)*i/n for i in range(n+1)]

class Front:
    """Local horizontal and depth axes, positive depth always points out."""
    def __init__(self,b,side,station):
        self.b,self.side,self.d=b,side,station
        self.s=1 if side in 'NE' else -1
        self.x=side in 'NS'
    def p(self,u,v,z):
        q=self.d+self.s*v
        return (u,q,z) if self.x else (q,u,z)
    def box(self,u,d,z,w,t,h,m):
        self.b.box(*self.p(u,d,z),w if self.x else t,t if self.x else w,h,m)
    def face(self,u,d,z,w,h,m,slope=0):
        p=self.p
        vs=[p(u-w/2,d,z-h/2),p(u+w/2,d,z-h/2),
            p(u+w/2,d+slope,z+h/2),p(u-w/2,d+slope,z+h/2)]
        self.b.face(vs[::-1] if self.side in 'NW' else vs,m)

def base(b,xa,xb,ya,yb,n=5,mat='wall'):
    """Teaching rooms over an unenclosed undercroft."""
    roof=P+n*H
    rect(b,xa,xb,ya,yb,P-.16,roof,mat)
    rect(b,xa-.10,xb+.10,ya-.10,yb+.10,P-.51,P-.14,'stone')
    rect(b,xa-.20,xb+.20,ya-.20,yb+.20,.01,.165,'paving')
    for x in grid(xa+.45,xb-.45,max(1,round((xb-xa)/6.8))):
        for y in grid(ya+.48,yb-.48,max(1,round((yb-ya)/7.7))):
            b.box(x,y,P*.5,.7,.74,P,'concrete')
            b.box(x,y,.31,.76,.8,.32,'stone')
    return roof

def plant(b,x,y,z,s=1.0):
    """Condenser enclosure with a dark fan opening and rail stand."""
    b.box(x,y,z+.13*s,1.37*s,1.12*s,.26*s,'rail')
    b.box(x,y,z+.74*s,1.25*s,1.02*s,1.04*s,'metal')
    b.cyl((x,y,z+1.26*s),(x,y,z+1.34*s),.395*s,'dark',10)
    for i in range(-2,3):
        b.box(x,y+i*.129*s,z+1.355*s,.69*s,.029*s,.03*s,'steel')
    for dy in (-.514,.514):
        b.box(x,y+dy*s,z+.8*s,.99*s,.029*s,.66*s,'rail')

def membrane_panels(b,xa,xb,ya,yb,z,mat):
    """Darker construction joints, replacement sheets and a few low service runs."""
    rng=Random(round(xa*7321+ya*1679+z*389))
    w,d=xb-xa,yb-ya
    nx=max(1,round(w/6.37))
    ny=max(1,round(d/5.33))
    xx=grid(xa+.52,xb-.52,nx)
    yy=grid(ya+.52,yb-.52,ny)
    base={'roof':'#555457','gravel':'#777570','concrete':'#7f7c77'}.get(mat,'rail')
    colors={'roof':['#686665','roof','roof','#75706c','#6e6d70'],
            'gravel':['#908a87','gravel','gravel','#89847f','#85827f'],
            'concrete':['#a5a095','concrete','concrete','#aba69d','stone']}
    top(b,xx[0],xx[-1],yy[0],yy[-1],z+.158,base)
    for i,(a,c) in enumerate(zip(xx,xx[1:])):
        for j,(u,v) in enumerate(zip(yy,yy[1:])):
            t=rng.choice(colors.get(mat,[mat]))
            top(b,a+.042,c-.042,u+.041,v-.041,z+.161,t)
            # Occasional narrow repairs and a drip line down the longer arris.
            if rng.random()<.28:
                x=a+.089
                y=rng.uniform(u+.12,v-1.13)
                top(b,x,x+rng.uniform(.18,.58),y,y+1.07,z+.168,'gravel' if mat!='roof' else 'rail')
            if i>0 and i%3==0:
                b.box(a,(u+v)*.5,z+.201,.128,v-u,.087,'rail')
                b.box(a+.084,(u+v)*.5,z+.214,.063,v-u,.044,'metal')
    if w<20 or d<10:return
    # Keep the central lanterns and the roof areas around the stair cores clear.
    if xa<0<xb:return
    if ya<95 and w>46:
        y=ya+2.04
        length=min(w-9.7,14.83)
        x=xa+3.72
        for k in range(3):
            b.cyl((x,y+k*.232,z+.434),(x+length,y+k*.232,z+.434),.065,'steel',7)
        for u in grid(x,x+length,7):
            b.box(u,y+.239,z+.293,.179,.768,.257,'stone')
        b.box(x+length+.404,y+.223,z+.53,.802,.834,.747,'concrete')
        b.box(x+length+.404,y+.223,z+.936,.901,.925,.088,'metal')
    elif ya>100:
        u,v=xa+2.02,ya+1.93
        for k in range(rng.choice((2,3))):
            xx=u+1.47*k
            b.box(xx,v,z+.379,1.122,1.264,.43,'concrete')
            b.box(xx,v,z+.663,1.171,1.292,.163,'rail')
            for j in range(6):
                b.box(xx-.46+.182*j,v,z+.761,.074,1.229,.052,'steel')

def lid(b,xa,xb,ya,yb,z,mat='roof',hvac=0,edges='ENSW',height=.76):
    """Inset membranes, falls, parapets and metal cappings."""
    x,y=(xa+xb)*.5,(ya+yb)*.5
    w,d=xb-xa,yb-ya
    rect(b,xa,xb,ya,yb,z-.04,z+.155,mat)
    for side,station,k,width in [('S',ya,x,w),('N',yb,x,w),('W',xa,y,d),('E',xb,y,d)]:
        if side not in edges:continue
        f=Front(b,side,station)
        f.box(k,-.103,z+height*.5,width,.286,height,'wall')
        f.box(k,-.103,z+height,width+.085,.353,.088,'metal')
        f.box(k,-.41,z+.174,width-.63,.295,.032,'gravel' if mat=='concrete' else 'rail')
        f.box(k,.08,z-.03,width+.045,.125,.09,'stone')
    if ya>41 and w>8 and d>8:
        membrane_panels(b,xa,xb,ya,yb,z,mat)
    else:
        for j in grid(xa,xb,max(1,round(w/4.3)))[1:-1]:
            top(b,j-.031,j+.031,ya+.28,yb-.28,z+.167,'gravel')
        for j in grid(ya,yb,max(1,round(d/5)))[1:-1]:
            top(b,xa+.28,xb-.28,j-.031,j+.031,z+.169,'gravel')
    if w>10 and d>7:
        # Coping joints, drain shoes, roof patches and narrow metal flashings.
        rng=Random(int((xa+200)*227+yb*19))
        for side,v in [('N',yb-.11),('S',ya+.11)]:
            if side not in edges:continue
            for u in grid(xa+.71,xb-.71,ceil(w/2.33)):
                b.box(u,v,z+height+.048,.036,.36,.012,'rail')
        for px in grid(xa+.968,xb-.968,ceil(w/14.36)):
            for py in (ya+.81,yb-.81):
                b.box(px,py,z+.179,.544,.439,.037,'steel')
                for u in range(4):b.box(px-.153+.102*u,py,z+.203,.056,.31,.018,'dark')
        for i in range(ceil(w*d/137)):
            u,v=rng.uniform(xa+1.41,xb-1.41),rng.uniform(ya+1.54,yb-1.54)
            a,c=rng.uniform(.198,1.3),rng.uniform(.166,.68)
            top(b,u-a,u+a,v-c,v+c,z+.174+.001*i,
                rng.choice(('gravel','stone')) if mat!='roof' else rng.choice(('#76716e','#625f61')))
        if w>35:
            y0=ya+.856 if 'S' in edges else yb-.856
            for k in range(2):
                b.box(x,y0+.163*k,z+.487,w-2.3,.084,.112,'steel')
            for u in grid(xa+1.246,xb-1.246,round(w/2.77)):
                b.box(u,y0+.088,z+.318,.173,.505,.236,'concrete')
            for u in grid(xa+3.152,xb-3.152,max(1,round(w/28))):
                b.cyl((u,y0-.11,z+.161),(u,y0-.11,z+.978),.096,'rail')
                b.cyl((u,y0-.11,z+.978),(u,y0-.11,z+1.086),.168,'metal')
    if hvac:
        for j in range(hvac):
            plant(b,xb-1.56-j*1.56,yb-1.72,z+.155,RAND.uniform(.86,1.07))
        b.box(xb-hvac*.79-.68,yb-2.49,z+.33,hvac*1.58,.31,.28,'metal')

def air(f,u,depth,z):
    f.box(u,depth,z,.87,.39,.64,'ivory')
    f.box(u-.095,depth+.20,z,.53,.025,.5,'rail')
    for j in range(-2,3):f.face(u-.095,depth+.218,z+j*.092,.51,.029,'metal')
    f.box(u,depth,z-.375,1.04,.64,.113,'concrete')

def classroom(f,a,c,n=5,bays=0,relief=False,start=0):
    """Sun-side grid. Thin bars in the glazing plane are separate quads.
    Deep shading piers, sills, eyebrow boxes and sloping openers are solid."""
    bays=bays or max(1,round((c-a)/3.25))
    w=(c-a)/bays
    span=c-a
    center=(c+a)*.5
    z0=P+start*H
    for i,u in enumerate(grid(a,c,bays)):
        f.box(u,.212,z0+(n-start)*H*.5,.26,.445,(n-start)*H,'wall')
        if i%2==0:f.box(u,.441,z0+(n-start)*H*.5,.084,.055,(n-start)*H,'trim')
    for j in range(start,n):
        z=P+j*H
        f.box(center,.26,z+.069,span+.22,.53,.245,'trim')
        f.box(center,.242,z+.843,span,.39,.156,'wall')
        f.box(center,.234,z+3.73,span,.38,.18,'trim')
        f.face(center,.015,z+.356,span,.32,'stone')
        # alternating cantilevered window boxes and recessed service bays
        if relief and j==n-2:
            for i in range(0,bays,2):
                width=min(2,bays-i)*w
                m=a+i*w+width*.5
                if i%4==0:
                    f.box(m,.887,z+.465,width,1.47,.928,'concrete')
                    f.box(m,.845,z+3.53,width,1.56,.83,'wall')
                    f.box(m,1.65,z+3.962,width+.13,.27,.105,'trim')
                    f.box(m,.96,z+4.04,width,.96,.14,'gravel')
                    for t in (-1,1):
                        f.box(m+t*(width/2-.142),.89,z+1.97,.275,1.425,3.96,'wall')
                    f.face(m,1.452,z+1.96,width-.47,2.47,RAND.choice(('glass2','window2','mirr')))
                    f.box(m,1.59,z+.81,width,.349,.215,'trim')
                    for h in (1.15,2.66,3.13):
                        f.box(m,1.532,z+h,width-.34,.115,.1,'metal')
                    for t in grid(m-width/2+.27,m+width/2-.27,max(2,round(width/.99))):
                        f.box(t,1.502,z+2.04,.075,.143,2.3,'metal')
                else:
                    f.face(m,.47,z+2.0,width-.24,2.4,'glass3')
                    f.box(m,.84,z+.68,width,.22,1.15,'concrete')
                    for h in (.9,1.2,2.92):f.box(m,.86,z+h,width,.23,.074,'trim')
                    for t in grid(m-width/2+.15,m+width/2-.15,max(2,round(width/1.15))):
                        f.box(t,.551,z+2.03,.065,.135,2.28,'metal')
                    air(f,m+(.7 if width>4 else .15),.645,z+1.603)
            continue
        for i in range(bays):
            m=a+(i+.5)*w
            half=w*.5-.176
            f.face(m,.041,z+2.256,2*half,2.828,RAND.choice(GLASS))
            # Occasional roller blinds show through the recessed transom.
            if (i*7+j*13+round(a))%9 in (0,5):
                shade=.406+((i+j)%4)*.291
                f.face(m,.052,z+3.608-shade/2,half*1.94,shade,'#88867e' if i%2 else '#737677')
            for dx in (-.54,.54):
                f.box(m+dx*half,.174,z+2.248,.106,.288,2.737,'trim')
            f.face(m,.098,z+2.231,.056,2.69,'metal')
            for dz in (1.42,3.103):
                f.box(m,.155,z+dz,2*half,.237,.106,'trim')
            if RAND.random()<.212:
                f.face(m+.767*half,.492,z+2.24,.425*half,1.514,'window3',-.368)
                f.box(m+.767*half,.492,z+1.485,.46*half,.054,.067,'metal')
                for k in (.554,.975):
                    f.b.beam(f.p(m+k*half,.492,z+1.481),f.p(m+k*half,.124,z+2.995),.051,.062,'rail')
            if j==0 and i%5==1:air(f,m,.215,z+.391)
    f.box(center,.19,P+n*H-.06,span+.28,.475,.269,'trim')

def curtain(f,a,c,za,zb,pitch=1.39,mat='glass3'):
    mid=(a+c)*.5
    z=(za+zb)*.5
    f.box(mid,.05,z,c-a,.23,zb-za,mat)
    for u in grid(a,c,max(1,round((c-a)/pitch))):
        f.box(u,.203,z,.062,.108,zb-za,'rail')
    for h in grid(za,zb,max(1,round((zb-za)/1.91))):
        f.box(mid,.197,h,c-a,.094,.069,'steel')
    for u in (a,c):
        f.box(u,.22,z,.16,.49,zb-za+.32,'concrete')

def stair_tower(b,side,station,u,width,h,depth=3.7,span=1):
    f=Front(b,side,station)
    f.box(u,-depth/2,h*.5,width,depth,h,'stone')
    f.box(u,-depth/2,h+.08,width+.19,depth+.11,.158,'trim')
    f.box(u,-depth/2,h+.175,width-.42,depth-.46,.052,'roof')
    curtain(f,u-width*.5+.36,u+width*.5-.36,.24,h-.168,width*.26)
    for k in (-1,1):
        f.box(u+(width/2-.18)*k,.148,h*.5,.32,.394,h,'wall')
    if span:f.box(u,.155,h-.06,width,.41,.2,'wall')

def gallery_rail(f,a,c,d,z):
    w,m=c-a,(a+c)/2
    for h in (.13,.975):f.box(m,d,z+h,w,.056,.061,'rail')
    for t in grid(a,c,max(1,round(w/1.6))):
        f.box(t,d,z+.525,.052,.055,.961,'rail')
    for h in (.28,.475,.67): f.face(m,d-.035,z+h,w,.025,'steel')

def lattice(f,a,c,d,z):
    """The small rhombus grille in the architect's 29/30 photographs."""
    mid=(a+c)/2
    w=c-a
    for i in range(11):
        dz=(i-5)*.202
        f.face(mid,d,z+dz,w,.06,'steel')
    for i in range(3):
        m=a+(i+.5)*w/3
        for sign in (-1,1):
            f.box(m+sign*(w/6-.236),d,z,.076,.09,2.03,'metal')
        r=min(.665,w*.119)
        q=[f.p(m+cos(t*pi/2)*r,d+.066,z+sin(t*pi/2)*r) for t in range(4)]
        f.b.face(q[::-1] if f.side in 'NW' else q,'window')
        for s,t in zip(q,q[1:]+q[:1]):f.b.beam(s,t,.094,.074,'metal')

def gallery(f,a,c,n=5,d=2.55,brow=False):
    """Deep outdoor access galleries. Raking top storey faces the main axis."""
    mid=(a+c)/2
    w=c-a
    bays=max(1,round(w/6.56))
    for t in grid(a,c,bays):
        h=P+n*H if not brow else P+(n-1)*H
        f.box(t,d-.26,h/2,.8,.674,h,'wall')
        f.box(t,d-.26,.41,.85,.733,.637,'stone')
    for j in range(n):
        z=P+j*H
        f.box(mid,d/2-.011,z-.177,w+.27,d+.087,.349,'stone')
        f.box(mid,d-.04,z-.269,w+.38,.21,.367,'wall')
        if j==n-1 and brow:break
        for k in range(2*bays):
            p=a+(k+.5)*w/(2*bays)
            if k%2:
                f.face(p-.48,.028,z+1.486,1.11,2.972,'window3')
                f.face(p+.761,.026,z+2.042,.92,1.86,'glass')
            else:f.face(p,.026,z+2.016,2.215,1.98,RAND.choice(GLASS))
            f.face(p,.05,z+2.657,2.21,.078,'metal')
        gallery_rail(f,a,c,d-.35,z)
        if j==n-2 and brow:
            for k in range(bays):
                l=a+w*k/bays+.29
                lattice(f,l,l+w/bays-.58,d-.23,z+2.07)
            f.box(mid,d-.20,z+3.47,w,.41,.34,'wall')
    if not brow:
        f.box(mid,d/2,P+n*H-.182,w+.32,d+.23,.365,'wall')
        f.box(mid,d-.08,P+n*H+.251,w+.35,.29,.53,'concrete')
        return
    z=P+(n-1)*H
    f.box(mid,d/2,z+H*.5,w+.16,d,H,'wall')
    s=1.02
    f.face(mid,d+.038,z+H*.5,w+.28,H,'wall',s)
    for edge in (a-.13,c+.13):
        tri=[f.p(edge,d-.035,z),f.p(edge,d+s+.046,z+H),f.p(edge,d-.048,z+H)]
        f.b.face(tri[::-1] if (edge>mid)^(f.side in 'NW') else tri,'wall')
    f.box(mid,(d+s)/2,z+H-.028,w+.36,d+s+.28,.34,'trim')
    f.box(mid,d+s-.082,z+H+.339,w+.15,.31,.71,'wall')
    f.box(mid,d+s-.084,z+H+.732,w+.22,.39,.088,'metal')
    for i in range(4*bays):
        u=a+(i+.5)*w/(4*bays)
        f.face(u,d+.06+s*.135,z+H*.5,w/(4*bays)*.735,H*.73,'glass3',s*.73)
        for q in (.17,.224,.278,.741,.795,.849):
            f.face(u,d+.079+s*q,z+H*q,w/(4*bays)*.75,.075,'steel',s*.018)

def service_stairs(f,u,d,n):
    """Open switchback stairs seen between the solid corner and the lift."""
    for j in range(n):
        z=P+j*H
        for k in (0,1):
            start=u-2.43+4.86*k
            end=2*u-start
            a=z+H*k*.5
            t=d+k*1.58
            f.b.beam(f.p(start,t,a-.11),f.p(end,t,a+H*.5-.11),1.59,.212,'wall')
            f.b.beam(f.p(start,t+.736,a+1.02),f.p(end,t+.736,a+H*.5+1.02),.07,.07,'rail')
            f.box(end,d+.79,a+H*.5-.11,1.16,3.16,.214,'concrete')
            for idx in range(12):
                s=(idx+.5)/12
                f.box(start+s*(end-start),t,a+s*H/2,.408,1.575,.176,'paving')
                if idx%2==0:f.box(start+s*(end-start),t+.736,a+s*H/2+.56,.049,.05,.972,'rail')

def end_steps(b,sgn,x):
    """The last two upper floors step back twice at either end of the long bar."""
    side='E' if sgn==1 else 'W'
    for i,(width,j0,j1) in enumerate([(6.2,0,3),(3.2,3,4)]):
        xa,xb=sorted((x,x+width*sgn))
        if i==0:base(b,xa,xb,-7.15,-.73,j1)
        else:rect(b,xa,xb,-7.15,-.73,P+j0*H,P+j1*H,'wall')
        classroom(Front(b,'S',-7.15),xa+.128,xb-.128,j1,bays=2-i,start=j0)
        classroom(Front(b,side,x+width*sgn),-7.03,-.86,j1,bays=2,start=j0)
        lid(b,xa,xb,-7.15,-.73,P+j1*H,'gravel',edges=side+'S',height=.38)
    classroom(Front(b,side,x),-7.03,-.86,5,bays=2,start=4)
    # The blade is opaque to the south and glazed at its narrow end.
    t=13.0
    xa,xb=sorted((x,x+sgn*t))
    rect(b,xa,xb,-.812,3.408,.12,TOP+.87,'wall')
    lid(b,xa,xb,-.812,3.408,TOP+.87,'gravel',height=.21)
    f=Front(b,side,x+sgn*t)
    curtain(f,-.393,3.004,.29,TOP+.57,1.221)
    f.box(1.3,.07,TOP+.71,4.32,.478,.27,'wall')
    service_stairs(Front(b,'N',3.408),x+sgn*4.14,1.05,5)
    for dx in (2.08,4.94,7.05):
        h=RAND.uniform(1.12,2.41)
        x1=x+dx*sgn
        b.box(x1,.72,TOP+1+h*.5,.648,.543,h,'tile' if dx==4.94 else 'metal')
        b.box(x1,.72,TOP+1+h,.75,.65,.157,'rail')

def south_bar():
    # The composition is intentionally offset, especially the two outboard stair towers.
    for side,x0,x1,n,st in [('西',-79.0,-12.6,21,-71.5),('东',12.6,84.77,22,47.03)]:
        b=new('南楼 · '+side+'翼 | 灰砖列柱与凸窗')
        base(b,x0,x1,-7.15,4.56)
        classroom(Front(b,'S',-7.15),x0+.1,x1-.1,5,n,True)
        lid(b,x0,x1,-7.15,8.13,TOP,'roof' if x0<0 else 'concrete',edges='SEW')
        gallery(Front(b,'N',4.56),x0+.48,x1-.48,5,2.63,True)
        # Blank stair spandrel frames the full-height strip of glass.
        stair_tower(b,'S',-9.62,st,4.467,TOP+1.644,9.22)
        end_steps(b,-1 if x0<0 else 1,x0 if x0<0 else x1)
        for x in grid(x0+2.31,x1-2.31,7):
            b.cyl((x,6.28,TOP+.14),(x,6.28,TOP+.802),.119,'steel',6)
            b.cyl((x,6.28,TOP+.8),(x,6.28,TOP+.93),.187,'metal',8)
        # Narrow rainwater downpipes in the recesses between pilasters.
        for x in grid(x0+.11,x1-.15,n)[2::5]:
            b.cyl((x+.116,-7.681,.216),(x+.116,-7.681,TOP+.087),.071,'steel',7)
            for z in grid(.55,TOP-.4,12):
                b.box(x+.116,-7.657,z,.169,.213,.064,'rail')
        end=x0-10.243 if x0<0 else x1+10.243
        for j in range(2):
            b.box(end+j,1.832,TOP+2.324,.527,.57,2.665,'#984f38' if j else 'trim')
            b.box(end+j,1.832,TOP+3.733,.711,.712,.167,'rail')
        b.finish()
    b=new('南楼 · 双核与开放圆厅')
    # Paired dark slots on either side of a stack of circular decks.
    for s in (-1,1):
        stair_tower(b,'S',-9.971,10.73*s,4.366,TOP+2.632,16.711)
        x0,x1=sorted((s*8.96,s*13.1))
        curtain(Front(b,'N',6.748),x0+.26,x1-.28,.29,TOP+2.428,1.227)
        b.box(s*13.34,-5.04,TOP/2,1.34,8.9,TOP,'concrete')
        for k in range(4):
            plant(b,s*(9.581+1.615*(k%2)),-7.64+1.68*(k//2),TOP+2.802,1.1)
        for k in range(3):
            t=-5.52+1.99*k
            b.box(s*11.314,t,TOP+4.238,1.19,1.33,2.984,'ivory')
            b.box(s*11.314,t,TOP+5.738,1.223,1.345,.142,'steel')
            for u in range(8):
                b.box(s*11.924,t,TOP+3.541+.14*u,.029,1.19,.049,'rail')
    for j in range(6):
        z=P+j*H
        b.cyl((0,0,z-.368),(0,0,z+.007),8.49,'trim',48)
        rect(b,-9.1,9.1,-2.06,2.06,z-.34,z,'wall')
        if j<5:
            # Slightly recessed landing, dark core and crescent-shaped balconies.
            b.cyl((0,0,z),(0,0,z+H-.32),5.585,'glass3',40)
            for k in range(20):
                t=tau*k/20
                b.box(5.612*cos(t),5.612*sin(t),z+1.85,.086,.08,3.756,'metal',t)
            for k in range(48):
                t,u=tau*k/48,tau*(k+1)/48
                for h in (.145,.97):
                    b.beam((8.34*cos(t),8.34*sin(t),z+h),(8.34*cos(u),8.34*sin(u),z+h),.056,.059,'steel')
                b.box(8.34*cos(t),8.34*sin(t),z+.53,.065,.067,1.058,'steel',t)
    for k in range(8):
        t=tau*(k+.5)/8
        x,y=7.926*cos(t),7.926*sin(t)
        b.cyl((x,y,.02),(x,y,TOP),.327,'concrete',12)
    # Portal lintels and uninterrupted shadow gap.
    for s in (-1,1):
        b.box(0,8.63*s,TOP-.173,17.33,.697,1.873,'wall')
        b.box(0,8.63*s,TOP+.731,17.46,.834,.16,'metal')
        b.box(0,8.63*s,TOP-.94,17.38,.708,.145,'stone')
        for x in (-7.53,7.53):
            b.box(x,7.34*s,TOP/2,.48,2.0,TOP,'stone')
    b.finish()
    b=new('南楼 · 圆形棋盘采光顶')
    z=TOP+.25
    b.cyl((0,0,TOP-.02),(0,0,z),7.486,'concrete',56)
    b.cyl((0,0,z),(0,0,z+.12),7.274,'glass2',56)
    for i in range(-5,6):
        u=i*1.364
        h=2*sqrt(7.27**2-u**2)
        b.box(0,u,z+.208,h,.139,.18,'metal')
        b.box(u,0,z+.201,.139,h,.18,'metal')
        for j in range(-5,6):
            x,y=u+.682,(j+.5)*1.364
            if x*x+y*y<6.866**2:
                b.box(x,y,z+.134,1.225,1.225,.034,RAND.choice(['glass','glass2','glass2','tin']))
                if RAND.random()<.43:
                    b.cyl((x,y,z+.158),(x,y,z+.197),.469,'rail',10)
    for k in range(56):
        t,u=tau*k/56,tau*(k+1)/56
        b.beam((7.331*cos(t),7.331*sin(t),z+.115),(7.331*cos(u),7.331*sin(u),z+.115),.177,.388,'trim')
    b.finish()

def connector(b,x,y0,y1,n=5,w=3.7):
    """Open multi-level links within the courts."""
    for dy in (y0+.16,y1-.16):
        for dx in (-w/2,w/2):
            b.box(x+dx,dy,(P+H*n)*.5,.47,.51,P+H*n,'wall')
    for j in range(n+1):
        z=P+j*H
        b.box(x,(y0+y1)/2,z-.174,w+.32,y1-y0,.35,'wall')
        if j<n:
            for side,dx in [('W',-w/2),('E',w/2)]:
                gallery_rail(Front(b,side,x+dx),y0,y1,0,z)
    lid(b,x-w*.5,x+w*.5,y0,y1,P+H*n,'gravel',edges='EW',height=.39)

def entry(b,xa,xb,ys,depth,h,n,facing):
    """Broad flight with stone cheek walls and thin tubular handrails."""
    d=1 if facing=='N' else -1
    q=(xb+xa)*.5
    for i in range(n):
        z=.15+(h-.15)*(1-i/n)
        b.box(q,ys+(i+.5)*d*depth/n,z*.5,xb-xa,depth/n+.001,z,'paving')
    for x in (xa,q,xb):
        b.beam((x,ys,h+.91),(x,ys+d*depth,1.054),.077,.072,'rail')
        for t in grid(0,1,5):
            z=h-(h-.146)*t
            b.cyl((x,ys+d*depth*t,z-.16),(x,ys+d*depth*t,z+.914),.036,'rail',6)

def corner_stairs(b,shaft,y0,east):
    """Return flights against the glazed lift, viewed obliquely on plates 2 and 6."""
    s=1 if east else -1
    # The lift's outer side is at shaft - s*1.075. Allow a slim reveal before the stair.
    x=shaft+s*.878
    width=3.81
    a=y0-(6.92 if east else 6.12)
    v0,v1=a+1.281,y0-1.264
    h=LOW+1.18
    d=y0-a
    rect(b,x-width/2-.27,x+width/2+.27,a-.56,y0+.07,.007,.153,'paving')
    for px in (x-width*.455,x+width*.455):
        for py in (a+.197,y0-.21):
            b.box(px,py,h/2,.288,.334,h,'concrete')
            b.box(px,py,.427,.388,.432,.592,'stone')
    for i in range(5):
        z=.153 if i==0 else P+(i-1)*H
        end=P+i*H
        mid=(z+end)*.5
        for j in (0,1):
            start,finish=(z,mid) if not j else (mid,end)
            py,qy=(v1,v0) if not j else (v0,v1)
            px=x+(.941 if j else -.941)*s
            dz=finish-start
            # Inclined reinforced concrete waist and stair nosings.
            b.beam((px,py,start-.116),(px,qy,finish-.116),1.772,.226,'wall')
            for step in range(12):
                t=(step+.5)/12
                y=py+(qy-py)*t
                u=start+dz*(step+1)/12
                b.box(px,y,u-.115,1.773,abs(qy-py)/12+.001,.229,'paving')
                b.box(px,y+(py-qy)*.035,u+.006,1.774,.042,.018,'stone')
            for dx in (-.808,.808):
                for rise in (.442,1.081):
                    b.beam((px+dx,py,start+rise),(px+dx,qy,finish+rise),.065,.085,'rail')
                for f in grid(0,1,6):
                    b.box(px+dx,py+(qy-py)*f,start+f*dz+.531,.056,.064,1.19,'rail')
        for yy,zz in [((a+v0)*.5,mid),((v1+y0)*.5,end)]:
            b.box(x,yy,zz-.167,width,1.291,.331,'wall')
            b.box(x,yy,zz-.369,width,.264,.247,'concrete')
            for k in (-1,1):
                gallery_rail(Front(b,'E' if k==1 else 'W',x+k*1.749),yy-.633,yy+.633,0,zz)
        gallery_rail(Front(b,'S',a+.103),x-1.74,x+1.74,0,mid)
        f=Front(b,'S',y0)
        f.face(x,.02,end+1.33,1.72,2.66,'glass3')
        f.box(x,.077,end+1.33,.068,.13,2.66,'metal')
        f.box(x,.071,end+2.65,1.82,.127,.126,'trim')
    # A thin parapet on the return landing; avoid closing off the outer stair.
    l,r=sorted((x-1.703*s,x-.127*s))
    gallery_rail(Front(b,'S',v1),l,r,0,LOW)
    for dx in (-1.735,1.735):
        b.box(x+dx,(y0+a)/2,LOW+1.105,.158,d,.177,'stone')

def main_court():
    for side,x0,x1,yt,shaft,link in [('西',-68.16,-14.93,'roof',-75.48,-42.46),
                                      ('东',14.53,90.52,'concrete',96.63,63.48)]:
        east=shaft>0
        b=new('北楼 · '+side+'院 | 中轴外廊与斜顶窗')
        base(b,x0,x1,51.12,62.55)
        gallery(Front(b,'S',51.12),x0+.39,x1-.39,5,2.92,True)
        classroom(Front(b,'N',62.55),x0+.14,x1-.14)
        lid(b,x0,x1,47.28,62.55,TOP,yt,2,'NEW')
        b.finish()
        b=new('北楼 · '+side+'院 | 教室与院内回廊')
        base(b,x0,x1,78.62,91.35)
        classroom(Front(b,'N',91.35),x0+.11,x1-.11)
        gallery(Front(b,'S',78.62),x0+.357,x1-.357,5,2.456)
        lid(b,x0,x1,76.17,91.35,TOP,'concrete',2,'NEW')
        connector(b,link,62.31,78.73,5,4.01)
        for u in ((31.16,78.11) if east else (-53.92,-25.1)):
            # The north facade alternates projecting strips with exposed return walls.
            base(b,u-5.27,u+5.27,91.274,93.144)
            classroom(Front(b,'N',93.144),u-5.155,u+5.155,bays=3)
            lid(b,u-5.27,u+5.27,91.38,93.144,TOP+.07,'concrete',edges='NEW')
        b.finish()
        b=new('北楼 · '+side+'院 | 端翼与双梯核')
        edge='E' if east else 'W'
        inv='W' if east else 'E'
        l,r=(90.4,102.22) if east else (-78.97,-68.01)
        y0,y1=(55.84,90.86) if east else (54.19,82.05)
        base(b,l,r,y0,y1)
        out,inside=(r,l) if east else (l,r)
        # The two insulated stair cores extend beyond the side facade.
        classroom(Front(b,edge,out),y0+5.31,y1-5.39,5,bays=6 if east else 5)
        gallery(Front(b,inv,inside),62.3,76.64,5,2.173)
        lid(b,l,r,y0,y1,TOP,'concrete' if east else 'gravel',3)
        for y in (y0+2.421,y1-2.363):
            stair_tower(b,edge,out+(1.553 if east else -1.553),y,5.24,TOP+1.241,6.144)
        # Recessed stair behind a blank wall, backed by a glazed corner lift.
        stair_tower(b,'S',47.91,shaft-(3.15 if east else -3.15),4.15,TOP+1.632,10.24)
        if east:
            base(b,91.3,94.96,51.88,56.15)
            classroom(Front(b,'S',51.88),91.48,94.75,5,bays=1)
            classroom(Front(b,'N',90.86),91.06,102.06,5,bays=3)
        else:
            service_stairs(Front(b,'W',-67.77),84.58,1.06,4)
            connector(b,-66.97,81.42,91.25,4,4.84)
        corner_stairs(b,shaft,y0,east)
        b.finish()

    b=new('北楼 · 南门高廊与采光中庭')
    base(b,-15.09,14.94,54.55,78.04)
    base(b,-15.11,14.92,77.95,89.15)
    lid(b,-15.05,14.94,54.55,88.96,TOP,'concrete',edges='NS')
    # Light projecting portal between twin blue-grey stair towers.
    stair_tower(b,'S',46.69,-12.21,5.633,TOP+2.43,12.32)
    stair_tower(b,'S',46.69,11.74,5.777,TOP+2.43,12.32)
    for x in (-7.97,-5.5,-2.78,0,2.78,5.5,7.97):
        b.cyl((x,48.37,.07),(x,48.37,TOP-.43),.316,'trim',12)
        b.cyl((x,48.37,.08),(x,48.37,2.017),.43,'stone',12)
    curtain(Front(b,'S',54.494),-10.34,9.65,1.604,TOP-.37,1.598,'glass')
    rect(b,-9.91,9.9,47.58,54.76,.09,1.72,'paving')
    entry(b,-8.94,8.99,47.58,3.39,1.72,10,'S')
    rect(b,-10.3,10,47.25,54.74,TOP-.558,TOP+.325,'trim')
    for x in (-15.51,15.19):
        b.box(x,50.8,TOP*.5,.47,8.78,TOP,'stone')
    # Glass tiles in a broad rectangular roof lantern, aligned with the main axis.
    rect(b,-10.17,9.52,51.72,62.3,TOP+.312,TOP+.529,'glass2')
    for x in grid(-10.17,9.52,13):
        b.box(x,57.01,TOP+.56,.073,10.62,.118,'metal')
    for y in grid(51.72,62.3,7):
        b.box(-.325,y,TOP+.58,19.69,.067,.106,'metal')
    for x in (-6.25,6.25):
        b.box(x,68.29,TOP+.389,6.21,6.25,.462,'roof')
        for d in (-1.45,1.45):
            for v in (-1.45,1.45):plant(b,x+d,68.29+v,TOP+.622,1.65)
    for x in (-11.53,11.36):
        base(b,x-3.38,x+3.38,89.02,90.68)
        curtain(Front(b,'N',90.68),x-3.03,x+3.03,.2,TOP)
        lid(b,x-3.38,x+3.38,89.08,90.68,TOP+.028,'gravel')
    curtain(Front(b,'N',89.18),-8.13,7.98,3.01,TOP-.6)
    rect(b,-7.85,7.8,89.3,94.57,7.96,8.27,'glass2')
    for x in grid(-7.79,7.78,7):
        b.box(x,91.99,8.313,.09,5.27,.11,'metal')
    for x in (-7.06,7.06):
        b.cyl((x,93.79,.07),(x,93.79,8.25),.237,'metal')
    b.finish()

def northern_suites():
    # Small offsets in the northern silhouette are intentional. Their inner
    # corners stay open above the courtyards and are linked by galleries.
    outlines=[
       ('西翼',-54.27,-22.02,119.18,142.04,4,'SN','gravel'),
       ('西横翼',-68.23,-56.15,102.74,132.44,4,'WS','concrete'),
       ('西院转角',-58.4,-53.98,125.28,138.24,4,'N','gravel'),
       ('中段',-22.1,22.07,117.85,145.82,4,'SN','concrete'),
       ('东侧梯核',22.01,29.9,121.97,144.56,4,'N','gravel'),
       ('东院北段',29.86,61.43,130.88,145.02,4,'SN','concrete'),
       ('东院次段',61.3,72.3,128.34,142.58,4,'SN','concrete'),
       ('东院末段',72.22,83.24,124.13,139.86,4,'SN','concrete'),
       ('东院侧翼',83.1,90.09,106.68,127.67,4,'ES','concrete'),
       ('东院南段',34.0,83.28,105.98,119.96,4,'SN','concrete'),
       ('东院回廊',30.2,42.98,119.93,133.03,3,'W','gravel')]
    for i,(name,a,c,y,t,n,faces,roof) in enumerate(outlines):
        b=new('后排 · '+name)
        z=base(b,a,c,y,t,n,'concrete' if i==4 else 'wall')
        lid(b,a,c,y,t,z+i*.006,roof,2 if i in [0,1,3,5,9] else 0)
        for side,station,l,r in [('S',y,a,c),('N',t,a,c),('E',c,y,t),('W',a,y,t)]:
            if side not in faces:continue
            if i==3 and side=='S':
                classroom(Front(b,side,station),-21.92,-6.01,n)
                classroom(Front(b,side,station),6.01,21.91,n)
                curtain(Front(b,side,station),-5.81,5.81,.18,z,1.52)
                b.box(0,115.72,P-.06,12.08,4.6,.32,'metal')
                b.box(0,115.7,P+.14,11.64,4.22,.092,'glass2')
                for x in (-5.61,5.61):b.box(x,114.08,P*.5,.442,.53,P,'concrete')
            else:
                classroom(Front(b,side,station),l+.23,r-.23,n)
        if i==3:
            stair_tower(b,'S',116.34,-21.95,4.194,z+1.344,7.61)
            stair_tower(b,'S',116.34,22.3,4.394,z+1.344,7.61)
            for x in (-9.91,11.18):
                b.box(x,126.87,z+.49,7.27,6.25,.64,'roof')
                for x1 in (-2.17,0,2.17):
                    b.box(x+x1,126.87,z+1.081,1.455,5.21,.605,'glass2')
        if i==1:stair_tower(b,'E',-53.37,108.86,4.41,z+.795,7.149)
        if i==9:
            stair_tower(b,'S',103.62,35.22,5.68,z+.73,8.214)
            stair_tower(b,'S',103.66,73.77,4.23,z+.58,7.577)
        b.finish()
    b=new('后排 · 退台与侧窗')
    gallery(Front(b,'E',-56.15),110.2,119.1,4,2.22)
    gallery(Front(b,'W',83.1),120.53,125.56,4,2.5)
    connector(b,45.72,119.8,131.1,3,3.51)
    for i,x in enumerate((-42.,-29.,31.,44.,56.,71.)):
        d=142.05 if i<2 else (145.1 if i<5 else 142.69)
        h=LOW - H*(i%2)
        b.box(x,d+.24,h*.5,5.8,1.01,h,'wall')
        classroom(Front(b,'N',d+.745),x-2.66,x+2.66,4-i%2,2)
        lid(b,x-2.86,x+2.86,d-.17,d+.757,h,'gravel',edges='NEW',height=.37)
    b.finish()

def skywalk(b,x,a,c,w=3.64,z=8.6,main=False):
    h=3.975
    t=(a+c)*.5
    d=c-a
    k=2*round(d/4.15)
    rect(b,x-w*.5,x+w*.5,a,c,z-.25,z,'paving')
    top(b,x-w*.5,x+w*.5,a,c,z+h,'glass2')
    b.box(x,t,z+.017,.151,d,.028,'tile')
    for j,u in enumerate(grid(a,c,k)):
        b.box(x,u,z-.285,w+.04,.163,.195,'rail')
        b.box(x,u,z+h-.176,w+.154,.093,.163,'rail')
        if j<k:
            for y in grid(u,u+d/k,10)[:-1]:b.box(x,y,z-.285,w-.085,.083,.084,'metal')
    for s in (-1,1):
        px=x+s*w*.5
        f=Front(b,'W' if s<0 else 'E',px)
        gallery_rail(f,a,c,-.254,z)
        for q in (-.145,h-.125):b.box(px,t,z+q,.16,d,.22,'dark')
        for j,u in enumerate(grid(a,c,k)):
            sign=(-1)**j
            b.box(px,u,z+h*.5,.092,.079,h,'dark')
            if j<k:
                b.beam((px,u,z+.5*h*(1-sign)),(px,u+d/k,z+.5*h*(1+sign)),.144,.115,'dark')
                # Reflective transoms are opaque. Leave the clear field open
                # so the aerial haze pass does not pick a random depth per ray.
                f.face(u+.5*d/k,.065,z+h-.29,d/k-.011,.352,'mirr')
                f.face(u+.5*d/k,.065,z+.323,d/k-.011,.483,'glass')
                f.box(u+.5*d/k,.068,z+h*.5,.043,.045,h-.142,'rail')
    for y in ([12.156,43.42] if main else [a+2.154,c-2.154]):
        b.box(x,y,.225,w+.319,2.08,.298,'concrete')
        for dx in (-w*.449,w*.449):
            for s in (-1,1):
                b.cyl((x+dx,y+s*.716,.32),(x+dx,y+s*.773,z-.12),.113,'dark',7)
            b.cyl((x+dx,y-.736,.32),(x+dx,y+.782,z-.12),.091,'dark',7)

def links():
    b=new('桥廊 · 八字钢桁架与金属板底')
    for x in [-16.6,15.8]:skywalk(b,x,4.405,51.396,3.63,main=True)
    for x,y0,y1,w in [(-51.47,91.114,119.38,3.089),(-.543,88.747,118.24,8.16),
                       (22.84,91.15,122.144,3.883),(64.49,91.21,106.16,3.556)]:
        skywalk(b,x,y0,y1,w)
    b.finish()

def planter(b,x,y,w,d,h=.32,mat='grass'):
    b.box(x,y,h/2,w,d,h,'stone')
    b.box(x,y,h+.042,w+.044,d+.044,.09,'#8b6950')
    b.box(x,y,h+.088,w-.46,d-.46,.073,mat)

def lamp(b,x,y):
    b.cyl((x,y,.117),(x,y,3.21),.073,'rail',8)
    b.cyl((x,y,2.967),(x,y,3.195),.15,'glow_walk',8)
    import lamps
    lamps.point('中庭步灯',(x,y,2.88),46,.29)
    b.cyl((x,y,3.19),(x,y,3.276),.293,'rail',8)

def tent(b,x,y):
    for s in (-1,1):
        for v in (-1,1):
            b.box(x+s*1.384,y+v*1.384,1.208,.064,.064,2.23,'metal')
    p=[(x+u,y+v,2.319) for u,v in [(-1.49,-1.49),(1.49,-1.49),(1.49,1.49),(-1.49,1.49)]]
    for l,r in zip(p,p[1:]+p[:1]):
        b.face([l,r,(x,y,3.4)],'#c7322e')
        b.beam(l,r,.078,.279,'#b42425')
    b.box(x,y,.97,1.85,.722,.128,'paving')
    for d in (-.7,.7):b.box(x+d,y,.56,.195,.47,.84,'steel')

def grounds():
    b=new('交通轴 · 双排树池和中央铺装')
    for y in (19,36.6):
        for xa,xb in [(-97,-14.3),(14.3,104)]:
            top(b,xa,xb,y-2.8,y+2.8,.05,'asphalt')
            for s in (-1,1):
                b.box((xa+xb)/2,y+s*2.788,.1,xb-xa,.115,.109,'stone')
        top(b,-14.3,14.3,y-2.8,y+2.8,.05,'concrete')
    for y in (13.875,41.731):
        top(b,-97,104,y-2.235,y+2.235,.068,'paving')
    top(b,-97,104,21.8,33.8,.044,'plaza')
    top(b,-19.2,18.26,8.64,47.34,.077,'paving')
    top(b,-14.266,14.266,21.83,33.76,.099,'concrete')
    for x in (-5.11,5.11):
        top(b,x-1.81,x+1.81,8.65,47,.082,'gravel')
    for y in (19,36.6):top(b,-19.2,18.26,y-2.66,y+2.66,.086,'concrete')
    for x in grid(-14.25,14.25,14):
        top(b,x-.019,x+.019,21.851,33.748,.111,'stone')
    for y in grid(21.864,33.735,6):
        top(b,-14.251,14.251,y-.019,y+.019,.113,'stone')
    for x in (-3.06,0,3.06):
        for y in (24.98,30.51):tent(b,x,y)
    # Irregular canopy growth follows a regular grid of rectangular planters.
    for s,n in [(-1,9),(1,10)]:
        for i in range(n):
            x=s*(22.764+i*8.227)
            planter(b,x,27.837,6.26,10.847,.12)
            for y in (24.356,31.25):
                t=x+RAND.uniform(-.296,.355)
                tree(t,y,RAND.uniform(6.1,9.07),'tree',.21)
                for d in (-1.91,1.91):
                    tree(t+d,y+RAND.uniform(-.89,.75),RAND.uniform(.71,1.67),'bush',.21)
            for y in (11.55,43.88):
                if y<14 and abs(x)>46:continue
                planter(b,x,y,4.68,3.5,.239)
                tree(x,y,RAND.uniform(7.6,10.17),'tree',.337)
            if i%2==0:
                for y in (14.97,40.373):lamp(b,x+2,y)
    for x in (-9.84,9.84):
        for y in (12.18,42.47):
            planter(b,x,y,4.744,4.681)
            tree(x,y,RAND.uniform(8.16,10.62),'tree',.411)
    b.finish()
    b=new('庭院 · 老树平台与戏水方池')
    for a,c in [(-65.2,-45.36),(-39.96,-15.43),(15.16,60.68),(65.92,87.58)]:
        top(b,a-.17,c+.172,62.55,78.62,.073,'paving')
        for i,x in enumerate(grid(a+3.314,c-3.28,max(1,round((c-a-6.6)/6.811)))):
            for y in (66.69,72.232):
                if 21<x<34 and y>71:
                    planter(b,x,y,4.9,3.523,.11,'glass')
                else:
                    planter(b,x,y,4.34,3.8)
                    if i%2==int(y>71):tree(x,y,RAND.uniform(6.2,15.39),'tree',.424)
                    else:tree(x,y,RAND.uniform(1.08,2.14),'bush',.424)
    # The cross-path doubles back on the west as the final court widens.
    top(b,-95,103.04,93.972,97.237,.092,'paving')
    for x in (-51.47,-.54,22.84,64.49):
        top(b,x-1.53,x+1.53,88.356,123.06,.12,'tile')
    for y in (103.04,111.68):
        top(b,-55.47,32.23,y-.842,y+.842,.099,'paving')
    for a,c in [(-89,-55),(-46,-5),(5,19),(27,99)]:
        for x in grid(a,c,max(1,round((c-a)/6.73))):
            for y in ([100.76,107.69,114.06] if -54<x<29 else [100.76]):
                d=x+RAND.uniform(-.88,.712)
                if min(abs(d-u) for u in (-51.47,-.54,22.84,64.49))<3.28:continue
                tree(d,y,RAND.uniform(6.4,13.77),'tree')
                tree(d-1.135,y-.898,RAND.uniform(1.25,2.46),'bush')
    for y in grid(43.115,142.34,16):
        tree(-83.65+RAND.uniform(-1.03,.775),y,RAND.uniform(6.41,10.86),'tree')
        if y<66:tree(-89.56+RAND.uniform(-.61,.502),y,RAND.uniform(6.41,10.86),'tree')
    for y in grid(106.68,142.14,6):
        for x in (94.83,101.21):
            tree(x+RAND.uniform(-1.03,.775),y,RAND.uniform(5.1,9.9),'tree')
    for x in grid(-74.21,87.6,24):
        if abs(x)>23.66:
            tree(x,147.754,RAND.uniform(5.56,8.653),'tree')
    for x in grid(50.29,80.063,5):
        tree(x,123.567,RAND.uniform(3.84,7.783),'tree')
    b.finish()

def north_apron():
    """Plate 07, u≈220–320, v≈480–700. End at the east-west road's south kerb."""
    b=Batch(GROUP,'后排 · 北入口石铺与两翼过街线')
    rng=Random(37621)
    a,c=-21.856,21.856
    y0,y1=145.89,154.67
    # Shallow drop from the open ground floor to the paved forecourt.
    rect(b,a,c,y0,y1,.012,.081,'stone')
    xs=grid(a+.158,c-.158,12)
    ys=grid(y0+.104,y1-.071,3)
    for i,(l,r) in enumerate(zip(xs,xs[1:])):
        for j,(u,v) in enumerate(zip(ys,ys[1:])):
            col=rng.choice(('paving','paving','paving','#b5afa8','#bab5ae'))
            top(b,l+.036,r-.036,u+.036,v-.036,.094,col)
            for step in range(1,5):
                x=l+(r-l)*step/5
                top(b,x-.009,x+.009,u+.036,v-.036,.102,'concrete')
            for step in range(1,4):
                y=u+(v-u)*step/4
                top(b,l+.036,r-.036,y-.009,y+.009,.104,'concrete')
    rect(b,a,c,145.766,146.367,.044,.157,'trim')
    top(b,-7.04,7.04,146.396,146.496,.111,'concrete')
    # Grilles at the paving edge, shallow strips for the existing row of trees.
    for x in (-15.02,-8.11,8.11,15.02):
        b.box(x,154.475,.102,.813,.308,.026,'rail')
        for i in range(8):
            b.box(x-.35+i*.10,154.475,.123,.038,.292,.021,'steel')
    for l,r in [(-21.85,-3.32),(1.15,21.85)]:
        rect(b,l,r,154.625,154.781,.026,.187,'concrete')
        for x in grid(l+.594,r-.535,max(1,round((r-l)/2.96))):
            b.box(x,154.536,.123,.058,.097,.051,'metal')
    # Clear opening between existing street trees. No geometry in the northbound road.
    rect(b,-3.32,1.15,154.662,157.924,.029,.094,'paving')
    for i in range(1,5):
        y=154.662+.651*i
        top(b,-3.314,1.141,y-.017,y+.017,.101,'stone')
    for x in (-20.94,20.94):
        for y in (147.403,153.62):
            b.cyl((x,y,.092),(x,y,.873),.109,'rail',8)
            b.cyl((x,y,.713),(x,y,.791),.112,'white',8)
    # Internal road only. Do not duplicate the arterial marking at y≈192.
    angle=1/230
    for x in (-56.86,37.49):
        cy=162+(x+108)/230
        for j in range(-6,7):
            dv=.479*j
            b.box(x-dv*sin(angle),cy+dv*cos(angle),.066,3.115,.239,.013,'mark',angle)
        for s in (-1,1):
            b.box(x+s*2.653,cy-s*1.61,.066,.167,2.736,.013,'mark',angle)
            # A tactile strip on each pavement sits above the sidewalk, not the road.
            b.box(x,cy+s*4.063,.096,2.915,.369,.015,'#bba675',angle)
            for k in range(18):
                b.box(x+(k-8.5)*.155,cy+s*4.063,.109,.048,.26,.014,'#c5af81',angle)
    b.finish()

def build():
    RAND.seed(4527)
    south_bar()
    main_court()
    northern_suites()
    links()
    grounds()
    north_apron()
