from pathlib import Path
from collections import Counter
import sys,xml.etree.ElementTree as ET,json,math
root=Path(__file__).resolve().parents[2]
src=root/'refs/yuelu/campus.osm'
doc=ET.parse(src)
nodes={};poi={};ways={}
lon0=112.924;lat0=28.174
def proj(x,y):
 return (round((float(x)-lon0)*98218,2),round((float(y)-lat0)*110813,2))
def tags(n):return {t.get('k'):t.get('v') for t in n.findall('tag')}
for n in doc.findall('node'):
 key=int(n.get('id')); nodes[key]=proj(n.get('lon'),n.get('lat'))
 if tags(n):poi[key]=(nodes[key],tags(n))
for w in doc.findall('way'):
 pts=[nodes[int(n.get('ref'))] for n in w.findall('nd')]
 ways[int(w.get('id'))]=(pts,tags(w))
def centroid(ps):return (int(sum(x for x,y in ps)/len(ps)),int(sum(y for x,y in ps)/len(ps)))
def box(ps):return (round(min(x for x,y in ps)),round(min(y for x,y in ps)),round(max(x for x,y in ps)),round(max(y for x,y in ps)))
def descr(t):return ' '.join(k+'·'+v for k,v in t.items() if k in ('building','building:levels','leisure','sport','name','landuse','natural','historic','amenity','highway','man_made','construction','tourism','barrier','building:part','height','roof:shape'))
if __name__=='__main__':
 print(len(nodes),len(ways),len(poi),Counter(t.get('building') for ps,t in ways.values()))
 for i,(ps,t) in ways.items():
  if t.get('amenity')=='university' or ('中南' in t.get('name','')): print(i,box(ps),descr(t))
 for r in doc.findall('relation'):
  if tags(r).get('amenity') or '中南' in tags(r).get('name',''): print('rel',r.get('id'),descr(tags(r)),[x.get('ref') for x in r.findall('member') if x.get('role')=='outer'])
 for i,(xy,t) in poi.items():
  if '中南' in t.get('name',''): print('p',i,xy,descr(t))
