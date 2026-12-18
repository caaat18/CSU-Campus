"""Find a passable example route between the two campus entrances for the through-ride test."""
import numpy as np, cv2, json
from pathlib import Path
from scipy.sparse.csgraph import dijkstra
from scipy.sparse import coo_matrix
root=Path(__file__).resolve().parents[1]
fn=root/'work'
head=json.loads((fn/'lunan.head').read_text())
bx,_,bz,_=head['bounds']
h=np.fromfile(fn/'lunan.grid','<i2').reshape(head['h'],head['w']).astype('float32')
k=np.ones((3,3),'uint8')
walk=(h>-20000)&(cv2.dilate(h,k)-cv2.erode(h,k)<45)
d=cv2.distanceTransform(walk.astype('uint8'),cv2.DIST_L2,5)[::2,::2]/2
g=h[::2,::2]
v=np.arange(d.size).reshape(d.shape)
def idx(x,z):return v[z-bz,x-bx]
a,b=idx(43,-557),idx(0,373)
print('end clearances',d.flat[a],d.flat[b])
r,c,w=[],[],[]
for dx,dz in [(0,1),(1,0),(1,1),(-1,1)]:
 def shift(x):return np.roll(x,(dz,dx),axis=(0,1))
 gap=np.minimum(d,shift(d))
 step=np.abs(g-shift(g))
 ok=(gap>=.86)&(step<41)
 r.extend([v[ok]]);c.extend([shift(v)[ok]])
 w.extend([(dx*dx+dz*dz)**.5*(1+(1.7/(gap[ok]+.05))**2+step[ok]/100)])
mat=coo_matrix((np.concatenate(w),(np.concatenate(r),np.concatenate(c))),shape=(d.size,d.size)).tocsr()
cost,prev=dijkstra(mat,directed=False,indices=a,return_predecessors=True)
assert np.isfinite(cost[b])
path=[]
while True:
 z,x=np.unravel_index(b,d.shape)
 path.append([int(x+bx),int(z+bz)])
 if b==a:break
 b=prev[b]
path.reverse()
pts=cv2.approxPolyDP(np.array(path,'float32'),.85,False).reshape(-1,2)
print(len(path),len(pts),np.linalg.norm(np.diff(pts,axis=0),axis=1).sum(),pts[::5].tolist())
(fn/'lunan-ride.json').write_text(json.dumps(pts.tolist()))
