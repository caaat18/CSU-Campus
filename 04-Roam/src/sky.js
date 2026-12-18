import * as T from 'three'
import {buildings} from './sky-data.js'
import {notes,kind,guide} from './sky-notes.js'
import {style} from './sky-style.js'
import {roomNames} from './life.js'

const icons={
 air:'M22 2 13 22 10 14 2 11Z M10 14 22 2',
 shoe:'M8 4v5l-3 7m3-7 5 4 2 8M8 9l5-1 3 3h4M8 9 5 10l-2 3 M11 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
 home:'M3 9 12 4 21 9 12 14Z M3 13 12 18 21 13 M3 17 12 22 21 17',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',
 search:'M20 20l-5-5 M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0',
 pin:'M4 10a8 8 0 1 1 16 0c0 5-8 12-8 12s-8-7-8-12 M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
 north:'M12 2 20 21 12 17 4 21Z M12 2V17',
 close:'M6 6l12 12 M6 18 18 6',
 orbit:'M6 6 7 10 3 11 M4 10a9 5 0 1 1 0 5 M11 12h2',
 door:'M10 3h10v18H10 M3 12h12 M10 7l5 5-5 5',
 height:'M8 6 12 2 16 6 M12 2V17M4 21H20'
}
const svg=id=>'<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[id]+'"/></svg>'
const {sin,cos,hypot,atan2,max,min,abs,round}=Math
const clamp=T.MathUtils.clamp
const wrap=x=>atan2(sin(x),cos(x))
const norm=x=>x.replace(/[\s·（）]/g,'').toLowerCase()
const look={
 '图书馆':-1.64,'东门':1.33,'九孔桥':.32,'一食堂':-.3,'孝骞楼':0,'文法楼':Math.PI,'南校门':.12,
 '物理学院':-1.04,'数学与统计学院':-1.25,'建筑与艺术学院':-1.16,'中南讲堂':-1.13,'情人坡':-1.01,'六角亭':-.85,'D 座':.23,
 '荷风亭':.52,'体育场':1.25,'和平楼':-.22,'民主楼':.15,'世纪楼':.26,'湘雅校门':.18,'湘雅红楼':Math.PI+.25
}
const markups={
 '数学与统计学院':'数统院 数学学院','物理学院':'物理与电子学院 物院','建筑与艺术学院':'建艺院 建筑学院','A 座':'教学楼A座','B 座':'教学楼B座','C 座':'教学楼C座','D 座':'教学楼D座'
}
const plans={
 yuelu:[-45,32,670],xiaoxiang:[-30,-271,843],lunan:[20,-21,500],
 kaifu:[-5,95,348],tianxin:[0,0,476],xinglin:[0,0,262]
}
// A coarse roof/terrain envelope for free flight. The pedestrian grid alone
// has no heights inside buildings, on hills outside campus or over water.
const envelopes=new WeakMap()
function envelope(world){
 if(envelopes.has(world))return envelopes.get(world)
 const [a,b,c,d]=world.H.bounds,step=10,bx=a-215,bz=c-215
 const w=Math.ceil((b-bx+215)/step),h=Math.ceil((d-bz+215)/step)
 const heights=new Float32Array(w*h)
 for(const {tier,mesh} of world.tiles){
  if(tier!==0)continue
  const pts=mesh.geometry.attributes.position.array
  for(let j=0;j<pts.length;j+=3){
   const height=pts[j+1]
   if(height<7)continue
   const x=round((pts[j]-bx)/step),z=round((pts[j+2]-bz)/step)
   if(x<0||z<0||x>=w||z>=h)continue
   const k=x+z*w
   if(heights[k]<height)heights[k]=height
  }
 }
 function clearance(x,z){
  const i=(x-bx)/step,j=(z-bz)/step
  const l=max(0,round(i)-5),r=min(w-1,round(i)+5),u=max(0,round(j)-5),v=min(h-1,round(j)+5)
  let result=0
  for(let n=u;n<=v;n++)for(let m=l;m<=r;m++){
   const y=heights[n*w+m]
   if(y+9>result)result=max(result,y+9-.62*step*Math.sqrt((m-i)**2+(n-j)**2))
  }
  return result
 }
 envelopes.set(world,clearance)
 return clearance
}
export function makeSky({s,camera,scene,canvas,keys,zone,command,land:onLand}){
 const hud=document.querySelector('.r-hud'),bar=hud.querySelector('.r-toolbar')
 const css=document.createElement('style');css.textContent=style;document.head.append(css)
 const enter=document.createElement('button')
 enter.type='button';enter.className='r-square r-airbtn';enter.dataset.cmd='sky'
 bar.insertBefore(enter,bar.querySelector('.r-mapbtn'))
 enter.addEventListener('click',e=>{e.stopPropagation();command('sky');enter.blur()})
 const layer=document.createElement('div')
 layer.hidden=true;layer.className='sky-layer'
 layer.innerHTML=`
 <div class="sky-labels"></div>
 <div class="sky-upper">
  <button class="sky-box sky-name" data-sky="list" title="浏览或搜索本校区所有建筑">${svg('list')}<strong></strong><span>空中沙盒</span></button>
  <div class="sky-box sky-meter">${svg('height')}<b></b> m<i></i><div class="sky-compass">${svg('north')}</div>N</div>
 </div>
 <div class="sky-lower">
  <button class="sky-box" data-sky="home" title="全校区俯瞰">${svg('home')}全景</button>
  <button class="sky-box" data-sky="pins" aria-pressed="true" title="显示或隐藏楼名 (B)">${svg('pin')}楼名</button>
  <button class="sky-box" data-sky="search" title="所有建筑与景观">${svg('search')}找楼</button>
  <div class="sky-hints">拖拽转向　滚轮推拉　<strong>WASD</strong> 飞行　<strong>Q / E</strong> 降升　<strong>L</strong> 步行<em style="font-style:normal">　<strong>C</strong> 纯净画面</em></div>
 </div>
 <article class="sky-panel sky-card" hidden>
  <button class="sky-x" data-sky="close" title="关闭介绍">${svg('close')}</button>
  <small></small><h2></h2><p></p>
  <button class="sky-enter" data-sky="room" hidden>${svg('door')}<span></span></button>
  <footer>
   <button class="sky-action sky-secondary" data-sky="orbit" aria-pressed="false">${svg('orbit')}<span>环绕</span></button>
   <button class="sky-action" data-sky="walk">${svg('shoe')}在此步行</button>
  </footer>
 </article>
 <aside class="sky-panel sky-list" hidden>
  <button class="sky-x" data-sky="dismiss" title="收起目录">${svg('close')}</button>
  <h2></h2>
  <button class="sky-filter" data-sky="filter" aria-pressed="false">可进入</button>
  <label>${svg('search')}<input placeholder="输入楼名或类别" aria-label="搜索建筑" maxlength="40" autocomplete="off" spellcheck="false"></label>
  <section></section>
 </aside>`
 hud.append(layer)
 const el=selector=>layer.querySelector(selector)
 const card=el('.sky-card'),directory=el('.sky-list'),input=el('input'),labels=el('.sky-labels')
 const meter=el('.sky-meter b'),compass=el('.sky-compass'),pins=el('[data-sky="pins"]'),orbit=el('[data-sky="orbit"]')
 const room=el('.sky-enter'),filter=el('.sky-filter')
 const point=new T.Vector3(),hit=new T.Vector3(),ray=new T.Raycaster()
 const skybox=scene.children.find(o=>o.isMesh&&o.geometry?.type==='SphereGeometry'&&o.material.isShaderMaterial&&o.renderOrder===8)
 // Some district meshes stop at the edge of the street map. Continue the
 // grass material below the clipped silhouettes instead of showing the sky.
 let apron=null
 function backdrop(){
  if(!apron){
   const floor=new T.PlaneGeometry(11000,11000).rotateX(-Math.PI/2)
   const tint=new Uint8Array(floor.attributes.position.count*4)
   for(let i=0;i<tint.length;i+=4)tint.set([91,113,71,1],i)
   floor.setAttribute('tint',new T.BufferAttribute(tint,4,true))
   apron=new T.Mesh(floor,zone().tiles[0].mesh.material)
   apron.position.y=-28;apron.renderOrder=1;scene.add(apron)
  }
  apron.visible=true
 }
 let sites=[],active=null,shown=true,flight=null,cruise=null,drag=null,prior=null,zoom=0,vx=0,vy=0,vz=0
 let hidden=false,oldX=0,oldZ=0,oldPitch=0,oldYaw=0,oldY=0,oldSize='',oldFocus=null,force=true
 function switchButton(on){
  const label=on?'步行':'沙盒'
  enter.innerHTML=svg(on?'shoe':'air')+'<span>'+label+'</span><kbd>L</kbd>'
  enter.title=(on?'落地步行':'空中沙盒')+' (L)'
  enter.setAttribute('aria-label',enter.title);enter.setAttribute('aria-pressed',String(on))
 }
 switchButton(false)
 function reindex(){
  labels.replaceChildren()
  const hubs=s.campuses.find(c=>c.id===s.id).places
  sites=buildings[s.id].map(([name,x,z,top,w,d],id)=>{
   const note=notes[s.id][name]
   const hub=hubs.find(p=>norm(name)===norm(p.name)||markups[name]?.split(' ').some(alias=>norm(alias)===norm(p.name)))
   const base=zone().near(x,z,.44,28)?.[2]||0
   const box=new T.Box3(new T.Vector3(x-w*.45,min(base,top-1),z-d*.45),new T.Vector3(x+w*.45,top,z+d*.45))
   // Spotlight landmarks first, then other named buildings and finally anonymous auxiliaries.
   const rank=hub?0:note?1:/^校舍 ·|^院区楼群|^院落附楼|附房|新宿舍|升华公寓|村|\d栋/.test(name)?3:2
   const btn=document.createElement('button')
   btn.dataset.site=id;btn.type='button';btn.title='飞向'+name;btn.hidden=true;btn.setAttribute('aria-label',name)
   const label=name.length>13?name.slice(0,12)+'…':name
   btn.innerHTML=(rank<2?'<i></i>':'')+label
   labels.append(btn)
   const p={id,name,x,z,top,w,d,hub,room:roomNames[hub?.type],base,rank,note,box,btn,wide:[...label].reduce((a,c)=>a+(c.charCodeAt(0)>255?1:.58),0)}
   p.category=kind(p);return p
  })
  sites.sort((a,b)=>a.rank-b.rank||a.name.localeCompare(b.name,'zh-CN',{numeric:true}))
  sites.forEach((p,id)=>{p.id=id;p.btn.dataset.site=id})
  el('.sky-name strong').textContent=s.campus
  el('.sky-list h2').textContent='建筑与景观 · '+sites.length
  filter.textContent='可进入 '+sites.filter(p=>p.room).length
  filter.setAttribute('aria-pressed','false')
 }
 function menu(visible){
  directory.hidden=!visible
  if(visible){input.value='';populate();input.focus({preventScroll:true});keys.clear();card.hidden=true}
  else{input.blur();card.hidden=!active}
  force=true
 }
 function populate(){
  const q=norm(input.value)
  const list=el('.sky-list section')
  const inside=filter.getAttribute('aria-pressed')==='true'
  list.innerHTML=sites.filter(p=>(!inside||p.room)&&norm(p.name+' '+p.category+' '+(markups[p.name]||'')+' '+(p.room||'')).includes(q))
   .map(p=>'<button data-site="'+p.id+'">'+p.name+'<small>'+(p.room||p.category)+'</small></button>').join('')||'<p>没有匹配地点。试试更短的楼名，或关闭「可进入」筛选。</p>'
  list.scrollTop=0
 }
 function stopOrbit(){
  cruise=null;orbit.setAttribute('aria-pressed','false');orbit.querySelector('span').textContent='环绕'
 }
 function deselect(){
  active=null;card.hidden=true;stopOrbit();force=true
 }
 function choose(p){
  active=p;menu(false);stopOrbit()
  el('.sky-card small').textContent=s.campus+'　/　'+p.category
  el('.sky-card h2').textContent=p.name;el('.sky-card p').textContent=guide(p,sites)
  room.hidden=!p.room
  room.querySelector('span').textContent=p.room?'进入'+p.room:''
  card.hidden=false
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)card.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:215,easing:'ease-out'})
  const yaw=(s.id!=='xiaoxiang'&&p.name==='图书馆'?Math.PI+.28:s.id==='xinglin'&&p.name==='孝骞楼'?Math.PI:look[p.name])??.38
  moveTo(viewFor(p,yaw))
 }
 function viewFor(p,yaw,radius,height){
  const elevated=max(0,p.top-p.base)
  const across=abs(cos(yaw))*p.w+abs(sin(yaw))*p.d,along=abs(sin(yaw))*p.w+abs(cos(yaw))*p.d
  const r=radius||clamp(max(across/max(1,camera.aspect*1.12)+along*.43,elevated*1.35)*1.46,36,228)
  const x=p.x+sin(yaw)*r,z=p.z+cos(yaw)*r
  const y=max(height||p.top+.33*r,floor(x,z))
  return {x,y,z,yaw,pitch:-atan2(y-p.base-.45*elevated,r)}
 }
 function moveTo(goal){
  const {x,y,z,yaw,pitch}=s
  const distance=hypot(goal.x-x,goal.y-y,goal.z-z)
  zoom=vx=vy=vz=0
  flight={x,y,z,yaw,pitch,goal,age:0,duration:matchMedia('(prefers-reduced-motion:reduce)').matches?.001:clamp(.69+distance/690,.81,2.06)}
 }
 function overview(){
  menu(false);deselect()
  const xs=sites.map(p=>p.x),zs=sites.map(p=>p.z)
  const x=(min(...xs)+max(...xs))*.5,z=(min(...zs)+max(...zs))*.5
  const span=max((max(...xs)-min(...xs))/(.91*camera.aspect),(max(...zs)-min(...zs))/.74)
  const y=min(2280,span+54)
  moveTo({x,y,z:z+.006*y,yaw:0,pitch:-1.546})
 }
 function tags(){
  shown=!shown;labels.hidden=!shown;pins.setAttribute('aria-pressed',String(shown));force=true
 }
 function clean(){
  hidden=!hidden;hud.classList.toggle('sky-clean',hidden);force=true
 }
 function start(){
  if(s.sky||!zone())return
  prior={x:s.x,y:s.y,z:s.z,yaw:s.yaw,pitch:s.pitch,place:s.place,nearest:s.nearest,nav:s.nav,flashlight:s.flashlight,
   near:camera.near,far:camera.far,fov:camera.fov}
  camera.near=.62;camera.far=4480;camera.fov=56
  skybox?.scale.setScalar(3.46)
  backdrop()
  const alert=hud.parentElement.querySelector('.r-toast')
  if(alert)alert.hidden=true
  Object.assign(s,{sky:true,nav:null,focus:null,flashlight:false,prompt:'',target:null})
  layer.hidden=false;hud.classList.add('sky-active');switchButton(true);shown=true;labels.hidden=false;pins.setAttribute('aria-pressed','true')
  reindex()
  const [cx,cz]=plans[s.id]
  const yaw=atan2(s.x-cx,s.z-cz),pitch=-1.04
  const alt=min(254,plans[s.id][2]*.49)
  const x=s.x+sin(yaw)*alt*.35,z=s.z+cos(yaw)*alt*.35
  s.y=max(s.y+11,floor(s.x,s.z))
  moveTo({x,z,y:s.y+alt,yaw,pitch})
  canvas.focus({preventScroll:true})
 }
 function cancel(){
  if(!s.sky)return
  if(hidden)clean()
  deselect();menu(false);switchButton(false);hud.classList.remove('sky-active')
  layer.hidden=true;labels.replaceChildren();el('.sky-list section').replaceChildren()
  sites=[];drag=flight=null;zoom=vx=vy=vz=0;keys.clear()
  const {near,far,fov,...pose}=prior
  Object.assign(camera,{near,far,fov});camera.updateProjectionMatrix()
  skybox?.scale.setScalar(1)
  if(apron)apron.visible=false
  Object.assign(s,pose,{sky:false})
  if(zone()?.park)zone().park.group.userData.sky=0
  canvas.style.cursor=''
 }
 function floor(x,z){
  let h=max(15,zone().ground(x,z)+10,envelope(zone())(x,z))
  for(const p of sites){
   const dx=abs(p.x-x)-p.w*.52,dz=abs(p.z-z)-p.d*.52
   if(dx>80||dz>80)continue
   h=max(h,p.top+7-max(0,dx,dz)*.75)
  }
  return h
 }
 function safe(x,z){
  const g=zone().ground,h=g(x,z)
  if(h< -200)return false
  for(const r of [.224,.55,1.1]){
   for(const [dx,dz] of [[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r],[r,-r],[-r,r]]){
    if(abs(g(x+dx,z+dz)-h)>.44)return false
   }
  }
  return true
 }
 function landing(p=active){
  const g=zone().ground
  // Known places use the same walk-in position as the game's navigation map.
  if(p?.hub){
   const {x,z,pitch,yaw}=p.hub
   if(safe(x,z))return {x,y:g(x,z),z,pitch,yaw}
  }
  const [x0,x1,z0,z1]=zone().H.bounds
  const r=p?0:clamp((s.y-2)/Math.tan(-s.pitch),0,155)
  const x=clamp(p?.x??s.x-sin(s.yaw)*r,x0+2,x1-2),z=clamp(p?.z??s.z-cos(s.yaw)*r,z0+2,z1-2)
  for(let i=0;i<3900;i++){
   const angle=s.yaw+i*2.399963,d=i===0?0:(i<40?5+i*.6:Math.sqrt(i-40)*2.15)
   const px=x+d*sin(angle),pz=z+d*cos(angle)
   if(p&&abs(px-p.x)<p.w*.46&&abs(pz-p.z)<p.d*.46)continue
   if(safe(px,pz))return {x:px,y:g(px,pz),z:pz,yaw:p?atan2(px-p.x,pz-p.z):s.yaw,pitch:p?.11:0}
  }
  // A valid hub is always available if the camera is over a large water body.
  const nearest=[...s.campuses.find(c=>c.id===s.id).places].sort((a,b)=>hypot(a.x-x,a.z-z)-hypot(b.x-x,b.z-z)).find(a=>safe(a.x,a.z))
  const {x:px,z:pz,yaw,pitch}=nearest||prior
  return {x:px,y:g(px,pz),z:pz,yaw,pitch}
 }
 function land(){
  if(!s.sky)return
  const pose=landing(),name=active?.name
  cancel()
  Object.assign(s,pose,{nav:null,place:name||s.place,nearest:null,drive:pose.yaw})
  onLand();canvas.focus({preventScroll:true})
 }
 const down=(...k)=>k.some(key=>keys.has(key))
 function update(dt){
  if(!s.sky)return
  const [xmin,xmax,zmin,zmax]=zone().H.bounds
  if(dt){
   const forward=+down('KeyW','ArrowUp')-down('KeyS','ArrowDown')
   const side=+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
   const lift=+down('KeyE','Space')-down('KeyQ','ControlLeft','ControlRight')
   if(forward||side||lift||abs(zoom)>.02){
    flight=null;deselect()
   }
   if(flight){
    const f=flight,g=f.goal
    const t=min(1,(f.age+=dt)/f.duration),a=t*t*(3-2*t)
    for(const k of ['x','z','y','pitch'])s[k]=f[k]+(g[k]-f[k])*a
    s.yaw=f.yaw+wrap(g.yaw-f.yaw)*a
    s.y+=min(92,.12*hypot(g.x-f.x,g.z-f.z))*sin(Math.PI*a)
    if(t===1)flight=null
   }else if(cruise&&active){
    cruise.yaw+=dt*.27
    Object.assign(s,viewFor(active,cruise.yaw,cruise.r,cruise.y))
   }else{
    const speed=clamp(.42*s.y,18,139)*(down('ShiftLeft','ShiftRight')?2.45:1)
    const f=speed/max(1,hypot(forward,side))
    const t=1-Math.exp(-10*dt),dz=zoom*t
    vx+=((side*cos(s.yaw)-forward*sin(s.yaw))*f-vx)*t
    vz+=((-side*sin(s.yaw)-forward*cos(s.yaw))*f-vz)*t
    vy+=(lift*speed*.81-vy)*t
    s.x+=vx*dt-sin(s.yaw)*cos(s.pitch)*dz
    s.y+=vy*dt+sin(s.pitch)*dz
    s.z+=vz*dt-cos(s.yaw)*cos(s.pitch)*dz
    zoom-=dz
    s.yaw=wrap(s.yaw)
   }
   s.x=clamp(s.x,xmin-180,xmax+180);s.z=clamp(s.z,zmin-180,zmax+180)
   s.y=clamp(s.y,floor(s.x,s.z),2280)
   s.pitch=clamp(s.pitch,-1.549,-.045)
  }
  camera.position.set(s.x,s.y,s.z);camera.rotation.set(s.pitch,s.yaw,0,'YXZ')
  camera.updateProjectionMatrix();camera.updateMatrixWorld()
  zone().park.group.userData.sky=clamp(round(s.y/25)*25,24,168)
  if(!s.panel&&!hidden)layout()
 }
 function layout(){
  const w=innerWidth,h=innerHeight
  const size=w+'-'+h
  if(!force&&active===oldFocus&&size===oldSize&&abs(oldX-s.x)+abs(oldZ-s.z)+abs(oldY-s.y)<.012&&abs(oldPitch-s.pitch)+abs(oldYaw-s.yaw)<.00007)return
  oldX=s.x;oldZ=s.z;oldY=s.y;oldPitch=s.pitch;oldYaw=s.yaw;oldSize=size;oldFocus=active;force=false
  meter.textContent=round(s.y);compass.style.transform='rotate('+s.yaw+'rad)'
  if(!shown)return
  const visible=[],reserve=[],font=clamp(w*.0085,13,17)
  const edge=clamp(w*.032,22,84),inset=clamp(h*.045,18,68)
  if(!card.hidden)reserve.push([edge-12,edge+364,h-inset-385,h])
  if(!directory.hidden)reserve.push([0,edge+325,0,h])
  for(const p of sites){
   const {x,z,top}=p
   const q=point.set(x,top+1.8,z).project(camera)
   const u=round((q.x+1)*w*.5),v=round((1-q.y)*h*.5)
   const d=hypot(x-s.x,z-s.z)
   const inFrame=q.z>0&&q.z<1&&u>14&&u<w-14&&v>(w<801?129:inset+84)&&v<h-inset-56&&d<max(410,s.y*2.24)&&(!active||active===p||d<max(275,s.y*2.15))
   if(!inFrame){p.btn.hidden=true;continue}
   p.u=u;p.v=v;p.dist=d;p.score=(p===active?-1:p.rank)*1400+d
   visible.push(p)
  }
  visible.sort((a,b)=>a.score-b.score)
  for(const p of visible){
   const u=p.u,v=p.v
   const width=min(260,font*p.wide+26+(p.rank<2?12:0)),half=width*.5
   const l=u-half,r=u+half,b=v+2,t=v-font*1.25-32
   const dot=(l<5||r>w-5||reserve.some(rect=>l<rect[1]&&r>rect[0]&&t<rect[3]&&b>rect[2]))
   if(dot&&reserve.some(rect=>u>rect[0]-4&&u<rect[1]+4&&v>rect[2]-5&&v<rect[3]+5)){p.btn.hidden=true;continue}
   if(!dot)reserve.push([l-6,r+6,t-4,b+3])
   const cls=(p===active?'sky-sel ':'')+(p.rank<2?'sky-pin ':'')+(dot?'sky-spot':'')
   const transform='translate3d('+u+'px,'+(v-(dot?0:13))+'px,0) translate(-50%,'+(dot?'-50%':'-100%')+')'
   if(p.btn.className!==cls)p.btn.className=cls
   if(p.last!==transform){p.btn.style.transform=transform;p.last=transform}
   p.btn.hidden=false
  }
 }
 function prepare(q){
  const world=zone(),elevation=s.y
  if(scene.fog)scene.fog.density=min(.00278,scene.fog.density*.75)/(1+elevation*.0054)
  const quality=[.73,1,1.16][q]
  const reach=max(440,min(1830,(362+elevation*1.74)*quality))
  const lead=min(.48*reach,max(0,(elevation-14)*cos(s.pitch)))
  const x=s.x-sin(s.yaw)*lead,z=s.z-cos(s.yaw)*lead
  for(const tile of world.tiles){
   const distance=[reach,elevation<360?max(131,reach*.46):0,elevation<126?80:-1,elevation<131?87:-1,reach][tile.tier]
   tile.mesh.visible=distance>0&&(tile.x-x)**2+(tile.z-z)**2<(distance+tile.radius)**2
  }
  // Move the shadow camera to the ground under the point of interest.
  for(const light of scene.children)if(light.isDirectionalLight&&light.castShadow){
   const target=light.target.position
   light.position.sub(target)
   if(active)target.set(active.x,active.base,active.z)
   else target.set(round(x),max(0,world.ground(x,z)),round(z))
   light.position.add(target)
  }
 }
 const live=()=>!!s.sky&&!s.panel
 function releaseDrag(){drag=null;if(s.sky)canvas.style.cursor='grab'}
 canvas.addEventListener('pointerdown',e=>{
  if(!live())return
  canvas.focus({preventScroll:true})
  if(!directory.hidden){menu(false);return}
  drag={x:e.clientX,y:e.clientY,button:e.button,dragged:false}
  canvas.setPointerCapture?.(e.pointerId);canvas.style.cursor='grabbing'
 })
 canvas.addEventListener('pointermove',e=>{
  if(!live()||!drag)return
  const a=e.clientX-drag.x,b=e.clientY-drag.y
  if(!drag.dragged&&abs(a)+abs(b)<3)return
  drag.dragged=true;drag.x=e.clientX;drag.y=e.clientY
  flight=null;stopOrbit()
  if(drag.button===0){
   s.yaw-=a*.004;s.pitch=clamp(s.pitch-b*.0037,-1.549,-.045)
  }else{
   deselect()
   const scale=max(10,s.y)/innerHeight
   s.x-=scale*(a*cos(s.yaw)+b*sin(s.yaw));s.z-=scale*(b*cos(s.yaw)-a*sin(s.yaw))
  }
 })
 canvas.addEventListener('pointerup',e=>{
  if(live()&&drag&&!drag.dragged&&drag.button===0&&!hidden){
   ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-2*e.clientY/innerHeight},camera)
   let selected=null,range=Infinity
   for(const p of sites){
    if(!ray.ray.intersectBox(p.box,hit))continue
    const d=hit.distanceTo(camera.position)
    if(d<range){range=d;selected=p}
   }
   if(selected)choose(selected);else deselect()
  }
  releaseDrag()
 })
 addEventListener('blur',releaseDrag)
 canvas.addEventListener('pointercancel',releaseDrag)
 canvas.addEventListener('wheel',e=>{
  if(!live())return
  e.preventDefault();flight=null;stopOrbit()
  zoom=clamp(zoom-clamp(e.deltaY*(e.deltaMode?14:1),-196,196)*s.y*.00155,-585,585)
 },{passive:false})
 input.addEventListener('input',populate)
 addEventListener('keydown',e=>{
  if(!live())return
  if(e.target===input){
   e.stopImmediatePropagation()
   if(e.isComposing)return
   if(e.code==='Escape'){e.preventDefault();menu(false)}
   if(e.code==='Enter'){e.preventDefault();el('.sky-list section button')?.click()}
   return
  }
  if(e.repeat)return
  if(e.code==='Escape'&&(hidden||active||!directory.hidden)){
   e.stopImmediatePropagation()
   if(hidden)clean()
   else if(!directory.hidden)menu(false)
   else{flight=null;deselect()}
  }
  if(e.code==='KeyB')tags()
  if(e.code==='KeyC')clean()
  if(e.code==='Home')overview()
 },true)
 layer.addEventListener('click',e=>{
  e.stopPropagation()
  const btn=e.target.closest('button')
  if(!btn||!live())return
  btn.blur()
  if(btn.dataset.site!==undefined){choose(sites[+btn.dataset.site]);return}
  switch(btn.dataset.sky){
   case 'search':case 'list':menu(directory.hidden);break
   case 'filter':
    filter.setAttribute('aria-pressed',String(filter.getAttribute('aria-pressed')!=='true'));populate();break
   case 'dismiss':menu(false);break
   case 'close':flight=null;deselect();break
   case 'home':overview();break
   case 'pins':tags();break
   case 'walk':land();break
   case 'room':
    if(active?.room){land();command('interact')}
    break
   case 'orbit':
    if(cruise)stopOrbit()
    else if(active){
     const {x,z,y}=flight?.goal||s,dx=x-active.x,dz=z-active.z
     cruise={yaw:atan2(dx,dz),r:hypot(dx,dz),y}
     orbit.setAttribute('aria-pressed','true');orbit.querySelector('span').textContent='暂停'
    }
    break
  }
 })
 return {start,cancel,land,update,prepare,overview,landing,choose,get sites(){return sites},get selected(){return active}}
}
