"""Layered PBR. Daylight window reflection and night interior use the same metric coordinates."""
import bpy
import climate
from materials import c
GL=('glass','glass2','glass3','window','window2','window3','mirr','#2e4656')
groups={}
class Graph:
    def __init__(self,name,outputs):
        self.t=bpy.data.node_groups.new(name,'ShaderNodeTree')
        for label,color in outputs:self.t.interface.new_socket(name=label,in_out='OUTPUT',socket_type='NodeSocket'+('Color' if color else 'Float'))
        self.out=self.t.nodes.new('NodeGroupOutput');self.out.location=(530,0)
        self.geo=self.node('NewGeometry',-2200,0).outputs
    def put(self,s,v):
        if hasattr(v,'node'):self.t.links.new(v,s)
        elif isinstance(v,str):climate.use(s,'default_value',v)
        else:s.default_value=v
    def node(self,kind,x,y,**props):
        n=self.t.nodes.new('ShaderNode'+kind);n.location=(x,y)
        for k,v in props.items():setattr(n,k,v)
        return n
    def op(self,kind,x,y,args,out=0,**props):
        a=self.node(kind,x,y,**props)
        for key,v in (args.items() if isinstance(args,dict) else enumerate(args)):self.put(a.inputs[key],v)
        return a.outputs[out]
    def m(self,op,x,y,a,b=None,d=None):
        return self.op('Math',x,y,[v for v in (a,b,d) if v is not None],operation=op)
    def remap(self,x,y,src,a,b,u,v):
        return self.op('MapRange',x,y,[src,a,b,u,v],clamp=True,interpolation_type='SMOOTHSTEP')
    def mix(self,x,y,t,a,b,mode='MIX'):
        return self.op('MixRGB',x,y,[t,a,b],blend_type=mode)
    def ramp(self,x,y,f,pairs):
        a=self.node('ValToRGB',x,y)
        self.put(a.inputs[0],f)
        r=a.color_ramp;r.elements.remove(r.elements[1])
        for j,(p,v) in enumerate(pairs):
            e=r.elements.new(p) if j else r.elements[0];e.position=p
            e.color=(*v,1) if isinstance(v,tuple) else (v,v,v,1.)
        return a.outputs[0]
    def send(self,*args):
        for slot,v in zip(self.out.inputs,args):self.put(slot,v)
        return self.t
def facades():
    q=Graph('窗内 · 分层灯带与开间亮暗',[('室内',True),('通电',False),('玻璃明暗',True)])
    pos=q.geo['Position']
    v=q.op('VectorMath',-1950,280,[pos,(.203,.206,1./4.2)],operation='MULTIPLY')
    v=q.op('VectorMath',-1720,330,[v,(.11,.36,-.04)],operation='ADD')
    box=q.op('VectorMath',-1490,365,[v],operation='FLOOR')
    random=q.op('TexWhiteNoise',-1260,366,[box],out='Color')
    sep=q.node('SeparateXYZ',-1010,400);q.put(sep.inputs[0],random)
    on=q.ramp(-778,580,sep.outputs[0],[(0,.004),(.23,.018),(.245,.131),(.32,.24),(.336,.66),(.552,1.35),(.82,1.95),(1.,2.38)])
    shade=q.ramp(-802,855,sep.outputs[1],[(.015,.322),(.26,.677),(.7,1.089),(.92,1.456)])
    kelvin=q.ramp(-760,265,sep.outputs[2],[(0,(.76,.88,1.)),(.155,(1.,.873,.689)),(.471,(1.,.72,.393)),(.82,(1.,.575,.24)),(1.,(1.,.369,.154))])
    z=q.op('SeparateXYZ',-1480,-110,[v],out=2)
    h=q.m('FRACT',-1280,-76,z)
    profile=q.ramp(-1060,-73,h,[(0,.165),(.286,.351),(.318,.535),(.575,.95),(.693,.86),(.712,3.85),(.734,1.12),(.81,1.136),(1.,.179)])
    # Veiling curtains, occupants and bookshelves break up the broad luminous bands.
    detail=q.op('VectorMath',-1620,-552,[pos,(1.77,1.88,.176)],operation='MULTIPLY')
    noise=q.op('TexNoise',-1310,-573,{'Vector':detail,'Scale':1.37,'Detail':2.7})
    curtains=q.remap(-1040,-438,noise,.307,.714,.546,1.22)
    nz=q.op('SeparateXYZ',-1470,-850,[q.geo['True Normal']],out=2)
    up=q.m('ABSOLUTE',-1210,-873,nz)
    vert=q.remap(-802,-820,up,0.,.81,1.,.058)
    strength=q.m('MULTIPLY',-435,-80,profile,curtains)
    lit=q.op('VectorMath',-402,387,{0:kelvin,'Scale':on},operation='SCALE')
    lit=q.op('VectorMath',-82,306,{0:lit,'Scale':strength},operation='SCALE')
    return q.send(lit,q.m('MULTIPLY',-19,-174,vert,'lamp*1.045'),shade)
def precipitation():
    q=Graph('天气 · 路面吸水、积水与雪线',[('湿润',False),('水膜',False),('覆雪',False),('树梢',False),('灯光',False)])
    p=q.geo['Position']
    n=q.op('SeparateXYZ',-1880,65,[q.geo['Normal']],out=2)
    broad=q.op('TexNoise',-1970,810,{'Vector':p,'Scale':.273,'Roughness':.666,'Detail':5.5})
    grain=q.op('TexNoise',-1980,-627,{'Vector':p,'Scale':3.71,'Roughness':.683,'Detail':3.8})
    t=q.remap(-1670,814,broad,.392,.584,.076,.664)
    up=q.remap(-1440,56,n,.089,.91,0.,1.)
    base=q.m('MULTIPLY',-1132,234,up,'rain')
    film=q.m('MULTIPLY',-528,690,base,t)
    wet=q.m('MULTIPLY',-556,261,q.remap(-1153,531,n,.03,.821,.3,1.),'rain')
    var=q.m('MULTIPLY_ADD',-1340,-351,grain,.78,q.m('MULTIPLY',-1590,-380,broad,.74))
    drift=q.m('ADD',-1090,-321,q.m('MULTIPLY',-1327,-72,n,.81),var)
    snow=q.remap(-750,-168,drift,'1.7-snow*.65','1.96-snow*.59',0.,'snow')
    leaf=q.remap(-750,-586,drift,'1.62-snow*.96','1.98-snow*.91',0.,'snow')
    return q.send(wet,film,snow,leaf,'lamp')
def adapt(k,mat):
    nt=mat.node_tree
    ns=nt.nodes
    p=next(x for x in ns if x.type=='BSDF_PRINCIPLED');out=next(x for x in ns if x.type=='OUTPUT_MATERIAL')
    def group(factory,x,y):
        if factory not in groups:groups[factory]=factory()
        n=ns.new('ShaderNodeGroup');n.node_tree=groups[factory];n.location=(x,y)
        return n.outputs
    def put(s,v):
        if hasattr(v,'node'):nt.links.new(v,s)
        elif isinstance(v,str):climate.use(s,'default_value',v)
        else:s.default_value=v
    def src(k):
        sock=p.inputs[k]
        return sock.links[0].from_socket if sock.is_linked else sock.default_value
    def node(kind,x,y,args,**kw):
        a=ns.new('ShaderNode'+kind);a.location=(x,y)
        for name,v in kw.items():setattr(a,name,v)
        for j,v in enumerate(args):put(a.inputs[j],v)
        return a.outputs[0]
    def mix(x,y,f,a,b,op='MIX'):
        return node('MixRGB',x,y,[f,a,b],blend_type=op)
    def scale(x,y,f,a):
        return node('Math',x,y,[f,a],operation='MULTIPLY')
    def param(key,v):put(p.inputs[key],v)
    em='Emission Color';power='Emission Strength'
    if k.startswith('clear_'):
        param('Metallic',.515);param('Roughness',.106);param('Coat Weight',.54);param('Coat Roughness',.116)
        glass=node('BsdfTransparent',184,212,[(.782,.885,.949,1.)])
        distance=ns.new('ShaderNodeCameraData');distance.location=(-644,529)
        lod=node('MapRange',-368,617,[distance.outputs['View Distance'],115.,289.,'.505+.329*night','.059+.742*night'],clamp=True)
        blend=node('MixShader',518,212,[lod,p.outputs[0],glass])
        put(out.inputs[0],blend);out.location=(758,178)
        return
    if k in GL or k.startswith(('pane_','city_')):
        g=group(facades,-368,448)
        param('Base Color',mix(-69,338,.75,src('Base Color'),g[2],'MULTIPLY'))
        param('Roughness',.153);param('Metallic',.43)
        param(em,g[0]);param(power,scale(-122,641,g[1],.275) if k.startswith('city_') else g[1])
        return
    if k.startswith(('glow_','lit_')):
        spec={'glow_street':((1.,.773,.502,1),48.),'glow_walk':((1.,.632,.292,1),17.),'glow_court':((.84,.929,1.,1.),38.),
              'glow_car':((.79,.89,1.,1.),46.),'glow_tail':((1.,.037,.007,1.),6.),'glow_rail':((1.,.565,.217,1.),2.21)}
        col,w=spec.get(k,((1.,.665,.327,1.),13.5 if k.startswith('glow') else 1.99))
        param(em,col);param(power,'lamp*'+str(w))
        return
    if k=='water':
        param('Roughness',mix(-76,376,group(precipitation,-480,455)[0],src('Roughness'),(.143,.143,.143,1.)))
        param('Metallic',.128)
        param(em,(.007,.042,.068,1));param(power,'night*.32')
        for v in ns:
            if v.bl_idname=='ShaderNodeVectorMath' and v.operation=='MULTIPLY' and v.inputs[1].default_value[0]<.6:
                for j in (0,1):climate.use(v.inputs[1],'default_value',['.31*(wave+.75*rain*(1-wave))','.22*(wave+.75*rain*(1-wave))'][j],j)
            elif v.type=='BUMP':
                climate.use(v.inputs['Strength'],'default_value','(.101-.061*night)*wave+.573*rain')
        return
    if k in ('auto_glass','skyglass','shadow','bark') or k.startswith('hill'):return
    # Place nodes after the base shader textures, so edits to the earlier material are preserved.
    leaf=k.startswith('leaf')
    path=k in ('asphalt','walk','paving','plaza','concrete','tile','wood','stone','gravel','bank') or k.startswith(('path_','river_granite','river_rubber','river_timber'))
    veg=k in ('meadow','forest','grass','park','greenroof','d_grass','hedge')
    w=group(precipitation,65,779)
    snow=w[3] if leaf else w[2]
    old=src('Base Color');rough=src('Roughness')
    if k in ('asphalt','river_rubber','paving','walk','plaza','concrete','stone'):
        snow=scale(302,1184,snow,.61 if k in ('asphalt','river_rubber') else .836)
    if not leaf:
        factor=scale(327,910,w[0],.54 if path else .28 if not veg else .36)
        old=mix(316,289,factor,old,(.103,.136,.163,1.),'MULTIPLY')
        rough=mix(490,-152,w[0],(rough,)*3+(1.,),(.165,.165,.165,1.) if path else (.348,.348,.348,1.))
        if path:
            rough=mix(689,-146,w[1],rough,(.022,.022,.022,1.))
            param('Coat Weight',w[1]);param('Coat Roughness',.081)
        param('Roughness',mix(901,-162,snow,rough,(.89,.89,.89,1.)))
        p.location=(1128,222);out.location=(1455,183)
    else:
        for node0 in ns:
            if node0.type in ('MIX_SHADER','BSDF_PRINCIPLED','BSDF_TRANSLUCENT','OUTPUT_MATERIAL'):node0.location.x+=637
    new=mix(659,336,snow,old,(.827,.894,.969,1.) if not leaf else (.66,.741,.846,1.))
    param('Base Color',new)
    if leaf:
        for v in ns:
            if v.type=='BSDF_TRANSLUCENT':put(v.inputs[0],new)
