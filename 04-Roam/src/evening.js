import * as T from 'three'
import {makeHuman} from './actors.js'
import {dist} from './crowd.js'
// 林遥 and the events are original fiction. Story deltas are committed at the
// choice itself; closing a dialogue or reloading never consumes a second turn.
const plot=[
 [9,'课间的后排','林遥把一张乐谱翻过来，背面是刚才的受力图。\n“最后那步我没跟上，你待会儿赶时间吗？”',[
  ['“你先说说卡在哪儿？”',2,'她把笔递过来。“就是这根箭头，刚才一直画反了。”你们在纸上给列车添了两只翅膀。'],
  ['把笔记留给她，晚点再聊。',1,'“那我先拍下来，谢啦。晚上我在图书馆还你。”'],
  ['“这么简单都不会？”',-2,'她合上笔记。“没事，我再听一遍回放。”']]],
 [2,'借书单','图书馆西门，林遥抱着两本厚书，压低声音说，\n“草地音乐会想让我弹开场曲。我有点怕，能陪我练一次吗？”',[
  ['“我替你报了名，大家都等着呢。”',-2,'“我只是想先试一试。”她收起借书单，没再接话。'],
  ['“我在门外等你。练哪段、弹多久都听你的。”',2,'“那就四个音吧，别笑我。”她哼了一小段，你在借书单上画了四颗星。'],
  ['“今晚有事，明天一起去 D 座？”',1,'“好，那我把谱子留一份给你。”她把时间写在书签上。']]],
 [6,'午餐高峰','一食堂门口的雨越下越大。林遥收到一条消息，排练室临时被占了。\n“今天想一个人静一会儿。”',[
  ['追着问清每件事。',-2,'她退到屋檐下。“我说了，想先自己待会儿。”'],
  ['把伞留下，发消息说随时能找你。',2,'傍晚，一段四小节的录音发了过来。最后一个音落下，你听见了雨。'],
  ['“好，等你有空再联系。”',1,'雨小了。手机亮了一下，是一枚小小的音符。']]],
 [4,'散场以后','玉带河畔，最后一首曲子刚刚结束。\n“我好像弹错了一个音，但刚才真的很开心。”',[
  ['“我把失误那段发到大群了。”',-3,'她请求你撤回那段录音。人群散去，她也离开了。'],
  ['“开心就好。要不要一起去坡上看晚霞？”',2,'她低头看着水里的灯。风吹起乐谱的一角。'],
  ['“下次演出见，我先去还琴。”',0,'你们相互挥了挥手，朝不同的方向走去。']]]
]
const endings=['各自的路','下一首歌','同一片晚霞']
const opt=(label,run)=>({label,run})
const hill={x:105,z:100,yaw:-1.06}
function level(x,z){
 const q=((x-hill.x)/10.6)**2+((z-hill.z)/8.2)**2
 return q>=1?0:2.12*(1-T.MathUtils.smoothstep(q,.03,1))
}
function hillside(){
 const g=new T.Group(),surface=new T.PlaneGeometry(21.2,16.4,75,60).rotateX(-Math.PI/2),pos=surface.attributes.position
 const rgb=[],color=new T.Color()
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),h=level(hill.x+x,hill.z+z)
  pos.setY(i,h-.016)
  color.setHex(0x70933c).multiplyScalar(.8+.23*Math.sin(x*1.4)*Math.cos(1.55*z)+.09*Math.sin(i*119))
  rgb.push(...color)
 }
 surface.setAttribute('color',new T.Float32BufferAttribute(rgb,3));surface.computeVertexNormals()
 const turf=new T.Mesh(surface,new T.MeshStandardMaterial({vertexColors:true}));turf.receiveShadow=true;turf.name='坡地 · 草坪';g.add(turf)
 const bench=new T.Group();bench.rotation.y=hill.yaw;g.add(bench)
 const slats=new T.BoxGeometry(1,1,1),wood=new T.MeshStandardMaterial({color:0x76492e}),iron=new T.MeshStandardMaterial({color:0x263b42})
 function block(x,y,z,w,h,d,m){
  const o=new T.Mesh(slats,m);o.position.set(x,y+2.12,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;bench.add(o)
 }
 for(let i=0;i<5;i++)block(0,.42,-.23+i*.114,2.44,.072,.104,wood)
 for(let j=0;j<2;j++)block(0,.565+.147*j,.247,2.44,.117,.063,wood)
 for(let e of [-1,1]){
  block(e*1.03,.15,0,.102,.57,.46,iron)
  block(e*1.03,.334,.29,.065,.92,.08,iron)
 }
 const grass=new T.InstancedMesh(new T.ConeGeometry(.035,.21,4),new T.MeshLambertMaterial({color:0x729846}),2000)
 const temp=new T.Object3D()
 for(let i=0;i<2000;i++){
  let t=i*2.39996,r=Math.sqrt((i+1)/2000)*.72+.2,x=10.57*r*Math.sin(t),z=8.18*r*Math.cos(t)
  temp.position.set(x,level(x+hill.x,z+hill.z)+.024,z);temp.rotation.set(.29*Math.cos(i),t,.65*Math.sin(t));temp.scale.set(1,.44+.36*Math.sin(i*3.13),1);temp.updateMatrix();grass.setMatrixAt(i,temp.matrix)
 }
 g.add(grass);g.position.set(hill.x,0,hill.z);return g
}
export function evening(scene,s,{travel,toast,play,dialog,save,seat,zone,ground}){
 const row=s.campuses.find(c=>c.id==='xiaoxiang')
 const set=s.flags.slope??={step:0,score:0,done:false,active:false,ends:[],path:[]}
 const friend=makeHuman(3),slope=hillside()
 friend.visible=slope.visible=false;scene.add(friend,slope)
 const pos=new T.Vector3(),sitting=d=>[hill.x+d*Math.cos(hill.yaw),hill.z-d*Math.sin(hill.yaw),hill.yaw]
 let couple=false,elapsed=0,notes=-1
 function attach(z){
  if(z.H.id!=='xiaoxiang'||z.hill)return
  z.hill=true;const raw=z.ground
  z.ground=(x,y)=>{const h=level(x,y);return h>0?h:raw(x,y)}
 }
 function stop(){couple=false;notes=-1;friend.visible=false;s.storyText=''}
 function sit(together=false){
  if(s.ride)return toast('先停车，再到长椅旁坐下')
  couple=together
  s.item=0;s.first=false;s.cycle=false;s.weather='晚霞';s.hour=18.28
  seat(sitting(together?-.45:0));s.y=level(s.x,s.z);s.seated.outdoor=true;ground(s.y)
  s.pitch=-.056;s.yaw+=.33;elapsed=0;notes=0;play('bell');save()
  toast(together?'林遥把借书单折成一只小船。　·　E 起身':'坐看晚霞　·　移动鼠标环顾　·　E 起身')
 }
 function rest(){
  const duo=set.ends.includes(2)
  dialog('情人坡','长椅面朝玉带河。坐下后可以转动视角，按 V 切换人称。'+(s.flags['club.studio']?'\n已解锁音乐会安可曲。':''),[opt('坐下来等晚霞',()=>sit()),...(duo?[opt('邀请林遥一起看风景',()=>sit(true))]:[]),opt('继续走走')])
 }
 function onSlope(){
  if(s.seated)seat(null)
  if(s.id==='xiaoxiang'&&!s.room&&!s.ride&&!s.lap&&dist(s,hill)<14)return rest()
  travel(row,5).then(()=>{if(s.id==='xiaoxiang'){s.nav={name:'坡顶长椅',...hill};s.yaw=Math.atan2(s.x-hill.x,s.z-hill.z);s.pitch=.074;toast('沿草坡走到长椅，按 E 坐下')}})
 }
 function finale(result){
  set.done=true;set.active=false;set.result=result
  if(!set.ends.includes(result)){set.ends.push(result);s.coins+=[6,18,36][result]}
  save();stop()
  const caption=['林遥在走廊把伞还给你。你们后来仍在同一间教室上课，但那张乐谱没有再翻到背面。','“下次我们和乐队一起去吧。”第二周，你收到了印着四颗星的节目单。你们成了会互相留座的朋友。','“好。那四个音，我其实是写给你的。”她收起谱子，牵着你的手往坡上走。'][result]
  dialog('晚风有信 · '+endings[result],caption+'\n\n已解锁 '+set.ends.length+' / 3 个结局。',[...(result===2?[opt('一起坐下看晚霞',date)]:[]),opt('重读故事',start),opt('回到校园')])
 }
 async function date(){
  await travel(row,5);if(s.id==='xiaoxiang')sit(true)
 }
 function decide(){
  if(!set.active||set.done||!plot[set.step]||s.ride)return
  const j=set.step,[idx,title,body,choices]=plot[j]
  s.storyDialog=pos.clone()
  dialog('林遥　·　'+title,body,choices.map(([line,points,reply],i)=>opt(line,()=>{
   if(set.step!==j)return
   set.score+=points;set.path.push(i);set.step++;play('note',{index:points>0?5:1})
   if(set.step===4){
    const result=set.score>=5&&i===1?2:set.score<=0||i===0?0:1
    return finale(result)
   }
   save();const p=row.places[plot[set.step][0]]
   s.nav=p
   dialog(title,reply+'\n\n下一幕　'+p.name+' · '+plot[set.step][1],[opt('前往'+p.name,seek),opt('沿导航自己走')])
  })))
 }
 async function seek(){
  const j=set.step,entry=plot[j]
  if(!entry)return
  await travel(row,entry[0])
  if(s.id!=='xiaoxiang'||set.step!==j)return
  s.weather=['晴日','晴日','雷暴','晚霞'][j];s.hour=[9.2,15.52,12.75,17.83][j];s.cycle=false
  s.first=true;s.pitch=-.065;s.yaw+=.03;save();toast('靠近林遥，按 E 交谈　·　已自动保存')
 }
 function start(){
  Object.assign(set,{step:0,active:true,done:false,path:[],score:0});save();seek()
 }
 function menu(v){
  if(v==='hill')return onSlope()
  const recap=set.ends.length?'\n已收集　'+set.ends.map(i=>endings[i]).join(' / '):''
  dialog('晚风有信','四次相遇，从 A 座的最后一排开始。听一听同学林遥说的话，你的选择会改变最后的邀请。\n\n'+(set.done?'上次结局　'+endings[set.result]:set.active?'进度　'+(set.step+1)+' / 4　·　'+plot[set.step][1]:'故事中的人物和事件均为虚构。')+recap,[
   ...(set.active?[opt('继续 · '+row.places[plot[set.step][0]].name,seek),opt('暂停故事，保留进度',()=>{set.active=false;s.nav=null;save();stop()})]:!set.done&&set.step?[opt('继续上次进度',()=>{set.active=true;save();seek()})]:[]),
   ...(set.ends.includes(2)?[opt('重温双人晚霞',date)]:[]),
   opt(set.step?'从头重玩，保留结局':'开始故事',()=>set.step&&!set.done?dialog('重读故事','清除本次选择，保留所有已收集的结局。',[opt('确认重读',start),opt('返回',()=>menu('story'))]):start())
  ])
 }
 function target(pick){
  if(s.id!=='xiaoxiang')return
  const d=dist(s,hill)
  if(d<4.5)pick('special',{run:rest},'情人坡 · 坐看晚霞',-1)
  if(friend.visible&&!couple&&dist(s,pos)<4.4)pick('special',{run:decide},'和林遥交谈',-2)
 }
 function update(dt,time){
  s.storyText=''
  friend.visible=false
  slope.visible=!!(s.id==='xiaoxiang'&&!s.room&&(!s.sky||dist(s,hill)<400))
  if(!slope.visible||s.sky||s.lap||s.rush)return
  const sitHere=s.seated?.outdoor
  if(sitHere){
   if(notes>=0){
    elapsed+=dt;const song=s.flags['club.studio']?[0,2,4,2,1,3,5,4,2,4,5,7,5,2,1,0]:[0,2,4,2]
    if(elapsed>=notes*.51+.48&&notes<song.length)play('note',{index:song[notes++]})
   }
   if(!couple)return
   const [x,z,yaw]=sitting(.45);friend.position.set(x,level(x,z),z);friend.rotation.y=yaw+.12*Math.sin(time*.8)
   s.storyText='晚风有信　·　同一片晚霞'
  }else{
   if(!set.active||set.done)return
   const p=row.places[plot[set.step][0]]
   s.storyText='晚风有信　'+(set.step+1)+' / 4　·　'+p.name+' 找林遥　'+Math.round(dist(s,p))+' m'
   if(dist(s,p)>58)return
   const land=zone().near(p.x-2.07*Math.sin(p.yaw+.34),p.z-2.07*Math.cos(p.yaw+.34),.29,4)
   if(!land)return
   pos.set(land[0],land[2],land[1]);friend.position.copy(pos);friend.rotation.y=Math.atan2(pos.x-s.x,pos.z-s.z)
  }
  friend.visible=true;friend.userData.animate({time,dt,sit:!!sitHere,chat:s.panel==='dialog'})
 }
 return {menu,target,update,attach,stop,hill}
}
