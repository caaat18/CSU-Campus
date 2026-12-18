import sys,os,bpy
from pathlib import Path
root=Path(__file__).resolve().parent.parent
sys.path[:0]=[str(root/'src'),str(root/'work'/'geolib')]
import climate
def report():
    s=bpy.context.scene
    for index in [1,2,3,4,5,6,7,8,0]:
        climate.setmode(s,index)
        print('TEST',index,climate.snapshot(),bpy.data.lights['日照 · 太阳高度与方向'].energy,tuple(s.node_tree.nodes['空气透视'].inputs[2].default_value))
    arr=[]
    for owner in [*bpy.data.objects,*bpy.data.lights,*bpy.data.materials,*bpy.data.worlds,*bpy.data.node_groups,s]:
        for obj in (owner,getattr(owner,'node_tree',None)):
            if not obj or not obj.animation_data:continue
            for d in obj.animation_data.drivers:
                if not d.driver.is_valid or not d.driver.is_simple_expression:arr.append((obj.name,d.driver.expression))
    print('ISSUES',len(arr),arr[:6])
    print('NODES', [x for x in dir(bpy.types) if 'Camera' in x and 'Node' in x])
if __name__=='__main__':
    if not bpy.data.filepath:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        climate.ctrl();climate.atmosphere()
    report()
