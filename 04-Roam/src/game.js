import * as T from 'three'
import {openZone} from './zone.js'
import {daylight} from './light.js'
import {campuses} from './places.js'
import {makeUI} from './ui.js'
import {createXxHall} from './xxhall.js'
import {traceSurface} from './trace.js'
import {makeRoom} from './interiors.js'
import {makeHuman,makeHands} from './actors.js'
import {people,dist} from './crowd.js'
import {activities,roomNames} from './life.js'
import {race} from './lap.js'
import {roads} from './links.js'
import {makeSky} from './sky.js'
import {rushHour} from './rush.js'
import {evening} from './evening.js'
import {makeAudio} from './audio.js'

const canvas=document.getElementById('game'), sin=Math.sin,cos=Math.cos,clamp=T.MathUtils.clamp
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false})
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const scene=new T.Scene(),camera=new T.PerspectiveCamera(66,innerWidth/innerHeight,.035,2000)
scene.background=new T.Color(0xadc6db)
scene.add(camera)
const sun=daylight(scene,renderer,camera),audio=makeAudio(),hero=makeHuman(0),hands=makeHands(),crowd=people(scene)
scene.add(hero);camera.add(hands)
const keys=new Set(),skyHours={'晴日':15.75,'晚霞':18.09,'雨夜':21.2,'飘雪':13.05,'极光':22.25,'雷暴':17.38}
const key='xiangxing.save.1',quality=['流畅','均衡','精致']
const s={campuses,campus:'岳麓山校区',id:'yuelu',place:'南校门',speed:0,x:0,y:0,z:0,yaw:0,pitch:0,jump:0,vy:0,turn:0,ride:false,first:true,vehicle:null,drive:0,velocity:0,
 room:'',prompt:'',panel:'',nearest:null,objective:'',challenge:'',focus:null,locked:false,flashlight:false,volume:.59,weather:'晴日',hour:16.47,quality:'均衡',fps:0,boost:0,ammo:0,reserve:0,drink:0,reload:0,kick:0,
 item:0,aim:0,coins:55,stamps:0,total:campuses.reduce((a,c)=>a+c.places.length,0),drinks:[],flags:{},best:0,quest:null,round:null,nav:null,visible:true,cycle:false}
let zone=null,indoor=null,location=campuses[0],busy=true,from=null,paused=false,hold=false,aiming=false,lastVol=.59,photo=false,travelIndex=0
let saved={}
try{
 saved=JSON.parse(localStorage.getItem(key)||'{}')
 for(const p of ['coins','flags','volume','best','quality','quest','drinks','hour','weather','first','cycle'])if(saved[p]!=null)s[p]=saved[p]
 for(const c of campuses)c.places.forEach((p,i)=>{p.collected=!!saved.stamps?.includes(c.id+i);if(p.collected)s.stamps++})
}catch{}
function save(){
 const data={id:s.id,index:travelIndex,stamps:[]}
 for(const p of ['coins','flags','volume','best','quality','quest','drinks','hour','weather','first','cycle'])data[p]=s[p]
 for(const c of campuses)c.places.forEach((p,i)=>{if(p.collected)data.stamps.push(c.id+i)})
 try{localStorage.setItem(key,JSON.stringify(data))}catch{}
}
const ui=makeUI(command)
document.getElementById('init').style.display='none'
const toast=m=>ui.toast(m),play=(...args)=>audio.play(...args)
let lens=49,scanWait=0
const trace=()=>traceSurface(camera,indoor?.group||zone.root,new T.Vector3(s.x,lastGround+(s.seated?1.17:1.64)+s.jump,s.z))
const act=activities(s,{open:dialog,toast,play,save,travel,enter,leave,seat,stop,ride,still,interact:()=>s.rush?rush.interact():act.action(),camera,scene,hero,hands,trace,inside:()=>indoor})
const event=race(scene,s,{play,toast,save,stop,ride,dialog})
const sky=makeSky({s,camera,scene,canvas,keys,zone:()=>zone,command,land:()=>{
 s.nearest=location.places.reduce((p,b)=>dist(s,p)<dist(s,b)?p:b)
 travelIndex=location.places.indexOf(s.nearest)
 lastGround=s.y;crowd.reset(s,zone);clear();ui.visible(s.visible);save()}})
const rush=rushHour(scene,s,{play,toast,dialog,save,ride,stop,crowd,travel,zone:()=>zone,ground:y=>lastGround=y})
const stroll=evening(scene,s,{play,toast,dialog,save,travel,seat,zone:()=>zone,ground:y=>lastGround=y})
const links=roads(scene,s,{load:id=>openZone(id,sun.material,()=>{}),zone:()=>zone,toast,cross(fresh,[dx,dy,dz]){
 zone=fresh;location=campuses.find(c=>c.id===fresh.H.id)
 travelIndex=location.places.findIndex(p=>p.to===s.id)
 for(const p of [s,...crowd.list,...crowd.bikes]){p.x+=dx;p.y+=dy;p.z+=dz}
 lastGround+=dy
 s.id=location.id;s.campus=location.name;s.nearest=location.places[travelIndex];s.place=s.nearest.name
 act.clearFX();stroll.attach(zone);save()
}})
function fly(){
 if(s.sky){sky.land();return}
 if(s.panel)close()
 if(indoor)leave()
 if(s.ride)stop()
 if(s.seated)seat(null)
 release();stepReset();links.clear();s.nav=null;ui.visible(true);sky.start()
}
function menuChoice(v){
 if(s.panel)close()
 if(v==='sky')return fly()
 if(s.sky)sky.land()
 if(v==='charge'||v==='traffic')return rush.ask(v)
 const xx=campuses.find(c=>c.id==='xiaoxiang')
 if(v==='music')return travel(xx,3).then(()=>{if(!busy&&s.id===xx.id)enter(xx.places[3])})
 if(v==='labs'){
  dialog('开放日','走近建筑按 E 进入，X 可随时返回校园。',[9,10,11,12,13,15].map(i=>({label:xx.places[i].name+'　·　'+roomNames[xx.places[i].type],run:()=>travel(xx,i)})));return
 }
 if(v==='route'){
  dialog('三校骑行','选择一段路，把方向标放到本校出口。按 G 叫车。沿指示牌通过校界，全程保留天气、车速和视角。\n\n校外街景经过简化，仅供游戏探索。',campuses.flatMap(c=>c.places.flatMap((p,i)=>p.to?[{label:c.name+'　→　'+p.name.slice(1),run:()=>{
    const r=campuses.find(z=>z.id===p.to),dest=r.id==='lunan'?0:r.id==='xiaoxiang'?2:1
    const guide=()=>{links.navigate(r,dest)}
    if(s.id===c.id){if(indoor)leave();guide()}else travel(c,i).then(guide)
  }}]:[])));return
 }
 stroll.menu(v)
}
const nowQ=()=>Math.max(0,quality.indexOf(s.quality))
let scale=1,resizePending=true
function size(){
 resizePending=true
}
// Resizing clears the WebGL drawing buffer. Commit only before a render,
// including after adaptive quality changes and fullscreen transitions.
function applySize(){
 resizePending=false
 const q=nowQ(),maxW=[1180,1680,2560][q],pixel=Math.min(devicePixelRatio,maxW/innerWidth,Math.sqrt(maxW*maxW*9/(16*innerWidth*innerHeight)))
 renderer.setDrawingBufferSize(innerWidth,innerHeight,Math.max(.32,pixel*scale))
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
addEventListener('resize',size);size()
function clear(){
 hold=aiming=false;keys.clear()
}
function release(){
 clear()
 if(document.pointerLockElement===canvas)document.exitPointerLock()
}
function close(){
 s.panel='';s.talk=null;s.storyDialog=null;ui.close();clear();canvas.focus({preventScroll:true})
}
function panel(id){
 if(s.panel===id)return close()
 release();s.storyDialog=null;s.panel=id;ui.open(id,id==='map'&&indoor?{...s,...from}:s);play('click')
}
function dialog(title,body,options){
 release();s.panel='dialog';ui.dialog(title,body,options)
}
function command(k,v){
 if(busy)return
 audio.start()
 if(k==='close'){close();return}
 if(k==='panel'){panel(v);return}
 if(k==='playmenu'||k==='play'||k==='sky'){
  if(s.rush)return toast('按 X 结束当前挑战后切换')
  if(k==='playmenu')panel('games')
  else if(k==='sky')fly()
  else menuChoice(v)
  return
 }
 if(s.rush&&['teleport','nav','item','interact'].includes(k)){
  if(k==='interact')rush.interact()
  else toast('按 X 结束挑战后再操作')
  return
 }
 if(s.sky&&['item','interact','view'].includes(k))return
 if(k==='teleport'||k==='nav'){
  const row=campuses.find(c=>c.id===v.campus)
  if(!row?.places[v.index])return
  close()
  links.clear()
  if(k==='teleport'){
   const wasSky=s.sky
   travel(row,v.index).then(()=>{if(wasSky&&!busy&&!s.room&&s.id===row.id){ui.visible(true);sky.start()}})
  }
  else if(s.id!==v.campus){
   if(s.sky)sky.land()
   if(indoor)leave()
   if(!links.navigate(row,v.index))travel(row,0,v.index)
  }
  else{if(s.sky)sky.land();if(indoor)leave();s.nav=row.places[v.index];toast('导航至 '+s.nav.name)}
  return
 }
 if(k==='interact'){if(!s.lap){controls();act.action()}return}
 if(k==='item'){act.choose(v);return}
 if(k==='mute'){if(s.volume>.001){lastVol=s.volume;s.volume=0}else s.volume=lastVol}
 if(k==='volume')s.volume=clamp(v,0,1)
 if(k==='hour')s.hour=v
 if(k==='cycle'){s.cycle=!!v;play('switch')}
 if(k==='quality'){s.quality=v;scale=1;size()}
 if(k==='view'){s.first=!s.first;play('click')}
 if(k==='weather'){s.weather=v;s.hour=skyHours[v];play('switch')}
 if(k==='fullscreen'){
  if(document.fullscreenElement)document.exitFullscreen()
  else document.documentElement.requestFullscreen().catch(()=>toast('请使用 F11 全屏'))
 }
 save();ui.update(s)
}
function stepReset(){
 if(s.rush)rush.cancel(true)
 stroll.stop()
 act.clearFX();s.scan=null;scanWait=0;photo=false;s.shutter=0
 if(s.lap)event.cancel(true)
 Object.assign(s,{speed:0,turn:0,jump:0,vy:0,velocity:0,ride:false,seated:null,vehicle:null,round:null,item:0,challenge:'',kick:0,aim:0,talk:null,target:null})
 clear()
}
function dropRoom(){
 if(!indoor)return
 scene.remove(indoor.group);indoor.dispose();indoor=null;s.room='';zone.root.visible=true
}
const tick=()=>new Promise(resolve=>requestAnimationFrame(resolve))
async function travel(row,index,nav=-1){
 if(!row||!row.places[index]||busy&&zone)return
 if(s.sky){sky.cancel();ui.visible(s.visible)}
 links.reset();busy=true;release()
 const p=row.places[index],title=row.name+'　·　'+p.name
 ui.loading(title,.01);await tick()
 try{
  dropRoom();stepReset()
  if(!zone||zone.H.id!==row.id){
   if(zone){scene.remove(zone.root);zone.dispose();zone=null;renderer.renderLists.dispose()}
   zone=await openZone(row.id,sun.material,n=>ui.loading(title,n))
   scene.add(zone.root)
  }
  location=row;travelIndex=index;links.attach(zone);stroll.attach(zone)
  Object.assign(s,{id:row.id,campus:row.name,place:p.name,x:p.x,z:p.z,y:zone.ground(p.x,p.z),pitch:p.pitch,yaw:p.yaw,nearest:p,nav:row.places[nav]||null,focus:null})
  lastGround=s.y;crowd.reset(s,zone);ui.loading(title,.94)
  await tick()
  draw(.016,true)
  await tick()
  ui.loading(title,1);await tick();busy=false;ui.loading('',0);play('bell');save()
  toast(nav>=0?(s.nav?'导航至 '+s.nav.name:'已到达 '+p.name):roomNames[p.type]?'按 E 进入'+roomNames[p.type]:'按 1 扫描地标　·　G 叫车　·　M 地图')
 }catch(e){
  console.error(e);ui.loading('读取校区失败，请检查 data 目录',0);showError(e.message)
 }
}
function ride(b=null){
 if(indoor||s.seated||s.jump>.15)return toast('请先回到室外平地')
 if(s.ride){stop();return}
 const lost=crowd.mount(s,zone,b)
 play('bell')
 if(s.ride){s.pitch=-.065;toast(lost?'已抢到电瓶车　·　'+lost.name+' 正朝你喊话':'鼠标转向　W 加速　S 倒车　A / D 辅助　空格刹车　E 下车')}
}
function stop(){
 crowd.stop(s,zone);play('switch');toast('车辆已停放　·　靠近按 E 可继续骑行')
}
function enter(p){
 if(s.ride||indoor||s.lap||!roomNames[p.type])return
 from={x:s.x,z:s.z,y:s.y,yaw:s.yaw,pitch:s.pitch}
 indoor=s.id==='xiaoxiang'&&p.type==='library'?createXxHall(location.name):makeRoom(p.type,location.name,{s,dialog,play,save,toast})
 zone.root.visible=false;scene.add(indoor.group);stepReset()
 s.room=p.type;[s.x,s.z,s.yaw]=indoor.spawn;s.y=0;s.pitch=s.room==='range'?-.003:-.04
 s.place=roomNames[s.room];lastGround=0
 if(s.room==='range')act.choose(2)
 play('switch');toast(s.room==='range'?'按 E 开始计分　·　2 / 3 切换器材　·　X 离开':'沿房间走动，靠近设施按 E　·　X 返回校园')
}
function leave(){
 if(!indoor)return
 dropRoom();stepReset();Object.assign(s,from);lastGround=s.y;s.place=s.nearest.name;play('switch')
}
function seat(pos){
 if(pos){
  s.seated={x:s.x,y:s.y,z:s.z,yaw:s.yaw,pitch:s.pitch}
  ;[s.x,s.z,s.yaw]=pos;s.pitch=-.08;s.jump=s.vy=s.speed=0
 }else if(s.seated){Object.assign(s,s.seated);s.seated=null;lastGround=s.y;stroll.stop()}
}
function still(){
 photo=true
}
function takePhoto(){
 const c=document.createElement('a')
 c.download='湘行_'+s.campus+'_'+s.place+'_'+Date.now()+'.png'
 c.href=canvas.toDataURL('image/png')
 document.body.appendChild(c);c.click();c.remove()
 s.shutter=1
 photo=false
}
function pass(x,z,r=.224){
 if(indoor){
  const [l,u,f,b]=indoor.bounds
  if(x<l||x>u||z<f||z>b)return false
  for(const [a,b,c,d] of indoor.boxes)if(x>a-r&&x<b+r&&z>c-r&&z<d+r)return false
  return true
 }
 const ok=h=>Math.abs(h-s.y)<.455+Math.min(.29,s.jump*.53)
 return ok(zone.ground(x,z))&&ok(zone.ground(x+r,z))&&ok(zone.ground(x-r,z))&&ok(zone.ground(x,z+r))&&ok(zone.ground(x,z-r))
}
const down=(...k)=>k.some(i=>keys.has(i))
const approach=(from,to,speed,dt)=>from+(to-from)*(1-Math.exp(-speed*dt))
const wrap=x=>Math.atan2(sin(x),cos(x))
let lastGround=0,pace=0
function move(dt){
 if(s.seated||s.lap?.elapsed<0)return
 const step=(down('KeyW','ArrowUp')?1:0)-(down('KeyS','ArrowDown')?1:0),side=(down('KeyD','ArrowRight')?1:0)-(down('KeyA','ArrowLeft')?1:0)
 let vx=0,vz=0
 s.turn=approach(s.turn,side,8,dt)
 if(s.ride){
  s.velocity=approach(s.velocity,down('Space')?0:step*(step>0?13.8:4.1),down('Space')?10:step?1.38:2.05,dt)
  const d=s.turn*(s.velocity<-.1?1:-1)*dt*(1.37+.78/(1+Math.abs(s.velocity)))
  s.yaw+=d;s.drive=s.yaw
  vx=-sin(s.drive)*s.velocity;vz=-cos(s.drive)*s.velocity
 }else{
  const run=down('ShiftLeft','ShiftRight')
  const rate=indoor?(run?4.4:2.82):run?(s.boost>0?9.6:6.75):3.54
  const factor=(aiming?.52:1)*rate/Math.max(1,Math.hypot(step,side))
  vx=(-sin(s.yaw)*step+cos(s.yaw)*side)*factor;vz=(-cos(s.yaw)*step-sin(s.yaw)*side)*factor
  s.vy-=16.3*dt;s.jump+=s.vy*dt
  if(s.jump<0){s.jump=s.vy=0}
 }
 const seg=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/.165)),x0=s.x,z0=s.z
 for(let j=0;j<seg;j++){
  const x=s.x+vx*dt/seg,z=s.z+vz*dt/seg
  if((!s.rush||rush.pass(x,s.z))&&pass(x,s.z,s.ride?.31:.209))s.x=x
  if((!s.rush||rush.pass(s.x,z))&&pass(s.x,z,s.ride?.31:.209))s.z=z
  s.y=indoor?0:zone.ground(s.x,s.z)
 }
 const moved=Math.hypot(s.x-x0,s.z-z0)
 if(s.ride&&moved<Math.abs(s.velocity)*dt*.38)s.velocity*=.62
 s.speed=approach(s.speed,moved/Math.max(.001,dt),17,dt)
 pace+=dt*s.speed*2.85
 lastGround=approach(lastGround,s.y,18,dt)
}
function viewpoint(dt){
 s.aim=approach(s.aim,aiming&&!s.ride&&s.item>0?1:0,16,dt)
 const head=s.seated?1.17:s.ride?1.51:1.64
 const eye=lastGround+head+s.jump
 const t=clamp(s.pitch+s.kick*.018,-1.33,1.33)
 const bob=s.first&&!s.ride&&s.jump===0?.023*sin(pace)*Math.min(1,s.speed*.3):0
 camera.position.set(s.x,eye+bob,s.z)
 camera.rotation.set(t,s.yaw,s.ride?-s.turn*s.speed*.003:0,'YXZ')
 if(!s.first&&s.item!==4){
  const boom=indoor?2.22:s.ride?4.76:s.seated?.outdoor?3.15:3.63
  const length=boom-s.aim*.98
  const yaw=s.yaw
  let d=.16
  for(;d<length;d+=.115){
   const x=s.x+sin(yaw)*d*cos(t),z=s.z+cos(yaw)*d*cos(t)
   if(!s.seated?.outdoor&&!pass(x,z,.126))break
  }
  d=Math.max(.14,d-.14)
  if(indoor)d=Math.min(d,Math.max(.18,(({class:3.88,cafe:3.98,library:indoor.cameraCeiling?.(s.x,s.z)??6.7,range:5.01}[s.room]??4.0)-eye)/Math.max(.01,.27-sin(t))))
  camera.position.x+=sin(yaw)*d*cos(t)
  camera.position.y+=d*(.27-sin(t))
  camera.position.z+=cos(yaw)*d*cos(t)
  camera.position.y=Math.max(camera.position.y,s.y+.37)
  if(s.seated?.outdoor)camera.position.y+=.34
  camera.rotation.x=t-(s.room==='range'&&(s.item===2||s.item===3)?Math.atan2(.27*d,19+d):.169)
  if((s.item===2||s.item===3)&&s.room!=='range'&&d>.65){
   const offset=.455*Math.min(1,d/1.65)
   const tx=camera.position.x+cos(yaw)*offset,tz=camera.position.z-sin(yaw)*offset
   if(pass(tx,tz,.177)){camera.position.x=tx;camera.position.z=tz}
  }
  hero.visible=d>.53
 }else hero.visible=false
 camera.fov=s.item===4?(s.photoFov=lens*(1-.46*s.aim)):66+s.speed*(s.ride?.68:.29)-s.aim*22
 if(s.seated?.outdoor&&!s.first&&s.item!==4)camera.fov=58
 if(s.storyDialog&&s.panel==='dialog'){
  const dx=s.storyDialog.x-s.x,dz=s.storyDialog.z-s.z
  camera.rotation.set(-.33,Math.atan2(-dx,-dz)-.30,0,'YXZ')
  camera.fov=53
 }
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
}
function controls(){
 if(s.nav&&dist(s,s.nav)<(s.nav.to?2:4.3)&&!indoor){
  toast('到达 '+s.nav.name);s.nav=null;play('bell')
 }
 let best=Infinity,chosen=null
 const pick=(kind,p,label,score)=>{if(score<best){best=score;chosen={kind,p,label}}}
 if(s.seated)pick('up',null,s.seated.outdoor?'起身　·　K 留影':'起身',0)
 else if(s.ride)pick('down',null,'停车下车',0)
 else if(indoor){
  for(const p of indoor.spots){
   const d=dist(s,p);if(d>p.r||p.kind==='shoot'&&s.round)continue
   pick('indoor',p,p.label,d+(p.kind==='exit'?.48:0))
  }
 }else{
  let near=location.places[0],d=Infinity
  for(let p of location.places){const x=dist(s,p);if(x<d){near=p;d=x}}
  s.nearest=near;s.place=near.name
  const [ax,az]=near.door,portal=Math.hypot(s.x-ax,s.z-az)
  const west=s.id==='xiaoxiang'&&near.type==='library'
  const place=west?'图书馆西门':roomNames[near.type]
  if(place&&(portal<(west?7.2:5.7)||d<5.5))pick('building',near,'进入'+place,d<1.49?-.1:2.66)
  else if(d<18&&!near.collected)pick('walk',near,'收集地标印章',3.1)
  stroll.target(pick)
  const front=p=>((s.x-p.x)*sin(s.yaw)+(s.z-p.z)*cos(s.yaw))/Math.max(.001,dist(s,p))
  for(const b of crowd.bikes)if(b.active&&dist(s,b)<(b.owner?3.9:3.15)&&front(b)>-.62)pick('bike',b,b.owner?'抢下电瓶车':'骑电瓶车',dist(s,b)*.51+.52*(1-front(b)))
  for(const p of crowd.list)if(p.active&&!p.bike&&dist(s,p)<3.1&&front(p)>.35)pick('person',p,'和'+p.name+'交谈',dist(s,p)*.75+.41*(1-front(p)))
 }
 if(s.ride){
  const near=location.places.reduce((p,b)=>dist(s,p)<dist(s,b)?p:b)
  s.nearest=near;s.place=near.name
 }
 s.target=chosen;s.prompt=chosen?.label||''
 if(s.lap){s.prompt='';s.target=null}
 s.objective=event.valid()?(s.lap?'按 J 结束计时赛':'按 J 参加环场计时赛'):s.quest?s.quest.text:s.boost>0?'活力加速　'+Math.ceil(s.boost)+' s':''
 if(s.street){s.place=s.street;s.objective=s.roadText}
 if(s.storyText&&!s.lap&&!s.street)s.objective=s.storyText
 s.focus=null
 if(s.nav&&!s.street&&!indoor){
  const p=s.nav,d=dist(s,p),q=new T.Vector3(p.x,zone.ground(p.x,p.z)+2.8,p.z).project(camera)
  if(q.z>1||q.z<0){q.x=wrap(Math.atan2(s.x-p.x,s.z-p.z)-s.yaw)>0?-1:1;q.y=0}
  s.focus={x:innerWidth*(1+q.x)/2,y:innerHeight*(1-q.y)/2,label:p.name,distance:d}
 }
}
function keyPress(e){
 if(busy||e.ctrlKey||e.metaKey||e.altKey)return
 const k=e.code
 if(k==='Tab'||k==='Space'||k.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 audio.start()
 if(k==='Escape'){clear();if(s.panel)close();return}
 if(k==='KeyH'||k==='Tab'||k==='KeyM'){panel(k==='KeyH'?'help':k==='Tab'?'settings':'map');return}
 if(s.panel)return
 if(k==='KeyP'){command('playmenu');return}
 if(k==='KeyL'){command('sky');return}
 keys.add(k)
 if(k==='KeyK'){still();play('snap');return}
 if(s.sky&&!['KeyN','KeyT'].includes(k))return
 if(s.rush){
  if(k==='KeyE')rush.interact()
  if(k==='KeyX')rush.cancel()
  if(k==='KeyB'){rush.bell();play('bell')}
  if(!['KeyF','KeyN','KeyV','KeyT','KeyC'].includes(k))return
 }
 if(k==='Space'&&!s.ride&&!s.jump&&!s.seated){s.vy=5.65;s.jump=.01}
 if(k==='KeyJ')event.ask()
 if(k==='KeyE'&&!s.lap){controls();act.action()}
 if(k==='KeyG'&&!s.lap)ride()
 if(k==='KeyF'){s.flashlight=!s.flashlight;play('click')}
 if(k==='KeyV')command('view')
 if(k==='KeyC'){s.visible=!s.visible;ui.visible(s.visible)}
 if(k==='KeyX'&&indoor)leave()
 if(k==='KeyQ'||k==='Digit0')act.choose(0)
 if(/^Digit[1-5]$/.test(k))act.choose(+k.slice(-1))
 if(k==='KeyR')act.reload()
 if(k==='KeyB'&&s.ride)play('bell')
 if(k==='KeyT'){s.cycle=!s.cycle;toast(s.cycle?'时间流动　·　10 分钟一昼夜':'已定格时刻');save()}
 if(k==='KeyN'){const a=Object.keys(skyHours);command('weather',a[(a.indexOf(s.weather)+1)%a.length]);toast(s.weather)}
}
addEventListener('keydown',keyPress)
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',clear)
document.addEventListener('visibilitychange',()=>{paused=document.hidden;clear()})
document.addEventListener('pointerlockchange',()=>{s.locked=document.pointerLockElement===canvas;if(!s.locked)clear()})
canvas.addEventListener('contextmenu',e=>e.preventDefault())
canvas.addEventListener('wheel',e=>{
 if(busy||s.item!==4||s.panel)return
 e.preventDefault()
 lens=clamp(lens*Math.exp(e.deltaY*(e.deltaMode===1?.027:.0014)),13,79)
},{passive:false})
canvas.addEventListener('mousedown',e=>{
 if(s.sky||s.panel||busy)return
 audio.start()
 if(!s.locked){
  canvas.requestPointerLock?.()?.catch(()=>{})
  if(e.button===0&&[1,2,3,4].includes(s.item)){hold=true;act.use()}
  return
 }
 if(e.button===2)aiming=true
 if(e.button===0&&!s.ride){hold=true;act.use()}
})
addEventListener('mouseup',e=>{if(e.button===0)hold=false;if(e.button===2)aiming=false})
document.addEventListener('mousemove',e=>{
 if(s.sky||s.panel||busy||(!s.locked&&!(s.ride&&(e.buttons&1))))return
 const gain=.00214*(1-.49*s.aim)*(s.item===4?lens/66:1)
 s.yaw-=e.movementX*gain
 if(s.ride){s.drive=s.yaw;if(!down('KeyA','KeyD','ArrowLeft','ArrowRight'))s.turn=0}
 s.pitch=clamp(s.pitch-e.movementY*gain,-1.39,1.39)
})
let ambient=[0,0,0],frames=0,since=0,last=0,elapsed=0,frameN=0,slow=0
function draw(dt,init=false){
 if(!zone)return
 if(resizePending)applySize()
 const q=nowQ(),live=s.panel?0:dt
 if(s.cycle&&live)s.hour=(s.hour+live*.04)%24
 if(s.sky){
  elapsed+=live;sky.update(live)
  const {night,wind,snow}=sun.update({...s,quality:q},elapsed,dt)
  zone.update(s.x,s.z,q,elapsed,night,snow,wind)
  links.update(q,elapsed,night,snow,wind);stroll.update(0,elapsed);sky.prepare(q)
  sun.U.reflecting.value=0;hero.visible=hands.visible=false
  renderer.shadowMap.needsUpdate=frameN%4===0;renderer.render(scene,camera)
  if(photo){takePhoto();s.shutter=0;toast('已保存航拍画面')}
  ui.update(s);audio.update(s,dt,elapsed);frameN++;return
 }
 if(!init){elapsed+=live;act.update(live);if(live)move(live)}
 links.update(q,elapsed,...ambient)
 stroll.update(live,elapsed)
 viewpoint(dt)
 if(hold&&live)act.use(true)
 const {night,wind,snow,rain}=sun.update({...s,quality:q},elapsed,dt)
 ambient=[night,snow,wind]
 if(!indoor)zone.update(s.x,s.z,q,elapsed,night,snow,wind)
 else indoor.update(elapsed,live,s.hour)
 crowd.update(s,live,elapsed,zone,indoor)
 event.update(live,elapsed)
 controls()
 if(s.rush)rush.update(live,elapsed)
 let p={time:elapsed,dt:live,speed:s.speed,ride:s.ride,run:s.speed>4,turn:s.turn,item:s.item,kick:s.kick,aim:Math.max(s.aim,s.drinking||0),reload:s.reload,sit:!!s.seated,jump:s.jump>.04,fov:camera.fov}
 hero.position.set(s.x,lastGround+s.jump,s.z);hero.rotation.y=s.ride?s.drive:s.seated?.outdoor?stroll.hill.yaw:s.yaw
 hero.userData.animate(p);hands.userData.animate(p)
 hands.visible=false
 if(!indoor&&q){
  const wp={yuelu:s.z<0?11.6:1.87,lunan:-.51,tianxin:-.3,xinglin:-.2,xiaoxiang:-1.2}[s.id]
  const close=wp!=null&&Math.abs(s.y-wp)<2.45
  if(rain||close)sun.reflect(rain?s.y:wp,q,zone)
  else sun.U.reflecting.value=0
 }else sun.U.reflecting.value=0
 hands.visible=s.first&&!photo&&s.item!==4
 act.frameFX(live,photo)
 s.shutter=Math.max(0,(s.shutter||0)-dt*3.6)
 if(s.item!==1){s.scan=null;scanWait=0}
 else if((scanWait-=dt)<=0){s.scan=trace();scanWait=.065}
 renderer.shadowMap.needsUpdate=init||!!indoor||frameN%(q===2?2:4)===0
 renderer.render(scene,camera)
 if(photo)takePhoto()
 ui.update(s.panel==='map'&&indoor?{...s,...from}:s);audio.update(s,dt,elapsed);frameN++
}
function frame(t){
 if(window.verify?.manual){last=t;requestAnimationFrame(frame);return}
 const dt=Math.min(.064,(t-last)*.001||.016)
 last=t
 if(!busy&&!paused){
  if(!s.panel||frameN%3===0||s.panel==='settings'){draw(dt);frames++}else frameN++
  if(t-since>1400){
   s.fps=Math.round(frames*1000/(t-since));since=t;frames=0
   if(!s.panel&&nowQ()===1){
    if(s.fps<37)slow++;else slow=0
    if(slow>=2&&scale>.70){scale=Math.max(.69,scale-.105);slow=0;size()}
    if(s.fps>58&&scale<1){scale=Math.min(1,scale+.043);size()}
   }
  }
 }
 requestAnimationFrame(frame)
}
renderer.shadowMap.autoUpdate=false
addEventListener('pagehide',save)
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();save();showError('显卡上下文丢失，请按 Ctrl+R 重载后切换至流畅画质。')})
if(locationForQA())window.verify={s,sky,links,rush,stroll,trace,keys,command,act,crowd,camera,hero,hands,renderer,controls,pass,draw,travel,leave,ride,enter,inside:()=>indoor,zone:()=>zone,ready:()=>!busy}
function locationForQA(){return new URLSearchParams(window.location.search).has('verify')}
const first=campuses.find(c=>c.id===saved.id)||campuses[0]
travel(first,first.places[saved.index]?saved.index:0).then(()=>requestAnimationFrame(frame))
