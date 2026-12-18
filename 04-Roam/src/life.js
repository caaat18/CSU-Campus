import * as T from 'three'
import {dist} from './crowd.js'
import {makeShotFX} from './fx.js'
export const roomNames={art:'模型工作室',math:'数学建模工坊',physics:'光学实验室',study:'自习室',studio:'音乐排练室',gallery:'影像展厅',class:'多媒体教室',library:'阅览室',cafe:'麓隅咖啡',range:'运动靶场'}
const books=[
 ['光影与建筑','当太阳贴近山脊，墙面的小起伏会拖出很长的影子。傍晚回到南校门，让石柱遮住半个太阳，试试低机位。'],
 ['列车与风','列车提速后，空气阻力在总阻力中往往更显著。若空气密度、阻力系数与迎风面积不变，阻力与速度的平方成正比。'],
 ['半月湖散记','在半月湖边停下来听一听。水面收住了风，荷风亭的红柱在倒影里接成了两排。沿着曲桥走，几步就换了一个画框。'],
 ['夜航手记','夜幕降临时，桥面最先藏进蓝色。等到图书馆的第一扇窗亮起，岸线就有了另一条轮廓。']
]
const notes={
 yuelu:'去和平楼看看吧，刚过蓝调时刻，入口的三扇拱窗很漂亮。',
 xiaoxiang:'从 D 座走到情人坡，沿红色步道就能找到临水栈道和亭子。',
 lunan:'在半月湖边顺着红栏杆找荷风亭。雪天过桥时不妨放慢一点。',
 tianxin:'从铁路园看蒸汽机车，再去世纪楼下，抬头看楼顶的线条。',
 xinglin:'从文化长廊到福庆楼，我最喜欢雨夜里灯光映在水上的那一段。',
 kaifu:'沿湘雅路到老校门，走进林荫道，记得回头看看红砖和树影。'
}
const gun=n=>n===2||n===3
export function activities(s,api){
 const {open,toast,play,save,travel,enter,leave,seat,stop,ride,still}=api
 const opt=(label,run=()=>{})=>({label,run})
 let cool=0,drink=0,refill=0,emptyHint=0
 const effects=makeShotFX(s,api)
 const ammo=[0,0,30,12],reserve=[0,0,120,72]
 function earn(amount,text){
  s.coins=Math.min(99999,s.coins+amount);save()
  play('scan');toast(text+'　+'+amount+' 校园币')
 }
 function award(k,amount,text){
  if(!s.flags[k]){s.flags[k]=true;earn(amount,text)}
  else toast(text)
 }
 function checkMission(kind){
  if(s.quest&&s.quest.kind===kind){s.quest=null;earn(24,'委托完成');return true}
 }
 function stamp(p){
  if(!p||dist(s,p)>25)return toast('靠近地标 25 米以内再扫描')
  if(p.collected){toast('已收录 · '+p.name);play('hit');return}
  p.collected=true;s.stamps++
  earn(8,'已盖章　'+p.name+'　'+s.stamps+' / '+s.total)
  if(s.stamps===s.total)earn(188,'六校区全收集 · 校园行者')
  checkMission('scan')
 }
 function lesson(){
  play('bell')
  open('高速列车与空气动力学','同样的迎风面积、空气密度和阻力系数下，空气阻力和速度的平方成正比。\n\n一列车的速度从 250 km/h 提到 300 km/h，空气阻力大约增加多少？',[
   opt('增加 20%',()=>open('再算一次','先求速度的比值，再把比值平方。',[opt('重新作答',lesson)])),
   opt('增加 44%',()=>{award('lesson'+s.id,26,'课堂测验通过');checkMission('lesson');open('回答正确','300 ÷ 250 = 1.2，平方后是 1.44。原来的 100% 之外多出 44%。\n\n你已修完这节课。',[opt('下课')])}),
   opt('增加 80%',()=>open('提示','如果速度翻倍，阻力会变为四倍。这次的速度比为 1.2。',[opt('重新作答',lesson)]))])
 }
 function buy(){
  open('麓隅咖啡','欢迎光临。带上饮品后，按 5 拿出，单击左键品尝。喝完可获得 90 秒奔跑加速。\n\n余额　'+s.coins+' 校园币', [['冰拿铁',12],['美式',9],['抹茶',15]].map(([name,cost])=>opt(name+'  ·  '+cost,()=>{
   if(s.coins<cost)return toast('余额不足。扫描新地标或听课可以赚取校园币')
   s.coins-=cost;s.drinks.push(name);s.item=5;play('bell');save();toast(name+' 已取餐　·　左键品尝');checkMission('buy')
  })))
 }
 function read(){
  open('馆藏书架','挑一本书带走。阅读笔记会保留在本机，每本初读可获得 10 校园币。',books.map(([name,body],j)=>opt('《'+name+'》'+(s.flags['book'+j]?'　已读':''),()=>open(name,body,[opt('记入阅读笔记',()=>{award('book'+j,10,'已读 · '+name);checkMission('read')})]))))
 }
 function talk(p){
  const mission=[['lesson','去教室完成一次测验'],['read','去图书馆写一条阅读笔记'],['scan','用扫描仪收集一枚新地标印章'],['buy','在麓隅咖啡买杯饮品'],['range','完成一轮靶场挑战并至少命中一次']][p.key%5]
  const q=(s.stamps===s.total&&mission[0]==='scan')?['lesson','去教室参加测验']:mission
  s.talk=p
  const a=s.quest?'委托进行中　'+s.quest.text:'帮个忙吧　'+q[1]+'，奖励 24 校园币。'
  open(p.name,(p.lost?'刚才那辆车是我的！横穿校园，别忘了减速。':notes[s.id])+'\n\n'+a,[
   opt(s.quest?'放弃委托':'接受委托',()=>{s.quest=s.quest?null:{kind:q[0],text:q[1]};save();toast(s.quest?'已接受 · '+q[1]:'委托已取消')}),
   opt('校园小贴士',()=>open('路过的建议','按 M 找到各校区地标。点传送快速到达，或选导航沿路探索。\n\n运动场可以体验室内靶场，图书馆和教室也有互动。按 G 可以随时叫车。',[opt('谢谢')])) ,
   opt('再见')
  ])
 }
 function choose(n){
  if(s.ride)return toast('请先按 E 下车')
  if(n===5&&!s.drinks.length)return toast('去咖啡店买一杯饮品吧')
  s.item=n;refill=0;s.aim=0;s.kick=0;play('switch')
  if(gun(n)&&s.room!=='range')toast((n===2?'按住左键连发':'单击左键点射')+'　·　右键瞄准　·　R 换弹　·　无伤特效')
  if(n===1)toast('对附近地标按左键收集印章')
  if(n===4)toast('滚轮变焦　·　左键按快门')
 }
 function begin(){
  if(s.round)return
  s.item=2;ammo[2]=30;ammo[3]=12;reserve[2]=120;reserve[3]=72;refill=0
  s.round={t:30,score:0,hits:0,shots:0,streak:0}
  play('bell');toast('30 秒挑战　·　击中移动靶，越靠近靶心分数越高')
 }
 function finish(){
  const obj=s.round;s.round=null;s.challenge=''
  const best=Math.max(s.best,obj.score)
  s.best=best;save();if(obj.hits){earn(Math.min(46,Math.ceil(obj.score/7)),'挑战结算');checkMission('range')}
  open('运动靶场　/　'+obj.score+' 分','命中 '+obj.hits+' 次　·　命中率 '+Math.round(100*obj.hits/Math.max(1,obj.shots))+'%　·　个人最佳 '+best+' 分',[opt('再来一轮',begin),opt('结束训练')])
 }
 function reload(){
  if(!gun(s.item)||refill)return
  if(ammo[s.item]===(s.item===2?30:12))return
  if(reserve[s.item]<=0){
   if(s.round){
    if(!emptyHint){emptyHint=1.55;toast('弹匣已用完，可切换另一把训练器材')}
    return
   }
   reserve[s.item]=s.item===2?120:72
  }
  refill=1.22;play('reload')
 }
 const ray=new T.Raycaster()
 function use(held=false){
  if(s.ride){if(!held)play('bell');return}
  const n=s.item
  if(held&&n!==2)return
  if(cool>0||refill>0)return
  if(!n){if(!held&&!s.lap)api.interact();return}
  if(n===1){
   if(!s.room&&dist(s,s.nearest)<=25)stamp(s.nearest)
   else if(s.scan)toast(s.scan.label+'　·　'+s.scan.distance.toFixed(2)+' m')
   else toast('对准表面读取材质')
   s.kick=1;return
  }
  if(n===4){still();play('snap');return}
  if(n===5){
   if(s.drinks.length&&drink<=0){
    const name=s.drinks.shift();drink=1.13;s.boost=90;play('drink');save();toast('喝下'+name+'　·　奔跑加速 90 秒')
   }
   return
  }
  if(!gun(n))return
  if(ammo[n]<1){reload();return}
  cool=n===2?.128:.214;ammo[n]--;s.kick=1
  s.ammo=ammo[n];s.reserve=reserve[n]
  const practice=s.room==='range'&&s.z>=7.7
  let hit=null
  if(practice){
   if(s.round)s.round.shots++
   ray.setFromCamera({x:0,y:0},api.camera)
   hit=ray.intersectObjects(api.inside().targets,false)[0]
  }
  // Only the range's own scoring disks have an interaction. All other
  // surfaces provide transient visual feedback without changing the world.
  const contact=hit?{point:hit.point,normal:ray.ray.direction.clone().negate(),distance:hit.distance,type:'target'}:api.trace?.()
  effects.emit(n,contact)
  play('shot',{pistol:n===3,inside:!!s.room,material:contact?.type,distance:contact?.distance})
  if(!practice)return
  if(hit){
   const target=hit.object,data=target.userData
   data.hit();play('hit')
   const center=target.getWorldPosition(new T.Vector3())
   const pts=Math.max(1,10-Math.floor(10*center.distanceTo(hit.point)/(data.radius||.72)))
   if(s.round){
    s.round.hits++;s.round.score+=pts+Math.min(4,Math.floor(s.round.streak++/3))
   }else toast('第 '+data.lane+' 靶　·　'+pts+' 环')
  }else if(s.round)s.round.streak=0
 }
 function spot(o){
  if(o.run){o.run();return}
  switch(o.kind){
   case 'exit':leave();break
   case 'lesson':lesson();break
   case 'sit':seat(o.seat);break
   case 'read':read();break
   case 'buy':buy();break
   case 'shoot':begin();break
  }
 }
 function action(){
  if(s.seated){seat(null);return}
  if(s.ride){stop();return}
  const a=s.target
  if(!a){toast('靠近同学、车辆或地图地标后互动');return}
  switch(a.kind){
   case 'special':a.p.run();break
   case 'walk':stamp(a.p);break
   case 'building':enter(a.p);break
   case 'person':talk(a.p);break
   case 'bike':ride(a.p);break
   default:spot(a.p)
  }
 }
 function update(dt){
  cool=Math.max(0,cool-dt);s.kick=Math.max(0,s.kick-dt*7.8)
  emptyHint=Math.max(0,emptyHint-dt)
  s.boost=Math.max(0,s.boost-dt)
  if(drink>0){drink-=dt;if(drink<=0&&s.item===5&&!s.drinks.length)s.item=0}
  s.drinking=drink>0?Math.sin(Math.PI*drink/1.13):0
  if(refill>0){
   refill=Math.max(0,refill-dt)
   if(!refill&&gun(s.item)){
    const n=s.item,qty=Math.min(reserve[n],(n===2?30:12)-ammo[n])
    ammo[n]+=qty;reserve[n]-=qty
   }
  }
  s.reload=refill/1.22;s.ammo=ammo[s.item]||0;s.reserve=reserve[s.item]||0
  if(s.round){
   const b=s.round;b.t=Math.max(0,b.t-dt)
   s.challenge=Math.ceil(b.t)+'s　'+b.score+' 分　·　'+b.hits+' 中'
   if(b.t<=0)finish()
  }else s.challenge=s.room==='range'?'自由练习　·　最佳 '+s.best+' 分':''
 }
 function clearFX(){
  refill=cool=0;s.kick=s.reload=0
  effects.clear()
 }
 return {use,action,choose,reload,update,begin,stamp,talk,spot,finish,frameFX:effects.frame,clearFX}
}
