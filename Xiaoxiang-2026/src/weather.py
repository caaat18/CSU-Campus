"""Camera-relative tiled precipitation fields with world-space velocity. No cached simulations."""
import bpy, numpy as np
import climate
from kit import add
def particles(snow=False):
    key='snow' if snow else 'rain'
    tag='雪 · 随风飘落' if snow else '雨 · 斜向雨幕'
    nt=bpy.data.node_groups.new(tag,'GeometryNodeTree')
    rng=np.random.default_rng(777 if snow else 4091)
    count=26000 if snow else 32500
    extent=32. if snow else 29.
    points=bpy.data.meshes.new(tag+' / 风场')
    points.from_pydata(rng.uniform(-extent,extent,(count,3)).tolist(),[],[])
    def attr(name,v):
        tp='FLOAT' if v.ndim==1 else 'FLOAT_VECTOR'
        a=points.attributes.new(name=name,type=tp,domain='POINT')
        a.data.foreach_set('value' if v.ndim==1 else 'vector',v.astype('f4').ravel())
    attr('mask',rng.random(count))
    scale=rng.uniform(.55,1.65,count)
    size=scale*rng.uniform(.005,.021,count) if snow else scale*.0043
    attr('droplet',np.stack([size,size,size*.82 if snow else .106*scale],axis=1))
    vel=np.array((.53,.15,-1.27) if snow else (2.29,.772,-11.4))
    attr('velocity',np.outer(rng.uniform(.71,1.48,count),vel))
    obj=add(tag,points,climate.G);obj.hide_select=True
    for k in ('shadow','diffuse','glossy','transmission','volume_scatter'):setattr(obj,'visible_'+k,False)
    mod=obj.modifiers.new('随镜头循环 · 降水强度与时钟','NODES');mod.node_group=nt
    for k in ('INPUT','OUTPUT'):nt.interface.new_socket(name='Geometry',in_out=k,socket_type='NodeSocketGeometry')
    def nd(kind,x,y,p=None,out=0,**kwargs):
        a=nt.nodes.new(kind);a.location=(x,y)
        for k,v in kwargs.items():setattr(a,k,v)
        for k,v in (p or {}).items():
            if hasattr(v,'node'):nt.links.new(v,a.inputs[k])
            elif isinstance(v,str):climate.use(a.inputs[k],'default_value',v)
            else:a.inputs[k].default_value=v
        return a.outputs[out] if out is not None else a
    def v(op,x,y,a,b):
        return nd('ShaderNodeVectorMath',x,y,{0:a,1:b},operation=op)
    def get(x,y,name,typ='FLOAT_VECTOR'):
        a=nd('GeometryNodeInputNamedAttribute',x,y,out=None,data_type=typ);a.inputs['Name'].default_value=name
        return a.outputs['Attribute']
    cam=nd('GeometryNodeInputActiveCamera',-1900,313)
    loc=nd('GeometryNodeObjectInfo',-1650,308,{0:cam},out='Location')
    pos=nd('GeometryNodeInputPosition',-1700,596)
    t=nd('GeometryNodeInputSceneTime',-1790,-240,out='Seconds')
    move=nd('ShaderNodeVectorMath',-1420,-97,{0:get(-1780,-105,'velocity'),'Scale':t},operation='SCALE')
    field=v('ADD',-1160,494,v('SUBTRACT',-1400,444,pos,loc),move)
    if snow:
        phase=nd('ShaderNodeMath',-1377,-527,{0:t,1:1.36},operation='MULTIPLY')
        offset=nd('ShaderNodeMath',-1030,-549,{0:get(-1388,-312,'mask','FLOAT'),1:173,2:phase},operation='MULTIPLY_ADD')
        sw=nd('ShaderNodeMath',-849,-550,{0:offset},operation='SINE')
        gust=nd('ShaderNodeVectorMath',-712,-310,{0:(.361,.203,.071),'Scale':sw},operation='SCALE')
        field=v('ADD',-885,294,field,gust)
    delta=nd('ShaderNodeVectorMath',-582,434,{0:field,1:(extent,)*3,2:(-extent,)*3},operation='WRAP')
    world=v('ADD',-329,371,delta,loc)
    geo=nd('NodeGroupInput',-211,929)
    setpos=nd('GeometryNodeSetPosition',65,817,{'Geometry':geo,'Position':world})
    distance=nd('ShaderNodeVectorMath',-208,221,{0:delta},out='Value',operation='LENGTH')
    outer=nd('ShaderNodeMath',72,326,{0:distance,1:3.2 if snow else 3.35},operation='GREATER_THAN')
    active=nd('ShaderNodeMath',41,533,{0:get(-238,626,'mask','FLOAT'),1:key},operation='LESS_THAN')
    sel=nd('FunctionNodeBooleanMath',293,518,{0:outer,1:active},operation='AND')
    mat=bpy.data.materials.new(tag);mat.use_nodes=True
    ma=mat.node_tree;ma.nodes.clear()
    def mn(t,x,y):
        a=ma.nodes.new('ShaderNode'+t);a.location=(x,y);return a
    em=mn('Emission',-427,111);em.inputs[0].default_value=(.833,.943,1.,1.)
    climate.use(em.inputs[1],'default_value','.98+day*1.54' if snow else '.367+day*1.2')
    tr=mn('BsdfTransparent',-431,327);mix=mn('MixShader',-77,280)
    mix.inputs[0].default_value=.528 if snow else .196
    ma.links.new(tr.outputs[0],mix.inputs[1]);ma.links.new(em.outputs[0],mix.inputs[2])
    ma.links.new(mix.outputs[0],mn('OutputMaterial',143,245).inputs[0])
    mat.cycles.emission_sampling='NONE'
    gem=nd('GeometryNodeMeshIcoSphere',140,-69,{'Subdivisions':1,'Radius':1.})
    proto=nd('GeometryNodeSetMaterial',379,5,{0:gem,'Material':mat})
    ins=nd('GeometryNodeInstanceOnPoints',701,636,{'Points':setpos,'Instance':proto,'Selection':sel,
                   'Scale':get(449,261,'droplet'),'Rotation':(.018,.08,.13) if snow else (.068,-.198,0.)})
    nd('NodeGroupOutput',991,666,{0:ins},out=None)
def build():
    particles();particles(True)
