"""The surrounding city is a view-dependent approximation, kept outside the campus collection."""
from kit import Batch,instances,tree
from terrain import P,M,footprint,surface,shape,Point
from math import cos,sin,pi,tau,hypot,exp,sqrt,atan2
from collections import defaultdict
import shapely as sh,random
import terrain
from mathutils.noise import fractal,noise
R=random.Random(1247);U=R.uniform
G='11 城市背景 · 示意'
def block(idx):
    b=Batch(None,'长沙 / 城市背景 %02d'%idx)
    def box(*q):b.box(*q)
    kind=idx//5
    n=[4,7,10,17,28,6,3,6][kind]+(idx%5-2 if kind!=6 else 0)
    h=3.15 if kind<5 else 3.8
    H=n*h+.62
    L=[17,43,54,44,37,67,13,49][kind];W=[13,14,19,20,18,27,11,16][kind]
    k=R.choice(['#ad998a','#b6b1ab','#b2a392','#d5cbbb','#a09485','#b1a393','#c3beb1','#d2d1c8'])
    plinth=R.choice(['#73767a','#847971','#806456','#54565b','#8d7764'])
    if kind==5:k=R.choice(['#e6e4de','#868581','#a59787','#556166','#cfd0c9'])
    if kind==7:k='#d7d4c7'
    box(0,0,H*.5,L,W,H,k)
    box(0,0,1.7,L+.25,W+.28,3.4,plinth)
    box(0,0,H+.09,L+.62,W+.62,.26,'stone')
    box(0,0,H+.32,L-.65,W-.7,.24,R.choice(('roof','gravel','#827870','#83847e')))
    box(1.6,.48,H+1.32,L*.246,W*.453,2.08,'wall')
    for r in range(1 if kind in (0,6) else 4):
        box(L*.26+r*.9,W*.22,H+.96,.79,1.24,1.33,'ivory')
    count=max(3,round(L/(4.1 if kind!=5 else 2.46)))
    for sg in (-1,1):
        for level in range(n):
            z=level*h+h*.56
            box(0,sg*(W/2+.096),z,L-1.3,.19,h*(.6 if kind!=5 else .76),R.choice(('window','mirr','window2','window3','glass')))
            box(sg*(L/2+.11),0,z,.24,W*.51,1.66,'window')
            if kind not in (5,6,7) and idx%3:
                box(0,sg*(W/2+.29),z-1.24,L-1.65,.95,.19,'trim')
            if kind not in (5,6) and level>0:
                for j in range(count):
                    if R.random()<.33:
                        box((L-1.3)*((j+.5)/count-.5),sg*(W/2+.2),z,(L-1.3)/count*.82,.05,h*.54,R.choice(('glass2','glass3','window2','window3')))
        for j in range(count+1):
            x=(L-1.3)*(j/count-.5)
            box(x,sg*(W/2+.19),H*.5,.32 if kind==5 else .86,.34,H+.2,k)
        for j in range(4):
            box(sg*(L/2+.16),(j-1.5)*W*.18,H*.5,.31,.73,H,k)
        if kind in (1,2,3,4):
            for frac in [-.307,.22]:
                box(L*frac,sg*(W/2+.36),H*.5,3.52,1.28,H+.68,plinth)
                for level in range(n):box(L*frac,sg*(W/2+1.),level*h+h*.54,2.68,.1,1.86,'window')
    if kind in (6,7):
        tile=R.choice(('#755044','#8c5145','#635858','#575855'))
        w=W*.56;z=H+3.84
        for sg in (1,-1):
            ps=[(-L*.53,sg*w,H),(L*.53,sg*w,H),(L*.53,0,z),(-L*.53,0,z)]
            b.face(ps if sg<0 else ps[::-1],tile)
            b.face([(sg*L*.5,-w,H),(sg*L*.5,w,H),(sg*L*.5,0,z)],k)
        box(0,0,z,L*1.07,.43,.26,'stone')
    if kind==5:
        box(-L*.14,-W*.5-.64,H*.5,L*.22,1.3,H+.06,'glass')
        for j in range(6):box(-L*.24+j*.04*L,-W*.5-1.33,H*.5,.35,.34,H+.3,k)
    return b.finish(source=True)
def hills():
    b=Batch('13 天际线 · 岳麓山及远山','层峦 · 三重山体')
    # A low broad ridge toward the north, secondary contours over the west bank.
    for r,base,amp,n in [(0,1800,103,850),(1,2090,112,960),(2,2740,133,1030)]:
        rings=[]
        for j in range(29):
            u=j/28
            ring=[]
            for i in range(n):
                a=i*tau/n
                d=base+u*954+114*sin(a*5+2*r)+49*cos(a*13+r)
                x=d*cos(a);y=d*sin(a)
                main=1.1*exp(-((a-1.71)/.24)**2)+.7*exp(-((a-2.66)/.44)**2)
                height=amp*(.44+main+.24*sin(8*a+r)+.10*sin(17*a+1.7*r))
                f=fractal((x*.0029,y*.0029,1.33+r),1.11,2.08,6)
                z=-5+sin(u*pi)**1.45*max(26,height+amp*.314*f)+sin(u*pi)*8.*noise((x*.061,y*.061,2.7))
                ring.append((x,y,z))
            rings.append(ring)
        faces=[]
        for d in range(len(rings)-1):
            for i in range(n):
                j=(i+1)%n
                faces.append((d*n+i,(d+1)*n+i,(d+1)*n+j,d*n+j))
        b.verts([v for row in rings for v in row],faces,'hill'+str(r+1))
    o=b.finish()
    o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
def build():
    hills()
    items=defaultdict(list)
    b=Batch(G,'后湖片区与周边街道')
    crop=footprint.buffer(6,join_style='mitre')
    outerland=sh.box(-3700,-3500,4100,4130).difference(crop).difference(terrain.lake.buffer(1.8))
    surface(b,outerland,.006,'park')
    water=shape([(-142,671),(-125,706),(-63,733),(13,761),(59,747),(117,769),(182,743),(276,682),(300,590),(271,544),(201,567),(119,592),(64,640),(7,625),(-66,632)],lambda x,y:(x,y),3)
    surface(b,water,.138,'water')
    forest=sh.union_all([sh.box(-2000,-1600,1990,2200).difference(sh.box(-1390,-1180,1300,1530)),water.buffer(32)]).difference(sh.union_all([terrain.lake.buffer(2),water,crop]))
    surface(b,forest,.017,'forest')
    blocked=sh.union_all([crop,terrain.lake,water.buffer(8)])
    sh.prepare(blocked)
    def free(x,y):return not blocked.contains(Point(x,y))
    city_areas=[]
    def put(x,y,k,a=0,scale=1,fixed=None):
        if free(x,y) and hypot(x,y)<1410:
            w=[17,43,54,44,37,67,13,49][k]*scale*.55
            h=[13,14,19,20,18,27,11,16][k]*scale*.57
            area=sh.box(x-w,y-h,x+w,y+h)
            if blocked.intersects(area) or any(area.intersects(a) for a in city_areas[-135:]):return
            city_areas.append(area)
            idx=k*5+R.randrange(5) if fixed is None else fixed
            items[idx].append(((x,y,0),(0.,0.,a),(scale*U(.955,1.05),scale,scale*U(.92,1.07))))
    # Paired buildings, gable roofs, small scattered infill. The foreground row follows photo 06.
    for i in range(2):
        put(-337+i*87,303,2,0,1.18,10+3*i)
    for j in range(4):
        for i in range(3):
            put(-302+66*i+4*j,354+j*51,7,.07,1.03)
    for i in range(4):
        for j in range(3):
            put(-274+78*i,561+j*51,1 if i!=2 else 2,.06)
    for i in range(4):
        put(94+i*122,408+i*14,5,.096,1.20)
    for i in range(6):
        put(317+60*i,282+21*(i%2),5,.15, .825)
    for j in range(3):
        for i in range(4):
            put(376+i*61,395+j*53,1,.12,.93)
    for i in range(4):
        for j in range(6):put(-590+54*i,80+j*34,0,.04,.8)
    # Fine-grained village infill south of the lake.
    for i in range(12):
        for j in range(6):
            if R.random()>.21:
                put(-133+i*32+U(-5,5),457+j*24+U(-4,4),6,U(-.24,.2),U(.72,1.31))
    # Street grid has two directions to avoid a regular wall at the skyline.
    streets=[]
    def road(x,y,q,r,w):
        g=sh.LineString([(x,y),(q,r)]).buffer(w/2,cap_style='flat').intersection(outerland).difference(water)
        streets.append(g)
    for x in [-1412,-1160,-908,-390,305,596,809]:
        road(x,-1310,x-15,1630,17 if x!=809 else 29)
    for y in [-1280,-1040,-795,-558,-333,218,575,861,1090,1381]:
        road(-1560,y,821,y+11,16)
    for j in range(12):
        y=-1490+j*248
        for i in range(9):
            x=-1387+i*250
            if (-898<x<642 and -305<y<715) or (x<-380 and y>695 and x>-1150):continue
            kind=R.choice([1,1,2,2,3,4,5])
            if abs(x)<420 and y>600:kind=1
            if x< -735 and 0<y<557:kind=R.choice([1,1,2,5])
            for jj in range(3):
                for ii in range(3):
                    if R.random()<.24:continue
                    xx=x+ii*71+15+U(-10,10)
                    yy=y+jj*71+15+U(-9,9)
                    if -912<xx<787 and -335<yy<712:continue
                    if abs(xx)<630 and 650<yy<955:kind=R.choice([0,1,2])
                    put(xx,yy,kind,.08*R.choice([-1,0,1]),U(.78,1.15))
    for i in range(15):
        for j in range(3):put(-1260+j*75,110+i*73,1 if j%2 else 3,0,U(.78,1.02))
    for i in range(9):
        for j in range(4):put(-869+i*55,-203+j*51,6,-.09,U(1.03,1.68))
    for i in range(16):
        for j in range(2):put(-595+i*78,-379-j*70,2 if i%4 else 3,.12,U(.84,1.06))
    for i in range(14):
        for j in range(3):put(459+i*23,-55-j*54,6,U(-.33,.33),U(1.,1.37))
    for i in range(11):
        for j in range(4):put(-336+i*86,801+j*68,1 if i%4 else 2,.07,U(.8,1.17))
    for i in range(6):
        for j in range(3):put(-191+i*67,1073+j*92,1,-.02,1.2)
    for i in range(26):
        for j in range(3):put(-1298+i*88,1380+j*87,1 if i%6 else 3,-.03,U(.74,1.2))
    for i in range(20):
        for j in range(2):put(1199+j*76,-1090+i*122,3 if i%3 else 4,.06)
    # Difference in eaves height and roof orientation along the outer skyline.
    for key,q in items.items():
        rng=random.Random(5716+key)
        for idx,(pos,angle,sc) in enumerate(q):
            x,y,z=pos
            if hypot(x,y)<507:continue
            q[idx]=(pos,(0,0,angle[2]+rng.uniform(-.085,.085)),(sc[0],sc[1],sc[2]*rng.uniform(.787,1.097)))
    # A small park construction zone seen behind the northern teaching blocks.
    surface(b,shape([(-190,251),(-24,246),(-42,396),(-157,386)],lambda x,y:(x,y),0),.025,'mud')
    for q in [[(-56,233),(67,230),(29,338),(-32,376)],[(65,236),(267,229),(270,315),(131,324)],[(360,245),(492,228),(501,258),(455,268)], [(-840,-170),(-689,-160),(-675,-75),(-853,-80)]]:
        surface(b,shape(q,lambda x,y:(x,y),1).difference(sh.union_all(city_areas)).difference(terrain.reserve),.022,'meadow')
    for x,y in [(-99,272),(-39,324),(24,380)]:
        b.box(x,y,.076,33,20,.13,'concrete')
        for i in range(7):b.box(x-15+i*5,y,.16,.34,19,.21,'stone')
    for i in range(4):
        x,y=46+i*98,359+i*11
        w=34
        for side in [-1,1]:
            u=x+side*w*.5
            b.box(u,y,9.81,w-2,30,19.62,'ivory')
            b.box(u,y-15.02,9.18,w-4,.5,15.11,'glass')
            for k in range(12):b.box(u-15+k*2.66,y-15.28,9.3,.34,.69,16,'ivory')
            z=19.65;z1=z+3.54
            b.poly([(u-17,y-15),(u+17,y-15),(u+17,y+15),(u-17,y+15)],z-.25,z+.08,'wall')
            for q in [-1,1]:
                b.face([(u-17,y+q*15,z),(u+17,y+q*15,z),(u,y+q*15,z1)],'white')
                b.face([(u+17*q,y-15,z),(u+17*q,y+15,z),(u,y+15,z1),(u,y-15,z1)],'trim')
    for x,y in [(i,j) for i in [-724,-547,-210,144,460,711] for j in [238,733,972]]:
        if not free(x,y):continue
        road(x-71,y,x+111,y+4,6.5)
    city_union=sh.union_all(city_areas)
    ss=sh.union_all(streets).difference(terrain.lake.buffer(1.8)).difference(city_union.buffer(1))
    surface(b,city_union.buffer(5.1,join_style='mitre').intersection(outerland),.02,'concrete')
    surface(b,ss,.031,'asphalt')
    for poly in sh.get_parts(water.buffer(3)):
        terrain.row(poly.exterior,6.19,(6,14),'far')
    # Preserve long views and concentrate distant vegetation into irregular woods.
    toavoid=sh.union_all([blocked,ss,terrain.reserve,city_union])
    sh.prepare(toavoid)
    for i in range(970):
        x=U(-1310,805);y=U(-730,1360)
        if toavoid.contains(Point(x,y)):continue
        for j in range(R.randint(5,17)):
            xx=x+U(-33,33);yy=y+U(-24,24)
            if not toavoid.contains(Point(xx,yy)):tree(xx,yy,U(5.1,14.5),'far')
    for i in range(240):
        x=U(-421,347);y=U(230,516)
        if free(x,y):
            for j in range(R.randint(3,8)):tree(x+U(-9,9),y+U(-7,7),U(4,9.8),'far')
    b.finish()
    for i,row in items.items():instances(G,'楼群 %02d · %d'%(i,len(row)),block(i),row)
