// Render kit for the two temporary events. Meshes are shared between retries.
import * as T from 'three'
import {makeHuman,makeBike} from './actors.js'

const PI=Math.PI, X=PI/2, G=0x79f6d5, INK=0x152e40, MILK=0xe2e8e6
export const LOT={x:-68,z:8.3,ground:.046,step:2.06,depth:5.2}
const tmp=new T.Object3D()
function batch(group,geo,mat,capacity,shadow=true){
 const inst=new T.InstancedMesh(geo,mat,capacity)
 inst.castShadow=shadow; inst.receiveShadow=shadow; inst.frustumCulled=false
 inst.instanceMatrix.setUsage(T.DynamicDrawUsage); inst.count=0
 group.add(inst)
 return inst
}
function put(inst,x,y,z,angle=0,w=1,h=1,d=1,color,tilt=0){
 tmp.position.set(x,y,z);tmp.rotation.set(tilt,angle,0,'YXZ');tmp.scale.set(w,h,d)
 tmp.updateMatrix()
 inst.setMatrixAt(inst.count,tmp.matrix)
 if(color!=null)inst.setColorAt(inst.count,new T.Color(color))
 ++inst.count
}
function flush(inst){
 inst.visible=!!inst.count
 if(inst.visible)inst.instanceMatrix.needsUpdate=true
}
function tex(w,h){
 const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const mat=new T.MeshBasicMaterial({map,toneMapped:false})
 return {mat,ctx:canvas.getContext('2d'),map}
}
function board(group,mat,x,y,z,w,h,rot=0,uv=null){
 const geo=new T.PlaneGeometry(w,h)
 if(uv){
  let u=geo.attributes.uv
  for(let i=0;i<4;i++)u.setXY(i,uv[0]+uv[2]*u.getX(i),uv[1]+uv[3]*u.getY(i))
 }
 const panel=new T.Mesh(geo,mat)
 panel.position.set(x,y,z);panel.rotation.y=rot;group.add(panel)
 return panel
}
function text(ctx,label,x,y,size,color='#f4fafb',align='center',weight=700){
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px "Microsoft YaHei", sans-serif'
 ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillText(label,x,y)
}

// Instance the painted frames, forks and spinning wheels. All students retain
// their independent skeleton, stride and timing. Only nearby students animate.
export function studentPool(scene){
 const group=new T.Group();group.name='下课潮 · 行人和车流';scene.add(group)
 const walkers=new Map(),reserve=[],batches=[]
 // Faint diffuse tyre and foot contacts prevent hovering under tree shade,
 // where the main sun shadow is already fully occluded by the canopy.
 const shade=tex(64,64)
 const falloff=shade.ctx.createRadialGradient(32,32,0,32,32,32)
 falloff.addColorStop(0,'rgba(10,15,23,.46)')
 falloff.addColorStop(.6,'rgba(12,19,27,.22)')
 falloff.addColorStop(1,'rgba(13,20,28,0)')
 shade.ctx.fillStyle=falloff;shade.ctx.fillRect(0,0,64,64)
 Object.assign(shade.mat,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
 const contacts=batch(group,new T.PlaneGeometry(),shade.mat,512,false)
 batches.push(contacts)
 const wheels=makeBike(0).children[2]
 const rims=batch(group,wheels.geometry,wheels.material,512)
 batches.push(rims)
 const colors=Array.from({length:7},(_,i)=>{
  const [a,b]=makeBike(i).children
  const frame=batch(group,a.geometry,a.material,96),fork=batch(group,b.geometry,b.material,96)
  batches.push(frame,fork)
  return {frame,fork}
 })
 let serial=0
 function body(seed,x,y,z,yaw,speed,riding,t,dt,chat=false){
  let m=walkers.get(seed)
  if(!m){
   m=reserve.pop()||makeHuman(seed)
   walkers.set(seed,m)
   if(!m.parent)group.add(m)
  }
  m.userData.tick=serial; m.visible=true; m.position.set(x,y,z);m.rotation.y=yaw
  m.userData.animate({time:t+seed*.123,dt,speed,ride:riding,chat})
  if(!riding)put(contacts,x,y+.012,z,yaw,.944,1.01,1,null,-X)
 }
 function bike(id,x,y,z,yaw,spin=0){
  const {frame,fork}=colors[id%7]
  put(frame,x,y,z,yaw)
  put(contacts,x,y+.012,z,yaw,.96,2.2,1,null,-X)
  const dx=Math.sin(yaw),dz=Math.cos(yaw)
  put(fork,x-.56*dx,y,z-.56*dz,yaw)
  for(let axle of [-.56,.48])put(rims,x+axle*dx,y+.218,z+axle*dz,yaw,1,1,1,null,spin)
 }
 return {group,body,bike,
  begin(){serial++;for(const b of batches)b.count=0},
  end(){
   for(const [seed,m] of walkers)if(m.userData.tick!==serial){
    m.visible=false;reserve.push(m);walkers.delete(seed)
   }
   for(const b of batches)flush(b)
  }
 }
}

// One charging court. Ten stalls either side, two canopies, socket and
// connector per stall, with a dynamic LED strip angled towards the aisle.
export function chargerYard(scene){
 const {x:cx,z:cz,step,depth}=LOT
 const group=new T.Group();group.name='升华园 · 夜航充电棚';scene.add(group)
 const unit=new T.BoxGeometry(), paint=new T.MeshStandardMaterial({roughness:.59,metalness:.15})
 const boxes=batch(group,unit,paint,700)
 const lights=batch(group,unit,new T.MeshBasicMaterial({toneMapped:false}),100,false)
 const cableGeo=new T.TubeGeometry(new T.CatmullRomCurve3([
  [0,1.34,0],[.04,1.19,.13],[.14,.57,.18],[.2,.34,.46],[.23,.39,.68],[.24,.53,1.13],[.155,.54,1.27]
 ].map(a=>new T.Vector3(...a))),14,.018,6,false)
 const cables=batch(group,cableGeo,new T.MeshStandardMaterial({color:0x2a363a}),20)
 const b=(x,y,z,w,h,d,color,yaw=0,tilt=0)=>put(boxes,cx+x,y,cz+z,yaw,w,h,d,color,tilt)
 const l=(x,y,z,w,h,d,color)=>put(lights,cx+x,y,cz+z,0,w,h,d,color)
 b(0,.005,0,27,.08,14.5,0x777f85)
 for(let i=-1;i<=1;i++)b(i*8,.048,0,.022,.006,14.4,0x44535c)
 for(let a of [-1,1]){
  b(0,.05,3.94*a,20.6,.01,3.11,0x496568)
  b(0,.061,3.53*a,20.6,.014,.063,MILK)
  b(0,.065,a*6.68,20.6,.25,.44,0x969fa2)
  b(0,.04,2.38*a,20.6,.025,.049,0xe5dcac)
  b(0,.068,a*7.03,26,.062,.16,MILK)
  for(let j=-5;j<=5;j++){
   const x=j*step
   b(x,.062,a*5.08,.06,.018,3.1,MILK)
   if(j%2){
    b(x,.31,a*6.73,.36,.56,.38,0xffb957)
    b(x,.36,a*6.73,.37,.12,.39,INK)
    b(x,1.78,a*6.73,.165,2.82,.21,MILK)
    b(x,2.79,a*5.21,.14,.14,3.45,INK,0,a*.123)
    b(x,2.53,a*6.13,.117,.1,1.35,INK,0,a*.683)
   }
  }
  b(0,1.18,a*6.72,20.5,1.99,.07,0x2d595c)
  b(0,2.636,a*3.52,20.81,.13,.175,INK)
  b(0,2.826,a*5.246,20.97,.097,3.96,0xbfcad3,0,a*.126)
  for(let k=0;k<39;k++)b((k-19)*.547,2.91,a*5.246,.044,.126,3.97,0x899aa3,0,a*.126)
  b(0,2.102,a*6.401,20.72,.257,.17,INK)
  l(0,2.55,a*3.52,20.66,.045,.12,0xf9f6e8)
  l(0,2.08,a*6.289,20.6,.059,.046,G)
  if(a===1)for(let k=-5;k<=5;k++)b(k*1.81,.064,0,.74,.012,.063,MILK)
  for(let j of [-1,1]){
   for(let line of [-1,1])b(j*11.67,.052,a*1.38+line*.13,.62,.018,.077,MILK,-a*line*.51)
  }
 }
 // Overhead luminaires keep the sheltered aisle readable on a rainy night.
 const bulbs=[]
 for(const u of [-8.24,0,8.24]){
  for(let side of [-1,1]){
   b(u,2.888,side*3.422,.114,.72,.123,INK)
   b(u,2.977,side*3.023,.087,.074,1.155,INK,0,-side*.478)
  }
  b(u,3.24,0,.151,.122,6.965,INK)
  b(u,3.136,0,.427,.107,1.64,0x6f7b83)
  l(u,3.07,0,.393,.033,1.574,0xffeed8)
  const bulb=new T.PointLight(0xffeac9,18,10,1.8)
  bulb.position.set(cx+u,3.01,cz)
  group.add(bulb);bulbs.push(bulb)
 }
 const {mat,ctx,map}=tex(1024,640)
 const lamps=batch(group,unit,new T.MeshBasicMaterial({toneMapped:false}),80,false)
 const cells=[]
 for(let i=0;i<20;i++){
  const side=i<10?-1:1, yaw=side<0?0:PI
  const x=((i%10)-4.5)*step
  // Switch unit and protected receptacle at the head of every bay.
  b(x,1.062,side*6.58,.16,1.707,.241,INK)
  b(x,1.28,side*6.411,.49,.72,.253,MILK)
  b(x,1.39,side*6.274,.389,.321,.04,INK)
  b(x,1.09,side*6.26,.238,.177,.062,0x243e54)
  l(x,1.483,side*6.235,.28,.05,.028,G)
  b(x,2.215,side*3.597,1.94,.738,.119,INK)
  board(group,mat,cx+x,2.185,cz+side*3.531,1.865,.632,yaw,[(i%4)*.25,.8-.2*Math.floor(i/4),.25,.2])
  cells.push({x:cx+x,z:cz+side*depth,yaw,side,sign:(side<0?'A':'B')+String(i%10+1).padStart(2,'0')})
 }
 function show(slots,hour){
  const light=1-T.MathUtils.smoothstep(Math.sin((hour-6)*PI/12),-.15,.15)
  for(const lamp of bulbs)lamp.intensity=1.2+24*light
  let dirty=false; lamps.count=cables.count=0
  slots.forEach((p,i)=>{
   const {x,z,side,sign,yaw}=cells[i]
   const state=p.state,c=({free:'#7df6c1',full:'#73d6ff',busy:'#ffb871',leave:'#b4c5d2',arrive:'#f7c3b6',mine:'#9cfcab'})[state]
   const label=({free:'空闲',full:'已满',busy:'充电',leave:'驶离',arrive:'入位',mine:'我的车'})[state]
   const percent=Math.min(100,Math.floor(p.battery))
   const plugged=state==='full'||state==='busy'||state==='mine'
   if(plugged)put(cables,x,.01,cz+side*6.25,yaw)
   put(lamps,x,1.34,cz+side*6.235,0,.197,.088,.042,c)
   put(lamps,x,1.85,cz+side*3.484,0,1.865,.049,.018,c)
   if(state==='free'||state==='mine'){
    put(lamps,x,.075,cz+side*3.82,0,1.66,.02,.19,c)
    put(lamps,x,2.905,cz+side*3.51,0,.42,.45,.187,c)
   }
   const key=state+(plugged?percent:'')
   if(cells[i].key===key)return
   dirty=true;cells[i].key=key
   ctx.save();ctx.translate(i%4*256,Math.floor(i/4)*128)
   ctx.fillStyle='#0b1e2a';ctx.fillRect(0,0,256,128)
   ctx.fillStyle=c;ctx.fillRect(11,12,4,100)
   text(ctx,sign,27,37,39,'#ecf2f7','left')
   text(ctx,label,242,38,state==='mine'?31:39,c,'right')
   if(plugged){
    ctx.fillStyle='#284255';ctx.fillRect(25,85,116,15)
    ctx.fillStyle=c;ctx.fillRect(25,85,1.16*percent,15)
    text(ctx,percent+'%',240,93,31,c,'right')
   }else text(ctx,state==='free'?'可接入':'请让行',135,92,31,c)
   ctx.restore()
  })
  if(dirty)map.needsUpdate=true
  flush(lamps);lamps.instanceColor.needsUpdate=true;flush(cables)
 }
 return {group,cells,show}
}


// X westbound, sampled from the centreline of the existing asphalt mesh.
const path=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7],[-194,-110]]
export function road(x){
 let i=1
 while(i<path.length-1&&x<path[i][0])i++
 const [a,z]=path[i-1],[b,v]=path[i]
 return z+(v-z)*(x-a)/(b-a)
}
export const finish=-162
export function route(scene){
 const group=new T.Group();group.name='升华公寓 · 导行灯';scene.add(group)
 const {mat,ctx}=tex(768,128)
 ctx.fillStyle='#103746';ctx.fillRect(0,0,768,128)
 ctx.fillStyle='#88f1cd';ctx.fillRect(12,12,9,104)
 text(ctx,'升华公寓    34 栋',384,66,78)
 board(group,mat,finish,3.96,road(finish),6.7,1.12,X)
 const box=new T.BoxGeometry()
 const poles=batch(group,box,new T.MeshStandardMaterial({color:INK}),6)
 const glow=batch(group,box,new T.MeshBasicMaterial({toneMapped:false}),128,false)
 put(poles,finish-.11,3.96,road(finish),0,.18,1.3,7.16)
 for(let a of [-1,1]){
  put(poles,finish,1.87,road(finish)+a*3.59,0,.19,3.76,.19)
  put(glow,finish+.11,1.87,road(finish)+a*3.59,0,.035,3.76,.119,G)
  if(a===1)put(glow,finish,3.28,road(finish),0,.156,.053,7.16,G)
 }
 for(let i=0;i<14;i++)put(glow,finish,.092,road(finish)-3.24+.5*i,0,1,.03,.25,G)
 const markers=[[-30,-2.22],[-60,1.82],[-90,-2.22],[-120,1.92]]
 const strips=markers.map(([x,z])=>{
  let stream=batch(group,box,new T.MeshBasicMaterial({toneMapped:false}),16,false)
  for(let a of [-1,1])for(let k=0;k<3;k++){
   const xx=x+k*.92
   put(stream,xx,.092,road(xx)+z+a*.53,a*.533,.25,.034,1.25,G)
  }
  return stream
 })
 return {group,markers,show(index,t){
  strips.forEach((m,j)=>{
   m.visible=j>=index
   m.material.color.setScalar(index===j?.87+.13*Math.sin(6*t):.65)
  })
 }}
}
