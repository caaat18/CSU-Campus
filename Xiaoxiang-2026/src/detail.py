"""Campus activity. Original articulated figures scaled for aerial photography.

The local X axis is forward. Paired walkers are built with an analytic knee
solve, alternating planted feet and keyed full meshes. Geometry is baked into
the blend. No frame handler, external skeleton or driver is required.
"""
from math import pi, tau, cos, sin, atan2, hypot, sqrt, radians
from random import Random
from kit import Batch
from lecture import Wing

GROUP="10 林荫漫步与草坪生活"
R=Random(827)
TOPS=("#e5e3dc","#ece8df","#ccd6da","#242a2d","#dfc397","#25476b",
      "#282b36","#e3d8ca","#ab4543","#43626f","#858e82","#315682","#c5ad90")
JEANS=("#20242b","#2b3341","#344357","#4d6379","#252935","#474641","#967f68")
BAGS=("#292d31","#314052","#b99569","#3c4638","#ad5547","#525668")
SKIN=("#c88c6d","#dcaa88","#c99676","#daa886")


def rings(b,loops,mat):
    n=len(loops[0])
    verts=[v for loop in loops for v in loop]
    faces=[tuple(reversed(range(n))),tuple(range(len(verts)-n,len(verts)))]
    for j in range(0,len(verts)-n,n):
        for i in range(n):
            a,c=j+i,j+(i+1)%n
            faces.append((a,c,c+n,a+n))
    b.verts(verts,faces,mat)


def profile(b,points,mat,n=10):
    curves=[]
    for x,y,z,sx,sy in points:
        curves.append([(x+sx*cos(tau*i/n),y+sy*sin(tau*i/n),z) for i in range(n)])
    rings(b,curves,mat)


def ovoid(b,c,sz,mat,n=9):
    x,y,z=c
    dx,dy,dz=sz
    profile(b,[(x,y,z+dz*u,dx*v,dy*v) for u,v in
               ((-.95,.3),(-.57,.82),(.03,1.),(.65,.76),(.94,.33))],mat,n)


def limb(b,p,q,r,s,mat):
    """Tapered sleeve or trouser leg with a rounded form at the joint."""
    a,d,h=(v-u for u,v in zip(p,q))
    m=sqrt(a*a+d*d+h*h)
    z=hypot(a,h)
    ux,uz=(h/z,-a/z) if z>1e-6 else (1.,0.)
    vx,vy,vz=d*uz/m,(h*ux-a*uz)/m,-d*ux/m
    profile3=[]
    for k,w in ((-.05,.74*r),(.08,r),(.66,s*.89+r*.12),(.98,s), (1.045,s*.69)):
        loop=[]
        for i in range(8):
            th=tau*i/8
            v,w2=w*cos(th),w*sin(th)
            loop.append((p[0]+k*a+v*ux+w2*vx,p[1]+k*d+w2*vy,p[2]+k*h+v*uz+w2*vz))
        profile3.append(loop)
    rings(b,profile3,mat)


def costume(backpack=None):
    return (R.choice(TOPS),R.choice(JEANS),R.choice(SKIN),R.choice(("#262121","#171617","#39261f")),
            R.choice(BAGS) if (R.random()<.55 if backpack is None else backpack) else None,
            R.random()<.39,R.choice(("#eae8df","#d7d5ca","#333337")),R.uniform(.91,1.071))


def model(b,design,pose,phase,pace=1.28):
    shirt,pants,skin,hair,bag,long_hair,shoe,scale=design
    on_grass=pose=="sit"
    walk=pose=="walk"
    cycle=phase*tau
    forward=.105 if on_grass else .03 if walk else 0.
    waist=.116 if on_grass else (.919-.026*cos(2*(cycle-.12))) if walk else .933
    sway=.022*sin(cycle) if walk else 0.
    def at(x,y,z):
        return (x+forward*(z/.6),y+sway,waist+z)
    profile(b,[(*at(-.015,0,-.079),.104,.15),(*at(-.01,0,.015),.121,.175),
               (*at(0,0,.152),.11,.157)],pants)
    profile(b,[(*at(0,0,-.02),.139,.194),(*at(.006,0,.057),.132,.184),
               (*at(.001,0,.22),.124,.17),(*at(.012,0,.41),.147,.198),
               (*at(0,0,.488),.11,.221),(*at(0,0,.538),.092,.099)],shirt,12)
    limb(b,at(.011,0,.51),at(.028,0,.614),.067,.069,skin)
    profile(b,[(*at(-.023,0,.467),.118,.155),(*at(-.015,0,.525),.113,.132),
               (*at(.001,0,.553),.098,.108)],shirt,12)
    profile(b,[(*at(0,0,-.025),.14,.193),(*at(0,0,-.002),.143,.199),
               (*at(.006,0,.023),.134,.192)],shirt,12)
    profile(b,[(*at(.058,0,.543),.045,.05),(*at(.04,0,.602),.097,.083),
               (*at(.031,0,.702),.103,.092),(*at(.02,0,.756),.079,.079)],skin,12)
    ovoid(b,at(.128,0,.647),(.019,.017,.026),skin,6)
    profile(b,[(*at(-.051,0,.576),.051,.069),(*at(-.023,0,.665),.087,.099),
               (*at(.023,0,.721),.122,.106),(*at(.007,0,.774),.098,.086),
               (*at(.007,0,.796),.056,.042)],hair,12)
    if long_hair:
        ovoid(b,at(-.098,0,.659),(.058,.058,.055),hair)
        limb(b,at(-.1,0,.639),at(-.18-.031*sin(cycle),-.023,.467),.044,.026,hair)
    if bag:
        profile(b,[(*at(-.188,0,.025),.074,.124),(*at(-.198,0,.067),.104,.157),
                   (*at(-.19,0,.328),.099,.16),(*at(-.165,0,.44),.076,.141),
                   (*at(-.15,0,.483),.05,.085)],bag,10)
        ovoid(b,at(-.278,0,.126),(.047,.129,.09),bag)
        # Pull tabs, webbing at the pocket seam and the small hanging loop.
        b.beam(at(-.32,-.09,.144),at(-.32,.09,.144),.011,.016,"#252932")
        b.beam(at(-.328,.084,.147),at(-.328,.079,.103),.008,.011,"steel")
        for j in (-1,1):
            b.beam(at(-.175,j*.047,.461),at(-.156,j*.035,.498),.017,.023,bag)
        b.beam(at(-.156,-.036,.498),at(-.156,.036,.498),.016,.021,bag)
        b.box(*at(-.302,0,.283),.015,.064,.039,"#b4ad96")
    for j in (-1,1):
        eye=at(.121,j*.038,.669)
        ovoid(b,eye,(.006,.011,.005),hair,5)
        ovoid(b,at(.021,j*.089,.64),(.021,.015,.031),skin,6)
        if bag:
            for a,c in [((-.175,j*.115,.415),(-.03,j*.121,.525)),
                        ((-.03,j*.121,.525),(.084,j*.121,.478)),
                        ((.084,j*.121,.478),(.104,j*.128,.291)),
                        ((.104,j*.128,.291),(-.071,j*.171,.123))]:
                limb(b,at(*a),at(*c),.023,.021,bag)
        hip=at(0,j*.091,0)
        arm=at(.01,j*.203,.465)
        if walk:
            t=(phase+(.5 if j<0 else 0))%1
            if t<.56:
                x=pace*(.28-t)
                h=.097
            else:
                u=(t-.56)/.44
                x=pace*(.56*u*u*(3-2*u)-.28)
                h=.097+.119*sin(pi*u)
            ankle=(x,j*.103,h)
            dz=waist-h
            reach=hypot(x,dz)
            bend=sqrt(max(.0001,.448**2-.25*reach*reach))
            knee=(.5*x+bend*dz/reach,j*.099+sway*.5,.5*(h+waist)+bend*x/reach)
            swing=-.153*j*cos(cycle-.086)
            elbow=at(swing-.028,j*(.221+.024*cos(cycle)),.219)
            hand=at(swing*1.73+.089,j*(.204+.03*sin(cycle)),.009+.059*cos(cycle)**2)
        elif on_grass:
            ankle=(.382,j*.024,.089)
            knee=(.245,j*.341,.264 if j>0 else .221)
            elbow=at(.112,j*.225,.226)
            hand=(.376,j*.135,.21)
        else:
            ankle=(j*.083,j*.159,.101)
            knee=(j*.044+.049,j*.125,.501)
            elbow=at(.049,j*.208,.191)
            hand=at(.287,j*.064,.269 if j>0 else .316)
            if j>0:
                b.box(*at(.295,0,.327),.026,.092,.149,"#24262a")
        limb(b,hip,knee,.104,.082,pants)
        limb(b,knee,ankle,.087,.061,pants)
        limb(b,tuple(.135*u+.865*v for u,v in zip(knee,ankle)),ankle,.067,.066,pants)
        limb(b,arm,elbow,.081,.059,shirt)
        limb(b,elbow,hand,.061,.043,shirt)
        ovoid(b,hand,(.04,.035,.071),skin,7)
        x,y,z=ankle
        profile(b,[(x+.053,y,z-.095,.129,.049),(x+.056,y,z-.074,.136,.055),
                   (x+.054,y,z-.032,.132,.054),(x,y,z+.012,.061,.049)],shoe)
        profile(b,[(x+.054,y,z-.096,.131,.049),(x+.054,y,z-.078,.134,.053)],"#c5c1b8")


def person(b,p,heading,pose="walk",design=None,phase=None):
    i=len(b.v)
    design=design or costume(False if pose=="sit" else None)
    model(b,design,pose,R.random() if phase is None else phase)
    c,s,h=cos(heading),sin(heading),design[-1]
    b.v[i:]=[(p[0]+h*(x*c-y*s),p[1]+h*(x*s+y*c),p[2]+h*z) for x,y,z in b.v[i:]]


def walker(name,path,phase,pace,design):
    """One 24-frame gait, ten repetitions; absolute keys also move the limbs."""
    def snapshot(i):
        b=Batch(GROUP,name)
        model(b,design,"walk",phase+i/12,pace/design[-1])
        return b
    obj=snapshot(0).finish()
    for poly in obj.data.polygons:
        poly.use_smooth=True
    obj.scale=(design[-1],)*3
    obj.shape_key_add(name="起步",from_mix=False)
    for i in range(1,13):
        part=snapshot(i)
        key=obj.shape_key_add(name="步相 %02d"%i,from_mix=False)
        key.data.foreach_set("co",[c for v in part.v for c in v])
        key.interpolation="KEY_LINEAR"
    morph=obj.data.shape_keys
    morph.use_relative=False
    morph.key_blocks[0].interpolation="KEY_LINEAR"
    # Each foot has a 56% stance phase. The horizontal heel velocity is
    # chosen to cancel the motion of the centre of mass during contact.
    for f in range(1,242,2):
        dist=pace*(f-1)/24
        x,y,z,a=path(dist)
        obj.location=(x,y,z)
        obj.rotation_euler[2]=a
        obj.keyframe_insert("location",frame=f)
        obj.keyframe_insert("rotation_euler",index=2,frame=f)
    for f in range(1,242):
        morph.eval_time=5*((f-1)%24)
        morph.keyframe_insert("eval_time",frame=f)
        if f%24==0:
            morph.eval_time=120
            morph.keyframe_insert("eval_time",frame=f+.999)
    # The complete 0 / 120 mesh is identical, so the wrap is seamless at 24 fps.
    return obj


def scatter_by_water():
    from shapely import Point
    import terrain
    border=terrain.lake.buffer(2.8)
    lanes=[s.buffer(1.83) for s,_,_ in terrain.walks]
    b=Batch(GROUP,"东草坪 · 读书、野餐与球拍")
    def dry(x,y):
        p=Point(x,y)
        if not border.contains(p) and not any(g.contains(p) for g in lanes):
            return True
        return False
    # Groups remain small in the field of view, as in aerials 03 and 06.
    for x,y,a,mat in [(57,-128,.29,"#efe5cc"),(94,-116,-.56,"#9a6c56"),
                      (116,-93,.12,None),(79,-125,-.9,None),(132,-74,.7,None)]:
        if not dry(x,y):
            continue
        c,s=cos(a),sin(a)
        def at(u,v,z):
            return x+c*u-s*v,y+s*u+c*v,z
        if mat:
            b.box(x,y,.014,2.26,1.76,.021,mat,a)
            for k in (-1,1):
                b.box(*at(0,k*.76,.027),2.26,.054,.008,"#596667",a)
            b.box(*at(.15,.56,.059),.218,.294,.06,"#ede7da",a+.32)
            b.box(*at(.15,.56,.095),.223,.305,.01,"#456b77",a+.32)
            for u in (-.28,-.06):
                b.cyl(at(u,.53,.029),at(u,.53,.26),.041,"#7d979a",9)
                b.cyl(at(u,.53,.26),at(u,.53,.299),.024,"#324757",9)
        for u,v,da in ((-.68,.04,-.07),(.58,-.16,pi-.29)):
            person(b,at(u,v,.025 if mat else .002),a+da,"sit")
        if not mat:
            person(b,at(.12,.91,.002),a-pi/2,"sit")
        pack=R.choice(BAGS)
        ovoid(b,at(-.91,-.64,.126),(.235,.135,.127),pack)
        if mat:
            for k in (-1,1):
                b.cyl(at(.91,.63,.024),at(1.28,.63+k*.24,.025),.01,"rail",6)
                p=[at(1.411+.158*cos(i*tau/14),.63+k*.245+.116*sin(i*tau/14),.029) for i in range(14)]
                for i,q in enumerate(p):
                    b.cyl(p[i-1],q,.007,"#384352",5)
    b.finish()


def south():
    b=Batch(GROUP,"南桥 · 草坡入口与弧廊")
    for x,y,a,pose in [(-3.15,-126.4,1.6,"walk"),(-2.12,-126.6,1.73,"walk"),
                       (4.28,-133.63,-.08,"stop"),(-3.85,-140.8,1.83,"walk"),
                       (13.88,-111.02,1.72,"walk"),(15.01,-111.47,1.64,"walk"),
                       (-15.76,-108.7,-1.6,"walk"),(-2.43,-115.76,-.14,"walk"),
                       (24.49,-116.58,3.24,"walk"),(-34.06,-116.17,3.2,"walk")]:
        person(b,(x,y,.043 if y<-118 else .071),a,pose)
    for sign in (1,-1):
        w=Wing(sign)
        for t,o,d in ([(12,.08,1),(37,-.3,-1),(38,.69,-1),(49,.79,-1),(50,.06,-1),(77,.4,1)]
                      if sign>0 else [(5,.21,1),(24,-.6,-1),(31,-.16,-1),(53,.33,-1),(54,-.45,-1),(76,.59,1)]):
            a=radians(t)
            p=w.point(w.arc(t),w.lawn+1.97+o,.064)
            person(b,p,atan2(d*sin(a),d*sign*cos(a)))
        for x in (-.53,.53):
            person(b,w.point(w.entrance+x,w.wall+5.22+x*.65,.076),
                   w.entrance*sign/w.r4+pi/2)
        for dx in (1.06,2.28):
            person(b,(sign*(16+dx),-98.31+dx*.4,1.078),1.54)
        person(b,(sign*24.61,-17.8,.051),pi*(sign+1)*.5)
    b.finish()
    # Two students crossing the wooden bridge, another walking by the eastern berm.
    for i,y in enumerate((-145.93,-146.29)):
        def path(t,i=i,y=y):
            return 1.45+i*.97+.137*sin(t*.33),y+t,.044,pi/2-.045*cos(t*.33)
        design=list(costume(True))
        design[0],design[4],design[-1]=[("#c3cbd0","#2b3642",1.034),("#d9cfc1","#775246",.954)][i]
        design[5]=bool(i)
        walker(("结伴过桥 · 浅蓝","结伴过桥 · 杏色")[i],path,.14+i*.21,1.32-.025*i,design)
    w=Wing(1)
    def loop(t):
        a=radians(16.58)+t/(w.lawn+2.09)
        return (*w.point(a*w.r4,w.lawn+2.09,.064),a)
    walker("弧道散步",loop,.76,1.39,costume(False))


def library():
    b=Batch(GROUP,"图书馆前庭 · 九孔桥上")
    a=atan2(49,171)
    for t,dy in ((.104,2.38),(.144,-3.17),(.148,-4.07),(.264,1.49),
                 (.27,2.65),(.361,-5.76),(.485,3.3),(.49,2.22),(.612,.16),
                 (.735,-1.88),(.74,-.91),(.744,-3.08),(.899,2.31),(.936,-1.96)):
        p=(289+171*t-dy*sin(a),47+49*t+dy*cos(a),.163+1.23*sin(t*pi))
        person(b,p,a+(pi if dy>0 else 0)+R.uniform(-.15,.15),"stop" if t==.361 else "walk")
    for x,y,heading in ((278,48.6,.48),(279,48.4,.65),(284,38.7,2.8),(283.32,37.81,2.61),
                        (272.2,34.2,3.1),(205.72,15.1,1.67),(201.22,19.1,-1.61),
                        (207.85,29.2,.54),(208.73,28.89,.67),(207.64,30.36,.48),
                        (207.12,38.44,2.71),(209.01,39.82,2.83),(199.62,53.24,-1.62)):
        person(b,(x,y,.152 if x>259 else .12),heading)
    b.finish()


def build():
    R.seed(827)
    south()
    scatter_by_water()
    library()
