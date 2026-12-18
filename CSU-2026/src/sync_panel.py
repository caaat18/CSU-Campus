"""Update the portable panel and reading notes in the six project files, with no modelling changes."""
import sys,bpy,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
for token in ('kaifu','lunan','tianxin','yuelu','xiaoxiang','xinglin'):
    info=json.loads((ROOT/'docs'/('test-'+token+'.json')).read_text(encoding='utf8'))
    src=ROOT/'models'/info['file']
    bpy.ops.wm.open_mainfile(filepath=str(src),load_ui=True,use_scripts=False)
    s=bpy.context.scene
    assert s['索引']==token and sum(len(m.polygons) for m in bpy.data.meshes)==info['mesh_faces']
    for f in (ROOT/'src'/'control.py',ROOT/'docs'/(s['校区']+'.md')):
        if not f.is_file():continue
        t=bpy.data.texts.get(f.name) or bpy.data.texts.new(f.name)
        t.clear();t.write(f.read_text(encoding='utf-8-sig'));t.use_fake_user=True
    bpy.context.preferences.filepaths.save_version=0
    assert bpy.ops.wm.save_as_mainfile(filepath=str(src),compress=True,relative_remap=False)=={'FINISHED'}
    print('SYNC',src.name,src.stat().st_size,flush=True)
