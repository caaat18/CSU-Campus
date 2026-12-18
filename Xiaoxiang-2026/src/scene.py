"""Blender 4.5 scene settings, spring sun and calibrated lenses."""
import bpy,os,sys,math
from math import radians as rad,sin,cos
from mathutils import Vector
from kit import add
def gpu():
    pref=bpy.context.preferences.addons['cycles'].preferences
    for backend in ['OPTIX','CUDA','HIP','METAL','ONEAPI']:
        try:
            pref.compute_device_type=backend;pref.refresh_devices()
            if any(d.type==backend for d in pref.devices):
                for d in pref.devices:d.use=d.type==backend
                print('CYCLES / '+backend,flush=True)
                bpy.context.scene.cycles.device='GPU'
                return
        except Exception:pass
    bpy.context.scene.cycles.device='CPU'
def camera(name,loc,target,lens,ortho=False):
    d=bpy.data.cameras.new(name);d.lens=lens if not ortho else 35;d.sensor_width=36
    d.clip_end=13000;d.clip_start=.2;d.display_size=4
    if ortho:d.type='ORTHO';d.ortho_scale=lens
    obj=add(name,d,'00 取景与天光')
    obj.location=loc
    obj.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    return obj
def lenses():
    s=bpy.context.scene
    s.camera=camera('01 · 春日望向教学楼群 / 对照 06',(179.711,-272.502,103.702),(4,-15,13),26.7423)
    s.camera.rotation_euler=(rad(69.83744),0,rad(33.45541))
    s.camera.rotation_euler.rotate_axis('Z',rad(1.31577))
    a=camera('02 · 南桥中轴 / 对照 03',(-.94,-228.87,51.74),(0,0,0),22.803)
    a.rotation_euler=(rad(77.412),0,rad(1.752))
    def matched(name,loc,lens,tx,rz,roll):
        obj=camera(name,loc,(0,0,0),lens)
        obj.rotation_euler=(rad(tx),0,rad(rz))
        obj.rotation_euler.rotate_axis('Z',rad(roll))
    matched('03 · 九孔桥与图书馆 / 对照 08',(540.8932,70.3793,113.7201),28.2621,69.61415,93.90482,-.63171)
    matched('04 · 一湖两岸 / 对照 10',(401.7894,-199.1972,204.9373),24.26257,59.76719,53.99745,1.07854)
    camera('05 · 体育场',(-387,154,154),(-596,443,6),32.65)
    camera('06 · 教学组团正射 / 对照 01',(9,-67,630),(9,-67,0),614.4,True).rotation_euler=(0,0,math.pi)
    camera('07 · 潇湘校区全景',(-67,-1050,1180),(-65,260,0),29)
    camera('08 · 树梢与放射廊架',(117,-150,47),(22,-52,7),33)
    camera('09 · 校区总平面 / 对照 09',(-131.92,511.36,1900),(-131.92,511.36,0),1958.4,True)
    camera('10 · D 座桥上',(0,-159,2.45),(0,-78,7.2),26)
    matched('11 · 轴线向东 / 对照 04',(-226.8807,31.3289,228.9164),25.59319,48.41287,-88.93758,-.07607)
    camera('14 · 中轴正射 / 对照 07',(10,17.4,460),(10,17.4,0),384,True).rotation_euler=(0,0,-math.pi/2)
    matched('15 · 水上图书馆 / 对照 05',(490.6717,131.8377,84.4315),27.2347,71.20258,111.81528,-.36330)
    camera('16 · 体育中心西看台',(-458,255,106),(-639,420,5),34)
    f=camera('12 · 飞越湖畔 / 对照 02',(132.642,-193.184,75.917),(0,0,0),22.9904)
    f.rotation_euler=(rad(74.8479),0,rad(40.72707))
    drone=camera('13 · 沿湖飞行 / 10 秒',(191,-272,105),(4,-25,11),27.6)
    for frame in (1,61,121,181,240):
        u=(frame-1)/239.
        a=rad(36.2-16.65*u)
        distance=334-81*u
        drone.location=(sin(a)*distance,-cos(a)*distance,106-32*u)
        drone.rotation_euler=(Vector((5-6*u,-21-8*u,10+3*u))-drone.location).to_track_quat('-Z','Y').to_euler()
        drone.keyframe_insert('location',frame=frame)
        drone.keyframe_insert('rotation_euler',frame=frame)
    for curve in drone.animation_data.action.fcurves:
        for p in curve.keyframe_points:p.interpolation='LINEAR'
def configure():
    s=bpy.context.scene
    s.unit_settings.system='METRIC'
    s.render.engine='CYCLES'
    s.render.resolution_percentage=100;s.render.resolution_x=2560;s.render.resolution_y=1440
    s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB';s.render.image_settings.color_depth='8'
    s.render.fps=24;s.frame_end=240
    s.cycles.samples=32;s.cycles.use_denoising=True;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.028
    s.cycles.max_bounces=5;s.cycles.diffuse_bounces=2;s.cycles.glossy_bounces=3;s.cycles.transmission_bounces=4
    s.cycles.sample_clamp_indirect=6.
    s.cycles.use_light_tree=True
    s.cycles.denoising_prefilter='ACCURATE'
    import climate
    gpu();lenses();climate.ctrl();climate.atmosphere()
    camera('17 · 一食堂 · 临水立面',(-105,-104,3.3),(-137.5,-30.4,8.53),23.5)
    camera('18 · 一食堂 · 入场',(-114.04,30.66,1.65),(-137.53,-11.23,15.55),14.53)
    camera('19 · 情人坡 · 滨水步道',(15.8,-180.45,85.49),(97.6,-124.25,0),30.2)
    camera('20 · 亭与两桥',(119,-84,34),(146,-78,0),30)
    camera('21 · 隔水望亭',(146,-126,6.5),(149.25,-75.3,3.6),36)
    camera('22 · 宿舍施工 · 地面',(-386.25,-98.46,2.45),(-463,-103.6,15.55),22.5)
    camera('23 · 宿舍施工 · 俯视',(-273,-257,118),(-503,-72,17),32)
    camera('24 · 图书馆 · 河湾',(383,-117,51),(241,26,15),37)
    camera('25 · 潇湘 · 沿湖向西',(397,-259,158),(9,12,5),33)
    camera('26 · 潇湘 · 东岸草坪',(87,-303,82),(-29,41,12),30)
    camera('27 · 新建两区',(-154,-283,97),(-129,-18,4),32)
    camera('28 · 亲水木栈道',(97.47,-136.26,1.31),(121.84,-111.3,.44),27.5)
    camera('29 · 临湖白廊',(166.2,-24.58,1.53),(157.82,-11.8,.58),31)
    camera('30 · 水岸步道交会',(141.8,-45,75),(141.3,-44.97,0),31.8)
    camera('31 · 斜阳水面',(267,-143,57),(-62,-14,0),29)
    camera('32 · 中轴向西',(544,100,87),(0,27,7),39)
    camera('33 · 过湖望图书馆',(309,-152,25),(235,5,11),46)
    camera('34 · 西岸水面望食堂',(-105,-105,2.38),(-136,-31.5,8.84),28)
    camera('35 · 亭桥前景',(163,-151,7.8),(149.25,-75.3,3.55),34)
    camera('36 · 侧逆光的午后',(312,-203,112),(-18,-13,13),38)
    camera('37 · 水上图书馆东立面',(449,75.3,15.6),(244,40.,12.2),46)
    camera('38 · 晚自习后',(8.7,-175,6.35),(0,-24.5,5.35),34)
    camera('39 · 亭檐与白桥',(161.43,-96.92,3.75),(149.3,-75.6,3.61),57)
    camera('40 · 步道归途',(114.87,-112.68,1.4),(145.3,-84.5,1.7),41)
    camera('41 · 湖上东望',(-12,-143,11.9),(146,-81,2.3),51)
    for o in s.objects:
        if o.type!='CAMERA':continue
        if o.name[:2] in ('28','29','39'):
            d=o.data.dof;d.use_dof=True;d.aperture_fstop=4.
            d.focus_distance={'28':8.,'29':6.6,'39':24.9}[o.name[:2]]
    for scr in bpy.data.screens:
        for area in scr.areas:
            if area.type=='VIEW_3D':
                sp=area.spaces.active;sp.clip_end=9000;sp.clip_start=.27;sp.overlay.show_overlays=False
                sp.shading.color_type='MATERIAL';sp.shading.light='STUDIO'
                sp.shading.show_cavity=False;sp.shading.show_object_outline=False
                sp.region_3d.view_distance=287;sp.region_3d.view_location=(0,-22,12)
                sp.region_3d.view_rotation=s.camera.rotation_euler.to_quaternion()
                sp.region_3d.view_perspective='CAMERA';sp.region_3d.view_camera_zoom=8
