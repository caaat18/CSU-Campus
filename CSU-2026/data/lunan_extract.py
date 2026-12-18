"""Prepare metric Lunan plan from OpenStreetMap XML. Run with Python 3 + Shapely 2.
© OpenStreetMap contributors • https://www.openstreetmap.org/copyright • ODbL 1.0.
"""
from xml.etree import ElementTree as et
from pathlib import Path
import json,sys,re
from math import atan2,pi,hypot
proj=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(proj.parent/'Xiaoxiang-2026'/'work'/'geolib'))
import shapely as s
osmroot=proj/'refs'/'lunan'
d=et.parse(osmroot/'central.osm')
nodes={o.get('id'):(float(o.get('lon')),float(o.get('lat'))) for o in d.findall('node')}
def tags(o):return {r.get('k'):r.get('v') for r in o.findall('tag')}
ways={o.get('id'):([n.get('ref') for n in o.findall('nd')],tags(o)) for o in d.findall('way')}
relations={o.get('id'):([n.get('ref') for n in o.findall('member')],tags(o)) for o in d.findall('relation')}
from math import *
cx=112.9306;cy=28.1635
def xy(z):return (z[0]-cx)*98220,(z[1]-cy)*110820
def pts(oid):return [xy(nodes[i]) for i in ways[str(oid)][0]]
def ps(id):return [(round(x),round(y)) for x,y in pts(id)]
A=s.Polygon(pts('533289733'));B=s.Polygon(pts('533289731'));Z=A.union(B)
def bbox(poly):
 q=list(poly.minimum_rotated_rectangle.exterior.coords)
 if hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])<hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]):q=q[1:]
 u,v=q[1][0]-q[0][0],q[1][1]-q[0][1]
 ang=atan2(v,u)
 ang=ang-pi if ang>=pi/2 else ang+pi if ang< -pi/2 else ang
 return (q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2,hypot(u,v),hypot(q[2][0]-q[1][0],q[2][1]-q[1][1]),ang

def coords(path):
 return [[round(x,3),round(y,3)] for x,y in path]
def close(path):
 return coords(path)[:-1]
buildings={};sports={};water={};roads={};misc={}
def grow(id,t,poly):
 poly=s.orient_polygons(poly) if hasattr(s,'orient_polygons') else poly
 buildings[id]=dict(name=t.get('name','附房 '+id).replace(' ',''),cat=t['building'],levels=int(t.get('building:levels',0)),box=[round(i,5) for i in bbox(poly)],p=close(poly.exterior.coords))
for i,(n,t) in ways.items():
 line=s.LineString(pts(i))
 if 'highway' in t and line.intersects(Z.buffer(4)):
  if t['highway'] in ['cycleway','secondary'] or i in ('1536606180','337138424','1029683916'):continue
  clip=line.intersection(Z.buffer(16))
  for j,z in enumerate(s.get_parts(clip)):
   if z.length>1.5:roads[i if j==0 else i+'_'+str(j)]=[t['highway'],coords(z.coords)]
  continue
 if not Z.contains(line.centroid) or not line.is_closed:continue
 poly=s.Polygon(pts(i))
 if 'building' in t:
  if poly.area>12:grow(i,t,poly)
 elif t.get('natural')=='water':water[i]=close(pts(i))
 elif t.get('sport') and t['sport']!='soccer':sports[i]=[t['sport'],[round(r,5) for r in bbox(poly)]]
 elif ('amenity' in t or 'landuse' in t) and i not in ('533289731','533289733'):
  misc[i]=close(pts(i))
for i in ('11497715','11497716','13052205','13052255'):
 n,t=relations[i]
 outline=max(s.get_parts(s.polygonize([s.LineString(pts(j)) for j in n])),key=lambda a:a.area)
 grow('R'+i,t,outline)
 for p in outline.interiors:buildings['R'+i]['court']=close(p.coords)
data={'source':'© OpenStreetMap contributors, ODbL 1.0, https://www.openstreetmap.org/copyright','origin':[cx,cy],'m_per_deg':[98220,110820],'outline':close(Z.exterior.coords),'buildings':buildings,'water':water,'roads':roads,'sports':sports,'paving':misc}
# The sloping boundary beside Shixi Rd forms a triangular exterior neighbour.
# A bounding box there would project over the running track.
edge='382863555'
data['east_neighbour']={'id':edge,'p':close(pts(edge)),'box':[round(r,5) for r in bbox(s.Polygon(pts(edge)))]}
print({key:len(v) for key,v in data.items()})
(proj/'data'/'lunan.json').write_text(json.dumps(data,ensure_ascii=False,indent=1),'utf8')
