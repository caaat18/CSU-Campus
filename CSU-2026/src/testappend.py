import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
f=Path(__file__).resolve().parents[1]/'models'/'开福校区.blend'
with bpy.data.libraries.load(str(f),link=False) as (s,d):d.scenes=s.scenes
print('SCENE',d.scenes[0],d.scenes[0].library)
for lib in list(bpy.data.libraries):
    print(lib.name,lib.users,len(lib.users_id),list(lib.users_id)[:4])
    if not lib.users_id:bpy.data.libraries.remove(lib)
print('FINAL',len(bpy.data.libraries),len(bpy.data.scenes),len(d.scenes[0].objects))
