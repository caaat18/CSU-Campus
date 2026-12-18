from parse import *
sys.path.insert(0,str(root.parent/'Xiaoxiang-2026/work/geolib'))
from shapely.geometry import Polygon,LineString,Point
bound=Polygon(ways[1028934324][0])
def geometry(p):
 return Polygon(p).buffer(0) if len(p)>2 and p[0]==p[-1] else LineString(p)
here={i:(p,t) for i,(p,t) in ways.items() if bound.intersects(geometry(p))}
if __name__=='__main__':
 print(bound.bounds,round(bound.area),Counter(t.get('building') for ps,t in here.values()),Counter(t.get('highway') for ps,t in here.values()))
 for i,(p,t) in here.items():
  if any(k in t for k in ('name','leisure','construction','sport','natural','water','historic','tourism')) and not ('highway' in t): print(i,box(p),descr(t))
 for i,(xy,t) in poi.items():
  if ('name' in t or 'historic' in t) and bound.covers(Point(xy)): print('p',xy,descr(t))
