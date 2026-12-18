import * as T from 'three'

// A small bounded pool of cosmetic particles. Nothing here modifies a hit object.
const V=()=>new T.Vector3(),rnd=Math.random,rand=(a,b)=>a+(b-a)*rnd()
const styles={
 stone:[0xe1ccae,0xffc46e],concrete:[0xcac5b5,0xffcc82],asphalt:[0x998f82,0xffb465],
 brick:[0xc6885b,0xf6aa75],soil:[0xa38665,0xd6aa75],wood:[0xb88554,0xffdb91],
 metal:[0xadb8bc,0xffb34b],glass:[0xb8eaff,0xe6ffff],ceramic:[0xf7ecdf,0xffc67f],
 water:[0xc1edff,0xe7ffff],grass:[0x849654,0xc7c778],plant:[0x488656,0xb2d272],
 plastic:[0xcdc3b8,0xfaecbd],fabric:[0xab9b85,0xe0dfcd],paper:[0xe0d8bd,0xfff3df],
 light:[0xf6f6cd,0xffffcc],rubber:[0x71757c,0xabacb0],paint:[0xdcdbca,0xffecb0],
 target:[0xa6ffe5,0xffce68]
}
const colors=new Map()
const tint=c=>{ if(!colors.has(c))colors.set(c,new T.Color(c)); return colors.get(c) }
const vertexShader=`
attribute vec4 shade;
attribute vec2 detail;
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 rgba=shade; coord=uv; info=detail;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 if(detail.x>3.5&&detail.x<4.5) gl_Position.z=mix(-gl_Position.w,gl_Position.z,.088);
}`
const fragmentShader=`
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 vec2 p=coord;
 float d=length(p),phase=info.y;
 vec3 col=rgba.rgb;
 float a=rgba.a;
 if(info.x>.5&&info.x<1.5){
   float cloud=sin(7.*p.x+phase)*sin(5.*p.y-phase)+.5*cos(15.*p.x-8.*p.y+phase);
   a*=1.-smoothstep(.03,1.,d+.095*cloud);
 }else if(info.x>1.5&&info.x<2.5){
   a*=1.-smoothstep(.016,.127,abs(d-.8));
 }else if(info.x>2.5&&info.x<3.5){
   a*=smoothstep(-1.,-.7,p.x)*(1.-smoothstep(.25,1.,p.x))*(1.-smoothstep(.15,1.,abs(p.y)));
 }else if(info.x>=3.5){
   float ang=atan(p.y,p.x)+phase;
   float spikes=pow(max(0.,cos(5.*ang)),10.)*.33+pow(max(0.,sin(9.*ang+1.2)),7.)*.17;
   float core=1.-smoothstep(.09,.38+spikes,d);
   col=mix(vec3(1.,.18,.025),vec3(1.,.87,.45),core);
   a*=min(1.,.75*core+.47*(1.-smoothstep(.25+spikes,.9,d)));
 }else{
   a*=1.-smoothstep(.45,.95,d);
 }
 if(a<.009)discard;
 gl_FragColor=vec4(col,a);
 #include <colorspace_fragment>
}`
function sheets(scene){
 const max=340,g=new T.BufferGeometry(),idx=[],tex=[]
 function buffer(name,size){
  let a=new T.BufferAttribute(new Float32Array(max*4*size),size).setUsage(T.DynamicDrawUsage)
  g.setAttribute(name,a);return a
 }
 const pos=buffer('position',3),col=buffer('shade',4),kind=buffer('detail',2)
 for(let i=0;i<max*4;i+=4){
  idx.push(i,i+1,i+2,i,i+2,i+3);tex.push(-1,-1,1,-1,1,1,-1,1)
 }
 g.setIndex(idx);g.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
 let mat=new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,transparent:true,depthWrite:false,toneMapped:false})
 mat.forceSinglePass=true
 const draw=new T.Mesh(g,mat)
 draw.name='短时光效 · 尘、火光、波纹';draw.frustumCulled=false;draw.renderOrder=43;draw.visible=false
 scene.add(draw)
 let count=0
 function add(p,U,V,w,h,color,alpha,type,phase=0){
  if(count>=max||alpha<.006)return
  const c=tint(color)
  for(let j=0;j<4;j++){
   const i=count*4+j,x=(j===0||j===3)?-w:w,y=j<2?-h:h
   pos.setXYZ(i,p.x+x*U.x+y*V.x,p.y+x*U.y+y*V.y,p.z+x*U.z+y*V.z)
   col.setXYZW(i,c.r,c.g,c.b,alpha);kind.setXY(i,type,phase)
  }
  count++
 }
 function submit(show){
  draw.visible=count>0&&show
  if(draw.visible){
   g.setDrawRange(0,count*6)
   for(const a of [pos,col,kind]){
    a.clearUpdateRanges();a.addUpdateRange(0,count*4*a.itemSize);a.needsUpdate=true
   }
  }
  count=0
 }
 return {add,submit}
}
export function makeShotFX(s,{scene,camera,hands,hero}){
 if(!scene||!camera)return {emit(){},frame(){},clear(){}}
 const sheetsFX=sheets(scene)
 const light=new T.PointLight(0xffb363,0,3.2,1.5)
 light.name='训练器 · 暖色脉冲';scene.add(light)
 const metal=new T.MeshStandardMaterial({color:0xebae55,emissive:0x503309,metalness:.41,roughness:.3})
 // Profile includes the rim, recessed base and the dark hollow lip in one draw.
 const casing=new T.LatheGeometry([[0,-.0205],[.0079,-.0205],[.0081,-.0192],[.0066,-.0187],[.0066,-.0175],
   [.0078,-.0167],[.0073,.0125],[.0058,.0159],[.0058,.0205],[.0048,.0205],[.0048,.0125],[0,.01]]
  .map(([x,y])=>new T.Vector2(x,y)),12)
 const shells=new T.InstancedMesh(casing,metal,16)
 shells.name='回收壳';shells.count=0;shells.frustumCulled=false;shells.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(shells)
 const pool=Array.from({length:260},()=>({pos:V(),vel:V(),dir:V(),age:1,life:0}))
 const up=V().set(0,1,0),right=V(),top=V(),fwd=V(),muzzle=V(),eject=V(),point=V(),normal=V(),helper=V(),xAxis=V(),yAxis=V(),u=V(),v=V()
 const dummy=new T.Object3D()
 let cursor=0,pending,age=1,seed=0,gun=0,view=false,contact=V(),traced=false
 function particle(kind,at,color,life,size,gravity=0){
  const o=pool[cursor++%pool.length]
  o.pos.copy(at);o.dir.copy(up);o.vel.set(0,0,0)
  Object.assign(o,{kind,age:0,life,size,color,gravity,turn:rand(-9,9),alpha:1,floor:s.y+.012,bounced:false})
  return o
 }
 function impact(hit){
  const type=hit.type||'concrete',[dust,accent]=styles[type]||styles.concrete
  const water=type==='water',soft=/plant|grass|fabric|paper|soil|rubber/.test(type),spark=/metal|glass|light|ceramic|target/.test(type)
  if(hit.normal?.isVector3)normal.copy(hit.normal).normalize()
  else normal.copy(fwd).negate()
  if(normal.dot(fwd)>0)normal.negate()
  if(water)normal.copy(up)
  const k=T.MathUtils.clamp((hit.distance||1)*.038+.73,.47,2.8)
  point.copy(hit.point).addScaledVector(normal,.018*k)
  const n=s.quality==='流畅'||s.quality===0?8:spark?21:14
  for(let i=0;i<n;i++){
   const p=particle(!soft&&(spark||i<4)?3:0,point,i%3===0?dust:accent,rand(.15,.41),rand(.014,.039)*k,water?10:6.5)
   p.vel.set(rand(-1,1),rand(-1,1),rand(-1,1)).normalize()
   p.vel.addScaledVector(normal,Math.abs(normal.dot(p.vel))*1.25+.33).multiplyScalar(rand(.54,spark?3.68:2.26)*k)
   if(water)p.vel.y=rand(.74,2.79)
   p.alpha=soft?.84:1
  }
  for(let i=0;i<(water?2:4);i++){
   let p=particle(1,point,dust,rand(.28,.68),rand(.14,.28)*k)
   p.vel.copy(normal).multiplyScalar(rand(.25,.73));p.vel.y+=.23;p.vel.x+=rand(-.26,.26)
   p.alpha=spark?.22:.4
  }
  const ring=particle(2,point,water?accent:dust,water?.68:.21,k*(water?.57:.196))
  ring.dir.copy(normal);ring.alpha=water?.77:.54
 }
 function emit(n,hit){
  pending={n,hit:hit?.point?.isVector3&&Number.isFinite(hit.point.x)?{type:hit.type,point:hit.point.clone(),normal:hit.normal?.clone?.(),distance:hit.distance}:null}
 }
 function origin(){
  let held=view?hands:hero
  if(!held?.userData.shotPose?.(muzzle,eject)){
   muzzle.copy(camera.position).addScaledVector(fwd,.7).addScaledVector(top,-.13).addScaledVector(right,.19)
   eject.copy(muzzle).addScaledVector(fwd,-.24)
  }
 }
 function start(){
  const {n,hit}=pending;pending=null
  gun=n;age=0;view=!!s.first;seed=rnd()*6
  origin()
  traced=!!hit
  if(hit){contact.copy(hit.point);impact(hit)}
  for(let j=0;j<3;j++){
   const p=particle(1,muzzle,0xc5c7c4,rand(.22,.48),rand(.074,.12))
   p.vel.copy(fwd).multiplyScalar(rand(.26,.75)).addScaledVector(right,rand(-.13,.18))
   p.vel.y+=rand(.17,.54);p.alpha=.19
  }
  const shell=particle(5,eject,0xffffff,1.01,1,8.9)
  shell.vel.copy(right).multiplyScalar(rand(.73,1.21)).addScaledVector(fwd,rand(.44,.84))
  shell.vel.y+=rand(1.04,1.49)
 }
 function clear(){
  for(const p of pool)p.life=0
  pending=null;age=1;light.intensity=0;shells.count=0;sheetsFX.submit(false)
 }
 function frame(dt,photo=false){
  camera.getWorldDirection(fwd)
  right.setFromMatrixColumn(camera.matrixWorld,0);top.setFromMatrixColumn(camera.matrixWorld,1)
  if(pending)start()
  shells.count=0
  for(let i=0;i<pool.length;i++){
   const p=pool[(cursor+i)%pool.length]
   if(p.age>=p.life)continue
   const t=p.age/p.life,fade=1-t,alpha=p.alpha*fade*fade
   let size=p.size
   if(p.kind===5){
    if(shells.count<16){
     dummy.position.copy(p.pos);dummy.scale.setScalar(Math.min(1,fade*4))
     const z=p.bounced?Math.PI/2:p.age*17+p.turn
     dummy.rotation.set(p.bounced?0:p.age*23,p.turn+p.age*8,z)
     dummy.updateMatrix();shells.setMatrixAt(shells.count++,dummy.matrix)
    }
   }else if(p.kind===3){
    u.copy(p.vel).normalize();v.crossVectors(u,fwd).normalize()
    sheetsFX.add(p.pos,u,v,size*3,size*.38,p.color,fade,3)
   }else if(p.kind===2){
    xAxis.crossVectors(p.dir,Math.abs(p.dir.y)>.89?right:up).normalize()
    yAxis.crossVectors(p.dir,xAxis).normalize();size*=.18+t
    sheetsFX.add(p.pos,xAxis,yAxis,size,size,p.color,alpha,2)
   }else{
    size*=p.kind===1?.25+1.48*t:1-.5*t
    sheetsFX.add(p.pos,right,top,size,size,p.color,alpha,p.kind,p.turn+t*1.8)
   }
   p.vel.y-=dt*p.gravity
   p.pos.addScaledVector(p.vel,dt);p.age+=dt
   if(p.kind===5&&p.pos.y<p.floor){
    p.pos.y=p.floor;p.vel.multiplyScalar(.54);p.vel.y=p.bounced?0:-p.vel.y*.46;p.bounced=true
   }
  }
  if(shells.count)shells.instanceMatrix.needsUpdate=true
  shells.visible=!photo&&shells.count>0
  light.intensity=0
  if(age<.094&&view===!!s.first&&gun===s.item&&!photo){
   origin()
   const decay=1-age/.094,alpha=decay*decay
   let radius=(gun===2?.166:.103)*(.86+.07*Math.sin(seed))*(1-.35*s.aim)
   light.position.copy(muzzle).addScaledVector(fwd,.106).addScaledVector(top,.048)
   light.intensity=alpha*(s.room?.64:.86)
   if(traced&&age<.064&&contact.distanceToSquared(muzzle)>.58){
    u.subVectors(contact,muzzle);const len=Math.min(u.length(),32);u.normalize()
    v.subVectors(camera.position,muzzle).cross(u).normalize()
    helper.copy(muzzle).addScaledVector(u,len*.5)
    sheetsFX.add(helper,u,v,len*.5,.0075,0xffd889,.54*alpha,3)
   }
   sheetsFX.add(muzzle,right,top,radius,radius,0xffc673,Math.min(1,decay*1.2),view?4:5,seed+age*22)
  }
  age+=dt
  sheetsFX.submit(!photo)
 }
 return {emit,frame,clear}
}
