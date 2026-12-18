// Planimetric origins in metres relative to 麓南. The 1.14535 scale and rotation
// correction of the old 潇湘 survey are applied at its connecting junction.
// Centre lines adapted from © OpenStreetMap contributors under ODbL 1.0.
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const origins={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]}
const specs=[
 ['yuelu','lunan','麓山南路',[
 [-364.55,5.10,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],[-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],[-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],[-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],[39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]]],
 ['lunan','xiaoxiang','清水路',[
 [-4.4,.12,379.6],[-6.4,.14,385],[-7.08,.18,389.5],[-8.82,.21,394.3],[-8.45,.22,398.1],[-4.19,.24,402.8],[13.14,.34,416.3],[34.31,.39,435],[60.85,.43,459],[96,.42,491.4],[110.17,.39,505],[126,.37,518.7],[139,.35,537],[148.46,.33,545.93],[157,.3,565],[159.25,.26,582],[155,.24,591],[143,.2,597],[138,.19,604],[137,.19,614]]]
]
const paths=specs.map(([a,b,name,points])=>{
 const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
 const n=Math.ceil(curve.getLength()/2),P=curve.getSpacedPoints(n),len=curve.getLength(),width=3.72
 const S=P.map((c,i)=>{
  let dir=P[Math.min(i+1,n)].clone().sub(P[Math.max(0,i-1)]).normalize()
  return {c,dir,side:new T.Vector3(dir.z,0,-dir.x).normalize(),t:i/n}
 })
 function at(x,z){
  let d=Infinity,h,t,side
  for(let j=0;j<n;j++){
   const p=P[j],q=P[j+1],X=q.x-p.x,Z=q.z-p.z,dx=x-p.x,dz=z-p.z
   if(Math.abs(dx)>25||Math.abs(dz)>25)continue
   const k=T.MathUtils.clamp((dx*X+dz*Z)/(X*X+Z*Z),0,1)
   const f=(dx-k*X)**2+(dz-k*Z)**2
   if(f<d){d=f;h=p.y+(q.y-p.y)*k;t=(j+k)/n;side=Math.sign(Z*dx-X*dz)}
  }
  return {d:Math.sqrt(d),h,t,side,w:width*(a==='lunan'?T.MathUtils.smoothstep(t*len,18,32)*.53+.47:1)}
 }
 return {a,b,name,S,n,len,width,at}
})
// Reuse campus trees, lighting, wind and snow so the avenues share a palette.
export function streetPlanting(id,trees,lights){
 const base=origins[id]
 if(!base)return [trees.slice(),lights.slice()]
 const t=[],l=[],relevant=paths.filter(p=>p.a===id||p.b===id)
 // Remove ornamental planting inherited from the unconnected scenery where
 // the new cycling lane passes through it. Preserve tree indices for colour.
 for(let i=0;i<trees.length;i+=5){
  const x=base[0]+trees[i]/10,z=base[2]+trees[i+2]/10
  for(const p of relevant){
   if(z < p.S[0].c.z-42 && z < p.S[p.n].c.z-42 || z>p.S[0].c.z+42&&z>p.S[p.n].c.z+42)continue
   const a=p.at(x,z)
   if(a.d<a.w+.3){trees[i+1]=-30000;trees[i+3]=1}
  }
 }
 for(const p of paths)if(p.a===id||p.b===id){
  for(let i=p.a==='lunan'?17:7;i<p.n-6;i++)for(const e of [-1,1]){
   const at=offset=>p.S[i].c.clone().addScaledVector(p.S[i].side,e*offset).sub(new T.Vector3(...base))
   if(i%5===0){
    const v=at(5.55)
    t.push(Math.round(v.x*10),Math.round(v.y*50),Math.round(v.z*10),Math.round(740+83*Math.sin(i+e)),i%35===0?5:2)
   }
   if(i%10===1){
    const v=at(2.84)
    l.push(Math.round(v.x*10),Math.round((v.y+4.6)*50),Math.round(v.z*10))
   }
  }
 }
 const append=(a,b)=>{const buffer=new Int16Array(a.length+b.length);buffer.set(a);buffer.set(b,a.length);return buffer}
 return [append(trees,t),append(lights,l)]
}
function road(path){
 const {S,n,width:w}=path,g=new T.Group(),batch=[[],[]]
 const asphalt=0x464e54,curb=0xd4d0ba,pine=0x124e47,post=0x40565d
 const at=(i,x=0,h=0)=>S[i].c.clone().addScaledVector(S[i].side,x*(path.a==='lunan'?T.MathUtils.smoothstep(S[i].t*path.len,18,32)*.53+.47:1)).add(new T.Vector3(0,h,0))
 function add(geom,color,lit=0){
  const c=new T.Color(color),data=new Float32Array(geom.attributes.position.count*3)
  for(let j=0;j<data.length;j+=3)c.toArray(data,j)
  geom.setAttribute('color',new T.BufferAttribute(data,3))
  geom.deleteAttribute('uv')
  batch[lit].push(geom.index?geom.toNonIndexed():geom)
 }
 function box(i,x,h,width,height,depth,color,lit=0){
  const p=at(i,x,h),d=S[i].dir
  add(new T.BoxGeometry(width,height,depth).rotateY(Math.atan2(d.x,d.z)).translate(...p),color,lit)
 }
 function strip(x,x2,h,col,first=0,last=n){
  const vs=[],ix=[]
  for(let i=first;i<=last;i++){
   vs.push(...at(i,x,h),...at(i,x2,h))
   if(i!==last){const k=(i-first)*2;ix.push(k,k+2,k+1,k+2,k+3,k+1)}
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));geo.setIndex(ix);geo.computeVertexNormals();add(geo,col)
 }
 strip(-w,w,0,asphalt)
 for(const e of [-1,1]){
  strip(e*3.47,e*3.56,.016,curb)
  strip(e*3.72,e*5.6,.034,0x96897b,3,n-3)
  strip(e*5.6,e*32,-.16,0x637748,6,n-6)
  for(let i=4;i<n-3;i+=1){
   box(i,e*3.79,.025,.17,.14,2,curb)
   if(path.a==='lunan'&&i<17)continue
   if(i%10===1){
    box(i,e*3.96,2.35,.114,4.7,.114,post)
    box(i,e*3.37,4.7,1.29,.11,.18,post)
    box(i,e*2.84,4.6,.61,.1,.36,0xffefba,1)
   }
   if(i%3===0)strip(-.062,.062,.018,0xf1cd62,i,i+1)
  }
 }
 for(let k=0;k<2;k++){
  const m=k?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.74})
  const obj=new T.Mesh(mergeGeometries(batch[k]),m);obj.receiveShadow=obj.castShadow=!k
  obj.name=k?'道灯':'联络路 · 沥青';g.add(obj)
 }
 function sign(i,dir,cn){
  const c=document.createElement('canvas');c.width=1024;c.height=256
  const b=c.getContext('2d');b.fillStyle='#0c4642';b.fillRect(0,0,1024,256)
  b.strokeStyle='#bde6cd';b.lineWidth=7;b.strokeRect(12,12,1000,232);b.fillStyle='#ecfff5'
  b.textAlign='center';b.font='bold 92px Microsoft YaHei';b.fillText('↑  '+cn,512,118)
  b.font='53px Microsoft YaHei';b.fillStyle='#a4e2ce';b.fillText(path.name+'    ·    步行 / 骑行',512,203)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  const board=new T.Mesh(new T.PlaneGeometry(4.4,1.1),new T.MeshBasicMaterial({map:tex}))
  board.position.copy(at(i,0,4.47)).addScaledVector(S[i].dir,-dir*.12);board.lookAt(at(i-dir,0,4.47))
  g.add(board)
 }
 const name={lunan:'麓南校区',yuelu:'岳麓山校区',xiaoxiang:'潇湘校区'}
 for(const i of [path.a==='lunan'?18:5,Math.round(n/2),n-5]){
  const beam=new T.Mesh(new T.BoxGeometry(8,.15,.16),new T.MeshStandardMaterial({color:post}))
  beam.position.copy(at(i,0,4.46));beam.rotation.y=Math.atan2(S[i].dir.x,S[i].dir.z);g.add(beam)
  for(let e of [-1,1]){
   let pole=new T.Mesh(new T.CylinderGeometry(.074,.12,4.5,9),beam.material);pole.position.copy(at(i,e*3.94,2.25));g.add(pole)
  }
  sign(i,1,name[path.b]);sign(i,-1,name[path.a])
 }
 return g
}
export function roads(scene,s,{load,zone,cross,toast}){
 // Cache only one adjacent campus. Hysteresis at the midpoint allows a U-turn.
 let other=null,pending='',epoch=0,wanted=null
 function reset(){
  epoch++;pending='';wanted=null
  if(other){scene.remove(other.root);other.dispose();other=null}
  for(const p of paths)if(p.group)p.group.visible=false
  s.street=null
 }
 function attach(z){
  const id=z.H.id,o=origins[id];if(!o)return
  if(!z.base){
   z.base=z.ground
   const list=paths.filter(p=>p.a===id||p.b===id)
   z.ground=(x,y)=>{
    const [ox,oy,oz]=o
    for(const p of list){
     const a=p.at(x+ox,y+oz)
     if(a.d<a.w-.05)return a.h-oy
     if(a.d<a.w+1.15&&a.t>.025&&a.t<.975)return -999
    }
    return z.base(x,y)
   }
  }
  for(const p of paths){
   if(p.a!==id&&p.b!==id){if(p.group)p.group.visible=false;continue}
   if(!p.group){p.group=road(p);scene.add(p.group)}
   p.group.position.set(...o).multiplyScalar(-1)
  }
 }
 function next(id){
  if(other?.H.id===id||pending===id)return
  const n=++epoch;pending=id
  load(id).then(z=>{
   if(n!==epoch){z.dispose();return}
   if(other){scene.remove(other.root);other.dispose()}
   other=z;pending='';other.root.visible=false;scene.add(other.root)
  }).catch(e=>{if(n===epoch){pending='';toast('校区读取失败，请检查离线资源')};console.error(e)})
 }
 function hop(dest){
  if(!origins[s.id]||!origins[dest]||s.id===dest)return null
  const id=s.id==='lunan'?dest:'lunan'
  return s.campuses.find(c=>c.id===s.id).places.find(p=>p.to===id)
 }
 function navigate(row,index){
  const gate=hop(row.id)
  if(!gate)return false
  wanted={row,index};s.nav=gate;toast('沿路前往 '+gate.name+'　·　可步行或骑行');return true
 }
 function update(q,time,night,snow,wind){
  const id=s.id,o=origins[id],on=!!o&&!s.room&&!s.sky&&!s.rush
  s.street=null
  if(other)other.root.visible=false
  const x=s.x+(o?.[0]||0),z=s.z+(o?.[2]||0)
  for(const p of paths){
   if(!p.group)continue
   const possible=on&&(p.a===id||p.b===id)
   const forward=p.a===id,start=forward?0:p.n,end=p.S[start].c
   const a=possible?p.at(x,z):null,near=possible&&Math.hypot(end.x-x,end.z-z)<135
   p.group.visible=possible&&(near||a.d<21)
   if(!p.group.visible)continue
   const dest=forward?p.b:p.a
   if(near||a.d<6)next(dest)
   if(other?.H.id===dest&&a.d<12){
    let ox=origins[dest].map((v,i)=>v-o[i])
    other.root.position.set(...ox)
    other.root.visible=true;other.park.group.visible=false
    other.update(s.x-ox[0],s.z-ox[2],0,time,night,snow,wind)
   }
   if(a.d>=a.w+.25)continue
   const progress=forward?a.t:1-a.t
   if(a.t>.016&&a.t<.984){
    s.street=p.name
    const direction=(wanted?(hop(wanted.row.id)?.to===dest?forward:!forward):-Math.sin(s.yaw)*p.S[Math.round(a.t*p.n)].dir.x-Math.cos(s.yaw)*p.S[Math.round(a.t*p.n)].dir.z>=0)
    const id2=direction?p.b:p.a,distance=Math.round((direction?1-a.t:a.t)*p.len)
    s.roadText='沿 '+p.name+' 前往 '+s.campuses.find(c=>c.id===id2).name+'　·　'+distance+' m'
   }
   if(progress<.535||other?.H.id!==dest)continue
   const origin=origins[dest],old=zone(),fresh=other
   const delta=o.map((v,i)=>v-origin[i])
   old.root.position.set(...delta);fresh.root.position.set(0,0,0);fresh.root.visible=true;fresh.park.group.visible=true
   other=old;attach(fresh);cross(fresh,delta)
   if(wanted){
    if(dest===wanted.row.id){s.nav=wanted.row.places[wanted.index];wanted=null}
    else s.nav=hop(wanted.row.id)
   }else s.nav=null
   toast('进入 '+s.campus+'　·　'+p.name);break
  }
 }
 return {reset,attach,update,navigate,clear:()=>{wanted=null},paths,origins}
}
