"""Lakeside planting, grass margins, paths and street furniture."""
import math,random,shapely as sh
from math import sin,cos,pi,sqrt,tau
from kit import tree,instances,trees,Batch
import terrain as t, districts
from terrain import sample,A,M,Point
R=random.Random(142)
U=R.uniform
G='08 路灯、岸草与铺装细节'
def light():
    b=Batch(None,'校园弯臂灯')
    b.cyl((0,0,.03),(0,0,.58),.177,'rail',8,.14)
    b.cyl((0,0,.26),(0,0,6.78),.111,'steel',8,.072)
    for j in range(7):
        a0=j*pi/14;a1=(j+1)*pi/14
        b.cyl((.85-.85*cos(a0),0,6.78+.85*sin(a0)),(.85-.85*cos(a1),0,6.78+.85*sin(a1)),.068,'metal')
    b.box(1.13,0,7.63,.88,.095,.116,'metal')
    b.box(1.57,0,7.615,.79,.334,.14,'steel')
    b.box(1.59,0,7.52,.737,.276,.054,'glow_street')
    b.box(.125,0,2.82,.07,.34,.43,'#306783')
    b.box(.168,0,2.84,.015,.23,.076,'white')
    return b.finish(source=True)
def frond(idx):
    b=Batch(None,'水边草丛')
    for j in range(70):
        a=j*2.3999632
        r=U(.015,.36);x=cos(a)*r;y=sin(a)*r
        h=U(.23,.71)*(1.13-r)
        u=U(.015,.035)
        c,s=sin(a)*u,cos(a)*u
        pp=(x-s,y-c,-.07);q=(x+s,y+c,-.07)
        base=R.choice(['#485025','#536424','#70762a','#a49942','#838939'])
        for m in range(1,4):
            u=m/3
            dx=x+.31*cos(a)*u*u;dy=y+.31*sin(a)*u*u
            ii=(dx-s*(1-u*.9),dy-c*(1-u*.9),h*u);jj=(dx+s*(1-u*.9),dy+c*(1-u*.9),h*u)
            b.face([pp,q,jj,ii],base)
            pp,q=ii,jj
        if idx and j%8==0:
            b.cyl((x,y,0),(x+.14,y,.75),.009,'#b6a55c',4)
            b.cyl((x+.14,y,.75),(x+.19,y,.91),.024,'#ddcd80',4)
    return b.finish(source=True)
def build():
    b=Batch(G,'廊道、花池与岸线')
    mask=sh.union_all([t.lake.buffer(1.62),t.reserve,districts.built.buffer(1.11)]+[q for q,m,z in t.walks])
    sh.prepare(mask)
    pts=[]
    for l,w,tx,k in t.roads:
        if l.length<52:continue
        n=round(l.length/(36 if k else 41))
        for i in range(n):
            x,y,a=sample(l,l.length*(i+.5)/n)
            for side in ([1,-1] if w>=11 else [1]):
                xx=x+sin(a)*side*(w/2+.86);yy=y-cos(a)*side*(w/2+.86)
                if t.lake.contains(Point(xx,yy)) or districts.built.contains(Point(xx,yy)):continue
                h=1 if k else .76
                pts.append(((xx,yy,.08),(0,0,a+pi*.5*side),(h,h,h)))
    instances(G,'弯臂路灯',light(),pts)
    import lamps
    lamps.roads(pts)
    # Wind-tossed rushes below the water line. No planting in the middle of the water.
    fr=[[],[]]
    for poly in sh.get_parts(t.lake):
        if poly.area>260000:continue
        bank=poly.exterior
        for j in range(round(bank.length/.47)):
            x,y,a=sample(bank,j*.47)
            if t.reserve.contains(Point(x,y)) or (abs(x)<5.35 and -149<y<-98):continue
            q=sin(.31*x+.61*y)+sin(.82*y-.21*x)+sin(.47*x-.34*y)*.7
            if q<.19:continue
            size=U(.52,1.25)
            fr[1 if q>1.4 else 0].append(((x+U(-.28,.28),y+U(-.26,.26),-1.26),(U(-.11,.11),U(-.14,.14),U(0,tau)),(size,size,size*U(.62,1.7))))
    for i,pts in enumerate(fr):instances(G,'芒草 / '+str(i),frond(i),pts)
    # A few willow groups and shelter trees at measured breaks in the lake walk.
    for x,y,h,k in [(38,-136,6.4,'willow'),(63,-135,10.4,'willow'),(69,-134,6.7,'willow'),(93,-121,9,'willow'),(138,-84,7.4,'willow'),(163,-63,7.9,'willow'),(154,-75,8.4,'tree'),(149,-73,9.25,'tree'),(130,-106,7.5,'tree'),(140,-96,7.6,'willow'),(124,-97,7.3,'willow'),(127,-87,5.3,'red'),(-9,-138,11,'willow'),(-18,-147,10,'tree'),(-23,-144,9.7,'tree'),(13,-150,10,'tree'),(269,107,9.3,'willow'),(273,107,12,'willow'),(280,106,11,'willow'),(287,109,9.5,'willow'),(282,106,6.6,'willow'),(274,110,7.4,'willow'),(270,103,11.3,'willow'),(298,113,8.5,'willow'),(191,106,7,'tree')]:
        for dx,dy in [(0,0),(1,3),(-1,5),(2,8),(-4,8),(-5,-1)]:
            if not mask.contains(Point(x+dx,y+dy)):
                tree(x+dx,y+dy,h,k);break
    # Formal axes, bicycle shade and the triangular garden behind the library.
    for ps in [[(189,47),(190,102),(190,147)],[(189,146),(230,146),(262,144),(276,122)],[(244,108),(262,107),(270,114)],[(111,10),(108,99),(104,147)],[(133,44),(138,77),(134,107),(139,139)],[(172,46),(171,116),(168,151)],[(149,8),(151,-19),(144,-38)],[(126,-23),(130,-6),(144,3),(166,-2)],[(96,153),(60,151),(-99,154)],[(280,6),(298,39)],[(277,73),(294,88)],[(198,-33),(208,-36),(234,-38)],[(95,-240),(93,-196),(80,-181)]]:
        path=sh.LineString(ps)
        t.row(path,6.2,(5.5,10.4),'tree',.81,.14,mask)
        t.row(path,1.5,(.8,2.7),'bush',.71,.08,mask)
    for x,y in [(143,45),(157,69),(148,103),(161,122),(145,123),(159,36),(264,141),(283,124),(136,-75),(154,-36),(16,-143),(-23,-152),(109,-113),(149,-65)]:
        for i in range(18):
            u=x+U(-6,6);v=y+U(-4,4)
            if not mask.contains(Point(u,v)):tree(u,v,U(.46,1.68),'bush' if i>7 else 'azalea')
    for x,y,a in [(142,52,.08),(148,92,.16),(151,111,.42),(155,132,1.78),(169,102,.94)]:
        for k in range(3):b.box(x,y,.32+k*.56,9-2*k,2.3-k*.42,.64,'concrete' if k<2 else 'steel',a)
    for x,y in [(156,98),(162,130),(132,68)]:
        tree(x,y,U(7.3,9.2),'tree')
    # Entry apron tiles, red pedestrian ribbons and directional garden paths.
    for j in range(21):b.box(188,-30+j*8,.027,14.46,.037,.012,'stone')
    for i in range(6):b.box(181+i*2.8,48,.026,.026,157,.012,'stone')
    for j in range(9):b.box(226,107+4*j,.04,65,.035,.012,'stone')
    for i in range(16):b.box(196+i*4,122,.041,.038,36,.012,'stone')
    # Pathways in the sports precinct, secondary lots and ramp junctions.
    for ps,w in [([(254,787),(252,631),(273,602)],4), ([(230,609),(235,584),(231,534),(235,493)],3.4), ([(254,491),(334,492)],3), ([(233,522),(346,521)],2.46), ([(334,493),(345,528),(372,566)],3.5), ([(411,623),(426,667),(485,681),(521,680)],5), ([(425,678),(482,738),(505,794)],2.35), ([(419,783),(478,744),(518,691)],2.6), ([(312,811),(343,839),(357,873)],9.31), ([(536,901),(413,905),(386,954)],2.81), ([(604,956),(599,884),(727,882),(735,957)],4.23), ([(465,862),(509,898),(517,918)],2.33), ([(615,1069),(677,1065),(695,1038)],2.7), ([(1163,929),(1174,900),(1234,874),(1322,864)],3.4), ([(1286,918),(1311,939),(1355,951)],3.4), ([(1045,1056),(1063,1100),(1134,1081)],3.22)]:
        poly=t.line(ps).buffer(w*.5).difference(mask)
        t.surface(b,poly,.043,'paving')
    for x,y in [(117,-30),(-101,-53)]:
        L=sh.LineString([(x,y),(x,10)])
        t.surface(b,L.buffer(2).difference(t.reserve),.033,'paving')
    # Mature trees in the sports grounds follow the footways, leaving the track and courts clear.
    for ps in [[(254,627),(252,774)],[(282,781),(393,779)],[(404,767),(415,742)],[(249,590),(355,591)],[(261,609),(385,609)],[(520,684),(500,773)],[(437,678),(496,682)],[(337,540),(375,574)],[(246,877),(309,882)],[(361,909),(375,970)],[(451,921),(502,930)],[(173,281),(253,278)],[(245,295),(236,329)],[(1000,878),(984,889)],[(1032,890),(1102,874)],[(1194,848),(1301,843)],[(1190,940),(1331,950)]]:
        t.row(t.line(ps),6.2,(5.7,10.7),'tree',.62,.12,mask)
    for ps in [[(425,765),(468,746),(488,697)],[(229,314),(232,273)],[(402,938),(436,952),(483,930)],[(731,841),(767,847)]]:
        t.row(t.line(ps),6.1,(7.2,10.9),'poplar',.45,.22,mask)
    # Narrow planting islands and queue area separating car and coach stalls.
    for x,y,L in [(222.6,130,16.55),(244.6,130,16.55),(211.8,129.5,15.9),(253.9,131.8,10.75)]:
        b.box(x,y,.145,2.03,L,.24,'stone');b.box(x,y,.235,1.78,L-.35,.21,'hedge')
        for j in range(9):
            tree(x+U(-.25,.25),y+(j/8-.5)*(L-1.),U(.62,1.18),'bush',.29)
        for d in (-.27,.29):tree(x,y+d*L,U(4.4,7.2),'tree',.26)
    for ps in [[(179,79),(178,110)],[(180,123),(180,137)],[(180,148),(178,178)],[(182,173),(204,168),(251,168)],[(123,171),(20,171),(-85,171)],[(0,184),(158,184)],[(111,215),(160,215)]]:
        t.row(sh.LineString(ps),5.7,(6.3,10.2),'tree',.38,.09,mask)
    # Open plots, surveyed visually on map 09. Distribute broken tree rows outside the track.
    for ps in [[(261,793),(390,795)],[(266,802),(393,802)],[(241,625),(242,773)],[(266,774),(294,774)],[(396,752),(392,704)],[(446,800),(510,801)],[(403,962),(490,962)],[(394,850),(509,860)],[(725,862),(607,856)],[(572,1130),(372,1121)],[(675,1201),(1150,1195)],[(791,1194),(877,1193)],[(1161,983),(1167,1147)]]:
        t.row(t.line(ps),6.67,(5.3,10.7),'tree',.81,.2,mask)
    for ps in [[(437,688),(504,687),(496,797),(410,793),(432,738)],[(377,844),(508,854),(502,962),(393,961)],[(179,88),(236,84),(243,126),(174,129)],[(212,212),(248,206),(257,273),(224,273)],[(275,408),(335,427),(327,474),(308,467)],[(997,1144),(1023,1134),(1036,1174),(996,1177)],[(1235,851),(1304,838),(1300,880),(1235,884)]]:
        poly=t.shape(ps,n=1).difference(mask)
        t.surface(b,poly,.011,'meadow')
        for j in range(22):
            x,y=U(poly.bounds[0],poly.bounds[2]),U(poly.bounds[1],poly.bounds[3])
            if not poly.contains(Point(x,y)):continue
            for a in range(5):tree(x+U(-.95,.95),y+U(-.98,.98),U(.22,1.15),'bush')
    # Hand laid tiles and benches in the stadium fan zone.
    for i in range(18):
        x,y=M(255+i*8,600);b.box(x,y,.023,.035,27.9,.008,'concrete')
        if i%2==1:
            for z in [.45, .75]:b.box(x,y-10.2,z,2.02,.52 if z<.5 else .09,.105,'wood')
            for u in [-.71,.71]:b.box(x+u,y-10.22,.265,.08,.39,.42,'rail')
    for j in range(15):
        x,y=M(275,632+9.1*j)
        b.box(x-7,y,.023,46,.043,.011,'concrete')
    b.finish()
    # Exclude the outer edge of both the bowl and the cantilever clear span.
    cx,cy=M(345,698)
    ex=sh.Polygon([(cx+cos(a)*(56+12.32*sin(a)**2+1.32*(22.7-4.6*cos(a))),cy+sin(a)*112.1) for a in (tau*i/192 for i in range(192))])
    ex=ex.union(sh.box(cx-102.8,cy-66,cx-50,cy+66)).buffer(2.8)
    sh.prepare(ex)
    trees[:]=[p for p in trees if not (abs(p[0]-cx)<110 and abs(p[1]-cy)<118 and ex.contains(Point(p[:2])))]
