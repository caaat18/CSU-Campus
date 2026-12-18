"""Inspect each of the six local scenes from the combined file via the user controls."""
from pathlib import Path
import bpy,sys,math
ROOT=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(ROOT/'src'),str(ROOT.parent/'Xiaoxiang-2026/src')]
import scene,control
control.register()
tests={'xiaoxiang':('34',3),'lunan':('02',1),'yuelu':('05',1),'xinglin':('02',4),'kaifu':('01',1),'tianxin':('03',7)}
for s in sorted(bpy.data.scenes,key=lambda sc:sc.name):
    tag=s['索引']
    if tag not in tests:continue
    key,mode=tests[tag]
    assert bpy.ops.csu.school(target=s.name)=={'FINISHED'}
    scene.gpu()
    ob=next(o for o in s.objects if o.type=='CAMERA' and o.name.startswith(key+' '))
    bpy.ops.csu.camera(target=ob.name);bpy.ops.csu.weather(mode=mode)
    assert s.camera==ob
    s.frame_set(122 if mode==4 else 1)
    s.render.resolution_x=832;s.render.resolution_y=468;s.cycles.samples=8
    s.render.filepath=str(ROOT/'work'/('reopened-'+tag+'.png'))
    s.view_settings.exposure=.65 if mode==4 else .35 if mode==3 else .0
    print('SCENE',tag,ob.name,mode,flush=True)
    bpy.ops.render.render(write_still=True,scene=s.name)
print('DONE',flush=True)
