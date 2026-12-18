"""OSM relation 8727387 and Terrarium height samples. WGS84 to local east,north metres."""
from pathlib import Path
import json,sys,math,xml.etree.ElementTree as xml
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from skimage.measure import find_contours
base=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(base.parent/'Xiaoxiang-2026/work/geolib'))
import shapely as sh
data=xml.parse(base/'refs'/'river.osm').getroot()
def pt(lon,lat):
    return ((lon-112.9306)*98220,(lat-28.1635)*110820)
g={n.get('id'):pt(float(n.get('lon')),float(n.get('lat'))) for n in data.findall('node')}
lines={q.get('id'):sh.LineString([g[n.get('ref')] for n in q.findall('nd')]) for q in data.findall('way')}
clip=sh.box(-2480,-5840,6790,10340)
r=data.find("relation[@id='8727387']")
def area(role):
    members=[lines[q.get('ref')] for q in r.findall('member') if q.get('role')==role and q.get('type')=='way']
    return sh.union_all(sh.get_parts(sh.polygonize(members))).intersection(clip).buffer(0)
river=area('outer').difference(area('inner')).simplify(3)
print('river area',river.area,river.bounds)
out={'river':sh.geometry.mapping(river),'isohypses':[]}
terr=np.block([[np.asarray(Image.open(base/'refs'/f'de{x}_{y}.png')).astype(float)[:,:,0]*256+np.asarray(Image.open(base/'refs'/f'de{x}_{y}.png')).astype(float)[:,:,1]-32768 for x in (3332,3333)] for y in (1712,1713,1714)])
print('grid',terr.shape,terr.min(),terr.max())
terr=gaussian_filter(terr,1.75)
for h in range(40,360,15):
    for curve in find_contours(terr,h):
        if len(curve)<5:continue
        pts=[]
        for y,x in curve:
            u=(x+.5+3332*256)/1048576
            v=(y+.5+1712*256)/1048576
            pts.append(pt(u*360-180,math.degrees(math.atan(math.sinh(math.pi*(1-2*v))))))
        ll=sh.LineString(pts).intersection(clip).difference(river.buffer(4))
        for o in sh.get_parts(ll):
            if o.length<225:continue
            out['isohypses'].append([h,[[round(x,1),round(y,1)] for x,y in o.simplify(6.8).coords]])
print('isolines',len(out['isohypses']))
assert river.area>3800000
(base/'data'/'atlas.json').write_text(json.dumps(out,separators=(',',':')),encoding='utf8')
