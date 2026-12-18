"""Fresh-open verification. Run via blender --disable-autoexec, never save changes."""
import bpy,sys,json,math,os,gc,time
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'src'))
import control
control.register()
args=sys.argv[sys.argv.index('--')+1:]
def check(f):
    print('READ',f,flush=True)
    bpy.ops.wm.open_mainfile(filepath=str(f),load_ui=False,use_scripts=False)
    s=bpy.context.scene;main=s['索引']
    assert (len(bpy.data.scenes)==7 if main=='all' else len(bpy.data.scenes)==1)
    bad=[];files=[]
    for v in list(bpy.data.images)+list(bpy.data.fonts)+list(bpy.data.movieclips)+list(bpy.data.sounds):
        if not v.filepath or v.filepath=='<builtin>' or getattr(v,'source','FILE')=='GENERATED':continue
        if not getattr(v,'packed_file',None):bad.append(v.filepath)
        else:files.append(v.name)
    out={'file':f.name,'bytes':f.stat().st_size,'libraries':len(bpy.data.libraries),'external_assets':bad,'packed':files,'mesh_faces':sum(len(n.polygons) for n in bpy.data.meshes),'meshes':len(bpy.data.meshes),'materials':len(bpy.data.materials),'geometry_groups':len(bpy.data.node_groups),'scenes':{}}
    if main=='all':
        mounts=[o for o in s.objects if o.instance_type=='COLLECTION']
        out['mounts']=[dict(school=o['索引'],objects=len(o.instance_collection.all_objects),location=list(o.location),scale=list(o.scale)) for o in mounts]
        assert len(mounts)==6 and all(q['objects']>100 for q in out['mounts'])
    ctrl_ids=set()
    for s in sorted(bpy.data.scenes,key=lambda a:a.name):
        tag=s['索引']
        if bpy.context.scene!=s:assert bpy.ops.csu.school(target=s.name)=={'FINISHED'}
        ctrls=[o for o in s.objects if control.MODE in o]
        if len(ctrls)!=1:raise AssertionError((tag,len(ctrls)))
        ctrl=ctrls[0];ctrl_ids.add(ctrl.name)
        a=next(o for o in s.objects if o.name.startswith('· 气象参数'))
        l=next(o for o in s.objects if o.name.startswith('· 夜间调光'))
        sun=next(o.data for o in s.objects if o.type=='LIGHT' and o.data.type=='SUN')
        lamps=[o.data for o in s.objects if o.type=='LIGHT' and o.data.type!='SUN']
        precip=[o for o in s.objects if o.name.startswith(('雨 · 斜向雨幕','雪 · 随风飘落'))]
        cams=sorted((o for o in s.objects if o.type=='CAMERA'),key=lambda o:o.name)
        row={'scene':s.name,'objects':len(s.objects),'resolution':[s.render.resolution_x,s.render.resolution_y],'default':s.camera.name,'cameras':[o.name for o in cams],'non_solar_lights':len(lamps),'precipitation':[len(o.data.vertices) for o in precip],'modes':{}}
        assert row['resolution']==[3840,2160] and s.camera and len(cams)>=8
        if tag!='all':assert len(lamps)>20 and len(precip)==2
        assert bpy.ops.csu.camera(target=cams[-1].name)=={'FINISHED'} and s.camera==cams[-1]
        bpy.ops.csu.camera(target=row['default'])
        for mode,frame in [(1,1),(2,1),(3,1),(4,77),(5,79),(6,1),(7,34),(8,1),(8,220),(0,1)]:
            if mode==0:
                ctrl['02 自选时刻']=9.25;ctrl['03 自选雨量']=.64;ctrl['04 自选雪量']=0.
            assert bpy.ops.csu.weather(mode=mode)=={'FINISHED'}
            s.frame_set(frame);bpy.context.view_layer.update()
            row['modes'][str(mode)+'/'+str(frame)]=[round(a['hr'],3),round(a['rain'],3),round(a['snow'],3),round(sun.energy,3),round(l['lamp'],3),sum(1 for q in lamps if q.energy>0.1)]
        r=row['modes']
        print('TEST',tag,'sun',r['1/1'],'rain',r['4/77'],'night',r['6/1'],flush=True)
        assert r['1/1'][3]>4 and r['1/1'][4]<.001 and r['4/77'][1]>.99 and r['5/79'][2]>.99
        assert r['6/1'][4]>.9 and r['6/1'][3]<.01 and (tag=='all' or r['6/1'][5]>20)
        assert r['8/220'][0]-r['8/1'][0]>16 and abs(r['0/1'][0]-9.25)<.001 and abs(r['0/1'][1]-.64)<.01
        ctrl['06 全校灯光']=0.;bpy.ops.csu.weather(mode=6);s.frame_set(1)
        assert l['lamp']<.001
        ctrl['06 全校灯光']=1.44;bpy.ops.csu.weather(mode=1)
        out['scenes'][tag]=row
    ids=[o for group in (bpy.data.objects,bpy.data.lights,bpy.data.node_groups,bpy.data.scenes,bpy.data.materials,bpy.data.worlds) for o in group]
    ids += [o.node_tree for o in ids if getattr(o,'node_tree',None)]
    drivers=[(o,d) for o in ids if o.animation_data for d in o.animation_data.drivers]
    bad_anim=[(o.name,d.data_path) for o,d in drivers if not d.is_valid or not d.driver.is_valid or any(v.type=='SINGLE_PROP' and not v.targets[0].id for v in d.driver.variables)]
    out['driver_count']=len(drivers);out['invalid_drivers']=bad_anim;out['controllers']=list(ctrl_ids)
    (ROOT/'docs'/('test-'+main+'.json')).write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf-8')
    print('RESULT',main,len(drivers),'invalid',len(bad_anim),bad_anim[:4],'external',bad,'lib',out['libraries'],len(ctrl_ids),flush=True)
    assert not out['libraries'] and len(ctrl_ids)==1 and not bad and not bad_anim
for name in args:
    path=ROOT/'models'/(name+'.blend') if not name.endswith('.blend') else ROOT/name
    check(path)
    gc.collect()
print('PASS',len(args),flush=True)
