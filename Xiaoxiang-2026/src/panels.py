"""Optional Blender 4.5 sidebar. Run from the Text Editor, or use the supplied launcher.
This only registers the UI in the current Blender session. The file works without the panel.
"""
import bpy
from bpy.props import IntProperty, StringProperty

MODE='01 场景预设'
PRESETS=('自选','晴日','夕阳','蓝调','雨夜','雪天','晴夜','晨曦','昼夜延时')
WAVE='08 湖面风纹'
# Title, camera, weather, local hour, sun offset, exposure, wind ripples, width, samples.
VIEWS=(
    ('沿湖向西','25',0,16.37,-49.,-1.17,1.,3840,43),
    ('树影与扇面','01',0,16.36,-23.,-.95,1.,3840,44),
    ('步道转弯','19',0,16.90,0.,-.72,1.,3200,36),
    ('桥与亭影','21',0,16.86,18.,-.48,.43,2880,44),
    ('塔吊晨光','22',7,7.32,0.,-.36,1.,1440,36),
    ('食堂初灯','17',3,18.61,0.,.07,.13,3072,52),
    ('食堂夜雨','17',4,21.4,0.,.05,0.,2304,36),
    ('一湖两岸','04',3,18.61,0.,0.,1.,2304,26),
)
SHOTS=(('01','教学楼'),('04','一湖两岸'),('03','图书馆'),('05','体育场'),('17','一食堂'),('18','入口广场'),
       ('19','情人坡'),('20','亭与桥'),('21','水岸'),('28','木栈道'),('29','白廊'),('24','图书馆南翼'),
       ('22','塔吊'),('23','工地全貌'),('31','夕照'),('13','沿湖飞行'))
def controller():
    return next((o for o in bpy.context.scene.objects if o.type=='EMPTY' and MODE in o),None)
def choose(s,key):
    cam=next((o for o in s.objects if o.type=='CAMERA' and o.name.startswith(key+' ')),None)
    if not cam:return False
    s.camera=cam
    s.world.update_tag()
    s.frame_set(s.frame_current)
    ratio=cam.data.get('画幅 高宽比',9/16)
    edge=max(s.render.resolution_x,s.render.resolution_y)
    s.render.resolution_x=round(edge/max(1,ratio));s.render.resolution_y=round(edge*min(1,ratio))
    for area in bpy.context.screen.areas if bpy.context.screen else ():
        if area.type=='VIEW_3D':
            sp=area.spaces.active
            sp.camera=cam;sp.region_3d.view_perspective='CAMERA';sp.region_3d.view_camera_zoom=1
    return True

class XX_OT_weather(bpy.types.Operator):
    bl_idname='xxcampus.weather'
    bl_label='切换时段与天气'
    bl_options={'REGISTER','UNDO'}
    index:IntProperty(default=1,min=0,max=8)
    def execute(self,context):
        o=controller()
        if not o:return {'CANCELLED'}
        o[MODE]=self.index
        o.update_tag()
        context.scene.frame_set(context.scene.frame_current)
        return {'FINISHED'}

class XX_OT_shot(bpy.types.Operator):
    bl_idname='xxcampus.shot'
    bl_label='切换相机并匹配横竖画幅'
    bl_options={'REGISTER','UNDO'}
    number:StringProperty(default='01')
    def execute(self,context):
        return {'FINISHED'} if choose(context.scene,self.number) else {'CANCELLED'}

class XX_OT_capture(bpy.types.Operator):
    bl_idname='xxcampus.capture'
    bl_label='套用精选机位'
    bl_description='设定相机、时间、光线、风纹、画幅与采样上限，回到第 1 帧。按 F12 渲染'
    bl_options={'REGISTER','UNDO'}
    index:IntProperty(default=-1,min=-1,max=len(VIEWS)-1)
    def execute(self,context):
        s=context.scene
        o=controller()
        if not o or WAVE not in o:return {'CANCELLED'}
        shot=VIEWS[self.index] if self.index>=0 else ('标准','01',1,17.,0.,0.,1.,2560,32)
        _,cam,mode,hr,rot,ev,wave,w,ss=shot
        if not choose(s,cam):return {'CANCELLED'}
        for key,val in ((MODE,mode),('02 自选时刻',hr),('03 自选雨量',0.),('04 自选雪量',0.),
                        ('05 自选云量',.15),('06 全校灯光',1.),('07 太阳方位偏移',rot),(WAVE,wave)):
            o[key]=val
        o.update_tag()
        s.view_settings.exposure=ev
        s.render.resolution_percentage=100
        s.render.resolution_x=w
        s.render.resolution_y=round(w*s.camera.data['画幅 高宽比'])
        s.cycles.samples=ss
        s.frame_set(1)
        context.view_layer.update()
        return {'FINISHED'}

class XX_OT_view(bpy.types.Operator):
    bl_idname='xxcampus.preview'
    bl_label='在实体与渲染预览之间切换'
    def execute(self,context):
        sp=context.space_data
        if not sp or sp.type!='VIEW_3D':return {'CANCELLED'}
        sp.shading.type='SOLID' if sp.shading.type=='RENDERED' else 'RENDERED'
        if sp.shading.type=='RENDERED':
            sp.shading.use_scene_lights_render=True
            sp.shading.use_scene_world_render=True
        return {'FINISHED'}

class XX_PT_panel(bpy.types.Panel):
    bl_label='潇湘校区'
    bl_idname='XX_PT_weather'
    bl_space_type='VIEW_3D'
    bl_region_type='UI'
    bl_category='潇湘'
    @classmethod
    def poll(cls,context):return controller() is not None
    def draw(self,context):
        o=controller()
        layout=self.layout
        s=context.scene
        mode=o[MODE]
        a=layout.column(align=True)
        a.scale_y=1.18
        a.operator('xxcampus.preview',text='切回实体' if context.space_data.shading.type=='RENDERED' else '预览光影',icon='SHADING_RENDERED')
        a.operator('render.render',text='渲染此刻   F12',icon='RENDER_STILL').use_viewport=False
        if WAVE in o:
            box=layout.box()
            r=box.row(align=True)
            r.label(text='精选机位',icon='IMAGE_DATA')
            r.operator('xxcampus.capture',text='恢复默认',icon='LOOP_BACK').index=-1
            grid=box.grid_flow(columns=2,align=True,row_major=True)
            for j,view in enumerate(VIEWS):
                grid.operator('xxcampus.capture',text=view[0]).index=j
        layout.separator()
        title=layout.row();title.label(text='时间与天气',icon='WORLD')
        weather=bpy.data.objects.get('· 气象参数')
        if weather:
            mins=round(weather['hr']*60)%1440
            title.label(text=f'{mins//60:02d}:{mins%60:02d}')
        grid=layout.grid_flow(columns=3,align=True,row_major=True)
        for i in (7,1,2,3,6,4,5,0,8):
            grid.operator('xxcampus.weather',text=PRESETS[i],depress=i==mode).index=i
        a=layout.column(align=True)
        if not mode:
            for k,cap in [('02 自选时刻','时间'),('03 自选雨量','降雨'),('04 自选雪量','降雪'),('05 自选云量','云量')]:
                a.prop(o,'["'+k+'"]',text=cap,slider=True)
        elif mode==8:
            a.prop(s,'frame_current',text='时间轴')
            a.label(text='第 1 至 240 帧自动推移')
        a.prop(o,'["06 全校灯光"]',text='夜灯倍率',slider=True)
        a.prop(o,'["07 太阳方位偏移"]',text='太阳偏角',slider=True)
        if WAVE in o:a.prop(o,'["08 湖面风纹"]',text='湖面风纹',slider=True)
        a.prop(s.view_settings,'exposure',text='曝光')
        layout.separator()
        layout.label(text='取景',icon='CAMERA_DATA')
        grid=layout.grid_flow(columns=2,align=True,row_major=True)
        for number,name in SHOTS:
            active=s.camera and s.camera.name.startswith(number+' ')
            grid.operator('xxcampus.shot',text=name,depress=bool(active)).number=number
        layout.prop(s,'camera',text='')
        if s.camera:
            op=layout.operator('xxcampus.shot',text='套用当前相机画幅',icon='VIEW_CAMERA')
            op.number=s.camera.name.split(' ')[0]
        layout.prop(s.render,'resolution_percentage',text='输出比例')
        layout.prop(s.cycles,'samples',text='采样上限')

def register():
    for cls in (XX_OT_weather,XX_OT_shot,XX_OT_capture,XX_OT_view,XX_PT_panel):
        old=getattr(bpy.types,cls.__name__,None)
        if old:
            try:bpy.utils.unregister_class(old)
            except RuntimeError:pass
        bpy.utils.register_class(cls)
    if not bpy.app.background:
        for area in bpy.context.screen.areas:
            if area.type=='VIEW_3D':area.spaces.active.show_region_ui=True
        print('潇湘天气面板已载入。按 N 后选择“潇湘”。')
if __name__=='__main__':register()
