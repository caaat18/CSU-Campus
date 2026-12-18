"""Reunite the east gate and the packed 2026 campus. The originals remain unchanged."""
import bpy,sys,json,math
from pathlib import Path
import scene,climate
def build(base):
    path=base.parent/'Xiaoxiang-2026'/'Xiaoxiang-2026.blend'
    bpy.ops.wm.open_mainfile(filepath=str(path),load_ui=False,use_scripts=False)
    sys.path.insert(0,str(base/'src'))
    import east
    east.build()
    s=bpy.context.scene;s.name='潇湘校区'
    for num,k,x,y,z,tx,ty,tz,mm in [
        (42,'潇湘东门 · 回望图书馆',80,0,8,0,0,8.9,20.1),
        (43,'校门与门廊',62,31,11.6,0,3,8.1,23.6),
        (44,'东门与九孔桥',119,57,85,-116,-3,4,32.4)]:
        q=scene.camera('%02d · '%num+k,east.pt(x,y,z),east.pt(tx,ty,tz),mm)
        q['观察点']=east.pt(tx,ty,tz)
    m=next(o for o in s.objects if climate.MODE in o)
    m[climate.MODE]=1;m[climate.LUM]=1.24;m.update_tag()
    s.camera=next(o for o in s.objects if o.name.startswith('25 ·'))
    s.view_settings.exposure=0
    s.frame_set(1)
    return s
