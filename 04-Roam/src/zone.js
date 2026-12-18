import * as T from 'three'
import {streetPlanting} from './links.js'
import { makePark } from './park.js'
const wait=()=>new Promise(r=>requestAnimationFrame(r))
// Script tags dispatch via a shared serial queue, including adjacent streaming.
let serial=Promise.resolve()
function stream(id){
 const read=serial.then(()=>readZone(id));serial=read.catch(()=>{})
 return read
}
function readZone(id){
 return new Promise((resolve,reject)=>{
  const tag=document.createElement('script')
  const end=()=>{tag.remove();delete window.ROAM_ZONE}
  window.ROAM_ZONE=(k,encoded)=>{
   end()
   if(k!==id)return reject(Error('校区数据错误'))
   const raw=atob(encoded),buf=new Uint8Array(raw.length)
   for(let i=0;i<raw.length;i++)buf[i]=raw.charCodeAt(i)
   resolve(new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer())
  }
  tag.src='data/'+id+'.js'
  tag.onerror=()=>{end();reject(Error('找不到 '+tag.src))}
  document.head.appendChild(tag)
 })
}
export async function openZone(id,material,progress){
 const root=new T.Group(),tiles=[]
 progress(.08)
 const packed=await stream(id)
 progress(.26)
 let off=new DataView(packed).getUint32(0,true)+4
 const H=JSON.parse(new TextDecoder().decode(new Uint8Array(packed,4,off-4)))
 const {w,h,trees,lights,chunks,bounds,rate}=H
 const tagged=H.faceMaterials==='u16'
 if(tagged&&!Array.isArray(H.materials))throw Error('缺少校区材质表')
 const grid=new Int16Array(packed,off,w*h).slice();off+=w*h*2
 const pts=new Int16Array(packed,off,trees*5);off+=trees*10
 const lp=new Int16Array(packed,off,lights*3);off+=lights*6
 function ground(x,z){
  const i=Math.round((x-bounds[0])*rate),j=Math.round((z-bounds[2])*rate)
  if(i<1||j<1||i>=w-1||j>=h-1)return -999
  return grid[i+j*w]/100
 }
 function near(x,z,r=.32,limit=10){
  for(let t=0;t<limit*26;t++){
   const angle=t*2.399963,dist=t===0?0:Math.sqrt(t/26*limit)
   const a=x+Math.sin(angle)*dist,b=z+Math.cos(angle)*dist,y=current.ground(a,b)
   if(y<-200)continue
   if([[r,0],[-r,0],[0,r],[0,-r]].every(([dx,dz])=>Math.abs(current.ground(a+dx,b+dz)-y)<.48))return [a,b,y]
  }
  return null
 }
 await wait()
 for(let n=0;n<chunks.length;n++){
  const [count,tier,x,y,z,sx,sy,sz]=chunks[n]
  const src=new Uint16Array(packed,off,count*9);off+=count*18
  const col=new Uint8Array(packed,off,count*4);off+=count*4
  const faceIds=tagged?new Uint16Array(packed,off,count):null
  if(tagged)off+=count*2
  if(tier===2&&count<5)continue
  const positions=new Float32Array(count*9),tone=new Uint8Array(count*12)
  for(let i=0,j=0,l=0;i<count;i++,l+=4){
   for(let e=0;e<3;e++){
    positions[j]=src[j]*sx+x;positions[j+1]=src[j+1]*sy+y;positions[j+2]=src[j+2]*sz+z;j+=3
    const b=i*12+e*4
    tone[b]=col[l];tone[b+1]=col[l+1];tone[b+2]=col[l+2];tone[b+3]=col[l+3]
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(positions,3))
  geo.setAttribute('tint',new T.BufferAttribute(tone,4,true))
  if(faceIds){
   // CPU-only. Copy the slice to avoid retaining the whole decompressed pack.
   geo.userData.materialIds=faceIds.slice()
   geo.userData.materialNames=H.materials
  }
  geo.boundingBox=new T.Box3(new T.Vector3(x,y,z),new T.Vector3(x+65535*sx,y+65535*sy,z+65535*sz)).expandByScalar(.004)
  geo.computeBoundingSphere()
  const mesh=new T.Mesh(geo,material)
  mesh.receiveShadow=true;mesh.castShadow=tier<2
  const {center,radius}=geo.boundingSphere
  root.add(mesh);tiles.push({mesh,x:center.x,z:center.z,radius,tier})
  if(n%120===60){progress(.3+.45*n/chunks.length);await wait()}
 }
 if(off!==packed.byteLength)throw Error('模型校验失败')
 progress(.80)
 const park=makePark(...streetPlanting(id,pts,lp)),parkMotion={time:0,wind:.03}
 park.group.traverse(o=>{
  if(o.isInstancedMesh){o.userData.parkTree=true;o.userData.parkMotion=parkMotion}
 })
 root.add(park.group)
 function update(x,z,quality,time,night,snow,wind){
  const scale=[.64,1,1.42][quality]
  for(let i=0;i<tiles.length;i++){
   const b=tiles[i],v=([408,156,55,129,490][b.tier]*scale+b.radius)
   b.mesh.visible=(b.x-x)**2+(b.z-z)**2<v*v
  }
  park.update(x,z,quality,time,night,snow,wind)
  parkMotion.time=time;parkMotion.wind=wind
 }
 function dispose(){
  for(let t of tiles)t.mesh.geometry.dispose()
  park.dispose()
  root.clear()
 }
 const current={root,ground,near,update,dispose,tiles,park,grid,H}
 return current
}
