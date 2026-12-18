"""Reload verification. Use Blender -b --disable-autoexec <file.blend> --python-exit-code 1 -P src/verify.py"""
import sys, math, json, hashlib
from pathlib import Path
from collections import Counter
import bpy
import numpy as np
root=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(root/'src'))
import climate,panels
s=bpy.context.scene
assert bpy.data.filepath and s.render.engine=='CYCLES'
path=Path(bpy.data.filepath)
result=dict(blender=bpy.app.version_string,file=path.name,sha256=hashlib.sha256(path.read_bytes()).hexdigest(),engine=s.render.engine,
            objects=len(s.objects),mesh_datablocks=len(bpy.data.meshes),
            faces_before_instancing=sum(len(m.polygons) for m in bpy.data.meshes),
            materials=len(bpy.data.materials),embedded_texts=sorted(d.name for d in bpy.data.texts))
assert not bpy.data.libraries
imgs={m.name:len(m.packed_files) for m in bpy.data.images if m.source=='FILE' and m.type=='IMAGE'}
assert len(imgs)==4 and all(imgs.values()),imgs
result['packed_images']=imgs
assert s.frame_start==1 and s.frame_end==240 and s.render.fps==24
cams=sorted([o for o in s.objects if o.type=='CAMERA'],key=lambda x:x.name)
assert len(cams)==41 and s.camera==cams[0]
assert all('画幅 高宽比' in cam.data for cam in cams)
control=bpy.data.objects[climate.NAME]
assert control[climate.MODE]==1
print('INITIAL',s.camera.name,control.name,bpy.context.view_layer.objects.active.name,flush=True)
assert bpy.context.view_layer.objects.active==control and control.select_get()
panels.register()
assert panels.controller()==control
for cam in cams:
    assert bpy.ops.xxcampus.shot(number=cam.name[:2])=={'FINISHED'}
    assert s.camera==cam
    if cam.name.startswith('09 '):
        bpy.context.view_layer.update()
        assert s.world.mist_settings.start>1600,s.world.mist_settings.start
    assert abs(s.render.resolution_y/s.render.resolution_x-cam.data['画幅 高宽比'])<.001
    if cam.name.startswith('22 '):assert s.render.resolution_y>s.render.resolution_x
result['cameras']=[c.name for c in cams]
assert bpy.ops.xxcampus.shot(number='01')=={'FINISHED'}
result['collections']={o.name:len(o.objects) for o in bpy.data.collections if o.objects}
treecount=sum(len(o.data.vertices) for c in bpy.data.collections if c.name.startswith(('09 ', '09A ', '12 远景林带')) for o in c.objects if o.type=='MESH' and '种植点' in o.data.name)
result['trees_and_shrubs']=treecount
names=['综合餐饮大楼','宿舍组团','平头塔机','六角亭','西桥 ·','东桥 ·','下沉亲水栈道','池岸休憩廊','驳岸 · 细草']
result['landmarks']={a:sum(q.name.startswith(a) for q in s.objects if q.type!='LIGHT') for a in names}
print('SETS',result['landmarks'],treecount,flush=True)
assert list(result['landmarks'].values())==[1,22,4,2,1,1,1,1,4]
assert next(o for o in s.objects if o.name.startswith('综合餐饮大楼'))['地上层数']==5
validation=[]
for me in bpy.data.meshes:
    v=np.empty(len(me.vertices)*3,dtype='f4');me.vertices.foreach_get('co',v)
    assert np.isfinite(v).all(),me.name
    if me.name.startswith('叶簇与枝条'):
        clone=me.copy()
        if clone.validate(verbose=False):validation.append(me.name)
        bpy.data.meshes.remove(clone)
print('MESH RESULTS', validation,flush=True)
result['invalid_near_tree_meshes']=validation
assert not validation
lights=[o for o in s.objects if o.type=='LIGHT' and o.data.type!='SUN']
sun=next(o for o in s.objects if o.type=='LIGHT' and o.data.type=='SUN')
result['fixtures_except_sun']=len(lights)
result['light_types']=dict(Counter(o.data.type for o in lights))
result['light_subsets']={n:sum(o.name.startswith(n) for o in lights) for n in ('路灯','图书馆','桥面','D座','教室','餐饮楼','玉带河','六角亭','场地高杆灯','小拱桥','白廊','行车')}
print('NIGHT',result['light_subsets'],flush=True)
assert all(result['light_subsets'].values())
def set_scene(i,frame=1):
    s.frame_set(frame)
    assert bpy.ops.xxcampus.weather(index=i)=={'FINISHED'}
    bpy.context.view_layer.update()
    cfg=climate.snapshot()
    cfg['mode']=i;cfg['frame']=frame;cfg['sun_energy']=round(sun.data.energy,4)
    cfg['on']=sum(o.data.energy>.00001 for o in lights)
    cfg['total_W']=round(sum(o.data.energy for o in lights),1)
    return cfg
def field():
    counts=[0,0];pos=[None,None]
    for ob in bpy.context.evaluated_depsgraph_get().object_instances:
        if not ob.is_instance or not ob.parent:continue
        char=ob.parent.original.name[0]
        if char not in '雨雪':continue
        j=int(char=='雪');counts[j]+=1
        if not pos[j]:pos[j]=tuple(ob.matrix_world.translation)
    return counts,pos
result['tests']={}
for i in (1,2,3,4,5,6,7):
    cfg=set_scene(i)
    result['tests'][panels.PRESETS[i]]=cfg
    assert abs(cfg['hr']-climate.LEVELS[i-1][1])<.001
    if i in (3,4,6):assert cfg['on']==len(lights) and cfg['sun_energy']==0
    else:assert cfg['on']<len(lights)//4
    if i in (1,4,5):
        counts,pos=field();cfg['rain_snow_instances']=counts
        print('WEATHER',i,counts,flush=True)
        if i==1:assert counts==[0,0]
        else:
            j=i-4
            assert counts[j]>25000 and counts[1-j]==0
            s.frame_set(3)
            assert field()[1][j]!=pos[j]
for hour in (5.,12.,18.5,23.):
    control[climate.HOUR]=hour
    control[climate.RAIN]=.4
    cfg=set_scene(0)
    assert cfg['hr']==hour and cfg['rain']==.4
    if hour==23.:assert cfg['on']==len(lights)
    if hour==12.:assert cfg['lamp']==0 and cfg['sun_energy']>0
    result['tests']['自选 '+str(hour)]=cfg
control[climate.LUM]=0.
cfg=set_scene(6)
assert cfg['on']==0 and cfg['lamp']==0
result['tests']['夜灯关闭']=cfg
control[climate.LUM]=1.
control[climate.RAIN]=0.
drone=cams[12];motion=[]
for f in (1,121,240):
    cfg=set_scene(8,f)
    assert abs(cfg['hr']-(5+.075*(f-1)))<.001
    motion.append(tuple(drone.location));result['tests']['延时 '+str(f)]=cfg
assert len(set(motion))==3
set_scene(1)
water=bpy.data.materials['water'].node_tree
wind=next(n.inputs[1] for n in water.nodes if n.bl_idname=='ShaderNodeVectorMath' and n.operation=='MULTIPLY' and n.inputs[1].default_value[0]<.6)
bump=next(n.inputs['Strength'] for n in water.nodes if n.type=='BUMP')
result['water']={}
for mode,wave in ((1,0.),(1,1.),(1,2.),(4,0.),(4,1.)):
    control[climate.WAVE]=wave
    cfg=set_scene(mode)
    vals=[round(a,5) for a in (*wind.default_value[:2],bump.default_value)]
    result['water'][str(mode)+' / '+str(wave)]=vals
    if mode==1:
        assert np.allclose(vals,[.31*wave,.22*wave,.101*wave]),vals
    else:
        assert min(vals)>0 and vals[-1]>.57,vals
result['photo_presets']={}
for i,(title,cam,mode,h,off,ev,wave,w,ss) in enumerate(panels.VIEWS):
    assert bpy.ops.xxcampus.capture(index=i)=={'FINISHED'}
    assert s.camera.name.startswith(cam+' ') and s.cycles.samples==ss
    assert s.render.resolution_x==w and s.render.resolution_y==round(w*s.camera.data['画幅 高宽比'])
    assert control[climate.MODE]==mode and abs(climate.snapshot()['hr']-h)<.001
    assert abs(control[climate.ALT]-off)<.001 and abs(s.view_settings.exposure-ev)<.001
    assert abs(control[climate.WAVE]-wave)<.001
    if i in (5,6):assert wind.default_value[0]>0 and abs(wind.default_value[0]-(.0403 if i==5 else .2325))<.0001
    result['photo_presets'][title]=dict(cam=cam,mode=mode,hour=h,offset=off,exposure=ev,wave=wave,width=w,height=s.render.resolution_y,samples=ss)
assert bpy.ops.xxcampus.capture(index=-1)=={'FINISHED'}
assert s.camera==cams[0] and control[climate.MODE]==1 and control[climate.WAVE]==1. and s.view_settings.exposure==0.
assert s.render.resolution_x==2560 and s.render.resolution_y==1440 and s.cycles.samples==32
print('PHOTOGRAPHY',len(result['photo_presets']),result['water'],flush=True)
issues=[];count=0
for owner in [*bpy.data.objects,*bpy.data.lights,*bpy.data.materials,*bpy.data.worlds,*bpy.data.node_groups,s]:
    for ob in (owner,getattr(owner,'node_tree',None)):
        if not ob or not ob.animation_data:continue
        for curve in ob.animation_data.drivers:
            count+=1
            if not curve.driver.is_valid or not curve.driver.is_simple_expression:issues.append([ob.name,curve.driver.expression])
result.update(driver_count=count,invalid_or_non_simple=issues)
assert not issues and count>100,issues[:8]
result['passed']=True
out=(root/'docs'/'校验.json') if path.name=='Xiaoxiang-2026.blend' else (root/'work'/'test-check.json')
out.write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print('PASS',out,len(lights),count,flush=True)
