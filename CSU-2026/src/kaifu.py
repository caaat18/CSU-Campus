"""Kaifu survey. North of Xiangya Rd, archival group on the south side, and surrounding streets.
Metric approximations calibrated against site photographs and campus publicity elevations."""
from xiangya import *
import lamps
G='开福 · 湘雅牌坊与校训'
H='开福 · 历史建筑'
K='开福 · 湘雅路南院'
I='ivory';D='dark';T='trim';M='marble';B='cs_red';U='#78452e';RED='#8d3526';WOOD='#4b2925'
def vault(L,w,d,h,rise,lift,color='#aa5036',tile=.205,profile=True):
    # Symmetric rolled ceramic tiles with an eave sweep and tucked ridge.
    n=max(12,round(w/tile));rows=11 if profile else 5
    def pt(i,t,side):
        s=i/n*2-1;tip=abs(s)**5.21
        return (w*.5*s*(.981+.019*t),side*t*d/2,h+rise*(1-t)**1.55+lift*tip*(.52+.48*t**3))
    for side in (-1,1):
        for j in range(rows):
            for i in range(n):
                u,v,p,q=pt(i,j/rows,side),pt(i+1,j/rows,side),pt(i+1,(j+1)/rows,side),pt(i,(j+1)/rows,side)
                L.face([u,v,p,q] if side>0 else [u,q,p,v],color)
                if profile:L.tube(u,q,.041,color,6)
                elif j%2==1:L.beam(u,v,.058,.052,color)
                if i in (0,n-1):
                    t0,t1=(u,q) if not i else (v,p)
                    L.tube(t0,t1,.112,T,7)
                if j==rows-1:
                    L.beam(q,p,.164,.187,RED)
                    if profile:
                        x,y,z=q;L.tube((x,y-side*.03,z),(x,y+side*.102,z),.077,'#b26936',8)
                        L.tube((x,y+side*.099,z),(x,y+side*.109,z),.043,'#d8964b',7)
                    L.beam((q[0],q[1],q[2]-.138),(p[0],p[1],p[2]-.138),.102,.096,WOOD)
                if j==0 and side>0:L.tube(u,v,.152,'#d7aa70',8)
        for i in (0,n):
            for j in range(rows):
                u=pt(i,j/rows,side);v=pt(i,(j+1)/rows,side)
                L.face([u,(u[0],u[1],h-.13),(v[0],v[1],h-.13),v],RED)
    L.box(0,0,h-.134,w*.865,d*.874,.208,'#622e21')
    for k in (-1,1):
        x=k*w*.49
        for j in range(3):
            L.box(x-j*.116*k,0,h+rise+lift*.53+.074+j*.108,.47-j*.066,.283,.116,T)
def gate(c):
    x,y,ang=-53.52,-200.67,-.1016
    b=Batch(G,'中南大学湘雅医学院 · 三开间石牌坊、回纹与斗拱')
    l=Local(b,x,y,0,ang)
    c.exclude(rect(x,y,32.1,22,ang));c.plaza(rect(x,y+1.7,38,19.65,ang),'paving')
    for sg in (-1,1):
        for u in (3.74,7.54):
            height=7.82 if u<4 else 5.443
            for face in (-1,1):
                X=u*sg;Y=face*1.142
                l.box(X,Y,height/2,.664,.671,height,I)
                for z,w,h,m in [(.149,1.227,.274,M),(.332,1.162,.107,I),(.448,1.05,.134,T),(.628,.99,.237,M),(.845,1.062,.174,I),(.977,.921,.127,M),(1.077,1.032,.094,I),(1.17,.826,.107,T)]:
                    l.box(X,Y,z,w,w,h,m)
                for j in range(6):
                    l.box(X,Y,height-.22*j,.978-.05*j,.94-.039*j,.163,I)
                    l.box(X,Y,height-.225*j-.103,.93-.052*j,.91-.041*j,.073,T)
                for j in range(3):
                    l.box(X+sg*(.15-j*.063),Y+face*(.435-.03*j),1.31+.132*j,.232,.164,.558+.281*j,I)
                l.box(X,Y+face*.495,height-.396,.34,.49,.529,T)
                for j in range(5):
                    l.box(X,Y+face*(.45+.14*j),height-.22+.066*j,.37+.053*j,.251,.128,I)
            l.box(X,0,height-.42,.71,2.852,.858,M)
            l.box(X,0,.321,1.064,2.44,.563,T)
            l.box(X,0,.737,.931,2.446,.295,I)
    for center,w,h in [(0,7.46,7.746),(-5.646,3.78,5.581),(5.646,3.78,5.581)]:
        loc=l.child(center,0,0,0);main=center==0
        low=h-(2.69 if main else 1.614)
        for s in (-1,1):
            L=loc.child(0,1.14*s,0,pi if s==1 else 0)
            L.box(0,0,low+.346,w,.544,.683,M)
            L.box(0,-.022,low+.391,w-.714,.544,.537,I)
            L.box(0,0,h-.07,w+.136,.68,.216,T)
            for k in (-1,1):
                for j in range(4):
                    L.box(k*(w/2-.39),0,low-.076-j*.071,1.167-j*.19,.521,.104,I)
            top=h-.77
            if main:
                L.box(0,0,h-1.423,w,.666,1.191,M)
                L.box(0,-.35,h-1.426,6.05,.133,.974,I)
                for z in (h-1.914,h-.937):L.box(0,-.422,z,6.337,.146,.084,T)
                for t in (-1,1):L.box(t*3.087,-.397,h-1.414,.145,.218,1.039,T)
                if s<0:inscription(L,'kf',0,-.428,h-1.393,4.86,'#4d433b',.013)
                else:plaque(c,L,'公 勇 勤 慎 诚 爱 谦 廉',0,-.463,h-1.43,.443,'#57473d')
            # Lozenge relief and the upper openwork grilles
            N=15 if main else 7
            for i in range(N):
                t=(i+.5-N/2)*(w-.78)/N
                if i==N//2:
                    L.tube((t,-.305,low+.373),(t,-.329,low+.373),.194,T,22)
                    L.tube((t,-.33,low+.373),(t,-.351,low+.373),.142,I,18)
                else:
                    p=[(t-.224,-.315,low+.376),(t,-.315,low+.584),(t+.224,-.315,low+.376),(t,-.315,low+.169)]
                    for u,v in zip(p,p[1:]+p[:1]):L.beam(u,v,.046,.048,'#c3bcac')
            count=6 if main else 3
            for i in range(count+1):
                t=(i-count*.5)*(w-.55)/count
                L.box(t,0,h-.491,.171,.511,.819,I)
                for j in range(3):L.box(t,-.163-j*.184,h-.238+.046*j,.289,.37,.136,I)
            for j in (0,1,2):L.box(0,.022,h-.692+j*.212,w,.116,.078,T)
            for j in range(2*count):
                L.box((j-count+.5)*(w-.55)/(2*count),.022,h-.578+j%2*.215,.081,.098,.224,I)
        vault(loc,w+1.503,4.77 if main else 3.991,h+.337,.994 if main else .777,.843 if main else .642)
        for k in (-1,1):
            L=loc.child(k*w*.351,0,0,0)
            L.box(0,0,h-.43,.311,.226,.093,'glow_rail')
            c.light(*L.p(0,0,low-.52),93)
    # folded steel links, capped pins and caster wheels
    for j in range(36):
        x1=-6.94+j*.39
        for s in (-1,1):
            L=l.child(x1,s*.211,0,0)
            L.box(0,0,1.156,.048,.07,1.968,'#5a4535')
            for k in (1,-1):
                for j1 in range(2):L.beam((-.371*k,.028*k,.257+j1*.862),(.371*k,.028*k,1.131+j1*.862),.046,.054,'#694636' if k==1 else 'rail')
            L.tube((0,-.072,.202),(0,.072,.202),.105,'shadow',7)
            L.box(0,0,2.156,.123,.122,.062,'steel')
    for s in (-1,1):
        L=l.child(s*13.54,0,0,0)
        L.box(0,0,1.972,11.49,.594,3.883,B)
        for i in (-1,1):L.box(i*5.55,-.13,2.21,.735,.957,4.343,'cs_brick')
        L.box(0,-.085,4.02,11.34,.987,.171,'#a9664c')
        if s<0:
            L.box(0,-.428,2.087,6.87,.316,1.968,'ivory')
            inscription(L,'csu',0,-.592,2.05,5.935,'#252b30',.081)
        else:
            L.box(-1.07,-.281,1.427,6.16,1.034,2.861,'dark')
            curtain(L,-1.07,-.829,.86,5.977,1.87,5,1)
            L.box(-1.07,-.414,3.169,6.694,2.055,.369,'steel')
        for j in range(12):c.tree(*L.p(j*.78-4.22,-1.478,0)[:2],.72+.21*sin(j),'azalea')
        for j in (2,4):lamps.fixture('校门 · 暖白泛光',l.p(s*j,-2.15,.46),186,lamps.WARM,.237,l.p(s*j,-1.06,6.84),64)
        for u in (2.51,4.28,6.95):b.cyl(l.p(s*u,-2.24,.164),l.p(s*u,-2.24,.513),.193,'stone',12,.13)
    b.finish()
    for s in (-1,1):
        b=Batch(G,'求真求确 · 校训石碑' if s<0 else '必邃必专 · 校训石碑')
        L=Local(b,x,y,0,ang).child(12.1*s,24.1,0,-s*.27)
        for i in (-1,0,1):L.box(i*4,0,1.42,.425,.463,2.84,'#9a7966')
        L.box(0,0,2.12,8.32,.43,1.45,'#372d2c')
        for z in (1.31,2.93):L.box(0,0,z,8.52,.59,.229,'#987566')
        plaque(c,L,'求 真 求 确' if s<0 else '必 邃 必 专',0,-.254,2.119,1.021,'#d2a956')
        b.finish()
def old_windows(L,x,y,z,w,h,n=3,ny=4,color='window3'):
    L.box(x,y,z,w,.135,h,color)
    for sign in (-1,1):
        L.box(x+sign*w/2,y-.107,z,.114,.145,h+.092,WOOD)
        L.box(x,y-.092,z+sign*h/2,w+.066,.184,.111,WOOD)
    for j in range(1,n):L.box(x+w*(j/n-.5),y-.131,z,.046,.13,h-.05,WOOD)
    for k in range(1,ny):L.box(x,y-.145,z+h*(k/ny-.5),w-.09,.096,.052,WOOD)
    L.box(x,y-.052,z-h/2-.083,w+.327,.402,.127,'stone')
    for j in range(max(1,round((w+.13)/.16))):
        L.box(x-w/2+.16*j,y+.02,z+h/2+.197,.154,.164,.244,'cs_brick')
def xiaoqian(c,d):
    # 1946 U court, tiled hips / orange ridge / recessed two-storey gallery
    b=Batch(H,'孝骞楼 · 两翼红砖、回廊与橘瓦屋脊')
    x,y,a=71.27,-71.64,-.17283
    l=Local(b,x,y,0,a)
    def roof(q,w,d,z,peak):
        u=w*.5+1.06;v=d*.5+.866;r=peak;ridge=u-v*.773
        q.box(0,0,z-.086,2*u,2*v,.254,'#472820')
        q.box(0,0,z-.245,2*u-.39,2*v-.39,.105,'#cdb9a7')
        for i in range(2):
            Q=q.child(0,0,0,i*pi)
            for j in range(18):
                def edge(j,k=0,sg=1):
                    return (sg*(u-(u-ridge)*j/18),-v+v*j/18,z+j*r/18)
                x0,y0,z0=edge(j);x1,y1,z1=edge(j+1)
                for m in range(round(w/.343)):
                    k=m/round(w/.343)*2-1;s=(m+1)/round(w/.343)*2-1
                    Q.face([(k*x0,y0,z0),(s*x0,y0,z0),(s*x1,y1,z1),(k*x1,y1,z1)],['#b17046','#b76c48','#ac643d','#ab5f41','#bf845b'][((j+9)*(m+3)*7+j*j+m)%5])
                Q.face([(x0,y0,z0),(x0,-y0,z0),(x1,-y1,z1),(x1,y1,z1)],'#a85e3b')
                Q.beam((-x0,y0,z0),(x0,y0,z0),.053,.049,'#915230')
                Q.beam((x0,y0,z0),(x0,-y0,z0),.053,.046,'#915230')
            Q.tube((-u,-v,z),(u,-v,z),.075,'rail')
            for s in (-1,1):Q.tube((s*u,-v,z),(s*ridge,0,z+r),.124,'#d6b89f',8)
        q.tube((-ridge,0,z+r),(ridge,0,z+r),.107,'#d5b492',10)
    def wall(L,w,d,n):
        c.footprint([L.p(u*w/2,v*d/2,0)[:2] for u,v in ((-1,-1),(1,-1),(1,1),(-1,1))])
        L.box(0,0,4.85,w,d,9.68,B)
        L.box(0,0,.442,w+.19,d+.2,.91,'stone')
        L.box(0,0,.961,w+.25,d+.22,.126,T)
        for i in range(n):
            f=L.child(0,(-1 if not i else 1)*d/2,0,i*pi)
            k=round(w/4.34)
            for j in range(k):
                u=(j+.5-k*.5)*w/k
                for floor in range(2):
                    old_windows(f,u,-.078,2.68+floor*4.41,2.36,2.587,4,5,'window2' if (j+floor)%3==1 else 'window')
                f.box(u-w/(2*k),-.157,5.198,.518,.346,8.41,'cs_brick')
                f.box(u-w/(2*k),-.197,9.35,.593,.456,.296,M)
            for s in (-1,1):
                f.tube((s*(w/2-.343),-.257,0),(s*(w/2-.343),-.257,9.18),.089,WOOD)
                f.tube((s*(w/2-.343),-.257,9.18),(s*(w/2-.343),-.921,9.62),.089,WOOD)
    mid=l.child(0,6.43,0,pi)
    wall(mid,16.3,8.2,1)
    roof(l.child(0,5.28,0,0),29.8,10.4,9.84,2.79)
    for s in [-1,1]:
        q=l.child(s*13.91,.0,0,-s*pi/2)
        wall(q,20.2,11.84,2)
        roof(q,20.41,11.94,9.79,3.04)
        for side in (-1,1):
            f=q.child(side*10.1,0,0,pi*.5*side)
            for floor in range(2):
                for j in (-1,1):old_windows(f,j*2.43,-.066,2.78+floor*4.45,2.55,2.66,5,5)
    l.box(0,1.08,.32,16.12,3.14,.616,'stone')
    stair(l,0,-1.79,.03,14.99,1.35,.598,4)
    for k in range(5):
        u=(k-2)*3.84
        l.box(u,-.332,4.956,.547,.55,9.21,'cs_brick')
        l.box(u,-.342,9.386,.677,.652,.31,I)
        if k in (1,3):
            l.box(u,-.651,2.73,.463,.131,3.621,'#591b17')
            for j,t in enumerate('湘雅医学院' if k==1 else '必邃必专'):
                plaque(c,l,t,u,-.738,4.05-j*.618,.392,'#8eab8c')
    for i in range(2):
        for j in range(-2,3):
            if i or j not in (-1,1):old_windows(l,3*j,2.264,2.63+i*4.48,1.5,2.14)
            else:
                l.box(3*j,2.282,2.035,1.844,.191,2.77,WOOD)
                for u in (-.612,0,.612):l.box(3*j+u,2.156,2.101,.54,.036,2.48,'#764633')
        l.box(0,.88,4.843,16,3.07,.492,'ivory')
    l.box(0,-.412,5.31,16,.204,.169,WOOD)
    l.box(0,-.433,6.01,16,.159,.127,WOOD)
    for j in range(-49,50):l.box(j*.16,-.416,5.658,.077,.09,.791,WOOD)
    l.box(0,-.691,4.914,5.61,.139,.78,'#5f2119')
    plaque(c,l,'孝 骞 楼',-.19,-.784,4.94,.615,'#759886')
    plaque(c,l,'1946',1.66,-.782,4.832,.247,'#759886')
    for x0 in (-5.31,5.31):
        for j in (0,1):
            c.light(*l.p(x0,.67,4.22+4.53*j),97)
    b.finish()
    c.plaza([l.p(u,v,0)[:2] for u,v in ((-7.8,3),(7.8,3),(7.8,-11.6),(-7.8,-11.6))],'paving')
    # Sculpted ornamental pine in the open courtyard
    b=Batch(H,'庭松 · 砖池与整枝')
    q=Local(b,*l.p(-3.81,-7,.08),a)
    for j in range(38):
        def ring(i):return (2*cos(i*tau/38),2*sin(i*tau/38),.22)
        q.beam(ring(j),ring(j+1),.213,.426,B)
    q.tube((0,0,0),(.17,0,1.56),.21,'bark',9)
    q.tube((.17,0,1.56),(-.288,0,3.51),.115,'bark')
    for j in range(7):
        u=(-1)**j*(1.631-.214*j);h=.94+j*.415
        q.tube((0,0,h-.4),(u,0,h),.067,'bark')
        for k in range(7):
            vv=tau*k/7
            c.tree(*q.p(u*.8+.41*cos(vv),.384*sin(vv),0)[:2],1.27-.064*j,'bush',h-.436+.067*sin(j*31+k*7))
    for s in (-1,1):
        lamps.fixture('孝骞楼 · 庭院投光',l.p(3.46*s,-4.01,.278),158,lamps.WARM,.44,l.p(1.6*s,0,5.1),65)
    b.finish()
def auditorium(c,d):
    b=Batch(H,'福庆礼堂 · 山花、起翘翼角与长窗')
    x,y,w,depth,a=boxof(d['buildings'][24]['pts'])
    q=Local(b,x,y,0,a);c.reserve(x,y,w,depth,a)
    q.box(0,0,4.508,w,depth,9.034,B)
    q.box(0,0,.633,w+.13,depth+.13,1.261,'cs_brick')
    q.box(0,0,1.301,w+.161,depth+.15,.182,T)
    vault(q,w+2.923,depth+2.957,9.25,3.54,1.55,'#ad5d2d',.214)
    for s in (-1,1):
        L=q.child(0,s*depth/2,0,pi if s>0 else 0)
        L.box(0,-.19,8.662,w+.412,.45,.34,WOOD)
        for j in range(10):
            u=(j-4.5)*(w-.824)/10
            L.box(u-(w-.824)/20,-.214,4.986,.823,.539,7.38,'cs_brick')
            L.box(u,-.381,4.896,3.46,.692,.203,'stone')
            for k in range(2):
                if j!=4 or k:old_windows(L,u,-.122,3.096+3.47*k,2.257,3.121,5,8)
                else:L.box(u,-.071,2.58,2.365,.176,4.721,WOOD)
            L.beam((u,-.288,8.064),(u,-1.45,9.165),.151,.188,I)
        L=q.child(s*w/2,0,0,pi/2*s)
        L.face([(-depth*.5,0,8.93),(depth*.5,0,8.93),(0,0,12.68)],M)
        L.box(0,-.254,4.75,10.487,.517,6.99,'cs_brick')
        for j in (-1,1):
            L.beam((j*6.961,-.112,9.246),(0,-.112,12.788),.244,.27,I)
            L.box(j*4.9,-.425,4.91,.672,.52,7.216,B)
        L.box(0,-.183,10.171,3.13,.19,1.016,'#4c2820')
        if s>0:
            old_windows(L,0,-.566,4.57,6.528,6.092,8,10)
            L.box(0,-1.041,7.753,6.584,.498,1.04,'#5e241b')
            plaque(c,L,'福庆礼堂',-.117,-1.349,7.754,.858,'#86aa90')
            plaque(c,L,'1916',2.289,-1.349,7.571,.263,'#86aa90')
            L.box(0,-1.25,5.133,5.227,1.623,.28,'trim')
            stair(L,0,-3.72,.046,6.26,2.7,1.361,9)
        else:
            for j in [-1,0,1]:L.box(j*2.92,-.548,5.232,2.627,.172,4.08,B)
        for j in (-1,1):lamps.fixture('礼堂檐照',L.p(j*3.47,-1.76,.449),131,lamps.WARM,.22,L.p(j*3.47,0,7.17),68)
    b.finish()
    c.plaza(rect(x,y,51,26,a),'asphalt')
    park(c,[(97,-87.18,-.097,12),(101,-58.54,-.114,9)])
def redhall(c):
    # Southern heritage ensemble is included as related frontage across the street.
    # Footprint follows the eastern return of the hospital group, rather than the campus boundary.
    x,y,a=30.4,-391.26,-.221
    l=Local(Batch(K,'湘雅红楼 · 中段与双翼'),x,y,0,a);b=l.b
    c.islands.append([l.p(i,j,0)[:2] for i,j in [(-101,-40),(136,-40),(138,118),(73,125),(-101,115)]])
    c.plaza([l.p(i,j,0)[:2] for i,j in [(-64,-33),(63,-33),(63,22),(-64,22)]],'paving')
    for i,(u,w,h,d) in enumerate([(-43.5,14,23,20),(-25.5,22,19.53,16),(0,29,22.74,21),(25.5,22,19.53,16),(43.5,14,23,20)]):
        q=l.child(u,0,0,0)
        c.reserve(q.x,q.y,w,d,a)
        q.box(0,0,h/2,w,d,h,'cs_brick')
        q.box(0,0,1.01,w+.136,d+.14,2.034,'stone')
        for z in (2.1,14.8,h-.73):q.box(0,0,z,w+.293,d+.371,.427,'ivory')
        vault(q,w+2.24,d+2.61,h+.165,2.61,1.43,'#963c29',.42,False)
        for t in (-1,1):
            L=q.child(0,t*d/2,0,pi if t>0 else 0)
            if i in (0,4):
                L.box(0,-.168,8.037,8.5,.42,12.98,'cs_brick')
                continue
            n=5 if i==2 else 4
            for j in range(n):
                X=(j+.5-n*.5)*(w-1.55)/n
                old_windows(L,X,-.084,4.734,3.27,4.079,3,4,'glass3')
                old_windows(L,X,-.084,10.85,3.27,7.447,3,7,'window')
                old_windows(L,X,-.084,h-3.03,1.84,2.461,3,4,'window3')
                L.box(X,-.226,6.821,3.521,.553,.254,M)
            L.box(0,-.163,15.264,w,.463,.861,'ivory')
            for j in range(round(w/.81)):
                X=(j+.5-round(w/.81)/2)*.81
                L.box(X,-.418,15.303,.661,.07,.481,'#a06243')
                L.box(X,-.462,15.301,.33,.017,.218,'ivory')
            if i==2:
                L.box(0,-.23,16.46,w+.18,.613,1.591,'ivory')
                plaque(c,L,'湘  雅  医  院',0,-.593,16.42,1.091,'#35261c')
    for i in (-1,1):
        for j in range(9):
            xx=i*(55+j*3.62)
            c.tree(*l.p(xx,-17.32,0)[:2],9.45+2*sin(j))
        L=l.child(24.4*i,-10.37,0,0)
        L.box(0,0,1.1,7,5.11,2.2,'stone')
        stair(L,0,-6.86,0,5.55,4.35,2.24,13)
        curtain(L,0,1.97,2.15,4.7,4.11,4,1)
        for dx in (-1,1):
            for xx in [1.85,3.344]:L.box(dx*xx,-2.32,5.109,.371,.438,5.941,I)
            vault(L.child(dx*2.69,-1.86,0,0),2.91,2.31,7.76,.68,.451,'#a65331',.18)
        L.box(0,-2.32,7.242,7.01,.451,.698,I)
        L.box(0,-2.34,8.312,3.852,.592,1.682,I)
        vault(L.child(0,-1.78,0,0),5.17,3.83,9.4,.79,.61,'#a65331',.18)
        plaque(c,L,'院 醫 雅 湘',0,-2.697,8.37,.526,'#7a5429')
        c.light(*L.p(0,-3.54,5.36),517)
    l.box(0,-15.03,.471,16.48,2.94,.934,'stone')
    l.box(0,-15.03,3.716,15.76,.89,5.892,I)
    l.box(0,-15.03,6.73,16.03,.998,.265,M)
    for j in range(-12,13):l.box(j*.63,-15.495,3.591,.011,.012,5.582,T)
    for j in range(12):l.box(0,-15.495,1.03+j*.472,15.47,.012,.014,T)
    plaque(c,l,'救死扶伤，实行革命的人道主义',0,-15.56,4.857,.78,'#9d2016')
    for side in (-1,1):
        for h in (1.22,6.274):l.box(0,-15.546,h,15.32,.093,.083,'ivory')
        l.box(7.56*side,-15.535,3.679,.084,.101,5.21,'ivory')
        for j in range(13):
            u=side*(8.2+j*.65)
            c.tree(*l.p(u,-14.7,0)[:2],1.25+.17*sin(j*31),'bush')
            c.tree(*l.p(u,-13.27,0)[:2],2.84+.4*sin(j*61),'tree')
            l.box(u,-15.55,.211,.65,.52,.421,'stone')
    for t in range(-5,6):
        X=t*9.25;lamps.fixture('红楼 · 立面暖光',l.p(X,-13.61,.493),617,lamps.WARM,.306,l.p(X,-8.29,11),84)
    b.finish()
    # A sparse context avoids representing distant hospital courtyards as part of the university.
    c.block('临街医疗楼 · 近邻',73,-304,107.28,24.5,8,'hospital',-.13,front=False)
    c.block('南院 · 东翼',129.48,-358.3,106,21,10,'hospital',pi/2-.17)
    c.block('医院西侧 · 科研楼',-61,-397,61,37,12,'modern',pi/2-.22)
    c.road([(-78,-267),(-69,-329),(-22,-338),(83,-357),(138,-372)],7.06,trees=True)
def tower(c):
    # North side of the old arch, estimated parcel, tender height to eave.
    b=Batch('开福 · 校舍','湘雅学术楼 · 弧角带窗与屋面维修')
    x,y,a=-12.72,-188.1,-.1
    l=Local(b,x,y,0,a)
    w,h=37.4,51.65
    c.reserve(x,y,w,24.51,a)
    l.box(2.4,0,h*.5,w-4.8,23.1,h,'ivory')
    l.box(0,1.4,h*.5,w,16.52,h,'white')
    for i in range(15):
        t=h/15;z=i*t
        l.box(2.46,-11.67,z+t*.58,w-5,.214,t*.513,'glass')
        l.box(w/2+.09,0,z+t*.57,.18,21.8,t*.57,'glass2')
        l.box(2.37,11.65,z+t*.58,w-5,.176,t*.512,'window2')
        for j in range(19):
            l.box(-13.1+j*1.738,-11.85,z+t*.579,.059,.104,1.93,'metal')
        for j in range(10):
            a0=j*pi/20;a1=(j+1)*pi/20
            X=-13.91-4.78*sin((a0+a1)/2)
            Y=-6.89-4.78*cos((a0+a1)/2)
            L=l.child(X,Y,z,0-(a0+a1)/2)
            L.box(0,0,t*.5,.812,.521,t,'ivory')
            L.box(0,-.293,t*.59,.779,.098,t*.52,'glass2')
        l.box(-18.91,1.46,z+t*.51,.081,16.27,t*.49,'mirr')
        for j in range(7):l.box(-19.06,-6+j*2.45,z+t*.5,.387,.46,t,'white')
        l.box(2.4,0,z+.12,w-4.67,23.47,.253,'white')
    for i in range(13):l.box(-6.4+i*.784,-12.42,h/2,.324,1.71,h,'white')
    l.box(0,2,h+.277,w+.19,16.52,.622,'gravel')
    for j in range(7):c.bld.emit(l,'plant',-8.4+j*2.49,5,h+.609)
    l.box(4,.54,h+1.38,11.57,6.38,2.72,'concrete')
    l.box(4,.54,h+2.77,11.88,6.8,.204,'trim')
    for t in [-1,1]:
        l.box(0,13*t,1.02,32,.109,2.04,'#5c8183')
        l.box(0,13*t,2.026,32.2,.21,.141,'white')
    o=b.finish();o['层数']=15;o['建筑高度']=h;o['状态']='维修项目已招标，围挡位置示意'
def north(c,d):
    for idx in (0,1,2,3,4,5,6,7,10,11,12,19,22,26):
        f=(6,7,6,6,7,6,6,6,0,0,7,7,6,0,0,0,0,0,0,5,0,0,6,0,0,0,5)[idx]
        block(c,d,idx,f,'dorm' if idx<13 else 'old',roof='tile' if idx in (2,6,7,1,19) else 'flat')
    for idx,f,m,n in [(13,5,'cs_brick','临街红砖教学楼'),(14,6,'cs_weathered','教学区南翼'),(15,5,'wall','口腔医学教学楼'),(16,6,'cs_brick','教学区 · 横楼'),(17,6,'concrete','东南侧实验楼'),(21,6,'cs_brick','历史建筑东侧 · 科研楼')]:
        articulated(c,n,d['buildings'][idx]['pts'],f,3.71,m,'other',.719,.31)
    block(c,d,18,4,'old');block(c,d,20,2,'brick')
    # Extensions visible on the campus cultural atlas but not fully surveyed in OpenStreetMap.
    for j,(x,y,w,z,f,sty,a) in enumerate([
        (-172,3,51,11,7,'dorm',.052),(-225,7.8,33,15,6,'dorm',.06),(-235,-32,36,12,6,'old',1.43),
        (-131,-93,44,14,7,'dorm',-.045),(-131,-121,44,15,7,'dorm',-.072),(-129,-162,38,14,7,'old',-.079),
        (-88,-176,29,14,6,'old',-.093),(-76,-94,18,21,5,'old',-.045),(-121,-20,47,10,6,'dorm',.049),
        (-131,28,42,14,6,'dorm',.07),(-74,18,47,13,7,'dorm',.13),(-49,59,34,17,6,'dorm',.22),
        (-39,89,37,14,6,'dorm',.198),(-30,146,39,11,6,'dorm',-.214),(22,146,38,14,5,'old',-.196),
        (17,92,36,14,5,'dorm',-.138),(8,53,34,14,6,'brick',-.148),(4,25,41,12,5,'red',-.11),
        (0,3,45,10,4,'old',-.147),(-2,-42,38,13,5,'old',-.104),(-6,-66.3,40,13,5,'brick',-.09),
        (91,141,39,14,6,'dorm',-.428),(115,112,81,12.8,7,'dorm',-.442),(119,81,74,13,7,'dorm',-.397),
        (124,42,63,15,5,'hospital',-.161),(107,12,48,14,5,'old',-.162),(88,-20,42,13,5,'old',-.167),
        (152,-26,39,15,5,'red',-.179),(155,4,21,16,5,'grey',0),(234,35,64,19,6,'lab',-.141),
        (233,67,39,12,5,'grey',-.544),(62,-117,40,12,4,'brick',-.114),(102,-129,27,13,5,'old',-.103),
        (79,-47,23,11,4,'brick',-.171),(-82,-135,14,42,5,'grey',-.046)]):
        c.block('生活与医学组团 · 补形 %02d'%(j+1),x,y,w,z,f,sty,a,roof='tile' if j in (0,3,7,9,14,18) else 'flat')
    for i,t in enumerate(d['roads']):
        if i==10:
            c.road([(-53.96,-208.1),(-53.52,-200.67),(-53.2,-187.56),(-53.33,-166),(-52.61,-140),(-45,-117),(-40.3,-83.5),*t['pts'][3:7]],8.26,'path',False,True,False)
            c.road(t['pts'][6:],6.68,'road',True,True,True)
            continue
        if i in (0,1,10,11,12,13,14,15,16,17,18,19,20,21,24):
            c.road(t['pts'],9.3 if i==10 else 6.8 if i in (0,1,17,20) else 4.82,'road',i not in (16,17,18,19,20),True,i in (0,1,10,11))
    lane(c,[(-276,-189),(-176,-197),(-56,-214),(181,-239),(245,-245)],11.4,False)
    lane(c,[(-276,-203),(-176,-211),(-68,-223),(181,-252),(245,-258)],11.45,False)
    lane(c,[(-53,-169),(-11,-172),(8,-175),(105,-185),(192,-193)],6.3,True,False)
    lane(c,[(-43,-121),(20,-124),(46,-131),(82,-135),(91,-113),(115,-98),(132,-103),(152,-108),(193,-116)],5.13,False,False)
    lane(c,[(8,-175),(7,-124),(27,-111),(63,-107),(65,-87),(89,-90),(115,-98)],4.5,False,False)
    lane(c,[(89,-90),(92,-60),(81,-57),(60,-54),(45,-53),(17,-27)],4.26,False,False)
    lane(c,[(64,-1),(159,-5),(181,-19)],4.56,True,False)
    lane(c,[(-87,-164),(-98,-119),(-96,-80)],4.45,False,False)
    path(c,[(-186,-54),(-185,-69),(-136,-73),(-96,-79)])
    park(c,[(6,-132,-.1,11),(-24,-115,-.07,14),(15,-143,-.09,20),(68,-142,-.092,7),(128,-148,-.095,14),(26,-39,-.02,5),(-75,-70,.126,8)])

def build(c):
    d=read(c);c.nature=.006
    c.exclude(rect(103,-91,37,19,-.114))
    c.exclude(rect(151,-70,24,15,.16))
    c.exclude(rect(20,-432,40,46,-.221))
    c.exclude(rect(68,-88,22,18,-.17))
    c.exclude(rect(-53,-178,20,61,-.1))
    gate(c);xiaoqian(c,d);auditorium(c,d);tower(c);north(c,d);redhall(c)
    lane(c,[(-257,-139),(-165,-144),(-109,-145),(-94,-161),(-53,-169)],5.41,True,False)
    lane(c,[(44,2),(41,31),(35,65)],4.51,True,False)
    path(c,[(60,-54),(56,-36),(61,-21),(64,-1),(74,27),(89,56),(140,53),(188,48)])
    path(c,[(-12,39),(33,38),(62,24),(123,25),(149,22),(189,19),(214,17),(271,10)])
    path(c,[(-127,-55),(-103,-53),(-105,-4),(-102,26),(-44,35),(-28,41),(-12,39)])
    path(c,[(82,-135),(116,-137),(123,-97)])
    path(c,[(-38,-78),(18,-80),(45,-79),(65,-87)])
    path(c,[(-65,-28),(-64,-52),(-60,-78),(-60,-121),(-46,-122)])
    # Benches below the plane trees. Leave ground-level views clear.
    b=Batch(G,'林荫路与木条座椅')
    random.seed(135)
    for j in range(12):
        y=-189+10.89*j;x=-53.16+max(0,y+140)*.178
        for i in [-1,1]:
            u=x+i*8.36
            if j not in [0,1,6,10] and not (i==1 and j in (2,3,4,5,8,9)):
                c.tree(u,y,10.4+2.3*sin(i*32+j*43))
                l=Local(b,u,y+2.8,0,pi/2*i-.14)
                for s in [-.65,.65]:
                    l.box(s,0,.198,.121,.477,.39,'concrete')
                    l.box(s,.215,.564,.067,.063,.53,'steel')
                for k in range(6):l.box(0,-.187+k*.079,.421,1.889,.067,.071,WOOD)
                for k in range(2):l.box(0,.189,.656+.129*k,1.889,.054,.11,WOOD)
    b.finish()
    c.camera('湘雅校门 · 湘雅路',(-55.66,-220.24,1.81),(-53.52,-200.67,4.59),24.5)
    c.camera('开福 · 三角地与湘雅路',(-194,-548,345),(-15,-30,9),29)
    c.camera('孝骞楼 · 红砖天井',(69.24,-87.1,1.93),(71,-71,5.27),19)
    c.camera('福庆礼堂 · 斜阳',(91.7,-97.3,2.7),(117,-74.4,5.8),22)
    c.camera('湘雅红楼 · 正立面',(21.64,-430.25,2.4),(28.09,-401.5,10.3),21)
    c.camera('大门 · 回望湘雅路',(-51.15,-179.1,3.51),(-53,-201,4.67),31)
    c.camera('孝骞楼与福庆礼堂',(40,-184,76),(83,-72,4),32)
    c.camera('林荫下的校道',(-53.2,-196,1.79),(-51,-151,3.2),19.5)
    c.camera('学术楼与湘雅路',(-84,-315,40),(-26,-192,24.4),32)
    c.camera('福庆礼堂 · 山墙',(157,-66,2.37),(139.2,-76.6,5.9),23)
    c.camera('孝骞楼 · 鸟瞰',(89,-107,37),(71,-72,6.5),30)
