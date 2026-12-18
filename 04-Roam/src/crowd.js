import * as T from 'three'
import {makeHuman,makeBike} from './actors.js'
const sin=Math.sin,cos=Math.cos,pi=Math.PI
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const names=['陈同学','小宇','杜学姐','周同学','阿梧','叶子','蒋学长','林老师','小齐','白同学','阿祺','姚同学','夏学姐','顾同学','季同学','彭同学','邵同学','罗同学']
export function people(scene){
 const group=new T.Group();scene.add(group)
 const bikes=Array.from({length:5},(_,i)=>{
  let mesh=makeBike(i)
  group.add(mesh)
  return {mesh,x:0,y:0,z:0,yaw:0,active:false,owner:null}
 })
 const westStairs=(s,x,z)=>s.id==='xiaoxiang'&&x>=202.58&&x<=219.1&&z< -26.65&&z> -59.98
 const list=Array.from({length:18},(_,i)=>{
  const mesh=makeHuman(i+1)
  group.add(mesh)
  return {mesh,key:i,name:names[i],active:false}
 })
 let room=null
 function spawn(p,s,zone,far){
  const ride=p.key<4
  const hub=p.key===0||p.key===4
  const landmark=s.id==='yuelu'&&s.nearest?.name==='南校门'
  const theta=s.yaw+(landmark&&hub?(p.key===0?.66:-.78):(Math.random()>.5?1:-1)*(.45+Math.random()*3.8))
  const gap=far?27+Math.random()*14:landmark&&hub?(p.key===4?2.85:5.6):hub?6.5+Math.random()*12:9+Math.random()*32
  let pos=zone.near(s.x-sin(theta)*gap,s.z-cos(theta)*gap,.35,6)
  if(pos&&ride&&westStairs(s,pos[0],pos[1]))pos=zone.near(196-p.key*1.8,pos[1],.35,5)
  p.active=!!pos
  if(!pos)return
  const [x,z,y]=pos
  const yaw=p.key===0?s.yaw+Math.PI:Math.random()*2*pi
  Object.assign(p,{x,y,z,yaw,angle:yaw,bike:ride&&!p.lost?bikes[p.key+1]:null,wait:p.key===0?3.5:p.key===4?5:Math.random()*2,next:2+Math.random()*6,vel:0,chat:false,sit:false})
  if(p.bike)Object.assign(p.bike,{owner:p,active:true,x,y,z,yaw})
 }
 function reset(s,zone){
  room=null
  bikes.forEach(b=>{b.active=false;b.owner=null;b.mesh.visible=false})
  for(let p of list){p.lost=false;spawn(p,s,zone,false)}
  if(s.id==='xiaoxiang'&&s.nearest?.name==='体育场')for(const p of list){if(p.bike){p.bike.active=false;p.bike.owner=null;p.bike=null;p.lost=true}}
 }
 function mount(s,zone,b){
  if(!b){
   b=bikes[0]
   const spot=zone.near(s.x,s.z,.34,3)
   if(!spot)return
   Object.assign(b,{active:true,x:spot[0],z:spot[1],y:spot[2],yaw:s.yaw})
  }
  let lost=b.owner
  if(lost){
   lost.bike=null;lost.lost=true;lost.wait=4;lost.angle=s.yaw;lost.yaw=s.yaw;lost.vel=0
   const point=zone.near(b.x+1.2*cos(b.yaw),b.z-1.2*sin(b.yaw),.28,3)
   if(point){lost.x=point[0];lost.z=point[1];lost.y=point[2]}
   b.owner=null
  }
  if(lost)b.yaw=s.yaw
  Object.assign(s,{x:b.x,z:b.z,y:b.y,yaw:b.yaw,ride:true,vehicle:b,drive:b.yaw,speed:0,velocity:0,item:0})
  return lost
 }
 function stop(s,zone){
  const b=s.vehicle
  if(!b)return
  Object.assign(b,{x:s.x,z:s.z,y:s.y,yaw:s.drive})
  let point=zone.near(b.x+1.18*cos(b.yaw),b.z-1.18*sin(b.yaw),.35,4)
  if(point)[s.x,s.z,s.y]=point
  Object.assign(s,{vehicle:null,ride:false,speed:0,velocity:0})
 }
 function update(s,dt,time,zone,inside){
  room=inside
  for(let p of list){
   const i=p.key
   if(room){
    let r=room.people[i]
    p.mesh.visible=!!r
    if(!r)continue
    p.mesh.position.set(r.x,0,r.z);p.mesh.rotation.y=r.yaw
    p.mesh.userData.animate({time:time+i,dt,sit:r.sit,chat:i===0||s.talk===p})
    continue
   }
   if(!p.active||dist(s,p)>62)spawn(p,s,zone,true)
   p.mesh.visible=p.active
   if(!p.active)continue
   let ride=!!p.bike
   p.wait-=dt;p.next-=dt
   if(p.next<0){p.angle+=Math.random()*3.3-1.65;p.next=3+Math.random()*6;if(!ride&&Math.random()<.36)p.wait=2+Math.random()*5}
   const close=dist(s,p)
   if(close<(ride?2.1:1.48)&&p.wait<0){
    p.wait=.45;p.angle=Math.atan2(s.x-p.x,s.z-p.z)
   }
   if(s.talk===p)p.yaw=p.angle=Math.atan2(p.x-s.x,p.z-s.z)
   p.yaw+=Math.atan2(sin(p.angle-p.yaw),cos(p.angle-p.yaw))*Math.min(1,dt*5)
   const v=p.wait>0||s.talk===p?0:ride?3.65+i*.31:(s.id==='xiaoxiang'&&s.nearest?.name==='体育场'?2.86:i%3===0?1.59:1.07)
   p.vel+=(v-p.vel)*Math.min(1,dt*8)
   let x=p.x-sin(p.yaw)*p.vel*dt,z=p.z-cos(p.yaw)*p.vel*dt,y=zone.ground(x,z)
   const ahead=zone.ground(x-sin(p.yaw)*.46,z-cos(p.yaw)*.46)
   const stairs=ride&&westStairs(s,x-sin(p.yaw)*.9,z-cos(p.yaw)*.9)
   if(!stairs&&Math.abs(p.y-y)<.43&&Math.abs(p.y-ahead)<.54){
    p.x=x;p.z=z;p.y=y
   }else if(p.wait<0){
    p.angle=p.yaw+2.61+Math.random()*.86;p.wait=.52;p.vel=0
   }
   if(ride)Object.assign(p.bike,{x:p.x,y:p.y,z:p.z,yaw:p.yaw})
   p.mesh.position.set(p.x,p.y,p.z);p.mesh.rotation.y=p.yaw
   p.mesh.userData.animate({time:time+i*.58,dt,ride,speed:p.vel,chat:s.talk===p||p.lost&&p.wait>0})
  }
  for(let b of bikes){
   let own=b===s.vehicle
   if(own)Object.assign(b,{x:s.x,z:s.z,y:s.y,yaw:s.drive})
   b.mesh.visible=!room&&b.active&&(!own||!s.first)
   if(!b.mesh.visible)continue
   b.mesh.position.set(b.x,b.y,b.z);b.mesh.rotation.y=b.yaw
   b.mesh.userData.animate({time,dt,speed:own?s.velocity:b.owner?.vel||0,turn:own?s.turn:0})
  }
 }
 return {list,bikes,update,reset,mount,stop,group}
}
