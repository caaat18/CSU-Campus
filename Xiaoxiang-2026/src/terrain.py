"""Landscape measured on aerial plates 01 and 09. No aerial plate is used as a texture."""
from kit import tree,Batch,instances
from math import sin,cos,pi,atan2,hypot,ceil,tau
import shapely as sh
from shapely import Polygon,Point,LineString
import random,math
R=random.Random(2751)
U=R.uniform
def A(u,v):return (round((988-u)*.32,4),round((v-850)*.32,4))
def M(u,v):return (round((u-817)*1.36,4),round((991-v)*1.36,4))
def P(fn,pts):return [fn(*q) for q in pts]
def smooth(ps,n=2,closed=False):
    for _ in range(n):
        out=[] if closed else [ps[0]]
        for (x,y),(a,b) in zip(ps,ps[1:]+([ps[0]] if closed else [])):out.extend([(.78*x+.22*a,.78*y+.22*b),(.22*x+.78*a,.22*y+.78*b)])
        ps=out if closed else out+[ps[-1]]
    return ps
def shape(ps,fn=M,n=2):return Polygon(smooth(P(fn,ps),n,True)).buffer(0)
def line(ps,fn=M,n=2):return LineString(smooth(P(fn,ps),n))
def sample(l,d):
    p=l.interpolate(max(0,min(d,l.length)))
    a=l.interpolate(max(0,d-.04));b=l.interpolate(d+.04)
    return p.x,p.y,atan2(b.y-a.y,b.x-a.x)
def surface(b,g,z,m):
    for geom in sh.get_parts(g):
        if geom.is_empty or geom.area<.00001:continue
        for tri in sh.get_parts(sh.constrained_delaunay_triangles(geom)):
            if tri.area<.0000001:continue
            q=list(tri.exterior.coords)[:-1]
            if not tri.exterior.is_ccw:q.reverse()
            b.face([(x,y,z) for x,y in q],m)
def wall(b,l,z,h,m,w=.14):
    for p,q in zip(l.coords,list(l.coords)[1:]):
        b.beam((*p,z+h/2),(*q,z+h/2),w,h,m)
def road(ps,w=9,fn=M,n=2,trees=True,marks=True):
    path=line(ps,fn,n)
    roads.append((path,w,trees,marks))
    return path
def walk(ps,w=2.8,fn=M,n=2,mat='paving',z=.041):
    l=line(ps,fn,n);g=l.buffer(w/2)
    walks.append((g,mat,z))
    return l
def row(path,step,height,kind='tree',j=.35,gap=.02,mask=None):
    for i in range(round(path.length/step)):
        d=max(0,min(path.length,path.length*(i+.5)/round(path.length/step)+U(-j,j)))
        x,y,a=sample(path,d)
        x+=U(-j,j);y+=U(-j,j)
        if R.random()<gap or (mask is not None and mask.contains(Point(x,y))):continue
        tree(x,y,U(*height),kind)
def square(ps,fn=M,mat='paving',z=.02,n=0):
    g=shape(ps,fn,n);plazas.append((g,mat,z));return g
lands=[(156,82),(246,76),(273,264),(304,320),(356,390),(574,579),(550,833),(1015,844),(1204,817),(1380,839),(1380,954),(1167,958),(1189,1209),(648,1217),(646,1184),(600,1137),(371,1133),(293,900),(220,898),(220,593),(210,542),(136,362),(177,304)]
footprint=shape(lands,n=0)
west=P(M,[(573,1071),(574,1042),(584,1018),(583,995),(596,996),(597,1031),(613,1037),(647,1035),(676,1036),(688,1036)])
# Low wetland follows the south bank of the D block and returns behind the library.
import waterfront
shoreline=west+P(A,[(1507,638),(1448,645),(1370,634),(1315,619),(1321,574),(1288,532),(1240,496),(1178,472),(1106,458),(994,462),])+waterfront.bank+P(A,[(408,697),(386,687),(345,703),(319,729),(284,750),(233,747),(188,758),(170,775),(167,854),(96,898),(56,941),(38,994),(63,1061),(99,1082)])+[(276,89),(293,105),(300,131),(334,147),(386,151),(421,142),(454,105),(461,90),(447,62),(404,53),(374,40),(342,21)]+P(A,[(32,832),(207,555),(284,449),(377,371),(518,321),(620,309),(760,317),(862,344),(965,398),(1010,424),(1045,446),(1086,435),(1150,461),(1215,475),(1289,496),(1333,515),(1361,555),(1405,573),(1480,591),(1550,592),(1695,586),(1794,552),(1787,546),(1925,534)])+P(M,[(594,1071),(583,1073)])
main_lake=Polygon(smooth(shoreline,2,True)).buffer(0)
garden_island=shape(waterfront.islet,lambda x,y:(x,y),3)
lake=sh.union_all([main_lake.simplify(.055).difference(garden_island),shape([(351,479),(358,455),(398,453),(444,485),(464,518),(491,518),(508,545),(477,531),(446,548),(422,538),(417,505),(395,492)],M),shape([(576,859),(600,866),(590,888),(592,932),(584,959),(566,947),(576,918),(568,889)],M),shape([(1425,1475),(1435,1250),(1412,1038),(1421,777),(1501,548),(1478,359),(1426,145),(1398,-126),(1705,-165),(1826,1520)],M)])
roads=[];walks=[];plazas=[];treesafe=[];vehicles=[]
def bridge(b,p,q,w,mode=0):
    l=LineString([p,q]);L=l.length
    x,y,a=sample(l,L*.5)
    def block(d,t,z,sx,sy,sz,k):b.box(x+d*cos(a)-t*sin(a),y+d*sin(a)+t*cos(a),z,sx,sy,sz,k,a)
    block(0,0,-.41,L,w,.86,'stone')
    block(0,0,-.07,L,w,.21,'walk' if mode==1 else 'concrete')
    count=round(L/(2.22 if mode else 3.))
    span=L/count
    for sign in [-1,1]:
        t=(w*.5-.17)*sign
        block(0,t,.085,L,.36,.21,'stone')
        if L>44:
            from lamps import point, WARM
            # Flush marker lamps in the coping, including the two road bridges.
            block(0,t,1.104,L,.05,.024,'glow_rail')
            for j in range(1,count,4):
                u=-L*.5+j*span
                block(u,t,1.201,.218,.218,.085,'glow_walk')
                v=t-.19*sign
                point('桥面 · 侧灯',(x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),1.155),43,.122,WARM)
        for i in range(count+1):block(-L*.5+i*span,t,.605,.171,.171,1.15,'#987040' if mode else 'stone')
        for h in ([.32,.51,.69,.88,1.09] if mode else [.46,.74,1.06]):block(0,t,h,L,.087,.076,'#966f44' if mode else 'rail')
        for i in range(count):
            d=-L*.5+(i+.5)*span
            if mode:
                for s in [-1,1]:
                    b.beam((x+(d-.66)*cos(a)-t*sin(a),y+(d-.66)*sin(a)+t*cos(a),.58-s*.39),(x+(d+.66)*cos(a)-t*sin(a),y+(d+.66)*sin(a)+t*cos(a),.58+s*.39),.066,.082,'#836140')
                block(d,t,-.4,span-.12,.62,.42,'wall')
            elif i%2==0:block(d,t,-.69,4.91,.39,.46,'concrete')
    for i in range(1,max(2,round(L/14))):
        d=-L*.5+L*i/round(L/14)
        block(d,0,-1.55,1.15,w*.76,1.83,'stone')
    if mode:
        for i in range(1,round(L/.64)):block(-L*.5+i*.64,0,.039,.013,w-.31,.01,'#876f53')
        for i in range(1,round(w/.8)):block(0,-w*.5+i*.8,.04,L,.011,.01,'#947a5b')
def layout():
    # Blended transition to the more precise #7 survey in the teaching complex.
    for y in (19,36.6):
        road([(-604,y),(-97,y)],5.6,lambda x,y:(x,y),0,True,False)
        road([(104,y),(177,y)],5.6,lambda x,y:(x,y),0,True,False)
    road([(452,1458),(449,1006),(447,890),(186,513),(99,420),(-54,213)],8.2,A,1,False,False)
    road([(-2,711),(108,588),(186,507),(203,441),(383,300),(570,231),(772,241),(955,299),(1174,407),(1372,497),(1529,527),(1729,512),(1921,471)],12,A,3)
    road([(597,1080),(540,1092),(488,1118),(408,1115),(380,1100),(344,992),(350,967)],12)
    road([(1533,516),(1520,898),(1525,1462)],7.6,A,1,False,False)
    road([(609,748),(615,888),(640,1050),(650,1452)],6.6,A,1,False,False)
    road([(1317,670),(1305,839),(1289,1030),(1257,1454)],5.8,A,1,False,False)
    road([(-307,159),(-193,162),(-108,162),(122,163),(175,160)],6.7,lambda x,y:(x,y),1,True,False)
    road([(800,849),(798,881)],7,n=0,trees=False)
    road([(217,822),(501,825),(555,835),(736,845),(887,850),(994,854),(1161,834),(1315,829),(1386,840)],14)
    road([(189,803),(526,808),(550,816),(754,826),(998,830),(1187,809),(1376,816)],15)
    road([(514,978),(514,960),(518,848),(534,641),(540,571)],9)
    road([(543,1092),(546,1030),(549,918),(552,834),(561,572),(452,471),(350,389),(283,305),(242,77)],13)
    road([(315,971),(355,970),(400,970)],21,n=1)
    road([(400,829),(430,723),(421,638),(400,592),(354,548),(332,491),(337,430),(360,395)],11)
    road([(235,808),(232,603),(222,551),(150,365),(186,312),(159,81)],8)
    road([(216,615),(394,614)],7,n=0)
    road([(260,787),(415,787),(521,794)],6.4,n=0)
    road([(218,388),(288,378),(358,408)],6.2)
    road([(184,291),(265,285)],5,n=0)
    road([(1050,1024),(1065,998),(1112,968),(1176,926),(1205,838)],12,n=1)
    road([(1169,932),(1240,939),(1329,945),(1376,944)],7)
    road([(1035,1042),(1077,1025),(1139,1003)],7)
    road([(636,1086),(629,1201),(709,1212),(1080,1213),(1172,1198),(1165,1034),(1156,971)],8)
    road([(894,1137),(902,1208)],6.8,n=1)
    road([(778,1112),(778,1213)],6,n=1)
    road([(1029,1046),(1044,1095),(1074,1160)],6,n=2)
    road([(231,888),(381,890),(381,977)],8)
    road([(543,1226),(1386,1235)],10)
    road([(1164,975),(1341,967),(1409,967)],15)
    # Continuations of the library service lane and short entry links, read on aerials 1, 7 and 9.
    xy=lambda x,y:(x,y)
    road([(171.54,190),(170,205),(165,220)],8.2,xy,1,False,False)
    road([(-604,19),(-604,36.6)],6,xy,0,False,False)
    road([(174,117),(206,117),(218,116.9)],6.,xy,1,False,False)
    road([(174,140),(210,140),(262,140),(265,128),(265,98),(265,85),(275,75)],5.71,xy,2,False,False)
    road([(0,160),(0,206)],8.6,xy,0,False,False)
    road([(-104,161),(-105,203)],6.4,xy,0,False,False)
    # garden paths, waterfront promenade and the library west lawn
    walk([(985,504),(984,376),(982,336)],10,A,1,'walk',.046)

    import sys
    waterfront.roads(sys.modules[__name__])
    walk([(1307,638),(1447,686),(1666,699),(1814,644),(1846,713),(1822,879)],3.25,A,3,'#bc8a69')
    walk([(1276,827),(1327,799),(1416,761),(1477,762),(1524,777)],1.5,A,2)
    for q in [[(456,1039),(548,1094),(639,1149)],[(451,1043),(589,1087),(639,1149)],[(648,1233),(491,1167)],[(447,977),(642,981)]]:walk(q,1.25,A,1)
    walk([(120,40),(120,150)],3,lambda x,y:(x,y),0)
    walk([(462,475),(360,568)],4.5,M)
    walk([(232,589),(215,514),(192,432),(231,391)],2,M)
    walk([(610,1011),(633,1033),(673,1028),(681,1011)],3,M)
    square([(290,734),(456,729),(458,1290),(300,1285)],A,z=.016)
    square([(301,1177),(446,1173),(446,1268),(300,1268)],A,z=.018)
    square([(239,587),(381,587),(388,616),(246,616)],M,z=.014)
    square([(251,619),(399,619),(414,681),(401,779),(251,779)],M,z=.015)
    square([(420,602),(496,593),(521,637),(522,675),(428,672)],M,z=.018)
    square([(243,780),(406,780),(396,806),(243,806)],M,z=.019)
    square([(193,104),(261,104),(261,141),(193,141)],lambda x,y:(x,y),mat='paving',z=.035)
    square([(-68,-175),(-43,-175),(-43,-264),(-68,-264)],lambda x,y:(x,y),mat='asphalt',z=.028)
    square([(439,137),(598,125),(620,194),(592,223),(409,256),(348,246)],A,z=.022)
    square([(1055,22),(1198,11),(1155,356),(1091,321)],A,z=.017)
    square([(1280,341),(1444,335),(1423,482),(1278,432)],A,z=.018)
    for u,v,w,h in [(468,1000,67,17),(495,1032,67,16),(590,1155,78,19),(561,1257,75,19)]:
        square([(u-w/2,v-h/2),(u+w/2,v-h/2),(u+w/2,v+h/2),(u-w/2,v+h/2)],A,'concrete',.12)
def beds():
    b=Batch('06 地形、水系、岸线','梓泥湖与水系 / 斜岸与砌石')
    land=sh.box(-4000,-3700,4200,4300).difference(lake.buffer(1.6))
    surface(b,land.difference(waterfront.deckcut),0,'grass')
    waterfront.lower_path(b,land)
    for j,g in enumerate(sh.get_parts(lake)):
        if g.area<1:continue
        surface(b,g.buffer(1.7),-1.25,'water')
        n=0
        for poly in sh.get_parts(g.buffer(1.6)):
            if poly.area>250000:
                wall(b,poly.exterior,-2.,2.1,'bank',4.);continue
            for ring in [poly.exterior,*poly.interiors]:
                v=[]
                for x,y in ring.coords:
                    p=Point(x,y)
                    d=sh.shortest_line(p,g).coords[-1]
                    z=waterfront.SHELF*(1-min(1,max(0,(waterfront.deck.distance(p)-1.26)/1.92)))
                    v.append([(x,y,z),(d[0],d[1],-1.35)])
                for (a,h),(c,f) in zip(v,v[1:]):
                    b.face([h,f,c,a],'park')
        for rock in [g.exterior,*g.interiors]:
            wall(b,rock,-1.64,.8,'bank',.44)
            for i in range(int(rock.length/.44)):
                x,y,a=sample(rock,.44*i)
                b.box(x+U(-.08,.08),y+U(-.08,.08),U(-1.22,-1.02),U(.22,.63),U(.22,.53),U(.23,.64),R.choice(('bank','stone','#756c5b','#5a5943')),a+U(-.35,.35))
            n+=1
    b.finish()
def drawroads():
    global reserve
    b=Batch('07 道路与桥','主路、路肩与人行道')
    masks=[l.buffer(w/2,cap_style='flat') for l,w,t,k in roads]
    union=sh.union_all(masks).buffer(3.6).buffer(-3.6).simplify(.09)
    reserve=union.buffer(1.38)
    surface(b,union,.051,'asphalt')
    surface(b,union.buffer(1.3).difference(union),.090,'concrete')
    for part in sh.get_parts(union):
        for l in [part.exterior]+list(part.interiors):wall(b,l,.047,.112,'wall',.165)
    for k,(l,w,t,m) in enumerate(roads):
        if t:
            for side in [-1,1]:
                f=l.offset_curve(side*(w*.5+2.94))
                for p in sh.get_parts(f):
                    row(p,6.25,(5,9.7),'tree',.48,.115,reserve.union(lake))
        if m:
            for i in range(1,int(l.length/6.4)):
                x,y,a=sample(l,i*6.4)
                if any(m.contains(Point(x,y)) for j,m in enumerate(masks) if j!=k):continue
                b.box(x,y,.059,3.2,.119,.014,'yellow' if w>=11 else 'mark',a)
            if w>9:
                for side in [-1,1]:
                    for p in sh.get_parts(l.offset_curve(side*(w*.5-.45))):
                        wall(b,p,.055,.015,'mark',.097)
    for g,mat,z in plazas+walks:
        if mat in ('river_granite','river_rubber'):g=g.difference(union.buffer(.072))
        if mat is not None:surface(b,g.difference(lake),z,mat)
    for x,y,a,w in [(9,-170,-.41,12),(94,-195,.04,12),(-98,-135,.44,12),(-162,-78,.4,12),(-173,-55,pi/2,8),(244,-136,-.68,12),(276,-101,.77,12),(-111,19,0,6),(118,36,0,6),(0,192,0,14),(170,153,0,8),(167,184,0,8),(-346,29,0,11),(177,10,1.,8),(151,202,0,14)]:
        target=Point(x,y)
        axis,w,t,m=min(roads,key=lambda e:e[0].distance(target))
        x,y,a=sample(axis,axis.project(target))
        if not union.contains(Point(x,y)):continue
        for i in range(-int(w/.93),int(w/.93)+1):b.box(x-sin(a)*i*.453,y+cos(a)*i*.453,.068,3.6,.249,.014,'mark',a)
    b.finish()
    b=Batch('07 道路与桥','桥面、挑檐、石栏及栈桥木格')
    bridge(b,(0,-117),(0,-152.8),10.55,1)
    bridge(b,A(209,546),A(415,844),9.9)
    bridge(b,A(1533,538),A(1527,703),9)
    bridge(b,M(362,562),M(460,473),5.02,1)
    b.finish()
def landscape():
    # Keep the lawn open. Concentrate trees at corners, curves and the narrow north shore.
    wateredge=lake.buffer(3.92).difference(lake)
    block=reserve.union(lake.buffer(1.63)).union(sh.union_all([q for q,_,_ in walks])).union(sh.box(-8,-163,8,-115))
    for poly in sh.get_parts(lake.buffer(3.15)):
        if poly.area>260000:continue
        l=poly.exterior
        for i in range(int(l.length/3.16)):
            x,y,a=sample(l,i*3.16)
            if abs(x)<7 or block.contains(Point(x,y)) or (x>188 and x<280 and -38<y<101) or (275<x<461 and abs(y-47-.286*(x-289))<10):continue
            val=R.random()
            if 8<x<147 and -157<y<-74:val*=.34
            if val>.5:
                tree(x,y,U(4.8,9.8),R.choice(('tree','tree','willow','tree','tree','willow')))
            elif val>.41:tree(x,y,U(3,5.4),'red')
            if R.random()<.85:
                for j in range(R.randint(2,7)):
                    xx=x+U(-2.4,2.4);yy=y+U(-2.4,2.4)
                    if not block.contains(Point(xx,yy)):tree(xx,yy,U(.58,2.18),'bush' if val<.91 else 'azalea')
    for u,v,h,kind in [(336,748,11,'willow'),(356,693,8,'willow'),(439,689,10,'willow'),(495,641,9,'willow'),(757,419,7.8,'willow'),(959,461,7,'willow'),(1047,408,11,'tree'),(1019,432,8,'tree'),(1178,417,8,'tree'),(728,555,6.6,'tree'),(1650,781,8.5,'tree'),(1757,719,8,'tree'),(885,92,6,'tree'),(1047,164,9,'tree'),(1030,110,7,'tree'),(685,231,6,'tree'),(601,254,7,'tree'),(374,828,10,'tree')]:
        tree(*A(u,v),h,kind)
    for x,y,h in [(65,-106,10),(82,-95,8),(96,-88,13),(99,-84,8),(105,-80,7),(110,-71,12),(126,-19,9),(71,-119,3.5),(129,3,8),(155,-73,9),(115,-106,8)]:
        if not block.contains(Point(x,y)):tree(x,y,h)
    for i in range(64):
        x,y=A(U(321,935),U(275,361))
        if not block.contains(Point(x,y)):tree(x,y,U(.68,2.4),'bush' if i%9 else 'azalea')
    for ps in [[(350,218),(513,196),(677,200),(685,13)],[(699,15),(1066,18)],[(1108,29),(1097,263)],[(1460,10),(1411,401)],[(1152,24),(1133,329)],[(460,990),(445,1250)],[(657,924),(650,1220)],[(1294,940),(1258,1243)],[(453,893),(833,897)],[(1125,898),(1439,902)]]:
        row(line(ps,A),5.3,(4.5,8.5),'tree',.35,.08,block)
    for a in (656,690,1129,1160):
        row(line([(a,901),(a,952)],A),3.56,(1.5,3.5),'bush')
    for x in [131,143,155,167,-113,-128,-139,-150,-164]:
        for y in (27.3,):
            tree(x,y,U(5,8))
    for l in [line([(609,1035),(677,1033)],M),line([(829,1117),(891,1134)],M),line([(911,1076),(924,1068)],M),line([(1080,873),(1147,868)],M)]:
        row(l,5.8,(9,14),'poplar',mask=block)
def build():
    from kit import trees
    pre=len(trees)
    layout();beds();drawroads();landscape()
    def bad(x,y,*args):
        if x>23 and hypot(max(0,x-35.8),y+33.55)<87 and y<-30:return True
        if x<-23 and hypot(min(0,x+42.8),y+55.6)<64 and y<-52:return True
        if (193<x<261 and 103<y<141) or (-68<x<-43 and -264<y<-175):return True
        return reserve.contains(Point(x,y))
    sh.prepare(reserve)
    trees[pre:]=[t for t in trees[pre:] if not bad(*t)]
    wet=lake.buffer(.2)
    trees[:]=[t for t in trees if not wet.contains(Point(t[:2])) and not (abs(t[0])<5.1 and -155<t[1]<-116)]
