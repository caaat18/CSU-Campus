"""Scene-linear shaders. Meter-scale texture coordinates keep panels and landscape in register."""
import bpy,os,math,functools
from pathlib import Path
from mathutils import Color
ROOT=Path(__file__).resolve().parent.parent
PALETTE={
 'd_zinc':'f6f5ef','d_grass':'848d38','skyglass':'78858a','meadow':'8c805b',
 'wall':'b6ae9f','ivory':'e0dacc','stone':'9c9489','trim':'d1cabe','dark':'41454a',
 'roof':'696766','metal':'b6b7b6','white':'e8e5dd','glass':'384d59','glass2':'576973','glass3':'243541',
 'asphalt':'646568','paving':'b8b2ab','grass':'81913d','concrete':'a29b90','rail':'606467',
 'shadow':'202328','steel':'919799','gravel':'8b8881','tile':'b3a59d','hedge':'475d23',
 'water':'405746','bank':'615a49','wood':'50402c','mud':'998063','park':'6d853c','forest':'455a31',
 'walk':'bca78c','plaza':'a49789','mark':'e8e2d5','yellow':'dbab53','bark':'4c4033',
 'window':'3c4850','mirr':'516873','window2':'596466','window3':'263642',
 'marble':'d4cbbb','greenroof':'8a9046','tin':'828384','brick':'ad8875',
 'hill1':'394e3c','hill2':'475947','hill3':'627466','hill4':'829280',
}
PALETTE.update(glow_street='fff0d9',glow_walk='fff3e2',glow_court='e7f6ff',glow_rail='eacfa4',
               glow_car='f5fafc',glow_tail='bc1508',auto_glass='2a3946')
cache={}
def c(s):
    s=s.strip('#')
    t=[int(s[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4) for v in t)+(1.,)
@functools.lru_cache(None)
def img(key):
    im=bpy.data.images.load(str(ROOT/'assets'/(key+'.jpg')),check_existing=True)
    im.pack()
    return im
def get(k):
    if k in cache:return cache[k]
    if not isinstance(k,str):raise ValueError(k)
    if k.startswith('leaf'):
        v=c(k[-6:]);color=(v[0]*.707,v[1]*.814,v[2]*1.49+.005,1)
    else:color=c(PALETTE.get(k,k))
    mat=bpy.data.materials.new(k)
    cache[k]=mat
    mat.diffuse_color=color
    mat.use_nodes=True
    nt=mat.node_tree
    nt.nodes.clear()
    def nd(kind,x=0,y=0):
        p=nt.nodes.new('ShaderNode'+kind);p.location=(x,y)
        return p
    o=nd('OutputMaterial',550,0)
    p=nd('BsdfPrincipled',210,0)
    link=nt.links.new
    link(p.outputs[0],o.inputs[0])
    def put(s,v):
        if hasattr(v,'node'):link(v,s)
        else:s.default_value=v
    def param(n,v):put(p.inputs[n],v)
    param('Base Color',color)
    param('Roughness',.68)
    def pos():
        if not hasattr(pos,'n'):pos.n=nd('NewGeometry',-1580,50).outputs['Position']
        return pos.n
    def noise(sc,d=4,ro=.63,y=0,animate=False):
        a=nd('TexNoise',-1130,y);put(a.inputs['Vector'],pos())
        a.inputs['Scale'].default_value=sc
        a.inputs['Detail'].default_value=d
        a.inputs['Roughness'].default_value=ro
        if animate:
            a.noise_dimensions='4D'; so=a.inputs['W']
            so.default_value=.03;so.keyframe_insert('default_value',frame=1)
            so.default_value=2.6;so.keyframe_insert('default_value',frame=241)
        return a.outputs[0]
    def ramp(v,pairs,x=-740,y=0):
        a=nd('ValToRGB',x,y);put(a.inputs[0],v)
        rr=a.color_ramp;rr.elements.remove(rr.elements[-1])
        for j,(loc,value) in enumerate(pairs):
            q=rr.elements.new(loc) if j else rr.elements[0]
            q.position=loc
            q.color=c(value) if isinstance(value,str) else tuple(value)+(1,) if isinstance(value,list) else tuple(f*value for f in color[:3])+(1.,)
        return a.outputs[0]
    def tex(key,scale,y=-370):
        mul=nd('VectorMath',-1350,y);mul.operation='SCALE';put(mul.inputs[0],pos())
        mul.inputs['Scale'].default_value=1/scale
        t=nd('TexImage',-1100,y);t.image=img(key)
        t.projection='BOX';t.projection_blend=.18
        put(t.inputs[0],mul.outputs[0])
        return t.outputs[0]
    def mix(a,b,fac,mode='MIX',x=-450,y=130):
        m=nd('MixRGB',x,y);m.blend_type=mode;put(m.inputs[0],fac)
        put(m.inputs[1],a);put(m.inputs[2],b)
        return m.outputs[0]
    def bump(v,dist,strength=.35,normal=None,x=-160,y=-430):
        a=nd('Bump',x,y);a.inputs['Distance'].default_value=dist;a.inputs['Strength'].default_value=strength
        put(a.inputs['Height'],v)
        if normal:put(a.inputs['Normal'],normal)
        param('Normal',a.outputs[0])
        return a.outputs[0]
    if k=='d_zinc':
        param('Roughness',.37);param('Metallic',.13)
        param('Base Color',ramp(noise(.29,4),[(.22,.92),(.57,.995),(.82,1.025)]))
    elif k=='skyglass':
        param('Roughness',.15);param('Metallic',.58)
        tr=nd('BsdfTransparent',210,225)
        tr.inputs[0].default_value=(.766,.84,.89,1)
        ss=nd('MixShader',500,200);put(ss.inputs[0],.69)
        put(ss.inputs[1],p.outputs[0]);put(ss.inputs[2],tr.outputs[0]);o.location=(740,220);put(o.inputs[0],ss.outputs[0])
    elif k in ('grass','park','forest','greenroof','hedge','mud','d_grass'):
        col=ramp(noise(.028,6,.71,720),[(.215,'375520'),(.411,'55752d'),(.544,'728735'),(.65,'8c8c45'),(.782,'ac9961')] if k=='grass' else [(.27,.48),(.56,1.04),(.75,1.5)],y=720)
        det=tex('field' if k!='mud' else 'grass',10 if k!='forest' else 24)
        value=ramp(det,[(.018,[.31]*3),(.125,[1.06]*3),(.28,[1.86]*3)],y=-300)
        detail=ramp(noise(.44,4,.75,330),[(.24,[.35]*3),(.6,[1.17]*3),(.8,[1.5]*3)],y=325)
        param('Base Color',mix(mix(col,detail,.67,'MULTIPLY',-440,580),value,.7,'MULTIPLY',-170,310))
        param('Specular IOR Level',.18);param('Roughness',.87)
        bump(det,.14,.48)
    elif k=='meadow':
        col=ramp(noise(.035,7,.72,710),[(.22,'4f622e'),(.43,'717039'),(.51,'87734e'),(.62,'a58a6e'),(.79,'bea384')],y=710)
        a=tex('grass',13)
        patches=ramp(a,[(.018,[.40]*3),(.125,[1.05]*3),(.34,[1.76]*3)],y=20)
        param('Base Color',mix(col,patches,.64,'MULTIPLY'))
        param('Roughness',.92)
        bump(a,.16,.41)
    elif k=='water':
        param('Base Color',ramp(noise(.008,4,.58,640),[(.18,'283f39'),(.48,'354b40'),(.83,'485237')],y=600))
        param('Roughness',ramp(noise(.078,3,.65,210),[(.12,[.03]*3),(.42,[.058]*3),(.85,[.098]*3)],y=210))
        param('IOR',1.333);param('Metallic',.019)
        # The light-catching capillary waves must survive Cycles' ray differentials at aerial distances.
        rip=nd('VectorMath',-1350,-234);rip.operation='MULTIPLY'
        put(rip.inputs[0],pos());put(rip.inputs[1],(1.62,.74,1.))
        uv=nd('TexNoise',-1120,-230);uv.noise_dimensions='4D'
        put(uv.inputs['Vector'],rip.outputs[0]);put(uv.inputs['Scale'],2.5);put(uv.inputs['Detail'],2.0)
        for f,v in [(1,0.0),(241,5.4)]:
            put(uv.inputs['W'],v);uv.inputs['W'].keyframe_insert('default_value',frame=f)
        vec=nd('VectorMath',-825,-240);vec.operation='SUBTRACT'
        put(vec.inputs[0],uv.outputs['Color']);put(vec.inputs[1],(.5,.5,.5))
        mul=nd('VectorMath',-620,-240);mul.operation='MULTIPLY'
        put(mul.inputs[0],vec.outputs[0]);put(mul.inputs[1],(.31,.22,.0))
        axis=nd('VectorMath',-430,-240);axis.operation='ADD'
        put(axis.inputs[0],mul.outputs[0]);put(axis.inputs[1],(0,0,1))
        bump(noise(.54,2,.5,-650,True),.154,.32,axis.outputs[0],-160,-200)
    elif k.startswith('leaf'):
        param('Roughness',.69);param('Specular IOR Level',.26)
        t=nd('BsdfTranslucent',235,225);put(t.inputs[0],tuple(f*1.8 for f in color[:3])+(1,))
        s=nd('MixShader',535,210);put(s.inputs[0],.24);put(s.inputs[1],p.outputs[0]);put(s.inputs[2],t.outputs[0])
        o.location=(780,250);put(o.inputs[0],s.outputs[0])
    elif k in ('glass','glass2','glass3','window','mirr','window2','window3','auto_glass'):
        param('Metallic',.41 if k!='mirr' else .58);param('Roughness',.17 if k!='glass3' else .26)
        param('IOR',1.49)
        param('Base Color',ramp(noise(.54,2,.5),[(.21,.4),(.55,1.04),(.81,1.47)]))
    elif k in ('rail','steel','tin','metal','white'):
        param('Roughness',.39 if k!='white' else .51)
        param('Metallic',.38 if k!='white' else .17)
        param('Base Color',ramp(noise(.25,4),[(.22,.69),(.55,.99),(.83,1.07)]))
    elif k.startswith('hill'):
        param('Base Color',ramp(noise(.013,6,.71),[(.24,.3),(.53,.74),(.65,1.48)]))
        param('Roughness',1.0);param('Specular IOR Level',.025)
    elif k in ('asphalt','paving','plaza','walk','concrete','stone','roof','gravel','tile','bank','wall','ivory','trim','marble','brick'):
        hard=k in ('asphalt','paving','plaza','walk','concrete','roof','gravel','tile','bank')
        a=tex('asphalt' if k in ('asphalt','gravel','bank','roof') else 'concrete',9 if hard else 5)
        b=ramp(a,[(.035,[.39,.38,.37]),(.14,[.96,.96,.97]),(.39,[1.47,1.46,1.44])],y=-280)
        d=ramp(noise(.21 if hard else .42,4,.63,290),[(.24,.49 if hard else .68),(.42,.86),(.55,.99),(.72,1.16)],y=285)
        param('Base Color',mix(d,b,.62 if hard else .31,'MULTIPLY',-280,200))
        param('Roughness',.71 if hard else .61)
        bump(a,.034 if hard else .014)
    import climate
    if climate.S:
        from surface import adapt
        adapt(k,mat)
    return mat
