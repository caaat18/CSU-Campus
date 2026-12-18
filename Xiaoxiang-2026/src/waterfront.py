"""玉带河 · 情人坡至图书馆南桥，照片 03–09。局部坐标沿用航片 01 的米制配准。
This module is imported by terrain before streets and tree reservations are made.
All geometry is procedural. The photographs are reference views, never textures.
"""
from math import pi,tau,sqrt,sin,cos,atan2,hypot,ceil,exp
import random
import shapely as sh
from shapely import Point, LineString, Polygon
from kit import Batch, tree, trees

G='18 玉带河 · 情人坡与亲水步道'
PAV=(149.25,-75.30)
WEST=((139.55,-98.32),(146.73,-86.70))
EAST=((153.45,-64.99),(144.10,-54.58))
R=random.Random(10957)
U=R.uniform
def spline(q,n=3):
    # Corner cutting keeps narrow features inside the digitised envelope.
    for _ in range(n):
        q=[q[0]]+[(a+t*(x-a),b+t*(y-b)) for (a,b),(x,y) in zip(q,q[1:]) for t in (.22,.78)]+[q[-1]]
    return LineString(q)
def xy(x,y,a,l=0,d=0):
    return x+l*cos(a)-d*sin(a),y+l*sin(a)+d*cos(a)
def at(line,l,d=0):
    p=line.interpolate(max(0,min(line.length,l)))
    q=line.interpolate(max(0,l-.075))
    r=line.interpolate(min(l+.075,line.length))
    a=atan2(r.y-q.y,r.x-q.x)
    return *xy(p.x,p.y,a,0,d),a
def pt(line,l,d=0):
    return at(line,l,d)[:2]
def interp(p,q,t):
    return tuple(x+t*(y-x) for x,y in zip(p,q))

# Plan registration with the lecture hall's circular path, library and road bridge.
deck=spline([(8.4,-125.7),(17.8,-133.4),(31.6,-137.6),(47.7,-140.8),
             (64.4,-145.33),(73.7,-146.42),(80.5,-146.18),(87.6,-144.05),
             (94.0,-139.94),(105.7,-127.85),(114.7,-118.06),(127.2,-109.98),
             (135.1,-104.18)],4)
deckcut=deck.buffer(3.18,quad_segs=12)
bank=list(deck.offset_curve(-2.98).simplify(.105).coords)
# Left branch passes behind the island, returns along the upper pond and joins
# the diagonal bridge. The island is subtracted from the complete water sheet.
bank += [(140.75,-102.52),(143.33,-96.11),(139.92,-91.4),(139.43,-82),
         (139.20,-76.3),(140.20,-68.25),(143.19,-62.02),(147.86,-57.9),
         (148.86,-53.5),(147.71,-50.0),(140.60,-40.8),(140.37,-34.1),
         (141.72,-24.05),(142.62,-13.23),(145.13,-10.84),(149.65,-10.23),
         (154.84,-12.18),(161.04,-19.7),(169.93,-35.33),(173.78,-44.55),
         (178.50,-49.62),(186.60,-47.96)]
islet=[(146.11,-91.62),(143.87,-88.66),(143.04,-81.53),(142.80,-76.3),
       (144.60,-68.8),(149.02,-64.30),(153.34,-60.93),(158.78,-60.72),
       (162.51,-63.87),(161.53,-69.48),(157.14,-74.64),(153.38,-80.32),
       (149.97,-89.65),(148.1,-91.58)]
SHELF=-.365
WALK=.058
RED='river_rubber'
KERB='river_granite'
LACQUER='river_red'
SHADE='river_paint'
GLAZE='river_tiles'
TIMBER=['river_timber'+str(i) for i in range(5)]
COLORS={RED:'af3837',KERB:'e5e4de',LACQUER:'a33824',SHADE:'e7e8de',GLAZE:'3e444b',
        'river_pier':'cbc8c2','river_stone':'a6a5a2','river_coping':'dddcd6',
        'river_gilt':'d8a44e','river_seat':'853121','river_oxide':'264c59',
        'river_blue':'214078','river_wood':'ad8157','glow_river':'ffdeb0'}
COLORS.update(dict(zip(TIMBER,('985b49','864c40','945244','885347','9e6350'))))

def roads(t):
    """Register footprints early. Later foliage, picnic blankets and paths share this mask."""
    global axis,surface,shade,opposite,north,bankpath,main,pier_links
    import materials
    materials.PALETTE.update(COLORS)
    main=deck.offset_curve(4.38)
    # Plate 06 is almost vertical. The six junctions are laid out independently.
    north=spline([(135.95,-100.7),(136.73,-96.50),(136.25,-89.4),(136.71,-81),
                  (136.54,-76.78),(137.0,-69.52),(137.69,-62.84),(139.26,-58.89),
                  (144.63,-55.23),(145.13,-52.57),(142.68,-48.54),(137.69,-43.22),
                  (134.68,-39.72),(134.62,-33.45),(135.47,-27.3),(135.63,-26.24),
                  (139.14,-24.21),(139.36,-21.86),(139.01,-17.38),(139.33,-13.51),
                  (140.80,-10.39),(144.24,-7.93),(149.04,-7.45),(153.06,-7.9),
                  (157.12,-10.66),(161.33,-16.53),(167.25,-26.86),(172.5,-37.49),
                  (175.38,-43.46),(179.13,-45.17),(187.55,-42.33),(192.13,-42.27),
                  (199.49,-35.59),(202.8,-33.19)],4)
    def on(l,p):return tuple(l.interpolate(l.project(Point(p))).coords[0])
    def stair(l):return spline([pt(deck,l,1),pt(deck,l,4.42)],0)
    pier_links=[stair(s) for s in (8.27,34.55,68.32,98.60,deck.length-5.25)]
    bankpath=spline([on(north,(137.65,-43.21)),(135.09,-43.75),(130.67,-41.45),
                     (128.45,-37.17),(126.10,-32.65),(125.41,-28.36),(128.13,-23.94),
                     (128.00,-20.85),(127.79,-16.29),(125.4,-10.54),(122.58,-7.09),
                     (120.6,-6.23)])
    far_edge=t.line([(207,555),(284,449),(377,371),(518,321),(620,309),
                     (760,317),(862,344),(965,398),(982,409)],t.A)
    opposite=far_edge.offset_curve(3.79)
    axis=[(main,2.12),(north,2.06),(opposite,2.04),(bankpath,1.44)]
    def addpath(q,w=1.44):axis.append((spline(q),w))
    addpath([(3.82,-123.66),(6.32,-122.83),pt(main,0),pt(main,2.45)],1.94)
    addpath([pt(main,main.length-3.12),pt(main,main.length),
             (134.98,-98.75),on(north,(136.73,-96.5))],2.10)
    addpath([on(main,(49,-136.32)),(53.14,-127.75),(55.88,-122.43),(57.72,-114.93)],1.69)
    addpath([on(north,(136.54,-76.78)),(134.12,-76.93),(129.47,-73.65),
             (125.66,-73.27),(121.08,-76.74),(115.73,-79.65),(104.06,-81.4)],1.62)
    addpath([on(bankpath,(128.45,-37.17)),(127.33,-38.6),(126.63,-46.58),
             (124.63,-50.43),(121.59,-53.24),(116.95,-54.01)],1.52)
    addpath([on(north,(135.63,-26.24)),(135.68,-23.24),(133.97,-21.9),
             (130.73,-22.19),on(bankpath,(128,-22.07))],1.5)
    addpath([on(north,(139.33,-13.51)),(136.41,-12.31),(136.04,-10.93),
             (136.15,-4.98),(136.33,.83),(134.13,15.55)],1.55)
    addpath([on(north,(153.06,-7.9)),(154.23,-5.83),(156.9,-.62),(159,15.49)],1.66)
    addpath([on(north,(188,-42.56)),(188.42,-39.07),(188.58,-35.35),
             (185.19,-27.57),(183.12,-22.64),(180.4,-16.2),(179.5,-11.55)],1.58)
    # The far side has narrower links that rise towards the perimeter road.
    addpath([opposite.coords[0],t.A(208,509),t.A(189,494)],1.78)
    addpath([opposite.coords[-1],t.A(978,366),t.A(985,349)],1.75)
    for u,v,links in [(310,401,[(302,379),(296,372)]),(425,341,[(422,309),(431,285)]),
                      (632,302,[(635,272),(653,251)]),(762,312,[(755,280),(719,254)]),
                      (921,366,[(934,329),(941,304)])]:
        addpath([on(opposite,t.A(u,v))]+[t.A(a,b) for a,b in links])
    shade=north.project(Point(161.36,-16.44))
    g=sh.union_all([l.buffer(w/2,quad_segs=6,cap_style='flat') for l,w in axis])
    # A short waterside overlook projects toward the lake on the opposite bank.
    m=opposite.project(Point(t.A(417,356)))
    bay=LineString([pt(opposite,m+i,-1.17) for i in range(-6,7)]).buffer(.87,cap_style='flat')
    surface=g.union(bay).buffer(1.16).buffer(-1.16).simplify(.012)
    t.walks.extend([(surface,KERB,WALK-.006),(surface.buffer(-.115).simplify(.012),RED,WALK)])
    # Only the trees and activities use this footprint. A low timber deck is built later.
    t.walks.append((deck.buffer(1.03),None,None))

def lower_path(b,land):
    """Three treads connect a seated waterside terrace to the upper jogging trail."""
    clip=land.intersection(deckcut)
    for outer,inner in [(3.18,1.26),(1.26,0)]:
        zone=clip.intersection(deck.buffer(outer,quad_segs=12)).difference(deck.buffer(inner))
        for part in sh.get_parts(zone):
            if part.area<.0001:continue
            for tri in sh.get_parts(sh.constrained_delaunay_triangles(part)):
                q=list(tri.exterior.coords)[:-1]
                if not tri.exterior.is_ccw:q.reverse()
                def level(p):
                    return SHELF*(1-min(1,max(0,(deck.distance(Point(p))-1.26)/1.92)))
                b.face([(*p,level(p)) for p in q],'grass')

def finishes():
    """A shared stone base, separate lacquers, worn boards and granular EPDM."""
    import materials
    materials.PALETTE.update(COLORS)
    for name,color in COLORS.items():
        if name.startswith('glow_'):continue
        m=materials.get(name)
        nt=m.node_tree
        p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
        p.inputs['Roughness'].default_value=.46 if name in (LACQUER,GLAZE,'river_seat',SHADE) else .72
        if name=='river_gilt':
            p.inputs['Metallic'].default_value=.48
            p.inputs['Roughness'].default_value=.36
        if name not in TIMBER and name not in (RED,KERB,LACQUER,GLAZE,'river_stone','river_pier','river_coping'):continue
        def node(k,x,y):
            n=nt.nodes.new('ShaderNode'+k);n.location=(x,y)
            return n
        link=nt.links.new
        coord=node('NewGeometry',-1300,230)
        uv=coord.outputs['Position']
        if name in TIMBER:
            # Grain follows the board across the descending, then rising, bank.
            mul=node('VectorMath',-1100,300)
            mul.operation='MULTIPLY'
            link(uv,mul.inputs[0])
            mul.inputs[1].default_value=(1.15,.21,.4)
            uv=mul.outputs[0]
        n=node('TexNoise',-885,320)
        link(uv,n.inputs[0]);n.inputs['Scale'].default_value=21 if name in TIMBER else 3.02
        n.inputs['Detail'].default_value=6
        n.inputs['Roughness'].default_value=.68
        r=node('ValToRGB',-635,315)
        link(n.outputs[0],r.inputs[0])
        base=materials.c(color)
        lo,hi=r.color_ramp.elements
        lo.position=.24;hi.position=.81
        strength=.40 if name in TIMBER else .19 if name==RED else .26
        for e,k in [(lo,1-strength),(hi,1+strength)]:e.color=tuple(k*x for x in base[:3])+(1,)
        grain=node('TexNoise',-885,-83)
        link(uv,grain.inputs['Vector']);grain.inputs['Scale'].default_value=185 if name==RED else 74
        grain.inputs['Detail'].default_value=3.5
        gr=node('ValToRGB',-635,-50)
        link(grain.outputs[0],gr.inputs[0])
        for e,pos,k in zip(gr.color_ramp.elements,(.26,.77),(.43,1.55)):
            e.position=pos;e.color=(k,k,k,1)
        mul=node('MixRGB',-250,185)
        mul.blend_type='MULTIPLY';mul.inputs[0].default_value=.49 if name==RED else .26
        link(r.outputs[0],mul.inputs[1]);link(gr.outputs[0],mul.inputs[2])
        # Preserve both weather layers when inserting local material detail.
        wet=next((v for v in nt.nodes if v.type=='MIX_RGB' and v.blend_type=='MULTIPLY' and v!=mul),None)
        link(mul.outputs[0],wet.inputs[1] if wet else p.inputs['Base Color'])
        b=node('Bump',-245,-126)
        b.inputs['Strength'].default_value=.32
        b.inputs['Distance'].default_value=.006
        link(grain.outputs[0],b.inputs['Height']);link(b.outputs[0],p.inputs['Normal'])

def masonry():
    """Return along the lowered pond edge. The upper walk bears on a formed kerb."""
    import terrain as t
    b=Batch(G,'滨水慢行道 · 护脚、路缘与泄水口')
    wet=t.lake.buffer(1.68)
    for part in sh.get_parts(surface):
        for loop in [part.exterior,*part.interiors]:
            for l in sh.get_parts(loop.intersection(wet)):
                if l.length>.02:t.wall(b,l,-1.35,WALK+1.343,'river_pier',.08)
            t.wall(b,loop,-.054,.099,'river_stone',.042)
    # White fascia and drainage pipe as seen across the water in plate 07.
    a=north.project(Point(139.4,-21.8));d=north.project(Point(151,-7.65))
    pts=[pt(north,a+(d-a)*i/55,-1.005) for i in range(56)]
    t.wall(b,LineString(pts),-1.32,1.36,'river_pier',.11)
    x,y,ang=at(north,a+2.53,-1.12)
    def pipe(k):return (*xy(x,y,ang,0,-k),-.925)
    b.cyl(pipe(-.2),pipe(1.29),.32,'river_stone',24)
    b.cyl(pipe(1.29),pipe(1.298),.258,'#282625',24)
    # Junction stones near the bridge landings and the two ends of the boardwalk.
    t.surface(b,LineString([(135.58,-98.55),WEST[0]]).buffer(1.22),.043,'concrete')
    t.surface(b,Point(EAST[1]).buffer(1.64),.053,'paving')
    t.surface(b,Point(WEST[1]).buffer(1.27),.044,'paving')
    t.surface(b,Point(EAST[0]).buffer(1.31),.043,'paving')
    b.finish()

def bridge(endpts,solid):
    """Vaulted masonry built from curved voussoirs, a flight of steps and side cheeks."""
    b=Batch(G,'西桥 · 白石拱券、镂空栏板' if solid else '东桥 · 露明石阶、双道细栏')
    p,q=endpts
    L=LineString(endpts).length
    a=atan2(q[1]-p[1],q[0]-p[0])
    span=2.84 if solid else 3.25
    W=1.13 if solid else 1.045
    rise=1.56 if solid else 1.17
    half=L/2
    # Separate springing and crown elevations keep the underside genuinely open.
    def v(s,t,h):return (*xy(*p,a,s+half,t),h)
    def top(s):
        return .066+rise*(.5+.5*cos(pi*min(1,abs(s)/(half-.42))))
    def soffit(s):
        return -1.32+(rise+.79)*sqrt(max(0,1-(s/span)**2))
    def strip(x,y,u,w,s,h,k):
        b.face([v(x,u,s(x)),v(y,u,s(y)),v(y,w,h(y)),v(x,w,h(x))],k)
    for i in range(60):
        x=-half+L*i/60;y=x+L/60
        for side in (-1,1):
            h=side*W
            strip(x,y,h,h,soffit,top,'river_pier')
            u=(W-.082)*side
            for z,w,qw,k in [(.074,.235,.15,'river_coping'),(.57,.159,.089,'white'),
                              (.91,.101,.064,'white')]:
                b.beam(v(x,u,top(x)+z),v(y,u,top(y)+z),w,qw,k)
            if solid:
                strip(x,y,u-.055,u-.055,top,lambda s:top(s)+.565,KERB)
                strip(x,y,u+.055,u+.055,top,lambda s:top(s)+.565,KERB)
                for h1 in [.258,.434]:
                    b.beam(v(x,u,top(x)+h1),v(y,u,top(y)+h1),.127,.023,'river_pier')
        strip(x,y,W,-W,soffit,soffit,'stone')
        strip(x,y,-W,W,top,top,'river_pier')
    # Thick pale stone facing with individual tapered joints and a broader keystone.
    for side in (-1,1):
        for i in range(23):
            def arch(vv,r):
                t=pi*(vv/23)
                return v((span+r)*cos(t),side*(W+.009),-1.32+(rise+.79+r)*sin(t))
            h=.335 if i==11 else .251
            b.face([arch(i+.015,0),arch(i+.985,0),arch(i+.985,h),arch(i+.015,h)],
                   'river_coping' if i%5 else 'river_pier')
        for i in range(12):
            s=(i/11-.5)*L
            u=(W-.082)*side
            width=.141 if i in (0,11) else .085
            b.beam(v(s,u,top(s)),v(s,u,top(s)+.937),width,width,'white')
            if i in (0,11):
                b.box(*v(s,u,top(s)+.996),.209,.212,.085,'river_coping',a)
    # Short central landing, two shallow flights. Underside is a load-bearing arch.
    N=29 if solid else 27
    step=L/N
    for i in range(N):
        s=-half+(i+.5)*step
        z=max(top(s-step*.5),top(s+step*.5))+.029
        b.box(*v(s,0,z-.102),step-.004,2*W-.27,.204,
              R.choice(('river_stone','river_pier','river_pier','tile')),a)
        b.box(*v(s+(step/2-.016)*(1 if s>0 else -1),0,z),.024,2*W-.297,.005,'trim',a)
    for s in (-half+.33,half-.33):
        b.box(*v(s,0,-.737),.68,2*W+.16,1.49,'stone',a)
    b.finish()

def pillar(b,x,y,base):
    for r,s,h,mat in [(.229,0,.078,'river_pier'),(.192,.078,.22,'river_coping'),
                      (.158,.22,.275,'river_seat'),(.136,.275,3.507,LACQUER),
                      (.167,3.18,3.28,'river_seat'),(.182,3.46,3.558,'river_gilt')]:
        b.cyl((x,y,base+s),(x,y,base+h),r,mat,18)
    for k in range(3):
        b.box(x,y,base+3.36+.136*k,.33+.172*k,.33+.172*k,.124,
              'river_oxide' if k==1 else LACQUER,k*pi/4)

def pavilion():
    x,y=PAV
    b=Batch(G,'六角亭 · 青石台基、朱漆柱与美人靠')
    base=.742
    def polar(a,r):return x+cos(a)*r,y+sin(a)*r
    def corner(i,r):return polar((i-.5)*pi/3,r)
    for r,z,Z,m in [(2.95,-.34,.21,'river_stone'),(2.79,.21,.61,'river_pier'),
                    (2.9,.61,.742,'river_coping'),(2.65,.742,.758,'tile')]:
        b.poly([corner(i,r) for i in range(6)],z,Z,m)
    for i in range(4):
        b.box(x+2.57+(.5+i)*.256,y,(4-i)*.075,.292,1.965,(4-i)*.155,'river_pier')
    for i in range(6):
        pillar(b,*corner(i,2.113),base)
        a=i*pi/3
        def edge(f,z,r=2.113):
            return (*interp(corner(i,r),corner(i+1,r),f),base+z)
        if i:
            b.beam(edge(.015,.382),edge(.985,.382),.41,.097,'river_seat')
            b.beam(edge(.03,.418),edge(.97,.418),.427,.045,LACQUER)
            for f in (.215,.785):
                b.beam(edge(f,.033),edge(f,.382),.111,.141,'river_seat')
            b.beam(edge(-.03,.88,2.484),edge(1.03,.88,2.484),.093,.057,LACQUER)
            b.beam(edge(-.03,.69,2.42),edge(1.03,.69,2.42),.043,.037,'river_seat')
            for j in range(13):
                f=j/12
                b.beam(edge(f,.36,2.304),edge(f,.68,2.411),.048,.061,LACQUER)
                b.beam(edge(f,.68,2.411),edge(f,.88,2.484),.048,.061,LACQUER)
        for z,w,h,m in [(2.765,.185,.065,'river_gilt'),(3.013,.165,.439,'river_blue'),
                        (3.209,.205,.058,'river_gilt'),(3.309,.218,.14,'river_oxide'),
                        (3.399,.245,.129,'river_seat')]:
            b.beam(edge(0,z),edge(1,z),w,h,m)
        for radius in (1.98,2.245):
            for k,h in enumerate([.017,.076,.114]):
                for j in range(18):
                    def cloud(t):
                        return edge(.17+.66*t,3.196-.308*sin(pi*t)**.82+.019*sin(t*pi*11)+h,radius)
                    b.beam(cloud(j/18),cloud((j+1)/18),.022,.022,
                           ['river_gilt','ivory','river_gilt'][k])
            for j in [.101,.126,.159,.841,.874,.899]:
                b.beam(edge(j,2.806,radius),edge(j,3.192,radius),.026,.032,
                       'river_oxide' if .11<min(j,1-j)<.145 else 'river_gilt')
    b.finish()
    b=Batch(G,'六角亭 · 攒尖曲面、筒瓦、翼角与滴水')
    eave=3.43
    def roof(i,f,t,z=0):
        # f along a rafter, t from left hip to right hip of a sector.
        a,c=interp(corner(i,eave),corner(i+1,eave),t)
        rr=abs(2*t-1)
        return x+(a-x)*f,y+(c-y)*f,base+3.58+2.032*max(0,1-f)**2.37+.72*(f*rr)**4.1+z
    for i in range(6):
        for j in range(24):
            t=j/24;u=(j+1)/24
            k=GLAZE if j%4 else '#474951'
            for h in range(14):
                f=.034+.966*h/14;r=.034+.966*(h+1)/14
                b.face([roof(i,f,t),roof(i,r,t),roof(i,r,u),roof(i,f,u)],k)
                if (h<3 and j%3==0) or (h>=3 and h<7 and j%2==0) or h>=7:
                    b.cyl(roof(i,f,t,.008),roof(i,r,t,.008),
                          .047*min(1,.27+f),GLAZE if j%5 else '#505258',7,
                          .047*min(1,.27+r),False)
                if h>7 and h%2==0:
                    b.beam(roof(i,r,t,.002),roof(i,r,u,.002),.013,.012,'#2e343b')
                if j==0:
                    b.cyl(roof(i,f,0,.067),roof(i,r,0,.067),.096,GLAZE,10)
                if not j%3:
                    b.cyl(roof(i,f,t,-.139),roof(i,r,t,-.139),.050,'river_seat',7)
            b.beam(roof(i,1,t,-.068),roof(i,1,u,-.068),.151,.157,LACQUER)
            b.cyl(roof(i,.98,t,.008),roof(i,1.025,t,-.012),.053,'#49505a',10)
        tip=roof(i,1,0,.074)
        a=(i-.5)*pi/3
        for j in range(8):
            def horn(f):return (*xy(*tip[:2],a,.326*f),tip[2]+f*f*.421+f*.019)
            b.cyl(horn(j/8),horn((j+1)/8),.099-.009*j,GLAZE,9,.09-.009*j)
        hanger=roof(i,.975,0,-.115)
        b.cyl(hanger,(*hanger[:2],hanger[2]-.195),.009,'river_gilt',6)
        b.cyl((*hanger[:2],hanger[2]-.19),(*hanger[:2],hanger[2]-.284),.041,'river_gilt',9,.069)
    top=base+5.612
    for lo,h,r,s in [(-.159,.14,.37,.141),(.14,.18,.181,.184),(.18,.31,.08,.151),
                     (.31,.449,.151,.067),(.449,.635,.055,.026)]:
        b.cyl((x,y,top+lo),(x,y,top+h),r,GLAZE,18,s)
    b.cyl((x,y,base+3.61),(x,y,base+3.15),.035,'river_oxide')
    b.cyl((x,y,base+3.18),(x,y,base+3.04),.21,'glow_river',16,.247)
    b.finish()


def bench(b,x,y,a,z=0,l=3.08):
    for u in [-.37,-.127,.127,.37]:
        b.box(*xy(x,y,a,l*u),z+.204,l*.245,.426,.414,'river_stone',a)
    for u in [-.25,.25]:
        b.box(*xy(x,y,a,l*u),z+.436,l*.499,.505,.082,'river_pier',a)
    b.box(x,y,z+.067,l-.069,.414,.151,'stone',a)

def promenade():
    """Individual pairs of planks meet at a dark centre seam. The rail stops at bends."""
    b=Batch(G,'下沉亲水栈道 · 双拼板、木龙骨、金属矮栏与三级踏步')
    n=round(deck.length/.134)
    ds=deck.length/n
    for i in range(n):
        l=(i+.5)*ds
        p=at(deck,l)
        for u,v in [(-1.03,-.0032),(.0032,1.03)]:
            # Width joints on an actual curved deck rather than overlapping rectangular boards.
            q=[pt(deck,l+j*ds*.486,d) for j,d in [(-1,u),(1,u),(1,v),(-1,v)]]
            h=SHELF+.033+U(-.00071,.00071)
            b.poly(q,SHELF-.019,h,R.choice(TIMBER))
            if i%2==0:
                for offset in (u+.059,v-.065):
                    x,y=xy(*p,d=offset)
                    b.cyl((x,y,h),(x,y,h+.0016),.0052,'#372e2e',5)
        if i%4==0:
            b.box(p[0],p[1],SHELF-.088,.081,2.13,.17,'wood',p[2])
    count=round(deck.length/1.52)
    for i in range(count+1):
        s=i*deck.length/count
        for d in (-.932,.91):
            x,y,a=at(deck,s,d)
            b.box(x,y,SHELF-.46,.102,.115,.819,'wood',a)
        x,y,a=at(deck,s,-.984)
        b.box(x,y,SHELF+.203,.043,.041,.396,'metal',a)
        b.box(x,y,SHELF+.049,.113,.083,.029,'steel',a)
        if i<count:
            x2,y2,_=at(deck,s+deck.length/count,-.984)
            b.beam((x,y,SHELF+.42),(x2,y2,SHELF+.42),.075,.049,'metal')
            b.beam((x,y,SHELF-.04),(x2,y2,SHELF-.04),.12,.15,'river_seat')
            b.beam((*pt(deck,s),SHELF-.011),(*pt(deck,s+deck.length/count),SHELF-.011),2.035,.067,'#46382e')
    for l in pier_links:
        x,y,a=at(l,0)
        for i in range(3):
            z=SHELF+.034+.124*(i+1)
            for side in [-.521,.521]:
                b.box(*xy(x,y,a,.205+.36*i,side),z-.267,.357,1.039,.535,'river_pier',a)
            b.box(*xy(x,y,a,.046+.36*i),z+.002,.013,2.07,.004,'river_stone',a)
        for j in range(4):
            for i in range(3):
                b.box(*xy(x,y,a,1.376+.56*j,(i-1)*.697),.0,.555,.692,.141,'river_pier',a)
    for m in (17.21,51.45,82.84,104.18,124.42):
        bench(b,*at(deck,m,1.269),SHELF,3.25 if m==104.18 else 2.94)
    for l,s,side in [(north,8.3,1),(north,16.3,1),(north,28.9,1),(north,59.7,1),
                     (north,94.1,1),(north,151.4,1),(opposite,34.7,1),(opposite,95.3,1),
                     (opposite,157.8,1),(opposite,217.27,1)]:
        p=at(l,s,1.399*side)
        if surface.distance(Point(p[:2]))>.33 and abs(s-shade)>6:
            bench(b,*p,l=2.67)
    b.finish()

def pergola():
    """Six one-sided frames and a two-part translucent/louvered canopy, plate 07."""
    b=Batch(G,'池岸休憩廊 · 白色弯梁、玻璃顶、格栅与条凳')
    x,y,a=at(north,shade)
    def v(d,u,z):return (*xy(x,y,a,d,u),z)
    for i in range(5):
        d=1.49*(i-2)
        b.cyl(v(d,1.55,-.28),v(d,1.55,2.465),.096,SHADE,14)
        b.cyl(v(d,1.55,.044),v(d,1.55,.171),.138,'metal',14)
        for j in range(8):
            def bend(t):return v(d,1.30+.25*cos(pi*t/2),2.462+.25*sin(pi*t/2))
            b.cyl(bend(j/8),bend((j+1)/8),.096,SHADE,12)
        b.cyl(v(d,1.3,2.712),v(d,-.95,2.712),.092,SHADE,12,.058)
        b.box(*v(d,.408,2.835),.107,2.74,.116,SHADE,a)
        if i:
            bench(b,*v(d-.745,1.336,.021)[:2],a,.021,1.483)
            b.box(*v(d-.745,.961,2.764),1.09,.043,.036,'glow_river',a)
    for u in [-.941,.415,1.793]:
        b.box(*v(0,u,2.926),6.66,.078,.132,SHADE,a)
        b.box(*v(0,u,3.004),6.73,.095,.025,'steel',a)
    for i in range(21):
        d=(i-10)*.128-.251
        b.box(*v(0,d,2.937),6.63,.047,.107,'river_wood',a)
        b.box(*v(0,d,2.894),6.64,.045,.048,SHADE,a)
    for i in range(5):
        b.box(*v((i-2)*1.322,1.097,2.962),1.316,1.328,.031,'skyglass',a)
        b.box(*v((i-2.5)*1.322,1.097,2.958),.032,1.332,.051,'metal',a)
    b.box(*v(0,1.406,-.034),6.62,1.08,.17,'gravel',a)
    b.finish()

def light():
    from lamps import fixture,AMBER,WARM
    fixture('六角亭 · 内檐吊灯',(*PAV,3.31),202,AMBER,.26,group=G)
    cornice=Batch(G,'环檐 · 暖白线灯')
    for j in range(6):
        a=j*pi/3
        def edge(r,w,z):return (*xy(*PAV,a,r,w),z)
        cornice.beam(edge(2.008,-.835,3.485),edge(2.008,.835,3.485),.032,.044,'glow_rail')
        fixture('六角亭 · 檐下反射',edge(2.56,0,3.33),28,AMBER,.19,edge(1.98,0,3.86),110,group=G)
    cornice.finish()
    x,y,a=at(north,shade)
    for i in (-1,1):
        fixture('白廊 · 格栅下照',(*xy(x,y,a,1.46*i,.688),2.585),26,WARM,.24,
                area=1.62,group=G)
    b=Batch(G,'双桥 · 端柱地灯')
    for ends in [EAST,WEST]:
        for s in [.098,.902]:
            x,y,a=at(LineString(ends),LineString(ends).length*s)
            for d in (-1,1):
                b.box(*xy(x,y,a,d=.917*d),.439,.189,.042,.087,'glow_river',a)
                fixture('小拱桥 · 侧照',(*xy(x,y,a,d=.852*d),.61),18.4,AMBER,.072,group=G)
    b.finish()

def island_path():
    return spline([WEST[1],(148.84,-83.92),(150.29,-81.05),(151.86,-78.63),
                   (153.05,-75.79),(153.41,-71.67),(153.63,-67.7),EAST[0]])

def island():
    import terrain as t
    b=Batch(G,'小岛 · 花岗岩步石、台前铺装与坡脚石')
    path=island_path()
    count=round(path.length/.575)
    for i in range(count):
        q=[pt(path,path.length*(i+s)/count,d) for s,d in [(.032,-.9),(.962,-.9),(.962,.9),(.032,.9)]]
        b.poly(q,-.231,U(.052,.068),R.choice(('river_pier','paving','river_coping')))
    # Small irregular paving around the octant facing the island path.
    area=Point(*PAV).buffer(3.15).difference(path.buffer(.899)).difference(Point(*PAV).buffer(2.45))
    cloud=sh.MultiPoint([(PAV[0]+U(-3.5,3.5),PAV[1]+U(-3.4,3.4)) for i in range(173)])
    for cell in sh.get_parts(sh.voronoi_polygons(cloud)):
        q=cell.intersection(area).buffer(-.009)
        t.surface(b,q,.046,R.choice(('paving','stone','river_pier','river_stone')))
    for c,h in [(WEST,.1),(EAST,.11)]:
        line=LineString(c)
        for s in [2.1,line.length-2.08]:
            for i in (-1,1):
                x,y,a=at(line,s,i*1.37)
                for k in range(19):
                    p=xy(x,y,a,U(-1.24,1.23),i*U(-.17,.98))
                    d=Point(p).distance(t.lake)
                    z=-1.221+min(1,d/1.6)*1.223
                    b.cyl((*p,z-.24),(*xy(*p,U(0,pi),.076),z+U(.08,.25)),
                          U(.13,.30),R.choice(('stone','bank','river_stone','gravel')),6,U(.12,.29))
    b.finish()

def lotus(b,p,colour,h,r,tilt):
    """Rolled leaf margins, a downward fold and radial ribs; dormant leaves across the water."""
    x,y=p
    a=U(0,tau)
    q=(x,y,h)
    b.cyl((x+.07,y-.05,-1.37),q,.009,'#665e32',5,.006,False)
    n=17
    def rim(i,k):
        j=i*tau/n
        u=r*k*(1+.061*cos(j*5+a))
        return (*xy(x,y,a+j,u),h+r*k*(.218+tilt*cos(j)+.097*sin(3*j+a)+.061*cos(5*j)))
    for i in range(n):
        a0,a1=rim(i,1),rim(i+1,1)
        b.face([q,a0,a1],colour)
        if tilt>.41:
            b.face([a0,rim(i,1.06)[:2]+(a0[2]-.078,),rim(i+1,1.06)[:2]+(a1[2]-.078,),a1],colour)
    if r>.193:
        for j in range(0,n,2):
            a1=rim(j,.86)
            b.face([(x-.008,y,h+.007),(x+.008,y+.012,h+.007),(*a1[:2],a1[2]+.005)],'#978450')

def margins():
    import terrain as t
    b=Batch(G,'沿岸荷丛 · 荷叶、枯梗、芦苇和浅水草')
    l=spline([(142.03,-92.12),(141.15,-87.46),(141.46,-77.26),(142.16,-70.61),
              (144.96,-65.7),(147.41,-62.46)])
    def group(p,n,r,aged):
        for i in range(n):
            q=xy(*p,U(0,tau),sqrt(R.random())*r)
            if not t.lake.contains(Point(q)):continue
            age=R.random()<aged
            co=R.choice(('#7c5733','#a67741','#8e753a','#715431','#92674a')) if age else R.choice(('#5e7532','#798244','#536526','#7c8745','#89833d'))
            z=U(-1.13,-.65) if age else U(-1.235,-1.104)
            lotus(b,q,co,z,U(.09,.22),U(.39,1.01) if age else U(-.099,.269))
    for i in range(63):
        group(pt(l,U(2,l.length-1.27),U(-.935,.94)),15,U(.33,1.29),.433)
    for i in range(35):
        group(pt(deck,U(3.7,deck.length-4),U(-4.9,-3.52)),R.randint(7,21),U(.44,1.67),.62)
    for m in [98.34,100.21,105.43,115.73,121.81]:
        group(pt(deck,m,-4.32),26,1.4,.78)
    for p in [(145.2,-13.49),(143,-30.4),(146.1,-45.43),(159.8,-22.91),(164.7,-29.12),
              (159.5,-74.5),(157.4,-76.7),(156.6,-79.5),(153.6,-83.7)]:
        group(p,24,1.56,.22)
    # Clumps are real tapered blades, coarser on the opposite bank.
    for line,offset,rep in [(deck,-2.96,405),(l,1.77,82),(l,-1.77,72),
                            (opposite,-3.79,150),(north,-2.96,177)]:
        for j in range(rep):
            x,y,a=at(line,U(.1,line.length-.1),offset+U(-.25,.36))
            if not t.lake.buffer(.75).contains(Point(x,y)):continue
            for k in range(21):
                u,v=xy(x,y,a,U(-.53,.53),U(-.132,.132))
                z=-1.25+min(.77,Point(u,v).distance(t.lake))*.741
                ang=U(0,pi*2);rad=U(.082,.367);h=U(.136,.549)
                co=R.choice(('#546124','#626d27','#736d30','#787333','#9b8744'))
                b.face([(*xy(u,v,ang,d=-.025),z-.174),(*xy(u,v,ang,d=.028),z-.174),
                        (*xy(u,v,ang,rad),z+h)],co)
    b.finish()

def planting():
    import terrain as t
    replace=sh.union_all([deck.buffer(5.38),t.garden_island.buffer(2.3),surface.buffer(.63),
                          Point(pt(north,shade)).buffer(4.82),
                          LineString(WEST).buffer(2.22),LineString(EAST).buffer(2.14)])
    sh.prepare(replace)
    trees[:]=[p for p in trees if not replace.contains(Point(p[:2]))]
    b=Batch(G,'垂柳根颈与树白、冬枝、树木支架')
    def lime(x,y,z,h):
        # Tapered and irregular lower band, staggered upper lip.
        n=14
        a=U(0,pi)
        radii=[(1+.074*sin(5*i+a)+U(-.045,.065))*h*.026 for i in range(n)]
        lo=[z+U(.777,1.013) for _ in range(n)]
        def v(i,j):
            return (*xy(x,y,a+tau*i/n,radii[i%n]*[1.31,1.,.949,.854][j]),
                    [z-.26,z+.083,lo[i%n],lo[i%n]+.108][j])
        for i in range(n):
            for j in range(3):
                b.face([v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)],
                       R.choice(('#d2cabe','#dad3c6','#c5c4b2','river_coping')) if j<2 else 'bark')
            for k in range(4):
                p=interp(v(i,1),v(i+1,1),U(.25,.86))
                q=interp(v(i,2),v(i+1,2),U(.25,.86))
                u=U(.04,.76)
                def split(s,d):
                    return (*xy(*interp(p,q,s)[:2],a+tau*(i+.5)/n,.003,d),interp(p,q,s)[2])
                b.face([split(u,-.014),split(u+U(.057,.21),0),split(u,.011)],'#837062')
    def sapling(x,y,h,stakes=True):
        if not t.lake.distance(Point(x,y))>1.6 or surface.distance(Point(x,y))<1.12:return
        p=(x,y,-.042);fork=(x+U(-.084,.047),y+U(-.043,.049),h*.392)
        b.cyl(p,fork,h*.017,'bark',8,h*.009)
        b.cyl(p,interp(p,fork,.685),h*.0174,'river_coping',8,h*.012)
        if stakes:
            for i in range(3):
                a=2*pi*i/3+.105
                b.cyl((*xy(x,y,a,.972),-.14),interp(p,fork,.85),.043,
                      '#327264' if i%3 else 'wood',7,.033)
            b.cyl(interp(p,fork,.816),interp(p,fork,.908),.102,'#426554',10,.098)
        for i in range(7):
            a=2.4*i
            h1=U(.67,1.05)*h
            t0=(*xy(*fork[:2],a,h*U(.115,.223)),h1)
            kn=(*xy(*interp(fork,t0,.53)[:2],a+.78,U(.052,.191)),h1*.751)
            b.cyl(fork,kn,.031,'bark',5,.019,False)
            b.cyl(kn,t0,.019,'bark',5,.005,False)
            for j in range(7):
                q=interp(kn,t0,U(.06,1))
                d=a+U(-1.85,1.85)
                tip=(*xy(*q[:2],d,U(.19,.51)),q[2]+U(.107,.655))
                b.cyl(q,tip,.0098,'#6f543e',4,.002,False)
                end=(*xy(*tip[:2],d+1.037,U(.033,.143)),tip[2]+U(.074,.135))
                b.cyl(interp(q,tip,.514),end,.005,'#876a48',4,.002,False)
    for s,h in [(5,6.33),(23.5,7.1),(28.52,5.27),(47.2,6.44),(57.58,4.35),(79.6,6.25),
                (90.42,5.9),(93.67,7.31),(96.55,5.8),(114.46,6.96),(132.83,6.68)]:
        x,y,_=at(deck,s,2.16)
        tree(x,y,h,'willow',-.195)
        lime(x,y,-.195,h)
    for x,y,h,k in [(155.62,-64.32,11.63,'tree'),(148.65,-68.46,9.06,'tree'),
                     (159.05,-65.85,5.3,'willow'),(155.6,-72.8,4.2,'willow'),(155.97,-70.24,6.16,'willow'),(146.01,-83.2,3.91,'willow'),
                     (158.44,-67.55,6.26,'tree'),(137.08,-102.51,6.65,'willow'),
                     (132.67,-58.43,8.13,'tree'),(142.41,-52.28,6.38,'red'),
                     (131.84,-87.55,7.53,'tree'),(132.31,-71.40,8.1,'tree'),
                     (154.81,-3.58,6.98,'tree'),(137.25,-11.33,6.21,'willow'),
                     (134.61,-15.91,7.23,'tree'),(144.52,-3.65,8.86,'tree'),
                     (146.61,-2.83,5.15,'red'),(169.93,-17.84,7.51,'willow')]:
        if t.lake.distance(Point(x,y))>1.54 and surface.distance(Point(x,y))>.38:
            tree(x,y,h,k)
            lime(x,y,0,h)
    for s in [27.,40.1,64,70.7,96.4,106.21,114.8,126.82]:
        sapling(*pt(main,s,2.9),U(3.4,5.6))
    for s in [76,82,89,100,106,112,118,128.7,135.1,144.3]:
        sapling(*pt(north,s,3.65),U(3.2,5.4))
    for x,y in [(146.69,-82.13),(145.39,-73.55),(130.42,-64.09),(134.25,-92.03)]:
        sapling(x,y,U(3,4.1),False)
    stones=island_path().buffer(1.5)
    for x,y,r in [(145.73,-78.89,1.2),(144.84,-76.12,1.26),(148.59,-71.91,1.23),
                  (151.4,-68.46,1.05),(146.13,-83.44,.58),(145.28,-82.62,.73),
                  (132.4,-57.2,1.47),(138.01,-103.42,1.32),(167.51,-17.72,1.05)]:
        for i in range(4):
            p=xy(x,y,i*2.39996,U(.026,.77))
            if t.lake.distance(Point(p))>1.52 and surface.distance(Point(p))>.73 and not stones.contains(Point(p)):
                tree(*p,U(.55,1.09)*r,'bush')
    b.finish()

def ground_detail():
    """Folds in small, fallen leaves catch the light. Seeded independently of users' plants."""
    b=Batch(G,'岸草与栈道边的零星落叶')
    for i in range(1620):
        s=U(0,deck.length)
        d=R.choice((-1,1))*(.91-U(.03,.914)**3)
        x,y,a=at(deck,s,d)
        z=SHELF+.0354
        if R.random()<.42:
            x,y,a=at(north,U(0,north.length),d);z=WALK+.003
        a+=U(-pi,pi);w=U(.016,.062)
        def f(u,v,h):return *xy(x,y,a,u*w,v*w),z+w*h
        co=R.choice(('#947137','#aa8847','#c59d47','#73402d','#bb6b24','#aa7936'))
        b.face([f(-1,0,.09),f(0,-.531,.012),f(.82,0,.044),f(-.12,.012,.163)],co)
        b.face([f(-1,0,.09),f(-.12,.012,.163),f(.82,0,.044),f(0,.447,.01)],co)
    for i in range(1654):
        s=U(0,deck.length);d=U(-2.38,-1.085)
        x,y,a=at(deck,s,d)
        z=SHELF-max(0,(-d-1.26)*.756)
        for j in range(8):
            p=xy(x,y,U(0,tau),U(0,.143))
            angle=U(0,tau)
            h=U(.079,.347);q=xy(*p,angle,h*U(.17,1.2))
            co=R.choice(('#5e6941','#616630','#899249','#998d41','#617c34','#62692f'))
            b.face([(*xy(*p,angle,d=-.024),z-.06),(*xy(*p,angle,d=.024),z-.06),(*q,z+h)],co)
    b.finish()

def turf():
    """Dappled grass in the foreground of the towpath cameras. Heights follow the formed land."""
    import terrain as t
    import numpy as np
    from kit import instances
    rr=random.Random(49079);rng=np.random.default_rng(49079)
    areas=sh.union_all([Point((102,-131)).buffer(15.8),Point((161,-17)).buffer(12.4),
                      t.garden_island,Point((139,-97)).buffer(8.2)])
    bare=sh.union_all([surface.buffer(.063),deck.buffer(1.077),island_path().buffer(1.04),
                        LineString(WEST).buffer(1.34),LineString(EAST).buffer(1.34),
                        Point(PAV).buffer(3.05)]+[line.buffer(1.47) for line in pier_links])
    soil=areas.difference(bare).difference(t.lake.buffer(1.595))
    sh.prepare(soil)
    x=rng.uniform(85,175,168000)
    y=rng.uniform(-148,-4,168000)
    keep=sh.contains_xy(soil,x,y)
    x=x[keep];y=y[keep]
    h=sh.distance(sh.points(x,y),deck)
    base=SHELF*(1-np.clip((h-1.26)/1.92,0,1))
    patches=[[] for _ in range(4)]
    for u,v,z in zip(x,y,base):
        a=rr.random()*tau
        fade=.49+.17*sin(u*1.17+v*.35)+.18*cos(u*.8-v*1.93)+.16*cos(v*4.7+u*2.31)
        rot=rr.random()
        p=(0 if fade<.245 else 1 if fade<.43 else 2 if fade<.61 else 3) if rot<.78 else rr.randrange(4)
        w=rr.uniform(.76,1.35)
        patches[p].append(((u,v,z-.011),(0.,0.,a),(w,w,rr.uniform(.69,1.38)*(.74+.61*fade))))
    for i,items in enumerate(patches):
        b=Batch(None,'近岸草簇'+str(i))
        cols=['#827736','#b49d58','#96924b','#88913c','#707d34','#656f25','#607329','#485e1d'][i:i+4]
        for j in range(100):
            a=rr.uniform(0,tau);r=.263*sqrt(rr.random());x,y=r*cos(a),r*sin(a)
            a+=rr.uniform(-1,1);length=rr.uniform(.029,.073)
            w=rr.uniform(.002,.005);c=rr.choice(cols)
            q0=(*xy(x,y,a,0,w),-.013);q1=(*xy(x,y,a,0,-w),-.013)
            q2=(*xy(x,y,a,.18*length,w*.53),length*.69)
            q3=(*xy(x,y,a,.18*length,-w*.53),length*.69)
            tip=(*xy(x,y,a,rr.uniform(.36,1.05)*length),length)
            b.face([q0,q1,q3,q2],c);b.face([q2,q3,tip],c)
        instances(G,'驳岸 · 细草 '+str(i+1),b.finish(source=True),items)

def visitors():
    from detail import person
    b=Batch(G,'慢行道 · 散步与小憩')
    for l,s,d,z in [(north,65,.073,WALK),(north,111,-.154,WALK),
                    (main,30.17,-.241,WALK),(main,30.08,.388,WALK),
                    (opposite,107,.17,WALK),(opposite,209.7,-.26,WALK),
                    (opposite,209.3,.382,WALK),(deck,123.2,.13,SHELF+.035)]:
        x,y,a=at(l,s,d)
        person(b,(x,y,z),a+pi*(l is north),'walk')
    person(b,(*PAV,.758),-.38,'stand')
    q=b.finish()
    for f in q.data.polygons:f.use_smooth=True

def build():
    R.seed(10957)
    finishes()
    masonry()
    bridge(WEST,True)
    bridge(EAST,False)
    island()
    pavilion()
    promenade()
    pergola()
    planting()
    ground_detail()
    margins()
    turf()
    visitors()
    light()
