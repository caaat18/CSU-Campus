"""Assemble the six independent editions. Run with Blender 4.5 LTS, -b -P ... -- slug."""
import os,sys,importlib,math,time,random,gc,json
from pathlib import Path
import bpy
from mathutils import Vector
base=Path(__file__).resolve().parents[1]
prev=base.parent/'Xiaoxiang-2026'
sys.path[:0]=[str(base/'src'),str(prev/'src'),str(prev/'work/geolib')]
import climate,scene,kit,materials,architecture,campus
from kit import Batch
args=sys.argv[sys.argv.index('--')+1:]
slug=args[0]
CAMP={'tianxin':'天心','kaifu':'开福','xinglin':'杏林','lunan':'麓南','yuelu':'岳麓山','xiaoxiang':'潇湘','showcase':'构件'}
CN=CAMP[slug]
start=time.monotonic()
def look(s):
    s.render.engine='CYCLES'
    s.unit_settings.system='METRIC'
    s.render.resolution_x=3840;s.render.resolution_y=2160;s.render.resolution_percentage=100
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB';s.render.image_settings.color_depth='8'
    s.render.fps=24;s.frame_end=240
    s.cycles.samples=48;s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.022
    s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=3;s.cycles.transmission_bounces=4
    s.cycles.sample_clamp_indirect=6;s.cycles.use_light_tree=True;s.cycles.denoising_prefilter='ACCURATE'
    scene.gpu()
def view(s):
    bpy.data.orphans_purge(do_local_ids=True,do_linked_ids=False,do_recursive=True)
    for font in list(bpy.data.fonts):
        if font.filepath and font.filepath!='<builtin>' and not font.packed_file:
            if not font.users:bpy.data.fonts.remove(font)
            elif Path(bpy.path.abspath(font.filepath)).is_file():font.pack()
    s.frame_set(1)
    s.render.filepath='//../images/'+slug+'_'
    s['校区']=CN;s['索引']=slug
    s['操作']='选择天气控制器，在物体自定义属性中调整。预设 0 自选，1 晴日，2 夕阳，3 蓝调，4 雨夜，5 雪天，6 晴夜，7 晨曦，8 昼夜延时。'
    s['地图']='© OpenStreetMap contributors | ODbL 1.0 https://www.openstreetmap.org/copyright' if slug!='xiaoxiang' else '据所提供航拍照片'
    for scr in bpy.data.screens:
        for area in scr.areas:
            if area.type=='VIEW_3D':
                sp=area.spaces.active;sp.clip_end=16000;sp.clip_start=.2;sp.overlay.show_overlays=False
                sp.shading.color_type='MATERIAL';sp.shading.light='STUDIO'
                sp.shading.show_cavity=False;sp.shading.show_object_outline=False
                sp.region_3d.view_distance=303;sp.region_3d.view_location=(0,0,10)
                sp.region_3d.view_rotation=s.camera.rotation_euler.to_quaternion()
                sp.region_3d.view_perspective='CAMERA';sp.region_3d.view_camera_zoom=5
    for path in [base/'docs'/(CN+'.md'),base/'docs'/(CN+'校区.md'),base/'src'/'control.py',base/'src'/(slug+'.py')]:
        if path.is_file():
            d=bpy.data.texts.new(path.name);d.write(path.read_text(encoding='utf-8-sig'));d.use_fake_user=True
    o=next(obj for obj in s.objects if climate.MODE in obj)
    bpy.context.view_layer.objects.active=o
    o.select_set(True)
    for i in bpy.data.images:
        if i.source=='FILE' and not i.packed_file and i.filepath and Path(bpy.path.abspath(i.filepath)).is_file():i.pack()
    bpy.context.view_layer.update()
    print('TOTAL',s.name,len(s.objects),'objects',sum(len(m.polygons) for m in bpy.data.meshes),'polys',len(kit.trees),'trees',round(time.monotonic()-start,2),'s',flush=True)
def assemble():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.name=CN+'校区'
    random.seed(363);look(s)
    climate.NAME='☀  '+CN+'天气  ·  在物体属性中调整'
    climate.ctrl();climate.atmosphere();s.world.name=CN+' · 日暮与云层'
    architecture.finishes()
    c=campus.Campus(slug,CN)
    print('ARCHITECTURE',slug,flush=True)
    importlib.import_module(slug).build(c)
    assert c.boundary and c.cams
    c.finish('fast' in args)
    climate.main[climate.LUM]=1.44
    for light in bpy.data.lights:
        if light.name.startswith(('道路 ·','林荫 ·','入口筒灯')):
            for f in light.animation_data.drivers:
                if f.data_path=='energy':f.driver.expression='('+f.driver.expression+')*1.82'
            light['夜景功率']*=1.82
    x,y,u,v=c.zone.bounds
    if (base/'src'/'skyline.py').is_file() and slug!='showcase':
        import skyline
        skyline.build(c)
        for mat in bpy.data.materials:
            if not mat.name.startswith('city_') or not mat.use_nodes:continue
            for n in mat.node_tree.nodes:
                if n.type=='MATH' and n.operation=='MULTIPLY' and abs(n.inputs[1].default_value-.275)<.0001:n.inputs[1].default_value=.102
    zc=(x+u)/2;yc=(y+v)/2
    ov=scene.camera('90 · 校区正射',(zc,yc,2600),(zc,yc,0),max(u-x,(v-y)*16/9)*(1.20 if slug=='yuelu' else 1.07),True)
    ov.rotation_euler=(0,0,0)
    s['面积 · 平方米']=round(c.zone.area)
    (base/'work'/(slug+'-analysis.json')).write_text(json.dumps(dict(bounds=c.zone.bounds,area=c.zone.area,blocks=c.bld.blocks,roads=len(c.roads),street=c.street,cameras=[(o.name,list(o.location),list(o['观察点']),o.data.lens) for o in c.cams]),ensure_ascii=False),encoding='utf8')
    if 'fast' not in args:
        import weather
        import canopy as grove
        grove.build();weather.build()
    return s
def run():
    if 'open' in args:s=bpy.context.scene;scene.gpu()
    else:
        if slug=='xiaoxiang':
            import revisit
            s=revisit.build(base);look(s)
        else:s=assemble()
        view(s)
        if 'no-save' not in args:
            bpy.context.preferences.filepaths.save_version=0
            out=base/'models'/(CN+'校区.blend') if 'final' in args else base/'work'/(slug+'.blend')
            bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True,relative_remap=True)
    ctrl=next(o for o in s.objects if climate.MODE in o)
    for spec in args:
        if ',' not in spec:continue
        cam,mode,w,samples,name,*opts=spec.split(',')
        s.camera=next(o for o in s.objects if o.type=='CAMERA' and o.name.startswith(cam+' '))
        s.render.resolution_x=int(w);s.render.resolution_y=round(int(w)*9/16)
        s.cycles.samples=int(samples);ctrl[climate.MODE]=int(mode)
        if len(opts)>1:ctrl[climate.ALT]=float(opts[1])
        s.view_settings.exposure=float(opts[2]) if len(opts)>2 else 0.
        ctrl.update_tag();s.world.update_tag();s.frame_set(int(opts[0]) if opts else 1);bpy.context.view_layer.update()
        s.render.filepath=str(base/(name+'.png'))
        print('RENDER',spec,s.camera.name,climate.snapshot(),flush=True)
        bpy.ops.render.render(write_still=True,scene=s.name)
run()
