"""Power in watts. Luminaires referenced to the same pole, bridge and road coordinates as geometry."""
import bpy, math, random
from mathutils import Vector
from math import sin,cos,pi,atan2,hypot
from kit import add, Batch
import climate
G='19 校园夜景 · 灯具'
AMBER=(1.,.671,.357)
WARM=(1.,.772,.495)
NEUTRAL=(1.,.884,.669)
COOL=(.715,.86,1.)
lights={}
def fixture(name,xyz,w,rgb=WARM,r=.22,target=None,cone=0,area=0,group=G):
    typ='AREA' if area else 'SPOT' if cone else 'POINT'
    key=(typ,name,w,rgb,r,cone,area)
    if key not in lights:
        d=lights[key]=bpy.data.lights.new(name,typ)
        d.energy=w;d.color=rgb
        if typ=='AREA':
            d.shape='RECTANGLE';d.size=area;d.size_y=r
        else:
            d.shadow_soft_size=r
            if typ=='SPOT':d.spot_size=math.radians(cone);d.spot_blend=.722
    o=add(name,lights[key],group);o.location=xyz
    if target is not None:o.rotation_euler=(Vector(target)-Vector(xyz)).to_track_quat('-Z','Y').to_euler()
    return o
def point(name,xyz,w,r=.22,rgb=WARM):
    return fixture(name,xyz,w,rgb,r)
def roads(pts):
    for i,((x,y,z),(_,_,a),(s,_,_)) in enumerate(pts):
        q=(x+cos(a)*1.59*s,y+sin(a)*1.59*s,z+7.35*s)
        target=(x+cos(a)*3.71*s,y+sin(a)*3.71*s,0)
        # Alternating lamps along the trunk roads use shared light data and independent transforms.
        fixture('路灯 · 主道' if s==1 else '路灯 · 支路',q,2070 if s==1 else 1130,
                WARM if i%5 else NEUTRAL,.17,target,133)
def mast(b,x,y,z,a):
    inward=1.52 if z>20 else .74
    q=b.pt((x-cos(a)*inward,y-sin(a)*inward,z+(.54 if z>20 else 0)))
    reach=58 if z>20 else 26 if z>14 else 11.9
    t=b.pt((x-reach*cos(a),y-reach*sin(a),.25))
    fixture('场地高杆灯',q,52900 if z>20 else 6840 if z>14 else 2490,COOL,.56,t,76 if z>20 else 95)
    if z>=15:
        tc=b.pt((x*.18,y*.22,.38))
        fixture('球场 · 中圈投光',q,79800 if z>20 else 18800,NEUTRAL,.45,tc,49)
def vehicle(car):
    for i in (-1,1):
        p=fixture('行车 · 近光',(2.34,i*.57,.68),31,COOL,.061,(10.1,i*.85,.03),43)
        p.parent=car
    # Only moving cars carry bright lamps, parked ones keep unlit lenses.
    me=car.data.copy()
    car.data=me
    import materials
    for i,m in enumerate(me.materials):
        if m.name=='ivory':me.materials[i]=materials.get('glow_car')
        if m.name=='#b62f23':me.materials[i]=materials.get('glow_tail')
def build():
    b=Batch(G,'两桥 · 栏侧地灯与引导线')
    ang=atan2(49,171);length=hypot(167,47.85)
    for side in [-1,1]:
        for i in range(10):
            u=i*length/9;y=6.97*side
            x1=293+u*cos(ang)-y*sin(ang);y1=48.15+u*sin(ang)+y*cos(ang)
            z=.16+1.23*sin(u*pi/length)
            b.box(x1,y1,z+1.312,.512,.516,.115,'glow_walk',ang)
            p=(x1+side*sin(ang)*.48,y1-side*cos(ang)*.48,z+1.1)
            point('九孔桥 · 栏灯',p,20,.24,AMBER)
            if i<9:
                v=u+length/9
                b.beam((x1,y1,z+1.07),(x1+(v-u)*cos(ang),y1+(v-u)*sin(ang),1.23+1.23*sin(v*pi/length)),.069,.04,'glow_rail')
        for y in [-120,-130,-140,-150]:
            b.box(side*4.985,y,.81,.086,.71,.078,'glow_walk')
            point('中轴桥 · 脚灯',(side*4.63,y,.777),10,.18,AMBER)
    import lecture
    for sign in (-1,1):
        w=lecture.Wing(sign)
        for dr in [3.1,9.24]:
            for off in (-2.98,2.98):
                x,y,_=w.point(w.entrance+off,w.wall+dr,0)
                point('D座 · 入场台阶',(x,y,2.1),132,.31)
        for i in range(13):
            d=w.s0+(i+.53)/13*(w.s1-w.s0)
            if abs(d-w.entrance)>6.:
                x,y,_=w.point(d,w.wall-1.48,0)
                point('D座 · 檐下',(x,y,4.78),113,.43,AMBER)
            if i%3==1:
                x,y,_=w.point(d,w.lawn+1.3,0)
                b.cyl((x,y,.01),(x,y,.63),.074,'rail',10)
                b.cyl((x,y,.63),(x,y,.761),.076,'glow_walk',10)
                b.cyl((x,y,.761),(x,y,.79),.088,'dark',10)
                point('情人坡 · 庭园灯',(x,y,.813),66,.14)
    for sign in (-1,1):
        for y in (-99,-92,-84,-67,-48,-24,-12):
            x=13.54*sign
            point('D座 · 内廊',(x,y,3.68),173,.61,NEUTRAL)
        for i in range(8):
            x=sign*(12+i*11.)
            for y,z in [(-9.6,3.36),(10.3,2.81),(47.56,3.61),(108,3.61)]:
                point('教室 · 架空层',(x,y,z),192,.49)
    for x,y,tx,ty in [(271,16,267,16),(271,72,267,72),(210.8,15,215,15),(211,73,215,73),(262,-28,258,-28),(260,-34,260,-30),(214,-34,214,-30)]:
        fixture('图书馆 · 石墙洗光',(x,y,1.52),958,AMBER,.351,(tx,ty,14),49)
    for y in (22.9,32.8,41.,49,63):
        point('图书馆 · 入口',(269.2,y,4.21),170,.66)
        point('图书馆 · 中庭',(210.48,y,3.67),111,.55)
    for x in (217,226,236,245,255):
        point('图书馆 · 水榭',(x,-32.08,3.53),64,.54)
    for x,y in [(287,36),(278,27),(286.1,54),(281,63),(284,45),(194,17),(193,37),(193,56),(195,70)]:
        b.cyl((x,y,.15),(x,y,3.08),.058,'rail',8)
        b.cyl((x,y,3.08),(x,y,3.31),.181,'glow_walk',8)
        b.cyl((x,y,3.31),(x,y,3.384),.25,'rail',8)
        point('图书馆 · 广场',(x,y,2.99),72,.25)
    # Soft spill at the water's edge and the inner courts.
    for x,y,tx,ty in [(22,-129,24,-133),(66,-139,66,-146),(109,-116,106,-122),(137,-94,143,-94),(147,-56,151,-59),
                       (-153,-53,-155,-49),(-127,-53,-127,-48),(-110,-53,-107,-50),(276,18,271,15),(289,33,283,34)]:
        fixture('树影 · 地埋灯',(x,y,.32),132,AMBER,.28,(tx,ty,5.24),67)
    for x,y,tx,ty in [(218,-39,218,-30),(239,-38,239,-30),(258,-37,258,-30),(272,10,266,15),(270,76,266,69)]:
        fixture('图书馆 · 立面反光',(x,y,3.85),930,NEUTRAL,5.3,(tx,ty,8.1),area=3.53)
    import waterfront as wf
    import terrain
    for path,width in wf.axis[:4]:
        count=max(1,round(path.length/12.5))
        for i in range(count):
            k=path.length*(i+.36)/count
            if path is wf.north and abs(k-wf.shade)<5.15:continue
            x,y,a=wf.at(path,k,1.52 if path is wf.main else 1.47 if path is wf.opposite else 1.42)
            if terrain.lake.contains(terrain.Point(x,y)):continue
            b.cyl((x,y,0),(x,y,.887),.074,'rail',10,.066)
            b.cyl((x,y,.88),(x,y,1.047),.094,'glow_walk',10)
            b.cyl((x,y,1.044),(x,y,1.126),.132,'dark',10,.088)
            point('玉带河 · 步道灯',(x+sin(a)*.22,y-cos(a)*.22,.96),113,.22,WARM)
    b.finish()
    # All non-solar lighting, including lamps provided by the three site modules.
    for d in bpy.data.lights:
        if d.type=='SUN':continue
        d['夜景功率']=d.energy
        climate.use(d,'energy',str(round(d.energy,6))+'*lamp+'+str(d.get('营业基光',0.0))+'*day')
    print('LIGHTS',sum(o.type=='LIGHT' for o in bpy.context.scene.objects),'fixtures',len(bpy.data.lights),'photometric types',flush=True)
