"""Native Blender data paths only. Drivers are simple expressions, no handlers or auto-run."""
import bpy, math
from kit import add
from mathutils import Vector
G='00 天气与时间'
NAME='☀  潇湘天气  ·  在物体属性中调整'
MODE='01 场景预设'
HOUR='02 自选时刻'
RAIN='03 自选雨量'
SNOW='04 自选雪量'
CLOUD='05 自选云量'
LUM='06 全校灯光'
ALT='07 太阳方位偏移'
WAVE='08 湖面风纹'
LEVELS=[
    ('晴日',16.08,0.,0.,.12),
    ('夕阳',17.44,0.,0.,.18),
    ('蓝调',18.61,0.,0.,.18),
    ('雨夜',21.4,1.,0.,.93),
    ('雪天',11.6,0.,1.,.96),
    ('晴夜',20.5,0.,0.,.1),
    ('晨曦',7.32,0.,0.,.27)]
def expr(obj,path,formula,refs,index=-1):
    fc=obj.driver_add(path,index)
    d=fc.driver
    d.type='SCRIPTED'
    for name,(parent,prop) in refs.items():
        v=d.variables.new()
        v.name=name;v.type='SINGLE_PROP'
        t=v.targets[0]
        t.id=parent;t.data_path='["'+prop+'"]'
    d.expression=formula
    return fc
def use(obj,path,formula,idx=-1):
    import re
    names=set(re.findall(r'\b[a-z]+\b',formula))
    return expr(obj,path,formula,{k:S[k] for k in names if k in S},idx)
S={}
def ctrl():
    global main
    main=add(NAME,None,G);main.empty_display_size=.1;main.location=(0,0,29)
    # Each stage is a separate data source to keep the dependency graph acyclic.
    def prop(k,val,lo,hi,desc):
        main[k]=val
        main.id_properties_ui(k).update(min=lo,max=hi,default=val,description=desc)
    prop(MODE,1,0,8,'0 自选   1 晴日   2 夕阳   3 蓝调   4 雨夜   5 雪天   6 晴夜   7 晨曦   8 昼夜延时')
    prop(HOUR,17.0,0.,24.,'选 0 后调整，18.5 即 18 点 30 分')
    prop(RAIN,0.,0.,1.,'选 0 后调整雨线、湿地反射和水面')
    prop(SNOW,0.,0.,1.,'选 0 后调整飘雪和积雪')
    prop(CLOUD,.15,0.,1.,'选 0 后调整云量，强降水自动增云')
    prop(LUM,1.,0.,3.,'夜晚全校灯光、窗格亮度倍率，0 手动熄灯')
    prop(ALT,0.,-180.,180.,'绕竖轴附加旋转，单位为度')
    prop(WAVE,1.,0.,2.,'平静水面到明显风纹。雨滴产生的纹理单独计算')
    S['power']=(main,LUM);S['rot']=(main,ALT);S['wave']=(main,WAVE)
    def stage(name):
        q=add(name,None,G);q.empty_display_size=.02;q.hide_select=True;q.hide_viewport=False
        return q
    a=stage('· 气象参数')
    for index,key,src in [(1,'hr',HOUR),(2,'rain',RAIN),(3,'snow',SNOW),(4,'cloud',CLOUD)]:
        a[key]=.0
        vals=[row[index] for row in LEVELS]
        default='(5.0 + (frame-1)*.075)' if index==1 else '0.13' if index==4 else '0.0'
        calc='v if p==0 else '+''.join(str(n)+' if p=='+str(i)+' else ' for i,n in enumerate(vals,1))+default
        expr(a,'["'+key+'"]',calc,{'v':(main,src),'p':(main,MODE)})
        S[key]=(a,key)
    def layer(name,items):
        node=stage(name)
        for k,formula in items.items():
            node[k]=.0
            use(node,'["'+k+'"]',formula);S[k]=(node,k)
    # Equinoctial approximation for Changsha, small offset for longitude.
    layer('· 日弧与云幕',dict(phi='(hr-12.12)*pi/12',over='max(cloud,rain*.86,snow*.94)'))
    layer('· 光照分量',dict(alt='asin(.879*cos(phi))',az='atan2(-sin(phi),.477*cos(phi))+rot*pi/180'))
    layer('· 明暗交界',dict(day='min(1,max(0,(alt+.125)*5.6))',
                            gold='min(1,max(0,(.41-alt)*3.45))*min(1,max(0,(alt+.108)*7.8))*(1-over*.84)',
                            blue='max(0,1-abs(alt+.106)*6.2)',
                            direct='pow(min(1,max(0,(alt+.014)*5.1)),.66)*pow(1-pow(over,2.3),2)',
                            night='max(0,min(1,(.101-alt)*5.8))',
                            ux='sin(az)*cos(alt)',uy='-cos(az)*cos(alt)',uz='sin(alt)'))
    layer('· 夜间调光',dict(lamp='night*power',warm='gold*(1-over*.35)',haze='max(rain*.76,snow,over*.12)'))
    bpy.context.view_layer.objects.active=main
    main.select_set(True)
    for area in bpy.context.screen.areas if bpy.context.screen else ():
        if area.type=='PROPERTIES':
            area.spaces.active.context='OBJECT'
def setmode(s,number):
    c=bpy.data.objects[NAME];c[MODE]=int(number);c.update_tag()
    s.frame_set(s.frame_current);bpy.context.view_layer.update()
def snapshot():
    d={k:round(bpy.data.objects['· '+n][k],4) for n,keys in [('气象参数',('hr','rain','snow')),('光照分量',('alt','az')),('明暗交界',('day','gold','blue','direct')),('夜间调光',('lamp',))] for k in keys}
    return d
def atmosphere():
    s=bpy.context.scene
    s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
    s.view_settings.exposure=.0
    sun=bpy.data.lights.new('日照 · 太阳高度与方向','SUN')
    so=add('日照 · 太阳高度与方向',sun,G)
    so.location=(0,0,300)
    use(so,'rotation_euler','pi/2-alt',0);use(so,'rotation_euler','az',2)
    use(sun,'energy','10.03*direct')
    use(sun,'angle','.012+.058*over')
    use(sun,'color','0.885-.495*warm',1);use(sun,'color','.756-.69*warm',2)
    w=s.world=bpy.data.worlds.new('潇湘 · 日暮与云层')
    w.use_nodes=True;nt=w.node_tree;nt.nodes.clear()
    def node(kind,x,y):
        n=nt.nodes.new('ShaderNode'+kind);n.location=(x,y);return n
    def assign(sock,src):
        if hasattr(src,'node'):nt.links.new(src,sock)
        elif isinstance(src,str):use(sock,'default_value',src)
        elif isinstance(src,list):
            for i,v in enumerate(src):use(sock,'default_value',v,i)
        else:sock.default_value=src
    def nd(kind,x,y,args,op=None,out=0):
        a=node(kind,x,y)
        if op:
            if kind=='MixRGB':a.blend_type=op;a.use_clamp=False
            else:a.operation=op
        for key,v in (args.items() if isinstance(args,dict) else enumerate(args)):assign(a.inputs[key],v)
        return a.outputs[out]
    def m(op,x,y,a,b):return nd('Math',x,y,[a,b],op)
    def mix(op,x,y,f,a,b):return nd('MixRGB',x,y,[f,a,b],op)
    vec=node('TexCoord',-2070,440).outputs['Generated']
    z=nd('SeparateXYZ',-1820,470,[vec],out=2)
    axis=nd('CombineXYZ',-1990,110,['ux','uy','uz'])
    dp=nd('VectorMath',-1730,150,[vec,axis],'DOT_PRODUCT','Value')
    far=m('MAXIMUM',-1520,80,dp,0.)
    fall=m('MAXIMUM',-1530,600,z,0.)
    # Thin haze close to the horizon, deep blue at the zenith.
    atten=m('POWER',-1290,530,m('SUBTRACT',-1480,420,1.,fall),5.8)
    top=['.002+day*.089+blue*.004+over*day*.68','.004+day*.353+blue*.033+over*day*.55','.015+day*.845+blue*.146+over*day*.26']
    low=['.038+day*1.27+blue*.52+warm*1.056','.055+day*1.73+blue*.35-warm*.38','.107+day*2.28+blue*.49-warm*1.027']
    sky=mix('MIX',-1000,685,atten,top,low)
    shaft=m('POWER',-1210,152,far,7.)
    disc=m('POWER',-1080,-194,far,4800.)
    halo=m('POWER',-1050,-370,far,89.)
    glow=mix('ADD',-730,630,shaft,sky,['(day*3.4+warm*4.6+blue*1.45)*(1-over) ',
                                                     '(day*2.54+warm*1.55+blue*.56)*(1-over)',
                                                     '(day*1.62+warm*.25+blue*.22)*(1-over)'])
    h=mix('ADD',-530,600,halo,glow,['direct*7+blue*.27','direct*4+blue*.12','direct*2.1+blue*.074'])
    h=mix('ADD',-330,530,disc,h,['direct*245','direct*170','direct*84'])
    # Perspective projection of a broken layer of thin clouds.
    plane=nd('VectorMath',-1230,1020,{0:vec,'Scale':m('DIVIDE',-1470,936,1.,m('ADD',-1700,923,fall,.076))},'SCALE')
    noise=nd('TexNoise',-984,1080,{'Vector':plane,'Detail':6.,'Scale':1.85,'Roughness':.61,'Distortion':.19})
    a=node('MapRange',-712,1130);a.clamp=True;a.interpolation_type='SMOOTHERSTEP'
    for j,v in enumerate([noise,'.542-over*.30','.719-over*.25','0.0','min(1,.68+.6*over)']):assign(a.inputs[j],v)
    clouds=mix('MIX',-433,1110,noise,
           ['.015+day*.52+blue*.053+warm*.2','.02+day*.641+blue*.07','.042+day*.86+blue*.131'],
           ['.075+day*1.91+blue*.25+warm*.94','.084+day*2.15+blue*.28+warm*.41','.115+day*2.53+blue*.46'])
    result=mix('MIX',-70,783,a.outputs[0],h,clouds)
    # Keep bounce lighting independent of the photographed sun disc.
    ray=node('LightPath',-350,200)
    f=m('MAXIMUM',-42,72,ray.outputs['Is Camera Ray'],ray.outputs['Is Glossy Ray'])
    env=mix('MIX',218,350,atten,
            ['.048+day*.25+blue*.047+over*day*.68','.077+day*.446+blue*.104+over*day*.61','.169+day*.706+blue*.336+over*day*.52'],
            ['.103+day*.899+blue*.205+warm*.33','.149+day*1.03+blue*.165+warm*.05','.342+day*1.223+blue*.386-warm*.29'])
    env=mix('MIX',420,570,f,env,result)
    bg=nd('Background',660,570,[env,1.])
    output=node('OutputWorld',925,580);assign(output.inputs[0],bg)
    w.cycles.sampling_method='AUTOMATIC'
    s.use_nodes=True;t=s.node_tree;t.nodes.clear()
    bpy.context.view_layer.use_pass_mist=True
    bpy.context.view_layer.use_pass_z=True
    w.mist_settings.start=98;w.mist_settings.depth=2800;w.mist_settings.falloff='LINEAR'
    # Distant ortho plans and aerial surveys need clear ground, while retaining the far haze.
    mist=w.mist_settings.driver_add('start').driver
    var=mist.variables.new();var.name='altitude';var.type='SINGLE_PROP'
    var.targets[0].id_type='SCENE';var.targets[0].id=s
    var.targets[0].data_path='camera.location[2]'
    mist.expression='max(98,altitude*1.06-55)'
    use(w.mist_settings,'depth','2950-1870*haze')
    def post(tag,x,y):
        n=t.nodes.new('CompositorNode'+tag);n.location=(x,y);return n
    rl=post('RLayers',-860,390)
    ramp=post('ValToRGB',-580,-35)
    r=ramp.color_ramp;r.elements.remove(r.elements[-1])
    for i,(loc,v) in enumerate([(0,.0),(.055,.012),(.146,.052),(.315,.15),(.6,.352),(.866,.56),(1.,.65)]):
        e=r.elements.new(loc) if i else r.elements[0]
        e.position=loc;e.color=(v,v,v,1.)
    t.links.new(rl.outputs['Mist'],ramp.inputs[0])
    fog=post('MixRGB',-275,340);fog.name='空气透视'
    depth=post('Math',-847,-245);depth.operation='LESS_THAN';depth.inputs[1].default_value=12500.
    t.links.new(rl.outputs['Depth'],depth.inputs[0])
    factor=post('Math',-266,-68);factor.operation='MULTIPLY'
    t.links.new(depth.outputs[0],factor.inputs[0]);t.links.new(ramp.outputs[0],factor.inputs[1])
    # Depth is a single sample. Filter just the air mask to keep the skyline and glazing antialiased.
    edge=post('Blur',-63,-160);edge.filter_type='GAUSS'
    if 'Size' in edge.inputs:
        try:edge.inputs['Size'].default_value=(2.,2.)
        except (ValueError,TypeError):edge.inputs['Size'].default_value=2.
    if hasattr(edge,'size_x'):edge.size_x=2;edge.size_y=2
    t.links.new(factor.outputs[0],edge.inputs[0])
    t.links.new(edge.outputs[0],fog.inputs[0]);t.links.new(rl.outputs['Image'],fog.inputs[1])
    for i,v in enumerate(['.033+day*.836+blue*.125+warm*.73','.051+day*1.039+blue*.227+warm*.031','.092+day*1.344+blue*.46-warm*.64']):
        use(fog.inputs[2],'default_value',v,i)
    gl=post('Glare',-40,340);gl.glare_type='FOG_GLOW';gl.quality='HIGH'
    use(gl.inputs['Threshold'],'default_value','1.495-.932*night')
    use(gl.inputs['Strength'],'default_value','.125+.355*night+.118*rain')
    gl.inputs['Size'].default_value=.58
    t.links.new(fog.outputs[0],gl.inputs[0])
    sat=post('HueSat',160,340);sat.inputs['Saturation'].default_value=1.065
    t.links.new(gl.outputs[0],sat.inputs['Image'])
    out=post('Composite',396,340);t.links.new(sat.outputs[0],out.inputs['Image'])
