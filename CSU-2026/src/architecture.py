"""Meter-scale façade assemblies, masonry, cooling equipment and hoists."""
import math, bpy, random
from math import pi,sin,cos,atan2,hypot,tau
from collections import defaultdict
from kit import Batch,instances
import materials,lamps
# masonry, horizontal trim, reveal, relative glass area, bay pitch
styles={
 'stone':('wall','ivory','steel',.65,3.54), 'ivory':('ivory','white','metal',.68,3.63),
 'brick':('cs_brick','trim','#ab9f90',.55,3.24), 'red':('cs_red','stone','rail',.52,3.55),
 'modern':('trim','white','metal',.94,2.92), 'hospital':('ivory','white','steel',.78,3.62),
 'lab':('marble','trim','steel',.74,3.58),'dorm':('cs_buff','ivory','rail',.62,3.44),
 'old':('cs_weathered','trim','white',.51,3.30),'grey':('concrete','trim','metal',.67,3.50)}
def finishes():
    for k,col in [('cs_brick','995142'),('cs_red','864038'),('cs_weathered','a59881'),('cs_buff','beaa92'),('cs_net','327761')]:
        materials.PALETTE[k]=col
        mat=materials.get(k)
        nt=mat.node_tree
        b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
        link=nt.links.new
        def n(t,x,y):
            a=nt.nodes.new('ShaderNode'+t);a.location=(x,y);return a
        # World-distance courses projected onto the dominant vertical plane
        geom=n('NewGeometry',-2450,-440)
        sep=n('SeparateXYZ',-2250,-410);link(geom.outputs[0],sep.inputs[0])
        v=n('VectorMath',-2240,-650);v.operation='ABSOLUTE';link(geom.outputs[1],v.inputs[0])
        s=n('SeparateXYZ',-2040,-600);link(v.outputs[0],s.inputs[0])
        d=n('Math',-2010,-190);d.operation='MULTIPLY';link(s.outputs[0],d.inputs[0]);link(sep.outputs[1],d.inputs[1])
        e=n('Math',-1790,-390);e.operation='MULTIPLY_ADD';link(s.outputs[1],e.inputs[0]);link(sep.outputs[0],e.inputs[1]);link(d.outputs[0],e.inputs[2])
        t=n('CombineXYZ',-1600,-530);link(e.outputs[0],t.inputs[0]);link(sep.outputs[2],t.inputs[1])
        tex=n('TexBrick',-1410,-460);link(t.outputs[0],tex.inputs['Vector'])
        net=k=='cs_net'
        tile=k in ('cs_buff','cs_weathered')
        tex.offset=0 if tile or net else .5
        c=materials.c(col)
        tex.inputs[1].default_value=tuple(k*.71 for k in c[:3])+(1,)
        tex.inputs[2].default_value=tuple(k*1.18 for k in c[:3])+(1,)
        tex.inputs[3].default_value=materials.c('586658' if net else '988779')
        tex.inputs['Scale'].default_value=1
        tex.inputs['Brick Width'].default_value=1.8 if net else .56 if tile else .246
        tex.inputs['Row Height'].default_value=1.5 if net else .26 if tile else .072
        tex.inputs['Mortar Size'].default_value=.019 if net else .004
        tex.inputs['Mortar Smooth'].default_value=.008
        dirt=n('TexNoise',-1390,-965);link(geom.outputs[0],dirt.inputs[0]);dirt.inputs['Scale'].default_value=.43;dirt.inputs['Detail'].default_value=6
        mix=n('MixRGB',-1150,-540);mix.blend_type='OVERLAY';mix.inputs[0].default_value=.56
        link(tex.outputs[0],mix.inputs[1]);link(dirt.outputs[0],mix.inputs[2])
        out=b.inputs['Base Color']
        if out.is_linked:
            a=out.links[0].from_node
            if a.type=='MIX_RGB':out=a.inputs[1]
        link(mix.outputs[0],out)
        bump=n('Bump',-940,-821);link(tex.outputs['Fac'],bump.inputs['Height']);bump.inputs['Strength'].default_value=.32;bump.inputs['Distance'].default_value=.012
        link(bump.outputs[0],b.inputs['Normal'])
        if net:
            tr=n('BsdfTransparent',400,-450);tr.inputs[0].default_value=(.55,.78,.72,1)
            mo=n('MixShader',660,-200);mo.inputs[0].default_value=.24;link(b.outputs[0],mo.inputs[1]);link(tr.outputs[0],mo.inputs[2])
            link(mo.outputs[0],next(z for z in nt.nodes if z.type=='OUTPUT_MATERIAL').inputs[0])

class Local:
    def __init__(self,b,x,y,z,a):
        self.b=b;self.x=x;self.y=y;self.z=z;self.a=a;self.c=cos(a);self.s=sin(a)
    def p(self,x,y,z):return self.x+x*self.c-y*self.s,self.y+y*self.c+x*self.s,self.z+z
    def box(self,x,y,z,w,d,h,m,a=0):self.b.box(*self.p(x,y,z),w,d,h,m,self.a+a)
    def beam(self,p,q,w,h,m):self.b.beam(self.p(*p),self.p(*q),w,h,m)
    def tube(self,p,q,r,m,n=8):self.b.cyl(self.p(*p),self.p(*q),r,m,n)
    def face(self,pts,m):self.b.face([self.p(*p) for p in pts],m)
    def child(self,x,y,z,a):return Local(self.b,*self.p(x,y,z),self.a+a)

class Architect:
    def __init__(self):
        self.modules=defaultdict(list)
        self.r=random.Random(94201)
        self.blocks=[]
    def prototype(self,key):
        b=Batch(None,'立面构配件 · '+str(key))
        if key=='air':
            b.box(0,-.19,0,.86,.36,.62,'ivory')
            for x in (-.31,.31):b.box(x,-.22,-.348,.06,.46,.061,'steel')
            b.cyl((-.109,-.371,0),(-.109,-.39,0),.252,'rail',16)
            for j in range(-5,6):
                b.box(-.109,-.397,j*.044,2*math.sqrt(.065-(j*.044)**2),.017,.012,'trim')
            for x in (.19,.364):b.box(x,-.374,0,.011,.012,.55,'stone')
            b.box(.282,-.379,.136,.094,.018,.046,'#547793')
            b.cyl((.46,-.23,.06),(.52,0,.26),.034,'ivory',6)
        elif key=='plant':
            b.box(0,0,.14,2.12,1.18,.28,'stone')
            b.box(0,0,.935,1.92,1.,1.32,'steel')
            for x in (-.451,.451):
                b.cyl((x,0,1.58),(x,0,1.65),.404,'dark',12)
                for j in range(-4,5):b.box(x,j*.079,1.665,2*math.sqrt(.151-(j*.079)**2),.022,.025,'metal')
            for y in (-.503,.503):
                b.box(0,y,.96,1.79,.023,.9,'rail')
                for j in range(8):b.box(0,y*1.04,.59+.105*j,1.83,.054,.023,'steel')
        else:
            ty,g,frame,unit=key
            # Native 2.15 × 1.92. Anchored to opening centre; negative Y is outside.
            b.box(0,-.026,0,2.22,.052,1.99,'shadow')
            b.box(0,-.061,0,2.1,.038,1.87,g)
            for i in (-1,1):
                b.box(i*1.074,-.089,0,.065,.14,1.96,frame)
                b.box(0,-.092,i*.951,2.132,.135,.058,frame)
            for j in range(1,unit):b.box(2.15*(j/unit-.5),-.105,0,.045,.096,1.87,frame)
            b.box(0,-.101,.51,2.11,.11,.036,frame)
            if ty in ('dorm','hospital','old'):
                b.box(0,-.158,-1.045,2.33,.35,.112,'trim')
                b.box(0,-.315,-.525,2.203,.046,.049,'rail')
                for j in range(12):b.box((j-5.5)*.19,-.318,-.772,.024,.025,.48,'rail')
            if g in ('glass3','window2') and ty!='modern':
                b.beam((-.975,-.258,-.764),(-.975,-.16,.484),.033,.042,'metal')
                b.beam((-.975,-.258,-.764),(-.42,-.258,-.764),.033,.042,'metal')
                b.face([(-.975,-.258,-.764),(-.42,-.258,-.764),(-.42,-.16,.484),(-.975,-.16,.484)],'glass2')
        return b.finish(source=True)
    def emit(self,loc,key,x,y,z,scale=(1,1,1)):
        self.modules[key].append((loc.p(x,y,z),(0,0,loc.a),scale))
    def finish(self):
        for key,arr in self.modules.items():
            name={'air':'分体机与托架','plant':'屋面机组'}.get(key,'窗组 · '+str(key[0])+' / '+str(key[1]))
            instances('06 门窗、栏杆与设备',name+' · '+str(len(arr)),self.prototype(key),arr)
    def building(self,name,x,y,z,w,d,f,style,a,h,roof,front):
        self.blocks.append([name,x,y,z,w,d,f,style,a,h,roof])
        b=Batch('02 校舍 · 分栋可编辑',str(name));q=Local(b,x,y,z,a)
        if style=='site':
            self.site(q,w,d,f,h)
            o=b.finish()
        else:
            sty=style if style in styles else 'stone'
            wall,trim,frame,ratio,pitch=styles[sty]
            tall=f*h; hip=roof in ('tile','red');vint=sty in ('old','brick','red')
            q.box(0,0,tall*.5,w,d,tall,wall)
            q.box(0,0,.34,w+.17,d+.17,.69,'stone')
            q.box(0,0,tall-.065,w+.29,d+.29,.19,'rail')
            q.box(0,0,tall+.065,w+.46,d+.46,.18,trim)
            if hip:self.hip(q,tall,w,d,roof)
            else:self.roof(q,tall,w,d,wall,trim)
            for i,(u,v,width) in enumerate([(0,-d*.5,w),(w*.5,0,d),(0,d*.5,w),(-w*.5,0,d)]):
                loc=q.child(u,v,0,i*pi/2)
                entrance=front and i==0 and width>5.9
                m=max(1,round((width-.64)/pitch));span=(width-.69)/m
                blank=(i%2 and width<16 and w>width*1.6 and sty not in ('modern','hospital'))
                if blank:m=max(1,round(width/7.3));span=(width-.69)/m
                winw=span*ratio if not blank else min(span*.45,1.63)
                winh=h*(.55 if vint or sty=='dorm' else .81 if sty=='modern' else .63)
                n=2 if winw<2.14 else 3 if winw<3.19 else 4
                typ=sty if sty in ('dorm','hospital','old','modern') else 'other'
                reveal='white' if vint else frame
                if width>3.6:
                    for sign in (-1,1):
                        loc.tube((sign*(width*.5-.222),-.108,.23),(sign*(width*.5-.222),-.108,tall),.075,'steel' if not vint else 'stone')
                        if vint or sty=='lab':loc.box(sign*(width*.5-.46),-.063,tall*.5,.236,.126,tall,trim)
                for j in range(m+1):
                    xc=(j-.5*m)*span
                    if sty in ('modern','lab','hospital') or (j%3==0 and sty=='stone'):
                        loc.box(xc,-.115,tall*.5,.178 if sty=='modern' else .274,.23,tall,trim)
                for k in range(f):
                    if (not vint or k in (0,f-1)) and k>0:
                        loc.box(0,-.072,k*h+.019,width+.13,.145,.162 if sty!='dorm' else .244,trim)
                    for j in range(m):
                        xc=(j+.5-.5*m)*span
                        if k==0 and entrance and abs(xc)<2.25+winw*.43:continue
                        hh=(k+.508)*h
                        g=self.r.choice(('glass','glass2','glass3','mirr') if sty in ('modern','lab','hospital') else ('window','window','window2','window3','glass'))
                        self.emit(loc,(typ,g,reveal,n),xc,-.006,hh,(winw/2.22,1,winh/1.99))
                        if not blank and sty not in ('modern','hospital') and span>2.6 and h-winh>.85 and self.r.random()<(.65 if sty in ('dorm','old') else .26):
                            self.emit(loc,'air',xc+.5*winw-.344,-.03,hh-.5*winh-.55,(.87,.87,.87))
                if entrance:self.entry(loc,h,min(width*.79,5.84),trim,vint)
            o=b.finish()
        o['名称']=str(name);o['层数']=f;o['类别']=style;o['檐口标高']=z+h*f
        return z
    def entry(self,l,h,w,m,vint):
        l.box(0,-.13,h*.402,w,.29,h*.805,'stone')
        l.box(0,-.314,h*.39,w-.48,.128,h*.77,'glass3')
        for i in range(-2,3):l.box(i*(w-.48)/4,-.409,h*.39,.07,.079,h*.77,'metal')
        l.box(0,-.424,h*.63,w-.51,.085,.068,'metal')
        for i in (-1,1):
            l.box(i*.16,-.512,1.44,.048,.065,.752,'metal')
            l.box(i*(w*.5-.133),-1.467,h*.414,.284,.284,h*.81,m)
            l.box(i*(w*.5-.133),-1.467,.366,.42,.42,.73,'stone')
        for j in range(3):l.box(0,-1.2+j*.128,.052+j*.107,w+.94-j*.29,2.46-j*.256,.11,'concrete')
        l.box(0,-1.048,h*.822,w+.65,2.265,.25,m)
        l.box(0,-1.048,h*.822+.143,w+.69,2.301,.047,'tin')
        for i in (-1,1):l.box(i*w*.266,-1.051,h*.822-.137,.51,.19,.029,'glow_walk')
        lamps.fixture('入口筒灯',l.p(0,-1.526,h*.822-.26),172,lamps.WARM,.43,l.p(0,-2.4,0),103)
    def roof(self,l,z,w,d,m,t):
        r=self.r
        l.box(0,0,z+.178,w-.12,d-.12,.092,r.choice(['roof','gravel','concrete','tile']))
        for dx,dy,L,a in [(0,-d/2,w,0),(0,d/2,w,0),(-w/2,0,d,pi/2),(w/2,0,d,pi/2)]:
            l.box(dx,dy,z+.479,L,.175,.68,m,a)
            l.box(dx,dy,z+.839,L+.14,.258,.073,t,a)
        if min(w,d)<6:return
        m0=min(5.27,w*.26);m1=min(4.31,d*.43)
        cx=-w*.22;cy=d*.19
        l.box(cx,cy,z+1.49,m0,m1,2.77,m)
        l.box(cx,cy,z+2.94,m0+.48,m1+.48,.175,t)
        l.box(cx,cy-m1*.5-.015,z+1.23,1.04,.076,2.06,'rail')
        if w>13:
            for i in range(min(6,max(1,int(w/10)))):
                self.emit(l,'plant',.24*w-i*2.38,-d*.254,z+.241)
            for v in range(2):
                l.tube((-.29*w,-d*.15+v*.15,z+.456),(.29*w,-d*.15+v*.15,z+.456),.063,'steel')
        for i in range(1,math.floor(w/6)):
            l.box(-w*.5+6*i,0,z+.229,.053,d-.204,.015,'stone')
        for j in range(1,math.floor(d/6)):l.box(0,-d*.5+6*j,z+.231,w-.21,.055,.015,'stone')
    def hip(self,l,z,w,d,roof):
        if w<d:l=l.child(0,0,0,pi/2);w,d=d,w
        u=w*.5+.54;v=d*.5+.48;t=z+.37;r=min(4.67,v*.395);x=max(w*.1,u-v*.86)
        roofmat='#8b4236' if roof=='red' else '#515459'
        l.box(0,0,t-.14,u*2,v*2,.23,'dark')
        for k in range(2):
            f=l.child(0,0,0,k*pi)
            f.face([(-u,-v,t),(u,-v,t),(x,0,t+r),(-x,0,t+r)],roofmat)
            f.face([(u,-v,t),(u,v,t),(x,0,t+r)],roofmat)
            for j in (-1,1):f.tube((u,j*v,t),(x,0,t+r),.125,roofmat)
            f.tube((-u,-v,t),(u,-v,t),.114,'rail')
            for j in range(1,12):
                a=j/12;v1=-v*(1-a);u1=u*(1-a)+x*a
                f.beam((-u1,v1,t+r*a),(u1,v1,t+r*a),.08,.048,roofmat)
                f.beam((u1,v1,t+r*a),(u1,-v1,t+r*a),.08,.048,roofmat)
        l.tube((-x-.13,0,t+r),(x+.13,0,t+r),.166,roofmat,10)
    def site(self,q,w,d,f,h):
        t=f*h
        for k in range(f+1):
            q.box(0,0,k*h+.11,w,d,.22,'concrete')
            for i in range(1+int(w//6)):
                for j in (-1,1):
                    x=(w-1)*(i/max(1,int(w//6))-.5)
                    y=j*(d/2-.46)
                    if k<f:q.box(x,y,k*h+.5*h,.5,.48,h,'concrete')
                    else:
                        for l in (-1,1):q.tube((x+l*.17,y,t+.18),(x+l*.17,y,t+1.46),.026,'#773d2b',5)
        for i,(u,v,W) in enumerate([(0,-d*.5,w),(w*.5,0,d),(0,d*.5,w),(-w*.5,0,d)]):
            l=q.child(u,v,0,i*pi/2)
            l.box(0,-.68,t*.5+.66,W+1.36,.03,t+1.32,'cs_net')
            m=math.ceil((W+1.42)/1.68)
            for j in range(m+1):
                x=(W+1.42)*(j/m-.5)
                l.box(x,-.732,t*.5+.955,.052,.052,t+1.91,'steel')
            for j in range(round((t+1.5)/1.67)+1):
                l.box(0,-.736,j*1.67,W+1.5,.052,.055,'rail')
            for j in range(math.ceil(W/7)):
                x=j*7-W*.5
                for k in range(int((t+1.5)/9)):
                    l.beam((x,-.77,9*k),(min(x+7,W/2),-.77,9*k+9),.068,.065,'#c89043')
                    l.beam((x,-.77,9*k+9),(min(x+7,W/2),-.77,9*k),.068,.065,'#ae7643')
            for j in range(1,f,3):l.box(0,-.85,j*h,W+1.73,.32,.18,'#b76424')

def crane(x,y,z,h,a):
    b=Batch('03 建设中','平头塔机 · 起重臂与配重')
    q=Local(b,x,y,z,a)
    m='#e29831';n='#c47021'
    q.box(0,0,.3,4.5,4.5,.82,'concrete')
    count=max(3,int(h/2.05))
    for i in range(4):
        l=q.child(0,0,0,i*pi/2)
        l.box(.884,-.884,h*.502,.143,.143,h,m)
        for j in range(count):
            p=h*j/count;r=h*(j+1)/count
            l.box(0,-.884,p,1.8,.103,.092,n)
            t=(-1)**j*.865
            l.beam((-t,-.884,p),(t,-.884,r),.089,.081,m)
    q.box(0,0,h,3.86,3.53,.37,n)
    q.tube((0,0,h),(0,0,h+.654),1.485,'dark',16)
    q.box(1,-1.586,h+1.37,1.61,1.06,2.12,'ivory')
    q.box(1.12,-1.61,h+1.62,1.47,1.09,1.26,'glass3')
    length=min(h*1.24,52)
    for y0,z0 in [(.77,.69),(-.77,.69),(0,2.17)]:q.box(length*.5-6,y0,h+z0,length+12,.163,.163,m)
    k=int((length+12)/1.57)
    for j in range(k):
        x0=(length+12)*j/k-12; x1=(length+12)*(j+1)/k-12
        q.box(x0,0,h+.69,.103,1.59,.103,n)
        for dy in (-.77,.77):q.beam((x0 if j%2 else x1,dy,h+.69),(x1 if j%2 else x0,0,h+2.17),.085,.082,m)
    for j in range(5):q.box(j*.71-11.52,0,h+.39,.65,1.794,2.44,'concrete')
    for u in (-1.55,1.55):q.beam((u,0,h+1.13),(0,0,h+7.06),.192,.202,m)
    for u in (-10,length*.43,length*.893):q.tube((0,0,h+7),(u,0,h+2.17),.05,'rail',5)
    for v in (-.3,.3):q.tube((length*.56,v,h+.74),(length*.56,v,h*.721),.029,'dark',5)
    q.box(length*.56,0,h*.72,.57,.84,.67,n)
    q.box(0,0,h+7.19,.208,.208,.28,'glow_tail')
    b.finish()
