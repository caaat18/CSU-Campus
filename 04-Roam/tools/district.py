"""Bake colour, 3D tiles, ground heights, collisions, street lights and an orthographic map."""
from pathlib import Path
from numba import njit
import numpy as np, math, json, cv2, zlib, base64, struct, sys
root=Path(__file__).resolve().parents[1]
cache=root/'work';out=root/'web/data'; rate=2
cache.mkdir(exist_ok=True);out.mkdir(exist_ok=True, parents=True)
@njit(cache=True)
def raster(p,f,t,W,H,bx,bz):
 h=np.full((H,W),-100.,np.float32); base=h.copy();top=h.copy();mask=np.zeros((H,W),np.uint8);road=mask.copy();water=mask.copy()
 for stage in range(3):
  for k in range(len(p)):
   q=f[k];tag=t[k]
   if q==5 or q==3 or (stage==0 and q!=1 and tag!=2):continue
   a=p[k];x0=(a[0,0]-bx)*rate;z0=(a[0,2]-bz)*rate;x1=(a[1,0]-bx)*rate;z1=(a[1,2]-bz)*rate;x2=(a[2,0]-bx)*rate;z2=(a[2,2]-bz)*rate
   y0=a[0,1];y1=a[1,1];y2=a[2,1]
   L=max(0,math.ceil(min(x0,x1,x2)));R=min(W-1,math.floor(max(x0,x1,x2)))
   U=max(0,math.ceil(min(z0,z1,z2)));B=min(H-1,math.floor(max(z0,z1,z2)))
   low=min(y0,y1,y2);high=max(y0,y1,y2)
   if stage==2 and q==1:continue
   if stage==2 and high-low>.33:
    # Conservative edge sampling for upright façades, columns and fences.
    for j in range(3):
     b=a[j];c=a[(j+1)%3];len2=(b[0]-c[0])**2+(b[2]-c[2])**2
     steps=min(3000,1+int(math.sqrt(len2)*rate*1.8))
     for n in range(steps+1):
      u=n/steps;r=int(round((b[0]+(c[0]-b[0])*u-bx)*rate));s=int(round((b[2]+(c[2]-b[2])*u-bz)*rate))
      if 0<=s<H and 0<=r<W and low<h[s,r]+1.59 and high>h[s,r]+.54 and (q!=2 or high>h[s,r]+.72):mask[s,r]=1
   if R<L or B<U:continue
   d=(x1-x0)*(z2-z0)-(x2-x0)*(z1-z0)
   if abs(d)<1.e-9:continue
   for s in range(U,B+1):
    for r in range(L,R+1):
     u=((r-x0)*(z2-z0)-(s-z0)*(x2-x0))/d;v=((x1-x0)*(s-z0)-(z1-z0)*(r-x0))/d
     if min(u,v,1-u-v)<-1.e-5:continue
     y=y0+(y1-y0)*u+(y2-y0)*v
     if stage==0:
      if tag==2:water[s,r]=1
      if y>base[s,r]:
       base[s,r]=y;h[s,r]=y
       road[s,r]=tag
     elif stage==1:
      top[s,r]=max(top[s,r],y)
      off=y-base[s,r]
      if tag!=2 and y>h[s,r] and (off<=.49 or ((q==2 or q==4) and (off<2.6 or (water[s,r] and off<3.3)) and high-low<.7) or (tag==9 and off<4.55)):
       h[s,r]=y;road[s,r]=tag
     elif .52<y-h[s,r]<1.58:mask[s,r]=1
 return h,base,top,mask,road,water
def gettag(n):
 if n.startswith('XX_'):
  return dict(stone=8,concrete=0,glass=5,wood=10,grass=1,plant=1,light=6).get(n.split('_')[1],0)
 if n in ('grass','meadow','forest','hedge','greenroof','park'):return 1
 if n=='water':return 2
 if n=='asphalt':return 3
 if n in ('paving','walk','plaza','river_granite','river_rubber','river_stone','river_coping'):return 4
 if n.startswith(('glow','lit_','营业')) or '壁灯' in n:return 6
 if 'glass' in n or 'window' in n or n in ('mirr','clear_stair','clear_dining','蓝玻透光'):return 5
 if 'brick' in n or n=='cs_red':return 7
 if n in ('wall','concrete','stone','cs_buff','cs_weathered','ivory','marble','tile') or '石' in n:return 8
 if n=='d_grass':return 9
 if 'timber' in n or 'wood' in n:return 10
 if n in ('yellow','mark'):return 11
 return 0
def pack(k):
 raw=np.load(cache/(k+'_raw.npz'))
 p=raw['p']; m=raw['m']; f=raw['f'];names=raw['names']
 if len(names)>65536 or len(m)!=len(p) or (len(m) and (m.min()<0 or m.max()>=len(names))):
  raise ValueError('Invalid Blender triangle material index')
 print(k,len(p),flush=True)
 colors=np.minimum(255,np.round(255*np.sqrt(np.clip(raw['colors'],0,1)))).astype('u1')
 types=np.array([gettag(n) for n in names],np.uint8)
 t=types[m]
 for j,s in enumerate(names):
  if s in ('grass','park','d_grass'):colors[j]=[92,127,48]
  if s=='asphalt':colors[j]=[67,73,79]
  if s=='water':colors[j]=[24,78,74]
 if k=='xiaoxiang':bx,ex,bz,ez=-907,837,-1252,347
 else:
  v=p[(names=='grass')[m]].reshape(-1,3)
  bx,bz=np.floor(v.min(axis=0)[[0,2]]-2).astype(int);ex,ez=np.ceil(v.max(axis=0)[[0,2]]+2).astype(int)
 W=(ex-bx)*rate+1;H=(ez-bz)*rate+1
 h,base,roof,mask,road,water=raster(p,f,t,W,H,bx,bz)
 fail=(h<-60)|((water>0)&(h-base<.14)&(road==2))
 mask[fail]=1
 a=raw['trees'];a=a[(a[:,0]>bx-130)&(a[:,0]<ex+130)&(a[:,2]>bz-130)&(a[:,2]<ez+130)&(a[:,3]>.52)&(a[:,3]<36)]
 treemap=np.zeros_like(mask)
 for x,y,z,height,ty in a:
  ix=int(round((x-bx)*rate));j=int(round((z-bz)*rate))
  if height>2.5 and ty!=6 and 0<=ix<W and 0<=j<H:mask[j,ix]=1
  if height>1.8 and ty!=6:cv2.circle(treemap,(ix,j),max(1,int(.27*height*rate)),int(ty)+1,-1)
 # Walkable treads rise from plaza level to the entrance lobby in 12 steps.
 if k=='xiaoxiang':
  for colx in range(389,424):
   x=colx/rate; i=round((x-bx)*rate)
   strip=slice(round((-58.-bz)*rate),round((-28.5-bz)*rate)+1)
   h[strip,i]=.136+min(12,max(0,math.floor((x-203.35)/.38)+1))*.15
   mask[strip,i]=0
 # remove isolated invalid slivers, no building interiors under the ground
 nav=np.where(mask>0,-32768,np.clip(np.round(h*100),-31000,31000)).astype('<i2')
 nav.tofile(cache/(k+'.grid'))
 field=np.where(fail,0,1).astype('u1')
 pal=np.array([[46,75,76],[34,78,72],[16,79,106],[152,147,124],[109,134,130],[52,80,88],[41,75,73],[108,122,119],[89,110,106],[46,94,63],[118,90,71],[195,173,121]],np.uint8)
 chart=pal[road]
 chart[h<-60]=[12,32,43]
 chart[water>0]=[27,106,134];chart[(water>0)&(h-base>.7)]=[159,147,132]
 tmask=treemap>0;chart[tmask]=(chart[tmask]*.42+[16,56,43]).astype('u1')
 rise=np.clip(roof-h,0,68)
 bld=(rise>2.1)&(h>-60)
 sh=cv2.warpAffine(bld.astype('f'),np.float32([[1,0,6],[0,1,8]]),(W,H))
 sh=cv2.GaussianBlur(sh,(11,11),2.4)
 chart=(chart*(1-.39*sh[:,:,None])).astype('u1')
 chart[bld]=np.minimum(252, np.array([137,170,171])+rise[bld,None]*1.62).astype('u1')
 chart[(cv2.morphologyEx(bld.astype('u1'),cv2.MORPH_GRADIENT,np.ones((2,2),np.uint8))>0)&bld]=[217,222,212]
 scale=min(1,1680/max(H,W));pic=cv2.resize(chart[:,:,::-1],None,fx=scale,fy=scale,interpolation=cv2.INTER_AREA)
 cv2.imencode('.png',pic,[cv2.IMWRITE_PNG_COMPRESSION,8])[1].tofile(out/(k+'.png'))
 print('grid',W,H,'walkable',round(np.mean(nav>-32768),2),'trees',len(a),flush=True)
 # Gently ground objects with a horizon-occlusion estimate from the local height field.
 rise[h<-60]=0
 field=np.clip(cv2.GaussianBlur(cv2.resize(rise,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(13,13),2)*.055,0,.24)
 # binary streams are packed separately to improve deflate ratios
 cent=p.mean(axis=1);light=(t==6)&(cent[:,1]>1.4)
 lt=cent[light];u,sel=np.unique(np.rint(lt/[1.8,2.5,1.8]),axis=0,return_index=True);lt=lt[sel]
 area=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]),axis=1)
 span=np.ptp(p,axis=1).max(1)
 valid=((area>.00022)|((f==3)&(area>1e-6))|((t==6)&(area>1.e-6)))&(cent[:,1]>-17)
 tier=np.where((area>1.9)|(f==1)|(f==4)|(t==2)|(span>7),0,np.where((area>.047)|(span>1.2)|(f==3)|(t==6),1,2))
 tier[(area<.004)&(f!=3)&(t!=6)]=2
 # Keep the city backdrop only in the surrounding belt, at reduced detail.
 outer=(f==5)
 valid &= (~outer) | ((cent[:,0]>bx-500)&(cent[:,0]<ex+500)&(cent[:,2]>bz-500)&(cent[:,2]<ez+500)&(area>.82)) | (span>190.)
 tier[outer]=0
 # Text triangulations use a finer step so strokes have no gaps.
 tier[f==3]=3
 gx=np.floor((cent[:,0]-bx)/96).astype(np.int32);gz=np.floor((cent[:,2]-bz)/96).astype(np.int32)
 ix=(gx*100+gz)*8+tier
 ix[span>89]=700000
 ix[(t==2)]=700004
 ix[outer&(span>190.)]=700000
 order=np.argsort(ix,kind='stable')
 order=order[valid[order]]
 div=np.flatnonzero(np.diff(ix[order]))+1
 buf=[];meta=[]
 for ids in np.split(order,div):
  if not len(ids):continue
  b=p[ids];b0=b.min(axis=(0,1));scale=np.maximum(.004,b.max(axis=(0,1))-b0)/65535.
  pos=np.round((b-b0)/scale).astype('<u2')
  c=cent[ids];rgb=colors[m[ids]]
  xx=np.clip(np.rint((c[:,0]-bx)*rate*.25).astype(int),0,field.shape[1]-1);zz=np.clip(np.rint((c[:,2]-bz)*rate*.25).astype(int),0,field.shape[0]-1)
  floor=h[np.minimum(H-1,zz*4),np.minimum(W-1,xx*4)]
  dark=1.-field[zz,xx]*np.clip(1.-(c[:,1]-floor)*.17,0,1)*.68
  dark[(t[ids]==5)|(t[ids]==6)]=1
  cc=np.c_[(rgb*dark[:,None]).astype('u1'),t[ids]]
  # Separate little-endian uint16 stream in the *same* triangle order as
  # positions/tint. The header and every preceding stream are 2-byte aligned.
  face_ids=m[ids].astype('<u2',copy=False)
  data=pos.tobytes()+cc.tobytes()+face_ids.tobytes()
  meta.append([len(ids),int(ix[ids[0]]%8),*b0.tolist(),*scale.tolist()])
  buf.append(data)
 grid=nav.tobytes();tdata=np.round(a[:,:5]*[10,50,10,100,1]).astype('<i2').tobytes();lightdata=np.round(lt*[10,50,10]).astype('<i2').tobytes()
 head=dict(id=k,bounds=list(map(int,[bx,ex,bz,ez])),w=int(W),h=int(H),trees=len(a),lights=len(lt),chunks=meta,rate=rate)
 head.update(faceMaterials='u16',materials=names.tolist())
 (cache/(k+'.head')).write_text(json.dumps(head),encoding='utf8')
 header=json.dumps(head,separators=(',',':')).encode();header+=b' '*((-len(header))%4)
 payload=struct.pack('<I',len(header))+header+grid+tdata+lightdata+b''.join(buf)
 blob=base64.b64encode(zlib.compress(payload,6))
 (out/(k+'.js')).write_bytes(b"window.ROAM_ZONE('"+k.encode()+b"', '"+blob+b"');")
 print('DONE',k,len(order),len(meta),len(payload),len(blob),flush=True)
for k in sys.argv[1:] or ['yuelu','xiaoxiang','xinglin','kaifu','tianxin','lunan']:pack(k)
