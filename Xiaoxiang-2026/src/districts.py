"""Academic precincts. Footprints traced from plates 09 and 01. Sections and edge details inferred."""
import terrain as t
from terrain import A,M,shape,row,walk,Point
from math import cos,sin,pi,atan2,hypot,tau,radians
from kit import Batch,tree,trees
import random,shapely as sh
rng=random.Random(393)
U=rng.uniform
CO='05 沿湖院系与校区外围'
masses=[]
def wing(b,p1,p2,w,n,style=0,h=4.,roof=None):
    # Local X is the long axis. An extra extrusion around the band glazing forms real shadow reveals.
    l=hypot(p1[0]-p2[0],p1[1]-p2[1])
    a=atan2(p2[1]-p1[1],p2[0]-p1[0]);c,s=cos(a),sin(a)
    def pt(x,y):return p1[0]+c*x-s*y,p1[1]+s*x+c*y
    def box(x,y,z,u,v,f,k):
        xx,yy=pt(x,y);b.box(xx,yy,z,u,v,f,k,a)
    masses.append(sh.Polygon([pt(x,y) for x,y in [(0,-w/2),(l,-w/2),(l,w/2),(0,w/2)]]))
    base=['wall','ivory','concrete','stone','ivory','wall'][style]
    edge=['trim','white','wall','concrete','white','ivory'][style]
    H=n*h+.57
    roof=roof or rng.choice(['roof','gravel','stone','concrete','#94908a','#626569'])
    box(l/2,0,H/2,l,w,H,base)
    box(l/2,0,.43,l+.16,w+.16,.86,'dark')
    box(l/2,0,H-.04,l+.59,w+.59,.32,edge)
    box(l/2,0,H+.16,l-.09,w-.09,.16,roof)
    for axis in range(2):
        W,L=(w,l) if axis==0 else (l,w)
        for sg in (-1,1):
            def slab(x,y,z,u,v,f,k):
                if axis:box(l*.5+y*sg,x-w*.5,z,v,u,f,k)
                else:box(x,y*sg,z,u,v,f,k)
            slab(L/2,W/2,H+.495,L+.27,.23,.74,edge)
            slab(L/2,W/2,H+.9,L+.39,.36,.072,'stone')
            if axis and style in (1,2) and sg<0:
                slab(L*.54,W/2+.05,H*.51,L*.28,.16,H*.86,'window')
                continue
            slots=max(2,round((L-1)/[3.66,3.2,4.38,5.6,2.79,3.9][style]))
            pitch=(L-1.32)/slots
            for i in range(n):
                z=(i+.54)*h
                if style in (0,2,3,5):
                    slab(L/2,W/2+.09,z,L-1.3,.16,2.59,'window3' if style!=3 else 'mirr')
                    slab(L/2,W/2+.12,z+1.38,L-.95,.41,.16,edge)
                if style==3:slab(L/2,W/2+.16,z-1.54,L-.64,.54,.12,'steel')
                for j in range(slots):
                    x=.66+(j+.5)*pitch
                    if style==1 and i<n-1 and (j+sg)%8==3:continue
                    k=rng.choice(('window','window2','window3','glass','glass2','window','mirr'))
                    v=pitch*(.66 if style in (1,4) else .91)
                    slab(x,W/2+.19,z,v,.088,h*(.69 if style in (1,4) else .626),k)
                    slab(x,W/2+.252,z,.065,.076,2.5,edge)
                    if style!=3:slab(x,W/2+.264,z+.61,v,.07,.061,'steel')
                    if style==2 and j%4==1 and i%2==1:
                        slab(x,W/2+.43,z-1.43,1.08,.59,.69,'trim')
                        slab(x,W/2+.74,z-1.42,.86,.08,.54,'roof')
            for j in range(slots+1):
                if style==3 and j%2:continue
                slab(.66+j*pitch,W/2+.21,H/2,.23 if style!=1 else .53,.44,H-.08,edge)
            if not axis and sg<0 and L>24:
                slab(L*.413,W*.5+.32,H*.48,4.14,.78,H*.958,'mirr')
                for dx in (-2.28,2.28):slab(L*.413+dx,W*.5+.5,H*.51,.53,1.1,H*1.04,edge)
                slab(L*.413,W*.5+1.82,4.44,6.6,4.05,.39,edge)
                for dx in (-2.86,2.86):slab(L*.413+dx,W*.5+3.14,2.19,.32,.32,4.38,'concrete')
                for step in range(4):
                    slab(L*.413,W*.5+3.18+step*.4,.4-step*.1,6.06,.48,.21,'stone')
    if l>24:
        box(.74*l,.04*w,H+1.58,6.55,w*.42,2.81,base);box(.74*l,.04*w,H+3.02,6.93,w*.42+.33,.16,'roof')
        for i in range(min(round(l/11),7)):
            x=3+i*1.89
            box(x,w*.25,H+.77,1.47,1.36,1.12,'trim')
            xx,yy=pt(x,w*.25)
            b.cyl((xx,yy,H+1.33),(xx,yy,H+1.42),.56,'roof',10)
        for i in range(int(l/4)):
            box((i+.5)*4,0,H+.244,.041,w-.24,.014,'dark')
        for i in range(1,round(w/4)):box(l*.5,(i/round(w/4)-.5)*w,H+.246,l-.23,.044,.014,'dark')
def group(name,specs,style=0,fn=M):
    b=Batch(CO,name)
    for u,v,f,g,w,n,*extra in specs:
        wing(b,fn(u,v),fn(f,g),w,n,*(extra or [style]))
    b.finish()
def quad(name,u0,v0,u1,v1,w,n,sty=0,angle=0,missing=0):
    a=radians(angle);c,s=cos(a),sin(a)
    p=M((u0+u1)/2,(v0+v1)/2);x=(u1-u0)*.68;y=(v1-v0)*.68
    def pt(i,j):return p[0]+i*c-j*s,p[1]+i*s+j*c
    b=Batch(CO,name)
    items=[((-x,-y+w/2),(x,-y+w/2)),((-x,y-w/2),(x,y-w/2)),((-x+w/2,-y+w),(-x+w/2,y-w)),((x-w/2,-y+w),(x-w/2,y-w))]
    for i,(m,k) in enumerate(items):
        if i+1==missing:continue
        wing(b,pt(*m),pt(*k),w,n-(1 if i==3 and sty in (2,4) else 0),sty)
    for i in range(max(3,round(x*.36))):
        tree(*pt(U(-x+w+1,x-w-1),U(-y+w+1,y-w-1)),U(3,8.22))
    b.finish()
def build():
    # South bank, read at higher resolution on the orthogonal aerial.
    group('南岸东段 · 白色院楼及连廊',[
      (342,47,593,47,15.8,5,1),(343,153,585,153,16.4,5,1),
      (378,67,378,130,22.3,5,1),(575,62,575,140,17.3,5,1),
      (464,54,464,147,12.2,4,3)],1,A)
    group('南岸中段 · 斜向多院楼',[
      (1194,62,1488,62,20.4,6,0),(1195,160,1417,160,15.3,6,0),
      (1192,249,1392,266,13.45,5,0),(1190,337,1350,405,15.28,5,0),
      (1213,86,1209,337,13,5,0),(1437,87,1333,389,11,5,3),
      (1330,77,1294,372,7.5,4,3)],0,A)
    group('南岸西段 · 曲轴庭院及青顶',[
      (1537,56,1658,63,16,5,4),(1533,146,1641,149,21,4,1,4,'greenroof'),
      (1538,83,1534,207,12,4,1),(1509,251,1719,260,19,5,1),
      (1511,262,1486,381,17.6,5,1),(1715,283,1722,384,15,4,4,4,'greenroof'),
      (1477,381,1641,424,21,5,1),(1640,423,1781,420,19.8,5,1)],1,A)
    # North of the ring road and the two lots to the west of the teaching wings.
    quad('综合实验楼 · 内院',692,896,739,950,14.25,5,2,0,4)
    group('综合实验楼 · 东端',[(735,898,735,947,11.3,5,2),(710,937,733,937,10.3,3,3)])
    quad('西北地块 · 围合主楼',598,891,671,941,15.54,6,0)
    group('西北地块 · 通高玻璃门厅',[(617,930,645,930,19,6,3),(654,900,653,933,10.1,4,1)])
    # The East plot is now the operating canteen. Reserve its full outline here
    # so planting, circulation and light poles see it before canteen.build().
    from canteen import footprint
    masses.append(footprint())
    group('西侧临水新楼 · 西院',[(640,991,679,991,14.12,5,4),(647,1019,677,1019,11.7,4,1),(676,993,676,1018,11.46,5,1),(642,996,642,1021,13,4,3)])
    # Northeast academic belt beyond the library and foot of the nine-span bridge.
    quad('九孔桥北侧 · 独院楼',1147,848,1186,887,10.4,4,1,19)
    group('东门南侧 · 折角院落',[(1211,929,1289,928,17.2,5,0),(1278,900,1284,923,15.71,6,1),(1218,913,1284,896,12.5,4,3)])
    group('东门北侧 · 临江院楼',[(1339,847,1345,876,14.3,4,1),(1348,874,1370,867,13.5,4,0),(1329,896,1360,921,14.6,4,1),(1365,881,1367,938,12.06,4,3)])
    group('东门接待与展示空间',[(1209,858,1233,858,13.66,3,4),(1304,884,1308,921,16.6,2,0)])
    # East bank angled blocks. Each row is deliberately rotated to follow the bank.
    group('东南岸 · 组团 1',[(1078,1014,1114,996,12.5,4,3),(1079,1024,1121,1020,14.3,4,1),(1113,991,1116,1024,9.6,4,0),
      (1087,1057,1139,1041,12.2,5,3),(1094,1072,1147,1056,14.2,5,1),(1087,1033,1095,1071,10.4,4,1)])
    group('东南岸 · 组团 2',[(1064,1117,1119,1099,14.64,5,0),(1076,1142,1129,1124,14.4,6,0),(1089,1174,1139,1158,14,5,0),
      (1102,1196,1148,1183,11.7,5,0),(1068,1119,1097,1190,10.65,5,3),(1116,1105,1146,1189,11.7,5,3)])
    group('东南岸 · 沿街院楼',[(1130,1089,1152,1083,17.6,7,1),(1148,1092,1156,1141,14.05,6,1),(1154,1153,1164,1198,13.3,5,0)])
    # North sports peninsula and the two service roofs along the west boundary.
    quad('北端院楼 · 中庭',167,144,226,196,13.27,6,0,8)
    group('北端院楼 · 辅楼与科研空间',[(180,220,187,273,16.12,5,4),(202,216,206,268,12.06,6,3),(168,350,237,344,13.2,5,0),(181,387,223,368,18.16,4,1),(218,368,240,369,14.6,4,3)])
    group('西界 · 场馆与服务用房',[(253,870,349,870,38.2,2,3,5.1,'#979694'),(327,902,345,969,46,2,4,6.77,'#678ba4'),(338,971,367,967,18.6,3,2)])
    group('西界 · 中轴服务亭',[(536,993,560,993,12,2,2),(531,1039,557,1039,18.7,2,0)])
    # Finished portions and paths around the footprints. Cut the roads and filter stray tree trunks.
    global built
    built=sh.union_all(masses)
    paving=built.buffer(4.2,join_style='mitre').difference(t.lake.buffer(1.86)).difference(t.reserve)
    b=Batch(CO,'院系散水、广场与踏步')
    t.surface(b,paving,.024,'paving')
    for j,spec in enumerate([[(282,865),(281,887)],[(345,877),(358,896)],[(414,1073),(507,988)],[(606,960),(738,956)],[(598,878),(742,873)],[(640,1032),(682,1035)],[(1122,902),(1168,908)],[(901,1174),(1028,1164)],[(1244,905),(1228,877)],[(180,206),(252,197)],[(227,145),(240,85)]]):
        p=t.line(spec);t.surface(b,p.buffer(1.82).difference(built).difference(t.lake.buffer(1)),.034,'concrete')
    for q in sh.get_parts(built.buffer(6.68)):
        row(q.exterior,5.95,(4.5,8.23),j=.78,gap=.32)
    b.finish()
    avoid=sh.union_all([built.buffer(.82),t.lake.buffer(.72),t.reserve])
    sh.prepare(avoid)
    trees[:]=[q for q in trees if not avoid.contains(Point(q[0],q[1]))]
