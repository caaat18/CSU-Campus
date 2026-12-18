"""Near-field broadleaves and pendulous sprays. One metre master scaled per planting point."""
import bpy, math, random, numpy as np
from math import sin,cos,pi,tau,sqrt
from mathutils import Vector
from kit import Batch
from materials import get
def deciduous(kind,seed,pal):
    wil=kind=='willow'
    bush=kind in ('bush','azalea')
    r=random.Random(193951+seed*1305+ord(kind[0]))
    U=r.uniform;R=r.random
    rng=np.random.default_rng(3519+seed*77)
    b=Batch(None,'叶簇与枝条 / '+kind+str(seed))
    def v(a,d,h=0):return Vector((d*cos(a),d*sin(a),h))
    def wood(p,q,r,t,n=6):
        b.cyl(p,q,r,'bark',n,t,False)
    stem=.21 if bush else .33 if wil else .358
    ht=.452 if bush else .337
    wd=U(.47,.56) if bush else U(.285,.339) if wil else U(.32,.39)
    t0=v(0,0,-.042)
    t1=v(U(0,tau),.008,.121)
    t2=t1+v(U(0,tau),U(.012,.039),stem-.121)
    wood(t0,t1,.024,.017,11)
    wood(t1,t2,.017,.0146,11)
    t3=t2+v(U(0,tau),.017,.298)
    wood(t2,t3,.0146,.0044,9)
    if not bush:
        for j in range(6):
            a=j*1.048+U(-.152,.152)
            wood(t1.lerp(t0,U(.08,.4)),v(a,U(.037,.069),-.012),.01,.005,6)
    sprays=[];hanging=[]
    m=16 if bush else 21 if wil else 28
    for i in range(m):
        a=i*2.399963+U(-.38,.38)
        rank=(i+.52)/m
        latitude=rank*1.8-.84
        dist=wd*sqrt(1-latitude**2)*U(.62,1.085)
        h=(.54 if bush else .71 if wil else .656)+latitude*ht*.87
        tip=v(a,dist,h)
        root=t2.lerp(t3,rank*.695) if not bush else t0.lerp(t2,rank*.74)
        bend=root.lerp(tip,U(.39,.7))+v(a+pi/2,U(-.023,.023),U(-.038,.059))
        wood(root,bend,.0094,.0059)
        wood(bend,tip,.006,.0029)
        for j in range(5 if bush else 6):
            aa=a+j*2.4+U(-.316,.316)
            anchor=bend.lerp(tip,U(.42,1))
            end=tip+v(aa,U(.029,.114),U(-.068,.097))
            wood(anchor,end,.0033,.00117,5)
            for l in range(5 if bush else 8):
                ab=aa+l*2.4+U(-.36,.36)
                fin=end+v(ab,U(.042,.123 if bush else .086),U(-.045,.067))
                base=end.lerp(anchor,U(.0,.54))
                wood(base,fin,.00134,.00052,4)
                sprays.append((tuple(base),tuple(fin),ab))
                if wil and l%2==0:
                    hanging.append((tuple(fin),ab,min(fin.z-.209,U(.218,.457))))
    me=b.finish(source=True)
    # Sparse branching and large numbers of separate tapered leaves, with a fold along the midrib.
    # Build the leaf geometry in vectorized arrays to avoid millions of Python tuples.
    counts=28 if bush else 26 if wil else 53
    n=len(sprays)*counts
    p=np.repeat(np.array([s[0] for s in sprays]),counts,axis=0)
    q=np.repeat(np.array([s[1] for s in sprays]),counts,axis=0)
    phase=np.repeat(np.array([s[2] for s in sprays]),counts)
    a=phase+np.arange(n)*2.399963+rng.uniform(-.54,.54,n)
    f=rng.uniform(.135,1.24,n)
    radii=(.042 if bush else .032)*np.sqrt(rng.random(n))
    p+=(q-p)*f[:,None]
    p+=np.stack([np.cos(a)*radii,np.sin(a)*radii,rng.uniform(-.029,.029,n)],axis=1)
    a+=rng.uniform(-.951,.951,n)
    pitch=rng.uniform(-.94,.83,n)
    le=(.068 if bush else .021 if not wil else .0195)*rng.uniform(.55,1.38,n)
    width=le*rng.uniform(.138,.26,n)
    tilt=rng.uniform(-1.1,1.1,n)
    if wil:
        reps=51
        nn=len(hanging)*reps
        start=np.repeat(np.array([u[0] for u in hanging]),reps,axis=0)
        axis=np.repeat(np.array([u[1] for u in hanging]),reps)
        arc=np.tile(np.arange(reps),len(hanging))/(reps-1)
        length=np.repeat(np.array([u[2] for u in hanging]),reps)*arc
        rad=.061*(1-(1-arc)**6)+.006*np.sin(11*arc+4*axis)
        st=start+np.stack([rad*np.cos(axis)+.028*arc**2,rad*np.sin(axis)+.01*np.sin(arc*8+axis),-length],axis=1)
        # Connected stems are fine brown ribbons, each alternated leaf departs from a real stem.
        mask=np.arange(nn)%reps!=reps-1
        w=np.stack([-.00054*np.sin(axis),.00054*np.cos(axis),np.zeros(nn)],axis=1)
        strip=np.stack([(st-w)[mask],(st+w)[mask],np.roll(st+w,-1,axis=0)[mask],np.roll(st-w,-1,axis=0)[mask]],axis=1)
        p=np.vstack([p,st])
        a=np.r_[a,axis+np.arange(nn)*2.39996+rng.uniform(-.317,.317,nn)]
        pitch=np.r_[pitch,rng.uniform(-1.47,-.46,nn)]
        le=np.r_[le,rng.uniform(.012,.023,nn)]
        width=np.r_[width,rng.uniform(.00073,.00185,nn)]
        tilt=np.r_[tilt,rng.uniform(-1.3,1.32,nn)]
    ca=np.cos(a);sa=np.sin(a);ct=np.cos(pitch);st=np.sin(pitch)
    side=np.stack([-sa,ca,np.zeros(len(a))],axis=1)
    up=np.stack([-ca*st,-sa*st,ct],axis=1)
    d=le[:,None]*np.stack([ca*ct,sa*ct,st],axis=1)
    e=width[:,None]*(np.cos(tilt)[:,None]*side+np.sin(tilt)[:,None]*up)
    q=p+d*.437
    f=q+width[:,None]*up*.301
    # Diamond leaves have independent orientation and sun-facing and shaded color samples.
    leaves=np.stack([p,q+e,p+d,q-e+width[:,None]*up*.37],axis=1)
    mi=np.clip(np.rint(2.55+(p[:,2]-.65)*3.8+rng.normal(0,.91,len(p))),0,5).astype('i')+len(me.materials)
    for col in pal:me.materials.append(get(col))
    if wil:
        leaves=np.vstack([leaves,strip])
        mi=np.r_[mi,np.zeros(len(strip),dtype='i')]
    v0=len(me.vertices);p0=len(me.polygons);l0=len(me.loops)
    new=leaves.shape[0]
    def extend(seq,key,n,arr,ty='f4',stride=1):
        old=np.empty(len(seq)*stride,dtype=ty);seq.foreach_get(key,old)
        seq.add(n)
        seq.foreach_set(key,np.concatenate((old,arr.reshape(-1))).astype(ty))
    extend(me.vertices,'co',new*4,leaves,'f4',3)
    extend(me.loops,'vertex_index',new*4,v0+np.arange(new*4,dtype='i'),'i')
    oldmi=np.empty(p0,dtype='i');me.polygons.foreach_get('material_index',oldmi)
    extend(me.polygons,'loop_start',new,l0+np.arange(new,dtype='i')*4,'i')
    me.polygons.foreach_set('material_index',np.r_[oldmi,mi].astype('i'))
    me.update(calc_edges=True)
    return me
