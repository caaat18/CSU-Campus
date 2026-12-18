"""Vegetation is 3-D at every angle: branch skeleton, clustered blades, pendant willow shoots."""
import math, random, collections
from math import pi,sin,cos,tau,sqrt
from mathutils import Vector
from kit import Batch,tree,trees,instances
PAL=[
 ['2b4217','425f1b','5c7621','77982a','96a93b','afbc53'],
 ['1a371c','254824','3f632c','627a32','7b9237','92aa44'],
 ['32481c','53691d','79822c','a3a439','b9b54b','cbb958'],
 ['2b3913','45541a','5e7522','89992d','a6ad43','b6bb4f'],
 ['1b351a','2c4b1b','445e1d','547728','689137','8da44c'],
 ['362118','57271d','782c21','9a3828','b44829','bf6631'],
 ['233e21','395926','507b26','709435','83a042','a4ab42'],
 ['29341a','3e5021','556622','798639','9caa3c','bab859'],
 ['3c211b','652027','8a253d','ab2a49','da3157','ed7795']]
up=Vector((0,0,1))
def model(kind,seed):
    r=random.Random(23432+seed*35+ord(kind[0]))
    b=Batch(None,'风中的树 / '+kind+str(seed))
    pal=PAL[{'red':5,'willow':6,'poplar':7,'azalea':8}.get(kind,seed%5)]
    pal=['leaf_'+p for p in pal]
    pop=kind=='poplar'
    wil=kind=='willow'
    shrub=kind in ('bush','azalea')
    far=kind=='far'
    small=far or shrub
    height=.98
    width=.15 if pop else .56 if shrub else r.uniform(.274,.423) if wil else r.uniform(.31,.416)
    cz=.60 if pop else .545 if shrub else .66
    span=.44 if pop or shrub else .327
    stem=.15 if shrub else .28 if pop else .39
    def vec(a,d,z):return Vector((d*cos(a),d*sin(a),z))
    def rv():return r.random()*2-1
    def tuft(mid,w,h,grade):
        # Ragged core below sprays of leaves, with a discontinuous outline at every scale.
        n=6 if small else 8
        q=[]
        a0=r.random()*pi
        for j in range(n*2):
            a=a0+j*tau/n
            d=w*r.uniform(.22,.68)
            q.append(mid+vec(a,d,h*((.41 if j>=n else -.39)+rv()*.26)))
        u=mid+up*(h*.81);l=mid-up*(h*.78)
        fs=[];idx=[]
        for j in range(n):
            k=(j+1)%n
            fs.extend([(j,k,k+n,j+n),(j+n,k+n,2*n),(k,j,2*n+1)])
            idx.extend([grade,grade+1,grade-1])
        b.verts([tuple(v) for v in q+[u,l]],fs,pal[grade])
        for j in range(3*n):
            b.mi[-1-j]=b.mats.setdefault(pal[max(0,min(5,idx[-1-j]+r.choice([-1,0,0,1])))],len(b.mats))
        for j in range(12 if small else 123 if not wil else 53):
            a=a0+j*2.39996;vz=rv()
            t=vec(a,sqrt(1-vz*vz),vz)
            ctr=mid+Vector((t.x*w,t.y*w,t.z*h))*r.uniform(.64,1.18)
            ln=r.uniform(.009,.022) if not small else r.uniform(.021,.06)
            d=vec(a+rv(),ln,ln*(vz*.52+rv()*.78))
            wv=vec(a+1.57,ln*r.uniform(.33,.71),ln*rv()*.62)
            leaf=pal[max(0,min(5,grade+round(vz*.99+rv()*1.45)))]
            b.face([tuple(ctr-d),tuple(ctr-wv),tuple(ctr+d),tuple(ctr+wv)],leaf)
    pivot=vec(r.random()*tau,.018,stem)
    base=(0,0,-.042)
    b.cyl(base,pivot,.021,'bark',7,.013,False)
    b.cyl(pivot,(.014,.01,cz+.18),.014,'bark',6,.004,False)
    n=11 if small else 23 if not wil else 16
    a0=r.random()*tau
    for i in range(n):
        a=i*2.39996+a0+rv()*.21
        t=i/(n-1)
        z=(t*1.66-.8)
        spread=sqrt(1-z*z)*(.76 if not pop else .62)*r.uniform(.76,1.11)
        tip=vec(a,width*spread,cz+z*span*.93+rv()*.048)
        root=pivot+up*max(0,(tip.z-stem)*r.uniform(.13,.64))
        bend=root.lerp(tip,.57)+vec(a+1.57,rv()*.048,-.027)
        if not small:
            b.cyl(root,bend,.0075,'bark',5,.005,False)
            b.cyl(bend,tip,.005,'bark',5,.0028,False)
        for j in range(3 if small else 6):
            rad=(.078 if pop else .193 if shrub else .169 if far else .094)*r.uniform(.77,1.23)
            ang=a+j*2.4
            p=tip+vec(ang,rad*r.uniform(.4,1.18),rv()*rad)
            if j==1:p=(tip+bend)*.5+up*rad*.8
            if not small:b.cyl(tip,p,.0028,'bark',4,.001,False)
            grade=max(1,min(4,round(2.5+(p.z-cz)*3+rv()*1.46)))
            tuft(p,rad*(.68 if pop else 1),rad*(1.28 if pop else .86),grade)
            if wil and j!=1:
                for k in range(12):
                    start=p+vec(ang+k*2.39996,rad*.82,rv()*.03)
                    pt=start
                    length=min(p.z-.032,r.uniform(.24,.55))
                    for m in range(16):
                        s=(m+1)/16
                        q=start+vec(a+rv()*.075,.063*(1-(1-s)**3)+s*rv()*.009,-length*s)
                        w=vec(a+k,.0025*(1.2-s*.8),0)
                        b.face([tuple(pt-w),tuple(pt+w),tuple(q+w),tuple(q-w)],pal[max(0,min(5,grade+r.randint(-1,1)))])
                        for j2 in (1,-1):
                            twig=q+vec(a+m*4,.015*j2*rv(),-r.uniform(.012,.042))
                            b.face([tuple(pt),tuple(q-w*2),tuple(twig),tuple(q+w*2)],pal[max(0,min(5,grade+r.randint(-1,1)))])
                        pt=q
    return b.finish(source=True)
def build():
    import bpy
    focal=[(o.location.x,o.location.y,75**2) for o in bpy.context.scene.objects if o.type=='CAMERA' and o.location.z<41]+[(o['观察点'][0],o['观察点'][1],44**2) for o in bpy.context.scene.objects if '观察点' in o and o.location.z<110]
    rng=random.Random(6326)
    table=collections.defaultdict(list)
    for x,y,h,kind,z in trees:
        if h<=0:continue
        if kind not in ('tree','far','poplar','willow','red','bush','azalea'):kind='tree'
        if kind=='tree' and h<2.1:kind='bush'
        count={'tree':7,'far':5,'poplar':2,'bush':5,'red':2,'willow':6,'azalea':1}[kind]
        near=(kind in ('tree','willow','bush','red','azalea') and
              (kind=='willow' or any((x-u)**2+(y-v)**2<t for u,v,t in focal)))
        row=table[kind,rng.randrange(count),near]
        w=h*rng.uniform(.88,1.16)
        row.append(((x,y,z),(rng.uniform(-.05,.05),rng.uniform(-.05,.05),rng.random()*tau),(w,w*rng.uniform(.8,1.2),h)))
    print('SPECIMENS',len(trees),flush=True)
    detailed={}
    for (kind,i,near),data in sorted(table.items()):
        if near:
            from grove_hi import deciduous
            j=i%({'willow':3,'tree':4,'red':1,'bush':3,'azalea':1}[kind])
            if (kind,j) not in detailed:
                cols=PAL[{'red':5,'willow':6,'azalea':8}.get(kind,j%5)]
                detailed[kind,j]=deciduous(kind,j,['leaf_'+k for k in cols])
            mesh=detailed[kind,j]
        else:mesh=model(kind,i)
        o=instances('09A 地标与水岸 · 近景树种' if near else '09 树阵、柳岸与灌木' if kind!='far' else '12 远景林带',kind+' / %02d · %d'%(i+1,len(data)),mesh,data)
        if kind in ('willow','poplar','tree'):
            src=next(n for n in o.modifiers[0].node_group.nodes if n.type=='OBJECT_INFO').inputs[0].default_value
            import numpy as np
            if src.data.shape_keys:continue
            src.shape_key_add(name='Basis')
            key=src.shape_key_add(name='湖畔微风')
            a=np.empty(len(key.data)*3,dtype=np.float32)
            key.data.foreach_get('co',a)
            x,y,z=a.reshape((-1,3)).T
            amp=(.008*z*z+.0018*z)*(1+.31*np.sin(22*y+10*z))
            if kind=='willow':amp+=.038*np.maximum(.69-z,0)*np.minimum((x*x+y*y)*16,1)
            x+=amp
            y+=amp*.52
            key.data.foreach_set('co',a)
            key.slider_min=-1
            for frame in range(1,250,8):
                key.value=.62*sin(frame*(.099+.003*i)+i*1.43)+.27*sin(.17*frame+.76*i)
                key.keyframe_insert('value',frame=frame)

