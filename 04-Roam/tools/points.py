"""Gameplay hubs, capture anchors, interaction approach. Input x, north, sight x, north."""
import cv2,numpy as np,math,json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
districts={
'yuelu':('岳麓山',[
('南校门',283.7,-723.5,281,-706,'gate',.136),
('和平楼',268,-6,265,22,'class',.20),
('本部图书馆',211,-197,210,-155,'library',.235),
('荷花池',39,144,53,162,'cafe',.04),
('升华大道',9,-24,10,-11,'landmark',.085),
('观云池',248,-401,210,-155,'landmark',.03),
('运动场',-153,29,-139,100,'range',.04),
('往麓南 · 麓山南路',283.7,-715,283,-723,'lunan',-.03)]),
'xiaoxiang':('潇湘',[
('东门',771,172,734,153,'gate',.096),
('九孔桥',415,86,250,39,'landmark',.05),
('图书馆',173,38,212,43.3,'library',.303),
('D 座',0,-135,0,-51,'studio',.107),
('滨水步道',99,-134,141,-88,'landmark',.04),
('情人坡',114,-112,146,-84,'landmark',.04),
('一食堂',-114,30.7,-144,-19,'cafe',.21),
('体育场',-605,454,-678,441,'range',.057),
('宿舍建设区',-386,-98,-359,-20,'landmark',.14),
('A 座',0,109,0,119,'class',.17),
('B 座',23,46,23,71,'study',.20),
('C 座',-12,18,0,0,'gallery',.18),
('数学与统计学院',362,-238.4,373,-233.9,'math',.24),
('物理学院',349.1,-206.9,360.3,-202.4,'physics',.24),
('往麓南 · 清水路',-356,517,-356,528,'lunan',-.035),
('建筑与艺术学院',352.55,-88.65,366.72,-82.93,'art',.22)]),
'lunan':('麓南',[
('半月湖',172,168,140,186,'landmark',.02),
('文法楼',98,145,90,98,'class',.095),
('荷风亭',165,222,140,186,'cafe',.006),
('升华园',-179,-61,-143,-45,'landmark',.025),
('楚怡路',91,299,118,350,'library',.095),
('南校体育场',201,45,242,75,'range',.025),
('往岳麓山 · 楚怡路',42.8,557,42,567,'yuelu',-.03),
('往潇湘 · 升华园南',-.2,-373,-9,-384,'xiaoxiang',-.04),
('第二教学楼',154,285,154,314,'study',.18)]),
'tianxin':('天心',[
('铁路园',116,58.2,95,58,'landmark',.047),
('世纪楼',-73.3,84,-73.5,132,'class',.34),
('西大门',-346.3,91.7,-309.4,91.7,'gate',.19),
('图书馆',-97,92,-97,76,'library',.22),
('梧桐路',5,93,77,94,'cafe',.03),
('田径场',-271,247,-364,271,'range',.06)]),
'xinglin':('杏林',[
('福庆楼',129,-86,128,-21,'landmark',.176),
('南门',146,-211.4,145,-197,'gate',.116),
('文化长廊',75.9,-71.8,73.6,-56.8,'cafe',.04),
('湘雅图书馆',-17.9,27.7,-47.8,56,'library',.208),
('孝骞楼',125.7,76,125.7,40,'class',.20),
('湘雅四贤',-7.3,87,-7,107,'landmark',.10),
('田径场',-96.8,-130,-100,-174,'range',.044)]),
'kaifu':('开福',[
('湘雅校门',-55.66,-220.24,-53.52,-200.67,'gate',.113),
('孝骞楼',69.2,-87.1,71,-71,'class',.22),
('福庆礼堂',157,-66,139.2,-76.6,'library',.19),
('湘雅红楼',21.6,-430,28,-401,'landmark',.137),
('湘雅路',-50,-178,-53,-201,'cafe',.08),
('林荫道',-54,-144,-55,-110,'range',.03)])}
result=[]
for k,(cn,records) in districts.items():
 h=json.loads((root/'work'/(k+'.head')).read_text())
 bx,ex,bz,ez=h['bounds'];grid=np.fromfile(root/'work'/(k+'.grid'),'<i2').reshape(h['h'],h['w'])
 d=cv2.distanceTransform((grid>-32000).astype('u1'),cv2.DIST_L2,5)
 row=dict(id=k,name=cn+'校区',bounds=h['bounds'],places=[])
 for name,x,y,x1,y1,ty,pit in records:
  def safe(px,pz,r=2.2):
   i,j=round((px-bx)*2),round((pz-bz)*2)
   a=max(0,i-100);b=max(0,j-100)
   sub=d[b:j+101,a:i+101]
   zz,xx=np.where(sub>=r);zz+=b;xx+=a
   near=np.argmin((zz-j)**2+(xx-i)**2)
   return xx[near]/2+bx,zz[near]/2+bz
  x2,z=safe(x,-y,3.3)
  yaw=math.atan2(x2-x1,z+y1)
  # Interior portal is a short walk towards the featured building.
  door=[210.8,-43.3] if k=='xiaoxiang' and ty=='library' else safe(x2-math.sin(yaw)*4,z-math.cos(yaw)*4)
  if ty=='art':door=[366.72,82.93]
  if k=='xiaoxiang' and ty=='class':door=[0,-117.85]
  print(k,name,x2,z,round(math.hypot(x2-x,z+y),1),grid[int((z-bz)*2),int((x2-bx)*2)]/100)
  row['places'].append(dict(name=name,x=x2,z=z,type=ty,to=ty if ty in districts else None,yaw=round(yaw,5),pitch=pit,door=door))
 result.append(row)
(root/'src/places.js').write_text('export const campuses='+json.dumps(result,ensure_ascii=False,indent=1)+';\n',encoding='utf8')
