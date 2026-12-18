"""Three interpretations of the lot west of the fan. Only local geometry varies by date."""
from math import sin, cos, pi, hypot
import random, bpy, bmesh, shapely as sh
from kit import Batch,instances
import terrain as t
import numpy as np
def geo(b,group):
    o=bpy.data.objects.new(b.name,b.finish(source=True))
    group.objects.link(o)
    return o
def separate(s,complete):
    # Share every object except the western three building meshes and their local planting.
    parcels=bpy.data.collections['05 沿湖院系与校区外围']
    for obj in list(parcels.objects):
        if obj.name.startswith('西侧临水新楼'):
            complete.objects.link(obj);parcels.objects.unlink(obj)
    assert len(complete.objects)==3
    for obj in list(bpy.data.collections['09 树阵、柳岸与灌木'].objects):
        mesh=obj.data
        points=np.empty(len(mesh.vertices)*3,dtype=np.float32)
        mesh.vertices.foreach_get('co',points)
        x,y,z=points.reshape((-1,3)).T
        west=(((x<-106.2)&(x>-166.1)&(y<14)&(y>-54))|((x<-180.1)&(x>-247)&(y<13.5)&(y>-41)))
        if not west.any():continue
        extra=obj.copy();extra.data=mesh.copy()
        extra.name='西院 · '+obj.name
        complete.objects.link(extra)
        for o,remove in [(extra,~west),(obj,west)]:
            bm=bmesh.new();bm.from_mesh(o.data)
            delete=[v for v in bm.verts if remove[v.index]]
            bmesh.ops.delete(bm,geom=delete,context='VERTS')
            bm.to_mesh(o.data);bm.free();o.data.update()
    print('PHASES / west lot with',len(complete.objects),'meshes',flush=True)
def land():
    return sh.union_all([sh.box(-251,-46.3,-177.2,14.7),sh.box(-167.8,-54.1,-105.3,14.7)]).difference(t.lake.buffer(1.75)).difference(t.reserve.buffer(.12))
def spring(group):
    b=Batch('','临水草地 · 斜穿小径与林下花池')
    plot=land()
    t.surface(b,plot,.045,'grass')
    for pts,w,m in [([(-107,8),(-113,-6),(-130,-21),(-159,-26),(-169,-21)],1.52,'paving'),
                    ([(-105,-52),(-157,-52),(-189,-48),(-216,-48),(-248,-56)],3.1,'#b38363'),
                    ([(-110,12.8),(-163,12.8)],1.94,'concrete')]:
        t.surface(b,t.line(pts,lambda x,y:(x,y),2).buffer(w*.5).intersection(plot),.049,m)
    t.surface(b,t.line([(-172,-37),(-208,-34),(-234,-41),(-235,14)],lambda x,y:(x,y),2).buffer(1.16).intersection(plot),.051,'#b98b68')
    for x in (-115,-129,-143,-157,-190,-208,-222,-239):
        b.box(x,11.46,.145,6.2,2.55,.25,'stone');b.box(x,11.46,.39,5.97,2.41,.49,'hedge')
    geo(b,group)
def tower(b,x,y,h,a):
    yellow='#daa34a'
    def pt(u,v,z):return (x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z)
    def line(p,q,w=.11,m=yellow):b.beam(pt(*p),pt(*q),w,w,m)
    def box(u,v,z,dx,dy,dz,m):b.box(*pt(u,v,z),dx,dy,dz,m,a)
    box(0,0,.73,4.1,4.1,1.46,'concrete')
    for u in (-.81,.81):
        for v in (-.81,.81):
            line((u,v,1),(u,v,h),.138)
            for j in range(round(h/2.35)):
                z0=h*j/round(h/2.35);z1=h*(j+1)/round(h/2.35)
                if u==v:
                    line((u,v,z0),(u,-v,z0),.085)
                    line((u,v,z0),(u,-v,z1),.079)
                else:
                    line((u,v,z0),(-u,v,z0),.085)
                    line((u,v,z0),(-u,v,z1),.079)
    box(0,0,h-.51,3.01,3.45,.88,yellow)
    box(1.31,-1.1,h+.8,1.74,1.32,1.9,'ivory')
    box(1.36,-1.16,h+.91,1.76,1.37,1.24,'window')
    box(-9.04,0,h+.19,4.15,1.96,1.83,'stone')
    for sy in [-.64,.64]:
        line((-11,sy,h),(44,sy,h),.142)
        line((-1.3,sy,h),(0,0,h+6.5),.159)
        line((.93,sy,h),(0,0,h+6.5),.159)
        for j in range(-5,20):
            line((j*2.2,sy,h),(j*2.2+1.1,0,h+1.44),.088)
            line(((j+1)*2.2,sy,h),(j*2.2+1.1,0,h+1.44),.088)
    line((-10,0,h+1.44),(43,0,h+1.44),.139)
    for i in (-9,13,31):line((i,0,h+1.42),(0,0,h+6.5),.059,'rail')
    for i in (21.,21.64):line((i,0,h),(i,0,h-9.84),.036,'rail')
    box(21.32,0,h-9.99,.91,.46,.56,'yellow')
def construction(group):
    r=random.Random(4386)
    b=Batch('','施工期 · 基坑、临建和围挡')
    plot=land()
    t.surface(b,plot,.047,'mud')
    for x0,x1,y0,y1 in [(-247.,-181.,-41.,11.),(-165.,-107.,-52.2,11.)]:
        for a1,b1,a2,b2 in [(x0,y0,x1,y0),(x1,y0,x1,y1),(x0,y1,x1,y1),(x0,y0,x0,y1)]:
            n=round(hypot(a2-a1,b2-b1)/3.3)
            for i in range(n):
                if i in (4,5) and b1==b2 and b1>1:continue
                a=(a2-a1)/n;c=(b2-b1)/n
                x=a1+i*a;y=b1+i*c
                b.beam((x,y,1.26),(x+a,y+c,1.26),.115,2.46,r.choice(['#ced6d8','#bcc9ce','#b1c2c7']))
                b.box(x,y,1.32,.165,.165,2.64,'#7c909f')
    for j in range(6):
        x=-241+j*8.8
        b.box(x,5.72,1.76,8.6,5.87,3.46,'white')
        b.box(x,5.72,3.59,8.72,6.1,.18,'#608fb0')
        for m in (-2.,2.):b.box(x+m,2.766,1.8,1.58,.09,1.31,'window')
    for j in range(3):
        b.box(-227,-18+j*8,.18,28,6.9,.22,'concrete')
        for k in range(7):b.box(-240+k*4,-18+j*8,.86,.66,.69,1.56,'steel')
    geo(b,group)
    b=Batch('','施工期 · 逐层楼板、脚手架和防护网')
    # Colour panels are an aerial approximation to the construction mesh in plates 06 and 10.
    for x,y,w,d,n in [(-135.9,0,45.7,12.9,5),(-153.6,-23,12.1,32.7,5),(-117.2,-23,12.1,32.8,6),
                      (-135.9,-42.7,46.4,12.3,6),(-141,-18.7,13,9.,4),
                      (-192,-20,13.3,32.1,3),(-210.,-32.,22.1,11.3,3)]:
        story=3.96;H=n*story
        for i in range(1,n+1):
            b.box(x,y,i*story,w,d,.32,r.choice(['#b7a58f','concrete','wall','#c9b8a2']))
        for i in range(int(w/5)+1):
            for j in range(int(d/5)+1):
                u=x+(w-1.1)*(i/int(w/5)-.5)
                v=y+(d-1.1)*(j/int(d/5)-.5)
                b.box(u,v,H*.5+.55,.55,.54,H+1.1,'stone')
                b.box(u,v,H+1.28,.17,.17,2.24,'#8f7052')
        for axis in (0,1):
            for sg in (-1,1):
                length,distance=(w,d) if not axis else (d,w)
                def side(u,v,z,du,dv,dz,m):
                    if not axis:b.box(x+u,y+sg*(distance*.5+v),z,du,dv,dz,m)
                    else:b.box(x+sg*(distance*.5+v),y+u,z,dv,du,dz,m)
                bays=round(length/2.5);pitch=length/bays
                for k in range(bays):
                    a=(k+.5)*pitch-length*.5
                    for i in range(n):
                        tone=r.choice(('#42746a','#376e63','#437b6a','#467c70','#397464','#35675e','#4f7b6c','#558473'))
                        if r.random()<.03:tone='#294840'
                        side(a,.52,i*story+story*.5,pitch,.10,story-.034,tone)
                    side(a,.52,H+.736,pitch,.10,1.465,'#437d70')
                    side(a-pitch*.5,.615,H*.5+.85,.061,.064,H+1.7,'#668579')
                for j in range(1,n*2+1):
                    side(0,.638,j*story*.5,length,.116,.069,'#7b877b' if j%2 else '#7f9a8f')
                side(0,.52,H+1.53,length+.1,.32,.088,'rail')
                if length>20:side(-length*.28,.81,H*.63,4.6,.27,2.57,'#835341')
    geo(b,group)
    b=Batch('','施工期 · 塔吊与吊索')
    tower(b,-162.7,-32,46.2,.17)
    tower(b,-108.55,-21,37.9,2.63)
    geo(b,group)
def arrange(s):
    complete=bpy.data.collections.new('05C 临水地块 · 按总图推定')
    early=bpy.data.collections.new('05A 临水地块 · 草地')
    site=bpy.data.collections.new('05B 临水地块 · 在建')
    separate(s,complete)
    spring(early);construction(site)
    for scene in bpy.data.scenes:
        n=scene.get('画面编号','00')
        group=early if n in ('01','02','03','05') else site if n in ('04','06','07','08','10') else complete
        scene.collection.children.link(group)
        scene['西侧临水地块']=group.name
