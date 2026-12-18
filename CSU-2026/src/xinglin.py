"""Héxī · Xiangya. Registered to measured way corners and the southern and northern
landmark elevations in the reference set. Heights other than the new dorm are visual estimates."""
from xiangya import *
from math import radians
import lamps,detail
G='杏林 · 福庆楼与孝骞楼'
S='杏林 · 体育与图书馆'
C='杏林 · 校史与文化庭园'
W='cs_buff';WHITE='ivory'
def finishes():
    # Small sheltered fountain. Retain the storm and nocturnal control channels.
    import climate,materials
    nt=materials.get('water').node_tree
    for n in list(nt.nodes):
        if n.type=='BUMP':
            climate.use(n.inputs['Distance'],'default_value','.004+.123*rain')
        if n.type=='VECT_MATH' and n.operation=='ADD' and n.inputs[0].is_linked:
            uv=n.inputs[0].links[0].from_socket
            sc=nt.nodes.new('ShaderNodeVectorMath');sc.operation='SCALE';sc.location=(-550,-440)
            nt.links.new(uv,sc.inputs[0]);nt.links.new(sc.outputs[0],n.inputs[0])
            climate.use(sc.inputs['Scale'],'default_value','.023+.957*rain')
        if n.type=='BSDF_PRINCIPLED':
            for key,factor in [('Base Color',(.193,.318,.46,1)),('Roughness',(.27,.27,.27,1))]:
                inp=n.inputs[key]
                if not inp.is_linked:continue
                p=nt.nodes.new('ShaderNodeMixRGB');p.blend_type='MULTIPLY';p.inputs[0].default_value=1.
                p.inputs[2].default_value=factor;p.location=(-40,800 if key=='Base Color' else 620)
                nt.links.new(inp.links[0].from_socket,p.inputs[1]);nt.links.new(p.outputs[0],inp)
    # Fine ochre tile courses, seen in site photographs and site photographs.
    for n in materials.get(W).node_tree.nodes:
        if n.type=='TEX_BRICK':
            n.offset=.5
            for i,col in enumerate(('cda97d','e6c395','cbb89c'),1):n.inputs[i].default_value=materials.c(col)
            for key,val in [('Brick Width',.236),('Row Height',.073),('Mortar Size',.0032),('Mortar Smooth',.002)]:
                n.inputs[key].default_value=val

def mast(b,x,t,side):
    b.cyl((x,-46,.19),(x,-46,t),.088,'steel',12,.05)
    b.cyl((x,-46,t),(x,-46,t+.185),.143,'#aa8151',10,.085)
    for u in (.17,2.23):
        b.cyl((x,-46,t-u-.075),(x,-46,t-u+.075),.079,'metal',10)
    b.cyl((x+.072,-46,1),(x+.072,-46,t-.12),.009,'trim',6)
    # A 30 x 20 cloth grid. Clip the stars at every fold before projection.
    def p(u,v,offset=0):
        return (x-.097*u,-46+.131*sin(.473*u+side*1.29)+.041*sin(.823*u)+offset,t-.21-v*.105-.003*u-.00059*u*u)
    for j in range(30):
        b.face([p(j,0),p(j+1,0),p(j+1,20),p(j,20)],['white','#ce1f16','#365aad'][side+1])
    if side:return
    for X,Y,r in ((5,5,3),(10,2,1),(12,4,1),(12,7,1),(10,9,1)):
        a=-pi/2 if r==3 else atan2(5-Y,5-X)
        star=Polygon([(X+cos(a+j*pi/5)*r*(.381966 if j%2 else 1),Y+sin(a+j*pi/5)*r*(.381966 if j%2 else 1)) for j in range(10)])
        for j in range(X-r,X+r):
            cut=star.intersection(sh.box(j,0,j+1,20))
            if cut.area<1e-6:continue
            for tri in sh.constrained_delaunay_triangles(cut).geoms:
                a0=list(sh.orient_polygons(tri).exterior.coords)[:3]
                b.face([p(u,v,-.006) for u,v in a0],'#ffdd38')
                b.face([p(u,v,.006) for u,v in reversed(a0)],'#ffdd38')

def entrance(c,l):
    # 实景参考图, 6037. Cross-hatched fire lane, rubber bollards and paired cycads.
    z=.082
    for j in (-1,1):
        l.box(j*5.16,-11.02,z,.129,11.82,.012,'yellow')
        l.box(0,-11.02+5.91*j,z,10.32,.128,.012,'yellow')
        for k in range(4):
            x=j*5.46;y=-5.35-k*3.67
            l.box(x,y,.105,.469,.464,.073,'dark')
            for i in range(5):
                l.b.cyl(l.p(x,y,.14+i*.124),l.p(x,y,.264+i*.124),.185-.031*i,'yellow' if i in (1,3) else '#272d2c',10,.154-.031*i)
        for k in range(-6,7):
            line=sh.LineString([(-9,-11.02-9*j+1.93*k),(9,-11.02+9*j+1.93*k)])
            g=line.intersection(sh.box(-5.16,-16.93,5.16,-5.11))
            if g.length>.05:
                a,b=list(g.coords)
                l.beam((*a,z),(*b,z),.113,.009,'yellow')
        l.box(j*5.16,-3.73,.267,1.79,3.83,.482,'marble')
        l.box(j*5.16,-3.73,.528,1.56,3.64,.043,'mud')
        l.box(j*2.79,-2.797,1.86,.51,.12,.761,'#345784')
        plaque(c,l,'出' if j>0 else '入',j*2.79,-2.882,1.862,.308,'#ebeff3')
        l.box(j*1.67,-2.686,1.97,.158,.169,3.28,'steel')
        l.box(j*2.88,-2.682,1.984,.646,.701,4.018,'ivory')
        curtain(l,j*1.17,-2.599,.31,2.21,2.772,2,1)
        l.box(j*1.17,-2.971,1.465,.059,.111,.678,'metal')
        for k in range(4):c.tree(*l.p(j*5.16,-2.44-k*.817,0)[:2],.833,'bush',.509)
        cy=l.child(j*5.16,-4.301,.508,0 if j>0 else .587)
        for k in range(18):
            cy.b.cyl(cy.p(0,0,k*.092),cy.p(0,0,(k+1)*.092),.156+.011*sin(k), '#654a34',9,.184)
        for k in range(38):
            q=cy.child(0,0,1.594,k*2.39996)
            span=1.391-.366*cos(k*.502)
            rise=1.04+.471*cos(k*.502)
            def p(t,v=0):return (span*t,v,3.32*t*(1-t)+t*rise-.886*t-abs(v)*.53)
            for i in range(8):
                t=i*.125;q.beam(p(t),p(t+.125),.024,.026,'#446332')
            for s in (-1,1):
                for i in range(19):
                    t=.09+i*.0455
                    e=.248*s*(.28+.79*sin(pi*t))
                    q.face([p(t),p(t+.043),p(t+.156,e*.71),p(t+.135,e)],('#355033','#314e2d','#28432a','#648045')[k%4])
    l.box(0,-2.797,3.516,6.39,.49,.62,'ivory')
    l.box(0,-2.731,6.05,5.51,.161,2.072,'trim')
    for k in range(11):l.box((k-5)*.493,-2.844,6.025,.039,.029,2.066,'steel')

def teaching(c,d):
    r=random.Random(418)
    # Survey polygons preserve the concave wings and the offset end stairs.
    for i in (1,3):articulated(c,'福庆楼 · '+('西' if i==1 else '东')+'翼',d['buildings'][i]['pts'],6,3.92,ratio=.613,equip=.12)
    for i,name,h,f in [(0,'孝骞楼',3.56,9),(2,'福庆楼',4.12,5)]:
        b=Batch(G,name+' · 折线弧墙和塔翼')
        ps=coords(d['buildings'][i]['pts'])
        c.footprint(ps)
        H=f*h
        b.poly(ps,0,H,W);b.poly(ps,H,H+.09,'gravel')
        for j,((x,y),(u,v)) in enumerate(zip(ps,ps[1:]+ps[:1])):
            span=hypot(x-u,y-v);a=atan2(v-y,u-x);X=(u+x)/2;Y=(v+y)/2
            L=Local(b,X,Y,0,a)
            L.box(0,0,H+.42,span+.14,.21,.851,W)
            L.box(0,-.02,H+.876,span+.29,.34,.126,'marble')
            L.box(0,-.132,H-.121,span+.13,.37,.262,'ivory')
            L.box(0,-.118,.372,span+.16,.272,.762,'stone')
            if span<2.45:continue
            # alternating recessed light and ochre piers
            if i==2 and 113<X<144 and Y>-12 or i==2 and 117<X<137 and Y<-26:continue
            n=max(1,round((span-.45)/(3.31 if i==0 else 4.45)))
            dx=(span-.42)/n
            for row in range(f):
                if row==1 or row==f-1:
                    L.box(0,-.081,row*h,span+.02,.17,.169,'ivory')
                for k in range(n):
                    x0=dx*(k+.5-n/2)
                    if not i and Y>34 and abs(L.p(x0,0,0)[0]-125.7)<(5.3 if row==0 else 2.96):continue
                    if i==2 and row==0:
                        if dx<2.83:continue
                        curtain(L,x0,-.128,.57,dx*.727,h-1.19,max(2,int(dx/1.39)),1)
                        L.box(x0,-.21,.52,dx*.801,.34,.156,'marble')
                        L.box(x0-dx/2,-.31,h*.477,.557,.737,h-.03,'ivory')
                    elif i==2:
                        if row==1:L.box(x0,-.06,h*2.48,dx*.756,.122,h*2.92,'stone')
                        for side in [-1,1]:
                            gh=1.91 if row==4 else 2.78
                            c.bld.emit(L,('other',r.choice(['glass','glass2','mirr','window2']),'metal',2),x0+side*dx*.191,-.143,(row+.52)*h,(.139*dx,1,gh/1.99))
                            if row==3:L.box(x0+side*dx*.191,-.289,(row+.886)*h,dx*.349,.454,.132,'ivory')
                    else:
                        c.bld.emit(L,('other',r.choice(('window','glass','window2','window3')),'white',3),x0,-.01,(row+.481)*h,(dx*.299,1,.927))
                        L.box(x0,-.141,(row+.79)*h,dx*.718,.284,.098,'ivory')
                        if r.random()<(.63 if X<150 else .38):c.bld.emit(L,'air',x0-.59,-.045,row*h+.467,(.85,.83,.87))
            if span>8:L.tube((-span/2+.1,-.089,0),(-span/2+.1,-.089,H),.084,'tin')
        L=Local(b,0,0,0,0)
        for u in range(3):
            for t in (-1,1):
                X=127+t*(28+u*10)
                y=(27.38 if not i else -20.3)-.0024*(X-128)**2
                c.bld.emit(L,'plant',X,y,H+.15)
                L.box(X,y+2,H+.399,8,.22,.198,'steel')
        for t in (-1,1):
            x=127+61*t;y=21.4 if not i else -34.8
            L.box(x,y,H+1.36,7.58,6.21,2.71,W)
            L.box(x,y,H+2.77,8.12,6.71,.22,'trim')
        ob=b.finish();ob['层数']=f
    b=Batch(G,'孝骞楼 · 北入口与双玻璃圆角楼梯')
    l=Local(b,125.7,43.5,0,pi)
    curtain(l,0,-.18,.5,5.68,31.23,5,9)
    for s in [-1,1]:
        L=l.child(s*25.2,1.61,0,-s*.104)
        L.box(0,.03,16.713,4.022,4.67,33.426,W)
        for i in range(8):
            a=(i-4)*pi/10;b1=a+pi/10
            x=1.94*(sin(a)+sin(b1))/2;y=-.651-1.94*(cos(a)+cos(b1))/2
            curtain(L.child(x,y,0,(a+b1)*.5),0,-.024,.65,.604,30.684,1,9)
        L.box(0,-.07,33.53,4.33,5.04,.24,'ivory')
        L.box(0,-2.36,32.43,2.41,.16,.65,'rail')
    for s in [-1,1]:
        l.box(s*4,-2.463,2.52,.61,.63,4.8,'stone')
        l.box(s*4,-.87,4.3,2.01,.91,.058,'glow_walk')
        c.light(*l.p(s*4,-2.81,3.98),270)
    curtain(l,0,-.48,0,10,4,8,1)
    l.box(0,-1.93,4.55,13,4.81,.56,'rail')
    l.box(0,-1.74,4.93,13.45,4.54,.18,'metal')
    curtain(l,0,-2.56,4.94,12.67,2.48,6,1)
    l.box(0,-2.56,7.53,13.02,.86,.257,'trim')
    for t in (-1,1):
        l.box(t*4.73,-2.87,6.21,.122,.26,2.57,'steel')
        l.box(t*5.38,-1.41,2.19,.48,2.93,4.37,'ivory')
    stair(l,0,-6.11,.021,11.2,1.76,.32,3)
    l.box(0,-2.1,.167,11.21,4.53,.334,'stone')
    c.plaza(rect(126,54.85,94,32,0),'asphalt')
    c.exclude(rect(126,57,62,39,0))
    entrance(c,l)
    plaque(c,l,'孝骞楼',0,-2.915,6.55,1.48,'#bd2a21',.091)
    plaque(c,l,'XIAO QIAN BUILDING',0,-2.917,5.57,.428,'#bd2a21')
    b.finish()
    b=Batch(G,'福庆楼 · 玻璃抱厦、梭形塔楼与桁架门廊')
    l=Local(b,128,-30,0,0)
    for i in range(16):
        a=(i-8)*.072;b1=a+.072
        x=13.87*(sin(a)+sin(b1))/2;y=11.6-13.87*(cos(a)+cos(b1))/2
        L=l.child(x,y,0,(a+b1)*.5)
        curtain(L,0,0,.132,1.016,22.44,1,6)
        for hh in (5.4,18.76,22.69):L.box(0,-.205,hh,1.062,.42,.303,'ivory')
    for t in (-1,1):
        X=128+t*20.3
        L=Local(b,X,-30.68,0,-t*.118)
        L.box(0,1.34,11.72,5.35,9.53,23.44,'trim')
        curtain(L,0,-3.54,.081,5.29,22.94,4,7)
        L.box(0,-.58,23.43,5.93,8.81,.594,'stone')
        L.box(0,-.59,24.24,6.07,9.62,.757,'white')
        L.box(0,1.25,24.746,4.16,4.28,.271,'roof')
        for k in range(6):L.box((k-2.5)*.912,-2,23.93,.145,6,.48,'metal')
        c.light(X,-35.74,1.1,480)
    # Steel roof frames for the central school name, partly screened by the atrium.
    for t in (-1,1):
        for j,glyph in enumerate('中南大学' if t<0 else '湘雅医学院'):
            x=t*10.69+(j-(1.5 if t<0 else 2))*2.39
            l.box(x,3.76,23.54,1.74,.073,.055,'rail')
            l.box(x,3.76,25.13,1.74,.073,.055,'rail')
            for s in (-1,1):
                l.box(x+.848*s,3.76,22.97,.056,.069,4.427,'rail')
                l.beam((x+.848*s,3.76,25.12),(x+.848*s,6.76,20.71),.062,.064,'rail')
            plaque(c,l,glyph,x,3.661,24.37,1.537,'#aa2920',.085)
    for k in range(5):
        l.box(0,-1.54,22.87+k*.095,15.8-k*.136,4.43-k*.131,.104,'trim')
    for t in (-1,1):
        X=128+t*20.3
        T=Local(b,X,-30.68,0,-t*.118)
        for i in range(5):
            for j in range(3):T.box(0,-3.841,.36+4.92*i+j*.179,5.34,.083,.063,'ivory')
    l.box(0,-4.63,7.463,22,8.04,.342,'ivory')
    for i in range(13):
        u=1.74*(i-6)
        if i in (2,4,8,10):
            l.tube((u,-7.55,0),(u,-7.55,6.81),.319,'ivory',16)
            l.tube((u,-7.55,5.23),(u,-7.55,5.521),.418,'trim',16)
        l.tube((u,-7.55,5.331),(u,-7.55,7.48),.108,'metal')
        l.beam((u,-8.51,5.34),(u,-2.75,7.32),.085,.079,'white')
        l.beam((u,-8.51,5.34),(u,-7.55,5.34),.102,.071,'white')
        for j in [-1,1]:l.beam((u,-8.51,5.34),(u+.871*j,-8.51,7.32),.116,.112,'white')
        if i%2==0:l.box(u,-5.7,7.24,.63,2,.069,'glow_walk')
    for i in range(3):c.light(120+i*8,-37.5,6.8,438)
    plaque(c,l,'福 庆 楼',0,-2.716,10.14,1.88,'#aa2821',.123)
    plaque(c,l,'FU QING BUILDING',0,-2.718,9.031,.412)
    l.box(0,-8.52,5.32,21.83,.15,.164,'white')
    stair(l,0,-12.5,.01,21,3.81,.94,6)
    # The reflecting pond, nozzle ring and three flag masts in the school's front view
    pond=[(128+28.3*cos(i*tau/96),-59.72+10.82*sin(i*tau/96)) for i in range(96)]
    c.lake(pond,-.175)
    c.plaza([(70,-73),(178,-73),(177,-43),(162,-31),(144,-30),(128,-32),(108,-32),(93,-34),(72,-47)],'paving')
    for j in range(2):
        ps=[(128+(21-j*9)*cos(i*tau/42),-59.72+(7-j*3.2)*sin(i*tau/42),-.102) for i in range(42)]
        for u,v in zip(ps,ps[1:]+ps[:1]):
            b.beam(u,v,.051,.051,'rail')
            b.cyl(u,(*u[:2],.049),.089,'dark',10,.048)
            b.cyl((*u[:2],-.017),(*u[:2],.032),.161,'metal',12,.093)
            b.cyl((*u[:2],.029),(*u[:2],.074),.091,'dark',12,.078)
    for s in (-1,0,1):
        t=22 if s==0 else 20
        x=128+3.46*s
        mast(b,x,t,s)
    l.box(0,-16,.47,14.91,2.42,.841,'stone')
    for j in range(2):l.box(0,-16.69+j*.67,.72+j*.27,14.98-1.1*j,1.28,1.41+j*.51,'hedge')
    for j in range(5):
        for t in (-1,1):
            c.tree(128+t*(29.1+j*3.67),-39.92-j*1.41,4.28+1.89*abs(sin(2.564*j)),'tree')
            c.tree(128+t*(27.4+j*4.37),-43.67-j*1.66,1.61,'bush')
    for s in (-1,1):
        l.box(s*13.65,-15.75,.74,12.1,2.03,1.448,'hedge')
        for k in range(9):
            c.tree(128+s*(7.62+1.32*k),-45.53,.73+.35*abs(sin(1.527*k)),'bush',1.24)
    for s in (-1,1):
        plaque(c,l,'求真求确' if s<0 else '必邃必专',s*13.65,-16.89,.93,1.13,'white')
    b.finish()
    for i in range(3):
        for t in (-1,1):
            for j in range(5):c.tree(128+t*(4.6+j*1.36),-43.47-i*.85,1.58,'bush')
    park(c,[(99,52,-.116,8),(136,52,.1,6),(78,53,-.045,6),(175,47,.137,8),(22,-67,0,13),(174,-68,0,11)])
def library(c,d):
    r=random.Random(629)
    ps=d['buildings'][5]['pts']; c.footprint(ps)
    b=Batch(S,'湘雅图书馆 · 架空天幕、阅览室与采光锥')
    L=Local(b,-63,52,0,0)
    # Return the podium around the stair well, preserving both entrance runs.
    L.box(0,27.81,1.6,91,34.24,3.22,'stone')
    for sign in (-1,1):L.box(sign*33.86,5.84,1.6,23.21,9.73,3.22,'stone')
    # Rear wall steps back where the road cuts across the north-east corner
    for i,(x,y,w,d0) in enumerate([(-15,37.08,64,23.27),(27,30,19,13),(35.23,14,17,24),(-38.84,18,15,26)]):
        top=22.91 if i==0 else 18.96
        L.box(x,y,top*.5,w,d0,top,W)
        for j in range(5):
            if j*4.06+3.5>top:break
            L.box(x,y+d0*.5+.041,3.52+j*4.06,w-.8,.178,.263,'trim')
            for k in range(int(w//3.22)):
                q=L.child(x+w/2-2.2-k*3.22,y+d0*.5,0,pi)
                c.bld.emit(q,('other','glass2','metal',2),0,-.051,j*4.06+2.14,(.88,1,1.21))
        L.box(x,y,top+.059,w+.47,d0+.5,.231,'trim')
        L.box(x,y,top+.179,w-.3,d0-.3,.053,'roof')
        if i<2:
            for k in range(5):c.bld.emit(L,'plant',x-5+2.49*k,y+1,top+.262)
    L.box(20.73,30,11.43,8.11,10.01,22.86,W)
    curtain(L,-.5,24.97,3,49,19.31,20,6)
    curtain(L,0,24.36,3.84,15.98,3.48,10,1)
    L.box(0,23.24,7.37,16.7,2.6,.21,'ivory')
    for j in range(-3,4):
        L.box(j*2.41,22.42,7.21,.64,.36,.104,'glow_walk')
    for j in [-1,1]:L.box(j*7.88,22.35,5.44,.33,.37,3.47,'ivory')
    for i in range(-5,6):L.box(i*4.39,24.66,12.36,.506,.94,19.42,'white')
    for j in range(6):L.box(0,24.63,3.5+j*3.16,46.3,1.12,.14,'trim')
    curtain(L.child(27,15.19,0,-pi/2),0,-.33,3.22,20.23,15.62,11,4)
    curtain(L.child(-31,15.19,0,pi/2),0,-.33,20/6,19.64,15.44,12,4)
    for s in (-1,1):
        X=-37.76 if s<0 else 36.09
        w=16.35
        for j in range(4):
            L.box(X,14.7,4.83+j*4.4,w+.38,23,.356,'ivory')
            for i in range(6):L.tube((X+(i-2.5)*3.13,3.89,1.92+j*4.38),(X+(i-2.5)*3.13,3.89,6.84+j*4.38),.193,'white')
        for k in range(2):
            x=X;y=8+10*k;t=18.69
            for a in range(4):
                q=L.child(x,y,t,a*pi/2)
                q.face([(-4,-4,0),(4,-4,0),(0,0,3.8)],'mirr')
                for j in range(9):q.beam((j-4,-4,0),(0,0,3.83),.069,.053,'steel')
    # The landmark frontage is an open court, not a reflecting glass rectangle.
    L.box(35.4,2.71,12.08,17.62,5.42,24.16,W)
    for i in range(6):
        L.box(30.93,-.073,2.19+3.58*i,1.76,.169,.964,'window3')
        L.box(30.93,-.16,2.19+3.58*i,.063,.059,.964,'steel')
        L.box(35.4,-.031,1.05+3.61*i,17.63,.092,.108,'#aa7148')
    for i in range(6):L.box(-45.6+i*4.71,2.36,12.04,1.04,4.33,24.08,W)
    L.box(-.74,1.86,24.22,92.59,1.79,.91,'white')
    for i in range(22):
        x=-45.51+4.25*i
        L.box(x,13.91,23.88,.254,24.61,.398,'metal')
        L.box(x,12.88,24.31,.157,23.16,.321,'white')
    for j in range(8):L.box(-.62,2.71+3.13*j,23.94,89.57,.221,.428,'white')
    for i in range(8):
        L.box(0,1.72+i*.26,24.74,90,.061,.086,'steel')
    stair(L,0,-.27,.034,21.8,10.86,3.61,23)
    L.box(0,17.53,3.44,34,13.97,.472,'paving')
    for k in (-7,-3.6,3.6,7):
        L.tube((k,-.27,1.01),(k,10.59,4.622),.048,'white')
        for i in range(9):
            y=-.27+1.3575*i;z=.067+.45125*i
            L.tube((k,y,z),(k,y,z+.96),.031,'white')
    for sign in [-1,1]:
        stair(L,sign*19,1.2,.04,5.51,11.83,3.73,23)
        for i in range(8):
            L.box(sign*13.54,1.21+i*1.34,.21*i+.068,4.46,1.34,.42*i+.126,'marble')
            L.box(sign*13.54,1.21+i*1.34,.42*i+.134,4.21,1.23,.032,'mud')
            for j in range(3):c.tree(-63+sign*(12.09+j*1.41),53.3+i*1.34,r.uniform(1.21,2.),'bush',i*.42+.15)
        c.light(-63+sign*12,72,7,466)
    L.box(35.25,-.42,1.21,17.98,1.26,2.419,'marble')
    for j in range(9):
        for k in range(3):
            L.box(35.25+(j-4)*1.984,-1.067,.448+.789*k,1.969,.076,.777,'marble' if (j+2*k)%3 else 'trim')
    for j in range(6):
        for k in range(4):
            L.box(30.93+(k-1.5)*.37,-.16,2.19+3.58*j,.038,.064,.938,'metal')
    plaque(c,L,'图书馆',38,-.102,20.59,1.77,'#323c42')
    plaque(c,L,'LIBRARY',38,-.103,19.09,.694,'#323c42')
    plaque(c,L,'中南大学湘雅图书馆',35.25,-1.116,1.45,.844,'#9e3827')
    plaque(c,L,'XiangYa Library of Central South University',35.25,-1.116,.89,.281,'#9e3827')
    b.finish()
    c.plaza(rect(-63,40.5,102,24,0),'paving')
    c.exclude(rect(-62,36,99,34,0))
    park(c,[(-107,47,0,5),(-95,32,.025,6)])
    for sign in [-1,1]:
        for j in range(3):c.tree(-63+(53.4 if sign>0 else 47.31)*sign,28.1+j*6.82,7.14+(j%2)*1.68,'tree')
    c.plaza(rect(-33,80,43,19,-.64),'concrete')
    for i in range(5):c.light(-100+18*i,51.01,1.22,302)
def athletics(c,d):
    import bpy
    c.track(-56.4,-123.58,.007,.986)
    # Drop painted lane markers onto the running surface. Keep the infield,
    # goals and floodlights at their own elevations.
    mesh=bpy.data.meshes.get('400 米跑道 · 天然草、标线与球门')
    rubber=.075+.020*.986
    if mesh is not None:
        paint={i for i,m in enumerate(mesh.materials) if m.name in ('white','mark')}
        for v in {j for f in mesh.polygons if f.material_index in paint for j in f.vertices}:
            p=mesh.vertices[v].co
            if not .099 < p.z < .144:continue
            u,vv=p.x+56.4,p.y+123.58
            x=(u*cos(.007)+vv*sin(.007))/.986
            y=(vv*cos(.007)-u*sin(.007))/.986
            if hypot(x,max(abs(y)-42.195,0))>36.34:
                p.z=rubber+(.00092 if .114<p.z<.126 or p.z>.133 else -.00047)
        mesh.update()
    for i in range(19):
        c.tree(-114.1+i*5.79,-215.06+.98*sin(i*2.367),8.22+4.37*abs(sin(i)),'tree')
    for i in range(8):
        c.tree(-129.7-i*2.39,-33.88-i*11.26,9.74+2.37*abs(sin(i)),'tree')
    for i in range(6):
        c.court(-103.26+17.52*i,-17.73,.006)
    for x in (-113.67,-4.17):
        for t in (-1,1):c.lamp(x,t*16-17.72,h=8.22)
    b=Batch(S,'田径场 · 两翼看台、主席台与护网')
    L=Local(b,-56,-122,0,0)
    for i in range(8):
        x=-105+13.07*i
        b.box(x,12,.041,12.37,21.78,.061,'#60867c')
        for s in (-1,1):
            b.box(x+4.477*s,12,.088,.067,18,.021,'white')
            b.box(x,12+9*s,.088,9,.063,.021,'white')
            b.box(x,12+3*s,.088,9,.056,.021,'white')
            b.cyl((x+4.84*s,12,.087),(x+4.84*s,12,2.42),.049,'steel',7)
        b.box(x,12,2.39,9.66,.05,.061,'white')
        for j in range(6):b.box(x,12,2.29-.157*j,9.62,.016,.017,'rail')
    c.exclude(rect(-57,12,107,23,0))
    for yy in (-34,-1.26,23.4):
        for i in range(36):
            x=-111+3.05*i
            b.box(x,yy,1.69,.079,.079,3.38,'#23453f')
        for j in range(21):b.box(-57.5,yy,.22+j*.15,107,.015,.025,'rail')
    for s in (-1,1):
        loc=L.child(s*53.96,0,0,-pi/2*s)
        c.reserve(loc.x,loc.y,135,8.3,loc.a)
        c.exclude(rect(loc.x,loc.y,16.5,143.7,0))
        loc.box(0,0,1.36,135,8.3,2.73,'stone')
        for j in range(8):
            loc.box(0,-3.86+j*.976,2.8+j*.269,135,.976,.288,'concrete')
            loc.box(0,-3.83+j*.976,2.961+j*.269,134,.651,.077,'trim')
        for j in range(38):
            u=(j-18.5)*3.49
            if j%5==1:
                loc.box(u,-4.18,1.312,1.34,.119,2.62,'#344b43')
                loc.box(u,-4.28,1.318,.055,.084,2.64,'metal')
            else:
                loc.box(u,-4.18,2.028,2.49,.129,1.036,'window3')
                for h in (-.605,0,.605):loc.box(u+h,-4.264,2.028,.043,.061,1.029,'metal')
                loc.box(u,-4.247,1.51,2.58,.172,.093,'trim')
        railing(loc,0,3.88,4.98,133,.92)
        railing(loc,0,-4.37,2.88,134,.78)
        for j in (-1,0,1):
            stair(loc,j*61.14,-6.05,0,2.94,8.66,4.74,23)
    track=Local(b,-56.4,-123.58,rubber,.007)
    track.box(-41.38*.986,-37.29,.00091,9.76*.986,.096,.00071,'mark')
    for i in range(8):
        q=c.sign(str(i+1),*track.p((-36.5-(i+.5)*1.22)*.986,-36.28,.00111),.982,0,'mark',.00009)
        q.rotation_euler=(0,0,pi+.007)
        q.data.bevel_depth=0
        q.visible_shadow=False
    # West stand canopy, a row of eight shallow barrel vaults
    for j in range(8):
        Y=-144+j*6.33
        b.box(-110.35,Y,5.58,7.17,6.18,3.7,'ivory')
        b.box(-106.73,Y,6.09,.13,5.85,2.31,'glass3')
        for j2 in range(5):
            b.box(-106.621,Y+(j2-2)*1.174,6.09,.12,.066,2.33,'white')
        b.box(-106.673,Y,6.851,.155,5.94,.073,'metal')
        for j2 in (-1,1):
            b.box(-104.14,Y+j2*1.51,8.87,.385,.394,.16,'glow_walk')
        b.box(-111.56,Y,7.964,.346,.521,1.73,'ivory')
        for i in range(12):
            def r0(k,x):return (x,Y+(k-6)*.53,8.6+1.03*sin(k*pi/12)+.063*(x+113))
            b.face([r0(i,-114),r0(i,-101),r0(i+1,-101),r0(i+1,-114)],'white')
            b.beam(r0(i,-101),r0(i+1,-101),.115,.181,'steel')
        b.beam(r0(0,-114),r0(0,-101),.17,.197,'metal')
    b.finish()
    # Sports hall east face is visible across the field
    b=Batch(S,'体育馆 · 拱梁、分跨幕墙与铝板屋面')
    x,y,w,depth,a=boxof(d['buildings'][29]['pts']);L=Local(b,x,y,0,pi/2-.011)
    c.reserve(x,y,67,39,L.a)
    L.box(0,0,8.19,64,37.51,16.38,W)
    for j in range(44):
        def roof(i,y):return ((i-22)*1.61,y,21.12-4.83*((i-22)/22)**2)
        L.face([roof(j,-20.4),roof(j+1,-20.4),roof(j+1,20.38),roof(j,20.38)],'tin')
        L.beam(roof(j,-20.4),roof(j,20.38),.112,.12,'white')
        for yy in (-20.4,20.38):
            L.beam(roof(j,yy),roof(j+1,yy),.461,.893,'metal')
            if j in range(2,42):L.face([((j-22)*1.61,yy*.92,16),((j-21)*1.61,yy*.92,16),roof(j+1,yy*.92),roof(j,yy*.92)],W)
    for j in range(8):
        X=-17.79+j*6.44;h=20.38-4.53*(X/35)**2
        curtain(L,X,-18.86,.39,5.81,h-.51,4,7)
        L.box(X-3.08,-19.1,h*.5,.456,.88,h,W)
    for j in (-1,1):
        q=L.child(j*32,0,0,j*pi/2)
        for k in range(7):
            curtain(q,(k-3)*4.87,-.074,5.06,4.25,8.49,3,3)
            q.box((k-3)*4.87,-.116,13.87,4.51,.49,.22,'stone')
            if k%2==0:curtain(q,(k-3)*4.87,-.128,.36,3.62,3.48,3,1)
    curtain(L,1.29,-19.22,.07,12.87,3.79,8,1)
    L.box(1.29,-20.54,4.07,14.44,3.42,.27,'trim')
    for j in (-1,1):
        L.box(1.29+6.79*j,-21.88,2.06,.248,.342,4.07,'white')
        c.light(*L.p(1.29+3.79*j,-21.54,3.83),317)
    plaque(c,L,'体育馆',-26,-18.927,12.89,1.95,'#464345')
    plaque(c,L,'GYMNASIUM',-26,-18.927,11.3,.733,'#464345')
    b.finish()
def health(c):
    r=random.Random(6617)
    for side,name in [(-1,'药学与生命科学大楼'),(1,'护理与公共卫生大楼')]:
        x=128+side*74.61;y=-128.1;D=81.8 if side<0 else 87.2
        b=Batch('杏林 · 科研组团',name+' · 凹廊、暖砖实墙与玻璃连桥')
        l=Local(b,x,y,0,0)
        def wing(q,w,d,f,lobby=False):
            H=f*4.18
            ground=8.09 if lobby else .05
            c.footprint([q.p(i*w/2,j*d/2,0)[:2] for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))])
            q.box(0,0,(H+ground)/2,w,d,H-ground,W)
            q.box(0,0,H+.12,w+.68,d+.68,.379,'trim')
            q.box(0,0,H+.38,w-.58,d-.58,.233,'gravel')
            for u,v,W0,a in [(0,-d/2,w,0),(0,d/2,w,pi),(-w/2,0,d,-pi/2),(w/2,0,d,pi/2)]:
                loc=q.child(u,v,0,a)
                loc.box(0,-.18,H-1.32,W0+.24,.582,.431,'marble')
                loc.box(0,-.418,H-1.53,W0+.34,.166,.148,'dark')
                loc.box(0,-.04,H+.55,W0+.15,.185,.65,W)
                if W0<16.33:
                    for k in (-1,1):loc.box(k*(W0*.5-.6),-.13,(H+ground)/2,.226,.35,H-ground,'ivory')
                    continue
                n=round((W0-2.46)/3.38);pitch=(W0-2.16)/n
                for i in range(n):
                    xx=(i+.5-n/2)*pitch
                    loc.box(xx,-.11,(H-1.82+ground)/2,1.82,.262,H-ground-2,'rail')
                    for k in range(2 if lobby else 0,f):
                        c.bld.emit(loc,('modern',r.choice(['glass','glass2','window2']),'rail',2),xx,-.246,k*4.18+(1.57 if k==f-1 else 2.09),(.823,1,1.16 if k==f-1 else 1.57))
                        loc.box(xx,-.226,4.18*k+.097,1.88,.32,.424,'stone')
                    loc.box(xx-.986,-.372,(H-1.82+ground)/2,.22,.77,H-ground-1.91,W)
                    loc.box(xx+.987,-.37,(H-1.82+ground)/2,.222,.77,H-ground-1.91,W)
            if lobby:
                q.box(0,0,ground-.146,w,d,.31,'rail')
                for u in [-w*.41,w*.41]:
                    for v in [-d*.37,d*.37]:q.box(u,v,ground/2,.85,.94,ground,'concrete')
                for u in range(-4,5):
                    q.box(u*3.66,0,ground-.339,1.2,.23,.156,'glow_walk')
                    if u%2==0:c.light(*q.p(u*3.66,0,ground-.55),303)
            for k in range(4):c.bld.emit(q,'plant',-w*.28+2.41*k,0,H+.55)
        # Three enclosing wings and a raised southern link around a planted court
        wing(l.child(-28.21,1,0,pi/2),D-3.1,15.86,6)
        wing(l.child(28.21,1,0,pi/2),D-3.1,15.86,6)
        wing(l.child(0,D/2-9.67,0,0),40,16.6,6)
        wing(l.child(0,-D/2+10.06,0,0),40,16.61,6,True)
        wing(l.child(-3.44,.18,0,0),33.19,11.63,7)
        for j in (-1,1):
            q=l.child(j*36.12,6,0,j*pi/2)
            curtain(q,0,-.23,.411,5.97,22.64,4,7)
            q.box(0,-.56,23.32,6.31,1.39,.32,'stone')
        # Raised stair cores and north penthouses
        for j in (-1,1):l.box(j*21,D/2-16,25.63,19.38,18.7,3.38,W)
        u=-D/2-1.67
        for j in (-1,1):
            l.box(j*15.3,u,1.24,16.78,.65,2.18,W)
            l.box(j*15.3,u,2.396,17.18,.93,.154,'white')
            tag=(('中南大学生命科学学院','中南大学湘雅药学院') if side<0 else ('中南大学湘雅护理学院','中南大学湘雅公共卫生学院'))[int(j>0)]
            plaque(c,l,tag,j*15.3,u-.389,1.445,.953,'#4b3029')
            inscription(l,'csu',j*15.3-6.84,u-.391,1.47,2.44,'#264561')
        l.box(0,u-.84,.196,49.6,2.67,.35,'rail')
        l.box(0,u-.84,.39,49.5,2.52,.053,'water')
        l.box(0,u,2.36,20,.39,.19,'trim')
        b.finish()
        c.plaza(rect(x,y,76,D+8,0),'paving')
        c.exclude(rect(x,y-D/2-8,71,18,0))
        for i in range(12):
            for j in (-1,1):c.tree(x+j*(7.93+i*1.42),y+u-2.83,.72+abs(sin(i))*.34,'bush')
        for j in (-1,1):
            for k in range(7):c.tree(x-12+k*3.81,y+j*15.63,r.uniform(4.2,7.06),'tree')
def south(c):
    b=Batch(C,'湘雅医学院 · 南门景墙、校徽与伸缩门')
    l=Local(b,145.17,-197.11,0,.051)
    c.reserve(l.x,l.y,16.28,1,.051)
    l.box(0,0,.381,16.16,.83,.754,'dark')
    l.box(0,0,2.61,16.16,.752,3.746,'marble')
    for j in range(8):
        for k in range(3):l.box(2.021*(j-3.5),-.407,1.36+1.247*k,2.01,.092,1.235,'ivory')
    inscription(l,'xy',.733,-.458,2.984,9.34,'#53392a',.096)
    inscription(l,'en',.733,-.461,1.797,9.31,'#4d342a',.071)
    inscription(l,'csu',-5.81,-.459,3.682,2.495,'#24303a')
    for j in range(6):
        x=(j-2.5)*2.73
        l.box(x,-1.21,.273,.37,.216,.184,'rail')
        l.box(x,-1.21,.384,.34,.17,.049,'glow_walk')
        lamps.fixture('门铭 · 上照',l.p(x,-1.35,.418),56,lamps.WARM,.14,l.p(x,-.33,2.69),85)
    for j in (-1,1):
        l.tube((-8+j*.42,0,0),(-8+j*.42,0,.84),.094,'metal')
        for k in range(4):c.tree(*l.p(j*6.9+sin(k*2.16),-1.26+cos(k*2.16),0)[:2],1.23,'bush')
    for i in range(83):
        u=8.11+i*.945
        l.box(u,0,.189,.95,.28,.387,'stone')
        l.box(u,0,1.56,.065,.092,2.37,'rail')
        if not i%4:l.box(u,0,1.51,.215,.23,2.68,'dark')
    for z in (.43,2.48):l.box(47.29,0,z,78.4,.085,.064,'dark')
    l.box(-30,.58,1.63,5.92,3.89,3.25,W)
    curtain(l,-30,-1.42,1.03,5.33,1.86,5,1)
    l.box(-30,.3,3.42,7,4.76,.39,'rail')
    b.finish()
    c.plaza(rect(128,-193,15,19,0),'paving')
    # Fill the sliver of lawn in front of the sign along the diagonal boundary.
    apron=rect(145.1,-207.94,25.62,12.6,.05)
    c.zone_extra.append(apron)
    c.plaza(apron,'grass')
    c.exclude(rect(144.1,-203.2,27.4,22,0))
    c.lamp(119,-201,h=6);c.lamp(165,-201,h=6)
    for k in range(3):c.tree(143.21+.88*k,-200.87+sin(k*2.37),.66+.36*abs(sin(k*5.32)),'bush')
    for j in (-1,1):
        for k in range(3):c.tree(145.25+j*(8.14+3.71*k),-194.55+k*2.21,8.73+1.77*cos(k*1.73),'tree')
def bronze(b,L,x,j):
    # The original four portraits are represented with distinct clothing, shoes,
    # gestures and stances at the scale of the approach, without reusing passers-by.
    f=Batch(None,'铜像')
    mat=['#443e36','#46423f','#403e37','#41413e'][j]
    def P(*p):detail.profile(f,p,mat,14)
    def T(a,b,r1,r2):detail.limb(f,a,b,r1,r2,mat)
    def O(p,r):detail.ovoid(f,p,r,mat,12)
    P((0,0,.745,.207,.124),(0,0,.96,.193,.134),(0,-.013,1.09,.158,.116),
      (0,.01,1.315,.217,.131),(0,.01,1.397,.201,.129),(0,0,1.453,.102,.085))
    P((0,0,1.36,.08,.078),(0,-.01,1.535,.068,.065))
    P((0,-.053,1.472,.05,.061),(0,-.024,1.54,.089,.105),(0,-.023,1.65,.091,.096),(0,0,1.721,.052,.074))
    P((0,.063,1.51,.083,.044),(0,.016,1.625,.1,.107),(-.009,0,1.696,.091,.107),(-.016,-.01,1.731,.068,.054))
    O((0,-.123,1.571),(.018,.027,.038))
    if j==1:
        O((.002,.114,1.591),(.076,.069,.072))
        P((.09,-.011,.108,.347,.212),(.113,0,.23,.321,.206),(.004,0,.47,.249,.171),(0,0,.78,.214,.144),(0,0,.91,.197,.13))
    for s in (-1,1):
        O((s*.089,-.004,1.572),(.021,.014,.034))
        T((s*.014,-.119,1.599),(s*.066,-.1,1.604),.008,.006)
        T((s*.09,-.087,1.43),(0,-.132,1.2),.014,.016)
        Y=s*(-.033,.065,.119,-.19)[j]
        hip=(s*.088,0,.81);knee=(s*.111,Y*.27-.059,.469);ankle=(s*.112,Y,.089)
        T(hip,knee,.101,.084);T(knee,ankle,.086,.073)
        P((ankle[0],Y-.045,.015,.065,.139),(ankle[0],Y-.045,.051,.064,.134),(*ankle,.054,.081))
        shoulder=(s*.199,.013,1.344)
        elbow=(s*.237,(.074,-.003,.082,.033)[j],1.093)
        wrist=((s*.058,.176,.907),(s*.05,-.169,1.032),(s*.136,-.103,.87),(s*.208,-.023,.84))[j]
        O(shoulder,(.075,.073,.079));T(shoulder,elbow,.081,.062);T(elbow,wrist,.072,.049)
        O(wrist,(.042,.042,.073))
    for k in range(4):O((0,-.128,1.123-k*.057),(.016,.011,.016))
    scale=(1.45,1.39,1.46,1.43)[j]
    t=L.child(x,-2.24,1.11,(.134,-.092,.014,-.573)[j])
    b.verts([t.p(u*scale,v*scale,w*scale) for u,v,w in f.v],f.f,mat)

def cultures(c):
    # Four figures, split stone inscription wall, a continuous set of terraces
    b=Batch(C,'湘雅四贤 · 浮雕石墙与阶前铜像')
    l=Local(b,-7.1,107.5,0,0)
    r=random.Random(1201)
    for j in range(3):
        l.box(0,-2.6+j*.4,.132+j*.218,31,6.56-j*.78,.249,'concrete')
        l.box(0,-5.73+j*.79,.263+j*.218,30.94,.247,.031,'park')
    for x in range(-9,10):
        for i in range(5):
            z=r.uniform(.446,1.052) if i==4 else .85
            l.box(x*1.61,.1+r.random()*.11,.74+i*.85+z/2,1.607,.87,z-.012,'stone' if r.random()<.3 else 'concrete')
            # Individual rock faces and the splayed edges of the outer wall.
            cx=x*1.61;cz=.744+i*.85+z/2
            loop1=[l.p(cx+u*.802,-.258,cz+v*z*.5) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
            loop2=[l.p(cx+u*r.uniform(.739,.799),-.404-r.random()*.108,cz+v*z*r.uniform(.452,.496)) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
            b.verts(loop1+loop2,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(4,5,6,7)],r.choice(['stone','#afaaa2','#a29c96','#aaa69c']))
    for x,w in [(-9.2,4.4),(-2.6,5.2),(6.8,11)]:
        l.box(x,-.552,4.083,w,.247,1.386,'trim')
        l.box(x,-.611,4.81,w+.17,.29,.119,'marble')
        for j in [-1,1]:l.box(x+j*w*.47,-.668,4.02,.158,.239,1.844,'marble')
        for i in range(2):
            for j in range(int((w-.3)//.36)):
                u=x-w*.5+.41+.36*j
                l.box(u,-.698,3.832+i*.512,.22,.081,.314,'stone')
                l.box(u,-.744,3.832+i*.512,.026,.027,.324,'trim')
    for j,x in enumerate((-9.2,-4.6,4.6,9.2)):
        l.box(x,-2.27,.869,1.56,1.331,.48,'marble')
        bronze(b,l,x,j)
        c.light(*l.p(x,-3.4,1.06),68)
    for x in (-1.04,1.04):l.box(x,-5.76,.347,.138,.262,.481,'rail')
    l.box(0,-5.771,.273,4.16,.454,.157,'steel')
    for sign in (-1,1):
        l.box(sign*4.6,-5.055,.53,2.08,.74,.771,'marble',.11*sign)
        l.box(sign*4.6,-5.47,.58,1.58,.057,.467,'rail',.11*sign)
    # Use the first two brush glyphs of the same traced Xiangya inscription.
    traces['xy_monument']=[p for p in traces['xy'] if max(v[0] for v in p[0])<-.119]
    inscription(l,'xy_monument',3.018,-5.76,1.028,9.811,'#811a12',.196)
    c.exclude(rect(-7,93,31,22,0))
    c.reserve(-7,105,32,7)
    c.plaza(rect(-7,100,33.1,8,0),'paving')
    b.finish()
    # Stone gallery with articulated folded canopy beside Fuqing
    b=Batch(C,'福庆楼 · 院训文化长廊')
    x,y=73.6,-56.35;l=Local(b,x,y,0,.38)
    c.reserve(x,y,16,5,.38)
    for j in (-1,1):
        q=l.child(j*3.91,-.532,0,-j*.137)
        q.box(0,0,.22,8.17,4.68,.431,'plaza')
        q.box(0,0,3.689,8.36,4.98,.246,'white')
        for i in (-1,1):q.box(i*3.781,-1.81,1.872,.144,.145,3.552,'rail')
        for i in range(6):
            u=(i-2.5)*1.23
            q.box(u,1.04,3.452,.071,.123,.228,'white')
            q.tube((u,1,3.43),(u,1.19,3.325),.049,'white')
            q.box(u,1.19,3.322,.092,.089,.065,'glow_walk')
        q.box(0,1.04,3.546,6.83,.081,.046,'metal')
        if j>0:
            q.box(0,1.84,1.603,7.96,.263,2.571,'ivory')
            q.box(0,1.475,.833,6.54,.649,.127,'rail')
            for i in range(29):q.box((i-14)*.27,1.83,3.199,.084,.18,.851,'rail')
            for i in range(5):
                for row in range(2):
                    if i==4 and not row:continue
                    u=(i-2+(.5 if not row else 0))*1.002;z=1.672+row*.612
                    q.box(u,1.674,z,.994,.091,.579,'dark')
                    q.box(u,1.617,z,.923,.055,.532,'#b2a69b' if not row else '#646668')
                    if not row:
                        for k in range(5):q.box(u,1.58,z+.138-.069*k,.711-.12*(k%2),.011,.018,'#696257')
                    else:
                        for k in range(4):
                            q.box(u+(k-1.5)*.193,1.571,z-.021,.137,.034,.17+.164*abs(sin(i+2*k)),'#908d83')
            q.box(0,-1.967,.768,6.03,.298,.748,'ivory')
            for x0 in (-2.56,2.56):q.box(x0,-1.967,1.927,.707,.196,1.632,'ivory')
            for u,t in enumerate('诚爱公勇谦廉勤慎'):
                i=u%4;k=u//4
                a=(-2,-1,1,2)[i]*.881
                q.box(a,-1.967,2.328-k*.823,.863,.173,.811,'#241f20')
                plaque(c,q,t,a,-2.091,2.328-k*.823,.744,'#945c37')
            for i in range(7):q.box((i-3.5)*.881,-2.049,1.94,.029,.043,1.657,'#604f37')
            for i in range(3):q.box(0,-2.049,1.111+i*.821,6.041,.043,.036,'#604f37')
            q.box(0,-1.967,1.516,.843,.173,.807,'ivory')
            for i in (-1,1):q.box(i*3.36,-1.946,.817,.67,.352,.791,'ivory')
        else:
            q.box(-2.26,1.82,1.997,3.43,.29,3.17,'ivory')
            q.box(-2.26,1.62,2.061,1.061,.091,1.888,'wood')
            q.box(-2.26,1.562,2.061,.981,.052,1.798,'marble')
            for i,t in enumerate('学成致用'):plaque(c,q,t,-2.26,1.516,2.656-.398*i,.364,'#54342a')
            for k in range(14):q.box(.328+.251*k,1.84,1.99,.125,.215,3.139,'rail')
            stair(q,0,-3.54,.034,6.861,1.26,.42,3)
        c.light(*q.p(0,-.56,3.303),122)
    b.finish()
def dorm(c):
    # West of the gym, approximate mass and remaining works. Announced 13 floors / 49.90 metres.
    x,y,a=-184.31,-183.4,-pi/2+.055
    p=rect(x,y,83.3,27.6,a)
    c.islands.append(p)
    c.plaza(p,'gravel')
    c.block('湘雅杏林学生公寓 · 13F 封顶后外装',x,y,62.83,19.74,13,'dorm',a,h=49.90/13)
    b=Batch('03 建设中','杏林公寓 · 围挡、垂直运输与外装')
    l=Local(b,x,y,0,a)
    for t in (-1,1):
        for i in range(18):
            l.box((i-8.5)*3.42,t*10.12,25,.358,.484,49.86,'white')
        l.box(0,t*13.27,1.13,79,.116,2.26,'#628c8a')
        for i in range(24):l.box((i-11.5)*3.26,t*13.29,1.19,.138,.22,2.38,'white')
        l.box(0,t*13.29,2.42,78.75,.25,.166,'steel')
    l.box(31.56,0,25.24,.367,18.86,49.2,'ivory')
    for i in range(5):plaque(c,l.child(31.81,0,0,pi/2),'杏林公寓楼'[i],0,-.192,46.38-i*2.61,2.12)
    for i in range(2):
        l.box(-12+i*2.38,-11.24,25.35,.157,.152,50.7,'#ba7b23')
    for j in range(27):
        l.box(-10.81,-11.24,j*1.94,2.51,.144,.095,'steel')
        l.beam((-12,-11.24,j*1.94),(-9.62,-11.24,j*1.94+1.94),.083,.093,'steel')
    l.box(-10.81,-11.18,6.49,2.54,2.31,2.1,'#c38a33')
    b.finish()
def build(c):
    d=read(c);c.nature=.0058;finishes()
    library(c,d);teaching(c,d);athletics(c,d);health(c);south(c);cultures(c);dorm(c)
    for i in [4,7,11,12,13,14,15,16,17,23,24,26,27,30,31,33,37,39]:
        f={4:7,7:7,39:7,24:7,26:7,27:7,23:5,31:2,30:4,37:4,33:6,15:4,17:4}.get(i,5)
        block(c,d,i,f,'dorm' if i in (4,7,24,26,27,39) else 'lab' if i in (12,14,16,23,33) else 'old','flat',
              {12:'医学形态楼',14:'病理学楼',16:'实验动物楼',33:'实验动物学部',39:'西区宿舍',23:'北院服务用房'}.get(i))
    block(c,d,8,4,'stone')
    for idx,n,f in [(9,'留学生公寓',7),(10,'国际教育学院',6),(25,'学生食堂与后勤院',4)]:
        articulated(c,n,d['buildings'][idx]['pts'],f,3.42,'ivory','dorm')
    for idx,j in enumerate(d['roads']):
        if idx in (0,1,2,14,45,46,47,48,49,50,51,52,53,22):continue
        ps=j['pts']
        if j['kind'] in ('path','footway') or idx in [15,16,17,18,19,20,21]:
            if idx!=15:path(c,ps,4.3 if idx==42 else 2.71);continue
        lane(c,ps,7.08 if idx in (6,7,8,10,15,43,44) else 5.12,idx in (6,7,8,15,43,44))
    lane(c,[(-119,-133),(-119,-209),(-170,-210)],5,False,False)
    for s in (-1,1):
        for j in range(8):
            c.tree(128+s*31,-78-j*12.8,6.25+j%3,'tree')
            c.tree(128+s*18,-87-j*12.31,5.88,'tree' if j%3 else 'red')
        path(c,[(128+s*14,-73),(128+s*14,-181)],3.69)
        for j in range(6):c.lamp(128+s*11.3,-81-18*j,h=4.52)
    path(c,[(128,-184),(128,-75)],7.25)
    path(c,[(92,-122),(163,-122)],4.35)
    path(c,[(91,-161),(165,-161)],4.35)
    for i in range(5):
        c.tree(122,-113-i*6,1.57,'bush')
        c.tree(134,-113-i*6,1.57,'bush')
    for i in (14,15,21,22):
        p=d['other'][i]['pts'] if i<len(d['other']) else None
        if p and len(p)>3 and valid(p).area<870:c.exclude(p)
    c.camera('杏林 · 南门上空',(262,-526,303),(19,-6,8),31)
    c.camera('福庆楼 · 水镜与三旗杆',(128,-69.84,.34),(128,-21,4.03),11.08)
    c.camera('湘雅图书馆 · 体育场北望',(-65,-26,6.18),(-62,56,11.78),25.62)
    c.camera('孝骞楼 · 北立面',(125.7,70.91,1.8),(125.7,40,14.04),15.58)
    c.camera('南门 · 湘雅医学院',(145.95,-211.4,1.77),(145.18,-197,2.77),27.6)
    c.camera('杏林体育馆与新公寓',(-6,-74,15.1),(-152,-163,14.88),38)
    c.camera('杏林南区 · 两院与实验楼',(42,-268,69),(103,-128,10),28)
    c.camera('文化长廊',(75.94,-71.76,1.67),(73.6,-56.8,1.91),23.9)
    c.camera('湘雅四贤',(-7.32,87.1,1.61),(-7,107,2.92),24.27)
    c.camera('全校 · 体育场与湘雅图书馆',(-355,-397,288),(-18,12,6),28)

    c.camera('湘雅图书馆 · 门前广场',(-17.9,27.67,2.21),(-47.8,56,13.41),15.67)
    c.camera('田径场 · 终点直道',(-96.76,-130.04,1.46),(-100.71,-173.86,4.93),21.9)
    c.camera('田径场 · 跑道分道号',(-96.94,-154.24,1.21),(-96.48,-190.2,3.01),19.4)
