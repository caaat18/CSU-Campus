"""Append six editable scenes with no external library. Only the atlas instances are moved."""
import sys,bpy,bmesh,math,gc,hashlib,json,time
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'src'))
from atlas import *
import weather
args=sys.argv[sys.argv.index('--')+1:]
start=time.time()
def note(*a):print(round(time.time()-start,2),*a,flush=True)
def trim_xx(orig,dst):
    # Keep the banks, lowered walkway and inner water. Re-tessellate just the old
    # 8.2 by 8.0 km grass ground on the surveyed outline. The stand-alone mesh survives.
    obj=orig.copy();obj.data=orig.data.copy()
    dst.objects.link(obj);obj.name='潇湘 · 仅保留校内河岸'
    m=obj.data
    bare={i for i,mat in enumerate(m.materials) if mat.name.split('.')[0]=='grass'}
    assert bare,[x.name for x in m.materials]
    materials.cache['xx_lawn']=m.materials[min(bare)]
    bm=bmesh.new();bm.from_mesh(m)
    bounds=terrain.footprint.buffer(18)
    x0,y0,x1,y1=bounds.bounds
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not(x0<v.co.x<x1 and y0<v.co.y<y1)],context='VERTS')
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index in bare],context='FACES')
    bm.to_mesh(m);bm.free();m.update()
    b=kit.Batch(None,'潇湘 · 校界内草地')
    land=terrain.footprint.buffer(3.8,join_style='mitre').difference(terrain.lake.buffer(1.6)).difference(terrain.waterfront.deckcut)
    terrain.surface(b,land,0,'xx_lawn')
    shell=bpy.data.objects.new('潇湘 · 按校界收边',b.finish(source=True));dst.objects.link(shell)
    note('XX-crop',len(m.polygons),list(bounds.bounds))
def trim_road(col,dst):
    """End the southern off-site road extension at its last campus parcel, atlas only."""
    import numpy as np
    sub=bpy.data.collections.new('校界内 / '+col.name)
    dst.children.link(sub)
    for orig in col.objects:
        if orig.type!='MESH' or orig.location.length>.01:
            sub.objects.link(orig)
            continue
        pts=np.empty((len(orig.data.vertices),3),dtype=np.float32)
        orig.data.vertices.foreach_get('co',pts.ravel())
        cut=(pts[:,0]>538)&(pts[:,1]<-241)
        if not cut.any():
            sub.objects.link(orig)
            continue
        if cut.all():continue
        obj=orig.copy();obj.data=orig.data.copy();sub.objects.link(obj)
        bm=bmesh.new();bm.from_mesh(obj.data);bm.verts.ensure_lookup_table()
        bmesh.ops.delete(bm,geom=[bm.verts[int(i)] for i in np.flatnonzero(cut)],context='VERTS')
        bm.to_mesh(obj.data);bm.free();obj.data.update()
        note('XX-road',obj.name,int(cut.sum()))
def addcamp(master,sl,num):
    title=CN[sl]
    filename=ROOT/'models'/(title+'校区.blend')
    with bpy.data.libraries.load(str(filename),link=False) as (src,dst):
        assert len(src.scenes)==1,(sl,src.scenes)
        dst.scenes=src.scenes
    school=dst.scenes[0]
    # Blender keeps the source library record in memory after append, even
    # with no linked IDs. Remove only the empty record, then verify again.
    for lib in list(bpy.data.libraries):
        if len(lib.users_id)==0:bpy.data.libraries.remove(lib)
    school.name='%02d · '%num+title+'校区'
    school.render.filepath='//../images/'+sl+'_'
    school['独立工程']=filename.name
    # Replace only driver inputs, without moving the local cameras, materials or lighting.
    for x in list(school.objects):
        if x.type!='EMPTY':continue
        old=next((y for y in stages if x.name.startswith(y.name.split('.')[0]) or (climate.MODE in x and climate.MODE in y)),None)
        if old is None:continue
        x.user_remap(old)
        bpy.data.objects.remove(x,do_unlink=True)
    if not any(climate.MODE in o for o in school.objects):raise RuntimeError('Missing weather in '+school.name)
    group=bpy.data.collections.new('实景原型 · '+title)
    for col in list(school.collection.children):
        key=col.name
        if key.startswith(('00 ','98 ')):continue
        if sl=='xiaoxiang' and key.startswith(('11 ','12 ','13 ')):continue
        if sl=='yuelu' and key.startswith(('12 南麓山林','12 远景林带')):continue
        if sl=='xiaoxiang' and key.startswith('06 '):
            trim_xx(col.objects[0],group)
            continue
        if sl=='xiaoxiang' and key.startswith(('07 ','08 ','09 ','10 ')):
            trim_road(col,group)
            continue
        group.children.link(col)
    for o in school.collection.objects:
        if o.type not in ('CAMERA','EMPTY') and o not in stages:group.objects.link(o)
    x,y,angle,k=tr(sl)
    obj=bpy.data.objects.new('%02d  '%num+title+'校区 · 地理实例',None)
    obj.instance_type='COLLECTION';obj.instance_collection=group
    obj.location=(x,y,0);obj.scale=(k,k,1);obj.rotation_euler.z=math.radians(angle);obj.empty_display_size=5.
    obj['索引']=sl;obj['独立场景']=school.name;obj['原点经纬度']=list(origin(sl))
    obj['东西向米']=x;obj['南北向米']=y;obj['方位偏角']=angle;obj['平面倍率']=k
    mounts.objects.link(obj)
    note('APPEND',school.name,len(school.objects),len(group.all_objects),len(bpy.data.meshes),len(bpy.data.images))
def compression():
    seen={};dedup=0
    for im in list(bpy.data.images):
        if not im.packed_file:continue
        key=(im.colorspace_settings.name,im.alpha_mode,hashlib.sha256(im.packed_file.data).digest())
        if key not in seen:seen[key]=im
        else:
            im.user_remap(seen[key]);bpy.data.images.remove(im,do_unlink=True);dedup+=1
    gc.collect();note('UNIFIED TEXTURES',len(seen),dedup)
def annotate(s):
    s['操作']='通过场景列表进入 01 至 06 校区。00 总览使用共享实例，关闭 00A 到 00C 可隐藏图版。'
    s['坐标']='麓南原点 112.9306° E, 28.1635° N。X 东 Y 北。总图右向为北。'
    s['地图']='© OpenStreetMap contributors / ODbL 1.0 | Mapzen terrain / USGS. See 坐标校核.md'
    s['索引']='all';s['校区']='六校总图'
    for f in list((ROOT/'docs').glob('*.md'))+[ROOT/'src'/'control.py',ROOT/'src'/'combine.py',ROOT/'src'/'atlas.py',ROOT/'README.md']:
        if f.is_file():
            t=bpy.data.texts.new(f.name);t.write(f.read_text(encoding='utf-8-sig'));t.use_fake_user=True
    for screen in bpy.data.screens:
        for a in screen.areas:
            if a.type=='VIEW_3D':
                sp=a.spaces.active;sp.clip_end=45000;sp.clip_start=.2;sp.overlay.show_overlays=False
                sp.shading.light='FLAT';sp.shading.color_type='MATERIAL';sp.shading.show_object_outline=False
                sp.region_3d.view_rotation=s.camera.rotation_euler.to_quaternion()
                sp.region_3d.view_location=(X,Y,0);sp.region_3d.view_distance=6300
                sp.region_3d.view_perspective='CAMERA';sp.region_3d.view_camera_zoom=4
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.name='00 · 中南大学  |  六校区'
s.unit_settings.system='METRIC';s.render.engine='CYCLES';s.render.resolution_x=3840;s.render.resolution_y=2160
s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
s.cycles.samples=32;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.016
s.cycles.max_bounces=3;s.cycles.diffuse_bounces=1;s.cycles.glossy_bounces=2;s.cycles.use_denoising=True
s.frame_end=240;s.render.fps=24;s.render.filepath='//../images/CSU_'
climate.NAME='☀  六校区 · 共用天气和时刻'
climate.ctrl();climate.atmosphere()
s.world.name='长沙 · 天光';s.render.use_compositing=False
climate.main[climate.LUM]=1.44
stages=[o for o in s.collection.children[climate.G].objects if o.type=='EMPTY']
assert len(stages)==6
draw(s)
mounts=bpy.data.collections.new('01 六校区 · WGS84 局部坐标')
s.collection.children.link(mounts)
note('SHEET')
for n,sl in enumerate(CN,1):addcamp(s,sl,n)
compression()
# Cameras in this scene cover kilometres. Precipitation geometry is retained in each school.
bpy.data.orphans_purge(do_local_ids=True,do_linked_ids=False,do_recursive=True)
annotate(s)
note('CHECK',len(bpy.data.libraries),len(bpy.data.objects),sum(len(m.polygons) for m in bpy.data.meshes))
assert len(bpy.data.libraries)==0, [(lib.name,len(lib.users_id)) for lib in bpy.data.libraries]
s.frame_set(1);bpy.context.view_layer.update()
bpy.context.preferences.filepaths.save_version=0
out=ROOT/'models'/'中南大学·六校区.blend'
note('SAVING',out)
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True,relative_remap=True)
note('SAVED',out.stat().st_size)
