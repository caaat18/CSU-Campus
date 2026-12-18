"""Campus traffic, parking and two-wheelers. +X is the vehicle heading."""
from math import sin,cos,pi,tau,atan2,hypot
from random import Random
from collections import defaultdict
from kit import Batch, instance, instances, trees
import terrain as land
from shapely import Point,Polygon

GROUP='10 校车、通勤与自行车'
R=Random(2411)
TYRE='#26282b'
RED='#b62f23'
GL='auto_glass'
PAINT=('white','#e2e1dc','metal','#333940','#424d5b','#1d2229','#98463e','#627989')
WEIGHTS=(25,16,9,7,9,15,4,5)

def loft(b,rows,mat):
    """Sweep transverse sections, with a bevel on the lower body and belt line."""
    prev=None
    for x,w,base,cap in rows:
        top=cap-base
        ring=[(x,s*w,base+f*top) for s,f in
              [(-.923,0),(.923,0),(1.,.224),(1.,.833),(.917,.977),(0,1),(-.917,.977),(-1.,.833),(-1.,.224)]]
        if prev is None:b.face(ring[::-1],mat)
        else:
            for i in range(len(ring)):
                b.face([prev[i-1],prev[i],ring[i],ring[i-1]],mat)
        prev=ring
    b.face(prev,mat)

def wheel(b,x,y,s,r=.323,width=.215):
    def disk(offset,w,ratio,m):
        p=y+s*offset
        b.cyl((x,p,r),(x,p+s*w,r),r*ratio,m,16)
    disk(-width*.5,width,1,TYRE)
    disk(width*.5,.009,.671,'steel')
    disk(width*.5+.01,.006,.535,'dark')
    for i in range(5):
        a=tau*i/5
        yt=y+s*(width*.5+.015)
        b.beam((x,yt,r),(x+.611*r*cos(a),yt,r+.611*r*sin(a)),r*.106,r*.126,'metal')
    disk(width*.5+.012,.02,.196,'metal')

def sedan(m,suv):
    b=Batch(GROUP,'通勤车 · '+m+' / '+('旅行' if suv else '轿车'))
    # A tapered body, separate windscreen, inset side glass and contrasting roof.
    h=.117 if suv else 0
    loft(b,[(-2.27,.766,.347,.823+h),(-2.133,.877,.236,.968+h),
            (-1.46,.9,.207,.99+h),(-.19,.912,.19,.915+h),
            (1.11,.896,.196,.898+h),(1.945,.845,.222,.773+h),
            (2.238,.762,.334,.693+h)],m)
    c=1.493+h*1.94
    rear=-2.117 if suv else -1.791
    back=-1.688 if suv else -1.018
    flank=[(rear,.809,.948+h),(back,.659,c-.062),(-.42,.672,c),(.334,.669,c-.062),(1.258,.806,.888+h)]
    for s in (-1,1):
        def side(i):x,y,z=flank[i];return (x,y*s,z)
        def base(i):x,y,z=flank[i];return (x,s*.83,.947-.03*x+h)
        for i in range(4):
            pts=[side(i),side(i+1)]
            if i!=3:pts.append(base(i+1))
            if i:pts.append(base(i))
            b.face(pts if s==1 else pts[::-1],GL)
            b.beam(side(i),side(i+1),.063,.077,m)
            b.beam(base(i),base(i+1),.048,.064,'metal')
            if i:b.beam(base(i),side(i),.052,.109,m if i==1 else TYRE)
        for x in (-1.41,1.408):wheel(b,x,.832*s,s,.347 if suv else .321)
        b.box(.668,.907*s,.995+h,.195,.197,.107,m)
        b.box(.565,.946*s,1.002+h,.026,.147,.081,'steel')
        b.box(-.05,.913*s,.274,2.16,.037,.085,'dark')
        for x in (-.915,.027):
            b.box(x,.914*s,.777+h,.202,.024,.039,'metal')
        for x in (-1.12,-.26,.818):
            b.box(x,.914*s,.608+h*.5,.009,.019,.59+h,'rail')
        b.box(2.176,.563*s,.592+h,.173,.39,.12,'ivory',-.26*s)
        b.box(-2.232,.615*s,.708+h,.117,.36,.158,RED,.25*s)
        b.box(-2.241,.599*s,.719+h,.128,.115,.064,'ivory')
        if suv:b.beam(side(1),side(3),.051,.104,'steel')
    for i in range(4):
        x,y,z=flank[i];xx,yy,zz=flank[i+1]
        b.face([(x,-y,z),(xx,-yy,zz),(xx,yy,zz),(x,y,z)],GL if i in (0,3) else m)
    if suv:b.box(-.666,0,c,.812,1.034,.027,'auto_glass')
    b.box(2.239,0,.491,.027,.773,.233,'shadow')
    for z in (.416,.493,.569):b.box(2.256,0,z,.021,.749,.018,'steel')
    for x in (-2.275,2.268):b.box(x,0,.449,.018,.441,.142,'#1d569f')
    return b.finish(source=True)

def shuttle():
    b=Batch(GROUP,'十二米校车 · 白底蓝腰线')
    loft(b,[(-5.79,1.113,.42,3.11),(-5.56,1.222,.301,3.32),
            (5.432,1.222,.321,3.32),(5.756,1.111,.425,3.036)],'white')
    for s in (-1,1):
        for x in (-3.294,3.674):wheel(b,x,1.1*s,s,.509,.297)
        b.box(0,1.22*s,2.139,11.16,.066,1.398,GL)
        b.box(0,1.226*s,1.178,11.03,.042,.231,'#356895')
        b.box(0,1.224*s,.993,11.03,.044,.062,'#a79672')
        b.box(0,1.226*s,2.893,11.09,.04,.091,'rail')
        for j in range(11):
            x=-5.39+1.085*j
            b.box(x,1.26*s,2.158,.086,.052,1.375,'dark')
            if j<10:
                b.box(x+.54,1.258*s,2.597,1.027,.042,.044,'rail')
                b.box(x+.54,1.232*s,.684,1.018,.037,.276,'trim')
        b.box(5.549,1.411*s,2.251,.188,.223,.409,TYRE)
        b.beam((5.29,s*1.07,2.913),(5.575,s*1.442,2.359),.072,.077,'dark')
        b.box(5.761,.845*s,.817,.066,.407,.145,'ivory')
        b.box(-5.794,.991*s,.833,.063,.217,.609,RED)
    for x in (-1.19,4.838):
        b.box(x,-1.27,1.582,1.008,.07,2.478,'dark')
        for u in (-.251,.251):
            b.box(x+u,-1.31,1.719,.416,.025,1.933,'auto_glass')
    b.box(-5.8,0,2.289,.048,2.138,1.063,'auto_glass')
    b.box(5.762,0,2.07,.061,2.228,1.87,GL)
    b.box(5.804,0,2.795,.031,1.377,.236,'shadow')
    b.box(5.793,0,2.047,.032,.042,1.802,'rail')
    for z in (.725,.856,.987):b.box(5.78,0,z,.073,1.169,.061,'steel')
    for x in (-5.803,5.807):b.box(x,0,.583,.05,.457,.141,'yellow')
    b.box(-.747,0,3.365,3.91,1.802,.232,'metal')
    for x in (-1.733,-.69,.329):b.cyl((x,0,3.48),(x,0,3.532),.403,'rail',14)
    for x in (-4.1,3.186):b.box(x,0,3.384,.854,1.044,.189,'ivory')
    return b.finish(source=True)

def cycle(color,electric=False):
    b=Batch(GROUP,'电动车' if electric else '自行车')
    r=.235 if electric else .328
    for x in (-.566,.556):
        for i in range(16):
            def q(j):return (x+r*cos(j*pi/8),0,r+.024+r*sin(j*pi/8))
            b.beam(q(i),q(i+1),.092 if electric else .048,.052 if electric else .04,TYRE)
            if not electric and i%2==0:b.beam((x,0,r+.024),q(i),.012,.012,'steel')
        b.cyl((x,-.055,r+.024),(x,.055,r+.024),r*.778 if electric else .048,'steel',10)
    def tube(p,q,w=.04,m=color):b.beam((p[0],0,p[1]),(q[0],0,q[1]),w,w,m)
    tube((.556,r),(.337,1.12),.067,'steel')
    tube((-.566,r),(-.12,.79),.04)
    tube((-.566,r),(.03,.358))
    tube((-.12,.79),(.03,.358))
    tube((.03,.358),(.398,.816))
    tube((-.12,.79),(.41,.75))
    b.box(.31,0,1.107,.054,.519,.049,'rail')
    b.box(-.167,0,.865,.23,.176,.081,'shadow')
    b.beam((-.18,0,.44),(-.318,-.186,.01),.035,.031,'steel')
    if electric:
        b.box(-.305,0,.534,.664,.345,.418,color)
        b.box(-.308,0,.801,.742,.365,.176,'dark')
        b.box(.147,0,.287,.395,.402,.12,'dark')
        b.box(.362,0,.614,.156,.389,.601,color)
        b.box(.427,0,1.046,.182,.28,.146,color)
        b.box(.521,0,1.044,.032,.17,.099,'ivory')
        for d in (-.248,.248):
            b.box(.286,d,1.191,.023,.024,.186,'steel')
            b.box(.287,d,1.291,.062,.098,.057,'dark')
    else:
        b.box(.541,0,.863,.262,.303,.161,'rail')
        b.box(.54,0,.944,.222,.257,.016,'shadow')
        b.box(.025,0,.365,.076,.292,.033,'rail')
        b.box(-.507,0,.757,.36,.159,.058,'steel')
    return b.finish(source=True)

def build():
    R.seed(2411)
    if not land.roads:return
    b=Batch(GROUP,'车位标线、车轮挡与支路')
    units,items={},defaultdict(list)
    names={}
    occupied=[]
    plant_grid=defaultdict(list)
    for x,y,h,kind,z in trees:
        if z<2:plant_grid[int(x//5),int(y//5)].append((x,y,.54 if h<2 else .26))
    def box(x,y,a,l,w):
        return Polygon([(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a))
                        for u,v in [(-l,-w),(l,-w),(l,w),(-l,w)]])
    def blocked(p):
        x,y=p.centroid.coords[0]
        for i in range(int(x//5)-2,int(x//5)+3):
            for j in range(int(y//5)-2,int(y//5)+3):
                if any(p.distance(Point(u,v))<r for u,v,r in plant_grid[i,j]):return True
        return any(q.intersects(p) for q in occupied) or land.lake.intersects(p)
    def vehicle(kind='car'):
        if kind=='bus':
            key='shuttle';make=shuttle;name='校车'
        elif kind=='bike':
            e=R.random()<.54
            col=R.choice(['#5b7b87','yellow','white','#a64332','dark'])
            key=('electric' if e else 'bike')+col
            make=lambda:cycle(col,e);name=('电动踏板车' if e else '自行车')+' · '+col
        else:
            col=R.choices(PAINT,weights=WEIGHTS,k=1)[0]
            suv=R.random()<.344
            key=('suv' if suv else 'sedan')+col
            make=lambda:sedan(col,suv);name=('旅行车' if suv else '小轿车')+' · '+col
        if key not in units:
            units[key]=make();names[key]=name
        return key
    def park(x,y,a,z,kind='car',force=False):
        l,w={'car':(2.344,1.023),'bike':(.936,.302),'bus':(5.89,1.548)}[kind]
        p=box(x,y,a,l,w)
        if not force and blocked(p):return
        occupied.append(p)
        key=vehicle(kind)
        sc=R.uniform(.967,1.017) if kind!='bus' else 1.
        items[key].append(((x,y,z),(0,0,a),(sc,sc,sc)))
    def row(x,y,a,n,pitch=2.58,z=.025,density=.69,depth=5.25,bus=False):
        def draw(u,v,h,du,dv,dh,mat):
            b.box(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z+h,du,dv,dh,mat,a)
        for i in range(n+1):
            draw(0,i*pitch-pitch/2,.009,depth,.084,.012,'mark')
        draw(-depth/2,(n-1)*pitch*.5,.009,.085,n*pitch,.012,'mark')
        for i in range(n):
            for q in (-.704,.704):
                draw(-depth*.5+.72,i*pitch+q,.066,.148,.453,.132,'rail')
                draw(-depth*.5+.72,i*pitch+q,.134,.14,.206,.016,'yellow')
            if R.random()>=density:continue
            v=i*pitch+R.uniform(-.085,.085)
            u=R.uniform(-.09,.18)
            park(x+u*cos(a)-v*sin(a),y+v*cos(a)+u*sin(a),a+R.uniform(-.028,.028),z,'bus' if bus else 'car')
    # Library east forecourt markings are part of landmarks._plaza.
    for y in (25,27.6,40.6,43.2,48.4,58.8):park(272.78,y,pi,.167,'car',True)
    row(231,124,0,4,3.6,.037,1,12.71,True)
    row(199.965,107.93,0,10,2.624,.037,.51)
    row(251.226,108.22,0,10,2.651,.037,.32)
    # Perpendicular parking flanks the south feeder. Shoulders are inset
    # to keep the pavement continuous between stalls and asphalt.
    row(-59.03,-255.51,0,30,2.55,.032,.892)
    row(-46.98,-181.56,pi,30,2.55,.032,.759)
    # Two groups south of the main stadium, west of the main sports hall.
    for x in (-718.12,-651.52):
        row(x,268.2,pi/2,19,2.63,.023,.548)
    for x in (-482.8,-440.46):row(x,440,pi/2,11,2.59,.027,.46)
    # Bicycle and moped parking pockets. Leave door approaches and bridge axes open.
    for x,y,n,a,z in [(196.14,-27,22,0,.117),(196.14,47.87,26,0,.117),
                      (196.14,69,19,0,.117),
                      (-23.12,13.985,29,pi/2,.079),(-23.12,41.54,29,pi/2,.079),
                      (66.37,42.023,24,pi/2,.079),(93.83,13.895,32,pi/2,.079),
                      (85.74,95.43,32,pi/2,.103),(-29.57,95.36,23,pi/2,.103),
                      (-517.7,468.36,24,0,.025)]:
        for j in range(n):
            if R.random()<.19:continue
            t=.849*j
            park(x-sin(a)*t+R.uniform(-.086,.094),y+cos(a)*t+R.uniform(-.054,.075),
                 a+R.uniform(-.128,.128),z,'bike')
    for s in (-1,1):
        for u in (10.2,11.16,12.1):park(s*u,-112.55,pi/2+R.uniform(-.095,.12),.078,'bike')
    # Locate roads by geometry, so later changes to layout() do not reorder routes.
    def locate(x,y,mw=0):
        p=Point(x,y)
        line,w,_,_=min((r for r in land.roads if r[1]>=mw),key=lambda r:r[0].distance(p))
        return line,w,line.project(p)
    def pose(line,width,dist,sign):
        x,y,a=land.sample(line,dist)
        if sign<0:a+=pi
        return (x+sin(a)*width*.227,y-cos(a)*width*.227,a)
    routes=[(108,-198,1,5.68,11),(-127,-114,-1,4.63,11),(-557,-62,-1,5.08,11),
            (172,111,1,4.009,8),(191,191,1,8.89,14),(-509,249,-1,9.2,14),
            (-531,374,1,4.67,10)]
    moving_traces=[]
    for i,(x,y,sign,speed,mw) in enumerate(routes):
        l,w,d=locate(x,y,mw)
        poses=[pose(l,w,d+sign*speed*k/24,sign) for k in range(0,241,6)]
        hits=[box(u,v,a,2.4,1.043) for u,v,a in poses]
        if any(blocked(p) for p in hits):continue
        moving_traces.extend(hits)
        key=vehicle()
        car=instance(GROUP,'驶过 · 路线 %02d'%(i+1),units[key],(0,0,.053))
        import lamps
        lamps.vehicle(car)
        last=poses[0][2]
        for k,(u,v,a) in enumerate(poses):
            a=last+atan2(sin(a-last),cos(a-last))
            last=a
            car.location=(u,v,.053);car.rotation_euler[2]=a
            car.keyframe_insert(data_path='location',frame=1+6*k)
            car.keyframe_insert(data_path='rotation_euler',frame=1+6*k)
        for c in car.animation_data.action.fcurves:
            for p in c.keyframe_points:p.interpolation='LINEAR'
    occupied.extend(moving_traces)
    # Background traffic on arterial lanes. Keep the inner courts quiet.
    for x,y in [(-109,36.6),(148,19),(-142,-112),(-207,-104),(276,-125),(208,-167),
                (-286,-118),(-171,6),(-103,12),(112,86),(173,60),(-375,-126),(-421,51),
                (-599,126),(-296,28),(-154,19),(-724,278),(-441,275),(-506,603)]:
        l,w,d=locate(x,y)
        if 3<d<l.length-3:park(*pose(l,w,d,R.choice((-1,1))),.055)
    for l,w,_,marked in land.roads:
        if not marked or w<11 or l.length<190:continue
        n=round(l.length/(53 if w>=14 else 126))
        for j in range(n):
            d=l.length*(j+R.uniform(.29,.74))/n
            park(*pose(l,w,d,R.choice((-1,1))),.055)
    b.finish()
    for key,data in items.items():instances(GROUP,names[key],units[key],data)
    print('TRAFFIC',sum(len(v) for v in items.values()),'stopped,',len(moving_traces)//41,'moving; buses',len(items.get('shuttle',[])),flush=True)
