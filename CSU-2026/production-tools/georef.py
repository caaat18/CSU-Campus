from pathlib import Path
import json,sys,math,xml.etree.ElementTree as ET
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root.parent/'Xiaoxiang-2026/work/geolib'))
from shapely import Polygon,LineString,Point
from PIL import Image,ImageDraw,ImageFont
settings={
 'xinglin':(112.9361,28.22365,'xinglin.osm',581510335),
 'kaifu':(112.97705,28.2192,'kaifu.osm',1030324109),
 'yuelu':(112.924,28.174,'yuelu/campus.osm',0),
 'lunan':(112.9306,28.1635,'lunan/central.osm',0),
 'tianxin':(112.9857,28.1422,'tianxin/sample.osm',0)}
font=ImageFont.truetype('C:/Windows/Fonts/simhei.ttf',13)
for slug,(x0,y0,file,bid) in settings.items():
 if len(sys.argv)>1 and slug not in sys.argv:continue
 xml=ET.parse(root/'refs'/file).getroot()
 def xy(n):return [round((float(n.get('lon'))-x0)*98210,2),round((float(n.get('lat'))-y0)*110820,2)]
 nodes={int(n.get('id')):xy(n) for n in xml.findall('node')}
 plots=[];streets=[];places=[]
 for w in xml.findall('way'):
    tags={q.get('k'):q.get('v') for q in w.findall('tag')}
    ps=[nodes[int(q.get('ref'))] for q in w.findall('nd')]
    if len(ps)<2: continue
    wno=int(w.get('id'));name=tags.get('name','')
    if 'building' in tags and len(ps)>3:
        plots.append(dict(id=wno,pts=ps[:-1],label=name,levels=tags.get('building:levels',''),use=tags['building']))
    if tags.get('highway') and 'tunnel' not in tags:
        streets.append(dict(id=wno,pts=ps,label=name,kind=tags['highway']))
    if bid and (tags.get('leisure') in ('pitch','track','stadium','playground') or tags.get('natural')=='water' or wno==bid or tags.get('amenity') in ['school','hospital']):places.append(dict(id=wno,pts=ps,label=name,kind=tags.get('sport',tags.get('leisure',tags.get('amenity','water')))))
 info=dict(origin=[x0,y0],credit='© OpenStreetMap contributors • ODbL 1.0 https://www.openstreetmap.org/copyright',buildings=plots,streets=streets)
 (root/'data'/(slug+'-surround.json')).write_text(json.dumps(info,ensure_ascii=False,separators=(',',':')),encoding='utf8')
 if not bid:continue
 border=next(p['pts'] for p in places if p['id']==bid)
 region=Polygon(border).buffer(6)
 im=Image.new('RGB',(1390,1120),'#fafafa');d=ImageDraw.Draw(im)
 def p(x,y):return (x*2+680,510-y*2)
 def seq(ps):return [p(*pt) for pt in ps]
 d.polygon(seq(border),'#ecf5e9','#447765',3)
 for x in range(-320,321,20):
    d.line([p(x,-300),p(x,248)],'#cccccc',1);d.text(p(x,248),str(x),'#212121',font=font)
 for y in range(-300,241,20):
    d.line([p(-326,y),p(340,y)],'#cccccc',1);d.text(p(-334,y),str(y),'black',font=font)
 data=dict(origin=[x0,y0],credit=info['credit'],boundary=border,buildings=[],roads=[],other=[],markers=[])
 for t,k in [(places,'other'),(streets,'roads'),(plots,'buildings')]:
    for g in t:
        ps=g['pts'];line=LineString(ps)
        if g['id']==bid or line.distance(region)>142:continue
        if k=='roads':
            d.line(seq(ps),'#7fa8c1' if g['kind'] in ['footway','path'] else '#6e767f',4)
        elif k=='buildings':d.polygon(seq(ps),'#ce977e' if region.intersects(line) else '#eeeeee','#777777')
        else:d.line(seq(ps),'#72a262',3)
        if region.distance(line)<23 or k=='other':
            cen=line.centroid if k=='roads' else Polygon(ps).centroid if len(ps)>2 else line.centroid
            g['xy']=[round(cen.x,2),round(cen.y,2)];idx=len(data[k])
            d.text(p(*g['xy']),str(idx),{'roads':'#075ccc','buildings':'#461913','other':'#136647'}[k],font=font,anchor='mm')
            data[k].append(g)
 for n in xml.findall('node'):
    if region.distance(Point(*xy(n)))>14:continue
    tags={q.get('k'):q.get('v') for q in n.findall('tag')}
    if 'name' in tags or 'entrance' in tags or tags.get('barrier')=='gate':
        data['markers'].append([xy(n),tags.get('name','gate')])
        if tags.get('barrier')=='gate':d.ellipse([v+z for z in (-5,5) for v in p(*xy(n))],fill='red')
 print(slug,[(k,len(t)) for k,t in data.items() if type(t)==list])
 im.save(root/'work'/(slug+'-gis.png'))
 (root/'data'/(slug+'-campus.json')).write_text(json.dumps(data,ensure_ascii=False),encoding='utf8')
