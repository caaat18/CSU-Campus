"""South-west residence works. West-up aerial from CSU Capital Construction,
and supplementary ground-level reference 10. All dimensions in metres.
Individual progress, construction plant and foundations are interpretations.
"""
import random
from math import sin, cos, pi, tau, hypot, atan2, exp
import bpy
import shapely as sh
import kit, materials
from kit import Batch
import terrain as t

G='16 潇湘学生宿舍 · 一二期在建'
Z=3.28                 # podium datum at the east basement mouth
H=3.51                 # nominal storey pitch
R=random.Random(261127)
U=R.uniform
AMBER='#eb9d29'
RED='#bf4723'
RUST='#88513b'
PIPE='#978d76'
MATS=['dorm_mesh'+str(i) for i in range(4)]
TARPS=['防尘布 · 青绿','防尘布 · 褪色绿','防尘布 · 深绿']
GRIT='基坑 · 红壤与石屑'
# West is away from the camera in the university's rendering. Three south
# blocks, three along the west, two pairs framing the skybridges, one east.
# Index is a model identifier, not a surveyed building number.
BARS=[
 (-554,-123,55.6,17.2,6),(-493,-123,55.6,17.2,7),(-430,-123,55.6,17.2,7),
 (-568,-82,54,17,6),(-579,-43,55.8,17.5,7),(-583,-3.6,56.4,17.6,6),
 (-507,-4,55.2,17.2,6),(-507,-45,55.2,17.2,7),
 (-438,-4,55.2,17.2,7),(-438,-45,55.2,17.2,6),(-441,-85,54.2,17,6)]
LOT=[(-630,7.8),(-625,-24),(-612,-64),(-584.45,-135.3),(-566,-143.1),
     (-442,-145.1),(-390,-129),(-385.1,-113),(-385.1,7.8)]

def fabrics():
    """Single-sided net skins with density variation, translucent open weave,
    and real shadow rays to the slabs behind. No image plates in the shader."""
    def node(kind,x,y):
        p=nt.nodes.new('ShaderNode'+kind)
        p.location=(x,y)
        return p
    def connect(p,q): nt.links.new(p,q)
    for key,tint in zip(MATS,['#387c5e','#408362','#437e66','#317155']):
        if key in materials.cache: continue
        mat=bpy.data.materials.new('密目网 / '+key)
        materials.cache[key]=mat
        mat.diffuse_color=materials.c(tint)
        mat.use_nodes=True
        nt=mat.node_tree
        nt.nodes.clear()
        co=node('NewGeometry',-1150,200).outputs['Position']
        noise=node('TexNoise',-945,200)
        noise.inputs['Scale'].default_value=.8
        noise.inputs['Detail'].default_value=4.7
        noise.inputs['Roughness'].default_value=.74
        connect(co,noise.inputs['Vector'])
        shade=node('ValToRGB',-682,220)
        for el,pos,mul in zip(shade.color_ramp.elements,[.21,.78],[.58,1.40]):
            el.position=pos
            el.color=tuple(k*mul for k in materials.c(tint)[:3])+(1.,)
        connect(noise.outputs['Fac'],shade.inputs[0])
        diffuse=node('BsdfPrincipled',-185,275)
        diffuse.inputs['Roughness'].default_value=.84
        diffuse.inputs['Sheen Weight'].default_value=.19
        connect(shade.outputs[0],diffuse.inputs['Base Color'])
        # Fine weave bump in world coordinates. A separate set of rods catches
        # grazing highlights even when the fabric has become sub-pixel.
        high=node('TexNoise',-935,-145)
        high.inputs['Scale'].default_value=71.
        high.inputs['Detail'].default_value=1.
        connect(co,high.inputs['Vector'])
        bump=node('Bump',-665,-174)
        bump.inputs['Strength'].default_value=.24
        bump.inputs['Distance'].default_value=.0034
        connect(high.outputs['Fac'],bump.inputs['Height'])
        connect(bump.outputs[0],diffuse.inputs['Normal'])
        transparent=node('BsdfTransparent',-156,517)
        transparent.inputs[0].default_value=(.77,.98,.85,1)
        density=node('MapRange',-431,536)
        density.inputs['To Min'].default_value=.15
        density.inputs['To Max'].default_value=.52
        connect(noise.outputs['Fac'],density.inputs['Value'])
        mix=node('MixShader',134,390)
        # A weave smaller than a pixel reads as a nearly opaque diffuse colour.
        distance=node('CameraData',-947,807).outputs['View Distance']
        fall=node('MapRange',-700,807)
        for j,val in enumerate([85.,294.,1.,.079],1):fall.inputs[j].default_value=val
        connect(distance,fall.inputs[0])
        lod=node('Math',-218,773);lod.operation='MULTIPLY'
        connect(density.outputs['Result'],lod.inputs[0])
        connect(fall.outputs[0],lod.inputs[1])
        connect(lod.outputs[0],mix.inputs[0])
        connect(diffuse.outputs[0],mix.inputs[1])
        connect(transparent.outputs[0],mix.inputs[2])
        connect(mix.outputs[0],node('OutputMaterial',376,385).inputs[0])

    # Separate ground and cloth materials preserve the climate rig when the
    # weather changes. Use a second scale to break up specular lobes on folds.
    import climate
    for key,tones in zip(TARPS+[GRIT],[
            ('1a4835','3e8069','70a17f'),('275340','4b8969','93aa75'),
            ('194638','2d7152','7f9d64'),('513825','986548','d5ac79')]):
        if key in materials.cache:continue
        soil=key==GRIT
        mat=bpy.data.materials.new(key)
        mat.diffuse_color=materials.c(tones[1]);mat.use_nodes=True
        materials.cache[key]=mat
        nt=mat.node_tree
        p=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
        p.inputs['Roughness'].default_value=.86 if soil else .59
        p.inputs['Sheen Weight'].default_value=0. if soil else .14
        tex=node('NewGeometry',-1530,123).outputs['Position']
        def freq(sc,y):
            noise=node('TexNoise',-1310,y)
            noise.inputs['Scale'].default_value=sc
            noise.inputs['Detail'].default_value=5.8 if sc<10 else 2.8
            noise.inputs['Roughness'].default_value=.734
            connect(tex,noise.inputs['Vector'])
            return noise.outputs['Fac']
        coarse=freq(.73 if soil else 1.62,389)
        fine=freq(32.2 if soil else 64.2,-123)
        fac=node('MixRGB',-998,358);fac.inputs[0].default_value=.4
        connect(coarse,fac.inputs[1]);connect(fine,fac.inputs[2])
        ramp=node('ValToRGB',-739,339)
        ramp.color_ramp.elements[0].position=.29
        ramp.color_ramp.elements[1].position=.72
        ramp.color_ramp.elements.new(.51)
        for el,v in zip(ramp.color_ramp.elements,tones):el.color=materials.c(v)
        connect(fac.outputs[0],ramp.inputs[0])
        connect(ramp.outputs[0],p.inputs['Base Color'])
        bump=node('Bump',-663,-128)
        bump.inputs['Distance'].default_value=.068 if soil else .004
        bump.inputs['Strength'].default_value=.51 if soil else .27
        connect(fine,bump.inputs['Height']);connect(bump.outputs[0],p.inputs['Normal'])
        if climate.S:
            from surface import adapt
            adapt(key,mat)

def scaffold(b,x,y,w,d,n,near):
    """Short lifts of tube, toe-boards, braces, drooping safety cloth."""
    z1=Z+n*H
    for axis in (0,1):
        L,D=(d+2.46,w) if axis else (w+2.46,d)
        bays=round(L/1.55)
        pitch=L/bays
        for sign in (-1,1):
            # Local x points screen-right on the outside of each facade.
            def p(i,v,z):
                u=i*pitch-L*.5
                dist=sign*(D*.5+v)
                return (x+dist,y+sign*u,z) if axis else (x-sign*u,y+dist,z)
            def bar(i,j,v,lo,hi,r=.046,m=PIPE):
                b.beam(p(i,v,lo),p(j,v,hi),r,r,m)
            close=near and (axis and sign==1 or not axis and (y<-110)==(sign==1))
            for i in range(bays+1):
                bar(i,i,1.27,Z-.08,z1+U(2.01,2.74),.055,R.choice([PIPE,'steel','#aa8160',PIPE]))
                if close or i%2==0: bar(i,i,.32,Z,z1+1.6,.047,'rail')
                if i%2==0:
                    for j in range(0,n+1,1 if close else 2):
                        z=Z+j*H+.055
                        b.beam(p(i,.08,z),p(i,1.47,z),.056,.049,'steel')
            for k in range(2*n+3):
                z=Z+k*H*.5 if k<=2*n else z1+(k-2*n)*.96
                bar(0,bays,1.323,z,z,.047,'#9f8d74' if k%2==0 else 'rail')
                if close and k<2*n:bar(0,bays,1.318,z+.87,z+.87,.037,'steel')
                if k%2==0 and k<=2*n:
                    b.beam(p(0,.76,z),p(bays,.76,z),1.02,.092,'#786f61')
            split=n//2
            zsplit=Z+split*H
            b.beam(p(0,1.05,zsplit),p(bays,1.05,zsplit),.86,.167,'#96512e')
            for i in range(2,bays,3):
                b.beam(p(i,.32,zsplit),p(i,1.83,zsplit),.115,.175,'#a45a2b')
            # The polygon strips are shared at their two long edges. Slight
            # displacement and a varying lap emulate tension between uprights.
            tint=(round(-x*.07+y*.16)+axis)%4
            mesh_step=3 if tint%2 else 4
            for i in range(0,bays,mesh_step):
                end=min(i+mesh_step,bays)
                hue=MATS[tint] if R.random()<.59 else R.choice(MATS)
                for j in range(n+1):
                    if j==n and R.random()<(.24 if close else .12+.16*tint):continue
                    z0=Z+j*H+.025
                    z2=z0+(H-.056 if j<n else U(.59,1.88))
                    zmid=(z0+z2)*.5
                    cloth=hue if R.random()>.38 else R.choice(MATS)
                    for col in range(i,end):
                        sag=U(.012,.083)
                        mid=col+.5
                        depth=U(1.055,1.172)
                        if close or j==n:
                            for a,h in [(col,mid),(mid,col+1)]:
                                def clothpt(idx,z,center=False):
                                    return p(idx,depth if center and idx==mid else 1.205,z-(sag if idx==mid else 0))
                                b.face([clothpt(a,z0),clothpt(h,z0),clothpt(h,zmid,1),clothpt(a,zmid,1)],cloth)
                                b.face([clothpt(a,zmid,1),clothpt(h,zmid,1),clothpt(h,z2),clothpt(a,z2)],cloth)
                        else:b.face([p(col,1.21,z0),p(col+1,1.21,z0),p(col+1,1.21,z2),p(col,1.21,z2)],cloth)
            # Alternating X braces in doubled red / white bands. Preserve a
            # readable rhythm without putting a solid grid over the glazing.
            for i in range(0,bays-3,5):
                for j in range(0,n,2):
                    h=min(i+5,bays)
                    lo=Z+j*H+.16
                    hi=min(z1+.85,lo+2*H)
                    for side,(aa,bb) in enumerate(((i,h),(h,i))):
                        v=1.363+side*.052
                        bar(aa,bb,v,lo,hi,.059,'#c3b8a1' if (i+j)%3 else '#ae8966')
                        if close:
                            for t0 in [.1,.32,.54,.76]:
                                bar(aa+(bb-aa)*t0,aa+(bb-aa)*(t0+.082),v,lo+(hi-lo)*t0,
                                    lo+(hi-lo)*(t0+.082),.064,'#a44c32')

def dorm(idx,q):
    x,y,w,d,n=q
    close=idx in (1,2,3,11)
    b=Batch(G,'宿舍组团 %02d · 梁板柱与施工层'%idx)
    top=Z+n*H
    bays=round((w-1)/7.3)
    pitch=(w-1)/bays
    for j in range(1,n+1):
        z=Z+j*H
        b.box(x,y,z-.123,w,d,.246,R.choice(['stone','wall','concrete']))
        for dy in (-d*.5+.28,-1.3,1.3,d*.5-.28):
            b.box(x,y+dy,z-.405,w-.08,.35,.402,'concrete')
    for i in range(bays+1):
        u=x-w*.5+.5+i*pitch
        for row,dy in enumerate((-d*.5+.42,-1.3,1.3,d*.5-.42)):
            v=y+dy
            b.box(u,v,Z+n*H*.5,.52,.56,n*H-.02,'concrete')
            # Half-stripped top-storey column shuttering and starter bars.
            dz=R.choice([0.,0.,.59,1.1,1.57,2.43])
            if dz:
                b.box(u,v,top+dz*.5,.57,.6,dz,R.choice(['concrete','#9c6541','#ad7850']))
                for m in range(1,round(dz/.46)):
                    b.box(u,v,top+m*.46,.63,.67,.052,'rail')
            h=dz+U(.74,1.94)
            for dx in (-.195,.195):
                for dv in (-.21,.21):
                    b.box(u+dx,v+dv,top+(h+dz)*.5,.025,.025,h-dz,RUST)
            if row in (0,3):
                for j in range(1,n+1):
                    b.box(u,y+dy*.53,Z+j*H-.421,.33,d*.46,.426,'stone')
        if i<bays:
            for sign in (-1,1):
                for k in range(1,n-1):
                    z=Z+k*H
                    b.box(u+.5*pitch,y+sign*(d*.5-1),z+.49,pitch-.51,.21,.98,'#ab815e')
                    b.box(u+.5*pitch,y+sign*4.51,z+1.61,.2,5.4,3.2,'stone')
    for sign in (-1,1):
        b.box(x+sign*w*.32,y,Z+n*H*.5,3.65,3.32,n*H,'concrete')
        if R.random()<.6:
            b.box(x+sign*w*.32,y,top+.93,3.7,3.41,1.86,'stone')
        # Each roof has two different casting fronts.
        # Separate bays at different stages: ply, shuttered cores, steel mats,
        # tying or stripped concrete. Keep the central access strip open.
        for i in range(bays):
            xx=x-.5*(w-1)+(i+.5)*pitch
            yy=y+sign*4.7
            stage=(idx*3+i//2+sign*2)%7
            if stage in (0,1):
                for j in range(11):
                    for side in (-1,1):
                        bx=xx+(j-5)*(pitch-.6)/11
                        b.box(bx,yy+1.48*side,top+.047,(pitch-.7)/11,2.93,.09,
                              R.choice(['#bc946a','#a7774c','#906940','#ad7c4e']))
            elif stage==2:
                for j in range(26):
                    b.box(xx,yy+(j-12.5)*.219,top+.039,pitch-.59,.026,.026,RUST)
                    b.box(xx+(j-12.5)*.236,yy,top+.069,.023,5.74,.023,'rail')
            elif stage==3 and idx in (2,4,5,9):
                b.box(xx,yy,top+.054,pitch-.78,4.85,.104,R.choice(TARPS))
                for v in (-1.44,1.68):
                    b.box(xx,yy+v,top+.146,pitch-.54,.117,.097,'wood',U(-.09,.09))
            elif stage>=5:
                for k in range(R.randint(1,3)):
                    px=xx+U(-1.3,1.3);py=yy+(k-1)*1.8
                    a=U(-.21,.21)
                    for j in range(R.randint(2,8)):
                        b.box(px,py,top+.057+j*.071,2.48,1.25,.065,R.choice(['#89644b','#b88555']),a+.009*j)
            if i==1 and sign==1 and idx in (1,4,6,8,10):
                for dx in (-1.23,1.23):
                    b.box(xx+dx,yy,top+.983,.175,4.59,1.96,'#b28860')
                    for ty in (-1.91,-.93,0,.93,1.91):
                        b.box(xx+dx*1.085,yy+ty,top+1.109,.125,.113,2.217,'wood')
    if idx in (1,3,5,7,10):
        # A projecting loading platform tied back to the casting deck.
        ax=x+(-.217 if idx%3 else .235)*w
        ay=y-d*.5-2.64
        zz=top-H*(1 if idx%2 else 2)
        b.box(ax,ay,zz-.154,3.41,3.24,.29,'#ae602a')
        for side in (-1,1):
            b.beam((ax+side*1.58,ay-1.48,zz+.15),(ax+side*1.61,ay+2.69,zz+H*1.71),.041,.041,'rail')
            guard(b,(ax+side*1.63,ay-1.56),(ax+side*1.63,ay+1.41),zz)
        guard(b,(ax-1.63,ay-1.56),(ax+1.63,ay-1.56),zz)
        for j in range(5):b.box(ax,ay,zz+.078+j*.08,2.32,1.21,.076,'#a47d56',.009*j)
    b.finish()
    b=Batch(G,'宿舍组团 %02d · 密目网、悬挑架与剪刀撑'%idx)
    scaffold(b,x,y,w,d,n,close)
    b.finish()

def hub():
    b=Batch(G,'公共活动室、楼间连廊与一站式服务中心')
    for x in (-510,-438):
        for z in (Z+H,Z+2*H):
            b.box(x,-24.49,z-.21,9.62,23.82,.38,'concrete')
            for sx in (-4.53,4.53):
                b.box(x+sx,-24.49,z-.46,.38,23.78,.52,'stone')
                for y in (-33,-26,-19):
                    b.box(x+sx,y,z-1.78,.4,.4,3.47,'concrete')
                b.box(x+sx,-24.49,z+.55,.051,23.82,.052,AMBER)
                b.box(x+sx,-24.49,z+1.1,.05,23.82,.05,AMBER)
                for j in range(14):
                    b.box(x+sx,-35.8+1.73*j,z+.58,.05,.05,1.16,RUST)
        for j in range(15):
            b.box(x,-35.76+1.62*j,Z+H*2+.09,8.64,.124,.179,'#ac7752')
    # The low centre occupies the middle of the plan at the bend in the walk.
    # Cast in two lifts, including the small circular outline in the CSU view.
    outline=[(-543,-89),(-530,-95),(-508,-97),(-487,-90),(-479,-75),
             (-487,-62),(-510,-63),(-532,-66),(-544,-76)]
    for j in (1,2):
        h=Z+4.5*j
        b.poly(outline,h-.32,h,'concrete')
        for p,q in zip(outline,outline[1:]+outline[:1]):
            n=max(2,round(hypot(p[0]-q[0],p[1]-q[1])/4.8))
            for i in range(n):
                x=p[0]+(q[0]-p[0])*i/n
                y=p[1]+(q[1]-p[1])*i/n
                b.box(x,y,h-2.24,.53,.55,4.48,'stone')
                b.box(x,y,h+.57,.07,.06,1.16,AMBER)
            for z in (.57,1.1):
                b.beam((*p,h+z),(*q,h+z),.07,.07,RED)
            b.beam((*p,h-.46),(*q,h-.46),.57,.6,'stone')
    for j in range(30):
        a=tau*j/30
        x=-529+6.2*cos(a)
        y=-82+6.2*sin(a)
        b.box(x,y,h+1.01,.17,1.29,2.02,'#a77d56',a)
        b.box(x,y,h+1.61,.027,.027,3.22,RUST)
    for j in range(4):
        b.box(-511,-72+j*2.25,h+.15,13.2,1.22,.3,'#a67d59')
    b.finish()

def crane(idx,x,y,h,a,length):
    """Flat-top, triangular jib matching the yellow foreground crane in 10."""
    b=Batch(G,'平头塔机 %02d · 臂架、小车和配重'%idx)
    def pt(u,v,z):return (x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z)
    def box(u,v,z,l,w,d,m):b.box(*pt(u,v,z),l,w,d,m,a)
    def line(p,q,w=.095,m=AMBER):b.beam(pt(*p),pt(*q),w,w,m)
    def rope(p,q,w=.019,m='dark'):b.cyl(pt(*p),pt(*q),w,m,6)
    box(0,0,Z+.49,4.28,4.24,.91,'concrete')
    for u in (-.85,.85):
        for v in (-.85,.85):
            box(u,v,(h+Z)*.5,.169,.165,h-Z,AMBER)
            box(u,v,Z+.97,.48,.46,.11,'rail')
    num=round((h-Z-1.46)/2.32)
    step=(h-Z-1.46)/num
    for j in range(num):
        lo=Z+.76+step*j
        hi=lo+step
        for dx in (-.85,.85):
            line((dx,-.85,lo),(dx,.85,lo))
            line((-.85,dx,lo),(.85,dx,lo))
            line((dx,-.85,lo),(dx,.85,hi),.089)
            line((.85,dx,lo),(-.85,dx,hi),.089)
        if j%3==2:box(0,0,lo,1.6,1.65,.08,'#997330')
    for u in (-.23,.23):
        line((u,.49,Z+1.),(u,.49,h-1.),.045,'steel')
    for j in range(int((h-Z-2)/.36)):
        box(0,.49,Z+1+j*.36,.49,.04,.047,'steel')
    for dz in (6.24,2.1,.68):
        z=h-dz
        box(0,0,z,3.73,3.48,.145,'#b87923')
        for s in (-1,1):
            for t0 in (.52,1.03):
                box(0,1.68*s,z+t0,3.64,.053,.05,AMBER)
                box(1.81*s,0,z+t0,.053,3.39,.05,AMBER)
            for u in (-1.8,0,1.8):box(u,1.68*s,z+.55,.045,.045,1.08,AMBER)
            box(1.09*s,-1.09,h-3.41,.18,.15,5.72,AMBER)
            box(1.09*s,1.09,h-3.41,.18,.15,5.72,AMBER)
            for j in range(4):
                z0=h-6.15+j*1.32
                line((-1.11,s*1.11,z0),(1.11,s*1.11,z0+1.33),.092)
                line((s*1.11,-1.11,z0),(s*1.11,1.11,z0+1.33),.092)
    rope((0,0,h-.72),(0,0,h+.03),1.38,'#825a32')
    box(0,0,h+.27,2.71,2.52,.58,AMBER)
    box(1.39,1.18,h+1.13,1.72,1.16,2.24,'ivory')
    box(1.46,1.22,h+1.32,1.73,1.24,1.48,'glass3')
    box(1.46,1.22,h+2.24,1.94,1.33,.15,'white')
    for i in (-.62,.0,.72):box(1.46+i,1.86,h+1.36,.064,.076,1.62,'white')
    # Rear arm / counterweight and machinery.
    box(-6.6,0,h+.2,13.32,1.98,.43,AMBER)
    for j in range(5):
        box(-12.85+j*.5,0,h-.19,.478,1.75,2.11,'concrete')
    for j in (-9.3,-6.98,-4.16):box(j,0,h+.85,1.84,1.22,.96,'#9ea753')
    for v in (-.93,.93):
        for j in range(10):box(-13.1+j*1.31,v,h+.96,.053,.06,1.2,'rail')
        for z in (.96,1.47):box(-6.78,v,h+z,12.95,.058,.042,'rail')
        line((-12.95,v,h+.61),(-1.5,v,h+1.76),.094)
    n=round(length/2.25)
    step=length/n
    def high(u):return h+2.03-.93*u/length
    for v in (-.64,.64):
        line((0,v,h),(length,v,h),.155)
        for i in range(n):
            u=i*step
            line((u,v,h),(u+step*.5,0,high(u+step*.5)),.082)
            line((u+step,v,h),(u+step*.5,0,high(u+step*.5)),.082)
            if v>0:line((u,-v,h),(u,v,h),.078)
            if i%3==0:line((u,v,h),(u+step,-v,h),.063)
    line((-1,0,high(-1)),(length,0,high(length)),.123)
    box(length,0,h+.12,.35,1.48,.38,AMBER)
    for u in (-13.,length):
        box(u,0,h+1.47,.186,.167,.224,'glow_tail')
    u=11.4 if idx<3 else 22.2
    box(u,0,h-.22,1.21,1.61,.42,'#bc7415')
    drop=6.1 if idx<3 else min(12,h-32.)
    for sign in (-1,1):
        rope((u+sign*.43,.05,h-.32),(u+sign*.15,.05,h-drop),.018)
        rope((u+sign*.43,.05,h-.24),(u+sign*.15,.05,h-drop),.01,'steel')
    box(u,0,h-drop-.24,.75,.4,.61,AMBER)
    for j in (-1,0,1):box(u+.212*j,0,h-drop-.23,.082,.418,.569,'dark')
    for j in range(8):
        def hp(k):
            a=pi*.5+k*.635
            return (u+.236*cos(a),0,h-drop-.77+.264*sin(a))
        line(hp(j),hp(j+1),.082,'#613f2e')
    b.finish()

def digger(x,y,z):
    b=Batch(G,'东侧基坑 · 履带挖掘机和液压缸')
    def pt(u,v,h):return x-v,y-u,z+h
    def box(u,v,h,w,d,l,m):b.box(*pt(u,v,h),d,w,l,m)
    def rod(p,q,r,m='steel'):b.cyl(pt(*p),pt(*q),r,m,10)
    for sign in (-1,1):
        v=1.19*sign
        box(0,v,.53,3.48,.65,.95,'dark')
        for i in range(6):
            u=-1.73+i*.69
            r=.464 if i in [0,5] else .305
            rod((u,v-.33,.52),(u,v+.33,.52),r,'rail')
            rod((u,v-.35,.52),(u,v+.35,.52),r*.42,'dark')
        for i in range(19):
            for h in (.063,.987):box(-1.8+i*.20,v,h,.161,.74,.127,'shadow')
    rod((0,0,.78),(0,0,1.27),1.18,'dark')
    box(-.62,0,1.62,3.65,2.74,.8,'#cc7921')
    box(-1.6,0,2.078,1.76,2.64,.665,'#ea972f')
    box(-1.5,0,2.46,.74,1.98,.136,'rail')
    box(.3,-.79,2.66,1.58,1.25,1.74,'dark')
    box(.3,-.84,2.82,1.61,1.24,1.22,'glass2')
    box(.28,-.8,3.55,1.84,1.37,.11,'#dd8f31')
    for u in (-.47,.25,1.08):box(u,-1.47,2.81,.08,.071,1.36,'dark')
    a=(.54,.27,1.76)
    c=(2.33,.27,4.54)
    d=(5.31,.27,5.61)
    f=(6.46,.27,3.4)
    k=(6.51,.27,2.73)
    for p,q,w in [(a,c,.53),(c,d,.49),(d,f,.369),(f,k,.356)]:
        b.beam(pt(*p),pt(*q),w,w*1.3,'#e09324')
        rod((p[0],-.063,p[2]),(p[0],.62,p[2]),.17,'rail')
    for p,q in [((1.11,-.17,1.59),(2.51,-.17,4.33)),((2.19,.23,4.98),(5.47,.24,6.01)),((5.83,.26,5.5),(6.92,.27,3.18))]:
        mid=tuple((a+b)*.5 for a,b in zip(p,q))
        rod(p,mid,.128,'#8d642c')
        rod(mid,q,.072,'metal')
    b.beam(pt(*k),pt(6.06,.27,2.1),1.3,.83,'#674832')
    box(5.83,.27,1.87,1.58,1.3,.22,'#754e37')
    for i in range(5):box(4.96,-.27+i*.26,1.81,.36,.147,.11,'rail')
    b.finish()

def heap(b,x,y,rx,ry,h,z,mat):
    # Shared vertices let fabric sag softly between creases. The angular
    # ridges drift sideways along the slope like creases in a draped cover.
    sewn=mat in TARPS
    n,levels=(128,26) if sewn else (70,18)
    phase=U(0,tau)
    folds=[(U(0,tau),U(.042,.128),U(.025,.11),U(-.18,.18)) for j in range(24)]
    verts=[];faces=[]
    tx=U(-.14,.12);ty=U(-.16,.09)
    for k in range(levels):
        u=k/levels
        rad=1.-u
        for j in range(n):
            a=tau*j/n
            r=rad*(1+.089*sin(3*a+phase)+.059*sin(7*a-.42+u)+.023*sin(13*a+phase-u))
            ripple=sin(4*a+phase+u*2)*.105+cos(8*a-3*u)*.063+sin(12*a+6*u+phase)*.051
            ridge=sum(m*exp(-((a-c+u*s+pi)%tau-pi)**2/(w*w)) for c,w,m,s in folds) if sewn else 0
            crest=h*(1-rad**1.79)
            hh=crest+(h*ripple+ridge*1.84)*sin(u*pi)**.77+U(-1.,1.)*rad*(.014 if sewn else .085)
            if not k:hh=-.113
            verts.append((x+rx*(cos(a)*r+tx*u),y+ry*(sin(a)*r+ty*u),z+hh))
            if k:
                a0=k*n+j;a1=k*n+(j+1)%n
                faces.append((a0-n,a1-n,a1,a0))
    verts.append((x+rx*tx,y+ry*ty,z+h))
    for j in range(n):faces.append(((levels-1)*n+j,(levels-1)*n+(j+1)%n,levels*n))
    b.verts(verts,faces,mat)

def east_floor(x,y):
    """Ridged fill across the wheel path. The coarser bumps die in the ruts."""
    path=y+101.5-.88*sin((x+401)*.25)
    rut=exp(-((abs(path)-.81)/.27)**2)
    v=.58*sin(1.86*x+.37*y)*sin(2.15*y)+.28*cos(6.4*x-1.7*y)+.18*sin(12.8*y+4.7*x)
    crown=.098*exp(-((y+107.)/2.)**2)
    return .173+crown+.054*v*(1.-.77*rut)-.052*exp(-((abs(path)-.81)/.31)**2)+.007*rut*cos(x*34.)

def surface_details():
    """Excavated aprons, paired tracks, broken stone, cable and cut timber."""
    b=Batch(G,'东基坑 · 车辙、碎石与临时堆土')
    nx,ny=133,132
    verts=[];faces=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=-402.27+16.93*i/nx
            y=-113.85+19.81*j/ny
            if 0<i<nx and 0<j<ny:
                x+=U(-.04,.04);y+=U(-.04,.04)
            edge=min(i,nx-i,j,ny-j)
            z=east_floor(x,y) if edge else .076
            verts.append((x,y,z))
            if i and j:
                v=j*(nx+1)+i
                faces.append((v-nx-2,v-nx-1,v,v-1))
    b.verts(verts,faces,GRIT)
    # True sloping perimeters follow the offset of the site's southern hoarding.
    for p,q,v0,v1 in [((-410,-95),(-406,-58),(6.8,0),(7.3,0)),
                      ((-406,-58),(-403,6.8),(7.3,0),(6.74,0)),
                      ((-404,-134.4),(-401,-113),(5.91,.14),(6.77,0)),
                      ((-583.35,-134.4),(-404,-134.4),(5.3,-2.77),(-3.11,-1.36))]:
        N=round(hypot(q[0]-p[0],q[1]-p[1])/.61)
        vs=[];fs=[]
        for j in range(12):
            ramp=j/11
            for i in range(N+1):
                qx=i/N
                k=ramp+sin(ramp*pi)*U(-.03,.03)
                xx=p[0]+(q[0]-p[0])*qx+k*(v0[0]+(v1[0]-v0[0])*qx)
                yy=p[1]+(q[1]-p[1])*qx+k*(v0[1]+(v1[1]-v0[1])*qx)
                dx=sin(xx*.81+yy*.51)
                dz=sin(ramp*pi)*(.145*dx+.178*cos(.38*xx+1.889*yy)+U(-.087,.084))
                vs.append((xx,yy,.068+(Z-.043)*(1.-ramp)+dz))
                if i and j:
                    a=j*(N+1)+i
                    fs.append((a-N-2,a-1,a,a-N-1))
        b.verts(vs,fs,GRIT)
    for args in [(-402.7,-116.3,8.6,7.6,3.73,GRIT),(-398,-111.84,5.87,3.86,2.04,GRIT),
                 (-393.2,-108.6,4.8,3.82,1.29,GRIT),(-400.2,-97,4.8,3.4,1.42,TARPS[0]),
                 (-395,-104.7,3.35,2.42,.68,TARPS[1]),(-397.2,-115.8,5.32,4.68,2.82,TARPS[2]),
                 (-400,-73.4,5.9,13.4,2.76,GRIT),(-397,-42,6.,9.,2.09,TARPS[2]),
                 (-398.5,-109.2,3.3,2.54,2.18,GRIT),(-400,-106.6,2.4,1.55,.93,GRIT),
                 (-395,-99.3,1.66,1.09,.47,GRIT),(-397.2,-106.17,.93,.78,.71,GRIT)]:
        heap(b,*args[:-1],.101,args[-1])
    # Smaller heaps disturb the otherwise perfectly straight south embankment.
    for i in range(14):
        xx=-566+i*8.47+U(-3.45,3.45)
        heap(b,xx,-138.74+U(-1.11,1.36),U(2.69,4.77),U(1.64,2.49),U(.51,1.48),.085,GRIT if i not in (1,2,6,10,13) else TARPS[2])
    o=b.finish()
    for f in o.data.polygons:f.use_smooth=True

    b=Batch(G,'散料 · 石屑、短管、角料与电缆')
    for i in range(1320):
        xx=U(-401.79,-385.61);yy=U(-112,-94.4)
        sz=U(.023,.138) if i%5==0 else U(.009,.051)
        if -102.67<yy<-100.43:sz*=.64
        z=east_floor(xx,yy)-.095*sz
        a=U(0,tau)
        n=R.randint(5,7)
        points=[]
        for k in range(n):
            v=tau*k/n+a
            points.append((xx+sz*cos(v)*U(.67,1.29),yy+sz*sin(v)*U(.53,.91),z+U(-.04,.17)*sz))
        points.append((xx+sz*U(-.34,.41),yy+sz*U(-.27,.32),z+sz*U(.31,1.01)))
        points.append((xx,yy,z-.4*sz))
        b.verts(points,[(j,(j+1)%n,n) for j in range(n)]+[((j+1)%n,j,n+1) for j in range(n)],
                R.choice(['stone','#95735d','#bc936d','bank','#7c553d','#8e6445']))
    for i in range(33):
        x=U(-401.4,-389.6);y=R.choice([U(-100.81,-99.64),U(-104.91,-103.57)])
        a=U(-1.27,1.17);r=U(.17,.81);w=U(.042,.134);h=U(.025,.073)
        x2=x+r*cos(a);y2=y+r*sin(a)
        p=(x,y,east_floor(x,y)+h*.33);q=(x2,y2,east_floor(x2,y2)+h*.44)
        if i%3==0:b.cyl(p,q,.033,R.choice([RUST,'steel','rail']),7)
        else:b.beam(p,q,w,h,R.choice(['#ad825a','#7d532e','#a7886a']))
    for i in range(6):
        x=-400.71+i*.174
        b.cyl((x,-103.96,east_floor(x,-103.96)+.058),(x,-102.34+U(-.22,.23),.213),.061,R.choice(['rail',RUST]),9)
    for i in range(165):
        def knot(t0):
            a=t0*.166
            xx=-395.26+cos(a)*(.47+.107*cos(a*.34))+.0007*t0
            yy=-100.16+sin(a)*.37
            return (xx,yy,east_floor(xx,yy)+.022+.00016*t0)
        b.cyl(knot(i),knot(i+1),.011,'#49332c',5)
    b.finish()

def guard(b,p,q,z,skirt=RED):
    L=hypot(p[0]-q[0],p[1]-q[1])
    n=round(L/1.67)
    b.beam((*p,z+.102),(*q,z+.102),.133,.207,skirt)
    for h in (.67,1.24):b.beam((*p,z+h),(*q,z+h),.047,.049,RED)
    for i in range(n+1):
        x=p[0]+(q[0]-p[0])*i/n
        y=p[1]+(q[1]-p[1])*i/n
        b.box(x,y,z+.68,.069,.069,1.38,AMBER)
        b.box(x,y,z+.94,.071,.071,.29,'#e4ddc6')

def podium():
    b=Batch(G,'后湖路一侧 · 地下层顶板、裸土放坡及临边栏杆')
    # Raise the slab rather than cutting through the existing site mesh. The
    # east apron descends in front of a free-standing row of basement columns.
    podium=[(-617,6.8),(-607,-56),(-598,-93),(-583.35,-134.4),
             (-404,-134.4),(-401,-113),(-420,-113),(-420,-95),
             (-410,-95),(-406,-58),(-403,6.8)]
    b.poly(podium,.066,Z,'concrete')
    b.poly(podium,Z-.09,Z+.012,'gravel')
    # A cantilever over two open underground bays, visible behind tube shores.
    b.box(-411.12,-104,Z-.155,18.04,17.98,.319,'concrete')
    b.box(-412.91,-104,1.56,.56,17.98,3.11,'#605c54')
    for y in (-112.77,-105.28,-102.41,-95.32):
        b.box(-402.42,y,1.569,.57,.57,3.14,'concrete')
        b.box(-409.28,y,1.54,.63,.58,3.08,'stone')
        b.box(-407.45,y,2.81,10.36,.52,.54,'stone')
    b.box(-402.57,-103.85,1.534,.55,2.4,3.12,'stone')
    for j in range(3):
        x=-402.92-j*2.03
        for i in range(28):
            y=-112.35+i*.631
            if -105.5<y<-102.31: continue
            b.cyl((x,y,.11),(x,y,Z-.22),.032,'steel',6)
            if i%4==0 and i<26:
                b.beam((x,y,.14),(x,y+1.43,Z-.35),.054,.055,'steel')
        for h in (.33,1.42,2.61):b.box(x,-104,h,.066,17.64,.071,'steel')
    guard(b,(-402.04,-112.82),(-402.04,-95.04),Z)
    for i in range(69):
        y=-112.74+i*.25
        b.beam((-401.959,y,Z+.018),(-401.959,y+.113,Z+.183),.017,.079,'dark')
    for i in range(11):
        y=-112.06+i*.797
        for j in range(3):
            x=-403.8-j*2.81
            b.box(x,y,Z+1.36,.032,.03,2.72,'steel')
            b.box(x,y,Z+2.84,.024,.026,.4,'rail')
    for j in range(3):
        for h in (.38,1.55,2.55):b.box(-403.8-j*2.81,-108,Z+h,.04,8.4,.044,'steel')
    # Dust cloth weighted by a few battens along the near pedestrian approach.
    for y in (-95.5,-94.3):
        for i in range(4):
            x=-390.93-i*2.38
            b.box(x,y,1.1,.068,.068,2.13,PIPE)
            if i==0:continue
            dz=U(1.48,1.73)
            for h in (.5,1.73):b.box(x+1.19,y,h,2.49,.062,.068,PIPE)
            b.face([(x,y,.089),(x+2.38,y,.08),(x+2.35,y,dz),(x,y,1.69)],MATS[2])
    b.finish()
    surface_details()
    digger(-416.8,-105.77,Z+.008)

def works():
    from lamps import fixture,COOL
    b=Batch(G,'施工区 · 围挡与出入口、材料堆放和临时办公区')
    g=sh.Polygon(LOT)
    kit.trees[:]=[p for p in kit.trees if not g.buffer(1.85).contains(sh.Point(p[:2]))]
    t.surface(b,g,.091,'mud')
    # Split the long fence at the two temporary gates.
    for p,q in zip(LOT,LOT[1:]+LOT[:1]):
        n=round(hypot(p[0]-q[0],p[1]-q[1])/3.12)
        dx,dy=(q[0]-p[0])/n,(q[1]-p[1])/n
        for i in range(n):
            x,y=p[0]+i*dx,p[1]+i*dy
            if (x>-386 and -109<y<-97) or (y>7 and -559<x<-547):continue
            b.beam((x,y,1.28),(x+dx,y+dy,1.28),.097,2.45,R.choice(['#c5cfcf','#c9d4d3','#ced6db']))
            for z in (.27,2.5):b.beam((x,y,z),(x+dx,y+dy,z),.131,.15,'#437692')
            b.box(x,y,1.29,.173,.17,2.53,'steel')
    for i in range(7):
        x=-392.4
        y=-79+10.34*i
        b.box(x,y,1.73,5.91,10.24,3.31,'ivory')
        b.box(x,y,3.46,6.08,10.31,.18,'#5d91a4')
        for k in range(8):
            b.box(x-2.8+.781*k,y,3.6,.066,10.18,.11,'#7297a8')
        for k in (-1,1):
            b.box(x+2.97*k,y,1.3,.093,1.07,2.47,'#477291')
            for dy in (-3,3):b.box(x+2.97*k,y+dy,1.68,.096,1.64,1.4,'glass')
    # Slab stock, rebar bundles, timber packs, binding straps.
    for x,y in [(-490,-24),(-457,-25),(-510,-103),(-544,-96),(-567,-64),
                (-549,-23),(-425,-66),(-432,-101),(-531,-107),(-476,-82)]:
        for k in range(11):
            b.box(x,y,Z+.13+k*.108,2.53,1.44,.093,R.choice(['#b68457','#936840','#aa805f']),U(-.023,.024))
        for k in range(13):
            yy=y+1.54+.066*k
            b.cyl((x-3.88,yy,Z+.16),(x+3.97+U(-.3,.13),yy,Z+.16),.033,RUST,5)
        for j in (-2,0,2):
            b.box(x+j,y+1.96,Z+.08,.135,1.17,.15,'wood')
        for j in (-.8,.8):b.box(x+j,y,Z+1.266,.059,1.49,.03,'rail')
    for x,y,z in [(-395,-92.5,.09),(-481,-102,Z),(-538,-30,Z)]:
        b.cyl((x,y,z),(x,y,z+8.36),.095,'steel',8)
        b.box(x,y,z+8.34,1.02,.55,.2,'rail')
        b.box(x,y,z+8.21,.94,.49,.06,'glow_court')
        fixture('施工场地 · 临时投光灯',(x,y,z+8.09),1020,COOL,.53,
                (x-3,y-5,z),area=.95,group=G)
    b.finish()

def build():
    R.seed(261127)
    fabrics()
    works()
    podium()
    for j,q in enumerate(BARS,1):dorm(j,q)
    hub()
    for idx,args in enumerate([(-462.3,-110.63,44.71,-1.04,45.3),
                               (-538.6,-105.43,49.45,-1.112,44.6),
                               (-571.15,-24.31,45.3,-.644,49.4),
                               (-457.4,-25.21,41.77,2.68,52.)],1):
        crane(idx,*args)
