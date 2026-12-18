import bpy
from pathlib import Path
R=Path(__file__).resolve().parents[2]
for f in (R/'模型与资料'/'潇湘图书馆.blend',R/'models'/'潇湘校区.blend'):
    bpy.ops.wm.open_mainfile(filepath=str(f),load_ui=False,use_scripts=False)
    s=bpy.context.scene
    objs=[o for o in s.objects if any(c.name.startswith('03') for c in o.users_collection)]
    meshes=[o for o in objs if o.type=='MESH']
    cam=s.camera
    print(f.name,'camera',cam.name,tuple(cam.location),'total',len(s.objects))
    assert cam.location.x<180 and (cam.matrix_world.to_3x3().col[2].x<-.98)
    assert not any('西入口门廊与主体窗阵' in x.name for x in objs)
    assert len([o for o in objs if o.name.startswith('铭牌')])>=8
    assert any('首层门面' in x.name for x in meshes)
    assert any('室内 • 西门' in x.name for x in objs)
    print('West, inscriptions, orientation, hall OK. Library meshes',len(meshes), 'vertices',sum(len(m.data.vertices) for m in meshes))
    print('Unpacked bitmaps',[(i.name,i.filepath) for i in bpy.data.images if i.source=='FILE' and i.filepath and not i.packed_file][:10])
    print('linked data files',len(bpy.data.libraries))
print('PASS')
