import xml.etree.ElementTree as ET
from pathlib import Path
import sys
for id in ('xinglin','kaifu'):
 p=Path('CSU-2026/refs')/(id+'.osm');r=ET.parse(p).getroot()
 ns={int(n.get('id')):(float(n.get('lon')),float(n.get('lat'))) for n in r.findall('node')}
 print(id,len(ns))
 for w in r:
  tt={q.get('k'):q.get('v') for q in w.findall('tag')};name=tt.get('name','')
  if '湘雅' not in name and '中南大学' not in name and tt.get('amenity')!='university':continue
  pts=[ns[int(q.get('ref'))] for q in w.findall('nd')]
  if pts:
   x,y=zip(*pts)
   print(w.get('id'),name,tt.get('building'),tt.get('amenity'),len(pts),round(min(x),6),round(min(y),6),round(max(x),6),round(max(y),6))
  elif w.tag=='node':print('POINT',name,ns[int(w.get('id'))])
  else:print('REL',name)
