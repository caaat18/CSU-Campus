"""After sky-extract.py, resolve grouped models to one anchor per building.
The scene axes are X east, Z south. Distances and heights refer to the model.
"""
import json,math,re
from pathlib import Path
home=Path(__file__).resolve().parents[1]
catalogue={}
def put(name,x,z,height,dx,dz):
 if name in names:
  for i in range(2,100):
   if name+' · '+str(i) not in names:
    name+=' · '+str(i);break
 names.add(name)
 out.append([name,round(x,1),round(z,1),round(max(3,height),1),round(dx),round(dz)])
def build(r,title=None):
 g,n,x,X,y,Y,z,Z=r
 name=title or re.sub(r'\.00\d$','',n.split(' · ')[0])
 put(name,(x+X)/2,(z+Z)/2,Y,X-x,Z-z)
for ident in ('yuelu','xiaoxiang','lunan','tianxin','xinglin','kaifu'):
 rows=json.loads((home/'work'/('sky-'+ident+'.json')).read_text('utf8'))
 out=[];names=set()
 for r in rows:
  g,n,*bounds=r
  if g.startswith('02 校舍'):
   label=re.sub(r'\.00\d$','',n)
   if label.startswith('附房'):label='附房 · '+label[-3:]
   if label.startswith('生活与医学组团 · 补形'):label='院区楼群 · '+label[-2:]
   if '校舍 ' in label:label=label.replace('校舍 ','校舍 · ')
   if '中南大学湘雅医学院' in label:label=label.replace('中南大学湘雅医学院新校区','湘雅').replace('中南大学湘雅医学院','湘雅')
   if '中南大学' in label:label=label.replace('中南大学','')
   if label.startswith('湘雅杏林'):label='杏林学生公寓（在建）'
   if '铁道学科发展大楼' in label:
    if '裙房' in label:continue
    label='铁道学科发展大楼 · '+label.split(' · ')[-1][:2]
   if label.endswith('连廊'):continue
   label=label.replace(' · 7129','').replace(' · 9301','')
   build(r,label)
  elif ident=='yuelu':
   if g.startswith('03 岳麓山 · 历史'):
    build(r,{'岳麓山校区南门':'南校门','校本部室外游泳池':'室外游泳池'}.get(n.split(' · ')[0]))
   elif g.startswith('03 岳麓山 · 景观') and not n.startswith('升华'):build(r,'憩园亭' if '憩园亭' in n else None)
   elif '交叉学科大楼 · ' in n and '中段' in n:build(r,'交叉学科大楼（在建）')
   elif g.startswith('05 ') and '400 米' in n:build(r,'南运动场' if n.endswith('.001') else '运动场')
  elif ident=='lunan':
   if g.startswith(('麓南 | 教学','麓南 | 楚怡','麓南 | 南校公共')):
    build(r,'教学附房' if n.startswith('附房') else '公共教学楼（在建）' if n.startswith('公共教学楼') else n.split(' · ')[0].replace('中南大学',''))
   elif n.startswith('升华学生公寓'):build(r,n.replace('升华学生公寓','升华公寓 '))
   elif g.startswith('05 ') and '400 米' in n:build(r,'南校体育场')
  elif ident=='kaifu':
   if g.startswith(('开福 · 历史','开福 · 校舍','开福 · 湘雅路南院')) and '庭松' not in n:build(r)
   elif g.startswith('湘雅 · 教学'):build(r,n.replace('历史建筑东侧 · ','东侧').replace('教学区 · ','教学区'))
   elif n.startswith('中南大学湘雅医学院 · 三开间'):build(r,'湘雅校门')
  elif ident=='xinglin':
   if g.startswith(('杏林 · 体育','杏林 · 科研')) and not n.startswith('田径场'):build(r)
   elif '折线弧墙' in n:build(r)
   elif g.startswith('湘雅 · 教学'):build(r,n)
   elif n.startswith('湘雅四贤 · '):build(r)
   elif '院训文化长廊' in n:build(r,'文化长廊')
   elif '南门景墙' in n:build(r,'南门')
   elif g.startswith('05 ') and '400 米' in n:build(r,'田径场')
  elif ident=='tianxin':
   if '教学与科研' in g:
    if '连廊' in n and '图书馆' not in n:continue
    if '世纪楼' in n and '主塔' not in n:continue
    build(r,n.replace(' · ','') if n.startswith(('创业路','职工医院','梅岭路')) else None)
   elif g.startswith('05 ') and '400 米' in n:build(r,'东田径场' if n.endswith('.001') else '田径场')
   elif '体育设施' in g and n.startswith(('体育馆','复兴号')):build(r)
   elif '纪念物' in g and n.startswith(('西门 · ','詹天佑','春华秋实','华表','西大门广场')):build(r,'西大门' if n.startswith('西门') else None)
   elif '铁路园' in g and n.startswith(('建设 ','东风4','韶山3','铁路园')):build(r)
  elif ident=='xiaoxiang':
   if g.startswith('04 ') and n.startswith(('副田径场','体育场 • 环','综合体育馆','游泳馆','网球场','室外篮排球场')):build(r,n.split(' • ')[0])
   if g.startswith('05 ') and not n.startswith(('院系散水','综合实验楼 · 东端','西北地块 · 通高','东南岸 · ')):
    label={'南岸东段':'南岸东院','南岸中段':'南岸中院','南岸西段':'南岸西院','综合实验楼':'综合实验楼','西北地块':'西北院楼','西侧临水新楼':'西侧临水楼','九孔桥北侧':'桥北院楼','东门南侧':'东门南院','东门接待与展示空间':'东门展厅','东南岸':'东南院楼 '+n[-1] if n[-1].isdigit() else '东南沿街楼','北端院楼':'北端院楼' if '中庭' in n else '北端科研辅楼','西界':'西侧场馆' if '场馆' in n else '西侧服务亭'}
    if n.split(' · ')[0] in label:build(r,label[n.split(' · ')[0]])
   if g.startswith('16 ') and '梁板柱' in n:build(r,'新宿舍 · '+n.split()[1])
   if '六角亭 · 攒尖' in n:build(r,'六角亭')
   if n.startswith('图书馆 • 七层'):build(r,'图书馆')
   if n.startswith('图书馆 • 南报告'):build(r,'中南讲堂')
   if n.startswith('图书馆 • 北办公'):build(r,'图书馆北翼')
   if n.startswith('九孔桥 • '):build(r,'九孔桥')
   if n.startswith('东门 / 双门厅'):build(r,'东门')
   if n.startswith('01 · 基座、楼板'):build(r,'一食堂')
 if ident=='xiaoxiang':
  put('数学与统计学院',396.2,229.9,28,70,41)
  put('物理学院',379.7,189.1,28,70,41)
  put('建筑与艺术学院',386,60,23,86,93)
  put('院系配楼 · 北',438,119,20,32,42)
  put('院系配楼 · 南',454,257,20,20,44)
  put('A 座',2,-131,23,146,43)
  put('B 座',1,-71,26,181,49)
  put('C 座',1,1,29,191,19)
  put('D 座',0,72,21,179,99)
  put('情人坡',105,100,3,22,16)
  put('滨水步道',122,137,2,47,18)
 if ident=='yuelu':put('升华大道',81,13,10,140,16)
 if ident=='tianxin':put('梧桐路',8,-93,4,116,14)
 if ident=='kaifu':
  put('湘雅路',-56,220,4,116,19)
  put('林荫道',-54,130,3,17,97)
 if ident=='lunan':
  put('升华园',-143,46,12,125,109)
  put('半月湖',169,-192,1,76,62)
  put('荷风亭',143,-189,8,9,9)
  put('楚怡路',89,-302,4,26,110)
 catalogue[ident]=out
 print(ident,len(out))
(home/'src/sky-data.js').write_text('// Generated from Blender by tools/sky-index.py. Metres, X east, Z south.\nexport const buildings='+json.dumps(catalogue,ensure_ascii=False,separators=(',',':')).replace('],[','],\n[')+'\n','utf8')
