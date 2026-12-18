from parse import *
import numpy as np
from PIL import Image
from math import *
data=np.vstack([np.array(Image.open(root/f'refs/yuelu/dem{i}.png').convert('RGB'),dtype=float)for i in [3427,3428]])
dem=data[:,:,0]*256+data[:,:,1]+data[:,:,2]/256-32768
def sample(x,y):
 lon=lon0+x/98218;lat=lat0+y/110813
 u,v=((lon+180)/360*8192-6665)*256-.5,((1-asinh(tan(radians(lat)))/pi)*4096-3427)*256-.5
 i=int(u);j=int(v);r=u-i;s=v-j
 return (dem[j,i]*(1-r)+dem[j,i+1]*r)*(1-s)+(dem[j+1,i]*(1-r)+dem[j+1,i+1]*r)*s
for j in range(900,-900,-100):print('%5d'%j,*(int(sample(i,j)) for i in range(-800,701,100)))
base=[-880,-880];step=40
out=[[round(sample(x,y),1)for x in range(-880,1361,step)]for y in range(-880,2161,step)]
(root/'data/yuelu-elevation.json').write_text(json.dumps(out,separators=(',',':')),'utf8')
