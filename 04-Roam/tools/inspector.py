import numpy as np,cv2,glob,json
for f in glob.glob('work/*.head'):
 h=json.load(open(f));k=h['id'];x,X,z,Z=h['bounds'];pic=cv2.imread('web/data/'+k+'.png');s=min(1.,680./max(X-x,Z-z));pic=cv2.resize(pic,(round((X-x)*s),round((Z-z)*s)),interpolation=cv2.INTER_AREA)
 r=100 if s<1 else 50
 for i in range(x//r*r,X,r):
  for j in range(z//r*r,Z,r):
   u=round((i-x)*s);v=round((j-z)*s)
   cv2.circle(pic,(u,v),1,(19,184,255),-1)
   if (j//r)%4==0:cv2.putText(pic,str(i),(u+1,v-2),cv2.FONT_HERSHEY_PLAIN,.78,(105,225,252),1)
   if (i//r)%4==0:cv2.putText(pic,str(j),(u+1,v+10),cv2.FONT_HERSHEY_PLAIN,.8,(156,245,166),1)
 cv2.imwrite('work/'+k+'_map.png',pic)
