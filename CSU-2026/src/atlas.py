"""Survey sheet for the combined scene. Vector strokes and lettering in real scene metres."""
from pathlib import Path
import sys,bpy,json,math
from math import sin,cos,tau,pi
ROOT=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(ROOT/'src'),str(ROOT.parent/'Xiaoxiang-2026/src'),str(ROOT.parent/'Xiaoxiang-2026/work/geolib')]
import kit,materials,scene,climate,terrain
import shapely as sh
from shapely import affinity as af
from mathutils import Vector
CN={'xiaoxiang':'潇湘','lunan':'麓南','yuelu':'岳麓山','xinglin':'杏林','kaifu':'开福','tianxin':'天心'}
A='00A 地图 · 湘江与十五米等高线'
B='00B 地图 · 校名与注记'
C='00C 地图 · 校界与索引'
W=15520.;X=2150.;Y=2250.
def read(key):return json.loads((ROOT/'data'/(key+'.json')).read_text(encoding='utf-8-sig'))
def origin(sl):
    if sl=='xiaoxiang':return 112.9361302,28.1525048
    return read(sl+'-surround')['origin']
def tr(sl):
    lon,lat=origin(sl)
    return (lon-112.9306)*98220,(lat-28.1635)*110820,(-.25 if sl=='xiaoxiang' else 0),1.1453503 if sl=='xiaoxiang' else 1.
def world(sl,p):
    x,y,deg,k=tr(sl)
    return af.translate(af.rotate(af.scale(p,k,k,origin=(0,0)),deg,origin=(0,0)),x,y)
def region(sl):
    if sl=='xiaoxiang':p=terrain.footprint
    elif sl=='lunan':p=sh.Polygon(read(sl)['outline'])
    elif sl=='yuelu':p=sh.Polygon(read('yuelu-plan')['bounds'])
    elif sl=='tianxin':
        d=read(sl);p=sh.Polygon(d['features'][str(d['boundary'])]['xy'])
    else:p=sh.Polygon(read(sl+'-campus')['boundary'])
    return world(sl,p.buffer(0))
def pt(x,y,z=0):return X-y,Y+x,z
def ink(k,rgb,power=1):
    m=bpy.data.materials.new('图版 / '+k)
    m.diffuse_color=(*rgb,1);m.use_nodes=True;tree=m.node_tree;tree.nodes.clear()
    e=tree.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(*rgb,1);e.inputs[1].default_value=power
    tree.links.new(e.outputs[0],tree.nodes.new('ShaderNodeOutputMaterial').inputs['Surface'])
    try:m.cycles.emission_sampling='NONE'
    except Exception:pass
    materials.cache[k]=m
fonts={}
def label(txt,x,y,sz,ink='iv',font='Dengb',align='LEFT',tracking=1.04,z=8,rot=0):
    if font not in fonts:fonts[font]=bpy.data.fonts.load('C:/Windows/Fonts/'+font+'.ttf',check_existing=True)
    d=bpy.data.curves.new(txt,'FONT');d.body=txt;d.font=fonts[font]
    d.align_x=align;d.align_y='CENTER';d.size=sz;d.space_character=tracking;d.resolution_u=6
    d.materials.append(materials.cache[ink])
    ob=kit.add('图注 / '+txt,d,B);ob.location=pt(x,y,z);ob.rotation_euler.z=pi*.5+rot
    return ob
def bake():
    deps=bpy.context.evaluated_depsgraph_get()
    for o in list(bpy.data.collections[B].objects):
        if o.type!='FONT':continue
        m=bpy.data.meshes.new_from_object(o.evaluated_get(deps),depsgraph=deps)
        m.name=o.name;old=o.data
        p=kit.add(o.name[5:],m,B);p.matrix_world=o.matrix_world.copy()
        p.visible_shadow=False
        bpy.data.objects.remove(o,do_unlink=True)
        if not old.users:bpy.data.curves.remove(old)
    for f in fonts.values():
        if not f.users:bpy.data.fonts.remove(f)
def addface(b,ps,z,m):
    b.face([pt(x,y,z) for x,y in ps],m)
def strip(b,ps,z,t,m):
    for (x,y),(a,d) in zip(ps,ps[1:]):
        h=math.hypot(a-x,d-y)
        if h<.001:continue
        u=.5*t*(y-d)/h;v=.5*t*(a-x)/h
        b.face([(x-u,y-v,z),(a-u,d-v,z),(a+u,d+v,z),(x+u,y+v,z)],m)
def ls(b,ps,z=7,t=6,m='amber'):strip(b,[pt(*p)[:2] for p in ps],z,t,m)
def ring(b,x,y,r,m='amber',z=8,t=7):
    ls(b,[(x+r*cos(i*tau/48),y+r*sin(i*tau/48)) for i in range(49)],z,t,m)
def draw(s):
    for k,rgb,pow0 in [
        ('base',(.009,.025,.033),1),('ocean',(.006,.078,.127),1),
        ('shore',(.031,.195,.225),1),('contour',(.016,.055,.057),1),('major',(.023,.079,.079),1),
        ('net',(.018,.047,.053),1),('amber',(.95,.443,.128),2.18),('soft',(.355,.593,.581),1.4),
        ('iv',(.94,.93,.821),2.48),('patina',(.046,.138,.148),1.1),('frame',(.241,.395,.347),1),
        ('edge',(.52,.299,.111),1.7)]:
        ink(k,rgb,pow0)
    a=read('atlas');r=sh.geometry.shape(a['river'])
    b=kit.Batch(A,'湘江 · 橘子洲与两岸')
    addface(b,[(-18400,-12000),(18400,-12000),(18400,12000),(-18400,12000)],-52,'base')
    for h,line in a['isohypses']:strip(b,line,-46,4.95 if h%45==10 else 3.31,'major' if h%45==10 else 'contour')
    for n in range(-7,12):strip(b,[(-8300,n*1000),(12300,n*1000)],-45,2.45,'net')
    for n in range(-4,9):strip(b,[(n*1000,-9980),(n*1000,12400)],-45,2.45,'net')
    for i in range(-2,7):
        for j in range(-5,11):
            for dx,dy in ((23,0),(0,23)):strip(b,[(i*1000-dx,j*1000-dy),(i*1000+dx,j*1000+dy)],-44,4,'patina')
    terrain.surface(b,r,-41,'ocean')
    for l in sh.get_parts(r.boundary):strip(b,list(l.coords),-40,5,'shore')
    b.finish().visible_shadow=False
    b=kit.Batch(C,'校界轮廓 · 据公开地图与航片')
    for sl in CN:
        g=region(sl).buffer(12.5)
        terrain.surface(b,g,-26,'patina')
        for l in sh.get_parts(g.boundary):strip(b,list(l.coords),-25,7.1,'edge')
    b.finish().visible_shadow=False
    b=kit.Batch(B,'校区索引 · 指北针与里程尺')
    # Bearings in the image plane. North points towards the right margin.
    for sl,x,y,sign,anchor in [
        ('xiaoxiang',-5360,1470,-1,(-3655,1540)),('lunan',-3700,2960,-1,(-1965,2165)),
        ('yuelu',280,3240,1,(-695,2980)),('xinglin',5390,2230,1,(4620,1735)),
        ('kaifu',4820,-2100,1,(4145,-2330)),('tianxin',-3250,-2850,1,(-4215,-3130))]:
        name={'xiaoxiang':'XIAOXIANG','yuelu':'YUELUSHAN','lunan':'LUNAN','tianxin':'TIANXIN','kaifu':'KAIFU','xinglin':'XINGLIN'}[sl]
        k=list(CN).index(sl)+1
        align='LEFT' if sign>0 else 'RIGHT'
        label(CN[sl]+'校区',x,y+139,252,'iv','Dengb',align,1.053)
        subtitle='0%d    /    '%k+name
        label(subtitle,x,y-105,127,'amber','segoeuib',align,1.19)
        a0,a1=anchor
        ls(b,[(x-sign*96,y+6),(x-sign*284,y+6),(a0,a1)],z=138,t=6.6,m='amber')
        ring(b,a0,a1,39,z=139,t=9)
        ring(b,a0,a1,19,z=139,t=31)
    label('中南大学',-7150,3590,395,'iv','Dengb',tracking=1.06)
    label('CENTRAL SOUTH UNIVERSITY',-7130,3265,149,'soft','segoeuib',tracking=1.15)
    ls(b,[(-7150,3948),(-6700,3948)],t=22)
    label('六校区地形图',-7125,2850,215,'amber','Deng',tracking=1.13)
    label('长沙',-7120,2575,144,'soft','Deng',tracking=1.26)
    label('/    CHANGSHA     28.18° N   112.95° E',-6780,2575,119,'soft','segoeui',tracking=1.07)
    label('湘     江      X I A N G   R I V E R',-2960,-121,158,'soft','Deng',tracking=1.04,align='CENTER',rot=-.119)
    label('2026    /    12',7150,3700,146,'soft','segoeuib','RIGHT',tracking=1.19)
    label('1 km',7020,-3670,133,'iv','segoeuib','RIGHT',tracking=1.1)
    label('0',6020,-3670,126,'soft','segoeui','CENTER')
    for n in range(4):
        x=6020+n*250
        ls(b,[(x,-3860),(x+250,-3860)],t=31,m='iv' if n%2==0 else 'frame')
    for a1 in [-1,1]:
        addface(b,[(6650,-3010),(6030,-3010+a1*123),(6160,-3010)],12,'amber' if a1>0 else 'iv')
    label('N',6870,-3010,198,'iv','segoeuib','CENTER')
    label('WGS 84    /    LOCAL ENU',-7140,-3720,111,'soft','segoeuib',tracking=1.16)
    label('© OpenStreetMap contributors    /    Mapzen · USGS',-7140,-3940,103,'soft','segoeui',tracking=1.06)
    for x in (-1,1):
        for y in (-1,1):ls(b,[(x*7348,y*4153),(x*7530,y*4153),(x*7530,y*3971)],t=6.21,m='frame')
    b.finish().visible_shadow=False
    bake()
    cam=scene.camera('00 · 湘江两岸 / 六校区总图',(X,Y,6850),(X,Y,0),W,True)
    cam.rotation_euler=(0,0,pi/2);cam.data.clip_end=44000
    s.camera=cam
    top=scene.camera('01 · 正北向上 / 地理位置',(X,Y,8030),(X,Y,0),20300,True)
    top.rotation_euler=(0,0,0);top.data.clip_end=44000
    for k,(sl,title) in enumerate(CN.items(),2):
        u,v,_,_=tr(sl)
        z={'xiaoxiang':2300,'lunan':1330,'yuelu':1680,'kaifu':868,'xinglin':649,'tianxin':1180}[sl]
        cam=scene.camera('%02d · '%k+title+' / 合并视图',(u+z*.4,v-z*.75,z*.86),(u,v,8),21.6 if sl=='xiaoxiang' else 24.5)
        cam.data.clip_end=38000
if __name__=='__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';scene.gpu()
    s.view_settings.look='AgX - Medium High Contrast'
    s.render.resolution_x=1600;s.render.resolution_y=900;s.cycles.samples=3;s.cycles.use_denoising=False
    draw(s);s.render.filepath=str(ROOT/'work'/'map-a.png');bpy.ops.render.render(write_still=True)
