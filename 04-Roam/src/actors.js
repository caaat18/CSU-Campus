/*
 * Procedural campus wardrobe, scooters and first-person props.
 * Three coordinates, meters, -Z forward. Every model is built offline in memory.
 * Each body uses a single indexed surface with per-vertex finish and a 16-joint rig.
 */
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const PI=Math.PI, X=PI*.5, TAU=PI*2, sin=Math.sin, cos=Math.cos, clamp=T.MathUtils.clamp
const mix=(a,b,t)=>a+(b-a)*t
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const H=0x1a2633, DARK=0x0f1922, RUBBER=0x18202b, TEAL=0x38cebb, RED=0xf86339, IVORY=0xede9dc
// matte fabric, burnished alloy, lacquer, rubber, glass, labels, lamps
const cloth=[.83,.02,0], alloy=[.3,.49,.008], satin=[.28,.2,.012], soft=[.75,.06,.008], lens=[.13,.34,.03], ink=[.47,.06,.10], led=[.21,.06,1.22], lamp=[.19,.08,2.6]
const Y=V(0,1,0), down=V(0,-1,0)
const palette=new Map()
function col(c){
 if(typeof c!='number')return c
 if(!palette.has(c))palette.set(c,new T.Color(c))
 return palette.get(c)
}
const tone=(c,s)=>col(c).clone().multiplyScalar(s)
function material(fp=false){
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0})
 m.name=fp?'前景道具 · 拉丝与漆面':'行旅 · 校园装备'
 m.customProgramCacheKey=()=>fp?'roam_foreground_v2':'roam_outfit_v2'
 m.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec3 finish; varying vec3 finishV;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV = finish;')
  if(fp){
   shader.uniforms.propFit=viewScale
   shader.vertexShader='uniform float propFit; varying vec3 propCoord;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    propCoord = position;
    gl_Position.xy*=propFit;
    gl_Position.z=mix(-gl_Position.w,gl_Position.z,.12);`)
   shader.fragmentShader='varying vec3 propCoord;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    if (abs(finishV.y-.183)<.001) {
      float d=propCoord.y+sin(19.*propCoord.z+propCoord.x*9.)*.0018+propCoord.x*.135;
      float t=d*1575.+1.27*sin(35.*propCoord.z)+sin(d*3227.);
      float contrast=1.-smoothstep(.7,3.,fwidth(d)*1575.);
      diffuseColor.rgb*=.91+.08*sin(d*290.)+contrast*(.075*sin(t)+.061*cos(.7*t));
    }`).replace('#include <opaque_fragment>',`
    vec3 rayV=normalize(vViewPosition);
    vec3 skyV=reflect(-rayV,normal);
    float edge=pow(clamp(1.-dot(rayV,normal),0.,1.),3.);
    float polish=(1.-finishV.x)*(1.-finishV.x);
    float glow=smoothstep(.02,.62,skyV.y)*.029+.105*pow(max(0.,dot(skyV,vec3(-.81,.48,.335))),16.);
    outgoingLight+=vec3(.53,.78,1.)*(polish*glow+edge*(.022+.105*polish));
    outgoingLight+=diffuseColor.rgb*.058;
    #include <opaque_fragment>`)
  }
  shader.fragmentShader='varying vec3 finishV;\n'+shader.fragmentShader
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=finishV.x;')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=finishV.y; totalEmissiveRadiance+=diffuseColor.rgb*finishV.z;')
 }
 return m
}
const viewScale={value:1}
const wardrobe=material(), nearFinish=material(true)
const baseShapes=new Map(), baked=new Map()
function shared(key,f){if(!baseShapes.has(key))baseShapes.set(key,f());return baseShapes.get(key)}
const box=shared('box',()=>new T.BoxGeometry(1,1,1))
const axisX=[X,0,0],axisZ=[0,0,X]
const zero=[0,0,0],unit=[1,1,1]
class Batch {
 constructor(){
  this.xyz=[];this.rgb=[];this.nrm=[];this.idx=[];this.fin=[];this.rig=[]
  this.org=V(); this.joint=-1
 }
 anchor(bones,bone){
  this.joint=bones.indexOf(bone)
  bone.updateWorldMatrix(true,false)
  this.org.setFromMatrixPosition(bone.matrixWorld)
 }
 point(x,y,z,nx,ny,nz,c,f){
  this.xyz.push(x+this.org.x,y+this.org.y,z+this.org.z); this.nrm.push(nx,ny,nz)
  c=col(c); this.rgb.push(c.r,c.g,c.b); this.fin.push(f[0],f[1],f[2])
  if(this.joint>=0)this.rig.push(this.joint,0,0,0)
 }
 add(g,p,s,c,f=cloth,r=zero){
  let q=r.isQuaternion?r:new T.Quaternion().setFromEuler(new T.Euler(...r)),a=g.attributes.position,b=g.attributes.normal
  let v=V(),n=V(),base=this.xyz.length/3
  for(let i=0;i<a.count;i++){
   v.set(a.getX(i)*s[0],a.getY(i)*s[1],a.getZ(i)*s[2]).applyQuaternion(q)
   n.set(b.getX(i)/s[0],b.getY(i)/s[1],b.getZ(i)/s[2]).normalize().applyQuaternion(q)
   this.point(p[0]+v.x,p[1]+v.y,p[2]+v.z,n.x,n.y,n.z,c,f)
  }
  if(g.index){for(let i of g.index.array)this.idx.push(i+base)}
  else for(let i=0;i<a.count;i++)this.idx.push(i+base)
 }
 box(p,s,c,f=cloth,r=zero,d=0){
  if(d>0){
   let g=shared('box'+[s,d].join(','),()=>new RoundedBoxGeometry(...s,1,d))
   this.add(g,p,unit,c,f,r)
  }else this.add(box,p,s,c,f,r)
 }
 ball(p,s,c,f=cloth,r=zero,n=8){
  const g=shared('sphere'+n,()=>new T.SphereGeometry(1,n,Math.max(4,Math.round(n*.56))))
  this.add(g,p,s,c,f,r)
 }
 cyl(p,rad,h,c,f=cloth,r=zero,n=14,ratio=1){
  const g=shared('cyl'+n+'-'+ratio,()=>new T.CylinderGeometry(ratio,1,1,n))
  this.add(g,p,[rad,h,rad],c,f,r)
 }
 ring(p,rad,width,c,f=alloy,r=zero,n=24,k=6,arc=TAU){
  const g=shared('ring'+[rad,width,n,k,arc].join(','),()=>new T.TorusGeometry(rad,width,k,n,arc))
  this.add(g,p,unit,c,f,r)
 }
 rod(a,b,r,c,f=cloth,n=8,ratio=1){
  const d=V(...b).sub(V(...a)),len=d.length()
  if(len<1e-6)return
  const v=d.multiplyScalar(.5).add(V(...a))
  this.cyl(v.toArray(),r,len,c,f,new T.Quaternion().setFromUnitVectors(Y,d.sub(V(...a)).normalize()),n,ratio)
 }
 line(points,r,c,f=cloth,n=6){
  for(let i=1;i<points.length;i++)this.rod(points[i-1],points[i],r,c,f,n)
 }
 // Tapered surface, smooth normals. Each ring is [height, radius X, radius Z, center Z, value, center X].
 loft(rows,c,f=cloth,N=12){
  let start=this.xyz.length/3
  for(let j=0;j<rows.length;j++){
   const row=rows[j],prev=rows[Math.max(j-1,0)],next=rows[Math.min(j+1,rows.length-1)]
   for(let i=0;i<N;i++){
    let a=i*TAU/N, sx=sin(a),sz=cos(a)
    let norm=V(sx/row[1],0,sz/row[2])
    norm.y=-(norm.x*((next[1]-prev[1])*sx+(next[5]||0)-(prev[5]||0))+norm.z*((next[2]-prev[2])*sz+(next[3]||0)-(prev[3]||0)))/Math.max(.0001,next[0]-prev[0])
    norm.normalize()
    this.point((row[5]||0)+row[1]*sx,row[0],(row[3]||0)+row[2]*sz,norm.x,norm.y,norm.z,tone(c,row[4]??1),f)
    if(j>0){
     let l=start+(j-1)*N+i,h=start+(j-1)*N+(i+1)%N
     this.idx.push(l,h,l+N,h,h+N,l+N)
    }
   }
  }
  let last=start+(rows.length-1)*N
  for(let i=1;i<N-1;i++)this.idx.push(start,start+i+1,start+i,last,last+i,last+i+1)
 }
 bake(){
  const g=new T.BufferGeometry()
  for(let [name,data] of [['position',this.xyz],['normal',this.nrm],['color',this.rgb],['finish',this.fin]])g.setAttribute(name,new T.Float32BufferAttribute(data,3))
  g.setIndex(this.idx)
  if(this.rig.length){
   const weights=new Float32Array(this.rig.length)
   for(let i=0;i<weights.length;i+=4)weights[i]=1
   g.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.rig,4))
   g.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
  }
  g.computeBoundingSphere()
  return g
 }
}
function surface(key,build){
 if(!baked.has(key)){
  let b=new Batch();build(b);baked.set(key,b.bake())
 }
 return baked.get(key)
}
function part(key,build,fp=false){
 const m=new T.Mesh(surface(key,build),fp?nearFinish:wardrobe)
 m.castShadow=m.receiveShadow=!fp
 if(fp){m.renderOrder=39; m.frustumCulled=false}
 m.name=key;return m
}
function attach(parent,o,x=0,y=0,z=0){o.position.set(x,y,z);parent.add(o);return o}
function group(name){const g=new T.Group();g.name=name;return g}

// Clothes, shoes, skin and hair vary independently of walk cadence and stature.
const sets=[
 [0x185963,0x182b3b,0x172536,TEAL,0x26394b],
 [0xe6d8b9,0x274265,0x271f30,0xe76e54,0x985747],
 [0x86273f,0x202638,0x2c2220,0xf3db9c,0x364057],
 [0x27375e,0x555045,0x281e2c,0xd1ecef,0x34313a],
 [0x9dc1c9,0x303b51,0x382634,0xf8f4db,0x355467],
 [0x738553,0x202939,0x2b212c,0xe6c360,0x1e2c2a],
 [0xe0a580,0x39394a,0x513326,0x9a3c39,0xebddc6],
 [0xf0eeeb,0x3d5272,0x201d28,0x337587,0x304059],
 [0x31455c,0xbb956f,0x322831,0xd67261,0x835739],
 [0x46655c,0x313340,0x483531,0x8bdac4,0x192b2d],
 [0xbbc2d4,0x32495b,0x242434,0x315080,0x995f3e],
 [0xd98d37,0x1c3648,0x211923,0x3a6178,0x29313b],
 [0x314896,0x333645,0x39232a,0xf7d6ac,0x273246]
]
function outfit(s){
 const [top,pants,hair,trim,bag]=sets[s]
 const skin=[0xedb690,0xe7aa83,0xd28d65,0xefba97,0xf1c4a6][s%5], woman=[1,3,4,6,9,11].includes(s)
 return {top,pants,hair,trim,bag,skin,s,woman,cap:s%5===0,pack:s%4!==2,hood:s%4===1}
}
function face(g,o){
 const {skin,hair,s,cap,trim,woman}=o
 g.loft([[-.005,.043,.044,-.023,.71],[.019,.079,.078,-.021,.92],[.092,.106,.098,-.016],[.151,.105,.109,-.009],[.208,.072,.08],[.218,.025,.027]],skin,soft,14)
 const eye=tone(hair,.6)
 for(let a of [-1,1]){
  g.ball([a*.102,.088,-.002],[.015,.025,.017],skin,cloth,zero,6)
  g.ball([a*.042,.103,-.105],[.014,.018,.006],eye,soft,[0,-a*.4,0],8)
  g.ball([a*.04,.109,-.112],[.004,.004,.002],IVORY,ink,zero,5)
  g.rod([a*.024,.134,-.115],[a*.061,.134,-.097],.0045,hair,cloth,5,.75)
  if(woman)g.ball([a*.055,.076,-.099],[.021,.008,.004],0xe99783,cloth,[0,-a*.5,0],6)
  if(s%4===3)g.ring([a*.044,.099,-.118],.035,.0036,H,satin,[0,-a*.14,0],12,4)
 }
 if(s%4===3)g.box([0,.101,-.12],[.023,.005,.006],H,alloy)
 g.ball([0,.08,-.111],[.012,.014,.012],tone(skin,.87),cloth,zero,6)
 for(let a of [-1,1])g.rod([0,.047,-.109],[a*.023,.05,-.106],.0034,0x8b4842,cloth,5,.7)
 g.ball([0,.16,.011],[.116,.094,.123],hair,cloth,zero,12)
 g.ball([0,.103,.06],[.107,.095,.075],hair,cloth,zero,10)
 for(let i=-1;i<2;i++){
  g.ball([.059*i,.184-i*.013,-.089],[.065,.047,.044],tone(hair,1+i*.12),cloth,[.11,-i*.44,-.31],8)
 }
 if(woman && s%3!==1){
  g.loft([[-.073,.104,.074,.07,.58],[-.059,.124,.08,.06],[.06,.127,.109,.035],[.166,.112,.1,.028]],hair,cloth,10)
 }else if(woman){
  g.ball([0,.201,.125],[.074,.068,.06],hair,cloth,zero,10)
  g.ball([0,.104,.15],[.046,.121,.048],tone(hair,.94),cloth,[-.24,0,-.22])
  g.ball([0,.184,.143],[.056,.025,.04],trim,cloth)
 }
 for(let a of [-1,1])g.ball([.098*a,.14,-.023],[.02,woman?.091:.058,.067],tone(hair,.86),cloth,[0,a*.17,0],8)
 if(cap){
  g.loft([[.159,.126,.126,.004,.72],[.176,.132,.14,.0],[.216,.12,.128],[.25,.082,.081],[.264,.025,.029]],o.bag,cloth)
  g.ball([0,.168,-.12],[.12,.012,.091],o.bag,cloth,[-.1,0,0],12)
  g.ball([0,.266,0],[.012,.01,.012],trim,satin)
  g.box([0,.206,-.136],[.035,.029,.006],trim,ink,[-.27,0,.78])
 }
}
function shirt(g,o,bones,packBone){
 const {s,skin,hair,top,pants,trim,bag,woman,pack,hood}=o
 g.ball([0,.545,0],[.066,.099,.069],tone(skin,.82),soft)
 g.loft([[-.012,.181,.117,0,.58],[.043,.192,.13],[.083,.187,.119],[.179,woman?.148:.166,.101,0,.88],[.343,.187,.125,-.009],[.443,.215,.116],[.486,.204,.101],[.52,.124,.084],[.532,.075,.071]],top)
 g.loft([[-.01,.193,.124,0,.74],[.037,.197,.132,0,.72]],top,cloth)
 g.cyl([0,.515,0],.107,.044,tone(top,.62),cloth,zero,14,.9)
 g.cyl([0,.541,0],.084,.013,trim,cloth,zero,14)
 if(hood){
  g.ball([0,.493,.08],[.189,.084,.119],tone(top,.78),cloth)
  for(let a of [-1,1]){
   g.line([[a*.03,.524,-.09],[a*.032,.459,-.125],[a*.046,.334,-.135]],.0055,IVORY,cloth,5)
   g.cyl([a*.046,.33,-.135],.0068,.022,trim,satin,zero,6)
  }
 }else{
  g.line([[0,.037,-.124],[0,.179,-.106],[0,.343,-.137],[0,.45,-.121],[0,.529,-.1]],.0046,tone(top,.48),soft,5)
  g.box([0,.395,-.137],[.008,.034,.007],trim,satin)
  if(s%3===2)g.box([0,.353,-.131],[.22,.051,.009],trim,cloth)
 }
 g.box([.075,.39,-.123],[.037,.037,.006],trim,cloth,[0,-.27,.785])
 if(!pack)return
 g.anchor(bones,packBone)
 g.box([0,.264,.147],[.286,.409,.14],bag,cloth,zero,.042)
 g.box([0,.215,.219],[.245,.235,.075],tone(bag,1.32),soft,zero,.025)
 g.box([0,.289,.26],[.203,.01,.009],tone(bag,.48),soft)
 g.box([.071,.28,.267],[.009,.032,.008],trim,satin,[0,0,-.14])
 g.box([0,.382,.22],[.07,.04,.008],trim,cloth,zero,.004)
 g.box([-.016,.382,.225],[.016,.016,.004],bag,cloth,[0,0,.785])
 for(let j=0;j<3;j++)g.box([.011,.371+j*.009,.225],[.027,.004,.004],bag,cloth)
 g.box([0,.19,.259],[.219,.017,.008],tone(bag,.64),soft)
 if(s===0){
  for(let a of [-1,1]){
   g.box([a*.081,.19,.265],[.034,.009,.005],TEAL,ink)
   g.rod([a*.121,.121,.238],[a*.121,.314,.238],.003,0x536879,soft)
  }
  g.box([-.076,.239,.261],[.044,.029,.007],0xd88754,soft,[0,0,.131],.003)
  g.box([-.076,.239,.266],[.032,.005,.004],IVORY,ink,[0,0,.131])
 }
 for(let a of [-1,1]){
  g.line([[a*.087,.423,.16],[a*.12,.515,.05],[a*.12,.505,-.063],[a*.125,.367,-.105],[a*.157,.157,-.059],[a*.139,.094,.116]],.022,tone(bag,.91),cloth,6)
  g.box([a*.14,.252,-.085],[.047,.035,.042],trim,soft,[.16,-a*.3,a*.12])
 }
}
function limbs(g,o,d){
 const {skin,pants,trim,top,s}=o
 const sleeve=s===0?0xeddfcc:top
 const at=b=>g.anchor(d.bones,b)
 at(d.leg)
 g.loft([[-.45,.054,.06,0,.7],[-.423,.072,.075],[-.274,.075,.08],[.031,.095,.109],[.064,.062,.061,0,.74]],pants,cloth,9)
 at(d.calf)
 g.loft([[-.37,.046,.052,0,.76],[-.329,.054,.057],[-.192,.069,.074,.01],[-.025,.068,.072],[.03,.063,.063,0,.88]],pants,cloth,9)
 g.cyl([0,-.379,0],.045,.093,IVORY,cloth,zero,8)
 g.cyl([0,-.368,0],.047,.012,trim,cloth,zero,8)
 if(s%3===0){
  g.rod([d.a*.065,-.056,0],[d.a*.055,-.318,0],.008,tone(pants,2.1),cloth,5)
  g.rod([d.a*.064,-.039,.023],[d.a*.055,-.322,.02],.008,tone(pants,2.1),cloth,5)
 }
 at(d.foot)
 g.loft([[-.082,.056,.126,-.052,.81],[-.072,.061,.133,-.054],[-.053,.061,.136,-.054]],IVORY,soft,10)
 g.loft([[-.052,.06,.135,-.055,.79],[-.016,.056,.116,-.047],[.018,.049,.062,0],[.029,.046,.055,0,.76]],s%2===0?tone(pants,1.4):IVORY,cloth,10)
 g.rod([d.a*.054,-.043,-.074],[d.a*.051,-.013,-.022],.009,trim,cloth,6)
 g.rod([-.033,.003,-.09],[.033,.003,-.09],.007,IVORY,cloth,5)
 at(d.arm)
 g.loft([[-.319,.052,.052,0,.8],[-.276,.067,.066],[-.075,.077,.076],[.009,.074,.07],[.05,.05,.052],[.068,.019,.025]],sleeve,cloth,9)
 g.cyl([0,-.132,0],.078,.047,trim,cloth,zero,9)
 if(s===0)g.cyl([0,-.17,0],.077,.018,top,cloth,zero,9)
 at(d.fore)
 g.loft([[-.267,.048,.046,0,.84],[-.22,.058,.057],[-.165,.061,.061],[-.024,.064,.064],[.02,.053,.052]],sleeve,cloth,9)
 g.cyl([0,-.249,0],.056,.042,tone(top,.74),cloth,zero,9)
 at(d.hand)
 g.ball([0,-.045,0],[.038,.076,.041],s===0?RUBBER:skin,soft,zero,8)
 g.ball([-d.a*.02,-.04,-.032],[.021,.039,.018],s===0?H:skin,soft,[-.21,0,0],6)
}

// Two-link inverse kinematics, using an explicit bend direction at knees and elbows.
const reach=V(),bend=V(),mid=V(),lower=V(),counter=new T.Quaternion(),invBody=new T.Quaternion(),target=V()
function solve(start,joint,tip,goal,pole,L,M){
 reach.copy(goal).sub(start.position)
 const r=clamp(reach.length(),Math.abs(L-M)+.001,L+M-.0001)
 reach.normalize()
 bend.copy(pole).addScaledVector(reach,-pole.dot(reach)).normalize()
 const along=(L*L+r*r-M*M)/(2*r)
 mid.copy(reach).multiplyScalar(along).addScaledVector(bend,Math.sqrt(Math.max(0,L*L-along*along)))
 lower.copy(reach).multiplyScalar(r).sub(mid).normalize()
 start.quaternion.setFromUnitVectors(down,mid.normalize())
 joint.quaternion.setFromUnitVectors(down,lower)
 tip.quaternion.copy(joint.quaternion).invert()
 joint.quaternion.premultiply(counter.copy(start.quaternion).invert())
}
const kPole=V(0,0,-1)
function handle(a,turn){
 const angle=-turn*.27,d=.285*a
 return [cos(angle)*d+.105*sin(angle),1.057,-.56+.105*cos(angle)-sin(angle)*d]
}
const grips={
 1:[[.111,.347,-.357],[.18,.305,-.324]],
 2:[[-.002,.427,-.519],[.156,.38,-.249]],
 3:[[.038,.399,-.492],[.105,.412,-.492]],
 4:[[-.077,.512,-.344],[.111,.515,-.34]],
 5:[[.024,.326,-.29],[.159,.339,-.275]]
}
function propPose(m,item,k,a){
 switch(item){
 case 1:m.position.set(.159,.337,-.357); m.rotation.set(-.09,-.17,.06);break
 case 2:m.position.set(.122,.43,-.343); m.rotation.set(-.13+k*.16,.39,-.06);break
 case 3:m.position.set(.084,.446,-.508); m.rotation.set(-.06+k*.24,.1,.02);break
 case 4:m.position.set(.009,.487+a*.075,-.347); m.rotation.set(-.11,0,0);break
 case 5:m.position.set(.095,.319+a*.226,-.285+a*.1); m.rotation.set(.035+a*.77,0,0); break
 }
}
const T0=.423,T1=.414,A0=.294,A1=.27
export function makeHuman(seed=0){
 const id=seed===0?0:(1+(Math.abs(Math.trunc(seed))-1)%12),o=outfit(id)
 const root=group(id===0?'行者 · 玩家':'同学 '+seed),bones=[]
 function bone(name,parent,x=0,y=0,z=0){
  let b=new T.Bone();bones.push(b);b.name=name
  if(parent)attach(parent,b,x,y,z)
  return b
 }
 let hip=bone('骨盆'),body=bone('肩背',hip),head=bone('颈',body,0,.566,-.007)
 const pack=bone('行囊',body)
 const pairs=[-1,1].map(a=>{
  let tag=a<0?'左':'右',leg=bone(tag+'髋',hip,.089*a),calf=bone(tag+'膝',leg,0,-T0),foot=bone(tag+'足',calf,0,-T1)
  let arm=bone(tag+'肩',body,.21*a,.456,0),fore=bone(tag+'肘',arm,0,-A0),hand=bone(tag+'腕',fore,0,-A1)
  return {a,leg,calf,foot,arm,fore,hand,bones,pole:V(a*.37,0,1)}
 })
 const geo=surface('student'+id,g=>{
  g.anchor(bones,hip);g.ball([0,.032,0],[.181,.103,.106],o.pants)
  g.anchor(bones,body);shirt(g,o,bones,pack)
  g.anchor(bones,head);face(g,o)
  for(let d of pairs)limbs(g,o,d)
 })
 const skin=attach(root,new T.SkinnedMesh(geo,wardrobe))
 skin.add(hip);skin.castShadow=true;skin.receiveShadow=true
 skin.bind(new T.Skeleton(bones));skin.boundingSphere=new T.Sphere(V(0,.86,0),1.24)
 const height=id===0?1:(o.woman?.949:1.004)+.026*sin(seed*31.17)
 let phase=id===0?0:seed*2.4,lastItem=0,tool=null
 const props={}
 function animate(p={}){
  const {time=0,speed=0,dt=0,turn=0,ride=false,sit=false,jump=false,chat=false,kick=0,aim=0}=p
  const item=!ride&&id===0?(p.item||0):0
  if(item!==lastItem){
   if(tool)tool.visible=false
   if(grips[item]){
    tool=props[item] ||=attach(body,heldModel(item))
    tool.visible=true
   }else tool=null
   lastItem=item
  }
  if(tool)propPose(tool,item,kick,aim)
  const scale=ride?1:height
  skin.scale.set(scale,scale,scale)
  pack.scale.setScalar(sit?.001:1)
  const t=time+seed*1.974,breathe=.005*sin(t*2.7)
  const fast=p.run?1:clamp((Math.abs(speed)-2.48)/2,0,1)
  const walking=ride||sit||jump?0:clamp(Math.abs(speed)*.84,0,1)
  const stride=.286+fast*.145
  phase=(phase+clamp(dt,0,.12)*TAU*clamp(speed/(stride*4),-2.46,2.46))%TAU
  let sway=sin(phase),beat=cos(phase*2)
  const lift=walking*(.012+.024*fast)
  const y=ride?.807:sit?.45/scale+.067:jump?.913:.903-walking*(.029+.064*fast)+beat*lift+fast*walking*.043*sway**6
  hip.position.set(walking*.022*cos(phase),y,ride?.105:0)
  body.rotation.set(ride?-.129:sit?-.02:-.032-walking*(.02+.127*fast)+breathe,ride?-.21*turn:-sway*walking*.098,ride?turn*.085:.016*walking*cos(phase))
  invBody.copy(body.quaternion).invert()
  head.rotation.set((ride?.12:.032)+(chat?.127*sin(8.9*t):breathe),ride?-.37*turn:chat?.105*sin(3*t):.147*sin(.96*t)+sway*.086*walking,.03*cos(2*t))
  for(let d of pairs){
   let a=d.a,cycle=phase+(a===1?0:PI),front=sin(cycle),rise=Math.max(0,-cos(cycle))
   if(ride)target.set(.114*a,.284,-.128).sub(hip.position)
   else if(sit)target.set(.104*a,.087,-.46).sub(hip.position)
   else if(jump)target.set(.12*a,-.61+a*.055,.185-a*.152)
   else target.set(.103*a,.083+rise*(.162+.124*fast)*walking,-.018+front*stride*walking).sub(hip.position)
   solve(d.leg,d.calf,d.foot,target,kPole,T0,T1)
   d.foot.rotation.x+=jump?-.28:ride?.035:-.26*rise*walking
   if(ride){
    target.set(...handle(a,turn)).sub(hip.position).applyQuaternion(invBody);target.y+=.045
   }else if(tool){
    target.set(...grips[item][a<0?0:1]);target.y+=item===4?aim*.075:item===5?aim*.22:0; if(item===5)target.z+=aim*.1
   }else if(sit)target.set(.138*a,.16,-.327)
   else if(jump)target.set(.513*a,.318,.216*a)
   else if(chat&&a===1)target.set(.331,.324+.066*sin(5.1*t),-.317)
   else target.set(a*(.242+.009*cos(t)), -.09+.158*fast*walking+walking*.062*front*front+breathe, -.044-front*walking*(.227+.091*fast)-walking*.148*fast)
   if(ride||tool||sit||chat)d.pole.set(a*.42,-.95,.49)
   else d.pole.set(a*.37,0,1)
   solve(d.arm,d.fore,d.hand,target,d.pole,A0,A1)
  }
 }
 root.userData.animate=animate
 root.userData.shotPose=(muzzle,eject)=>tool&&shotPose(tool,lastItem,muzzle,eject)
 root.userData.eyeHeight=height*1.583
 root.userData.dispose=()=>skin.skeleton.dispose()
 animate()
 return root
}

// Small step-through campus scooter. The steering pivot is shared with the rider's IK.
const chrome=0x9caab3, graphite=0x384652, ivory=0xe7ecde
const bikeColors=[0x269381,0xd05742,0x3a6897,0xe9c977,0xf1ece1,0x536777,0x336653]
function tire(g){
 const side=[0,X,0]
 g.ring(zero,.165,.053,0x171e26,soft,side,24,9)
 g.cyl(zero,.127,.057,graphite,satin,axisZ,24)
 for(let a of [-1,1]){
  g.ring([a*.038,0,0],.131,.009,chrome,alloy,side)
  g.ring([a*.049,0,0],.168,.004,0x384653,soft,side)
  g.cyl([a*.034,0,0],.064,.025,chrome,alloy,axisZ,16)
  g.cyl([a*.044,0,0],.026,.019,H,alloy,axisZ,12)
  for(let i=0;i<7;i++){
   let t=TAU*i/7
   g.rod([a*.028,.064*sin(t),.064*cos(t)],[a*.03,.124*sin(t+.22),.124*cos(t+.22)],.014,H,satin,6)
  }
 }
 for(let i=0;i<28;i++){
  let t=TAU*i/28
  g.box([0,.213*cos(t),.213*sin(t)],[.062,.011,.01],0x20252a,soft,[t,.11*(-1)**i,0])
 }
}
function bikeFrame(g,c){
 // Battery shell, saddle and sprung carrier
 g.loft([[.25,.098,.165,.197,.55],[.344,.125,.201,.231,.66],[.493,.153,.337,.242],[.604,.161,.355,.251],[.661,.14,.331,.247]],c,satin,20)
 g.loft([[.584,.164,.346,.258],[.613,.166,.35,.258],[.63,.163,.342,.258]],tone(c,.66),satin,18)
 g.loft([[.633,.145,.311,.227],[.671,.155,.317,.223],[.728,.144,.311,.221],[.749,.113,.272,.218]],0x252b35,soft,18)
 g.loft([[.69,.151,.318,.223],[.699,.152,.317,.223]],0x786652,soft,18)
 g.box([0,.623,.31],[.039,.057,.538],tone(DARK,.9),soft)
 g.box([0,.487,.552],[.156,.065,.18],DARK,soft,[.22,0,0],.019)
 g.box([0,.449,.68],[.175,.117,.015],0xbbd8bf,soft,[.22,0,0],.009)
 for(let a of [-1,1]){
  g.rod([a*.086,.213,.48],[a*.084,.51,.18],.032,graphite,satin)
  g.rod([a*.079,.224,.479],[a*.112,.553,.448],.019,chrome,alloy)
  g.rod([a*.096,.33,.449],[a*.111,.55,.448],.027,H,satin)
  g.cyl([a*.082,.22,.48],.029,.038,chrome,alloy,axisZ,10)
  g.box([a*.151,.544,.199],[.006,.024,.164],IVORY,satin,[-.176,0,0])
  g.box([a*.151,.529,.298],[.008,.025,.02],TEAL,ink,[-.176,0,0])
  g.line([[a*.109,.635,.416],[a*.16,.72,.469],[a*.144,.709,.626],[0,.71,.64]],.014,graphite,satin,8)
  g.box([a*.083,.46,.686],[.034,.021,.014],0xffbe2d,led)
 }
 g.box([0,.549,.612],[.17,.067,.041],0x931712,satin,zero,.017)
 g.box([0,.555,.635],[.142,.022,.008],0xeb3621,led,zero,.004)
 // Floor and front fairing
 g.box([0,.162,-.164],[.326,.077,.564],H,soft,zero,.036)
 g.box([0,.174,-.164],[.337,.039,.546],c,satin,zero,.017)
 for(let k=-4;k<=4;k++)g.box([.03*k,.201,-.181],[.012,.007,.38],graphite,soft)
 g.loft([[.156,.101,.056,-.346],[.228,.16,.086,-.356],[.389,.163,.096,-.432],[.601,.176,.104,-.533],[.72,.159,.118,-.562],[.786,.143,.088,-.556],[.803,.103,.065,-.55]],c,satin,18)
 g.box([0,.664,-.664],[.066,.072,.021],tone(c,.56),satin,[-.07,0,0],.014)
 g.box([0,.663,-.676],[.035,.035,.006],ivory,ink,[-.07,0,.785])
 for(let a of [-1,1]){
  g.rod([a*.112,.546,-.603],[a*.104,.719,-.655],.016,ivory,led,7,.61)
  g.rod([a*.137,.682,-.62],[a*.127,.726,-.62],.016,0xf79126,led)
 }
}
function steer(g,c){
 for(let a of [-1,1]){
  g.rod([a*.071,.218,0],[a*.071,.632,.021],.018,chrome,alloy)
  g.rod([a*.071,.224,0],[a*.071,.377,.013],.026,graphite,alloy)
  g.cyl([a*.072,.218,0],.025,.039,chrome,alloy,axisZ,8)
 }
 g.ball([0,.449,-.021],[.093,.043,.199],c,satin,[.1,0,0],14)
 g.rod([0,.698,0],[0,1.026,.08],.031,graphite,satin)
 g.cyl([0,.979,.016],.113,.118,H,satin,axisX,20)
 g.cyl([0,.979,-.05],.105,.03,chrome,alloy,axisX,20)
 g.cyl([0,.979,-.067],.093,.013,0xb6ecfb,lens,axisX,20)
 g.ring([0,.979,-.076],.08,.008,ivory,lamp)
 g.cyl([0,.979,-.079],.041,.009,0xfff4d8,lamp,axisX,16)
 g.box([0,1.05,.118],[.18,.083,.119],DARK,soft,[-.28,0,0],.025)
 g.box([0,1.084,.129],[.147,.021,.088],RUBBER,lens,[-.28,0,0],.01)
 for(let i=0;i<6;i++)g.box([(i-2.5)*.017,1.098,.135],[.013,.003,.025],TEAL,led,[-.28,0,0])
 for(let a of [-1,1]){
  g.line([[0,1.021,.08],[a*.171,1.057,.083],[a*.344,1.057,.112]],.016,chrome,alloy)
  g.rod([a*.214,1.057,.095],[a*.35,1.057,.113],.023,RUBBER,soft,10)
  g.box([a*.202,1.057,.092],[.041,.059,.056],H,satin,zero,.006)
  g.rod([a*.182,1.061,.069],[a*.324,1.046,.043],.007,chrome,alloy)
  g.line([[a*.18,1.077,.085],[a*.202,1.2,.051],[a*.272,1.243,.043]],.009,graphite,alloy)
  g.ball([a*.292,1.249,.043],[.069,.047,.02],tone(c,.66),satin,[0,a*.2,a*.31],10)
  g.ball([a*.292,1.25,.051],[.066,.043,.019],0x9cb6c0,lens,[0,a*.2,a*.31],10)
 }
}
export function makeBike(seed=0){
 const root=group('校园电驴 '+seed),c=bikeColors[Math.abs(Math.trunc(seed))%bikeColors.length]
 const frame=attach(root,part('电瓶车 · '+c,g=>bikeFrame(g,c)))
 const fork=attach(root,part('方向柱 · '+c,g=>steer(g,c)),0,0,-.56)
 const back=attach(root,part('电机轮',tire),0,.218,.48)
 const front=attach(fork,part('电机轮',tire),0,.218)
 root.userData.animate=({time=0,dt=0,speed=0,turn=0}={})=>{
  front.rotation.x=back.rotation.x=(back.rotation.x-speed*dt/.218)%TAU
  fork.rotation.y=-turn*.27
  frame.position.y=.004*sin(time*18)*Math.min(1,Math.abs(speed)*.16)
 }
 return root
}

// Stylised training props. No mesh imports, photographs or online assets are required.
const gun=0x222d38, blued=0x34414c, pale=0x81939f, wood=0xb76236, ebony=0x101823,tangerine=0xfc7f35
function stud(g,p,a,r=.0043){
 g.cyl(p,r,.0027,pale,alloy,axisZ,8)
 g.cyl([p[0]+a*.0016,p[1],p[2]],r*.47,.0013,ebony,soft,axisZ,6)
}
function grain(g,center,size,base,rx=0){
 g.box(center,size,base,[.405,.183,.08],[rx,0,0],Math.min(size[0],size[1])*.24)
 const [x,y,z]=center,[w,h,l]=size
 for(let i=0;i<6;i++){
  let t=(i/5-.5)*.47*h
  const len=l*(.32+.57*(sin(i*3.64)+1)*.5),off=(l-len)*.33*cos(i*8.87)
  for(let a of [-1,1]){
   g.box([x+a*(w*.5+.00008),y+t*cos(rx)-off*sin(rx),z+t*sin(rx)+off*cos(rx)],[.00037,.00072+.00038*cos(i*2.31),len],tone(base,.78+.24*sin(i*5.36)),satin,[rx+.0055*cos(i),0,0])
  }
 }
}
function rifle(g){
 g.cyl([0,.011,-.388],.011,.275,gun,alloy,axisX,20)
 g.cyl([0,.011,-.543],.015,.048,tangerine,satin,axisX,20)
 g.cyl([0,.011,-.511],.016,.02,DARK,soft,axisX,20)
 g.cyl([0,.011,-.473],.017,.033,blued,alloy,axisX,20)
 g.box([0,.03,-.471],[.019,.049,.037],gun,alloy,zero,.004)
 for(let a of [-1,1]){
  g.rod([a*.007,.047,-.47],[a*.015,.071,-.47],.005,ebony,alloy,9)
  g.rod([a*.015,.07,-.47],[a*.012,.084,-.47],.0048,ebony,alloy,9)
 }
 g.cyl([0,.063,-.47],.0028,.024,blued,alloy,zero,9)
 g.ball([0,.076,-.47],[.0029,.0029,.003],tangerine,led)
 g.cyl([0,.035,-.304],.0097,.104,gun,alloy,axisX,18)
 g.rod([0,.017,-.367],[0,.035,-.34],.013,blued,alloy,10)
 g.box([0,.011,-.289],[.055,.066,.027],blued,alloy,zero,.008)
 grain(g,[0,-.006,-.215],[.063,.048,.159],wood)
 grain(g,[0,.028,-.209],[.057,.038,.153],tone(wood,.92))
 for(let a of [-1,1]){
  g.box([a*.0314,.01,-.219],[.004,.008,.131],ebony,soft,zero,.002)
  for(let i=0;i<4;i++)g.box([a*.0319,.014,-.26+i*.03],[.004,.012,.013],gun,satin,zero,.0019)
 }
 g.box([0,.003,-.124],[.069,.081,.029],gun,alloy,zero,.007)
 g.box([0,-.013,.012],[.062,.073,.253],gun,alloy,zero,.006)
 g.cyl([0,.022,.017],.033,.235,blued,alloy,axisX,28)
 g.box([0,.049,-.083],[.051,.021,.092],gun,alloy,zero,.004)
 g.box([0,.061,-.06],[.039,.008,.071],blued,alloy,[.096,0,0],.002)
 g.box([0,.064,-.029],[.041,.015,.013],ebony,alloy,zero,.002)
 g.box([0,.069,-.029],[.011,.009,.018],blued,soft,zero,.001)
 for(let a of [-1,1]){
  g.box([a*.014,.068,-.022],[.007,.003,.003],IVORY,ink)
  g.box([a*.032,.002,.024],[.004,.009,.208],blued,alloy,zero,.001)
  g.box([a*.033,-.015,-.049],[.003,.019,.088],ebony,alloy,zero,.001)
  g.box([a*.034,-.017,-.049],[.003,.013,.074],gun,soft,zero,.001)
  for(let [t,z] of [[-.023,-.1],[.013,-.1],[-.033,.001],[-.024,.072],[-.017,.117],[.018,.115]])stud(g,[a*.033,t,z],a)
  g.box([a*.033,-.014,.043],[.003,.006,.029],tone(pale,.54),ink)
  for(let i=0;i<8;i++)g.box([a*.033,-.022,.03+i*.0036],[.003,.003,.002],i%2?blued:pale,soft)
 }
 for(let z of [-.015,.041,.093])g.ring([0,.022,z],.032,.0026,gun,alloy,zero,20,5,PI)
 g.cyl([0,.022,.123],.034,.025,gun,alloy,axisX,20)
 g.box([0,.032,.141],[.023,.015,.018],blued,alloy,zero,.005)
 // Broad, curved sport cartridge
 let last=[0,-.037,-.059]
 for(let i=1;i<=7;i++){
  let angle=.65*i/7,mid=.65*(i-.5)/7
  const p=[0,-.037-.29*sin(angle),-.059-.29*(1-cos(angle))]
  const v=p.map((k,j)=>(k+last[j])*.5)
  g.box(v,[.047,.033,.075],gun,alloy,[mid,0,0],.003)
  for(let a of [-1,1])for(let k of [-1,0,1])g.box([a*.024,v[1]-sin(mid)*.017*k,v[2]+cos(mid)*.017*k],[.004,.031,.007],blued,alloy,[mid,0,0],.0016)
  last=p
 }
 g.box(last,[.053,.019,.081],blued,alloy,[.65,0,0],.003)
 g.box([0,-.067,.021],[.014,.043,.015],ebony,alloy,[.25,0,0],.004)
 g.line([[0,-.034,-.009],[0,-.091,-.005],[0,-.093,.056],[0,-.055,.077]],.0064,blued,alloy)
 grain(g,[0,-.104,.087],[.044,.126,.053],0x74391e,0)
 grain(g,[0,-.015,.251],[.058,.075,.245],wood,.153)
 grain(g,[0,-.041,.372],[.061,.109,.092],tone(wood,.9))
 g.box([0,-.041,.419],[.061,.112,.015],RUBBER,soft,zero,.007)
 // A bright silicone identification band is shared with the scanner.
 g.box([0,-.004,.177],[.063,.079,.014],TEAL,soft,[.153,0,0],.006)
 g.box([0,-.004,.161],[.062,.078,.018],H,soft,[.153,0,0],.004)
}
function pistol(g){
 g.box([0,-.056,.041],[.046,.13,.052],RUBBER,soft,[-.17,0,0],.011)
 g.box([0,-.11,.051],[.05,.021,.057],blued,alloy,zero,.006)
 g.box([0,-.111,.051],[.051,.007,.058],TEAL,satin,zero,.003)
 g.box([0,-.003,-.024],[.052,.038,.196],H,satin,zero,.008)
 g.box([0,.026,-.025],[.049,.039,.204],blued,alloy,zero,.007)
 g.box([0,.029,-.125],[.048,.032,.011],tangerine,satin,zero,.004)
 g.line([[0,-.016,-.054],[0,-.058,-.046],[0,-.057,.019]],.006,gun,alloy,8)
 g.box([0,.045,-.092],[.012,.017,.013],gun,alloy,zero,.001)
 g.box([0,.053,-.091],[.005,.005,.014],tangerine,led)
 for(let a of [-1,1]){
  g.box([a*.014,.05,.053],[.017,.014,.017],ebony,satin,zero,.003)
  g.ball([a*.014,.051,.062],[.003,.003,.002],TEAL,led)
  for(let j=0;j<8;j++)g.box([a*.024,.024,.004+j*.008],[.004,.028,.004],gun,alloy,[-.3,0,0])
  g.box([a*.025,.024,-.052],[.002,.004,.059],TEAL,ink)
  stud(g,[a*.026,-.005,.035],a)
 }
}
function scanner(g){
 g.box([0,-.042,.021],[.063,.133,.053],H,soft,[-.15,0,0],.014)
 g.box([0,.016,-.019],[.119,.125,.151],0x395862,satin,[.061,0,0],.017)
 g.box([0,.014,-.067],[.127,.117,.045],0xd8e4df,satin,zero,.019)
 g.cyl([0,.032,-.124],.043,.106,H,alloy,axisX,24)
 g.cyl([0,.032,-.161],.046,.019,TEAL,led,axisX,24)
 g.cyl([0,.032,-.176],.047,.019,H,soft,axisX,24)
 for(let a of [-1,1]){
  g.box([a*.06,.022,-.001],[.008,.097,.014],TEAL,satin,zero,.003)
  g.cyl([a*.061,.026,.023],.012,.009,H,alloy,axisZ)
 }
 g.box([0,.028,.052],[.129,.104,.039],RUBBER,soft,[-.11,0,0],.009)
 g.box([0,.03,.072],[.111,.083,.005],0x0c313c,lens,[-.11,0,0],.002)
 for(let i=1;i<4;i++)g.ring([-.012,.031,.076],i*.011,.00087,0x399d8d,led,[-.11,0,0])
 for(let a of [-1,1]){
  g.box([-.012,.031,.077],[.076,.001,.001],TEAL,led,[-.11,0,a*PI*.25])
  g.box([a*.047,.063,.073],[.009,.004,.003],a===1?TEAL:tangerine,led)
 }
 for(let i=0;i<6;i++)g.box([.041,.007+.0068*i,.079-.0006*i],[.013,.0041,.002],i<4?TEAL:0x496778,i<4?led:soft)
 g.cyl([.035,.088,.011],.019,.018,tangerine,satin)
 g.rod([-.036,.051,-.017],[-.036,.134,-.047],.008,H,soft,10,.75)
 g.ball([-.036,.133,-.047],[.008,.008,.008],TEAL,led)
}
function camera(g){
 g.box([0,0,0],[.168,.099,.06],RUBBER,soft,zero,.011)
 g.box([0,.032,0],[.171,.028,.061],pale,alloy,zero,.005)
 g.box([.073,-.005,-.017],[.042,.091,.082],0x83472c,soft,zero,.012)
 g.box([-.006,.048,.002],[.058,.036,.058],blued,alloy,zero,.004)
 g.box([-.006,.051,.032],[.049,.031,.02],H,soft,zero,.006)
 g.box([-.006,.051,.043],[.032,.019,.007],0x243656,lens)
 g.box([-.017,-.006,.034],[.126,.082,.018],H,satin,zero,.006)
 g.box([-.017,-.006,.044],[.115,.071,.003],0x164151,lens)
 for(let a of [-1,1]){
  g.box([a*.019-.017,-.006,.046],[.00077,.068,.001],0x6b8b94,ink)
  g.box([-.017,a*.012-.006,.046],[.112,.00077,.001],0x6b8b94,ink)
  g.cyl([a*.058,.052,-.002],.017,.015,graphite,alloy,zero,24)
  g.cyl([a*.058,.059,-.002],.012,.005,pale,alloy,zero,24)
 }
 for(let i=0;i<4;i++)g.box([-.017+.012*sin(i*X),-.006+.012*cos(i*X),.047],[.024,.001,.001],TEAL,led,[0,0,i*X])
 g.cyl([.071,.043,-.043],.011,.008,tangerine,satin)
 for(let i=0;i<4;i++)g.cyl([.062,.019-i*.017,.031],.006,.007,blued,alloy,axisX)
 g.cyl([-.009,0,-.082],.051,.112,gun,soft,axisX,32)
 for(let i=0;i<8;i++)g.cyl([-.009,0,-.05-i*.011],.053,.006,i===4?TEAL:blued,satin,axisX,32)
 g.cyl([-.009,0,-.138],.044,.005,0x243c5b,lens,axisX,32)
}
function coffee(g){
 g.loft([[-.086,.035,.035,0,.81],[-.077,.04,.04],[.067,.052,.052],[.07,.052,.052]],0xf9edda,cloth,32)
 g.cyl([0,-.007,0],.046,.072,0x157e70,soft,zero,32,1.091)
 g.cyl([0,.028,0],.051,.004,TEAL,cloth,zero,32)
 g.cyl([0,.071,0],.056,.01,0x422f2a,satin,zero,32)
 g.cyl([0,.083,0],.055,.016,0x563833,soft,zero,32,.9)
 g.ring([0,.09,0],.042,.006,0x50332a,satin,axisX,32)
 g.box([0,.094,.039],[.02,.005,.008],DARK,satin,zero,.002)
 for(let a of [-1,1]){
  g.box([0,-.003,a*.05],[.029,.029,.004],ivory,cloth,[-a*.08,0,.785])
  g.box([0,-.002,a*.052],[.012,.012,.004],TEAL,ink,[-a*.08,0,.785])
 }
}
const types=['','扫描仪','训练器 · AK47','运动手枪','相机','咖啡']
const builders=[null,scanner,rifle,pistol,camera,coffee]
function heldModel(id,fp=false){return part(types[id],builders[id],fp)}
// Points for VFX only. The front layer has its own projection compensation,
// so return the same screen-space bearing that the player actually sees.
function shotPose(node,id,muzzle,eject,camera){
 if(id!==2&&id!==3)return false
 if(id===2){muzzle.set(0,.011,-.578);eject.set(.035,.024,-.029)}
 else{muzzle.set(0,.028,-.139);eject.set(.024,.037,-.017)}
 node.updateWorldMatrix(true,false)
 for(const p of [muzzle,eject]){
  p.applyMatrix4(node.matrixWorld)
  if(camera?.isCamera){
   p.applyMatrix4(camera.matrixWorldInverse)
   p.x*=viewScale.value;p.y*=viewScale.value
   p.applyMatrix4(camera.matrixWorld)
  }
 }
 return true
}

// View accessories are expressed in camera space. A small depth slice is reserved
// for them, so a nearby wall cannot cut the prop in half or drop its shadow.
function glove(g,p,end,direction=1,style=0){
 const a=direction
 const w=V(...p),e=V(...end),d=e.clone().sub(w).normalize()
 const rel=(i,j,k)=>[p[0]+i*a,p[1]+j,p[2]+k]
 const t=s=>w.clone().addScaledVector(d,s).toArray()
 const length=w.distanceTo(e)
 const sleeve=0x264653,cuff=0x26303e
 g.rod(t(.077),end,.057,sleeve,cloth,22,1.62)
 g.rod(t(length*.57),t(length*.67),.082,TEAL,cloth,22)
 g.rod(t(.047),t(.116),.064,cuff,soft,22,1.09)
 g.rod(t(.101),t(.119),.07,TEAL,satin,22)
 g.rod(t(.036),t(.073),.062,RUBBER,soft,20)
 g.ball(t(.002),[.056,.054,.064],RUBBER,soft,zero,14)
 g.ball(rel(.018,.004,-.016),[.048,.053,.056],H,soft,[0,.15*a,.12],14)
 // Raised rubber guard, wrist piping, cuff stitching.
 g.ball(rel(.048,.008,-.017),[.022,.039,.042],0x293947,soft,[0,-a*.11,0],12)
 g.box(rel(.063,.008,-.021),[.006,.03,.005],0x44716f,satin,[.35,-a*.11,0],.002)
 if(style===1){
  for(let i=0;i<4;i++){
   let z=-.047+i*.023
   g.ball(rel(-.013,-.027,z),[.058,.022,.014],i%2?H:RUBBER,soft,[0,0,a*.19],10)
   g.ball(rel(-.052,-.018,z),[.022,.027,.014],H,soft,zero,9)
  }
  g.ball(rel(.022,.047,-.03),[.024,.026,.046],graphite,soft,[.36,.16*a,0],12)
  g.ball(rel(.023,.059,-.054),[.022,.024,.028],H,soft,zero,10)
 }else if(style===2){
  g.ball(rel(0,.016,-.039),[.07,.042,.046],RUBBER,soft,zero,14)
  for(let i=0;i<4;i++)g.ball(rel((i-1.5)*.026,-.004,-.067),[.014,.043,.028],H,soft,[.47,0,0],10)
  g.ball(rel(-.048,-.023,-.023),[.025,.021,.043],graphite,soft,zero,10)
 }else{
  for(let i=0;i<4;i++){
   let y=.034-i*.021
   g.ball(rel(-.015,y,-.049),[.052,.013,.023],H,soft,[0,.31*a,0],10)
   g.ball(rel(-.044,y,-.032),[.017,.013,.028],RUBBER,soft,[0,.58*a,0],10)
  }
  g.ball(rel(-.037,.031,.008),[.022,.021,.051],graphite,soft,[.36,-.44*a,0],12)
 }
}
function cockpit(g){
 g.rod([-.33,0,0],[.33,0,0],.018,chrome,alloy,16)
 for(let a of [-1,1]){
  g.rod([.225*a,0,0],[.351*a,0,0],.027,H,soft,14)
  g.box([.194*a,.001,.004],[.067,.071,.072],RUBBER,satin,zero,.014)
  g.box([.191*a,.007,.04],[.027,.019,.009],a===1?RED:TEAL,satin,zero,.005)
  g.line([[.187*a,.028,-.016],[.267*a,.129,-.049],[.327*a,.137,-.072]],.008,gun,alloy,12)
  g.ball([.344*a,.14,-.073],[.082,.053,.023],H,soft,[.01,-a*.18,a*.14],16)
  g.ball([.344*a,.14,-.067],[.073,.047,.025],0x6e909e,lens,[.01,-a*.18,a*.14],16)
  g.rod([.173*a,.021,-.031],[.325*a,.023,-.078],.009,chrome,alloy,12)
  glove(g,[a*.285,.013,.035],[a*.463,-.31,.41],a,2)
 }
 g.cyl([0,-.099,-.008],.045,.17,graphite,satin)
 g.box([0,.019,0],[.306,.183,.111],0x23635d,satin,[-.37,0,0],.042)
 g.box([0,.021,.014],[.283,.164,.11],H,soft,[-.37,0,0],.037)
 g.box([0,.041,.071],[.235,.129,.011],0x0c2434,lens,[-.37,0,0],.005)
 g.box([-.075,.069,.072],[.024,.024,.004],TEAL,led,[-.37,0,.785])
 for(let i=0;i<6;i++)g.box([.034+i*.011,.067,.073],[.008,.018,.003],TEAL,led,[-.37,0,0])
 for(let i=0;i<15;i++)g.box([-.084+.012*i,.011,.092],[.008,.017,.003],i<12?0x657b89:0xb47556,ink,[-.37,0,0])
}
function pairedHands(g,id){
 switch(id){
 case 1:glove(g,[.038,-.064,.041],[.153,-.324,.29]);break
 case 2:
  glove(g,[-.044,-.058,-.201],[-.361,-.385,.16],-1,1)
  glove(g,[.049,-.094,.111],[.228,-.304,.426]);break
 case 3:
  glove(g,[.042,-.057,.052],[.224,-.301,.355])
  glove(g,[-.035,-.088,.022],[-.24,-.36,.223],-1); break
 case 4:
  glove(g,[.109,-.029,.021],[.222,-.253,.27])
  glove(g,[-.111,-.043,.019],[-.254,-.27,.29],-1);break
 case 5:glove(g,[.071,-.037,.009],[.232,-.321,.229]);break
 }
}
const poses=[
 null,
 [.228,-.152,-.429,.107,-.198,-.063,.118,-.124,-.388,.11,-.07,-.035],
 [.23,-.136,-.44,.048,-.079,-.009,.0,-.081,-.40,.002,0,0],
 [.217,-.153,-.446,.132,.101,-.097,.0,-.056,-.421,.002,0,0],
 [.214,-.167,-.416,.121,-.198,-.03,0,-.116,-.296,.065,0,0],
 [.177,-.144,-.358,.094,-.109,-.049,.017,-.104,-.158,.84,.04,.03],
 [0,-.293,-.622,.092,0,0,0,-.293,-.622,.092,0,0]
]
function digit(g,value){
  const lines=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]]
  const mask=[63,6,91,79,102,109,125,7,127,111][value]
  lines.forEach(([x,y,h],i)=>{
   g.box([.01*x,.018*y,0],[h?.017:.004,h?.004:.013,.001],mask&(1<<i)?0xc4ffed:0x112733,mask&(1<<i)?led:soft)
  })
}
function accessory(id){
 const g=group(id===6?'仪表':types[id])
 if(id===6){
  attach(g,part('驾驶',cockpit,true))
  const bars=attach(g,part('速度',b=>{
   for(let i=0;i<15;i++)b.box([.006+i*.012,0,0],[.009,.017,.003],i<12?TEAL:RED,led,[-.37,0,0])
  },true),-.09,.011,.094)
  g.userData.bars=bars
  const digits=Array.from({length:10},(_,i)=>surface('速度码 '+i,b=>digit(b,i)))
  const counters=[-.028,.004].map(x=>attach(g,part('速度码 0',b=>digit(b,0),true),x,.063,.079))
  counters.forEach(n=>n.rotation.x=-.37)
  g.userData.kph=value=>{
   counters[0].geometry=digits[Math.floor(value*.1)]
   counters[1].geometry=digits[value%10]
  }
 }else{
  attach(g,heldModel(id,true))
  attach(g,part('手套 '+id,b=>pairedHands(b,id),true))
  if(id===1){
   const pin=attach(g,part('周波',b=>b.rod([0,0,0],[0,.032,0],.0014,TEAL,lamp,7,.5),true),-.012,.031,.08)
   const stub=attach(g,part('回声',b=>b.cyl([0,0,0],.003,.002,0xfbe49c,lamp,axisX,9),true),-.027,.021,.085)
   g.userData.pin=pin;g.userData.stub=stub
  }
 }
 return g
}
export function makeHands(){
 const root=group('近景 · 双手')
 const items={}
 let current=-1,show=null,draw=1,phase=0
 root.userData.shotPose=(muzzle,eject)=>show&&shotPose(show,current,muzzle,eject,root.parent)
 root.userData.animate=({time=0,dt=0,speed=0,turn=0,ride=false,run=false,item=0,kick=0,aim=0,reload=0,jump=false,fov=66}={})=>{
  viewScale.value=Math.pow(Math.tan(clamp(fov,24,120)*PI/360)/Math.tan(PI*66/360),.78)
  const id=ride?6:poses[item]?+item:0
  if(current!==id){
   draw=current<0||ride||kick>0?1:0
   if(show)show.visible=false
   current=id
   show=id?(items[id] ||=attach(root,accessory(id))):null
   if(show)show.visible=true
  }
  if(!show)return
  draw=kick>0?1:Math.min(1,draw+Math.min(.08,dt)*6.5)
  const pose=poses[id],a=ride?0:clamp(aim,0,1),k=clamp(kick,0,1)
  const fire=id===2||id===3?k*(id===3?1.05:.8)*(1-a*.42):0,r=sin(PI*clamp(reload,0,1))
  const drift=(1-a*.92)*(ride?.13:1),v=clamp(Math.abs(speed)*.39,0,1)*drift
  const rush=run&&!ride?(1-a)*v:0
  const enter=(1-draw)**2
  phase=(phase+Math.min(.08,dt)*Math.min(13.7,Math.abs(speed)*5.32))%TAU
  const x=sin(phase)*v*.011+sin(time*1.96)*drift*.0025
  const y=cos(2*phase)*v*.008+sin(time*2.7)*drift*.0025
  show.position.set(mix(pose[0],pose[6],a)+x-.066*r+.034*enter,
   mix(pose[1],pose[7],a)+y-.21*enter-.043*rush-.075*r+.009*fire-(jump?.014:0),
   mix(pose[2],pose[8],a)+.044*fire-.039*r-.032*enter)
  show.rotation.set(mix(pose[3],pose[9],a)+.127*fire-.32*enter+.28*r-.09*rush+.004*drift*sin(2.7*time),
   mix(pose[4],pose[10],a)+.17*rush+.36*r+(ride?-.11*turn:0)+.012*fire*sin(time*38),
   mix(pose[5],pose[11],a)+.014*v*sin(phase)-.15*enter-.12*rush-.64*r+(ride?turn*.16:0)-.034*fire,'YXZ')
  if(id===6){
   show.userData.kph(clamp(Math.round(Math.abs(speed)*3.6),0,99))
   show.userData.bars.geometry.setDrawRange(0,36*clamp(Math.round(Math.abs(speed)*15/11),0,15))
  }
  if(id===1){
   show.userData.pin.rotation.set(-.11,0,-time*3.1,'XYZ')
   show.userData.stub.scale.setScalar(1+.3*sin(time*5)+k*.4)
  }
 }
 return root
}
