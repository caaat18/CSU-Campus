"""中南大学 · Blender 4.5. 仅在当前会话添加 N 面板，可用文本编辑器手动运行。"""
import bpy
from mathutils import Vector
MODE='01 场景预设'
NAMES=['自选','晴日','夕阳','蓝调','雨夜','雪天','晴夜','晨曦','昼夜延时']
def find(s):
    return next((o for o in s.objects if MODE in o),None)
def aim(c):
    s=c.window.scene
    total=s.get('索引')=='all'
    if total and s.camera:
        anno=next((group for group in s.collection.children if group.name.startswith('00B ')),None)
        if anno is not None:
            anno.hide_render=anno.hide_viewport=not s.camera.name.startswith('00 ')
    for ar in c.window.screen.areas:
        if ar.type=='VIEW_3D':
            sp=ar.spaces.active
            sp.camera=s.camera;sp.region_3d.view_perspective='CAMERA'
            sp.clip_end=44000 if total else 16000
            sp.clip_start=.15 if not total else 1
            if sp.shading.type=='SOLID':sp.shading.light='FLAT' if total else 'STUDIO'
            sp.region_3d.view_camera_zoom=5
            if s.camera:
                cam=s.camera;p=cam.matrix_world.translation
                direction=cam.matrix_world.to_quaternion() @ Vector((0,0,-1))
                if '观察点' in cam:target=Vector(cam['观察点'])
                elif cam.data.type=='ORTHO' or (direction.z<-.074 and p.z>12):
                    target=p+direction*max(2,p.z/max(-direction.z,.01))
                else:target=p+direction*max(23,min(420,abs(p.z)*4))
                sp.region_3d.view_location=target
                sp.region_3d.view_distance=max(2,(target-p).length)
            ar.tag_redraw()
class CSU_OT_Weather(bpy.types.Operator):
    bl_idname='csu.weather'
    bl_label='切换天气与时间'
    bl_options={'UNDO'}
    mode:bpy.props.IntProperty(min=0,max=8)
    def execute(self,c):
        o=find(c.scene)
        if o is None:return {'CANCELLED'}
        o[MODE]=self.mode;o.update_tag()
        c.scene.frame_set(c.scene.frame_current);c.view_layer.update()
        return {'FINISHED'}
class CSU_OT_Camera(bpy.types.Operator):
    bl_idname='csu.camera'
    bl_label='定位相机'
    bl_options={'UNDO'}
    target:bpy.props.StringProperty()
    def execute(self,c):
        o=c.scene.objects.get(self.target)
        if o and o.type=='CAMERA':c.scene.camera=o
        aim(c)
        return {'FINISHED'}
class CSU_OT_School(bpy.types.Operator):
    bl_idname='csu.school'
    bl_label='切换至校区'
    target:bpy.props.StringProperty()
    def execute(self,c):
        s=bpy.data.scenes.get(self.target)
        if not s:return {'CANCELLED'}
        f=c.scene.frame_current
        c.window.scene=s;s.frame_set(f);aim(c)
        return {'FINISHED'}
class CSU_PT_Weather(bpy.types.Panel):
    bl_label='中南大学  |  CSU'
    bl_space_type='VIEW_3D'
    bl_region_type='UI'
    bl_category='中南大学'
    def draw(self,c):
        L=self.layout;s=c.scene;o=find(s)
        if not o:L.label(text='请选择中南大学场景');return
        if len(bpy.data.scenes)>1:
            b=L.box();b.label(text='六校区共用天气与时间',icon='WORLD')
            g=b.grid_flow(columns=2,even_columns=True,align=True)
            for sc in sorted(bpy.data.scenes,key=lambda t:t.name):
                g.operator('csu.school',text=sc.get('校区',sc.name),depress=(sc==s)).target=sc.name
        L.label(text='光影时刻  /  '+NAMES[o[MODE]],icon='LIGHT_SUN')
        b=L.grid_flow(columns=3,even_columns=True,align=True)
        for i,title in enumerate(NAMES):
            b.operator('csu.weather',text=title,depress=(i==o[MODE])).mode=i
        if o[MODE]==8:L.label(text='播放第 1 至 240 帧',icon='TIME')
        for i,k in enumerate(('02 自选时刻','03 自选雨量','04 自选雪量','05 自选云量','06 全校灯光','07 太阳方位偏移','08 湖面风纹')):
            if i<4 and o[MODE]!=0:continue
            L.prop(o,'["'+k+'"]',text=k[3:],slider=True)
        L.prop(s.view_settings,'exposure',text='曝光 EV',slider=True)
        row=L.row(align=True)
        for value,label in [('SOLID','实体'),('RENDERED','渲染预览')]:
            p=row.operator('wm.context_set_enum',text=label,depress=c.space_data.shading.type==value)
            p.data_path='space_data.shading.type';p.value=value
        if s.get('索引')=='all':
            L.label(text='00 总图显示图注，其余镜头隐藏',icon='INFO')
        if s.camera:
            L.label(text='镜头  /  '+s.get('校区',''),icon='CAMERA_DATA')
            L.operator('csu.camera',text='回到当前相机',icon='VIEW_CAMERA').target=s.camera.name
        col=L.column(align=True)
        for cam in sorted((c for c in s.objects if c.type=='CAMERA'),key=lambda q:q.name):
            col.operator('csu.camera',text=cam.name,depress=cam==s.camera).target=cam.name
classes=(CSU_OT_Weather,CSU_OT_Camera,CSU_OT_School,CSU_PT_Weather)
def register():
    for cl in reversed(classes):
        old=getattr(bpy.types,cl.__name__,None)
        if old:bpy.utils.unregister_class(old)
    for cl in classes:bpy.utils.register_class(cl)
    if bpy.context.window:
        for a in bpy.context.window.screen.areas:
            if a.type=='VIEW_3D':
                sp=a.spaces.active;sp.show_region_ui=True
                for r in a.regions:
                    if r.type=='UI':
                        try:r.active_panel_category='中南大学'
                        except Exception:pass
                a.tag_redraw()
if __name__=='__main__':register()
