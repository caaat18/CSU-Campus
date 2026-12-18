// Two optional real-world-space challenges on the existing Lunan campus.
// All scenery and traffic here are temporary. The underlying nav mesh stays intact.
import {LOT,road,finish,route,chargerYard,studentPool} from './rushSet.js'

const X=Math.PI/2,sin=Math.sin,cos=Math.cos,clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const mix=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t)
const {x:cx,z:cz,ground:floor}=LOT
const modes={
 charge:['最后一个插座',50,'升华园的车棚几乎满了。W 前行，A / D 或鼠标转向，空格刹车。靠近一侧的桩，看清编号按 E。\n\n绿灯可直接接入。蓝灯表示已经充满，按 E 拔下插头，等车主挪开，再按 E 接上自己的车。橙灯还在充，不要拔。\n\n50 秒内让电量恢复到 20%。同学也会抢空位，听到铃声留意两侧。'],
 traffic:['下课高峰',64,'从三教旁的路口向西骑，64 秒内穿过车流，到升华公寓 34 栋的绿色终点。\n\nW 加速，空格刹车，鼠标或 A / D 转向。人多时按 B 打铃，请前方同学让出空隙。\n\n路上有四组薄荷绿箭头，骑过一组多得 6 枚校园币。没赶上也能回宿舍。']
}
function makeSlots(yard){
 const shift=Math.floor(Math.random()*10)
 return yard.cells.map((cell,i)=>{
  const j=(i*7+shift)%20
  // Fast refill cycles, staggered across the two rows to avoid a mass departure.
  const state=j===0?'free':j===1||j===12?'full':'busy'
  const timer=state==='free'?3.6:state==='full'?4.2+(i%3):1.3+j*1.14
  return {...cell,i,state,timer,battery:state==='full'?100:state==='free'?0:100-timer*3.7,id:1+(i+shift)%6,priority:0}
 })
}
function streams(){
 const agents=[]
 for(let lane=0;lane<5;lane++){
  const speed=[1.53,3.07,2.21,3.83,1.26][lane]
  // Start a reserve column well upstream so waiting at the start cannot
  // make a whole roadful of commuters disappear.
  let u=-69*speed-11-Math.random()*3
  while(u<198){
   if(u> -4&&u<2.6)u=2.6+Math.random()*2.1
   const ride=lane>0&&lane<4
   agents.push({id:agents.length+1,lane,ride,u,speed,v:(lane-2)*1.36})
   u+=ride?2.72+Math.random()*2.54:1.66+Math.random()*2.39
  }
 }
 return agents
}
export function rushHour(scene,s,{play,toast,dialog,save,ride,stop,crowd,travel,zone,ground}){
 let pool,yard,signs
 const best=k=>s.flags['rush_'+k]
 const record=k=>best(k)?'最快 '+best(k).toFixed(1)+' 秒':'尚未通关'
 const height=(x,z)=>zone().ground(x,z)
 function ask(k){
  if(!modes[k])return
  const [title,,body]=modes[k]
  dialog(title,body+'\n\n'+record(k)+'　·　X 退出挑战',[
   {label:'开始挑战',run:()=>begin(k)},{label:'先逛逛',run:()=>{}}
  ])
 }
 async function begin(k){
  const row=s.campuses.find(c=>c.id==='lunan')
  if(!row||!modes[k])return
  const idx=row.places.findIndex(p=>p.name==='升华园')
  if(s.id!==row.id||s.room||s.lap||s.seated||s.rush||s.item||s.jump||s.ride||Math.hypot(s.x+65,s.z+64)>250){
   await travel(row,idx<0?0:idx)
  }
  if(s.id!==row.id||s.room||s.lap||s.seated)return
  if(s.rush)cancel(true)
  if(s.ride)stop()
  pool||=studentPool(scene);pool.group.visible=true
  const charging=k==='charge'
  const x=charging?cx+11.76:1.2,z=charging?cz:road(x),yaw=charging?X:X+.287
  Object.assign(s,{x,z,y:height(x,z),yaw,drive:yaw,pitch:-.02,turn:0,speed:0,velocity:0,jump:0,vy:0,item:0,nav:null,focus:null,target:null,prompt:''})
  crowd.reset(s,zone());ground(s.y);ride()
  if(!s.ride){pool.group.visible=false;toast('请重新进入升华园后重试');return}
  const r=s.rush={kind:k,t:0,limit:modes[k][1],actors:[],warn:0,nextBell:0,tip:'',tipEnd:0}
  if(charging){
   yard||=chargerYard(scene);yard.group.visible=true
   r.slots=makeSlots(yard);r.departures=[];r.prefer=null
   r.walkers=Array.from({length:14},(_,i)=>({x:cx+(i%2?1:-1)*(i*1.95-13.65),side:i%2?1:-1,v:1.47}))
   s.pitch=-.07
   toast('靠向左排或右排　·　E 接线　·　空格刹车')
  }else{
   signs||=route(scene);signs.group.visible=true
   Object.assign(r,{flow:streams(),next:0,bonuses:0,split:2,yieldUntil:-1})
   s.pitch=-.105
   toast('沿路西行至绿色终点　·　B 打铃请人让路')
  }
  play('bell');update(0,0)
 }
 function cancel(silent=false){
  const r=s.rush;if(!r)return
  s.rush=null
  pool.group.visible=false
  if(yard)yard.group.visible=false
  if(signs)signs.group.visible=false
  if(r.dock&&!s.ride){
   const p=r.dock.slot
   Object.assign(crowd.bikes[0],{active:true,owner:null,x:p.x,y:height(p.x,p.z),z:p.z,yaw:p.yaw})
  }
  s.y=height(s.x,s.z);ground(s.y)
  Object.assign(s,{challenge:'',prompt:'',target:null,objective:'',speed:0,velocity:0,turn:0})
  if(!silent)toast('挑战已结束，继续自由探索')
 }
 function finishGame(won){
  const r=s.rush,k=r.kind
  const fast=won&&(!best(k)||r.t<best(k))
  const coins=won?32+(fast?18:0)+6*(r.bonuses||0):0
  if(won){
   s.coins+=coins
   if(fast)s.flags['rush_'+k]=r.t
   s.flags['rush_'+k+'_wins']=(s.flags['rush_'+k+'_wins']||0)+1
   save()
  }
  const subtitle=k==='charge'?(won?r.dock.slot.sign+' 号桩已接通，你的电瓶车恢复到 20% 电量。':'先看蓝灯。已满的车可以挪走，空位会为你短暂保留。')
   :(won?'顺利回到升华公寓 34 栋。通过 '+r.bonuses+' / 4 组奖励箭头。':'距离宿舍还剩 '+Math.ceil(Math.max(0,s.x-finish))+' 米。下次早点按 B，顺着空隙穿过去。')
  cancel(true);play(won?'scan':'switch');toast('')
  dialog(won?(k==='charge'?'充上电了！':'到宿舍了！'):'时间到了',
   subtitle+'\n\n'+(won?'用时 '+r.t.toFixed(1)+' 秒　·　+'+coins+' 校园币\n':'')+(fast?'刷新纪录！　':'')+record(k),[
    {label:'再试一次',run:()=>begin(k)},
    {label:k==='charge'?'挑战下课高峰':'挑战充电桩',run:()=>ask(k==='charge'?'traffic':'charge')},
    {label:'继续逛校园',run:()=>{}}
   ])
 }
 function hint(message,duration=2.1){
  const r=s.rush
  r.tip=message;r.tipEnd=r.t+duration
 }
 function bell(){
  const r=s.rush
  if(!r||r.kind!=='traffic'||r.nextBell>r.t)return
  const v=s.z-road(s.x)
  r.split=clamp(Math.round(v/1.1+2.5),1,4)
  r.yieldUntil=r.t+3.2;r.nextBell=r.t+5.8
  const offset=(r.split-2.5)*1.1-v
  hint('同学正在让行　·　'+(Math.abs(offset)<.32?'沿空隙通过':offset<0?'向右靠一点':'向左靠一点'),2.4)
 }
 function pass(x,z){
  const r=s.rush;if(!r)return true
  if(r.kind==='charge'){
   if(r.dock||Math.abs(x-cx)>12.87||Math.abs(z-cz)>2.04)return false
  }else if(x>4.4||Math.abs(z-road(x))>3.35)return false
  for(const a of r.actors){
   const dx=Math.abs(x-a.x),dz=z-a.z
   const reach=a.ride?1.47:.92, gap=a.ride?.692:.625
   if(dx>reach||Math.abs(dz)>gap)continue
   const d=(dx/reach)**2+(dz/gap)**2
   // A moving queue must never trap someone who is already trying to steer away.
   if(d<1&&d<((s.x-a.x)/reach)**2+((s.z-a.z)/gap)**2){
    r.warn=r.t+.67
    return false
   }
  }
  return true
 }
 function unplug(p,priority){
  const r=s.rush
  p.state='leave';p.timer=1.18;p.priority=priority?5.6:0
  if(priority){hint('等车主移开，再按 E 接线');play('switch');r.prefer=p}
 }
 function nearPlug(r){
  const lateral=s.z-cz,side=Math.abs(lateral)>.48?Math.sign(lateral):Math.abs(cos(s.yaw))>.29?-Math.sign(cos(s.yaw)):0
  const i=Math.round((s.x-cx)/LOT.step+4.5)
  if(i<0||i>9||!side)return null
  return r.slots[(side>0?10:0)+i]
 }
 function interact(){
  const r=s.rush
  if(!r||s.panel)return
  if(r.kind==='traffic'){hint('先骑回宿舍　·　按 X 可退出');return}
  if(r.dock)return
  const p=nearPlug(r)
  if(!p){hint('靠向一侧，停在有编号的桩旁');return}
  if(p.state==='full'){unplug(p,true);return}
  if(p.state!=='free'){
   hint(({busy:'还在充电，看看别的桩吧',arrive:'同学抢先一步，换个桩试试',leave:'正在挪车，等绿灯再按 E'})[p.state],1.8)
   play('click');return
  }
  play('switch')
  // The other cyclist continues looking when the player claims first.
  const offset=Math.min(12.6+p.side*(p.x-cx),4.4*p.timer)
  r.departures.push({x:p.x-p.side*offset,z:cz+p.side*2.85,id:p.id,side:p.side,i:p.i})
  p.state='mine';p.battery=3;p.id=0
  r.dock={x:s.x,z:s.z,yaw:s.yaw,slot:p,at:r.t}
  r.tipEnd=0
  s.velocity=s.speed=s.turn=0
 }
 function docking(r){
  const d=r.dock,p=d.slot,t=clamp((r.t-d.at)/.88,0,1)
  if(t<1){
   const f=ease(t),a=p.yaw-d.yaw
   s.x=mix(d.x,p.x,f);s.z=mix(d.z,p.z,f);s.yaw=s.drive=d.yaw+f*Math.atan2(sin(a),cos(a))
   s.velocity=s.speed=s.turn=0
  }else{
   if(s.ride){
    s.vehicle.active=false;s.vehicle.mesh.visible=false
    Object.assign(s,{x:p.x,z:cz+p.side*1.21,vehicle:null,ride:false,pitch:-.061,yaw:p.yaw,velocity:0,speed:0,turn:0})
    play('bell')
   }
   p.battery=clamp(3+(r.t-d.at-.88)*7,3,20)
  }
  s.objective=p.sign+' 接入中　·　电量 '+Math.floor(p.battery)+' / 20%'
 }


 function charging(r,dt,t){
  if(r.dock)docking(r)
  let free=0,full=0
  const y=floor+.015
  for(const p of r.slots){
   const {x,z,yaw,side}=p
   p.timer-=dt;p.priority=Math.max(0,p.priority-dt)
   if(p.state==='busy'){
    p.battery=Math.min(100,p.battery+3.7*dt)
    if(p.battery>=100||p.timer<=0){
     p.state='full';p.battery=100;p.timer=2.1+Math.random()*3.3
    }
   }else if(p.state==='full'){
    if(p.timer<0)unplug(p,false)
   }else if(p.state==='leave'){
    if(p.timer<=0){
     r.departures.push({x,z:cz+side*2.85,id:p.id,side,i:p.i})
     p.state='free';p.timer=Math.max(p.priority,1.1+Math.random()*2.8)
     if(Math.abs(x-s.x)<7&&!r.dock)play('bell')
    }
   }else if(p.state==='free'){
    if(p.timer<=0){
     p.id=1+(p.id+Math.floor(Math.random()*5))%6
     p.state='arrive';p.timer=.88;p.battery=8+Math.random()*24
    }
   }else if(p.state==='arrive'&&p.timer<=0){
    p.state='busy';p.timer=(100-p.battery)/3.7
   }
   if(p.state==='full')full++
   if(p.state==='free'){
    free++
    // A rider on the access lane can still lose this stall to the player.
    const offset=Math.min(12.6+side*(x-cx),4.4*p.timer)
    const approachX=x-side*offset
    pool.bike(p.id,approachX,y,cz+side*2.85,-side*X,-offset/.218)
    pool.body(101+p.i,approachX,y,cz+side*2.85,-side*X,offset<4.4*p.timer?0:4.4,true,t,dt)
   }else if(p.state==='leave'||p.state==='arrive'){
    const f=p.state==='leave'?ease(1-p.timer/1.18):ease(p.timer/.88)
    const zz=mix(z,cz+side*2.85,f),a=yaw+f*X
    pool.bike(p.id,x,y,zz,a,f*6)
    pool.body(101+p.i,x,y,zz,a,1.9,true,t,dt)
   }else if(p.state!=='mine'||!s.ride){
    pool.bike(p.id,x,y,z,yaw)
    if(p.state!=='mine'&&(p.i%3===0||p.state==='full')){
     pool.body(101+p.i,x+.688,y,z+side*.274,X-.21*side,0,false,t,dt,true)
    }
   }
  }
  for(let j=r.departures.length-1;j>=0;j--){
   const q=r.departures[j]
   q.x+=q.side*4.4*dt
   if(Math.abs(q.x-cx)>13){r.departures.splice(j,1);continue}
   pool.bike(q.id,q.x,y,q.z,-q.side*X,-r.t*19.85)
   pool.body(q.i+157,q.x,y,q.z,-q.side*X,4.4,true,t,dt)
  }
  for(let i=0;i<r.walkers.length;i++){
   const p=r.walkers[i],side=p.side,d=(s.x-p.x)*side,w=(s.z-cz)*side
   const toAvoid=d> -1.5&&d<3.7&&w>.49
   const avoid=w<1.4?2.13:.63
   const target=toAvoid?avoid:1.47+.09*sin(i+.94*t)
   p.v=mix(p.v,target,1-Math.exp(-dt*4.6))
   let speed=1.14+(i%2)*.24
   if(d>.02&&d<1.12&&Math.abs(p.v-w)<.71)speed=0
   p.x+=side*speed*dt
   if((p.x-cx)*side>13.55)p.x=cx-13.55*side
   const x=p.x,z=cz+side*p.v
   r.actors.push({x,z,ride:false})
   pool.body(i+32,x,y,z,-side*X,speed,false,t,dt)
  }
  yard.show(r.slots,s.hour)
  if(!r.dock){
   const p=nearPlug(r)
   const avail=r.prefer?.priority>0?r.prefer.sign+' 留位 '+r.prefer.priority.toFixed(1)+' 秒':'绿灯 '+free+'　·　蓝灯 '+full
   s.objective=avail+'　·　靠边按 E　·　X 退出'
   if(p){
    const next=({free:'接上我的车',busy:'充电中 '+Math.floor(p.battery)+'%',full:'已满，拔下插头',arrive:'有人入位',leave:'等待挪车'})[p.state]
    s.prompt=p.sign+'　'+next
   }
  }
 }
 function traffic(r,dt,time){
  const u=-s.x,v=s.z-road(s.x),ring=r.yieldUntil>r.t
  const visible=s.quality==='流畅'?30:s.quality==='精致'?58:41
  const facing=sin(s.yaw),minimum=facing>.59?-10:-visible,maximum=facing<-.59?10:visible
  for(let a of r.flow){
   const q=a.u-u,idx=a.lane
   const front=r.flow[a.id]
   if(q>maximum+6||q<minimum-6){
    const allowed=front?.lane===idx?front.u-(a.ride?2.09:1.28):Infinity
    a.u+=Math.max(0,Math.min(dt*a.speed,allowed-a.u));continue
   }
   const canYield=ring&&q<22&&q> -3
   const wobble=.083*sin(time*1.85+a.id)
   let side=canYield?(idx-2)*1.08+(idx<r.split?-.58:.58):(idx-2)*1.36+wobble
   let speed=a.speed*(1+.24*sin(r.t*1.33+idx*1.38))
   // The row behind a stopped player also waits. Preserve separation
   // from the next rider, then let the row restart progressively.
   if(front?.lane===idx)speed=Math.min(speed,Math.max(0,(front.u-a.u-(a.ride?2.09:1.28))*3.2))
   if(q<=0&&Math.abs(a.v-v)<.79)speed=Math.min(speed,Math.max(0,(-q-(a.ride?1.69:1.15))*4))
   a.u+=speed*dt
   if(q<minimum||q>maximum||a.u< -5.6)continue
   if(Math.abs(q)<1.48&&Math.abs(side-v)<.74)side=v+(a.v>=v?.76:-.76)
   a.v=mix(a.v,side,1-Math.exp(-dt*6.5))
   const x=-a.u,z=road(x)+a.v,y=height(x,z)
   if(y< -1||a.u>184)continue
   const yaw=X+Math.atan((road(x-.6)-road(x+.6))/1.2)
   if(Math.abs(q)<4)r.actors.push({x,z,ride:a.ride})
   pool.body(a.id+210,x,y,z,yaw,speed,a.ride,time,dt)
   if(a.ride)pool.bike((a.id*5+idx)%7,x,y,z,yaw,-a.u/.218)
  }
  const mark=signs.markers[r.next]
  if(mark&&s.x<=mark[0]){
   if(Math.abs(v-mark[1])<1.27){
    r.bonuses++;play('hit');hint('顺路奖励　+6 校园币',1.37)
   }
   r.next++
  }
  signs.show(r.next,time)
  const gap=Math.ceil(s.x-finish),cool=r.nextBell-r.t
  s.objective='34 栋 '+Math.max(0,gap)+' m　·　奖励 '+r.bonuses+'/4　·　'+(cool>0?'车铃 '+cool.toFixed(1)+'s':'B 打铃')+'　·　X 退出'
  if(cos(s.yaw-X)<0)s.objective='方向反了，掉头向西'
  else if(r.warn>r.t)s.objective='先刹车，轻转向找空隙　·　'+(cool>0?'车铃 '+cool.toFixed(1)+'s':'按 B 打铃')
  else if(mark&&s.x-mark[0]<17)s.objective+=(mark[1]>0?'　← 左侧奖励':'　右侧奖励 →')

 }
 function update(dt,time){
  const r=s.rush;if(!r)return
  if(s.room||s.id!=='lunan'||(!s.ride&&!r.dock)){cancel(true);return}
  // Keep the player's own bike, suppress the free-roam NPCs and their props.
  for(const p of crowd.list)p.mesh.visible=false
  for(const b of crowd.bikes)if(b!==s.vehicle)b.mesh.visible=false
  r.t+=dt;r.actors.length=0
  const chargingRun=r.kind==='charge'
  // Keep manoeuvring room in the stalls and slow down in the crowd.
  s.velocity=clamp(s.velocity,-2.45,chargingRun?2.75:6.2)
  s.place=modes[r.kind][0]
  s.focus=null;s.prompt='';s.target=null
  pool.begin()
  if(chargingRun)charging(r,dt,time)
  else traffic(r,dt,time)
  pool.end()
  if(r.tipEnd>r.t)s.objective=r.tip
  s.challenge=Math.max(0,r.limit-r.t).toFixed(1)+' s'

  if(dt>0){
   if(chargingRun?r.dock?.slot.battery>=20:s.x<=finish)finishGame(true)
   else if(r.t>=r.limit)finishGame(false)
  }
 }
 return {ask,begin,cancel,pass,interact,bell,update}
}
