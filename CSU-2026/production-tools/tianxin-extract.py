import xml.etree.ElementTree as ET
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'refs'/'tianxin'
r=ET.parse(p/'sample.osm').getroot()
ns={n.get('id'):(float(n.get('lon')),float(n.get('lat'))) for n in r.findall('node')}
def tags(n):return {i.get('k'):i.get('v') for i in n.findall('tag')}
def points(n):return [ns[i.get('ref')] for i in n.findall('nd') if i.get('ref') in ns]
def bbox(n):
 pts=points(n)
 return tuple(round(f(x),6) for x in zip(*pts) for f in (min,max))
import sys,math,json
sys.path.insert(0,str(root.parent/'Xiaoxiang-2026/work/geolib'))
import shapely as sh
from shapely import Point,Polygon,LineString
def xy(pt):
 lon,lat=pt; return (round((lon-112.9857)*98233.9,2),round((lat-28.1422)*110821.3,2))
def pos(n):return [xy(q) for q in points(n)]
bound=Polygon(pos(r.find('way[@id="654419113"]')))
ways=[]
for n in r.findall('way'):
 coords=pos(n)
 if len(coords)<2:continue
 g=(Polygon(coords).buffer(0) if coords[0]==coords[-1] and len(coords)>3 else LineString(coords))
 if g.intersects(bound.buffer(6)):
  ways.append((int(n.get('id')),tags(n),coords,g))
ways.sort(key=lambda q: -q[3].centroid.y)
def key(n):return str(n)
def spec(g):
 if g.geom_type=='Polygon':g=g.minimum_rotated_rectangle
 p=[int(round(i)) for i in g.centroid.coords[0]]
 return (*p,round(g.area))

# This is solely an OpenStreetMap derivative, not an inventory of the reconstructed elements.
data=dict(credit='© OpenStreetMap contributors',licence='ODbL 1.0',attribution='https://www.openstreetmap.org/copyright',source="https://api.openstreetmap.org/api/0.6/map?bbox=112.977,28.138,112.998,28.152",origin=[112.9857,28.1422],xy_metres_per_degree=[98233.9,110821.3],boundary=654419113,features={},roads=[],nodes={})
rel={}
for rr in r.findall("relation"):
 if rr.get("id") not in ("19848333","19960210"):continue
 for n in rr.findall("member"):
  rel[int(n.get("ref"))]=tags(rr)
def rect(g):
 q=g.minimum_rotated_rectangle
 v=q.centroid
 a,b,c=[complex(*x) for x in q.exterior.coords[:3]]
 h,l=b-a,c-b
 if abs(h.real)<abs(l.real): h,l=l,h
 if h.real<0:h=-h
 return (round(v.x,2),round(v.y,2),round(abs(h),2),round(abs(l),2),round(math.atan2(h.imag,h.real),5))
def pts(L):return [(round(x,2),round(y,2)) for x,y in L.coords]
for i,t,ps,g in ways:
 if i in rel:t={**rel[i],**t}
 if t.get('highway'):
  for L in sh.get_parts(LineString(ps).intersection(bound.buffer(6))):
   if L.length<3 or not L.intersects(bound.buffer(0.5)):continue
   data['roads'].append(dict(id=i,kind=t['highway'],name=t.get('name'),points=pts(L)))
 elif g.geom_type=='Polygon' and g.centroid.within(bound.buffer(6)) and t:
  data['features'][i]=dict(tags={k:v for k,v in t.items() if k in ('building','building:levels','leisure','sport','highway','name','landuse','railway','historic','natural','height','type','amenity')},xy=ps[:-1],obb=rect(g))
for n in r.findall("node"):
 t=tags(n)
 if t.get('name') in ('华表','詹天佑铜像') and bound.contains(Point(xy(ns[n.get('id')]))):data['nodes'][n.get('id')]=dict(name=t['name'],xy=xy(ns[n.get('id')]))
out=root/'data'/'tianxin.json'
out.write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding='utf-8')
print(len(data['features']),len(data['roads']),round(bound.area),data['nodes'])
import matplotlib.pyplot as plt
import matplotlib as mpl
mpl.rcParams['font.family']='Microsoft YaHei'
fig,ax=plt.subplots(figsize=(13,14.5),dpi=110)
for i,b in data['features'].items():
 if i==654419113:continue
 t=b['tags']; color='#c4b09f' if 'building' in t else '#d5e5ca'
 if 'railway'in t: color='#1f6e8e'
 x,y=zip(*b['xy']);ax.fill(x,y,color,ec='#8c8a89',lw=.5)
 if t.get('name') and not i==1458428714:ax.text(b['obb'][0],b['obb'][1],str(t['name']),fontsize=7,ha='center',va='center')
for road in data['roads']:
 x,y=zip(*road['points']);ax.plot(x,y,color='#646b7b' if road.get('name') else '#c0bfca',lw=2)
ax.plot(*bound.exterior.xy,color='#272535',lw=1)
ax.axis('equal'); ax.set_xticks(range(-450,451,50));ax.set_yticks(range(-450,451,50));ax.grid(alpha=.2)
fig.tight_layout()
fig.savefig(root/'work/tianxin-plan.png')
