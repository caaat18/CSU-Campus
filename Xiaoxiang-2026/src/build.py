import sys,os,bpy,time,random,importlib,gc,math,traceback,json
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
sys.path[:0]=[str(ROOT/'src'),str(ROOT/'work'/'geolib')]
os.chdir(ROOT)
import kit,scene,climate
start=time.time()
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
s=bpy.context.scene
sources=['kit','scene','climate','materials','surface','build','check','lamps','weather','lecture','north','landmarks','terrain','districts','context','mobility','detail','life','canteen','dorm','waterfront','grove','grove_hi','panels','verify']
def build():
    global s
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.save_version=0
    s=bpy.context.scene
    s.name='潇湘 · 玉带河'
    scene.configure()
    mods=['lecture','north','landmarks','terrain','districts','context','mobility','detail','life','canteen','dorm','waterfront','lamps','grove','weather']
    for name in mods:
        if '-'+name in args:continue
        if not (ROOT/'src'/(name+'.py')).is_file() and 'final' not in args:continue
        print('BUILD /',name,round(time.time()-start,2),flush=True)
        random.seed(1283)
        importlib.import_module(name).build()
        gc.collect()
    for cam in s.objects:
        if cam.type=='CAMERA':cam.data['画幅 高宽比']=RATIO.get(cam.name.split(' ')[0],9/16)
    s.frame_set(1)
    for path in sorted((ROOT/'docs').glob('*.md'))+[ROOT/'README.md']+[ROOT/'src'/(k+'.py') for k in sources]:
        if path.exists():
            d=bpy.data.texts.new(path.name);d.write(path.read_text(encoding='utf8'))
    s['帮助']='物体属性 → 已选中的潇湘天气 → 自定义属性。场景预设 0 手动，1 晴日，2 夕阳，3 蓝调，4 雨夜，5 雪天，6 晴夜，7 晨曦，8 日夜流转'
    bpy.context.view_layer.update()
    print('TOTAL',len(bpy.data.objects),'objects',sum(len(m.polygons) for m in bpy.data.meshes),'polys',len(kit.trees),'trees',round(time.time()-start,2),'s',flush=True)
    fname='Xiaoxiang-2026.blend' if 'final' in args else 'work/test.blend'
    s.render.filepath='//images/view_'
    if 'temp' not in args:bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/fname),compress=True,relative_remap=True)
RATIO={'06':2/3,'09':1230/1440,'12':1278/1919,'15':1278/1919,'17':2/3,'18':2/3,'19':.75,'20':.75,'21':.75,'22':16/9,'28':.75,'29':.75,'34':2/3,'35':.75}
def render(spec):
    cam,m,w,ss,path,*more=spec.split(',')
    s.camera=next(o for o in s.objects if o.type=='CAMERA' and o.name.startswith(cam+' '))
    s.world.update_tag()
    s.render.resolution_x=int(w);s.render.resolution_y=round(int(w)*RATIO.get(cam,9/16))
    if more:s.frame_set(int(more[0]))
    control=bpy.data.objects[climate.NAME]
    control[climate.HOUR]=float(more[1]) if len(more)>1 else 17.
    control[climate.ALT]=float(more[2]) if len(more)>2 else 0.
    s.view_settings.exposure=float(more[3]) if len(more)>3 else 0.
    if climate.WAVE in control:control[climate.WAVE]=float(more[4]) if len(more)>4 else 1.
    climate.setmode(s,int(m))
    s.render.filepath=str(ROOT/(path+'.png'))
    s.cycles.samples=int(ss)
    print('RENDER',spec,s.camera.name,climate.snapshot(),flush=True)
    bpy.ops.render.render(write_still=True,scene=s.name)
if 'open' not in args:build()
else:scene.gpu()
if 'test' in args:
    import check
    check.report()
for arg in args:
    if ',' in arg:render(arg)
