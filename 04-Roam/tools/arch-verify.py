"""Run after python tools/district.py xiaoxiang to check the baked walkable approach corridors."""
from pathlib import Path
import numpy as np,json
root=Path(__file__).resolve().parents[1]
head=json.loads((root/'work/xiaoxiang.head').read_text())
bx,_,bz,_=head['bounds']
grid=np.fromfile(root/'work/xiaoxiang.grid','<i2').reshape(head['h'],head['w'])
def height(x,z):return grid[round((z-bz)*2),round((x-bx)*2)]*.01
def route(n,coords,width=.5):
 valid=True;trouble=[]
 for (x,z),(X,Z) in zip(coords,coords[1:]):
  length=np.hypot(X-x,Z-z)
  for k in np.linspace(0,1,int(length*5)+1):
   u=x+k*(X-x);v=z+k*(Z-z)
   h=height(u,v)
   if h< -1 or any(abs(height(u+i,v+j)-h)>.46 for i,j in [(width,0),(-width,0),(0,width),(0,-width)]):
    valid=False;trouble.append((round(float(u),1),round(float(v),1)))
 print(n,'clear' if valid else (len(trouble),trouble[:3],trouble[-3:]))
 return valid
ok=[
 route('science-math',[(362,238.4),(371,234.7)]),
 route('science-physics',[(349.1,206.9),(358,203.3)]),
 route('north-south',[(0,-108),(0,-116)]),
 route('north-north',[(0,-163),(0,-149)]),
 route('stadium', [(-592,-565),(-606,-580),(-615,-590),(-623,-600),(-630,-610),(-636,-620)],2.4),
 route('bridge',[(-614,-588),(-602.35,-598.38),(-566,-631.6)],1.5),
 route('stairs-art',[(316.39,103.28),(352.55,88.65),(365.4,83.46)]),
 route('art service road',[(296.48,69.36),(353.6,46.24),(423.2,20.08)],1.6)]
if not all(ok):raise SystemExit(1)
