import * as T from 'three'
import {makeHuman} from './actors.js'
const PI=Math.PI,R=41.37,H=42.195,total=4*H+PI*2*R
// Path begins at the middle of the eastern straight.
function rail(t,lane=0){
 const r=R+lane
 let a=t*total,x,z,yaw
 if(a<=H){x=r;z=-a;yaw=0}
 else if((a-=H)<=PI*R){yaw=a/R;x=r*Math.cos(yaw);z=-H-r*Math.sin(yaw)}
 else if((a-=PI*R)<=2*H){x=-r;z=-H+a;yaw=PI}
 else if((a-=2*H)<=PI*R){yaw=PI+a/R;x=r*Math.cos(yaw);z=H-r*Math.sin(yaw)}
 else{x=r;z=H-(a-PI*R);yaw=2*PI}
 return {x:x-641.92,z:z-398.48,yaw}
}
export function race(scene,s,{play,toast,save,stop,ride,dialog}){
 const score=document.createElement('canvas');score.width=896;score.height=376
 const display=new T.CanvasTexture(score);display.colorSpace=T.SRGBColorSpace
 const g=score.getContext('2d'),boards=new T.Group(),plane=new T.PlaneGeometry(17.36,7.25)
 const mat=new T.MeshBasicMaterial({map:display,toneMapped:false})
 scene.add(boards);boards.visible=false
 for(const side of [-1,1]){
  const panel=new T.Mesh(plane,mat);panel.position.set(-641.92,15.11,-398.48+103.49*side)
  panel.rotation.y=side<0?0:PI;boards.add(panel)
 }
 let key=''
 function board(){
  boards.visible=s.id==='xiaoxiang'&&!s.room&&Math.hypot(s.x+641.92,s.z+398.48)<255
  if(!boards.visible)return
  const lap=s.lap
  const title=lap?Math.max(0,lap.elapsed).toFixed(1)+' s':'C S U'
  const sub=lap?'CHECKPOINT    '+String(lap.count).padStart(2,'0')+'   /   24':'中  南  大  学    ·    校  园  田  径'
  const minute=Math.floor(s.hour*60)
  if(title+sub+minute===key)return
  key=title+sub+minute
  g.fillStyle='#0c2027';g.fillRect(0,0,896,376)
  g.fillStyle='#82f8cf';g.fillRect(39,86,818,4)
  g.font='bold 35px Arial';g.textAlign='left';g.fillText('ROAM     /     TRACK & FIELD',39,61)
  g.textAlign='right';g.fillText(String(Math.floor(minute/60)).padStart(2,'0')+':'+String(minute%60).padStart(2,'0'),854,61)
  g.textAlign='center';g.fillStyle='#ffc579';g.font='bold 150px Arial';g.fillText(title,448,244)
  g.font='bold 42px Microsoft YaHei';g.fillStyle='#c5fffb';g.fillText(sub,448,329)
  display.needsUpdate=true
 }
 const group=new T.Group()
 scene.add(group);group.visible=false
 let dots=[],runners=null
 function make(){
  const gate=new T.TorusGeometry(2.78,.075,7,56),a=new T.MeshBasicMaterial({color:0x50efd2}),b=new T.MeshBasicMaterial({color:0xffcc66}),c=new T.MeshBasicMaterial({color:0x61adbd,transparent:true,opacity:.29,depthWrite:false})
  for(let i=0;i<24;i++){
   const p=rail((i+1)/24),mesh=new T.Mesh(gate,a)
   mesh.position.set(p.x,.32,p.z);mesh.rotation.y=p.yaw
   group.add(mesh);dots.push({mesh,p,a,b,c})
  }
  runners=Array.from({length:3},(_,i)=>{let m=makeHuman(1+i*3);group.add(m);return m})
 }
 function valid(){return !s.room&&s.id==='xiaoxiang'&&Math.hypot(s.x+641.92,s.z+398.48)<108}
 function cancel(bare){
  if(s.lap&&!bare)toast('已结束计时')
  s.lap=null;group.visible=false;s.challenge=''
 }
 function begin(bike){
  if(!runners)make()
  if(s.ride)stop()
  const p=rail(0)
  Object.assign(s,p,{pitch:-.02,y:.17,item:0,jump:0,vy:0,speed:0,velocity:0,nav:null})
  if(bike)ride()
  s.lap={bike,count:0,elapsed:-2.96,tick:0};group.visible=true
 }
 function ask(){
  if(s.lap){cancel();return}
  if(!valid())return toast('先在地图前往潇湘校区 · 体育场')
  const best=v=>v?v.toFixed(2)+' 秒':'暂无纪录'
  dialog('环场计时赛','沿跑道逆时针穿过 24 道光门。按 J 可中止。赛前会自动对齐起点。\n\n跑步个人最佳　'+best(s.flags.runBest)+'\n骑行个人最佳　'+best(s.flags.bikeBest),[{label:'跑步　·　Shift 冲刺',run:()=>begin(false)},{label:'骑行　·　A / D 转弯',run:()=>begin(true)}])
 }
 function update(dt,time){
  board()
  const lap=s.lap;if(!lap)return
  if(lap.bike!==s.ride||!valid()){cancel();return}
  const k=lap.elapsed+=dt
  if(k<0){
   const tick=Math.ceil(-k)
   if(lap.tick!==tick){lap.tick=tick;play('click')}
   s.challenge='准备　'+tick
  }else{
   if(lap.tick!==0){play('bell');lap.tick=0}
   s.challenge=(lap.bike?'骑行':'跑步')+'　'+k.toFixed(2)+' 秒　·　'+lap.count+' / 24'
  }
  runners.forEach((m,j)=>{
   const v=lap.bike?5.63-j*.44:5.23+j*.42,pt=rail(Math.max(0,k*v/total)%1,[-3.08,-1.65,2.75][j])
   m.position.set(pt.x,.17,pt.z);m.rotation.y=pt.yaw
   m.userData.animate({time:time+j*.31,dt,run:k>0,speed:k<0?0:v})
  })
  const p=dots[lap.count].p,d=Math.hypot(s.x-p.x,s.z-p.z)
  if(k>=0&&d<3.35){
   lap.count++;play('hit')
   if(lap.count===24){
    const field=lap.bike?'bikeBest':'runBest'
    const high=!s.flags[field]||k<s.flags[field]
    if(high)s.flags[field]=k
    const coins=high?64:32;s.coins+=coins;save()
    cancel(true)
    if(s.ride)stop()
    play('scan')
    dialog('冲线　·　'+k.toFixed(2)+' 秒',(high?'刷新个人纪录！':'完成一整圈！')+'\n\n穿过全部 24 道光门，获得 '+coins+' 校园币。',[{label:'再来一次',run:()=>begin(lap.bike)},{label:'休息一下',run:()=>{}}])
    return
   }
  }
  for(let i=0;i<24;i++){
   const {mesh,a,b,c}=dots[i]
   mesh.visible=i>=lap.count&&i<lap.count+5
   mesh.material=i===lap.count?(i===23?b:a):c
  }
 }
 return {ask,valid,update,cancel}
}
