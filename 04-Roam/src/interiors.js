/* Six campuses · playable interiors
   Coordinates in metres. +Y is up, the arrival view faces -Z.
   Most fixtures, graphics and furniture merge into one draw call per surface finish.
   The canvas atlases, lighting pools and materials have no external dependencies. */
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const PI=Math.PI, R=PI/2, TAU=2*PI, clamp=T.MathUtils.clamp
const up=new T.Vector3(0,1,0)
const typefaces='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif'
const text=(ctx,s,x,y,size,fill,weight=600,align='left',font=typefaces)=>{
  ctx.font=weight+' '+size+'px '+font
  ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=fill;ctx.fillText(s,x,y)
}
const fill=(c,x,y,w,h,col)=>{ c.fillStyle=col;c.fillRect(x,y,w,h) }
const line=(c,x,y,u,v,width,color)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
const disk=(c,x,y,r,col)=>{
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()
}
const label=(s,bg,fg,size=50,weight=600)=>(c,w,h)=>{
  fill(c,0,0,w,h,bg);text(c,s,w*.5,h*.51,size,fg,weight,'center')
}
function canvas(w,h){
  const a=document.createElement('canvas'); a.width=w;a.height=h;return a.getContext('2d')
}
function texture(c){
  const t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace
  t.anisotropy=4;return t
}
function seeded(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

function viewOutside(random) {
  // Tree strata at different depths, broken silhouettes, mountain haze and distant campus blocks.
  const c=canvas(2048,768), g=c.createLinearGradient(0,0,0,610)
  g.addColorStop(0,'#77b0dc');g.addColorStop(.55,'#e6f1f5');g.addColorStop(.76,'#fdf0cd');g.addColorStop(1,'#617a4d')
  fill(c,0,0,2048,768,g)
  for(let h=0;h<3;h++){
    c.beginPath();c.moveTo(0,760)
    for(let x=0;x<2064;x+=16)c.lineTo(x,320+32*h+24*Math.sin(x*.012+h)+15*Math.cos(x*.018+h)+8*random())
    c.lineTo(2048,760);c.fillStyle=['#d4e1e0','#b5c8c6','#98afa5'][h];c.fill()
  }
  for(let i=0;i<40;i++){
    const x=i*57-8,y=273+144*random(),w=46+150*random()
    fill(c,x,y,w,250,i%3?'#dac9b3':'#e0e3df')
    fill(c,x+w-16,y,16,250,'#8d9c9f');fill(c,x-3,y,w+8,5,'#fff8e7')
    for(let j=y+10;j<510;j+=15){
      fill(c,x,j,w-16,9,'#768695')
      for(let u=x+3;u<x+w-16;u+=9) fill(c,u,j,3,9,'#ded2c4')
      fill(c,x,j+9,w-16,2,'#fff2d9')
    }
  }
  fill(c,0,520,2048,248,'#adbb8d')
  const tree=(x,base,H,dark,mid,light)=>{
    const s=H/180
    line(c,x,base,x+.02*H,base-H*.8,6*s,'#625548')
    line(c,x,base,x+.004*H,base-H*.18,7*s,'#dedbd3')
    for(let i=0;i<27;i++){
      const dw=s*18,a=i*2.4,r=Math.sqrt(random())*H*.36,u=x+Math.cos(a)*r,v=base-H*.72+Math.sin(a)*r*.72
      line(c,x,base-H*.36,u,v,2*s,'#625548')
      disk(c,u,v,dw,dark)
      for(let k=0;k<28;k++){
        const f=random()*TAU,rad=random()*dw*1.8,dx=Math.cos(f)*rad,dy=Math.sin(f)*rad
        disk(c,u+dx,v+dy,dw*(.11+.29*random()),dy<-dw*.3&&random()>.34?light:dy<dw*.58?mid:dark)
      }
    }
  }
  for(let i=0;i<18;i++)tree(i*128+random()*26,522,100+102*random(),'#456653','#8ba15a','#c1be69')
  for(let i=0;i<11;i++)tree(i*214+random()*38,602,164+172*random(),'#294c3d','#5c883f','#9ebc52')
  return texture(c)
}
function woodData(random) {
  const c=canvas(512,128)
  fill(c,0,0,512,128,'#f3f1eb')
  for(let i=0;i<510;i++){
    const y=random()*132-2,x=random()*800-310
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+85,y-2,x+92,y+1,x+265,y-.3)
    c.lineWidth=.2+random()*1.2;c.strokeStyle=i%2?'#ffffff45':'#62290012';c.stroke()
  }
  return texture(c)
}

// Merge transformed triangles into reusable, indexed batches. Graphic panels use a single atlas.
class Batch {
  constructor(material,name) {
    this.material=material;this.name=name;this.p=[];this.n=[];this.c=[];this.u=[];this.i=[]
    this.mat=new T.Matrix4();this.normal=new T.Matrix3()
    this.pos=new T.Vector3();this.size=new T.Vector3();this.v=new T.Vector3();this.color=new T.Color()
  }
  add(geometry,x,y,z,w,h,d,q,color,uv){
    const {p,n,c,u,i,mat,v,normal}=this
    const attr=geometry.attributes, base=p.length/3
    mat.compose(this.pos.set(x,y,z),q,this.size.set(w,h,d))
    normal.getNormalMatrix(mat)
    const col=this.color.set(color)
    for(let k=0;k<attr.position.count;k++){
      v.fromBufferAttribute(attr.position,k).applyMatrix4(mat);p.push(v.x,v.y,v.z)
      v.fromBufferAttribute(attr.normal,k).applyMatrix3(normal).normalize()
      n.push(v.x,v.y,v.z)
      const occlusion=this.material.isMeshBasicMaterial?1:.9+.1*v.y
      c.push(col.r*occlusion,col.g*occlusion,col.b*occlusion)
      if(this.material.map){
        const a=attr.uv.getX(k),b=attr.uv.getY(k)
        u.push(uv?uv[0]+a*uv[2]:a,uv?uv[1]+b*uv[3]:b)
      }
    }
    if(geometry.index)for(let k=0;k<geometry.index.count;k++)i.push(base+geometry.index.getX(k))
    else for(let k=0;k<attr.position.count;k++)i.push(base+k)
  }
  flush(group){
    if(!this.p.length)return
    const geom=new T.BufferGeometry()
    for(const [k,values,size] of [['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.u,2]]){
      if(values.length)geom.setAttribute(k,new T.Float32BufferAttribute(values,size))
    }
    geom.setIndex(this.i)
    const m=new T.Mesh(geom,this.material);m.name=this.name;group.add(m)
    this.p=this.c=this.u=this.i=this.n=null
  }
}

import {wing} from './wings.js'
export function makeRoom(type,campusName='中南大学',game) {
  const layouts={
    ...Object.fromEntries(['art','studio','math','physics','gallery','study'].map(k=>[k,[14,15,4.2,0,5.25]])),
    class:[13.2,15.6,4.1,0,5.42],
    cafe:[11.6,13.4,4.2,0,4.13],
    library:[16,18,7.05,0,6.55],
    range:[14,27,5.25,0,9.35]
  }
  if(!Object.hasOwn(layouts,type))throw new Error('Unknown room '+type)
  const [W,D,H,originX,originZ]=layouts[type],left=-W/2,right=W/2,front=-D/2,back=D/2
  const group=new T.Group();group.name=campusName+' · '+({class:'教室',library:'图书馆',range:'运动靶场',cafe:'麓隅咖啡'})[type]
  const spawn=[originX,originZ,0], bounds=[left+.22,right-.22,front+.22,back-.22]
  const boxes=[],spots=[],people=[],targets=[],clock=[],animations=[]
  const rnd=seeded(type.length*177+41), pick=a=>a[Math.floor(rnd()*a.length)]
  const batches=[],extraAssets=[]
  const batch=(m,n)=>{m.vertexColors=true;const b=new Batch(m,n);batches.push(b);return b}
  const solid=batch(new T.MeshPhongMaterial({shininess:28,specular:0x1a1a1a}),'建筑与家具')
  const matte=batch(new T.MeshLambertMaterial(),'软装与绿植')
  const wood=batch(new T.MeshPhongMaterial({map:woodData(rnd),specular:0x252421,shininess:19}),'木饰面')
  const shine=batch(new T.MeshPhongMaterial({specular:0x919699,shininess:70}),'金属')
  const glass=batch(new T.MeshPhongMaterial({opacity:.18,transparent:true,specular:0xffffff,shininess:45,depthWrite:false}),'玻璃')
  const glow=batch(new T.MeshBasicMaterial({toneMapped:false}),'灯具')
  const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,12,8)
  const twig=new T.CylinderGeometry(1,1,1,6),leaf=new T.SphereGeometry(1,7,4),paper=new T.PlaneGeometry()
  const rim=new T.TorusGeometry(1,.082,6,24),cup=new T.CylinderGeometry(1,.72,1,14)
  const unit=new T.Quaternion(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3()
  const rot=(ya=0,px=0,rz=0)=>ya||px||rz?q.setFromEuler(e.set(px,ya,rz,'YXZ')):unit
  function box(x,y,z,w,h,d,col,ya=0,m=solid,px=0,rz=0){
    m.add(cube,x,y,z,w,h,d,rot(ya,px,rz),col)
  }
  function round(x,y,z,w,h,d,r,col,m=solid,ya=0){
    m.add(new RoundedBoxGeometry(w,h,d,1,r),x,y,z,1,1,1,rot(ya),col)
  }
  function post(x,y,z,r,h,col,m=solid,geo=cyl){m.add(geo,x,y,z,r,h,r,unit,col)}
  function sphere(x,y,z,r,col,m=solid){m.add(ball,x,y,z,r,r,r,unit,col)}
  function rod(a,b,r,col,m=solid,geo=twig){
    v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const len=v.length()
    if(len<.0001)return
    q.setFromUnitVectors(up,v.normalize())
    m.add(geo,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,r,q,col)
  }
  function ring(x,y,z,r,col,m=solid,ya=0,px=0){m.add(rim,x,y,z,r,r,r,rot(ya,px),col)}
  function light(x,y,z,col,power,distance){
    const l=new T.PointLight(col,power,distance,1.75)
    l.position.set(x,y,z);group.add(l)
    return l
  }
  function spot(kind,label,x,z,r,yaw=0,seat){
    const s={x,z,kind,label,r,yaw}
    if(seat)s.seat=seat
    spots.push(s);return s
  }
  const person=(seed,x,z,yaw=0,sit=false)=>people.push({seed,x,z,yaw,sit})
  const block=(x,z,w,d)=>boxes.push([x-w*.5,x+w*.5,z-d*.5,z+d*.5])
  let atlas,ink,ax,ay,row
  function panel(x,y,z,w,h,ya,pw,ph,draw,px=0){
    if(ax+pw+4>2048){ax=4;ay+=row+8;row=0}
    if(!ink||ay+ph+4>2048){
      ink=canvas(2048,2048)
      atlas=batch(new T.MeshBasicMaterial({map:texture(ink),toneMapped:false,alphaTest:.26}),'室内标识')
      ax=4;ay=4;row=0
    }
    ink.save();ink.translate(ax,ay);ink.beginPath();ink.rect(0,0,pw,ph);ink.clip()
    draw(ink,pw,ph);ink.restore()
    atlas.add(paper,x,y,z,w,h,1,rot(ya,px),0xffffff,[(ax+.5)/2048,1-(ay+ph-.5)/2048,(pw-1)/2048,(ph-1)/2048])
    ax+=pw+8;row=Math.max(row,ph)
  }
  // Tile, parquet or rubber floor. Shadows under fixed furniture are baked in metre coordinates.
  const floorN=1536,floor=canvas(floorN,floorN)
  floor.scale(floorN/W,floorN/D);floor.translate(W/2,D/2)
  function shadow(x,z,w,d,strength=.4,blur=.19,col='8,13,16'){
    floor.save()
    floor.shadowColor='rgba('+col+','+strength+')'
    floor.shadowBlur=blur*floorN/W
    floor.shadowOffsetX=floorN*2
    fill(floor,x-w/2-2*W,z-d/2,w,d,'#000')
    floor.restore()
  }
  function pool(x,z,w,d,color){
    floor.save();floor.translate(x,z);floor.scale(w,d)
    const g=floor.createRadialGradient(0,0,.01,0,0,1)
    g.addColorStop(0,color);g.addColorStop(1,'#ffffff00')
    fill(floor,-1,-1,2,2,g);floor.restore()
  }
  function floordata(){
    const tile=type==='cafe'?[1.9,.17,'#877564',['#aa805b','#b99169','#b0845f','#b8906e']]:
      type==='library'?[.92,.92,'#918878',['#c0b6a4','#bfb6a3','#c5bba9','#c2bbac']]:
      type!=='range'?[.82,.82,'#aaa99f',['#c9c8be','#c4c4bf','#c1c5bd','#c7c6bf']]:
      [1.2,1.2,'#171d23',['#303b41','#313d42','#354045']]
    const [tw,th,edge,tiles]=tile
    fill(floor,left,front,W,D,edge)
    for(let i=front;i<back;i+=th){
      for(let j=left-(type==='cafe'?rnd()*tw:0);j<right;j+=tw){
        fill(floor,j,i,tw-.007,th-.007,pick(tiles))
        if(type==='cafe')for(let f=0;f<10;f++)fill(floor,j+rnd()*.78,i+rnd()*.16,rnd(),.006,pick(['#521e000d','#ffffff08']))
      }
    }
    for(let k=0;k<24000;k++)fill(floor,rnd()*W+left,rnd()*D+front,.013,.012,k%2?'#26150014':'#ffffff18')
    for(const s of [-1,1]){
      shadow(0,s*back,W,.3,.72,.5)
      shadow(s*right,0,.3,D,.7,.45)
    }
  }
  floordata()
  const graphite=0x354349,black=0x192127,brass=0xce9952,chrome=0xb6bcbf,warm=0xffedc4
  function wall(x,y,z,w,h,d,col,ya=0,m=solid){
    box(x,y,z,w,h,d,col,ya,m)
  }
  function shell(color,ceiling,trim){
    wall(0,H/2,back+.1,W,H,.2,color,0,matte)
    wall(0,H/2,front-.1,W,H,.2,color,0,matte)
    wall(right+.1,H/2,0,.2,H,D,color,0,matte)
    wall(0,H+.08,0,W,.16,D,ceiling,0,matte)
    if(type==='range')wall(left-.1,H/2,0,.2,H,D,color)
    for(const s of [-1,1]){
      box(0,.065,s*(back-.023),W,.13,.048,trim)
      box(s*(right-.023),.065,0,.048,.13,D,trim)
      box(s*(right-.052),H-.12,0,.108,.24,D,trim)
    }
    box(0,H-.1,back-.046,W,.2,.093,trim)
  }
  function door(color,side){
    // Rear exit. All rooms keep the same visual language and a generous interaction zone.
    box(0,1.315,back-.058,2.42,2.63,.128,side)
    for(const s of [-1,1]){
      box(s*.545,1.25,back-.141,1.07,2.5,.07,color,0,wood)
      box(s*.56,1.67,back-.182,.68,1.19,.018,side)
      box(s*.56,1.67,back-.2,.61,1.125,.025,0x687d80)
      box(s*.56,1.87,back-.218,.61,.035,.01,chrome)
      box(s*.56,1.48,back-.218,.61,.035,.01,chrome)
      rod([s*.126,.77,back-.254],[s*.126,1.36,back-.254],.021,chrome,shine,cyl)
      for(const y of [.81,1.32])box(s*.126,y,back-.221,.03,.03,.066,chrome,0,shine)
      box(s*.547,.163,back-.186,1.062,.3,.017,side)
    }
    box(0,2.86,back-.085,1.01,.297,.17,side)
    panel(0,2.86,back-.172,.94,.235,PI,408,105,label('↖  出 口  EXIT','#0b6951','#ddfff2',51))
    box(0,1.77,back-.219,.843,.289,.027,side)
    panel(0,1.77,back-.236,.8,.26,PI,480,152,label('回到校园','#143536','#f0f5e6',61))
    shadow(0,back-.27,2.5,.3,.45,.28)
    spot('exit','返回校园',0,back-.65,1.46,PI)
  }
  function plant(x,z,s=1,y=0,pot=0xdcd6c6,collide=true){
    post(x,y+.215*s,z,.226*s,.43*s,pot,matte,cup)
    post(x,y+.426*s,z,.233*s,.05*s,pot,solid)
    post(x,y+.455*s,z,.204*s,.009*s,0x413421,matte)
    for(let i=0;i<23;i++){
      const a=2.39*i,h=.64+rnd()*.93,r=.08+(1.63-h)*.34
      const dx=Math.sin(a)*s*r,dz=Math.cos(a)*s*r
      const start=[x,y+.41*s,z],base=[x+dx*.5,y+s*(h-.094),z+dz*.5],tip=[x+dx,y+s*h,z+dz]
      rod(start,tip,.006*s,0x586738,matte)
      const u=v.set(tip[0]-base[0],tip[1]-base[1],tip[2]-base[2])
      q.setFromUnitVectors(up,u.normalize())
      matte.add(leaf,...tip,s*.076,s*(.16+rnd()*.13),s*.026,q,pick([0x35754d,0x3b661f,0x82a74a,0x607e34]))
    }
    if(y===0){
      shadow(x,z,s*.44,s*.44,.6,.2)
      if(collide)block(x,z,s*.53,s*.53)
    }
  }
  function volume(x,y,z,w,d,h,c){
    box(x,y+h*.5,z,w-.008,h-.005,d-.007,0xeadcc4)
    for(const dy of [.002,h-.002])box(x,y+dy,z,w,.004,d,c)
    box(x-w/2+.003,y+h/2,z,.007,h,d,c)
  }
  function laptop(x,y,z,col=graphite){
    box(x,y+.01,z,.34,.018,.231,col,0,shine)
    box(x,y+.02,z-.032,.31,.005,.112,black)
    for(let i=0;i<5;i++)box(x,y+.023,z-.072+i*.021,.31,.002,.003,col)
    box(x,y+.022,z+.063,.124,.003,.074,0x83898c)
    box(x,y+.128,z-.134,.34,.217,.015,col,0,shine,-.226)
    box(x,y+.128,z-.124,.315,.188,.004,0x324f61,0,glow,-.226)
    for(let i=0;i<5;i++)box(x-.017,y+.162-.021*i,z-.127+i*.0047,.19-(i%2)*.055,.007,.003,i%2?0xe8ad73:0x88becc,0,glow,-.226)
  }
  function tumbler(x,y,z,col){
    post(x,y+.109,z,.036,.218,col,solid)
    post(x,y+.213,z,.038,.009,chrome,shine)
    post(x,y+.233,z,.037,.034,black)
    post(x,y+.255,z,.016,.01,black)
  }

  function windows(finish,frame,bays,sillY,topY,slats){
    wall(left-.1,sillY*.5,0,.2,sillY,D,finish)
    wall(left-.1,(H+topY)*.5,0,.2,H-topY,D,finish)
    const expanse=D-.9,step=expanse/bays,ch=topY-sillY
    const exterior=new T.MeshBasicMaterial({map:viewOutside(rnd),toneMapped:false})
    const duskWindows={value:0}
    exterior.customProgramCacheKey=()=>'roam-window-lights'
    exterior.onBeforeCompile=shader=>{
      shader.uniforms.duskWindows=duskWindows
      shader.fragmentShader='uniform float duskWindows;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
        #include <map_fragment>
        vec2 roomCell=floor(vMapUv*vec2(126.,52.));
        float useLight=step(.48,fract(sin(dot(roomCell,vec2(5.871,11.121)))*4649.5));
        float windowMask=1.-smoothstep(.028,.065,length(sampledDiffuseColor.rgb-vec3(.181,.238,.301)));
        diffuseColor.rgb+=vec3(.96,.637,.23)*windowMask*useLight*duskWindows;`)
    }
    const sky=new T.Mesh(new T.PlaneGeometry(D*4.8,12),exterior)
    sky.name='远景 · 校园';sky.rotation.y=R;sky.position.set(left-3.4,2.18,0);group.add(sky)
    for(let j=0;j<=bays;j++){
      const z=-expanse*.5+j*step,edge=j===0||j===bays, width=edge?.92:.28
      box(left-.025,(topY+sillY)*.5,z,.25,ch,width,finish)
      if(edge)continue
      box(left+.113,(topY+sillY)*.5,z,.043,ch,.12,frame)
    }
    const level=topY-ch*.23
    for(let j=0;j<bays;j++){
      const z=(j+.5-bays/2)*step
      box(left+.053,level,z,.093,.084,step,frame)
      box(left+.055,sillY+.026,z,.09,.052,step,frame)
      box(left-.002,sillY+ch*.5,z,.012,ch,step-.12,0xc6dce4,0,glass)
      for(let k=-2;k<=2;k++){
        const u=z+k*(step-.23)/4
        box(left+.055,sillY+ch*.5,u,.098,ch,k===0?.088:.038,frame)
        if(Math.abs(k)===1){
          box(left+.115,sillY+.64,u+.038,.04,.114,.027,graphite,0,shine)
          box(left+.143,sillY+.68,u+.01,.017,.025,.08,black,0,shine)
        }
      }
      if(slats){
        const drop=slats+rnd()*.25
        for(let k=0;k<Math.floor(drop/.068);k++){
          box(left+.167,topY-.08-k*.068,z,.078,.025,step-.17,0xede9dd,0,solid,0,.59)
        }
        for(const dz of [-.31,.31]) box(left+.205,topY-drop/2,z+step*dz,.009,drop,.013,0xc6c5b6)
      }
    }
    box(left+.089,sillY-.027,0,.4,.07,D,frame)
    box(left+.093,topY,0,.31,.14,D,finish)
    if(type==='library')box(left+.06,3.7,0,.2,.28,D,frame)
    const ambient=light(left+.87,Math.min(3.3,H-.52),.3,0xffedd1,31,11)
    const key=new T.DirectionalLight(0xffe8c9,.67)
    key.position.set(-4,5,-3);group.add(key)
    const night=new T.Color(0x243761),dusk=new T.Color(0xffb385),day=new T.Color(0xffffff)
    clock.push(hour=>{
      const elevation=Math.cos((hour-12.4)*PI/12)
      const brightness=clamp((elevation+.16)*3,0,1)
      const gold=clamp(1-Math.abs(elevation)*3,0,1)
      duskWindows.value=1-brightness
      exterior.color.copy(night).lerp(day,brightness).lerp(dusk,gold*.58)
      ambient.intensity=(type==='cafe'?3:4)+brightness*17
      ambient.color.copy(day).lerp(dusk,.32+gold*.65)
      sunshine.value=brightness*1.33
      key.intensity=.16+brightness*.37
      key.color.set(0xffefe1).lerp(dusk,gold*.7)
    })
  }
  function wallClock(x,y,z,ya,r) {
    const center=new T.Vector3(x,y,z), norm=new T.Vector3(Math.sin(ya),0,Math.cos(ya))
    solid.add(cyl,x,y,z,r,.088,r,rot(ya,R),black)
    center.addScaledVector(norm,.048)
    panel(...center,r*1.93,r*1.93,ya,256,256,(c,w,h)=>{
      disk(c,128,128,127,'#fbf8f0')
      for(let k=0;k<60;k++){
        const a=k*TAU/60, l=k%5?119:109
        line(c,128+l*Math.cos(a),128+l*Math.sin(a),128+124*Math.cos(a),128+124*Math.sin(a),k%5?1:3,'#213539')
        if(k%5===0)text(c,String(k/5||12),128+89*Math.sin(a),128-89*Math.cos(a),25,'#233237',650,'center')
      }
    })
    const dial=new T.Group();dial.position.copy(center);dial.rotation.y=ya;group.add(dial)
    const hands=[.42,.72].map((n,k)=>{
      const g=new T.BoxGeometry(.053*r,n*r,.01)
      g.translate(0,n*r/2,0)
      const hand=new T.Mesh(g,new T.MeshBasicMaterial({color:k?0xc94d32:0x102328}))
      hand.position.z=.011+k*.012;dial.add(hand)
      return hand
    })
    clock.push(hour=>{hands[0].rotation.z=-hour*TAU/12;hands[1].rotation.z=-hour*TAU})
  }
  function strip(x,z,y,w,d,finish=graphite,lightCol=warm){
    for(const s of [-1,1]){
      box(x+w*.4*s,(H+y)*.5,z+d*.3*s,.015,H-y,.015,finish)
    }
    box(x,y,z,w,.084,d,finish)
    box(x,y-.044,z,w-.055,.013,d-.048,lightCol,0,glow)
  }
  function vent(x,z,w,d){
    box(x,H-.049,z,w,.098,d,0xe6e6db)
    box(x,H-.1,z,w-.11,.028,d-.11,0x313c3a)
    box(x,H-.117,z,w-.32,.02,d-.32,0xd6d7cd)
    for(let k=0;k<6;k++){
      box(x,H-.128,z-.09+k*.036,w-.45,.009,.011,0xa9b1ac)
    }
  }
  function classroom(){
    const timber=0xe3b578,steel=0x747f80,ivory=0xebe9e1,green=0x15443d
    shell(ivory,0xe6e7e1,steel);windows(ivory,0x636b6b,4,.91,3.62,.44)
    door(0xc08b59,graphite)
    for(let i=0;i<8;i++)box(0,H-.012,front+i*2,W,.031,.02,0xc4c6bf)
    for(const z of [-5.35,-2.04,1.41,4.71]){
      for(const x of [-4.26,0,4.26])strip(x,z,3.52,2.46,.23,0xc1c5bf,0xfffef4)
    }
    strip(0,front+.77,3.55,7.7,.14,0x566665)
    for(const x of [-2.11,2.11])for(const z of [-3.51,3.13])vent(x,z,1.08,1.08)
    // Front projection screen and chalkboard.
    box(0,1.925,front+.093,10.38,2.47,.173,graphite)
    box(0,1.92,front+.191,10.21,2.34,.035,green)
    for(const y of [.749,3.101])box(0,y,front+.214,10.37,.059,.069,chrome,0,shine)
    box(0,.722,front+.287,10.45,.045,.174,chrome,0,shine)
    for(const s of [-1,1]){
      const x=s*3.86
      box(x,1.93,front+.232,.028,2.28,.013,0x507469)
      box(x,.78,front+.298,.22,.071,.08,0xbdbc98)
      for(const j of [0,1,2])box(x+s*(.31+j*.08),.76,front+.312,.067,.021,.019,j?0xf7f3df:0xffdc91,j*.62,matte)
      box(s*5.56,2.66,front+.22,.371,.731,.36,graphite)
      for(const h of [2.53,2.84]){
        solid.add(cyl,s*5.56,h,front+.409,.13,.035,.13,rot(0,R),black)
        ring(s*5.56,h,front+.438,.106,0x666866)
      }
    }
    panel(-3.845,1.91,front+.263,2.265,2.051,0,520,474,(c,w,h)=>{
      const ink='#c1d2b5',yellow='#f7d895'
      c.rotate(-.022);text(c,'01   空 气 阻 力',15,54,35,yellow)
      line(c,15,84,325,84,2,yellow)
      text(c,'Fᴅ  =   ½ ρ v² Cᴅ A',31,153,43,ink,400,'left','Georgia')
      text(c,'若速度提高 20% …',31,237,29,ink,400)
      text(c,'F₂ / F₁ = 1.2² = 1.44',31,314,36,ink,400,'left','Georgia')
      text(c,'∴  阻力增加 44%',31,398,33,yellow)
    })
    panel(3.872,1.91,front+.263,2.228,2.051,0,516,474,(c,w,h)=>{
      const ink='#c1d2b5',yellow='#f7d895'
      text(c,'02   阻力与速度',24,54,33,yellow)
      line(c,47,102,47,386,2,ink);line(c,47,386,434,386,2,ink)
      text(c,'F',21,114,31,ink);text(c,'v',445,384,31,ink)
      c.beginPath();c.moveTo(47,386);c.quadraticCurveTo(248,385,398,115);c.strokeStyle=yellow;c.lineWidth=3;c.stroke()
      c.setLineDash([6,8])
      line(c,47,240,312,240,1,ink);line(c,312,240,312,386,1,ink)
      disk(c,312,240,5,yellow);text(c,'F ∝ v²',139,151,37,ink,500)
    })
    box(0,2.038,front+.305,5.099,2.745,.084,0x222f36)
    box(0,3.46,front+.315,5.17,.12,.146,chrome)
    panel(0,2.046,front+.351,4.98,2.63,0,1080,576,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,w,h)
      grad.addColorStop(0,'#0f2c47');grad.addColorStop(1,'#16596b')
      fill(c,0,0,w,h,grad)
      for(let i=0;i<42;i++)line(c,0,i*23,w,i*23,1,'#b0e1ec10')
      for(let i=0;i<48;i++)line(c,i*23,0,i*23,h,1,'#b0e1ec10')
      text(c,'轨道交通工程     /     公开课',58,59,25,'#87d8e5',400)
      text(c,'高速列车与空气动力学',54,143,66,'#fffcf1',700)
      text(c,'AERODYNAMICS  OF  HIGH-SPEED  TRAINS',59,205,21,'#9ddbdc',500)
      text(c,'01',1012,61,28,'#eba968',600,'right')
      line(c,62,248,137,248,5,'#ffc274')
      for(let j=0;j<9;j++){
        c.beginPath();c.moveTo(49,304+j*20)
        c.bezierCurveTo(514,304+j*20,481,249+j*7,1057,259+j*9)
        c.strokeStyle=j%3?'#73cbc5':'#f6b663';c.lineWidth=2;c.stroke()
      }
      c.beginPath();c.moveTo(w,351);c.lineTo(875,351);c.bezierCurveTo(760,351,736,359,604,429)
      c.bezierCurveTo(500,489,487,500,571,506);c.lineTo(w,506);c.closePath();c.fillStyle='#eaf0ea';c.fill()
      c.beginPath();c.moveTo(629,423);c.lineTo(739,374);c.lineTo(789,374);c.lineTo(734,423)
      c.closePath();c.fillStyle='#1e374a';c.fill();fill(c,848,378,232,45,'#24384a')
      for(let i=0;i<4;i++)fill(c,896+48*i,378,6,45,'#ebefea')
      fill(c,608,448,472,7,'#cc4c37');line(c,451,521,w,521,5,'#a2bcc7')
      text(c,'中 南 大 学    ·    '+campusName,56,525,23,'#f0f5df',500)
    })
    wallClock(4.238,3.592,front+.134,0,.272)
    // Projector, podium, goose-neck microphone and monitor.
    post(0,3.78,-3.19,.044,.62,graphite)
    round(0,3.403,-3.19,.55,.155,.411,.031,0xe7e8e3)
    solid.add(cyl,.11,3.406,-3.41,.06,.052,.06,rot(0,R),black)
    glow.add(cyl,.11,3.406,-3.44,.042,.022,.042,rot(0,R),0xaedfff)
    for(let j=0;j<10;j++)box(-.198+.039*j,3.391,-2.982,.018,.059,.01,0x617073)
    const px=-1.89,pz=-5.69
    block(px,pz,1.88,.787)
    shadow(px,pz,1.98,.84,.64,.21)
    box(px,.51,pz,1.72,1.02,.696,graphite)
    box(px,.531,pz+.36,1.61,.844,.059,0xcb9b67,0,wood)
    box(px,1.04,pz,1.91,.081,.804,0x7a5134,0,wood)
    panel(px,.57,pz+.393,1.17,.33,0,460,122,label('中 南 大 学','#82532c','#ffe6ae',57))
    box(px-.38,1.18,pz,.065,.231,.062,black)
    box(px-.38,1.391,pz,.622,.347,.045,black,0,solid,-.2)
    rod([px+.51,1.072,pz+.04],[px+.51,1.408,pz-.09],.014,black)
    rod([px+.51,1.408,pz-.09],[px+.51,1.453,pz-.232],.025,black)
    volume(px+.182,1.083,pz,.226,.3,.032,0x225775)
    person(19,-1.37,-6.449,PI)
    plant(-5.684,-6.29,1.244);plant(5.629,-6.91,1.513)
    // Desk islands and paired seats, open centre aisle.
    let occupied=0
    for(let i=0;i<6;i++){
      const z=-3.436+i*1.47
      for(const side of [-1,1])for(let bay=0;bay<2;bay++){
        const x=side*(1.935+bay*2.481), width=1.937
        block(x,z+.206,width,1.078)
        shadow(x,z+.197,width,1.013,.29,.288)
        box(x,.751,z,width,.057,.486,timber,0,wood)
        box(x,.569,z-.194,width-.049,.259,.029,0xcca669,0,wood)
        box(x,.582,z,width-.13,.024,.288,steel)
        for(const t of [-1,1]){
          const u=x+t*.468
          const postX=x+t*.838
          box(postX,.385,z,.056,.725,.09,steel)
          box(postX,.031,z+.191,.077,.056,.952,steel)
          box(postX,.229,z+.456,.054,.432,.071,steel)
          box(u,.434,z+.484,.752,.05,.411,0xc9975a,0,wood)
          box(u,.746,z+.68,.758,.289,.05,0xdbae76,0,wood,-.134)
          for(const h of [-1,1])box(u+.265*h,.566,z+.641,.028,.494,.034,steel,0,solid,-.134)
          const student=(i+bay+(t===-1?1:0)+(side===1?2:0))%4===0 && !(i===5&&bay===0)
          if(student){
            person(2+occupied++,u,z+.476,0,true)
            if(rnd()<.31) laptop(u,.781,z,steel)
            else volume(u,.781,z,.224,.299,.018,0xe4e4d7)
            tumbler(u+.32,.781,z-.069,pick([0x598e9a,0xccccbb,0x85554a]))
          } else if(rnd()>.84)volume(u-.116,.781,z-.039,.17,.244,.024,pick([green,0x6b6e8d,0x995348]))
        }
      }
    }
    for(let k=0;k<3;k++){
      const z=-3.41+k*3.46
      box(right-.052,2.46,z,.095,1.48,1.076,0x856340)
      const h=['列车风','微压波','减 阻'][k]
      panel(right-.104,2.46,z,1.006,1.399,-R,279,383,(c,w,hpx)=>{
        fill(c,0,0,w,hpx,'#e4e3ce')
        text(c,'RAIL    /    0'+(k+1),21,36,17,'#5c6a6e')
        text(c,h,20,99,51,'#21495b')
        for(let i=0;i<21;i++){
          c.beginPath();c.moveTo(0,198+i*7);c.bezierCurveTo(127,153+i*9,121,308+i*4,w,158+i*6)
          c.strokeStyle=i%4?'#32808f':'#e49746';c.lineWidth=3;c.stroke()
        }
      })
    }
    spot('lesson','听课 · 高速列车与空气动力学',0,-4.75,1.93)
    spot('lesson','听课 · 高速列车与空气动力学',0,.1,1.78)
    spot('lesson','听课 · 高速列车与空气动力学',0,4.24,1.94)
    spot('sit','入座自习',2.89,4.981,1.41,0,[2.4,4.393,0])
    light(-2.1,3.2,-4.033,0xfff7eb,22,10)
    light(3.12,3.2,1.63,0xfffdfa,30,11)
    light(0,3.17,5.14,0xfffaec,21,9)
    pool(0,-5.3,4,1.9,'#ffffe441')
  }

  function cafe() {
    const nut=0x80543c,oak=0xc19361,olive=0x496859,jade=0x224c44,linen=0xe6dac4,ceramic=0xf0e5d3
    const bean='#f8cd8e',oil='#16382f',cream='#f6edda'
    shell(0xd7c4a6,0x957b64,nut)
    windows(0xe1d1b9,0x3f3d30,4,.69,3.74,.31)
    door(nut,0x443b31)
    function coffee(x,y,z,size=1,handle=true) {
      const s=size
      post(x,y+.006*s,z,.104*s,.01*s,ceramic,solid)
      post(x,y+.061*s,z,.066*s,.104*s,ceramic,solid,cup)
      post(x,y+.114*s,z,.059*s,.004*s,0x89532d)
      if(handle)ring(x+.068*s,y+.064*s,z,.029*s,ceramic)
      for(let i=-1;i<=1;i++)solid.add(leaf,x+i*.017*s,y+.116*s,z,.012*s,.002*s,.025*s,rot(i*-.56),0xf8e4c3)
    }
    // Brass pendant lamp with opaline diffuser.
    function pendant(x,z,y,r=.168){
      post(x,H-.066,z,r*.43,.127,graphite)
      post(x,(y+H)*.5,z,.009,H-y,black)
      post(x,y+r*.93,z,r*.38,r*.41,brass,shine)
      sphere(x,y,z,r,0xffdda2,glow)
      ring(x,y-.023,z,r*.996,brass,shine,0,R)
    }
    for(let k=-11;k<=11;k++)box(k*.488,H-.157,0,.113,.31,D,0x6d4226,0,wood)
    for(const x of [-4.14,3.99])for(const z of [-.35,2.31,4.8])pendant(x,z,2.471,.167)
    for(let i=-2;i<=2;i++)pendant(i*1.59,-3.35,i%2?3.368:3.572,.157)
    // Recessed preparation wall, hand-decorated panels and illuminated shelves.
    box(0,1.9,front+.067,W-.18,3.8,.142,0x825739,0,wood)
    box(0,1.291,front+.202,10.8,1.293,.154,0x345649)
    for(let i=-30;i<=30;i++)box(i*.174,1.385,front+.301,.008,1.052,.021,0x7d9986)
    for(let i=0;i<7;i++)box(0,.926+i*.163,front+.305,10.73,.006,.013,0x7d9986)
    box(0,.466,front+.564,10.64,.932,.979,nut,0,wood)
    box(0,.954,front+.58,10.78,.094,1.04,linen)
    block(0,front+.558,10.76,1.11)
    for(let k=-6;k<=6;k++){
      box(k*.8,.47,front+1.062,.778,.746,.041,0x825532,0,wood)
      box(k*.8,.71,front+1.103,.22,.026,.056,brass,0,shine)
    }
    const logo=(c,w,h)=>{
      fill(c,0,0,w,h,oil)
      c.strokeStyle=bean;c.lineWidth=4
      c.beginPath();c.arc(w*.5,h*.325,h*.2,PI*.96,2.04*PI);c.stroke()
      c.beginPath()
      for(const [u,v]of [[.293,.355],[.408,.251],[.47,.336],[.547,.181],[.63,.307],[.73,.349]])c.lineTo(w*u,h*v)
      c.stroke()
      for(let i=0;i<3;i++){
        c.beginPath();c.moveTo(w*.31,h*(.37+.027*i));c.bezierCurveTo(w*.47,h*(.298+.04*i),w*.59,h*(.465+.017*i),w*.69,h*(.356+.029*i));c.stroke()
      }
      text(c,'麓   隅',w*.5,h*.614,h*.24,bean,500,'center','"STSong","SimSun",serif')
      text(c,'L U Y U    C O F F E E',w*.5,h*.823,h*.059,cream,600,'center')
    }
    box(0,2.67,front+.283,2.486,2.198,.183,brass,0,shine)
    panel(0,2.67,front+.381,2.433,2.146,0,630,550,logo)
    for(const s of [-1,1]){
      const x=s*3.44
      box(x,2.524,front+.178,3.875,2.089,.13,0x402920,0,wood)
      for(const y of [1.58,2.208,2.844,3.472]){
        box(x,y,front+.452,3.96,.071,.474,oak,0,wood)
        box(x,y-.042,front+.593,3.831,.025,.055,0xffdb87,0,glow)
      }
      for(let k=0;k<3;k++){
        for(let i=-6;i<=6;i++){
          const X=x+i*.27,y=1.619+.632*k,z=front+.429
          if((i+k+1)%3===0){
            for(let j=0;j<3;j++)post(X,y+j*.096+.056,z,.079,.109,j%2?linen:0xf0e7d3,solid,cup)
          }else{
            const h=.271+rnd()*.128
            box(X,y+h*.5,z,.189,h,.112,pick([0xe0c19a,0x526959,0x9a6750,0xe4d5b3,0x8c5134]))
            box(X,y+h-.022,z,.204,.027,.131,0xa1824e)
            box(X,y+h*.516,z+.058,.113,.116,.013,linen)
            box(X,y+h*.569,z+.068,.077,.019,.01,0x533a25)
          }
        }
      }
    }
    for(let i=-2;i<=2;i++)post(-1.11+.149*i,1.193,front+.669,.063,.386,0x74432c)
    // Service island, glazed bakery case, espresso group heads and order terminal.
    const cz=-3.491
    block(0,cz,7.93,1.042); shadow(0,cz,8.16,1.22,.81,.29)
    round(0,.504,cz,7.7,.973,.917,.113,jade)
    round(0,1.032,cz,7.95,.116,1.032,.057,ceramic)
    box(0,.103,cz+.457,7.53,.109,.022,brass,0,shine)
    for(let j=-52;j<=52;j++){
      post(j*.071,.521,cz+.464,.024,.79,j%3===0?0x8b5939:0x986744,wood,twig)
    }
    box(0,.952,cz+.493,7.47,.032,.018,0xffd993,0,glow)
    box(.01,.571,cz+.51,2.42,.671,.072,jade)
    panel(.01,.571,cz+.551,2.367,.628,0,746,199,(c,w,h)=>{
      fill(c,0,0,w,h,oil)
      text(c,'麓 隅',41,94,99,bean,500)
      line(c,317,37,317,155,3,bean)
      text(c,'L U Y U    C O F F E E',358,74,29,cream)
      text(c,'中 南 大 学   /   '+campusName,358,128,26,bean,500)
    })
    const mx=-2.252
    round(mx,1.382,cz-.097,1.204,.587,.597,.061,jade)
    box(mx,1.279,cz+.222,1.161,.314,.057,black)
    box(mx,1.127,cz+.3,1.143,.074,.303,chrome,0,shine)
    box(mx,1.594,cz+.214,1.157,.046,.03,brass,0,shine)
    for(let i=0;i<3;i++){
      const x=mx+(i-1)*.347
      post(x,1.394,cz+.308,.067,.105,chrome,shine)
      rod([x,1.357,cz+.307],[x+.069,1.371,cz+.468],.023,black)
      coffee(x,1.164,cz+.319,.82)
      for(let j=0;j<3;j++)post(x,1.727+j*.062,cz-.079,.065,.09,ceramic,solid,cup)
      box(x,1.524,cz+.223,.092,.035,.008,0xffe697,0,glow)
    }
    post(mx-.906,1.295,cz,.132,.411,black)
    post(mx-.906,1.64,cz,.145,.281,0x533626,solid,cup)
    post(mx-.906,1.797,cz,.156,.037,chrome,shine)
    for(let i=0;i<4;i++)coffee(-1.331+i*.216,1.093,cz+.167,.965)
    box(.364,1.204,cz,.045,.229,.048,graphite)
    box(.364,1.401,cz,.472,.328,.044,black,0,solid,-.29)
    panel(.364,1.411,cz+.027,.425,.265,0,309,181,(c,w,h)=>{
      fill(c,0,0,w,h,oil);text(c,'在 这 里 点 单',24,54,31,cream)
      fill(c,23,97,264,2,bean);text(c,'ORDER   HERE',25,133,21,bean)
    },-.29)
    // Individual cakes and croissants.
    const pastryX=2.485
    for(const y of [1.125,1.423,1.736])box(pastryX,y,cz,2.05,.041,.753,brass,0,shine)
    for(const s of [-1,1]){
      for(const t of [-1,1])post(pastryX+s,1.429,cz+t*.355,.018,.611,brass,shine)
      box(pastryX,1.432,cz+.361*s,1.974,.591,.009,0xdef6fa,0,glass)
    }
    for(let j=0;j<2;j++)for(let i=0;i<6;i++){
      const x=pastryX-.785+i*.314,y=1.15+j*.293,z=cz+.069
      post(x,y,z,.131,.014,linen)
      if(j===0){
        post(x,y+.063,z,.083,.102,0xaa5c2c)
        post(x,y+.114,z,.087,.027,ceramic)
        sphere(x,y+.148,z,.024,0xc8512e)
      }else for(let k=-2;k<=2;k++){
        const s=1-Math.abs(k)*.21
        matte.add(ball,x+k*.043,y+.039,z+.012*k*k,.035,.059*s,.098*s,rot(-k*.12),k%2?0xffb245:0xd78934)
      }
    }
    // Suspended menus leave the barista visible.
    for(const s of [-1,1]){
      const x=s*2.854
      for(const t of [-1,1])post(x+.955*t,3.718,-4.889,.012,.976,black)
      box(x,2.724,-4.889,2.589,1.141,.082,brass,0,shine)
      panel(x,2.724,-4.842,2.523,1.074,0,674,287,(c,w,h)=>{
        fill(c,0,0,w,h,oil)
        if(s===1){
          text(c,'咖  啡  与  抹  茶',31,42,28,bean);text(c,'MENU',w-28,43,26,bean,600,'right')
          line(c,30,73,642,73,2,'#7f8a68')
          ;[['冰拿铁','Iced latte','12'],['美式','Americano','9'],['抹茶','Matcha','15']].forEach(([zh,en,price],i)=>{
            const y=112+i*63
            text(c,zh,29,y,37,cream);text(c,en,203,y+1,26,cream,400);text(c,'¥ '+price,638,y,37,bean,700,'right')
          })
        } else {
          text(c,'每日手作',28,42,30,bean);text(c,'FRESHLY  BREWED',640,43,22,bean,600,'right')
          line(c,30,73,642,73,2,'#7f8a68')
          text(c,'今天也要好好喝咖啡',26,141,44,cream,500)
          text(c,'豆香  /  坚果   ·   可可   ·   蜂蜜',28,225,30,bean,500)
        }
      })
    }
    person(4,-.271,-4.337,PI)
    spot('buy','麓隅咖啡 · 点单',0,-2.329,2.14)
    // Window study ledge.
    box(left+.556,.764,.983,.786,.09,8.964,oak,0,wood)
    block(left+.556,.974,.846,8.977)
    box(left+.41,.378,.983,.215,.757,8.463,jade)
    for(let i=0;i<6;i++){
      const x=left+1.355,z=-2.742+i*1.411
      post(x,.417,z,.231,.079,0x874529,wood)
      ring(x,.194,z,.191,brass,shine,0,R)
      for(let n=0;n<4;n++){
        const a=(n+.5)*R,xx=Math.sin(a),zz=Math.cos(a)
        rod([x+.214*xx,.013,z+.214*zz],[x+.162*xx,.391,z+.162*zz],.021,0x44312a)
      }
      shadow(x,z,.421,.409,.47,.196)
      block(x,z,.406,.406)
      if(i%2)coffee(x-.681,.81,z)
      else plant(x-.881,z+.236,.381,.81,linen)
    }
    // Upholstered booths, round bistro tables and reading corner.
    round(right-.481,.252,.886,.885,.441,8.371,.072,olive)
    round(right-.123,.931,.886,.243,.912,8.489,.095,jade)
    box(right-.197,1.418,.886,.417,.065,8.508,nut,0,wood)
    for(let i=0;i<38;i++)box(right-.255,1.002,-3.266+i*.223,.024,.687,.015,0x386254)
    block(right-.484,.858,.934,8.412)
    for(let i=0;i<3;i++){
      const x=3.882,z=-1.441+i*2.462
      const x2=x-.951
      post(x,.021,z,.349,.041,graphite)
      post(x,.4,z,.051,.76,brass,shine)
      post(x,.756,z,.62,.067,ceramic)
      post(x,.719,z,.612,.025,nut,wood)
      block(x,z,1.156,1.14);shadow(x,z,1.187,1.153,.416,.27)
      coffee(x+.269,.794,z-.159)
      if(i===0){
        volume(x-.168,.791,z,.22,.304,.042,jade)
        volume(x-.232,.835,z,.179,.239,.024,0xb36438)
      }else coffee(x-.28,.793,z+.023)
      plant(x,.38+z-.09,.21,.794,jade,false)
      round(x2,.411,z,.623,.128,.62,.06,0xb8744b)
      round(x2-.25,.732,z,.138,.567,.62,.061,0xbc7f57)
      for(const t of [-1,1])for(const s of [-1,1])rod([x2+t*.262,.01,z+s*.27],[x2+t*.22,.401,z+s*.211],.023,nut)
      block(x2,z,.601,.637);shadow(x2,z,.613,.677,.55,.189)
      if(i===1)person(6,5.033,z,R,true)
      if(i===2)person(14,x2,z,-R,true)
      panel(right-.024,2.721,z,1.626,1.977,-R,376,464,(c,w,h)=>{
        fill(c,0,0,w,h,'#f1ddaf')
        const clip=['#155549','#aa5132','#db9549']
        disk(c,181,184,151,clip[i])
        disk(c,181,191,89,oil)
        disk(c,181,191,78,'#ecd5a2')
        disk(c,181,191,66,i===0?'#bc7347':i===1?'#533125':'#87974a')
        text(c,['冰拿铁','美式','抹茶'][i],27,374,42,oil)
        text(c,['ICED LATTE','AMERICANO','MATCHA'][i],29,427,22,oil)
      })
    }
    spot('sit','坐下 · 临窗座',-3.764,1.478,1.21,R,[left+1.355,1.491,R])
    spot('sit','坐下 · 双人桌',2.017,-1.43,1.159,-R,[2.931,-1.441,-R])
    plant(-4.39,5.913,1.29);plant(4.479,5.882,1.43);plant(-4.815,-4.712,1.428)
    for(const z of [-2.03,1.584,4.328])pool(3.342,z,1.32,1.46,'#ffe2a628')
    shadow(right-.63,.887,.921,8.54,.57,.283)
    shadow(left+.53,.9,.997,8.911,.44,.317)
    wallClock(-2.289,2.409,back-.072,PI,.478)
    light(0,2.78,-4.391,0xffcf8f,30,9)
    light(3.171,2.469,.234,0xffb863,16,8)
    light(-2.362,2.712,3.243,0xffdc9d,15,8)
  }

  function range(){
    const steel=0x455561,ink=0x19232b,deep=0x11191e,amber=0xf0a34c,silver=0x98aaba,cyan=0x7beee2
    shell(steel,0x222831,ink);door(steel,black)
    const firingLine=7.42
    bounds[2]=firingLine+.37
    shadow(0,firingLine,13.5,.91,.74,.33)
    // Cushioned downrange walls, suspended light baffles and aluminium runners.
    for(let i=0;i<24;i++){
      const z=front+.47+i*.901
      for(const s of [-1,1]){
        const x=(right-.14)*s
        box(x,2.384,z,.264,4.77,.869,i%2?0x273845:0x30424a,0,matte)
        box(x-s*.164,.53,z,.093,.075,.863,i%3===1?cyan:amber,0,glow)
        box(x-s*.164,3.12,z,.093,.025,.863,cyan,0,glow)
        for(let u=0;u<4;u++)box(x-s*.157,1.934,z+.172*u-.28,.054,2.178,.057,ink,0,matte)
      }
      if(i%2===0){
        box(0,H-.37,z,W-.36,.681,.66,i%4===0?ink:0x35434c,0,matte,.31)
        if(i%4===0)box(0,H-.73,z-.074,W-.62,.032,.132,0xdffbff,0,glow)
      }
    }
    for(let i=0;i<28;i++)box(-6.75+i*.5,2.404,front+.185,.477,4.79,.352,i%2?ink:deep)
    for(const s of [-1,1]){
      box(0,s===-1?.32:3.85,front+.396,W-.384,.062,.055,0x8cded8,0,glow)
      box(s*6.29,2.06,front+.419,.079,3.77,.083,amber,0,glow)
    }
    const laneCenters=[-4.869,-2.419,0,2.419,4.869]
    for(const x of [-6.102,-3.648,-1.209,1.209,3.648,6.102]){
      box(x,.046,-2.98,.099,.093,20.77,steel)
      box(x,.099,-2.98,.037,.013,20.77,0x78bbb5,0,glow)
      for(let i=0;i<15;i++)box(x,.111,6.649-i*1.39,.072,.015,.229,0xb4fff5,0,glow)
    }
    for(let i=0;i<9;i++)fill(floor,-6.279,6-i*2,12.56,.038,i%2?'#69747a':'#a5aea9')
    for(const s of [-1,1])box(0,4.382+(.236*s),-3,W-.5,.083,.095,ink)
    function dial(c,hit){
      const cream='#fff3df',dark='#111b27',cyan='#72ffff'
      disk(c,256,256,256,cream)
      disk(c,256,256,245,hit?cyan:dark)
      disk(c,256,256,235,cream)
      for(let j=9;j>=1;j--){
        const r=j*24
        disk(c,256,256,r,j>6?dark:cream)
        disk(c,256,256,r-2.2,j>6?cream:j>3?dark:hit?'#1ea599':'#e94e2e')
      }
      for(let j=1;j<=9;j++){
        const a=j*24-11
        if(j!==1)for(const s of [-1,1])text(c,String(11-j),256+s*a,256,13,j>6?dark:cream,700,'center')
      }
      if(hit){
        line(c,193,263,240,306,17,cream);line(c,229,307,334,189,17,cream)
      }else{
        disk(c,256,256,9,cream)
        for(let j=0;j<4;j++){
          const s=Math.cos(j*R),t=Math.sin(j*R)
          line(c,256+s*240,256+t*240,256+s*198,256+t*198,10,dark)
        }
      }
    }
    function targetArt(hit){
      const c=canvas(512,512);dial(c,hit)
      return new T.MeshBasicMaterial({map:texture(c),toneMapped:false})
    }
    const cold=targetArt(false),live=targetArt(true),circle=new T.CircleGeometry(1,56)
    // Keep the exact bullseye inside a triangle, not on the common vertex of
    // the entire fan. This also avoids roundoff misses on a perfect centre shot.
    circle.attributes.position.setXY(0,.175,.049)
    circle.attributes.uv.setXY(0,.5875,.5245)
    const rodGeo=new T.BoxGeometry(1,1,1),carrier=new T.MeshPhongMaterial({color:steel,shininess:72})
    const beacon=new T.MeshBasicMaterial({color:cyan,toneMapped:false})
    const indicator=new T.TorusGeometry(1,.016,8,48)
    laneCenters.forEach((x,i)=>{
      const z=[-1.391,-4.66,-9.874,-4.66,-1.391][i]
      const r=[.679,.79,.98,.79,.679][i]
      const railY=3.718
      box(x,railY+.042,z,2.29,.141,.17,silver)
      box(x,railY,z+.103,2.199,.071,.07,ink)
      for(const s of [-1,1])box(x+.711*s,4.127,z,.051,.819,.072,steel)
      box(x,railY-.069,z+.072,2.013,.037,.061,i===2?amber:cyan,0,glow)
      box(x,railY+.358,z+.152,.833,.52,.131,deep)
      panel(x,railY+.358,z+.229,.774,.459,0,178,108,label('0'+(i+1),'#101b23',i===2?'#ffb64f':'#a6fff4',76,700))
      const t=new T.Mesh(circle,cold)
      t.name='运动靶 0'+(i+1);t.scale.setScalar(r)
      t.userData.lane=i+1;t.userData.radius=r
      group.add(t);targets.push(t)
      const bracket=new T.Mesh(rodGeo,carrier);group.add(bracket)
      const hitRing=new T.Mesh(indicator,beacon)
      hitRing.visible=false;t.add(hitRing)
      let pulse=0
      t.userData.hit=()=>{
        pulse=.43;t.material=live;hitRing.visible=true;hitRing.scale.setScalar(1.031)
      }
      animations.push((time,dt)=>{
        const y=(i===2?1.65:1.563)+(.135+.051*(i%2))*Math.cos(.78*time+i*2.51)
        const u=x+(i===2?.154:.383)*Math.sin(time*(1.006+i*.123)+i*1.691)
        t.position.set(u,y,z+.208)
        bracket.scale.set(.093,railY-y,.069)
        bracket.position.set(u,(y+railY)*.5,z+.095)
        if(pulse>0){
          pulse=Math.max(0,pulse-Math.max(dt,0))
          hitRing.scale.setScalar(1.027+.257*(1-pulse/.43))
          if(pulse===0){t.material=cold;hitRing.visible=false}
        }
      })
      pool(x,z,.916,1.753,i===2?'#e197615e':'#34c8ce60')
      // Five firing benches with low equipment mats.
      box(x,.437,firingLine,2.342,.856,.309,ink)
      box(x,.922,firingLine,2.365,.085,.637,silver)
      box(x,.978,firingLine,2.231,.029,.566,deep)
      box(x,.836,firingLine+.169,2.094,.024,.024,i===2?amber:cyan,0,glow)
      box(x-1.139,.319,firingLine+.125,.076,.619,.119,steel)
      panel(x,.521,firingLine+.172,.827,.293,0,282,102,label('LANE   0'+(i+1),'#182831','#cfe9e4',48,600))
      post(x+.93,1.028,firingLine,.061,.069,graphite)
      post(x+.93,1.071,firingLine,.045,.037,i===2?amber:cyan,glow)
    })
    // Bright, open waiting area. This room intentionally has no human targets or NPCs.
    for(const s of [-1,1]){
      const x=s*6.511
      round(x,1.341,10.921,.803,2.662,3.742,.072,ink)
      block(x,10.921,.823,3.756)
      for(let j=0;j<6;j++){
        for(let k=0;k<2;k++){
          const z=9.392+j*.614,y=.731+1.241*k
          box(x-s*.433,y,z,.081,1.194,.577,steel)
          box(x-s*.498,y,z+.186,.056,.251,.041,graphite)
          box(x-s*.481,y+.466,z,.012,.061,.414,black)
          for(let f=0;f<3;f++)box(x-s*.477,y-.44+f*.051,z,.017,.031,.32,ink)
        }
      }
      panel(x-s*.485,3.18,10.932,3.612,.796,-s*R,646,146,label('装 备 柜    /    LOCKERS','#142832','#b6f2ed',44))
      for(let k=0;k<14;k++){
        const u=s*(1.399+k*.355)
        box(u,1.85,back-.057,.322,3.67,.097,k%2?graphite:ink)
      }
    }
    panel(0,3.674,back-.146,6.301,.795,PI,978,126,label('运 动 射 击    /    VIRTUAL  RANGE','#0e1d25','#b5ece8',52))
    panel(-3.901,1.926,back-.122,3.308,1.853,PI,571,326,(c,w,h)=>{
      fill(c,0,0,w,h,'#0b1d28')
      text(c,'计时挑战',32,59,44,'#ffd29c')
      line(c,32,105,537,105,4,'#70ccc0')
      text(c,'站在射击台前，瞄准移动圆靶。',32,164,32,'#eef9f1',500)
      text(c,'击中后靶心会亮起绿光。',32,218,32,'#eef9f1',500)
      text(c,'S P O R T    ·    0 1   —   0 5',32,288,20,'#70ccc0')
    })
    for(const x of [-3.744,0,3.744])strip(x,10.61,4.365,3.45,.21,ink,0xb4eeee)
    for(const x of [-4.049,4.049]){
      box(x,H-.319,10.87,.102,.201,4.612,amber,0,shine)
      light(x,3.206,9.448,0xbdefff,19,9)
    }
    light(0,3.273,-5.338,0xcae7ff,42,14)
    light(0,3.033,3.529,0xffd3a1,29,12)
    fill(floor,-6.72,8.14,13.44,.082,'#eeb668')
    fill(floor,-6.72,8.33,13.44,.024,'#d9ba79')
    for(let q=-14;q<=14;q++)line(floor,.449*q,7.816,.449*q+.29,8.128,.157,'#e2a14e')
    for(const s of [-1,1])fill(floor,s*1.185,8.398,.044,2.776,'#59b1ac')
    spot('shoot','开始打靶挑战',0,9.26,1.921)
    // The hit texture may be absent from the scene when dispose() runs.
    extraAssets.push(cold,live,cold.map,live.map)
  }

  function library(){
    const walnut=0x603a24,maple=0xba8650,beech=0xc7985c,ink=0x183d38,gilt=0xc69654
    const natural=0xeee1ca,bookColors=[0x8f6055,0x356165,0x7a3632,0x4f6856,0xd0bc89,0xb48641,0xe3d3a8,0x587586,0x495064,0x974b36,0xa57552]
    shell(0xe1d4b7,0x72503d,walnut)
    windows(natural,walnut,5,.953,6.629,0)
    door(0x734531,0x33291f)
    // Twin reading galleries, recessed stacks and a timber ceiling.
    for(let k=-10;k<=10;k++){
      box(k*.759,H-.121,0,.125,.241,D,0x4e301d,0,wood)
      if(k%4===0)box(k*.759,H-.248,0,.055,.02,D-.1,0xffdc95,0,glow)
    }
    const shelfInk=canvas(976,572)
    fill(shelfInk,0,0,976,572,'#241817')
    for(let h=0;h<6;h++){
      let pos=0
      while(pos<970){
        const w=5+rnd()*12,d=53+rnd()*32,y=(h+1)*95
        fill(shelfInk,pos,y-d,w-1,d,'#'+pick(bookColors).toString(16))
        fill(shelfInk,pos+1,y-13,w-3,6,'#d6bc8a')
        fill(shelfInk,pos+1,y-d+5,w-3,3,'#c5b692')
        pos+=w
      }
    }
    const high=batch(new T.MeshLambertMaterial({map:texture(shelfInk)}),'夹层 · 藏书')
    function stacks(x,z,yaw,category,n,wide=2.04) {
      const s=Math.sign(x),ya=yaw
      box(x,1.34,z,wide,2.65,.518,walnut,ya,wood)
      box(x-s*.281,1.329,z,wide-.107,2.47,.083,0x352118,ya)
      for(let i=0;i<=6;i++){
        const y=.122+.367*i
        box(x-s*.322,y,z,wide,.043,.584,maple,ya,wood)
        if(i===6)continue
        let a=-wide*.5+.075
        while(a<wide*.5-.091){
          const w=.031+rnd()*.047,h=.172+rnd()*.143,depth=.178+rnd()*.057
          const u=z+(a+w*.5),b=y+.023
          const xpos=x-s*(.328+.5*depth)
          box(xpos,b+h*.5,u,w-.003,h,depth,pick(bookColors),ya,matte)
          box(x-s*(.33+depth),b+.045,u,w-.005,.033,.008,rnd()>.19?0xd5c6a6:0xab8943,ya,matte)
          if(rnd()>.56)box(x-s*(.33+depth),b+h-.026,u,w-.009,.009,.006,gilt,ya)
          a+=w
        }
      }
      for(const t of [-1,1])box(x-s*.295,1.239,z+t*(wide*.5-.027),.058,2.46,.599,maple,ya,wood)
      box(x-s*.282,2.488,z,wide,.309,.645,walnut,ya,wood)
      box(x-s*.612,2.354,z,wide-.02,.023,.043,0xffdb96,ya,glow)
      panel(x-s*.611,2.523,z,wide-.18,.212,ya,433,57,label('0'+n+'   /   '+category,'#462d1e','#f9dd9e',35))
      block(x-s*.118,z,.97,wide)
      shadow(x-s*.199,z,1.211,wide,.789,.282)
    }
    for(const s of [-1,1]){
      const x=s*6.695
      box(x,3.249,0,2.61,.22,D,maple,0,wood)
      box(s*5.424,3.275,0,.204,.36,D,walnut,0,wood)
      box(s*5.422,3.086,0,.069,.029,D-.382,0xffe7bc,0,glow)
      box(s*5.451,4.37,0,.097,.115,D,maple,0,wood)
      for(let k=0;k<=60;k++)box(s*5.457,3.823,-8.928+k*.296,.028,1.04,.029,brass,0,shine)
      for(let j=0;j<4;j++){
        const z=-6.32+j*4.069
        post(s*5.987,1.627,z,.182,3.254,walnut,wood)
        post(s*5.987,.153,z,.245,.306,gilt)
        post(s*5.987,3.041,z,.264,.176,gilt)
        block(s*5.987,z,.42,.42)
        shadow(s*5.987,z,.523,.539,.67,.31)
        if(s===1||j%2===0){
          const sx=s*7.65
          box(sx,4.694,z,.516,2.635,2.95,walnut,0,wood)
          high.add(paper,sx-s*.262,4.686,z,2.821,2.439,1,rot(-s*R),0xeeefee)
          for(let h=0;h<=6;h++)box(sx-s*.392,3.476+.403*h,z,.349,.055,2.946,maple,0,wood)
          for(const t of [-1,1])box(sx-s*.283,4.702,z+1.443*t,.47,2.64,.077,maple,0,wood)
        }
      }
      for(let n=0;n<3;n++){
        const z=-4.674+n*4.141
        const title=s===1?['建 筑 与 工 程','医 学 与 健 康','交 通 运 输'][n]:['文 学 与 艺 术','历 史 与 地 理','自 然 科 学'][n]
        stacks(s*7.462,z,-s*R,title,s===1?n+4:n+1,2.416)
        strip(s*6.674,z,2.936,.137,2.28,gilt,0xffe4ac)
      }
    }
    box(0,3.211,back-.73,10.868,.275,1.46,maple,0,wood)
    box(0,3.213,back-1.464,10.86,.328,.109,walnut,0,wood)
    box(0,3.046,back-1.464,10.706,.017,.045,0xffe9ac,0,glow)
    box(0,4.354,back-1.417,10.816,.106,.104,maple,0,wood)
    for(let i=0;i<37;i++)box(-5.38+i*.298,3.839,back-1.421,.032,1.003,.034,brass)
    for(const s of [-1,1]){
      for(let j=0;j<2;j++){
        const x=s*(1.31+2.71*j)
        high.add(paper,x,4.779,back-.125,2.56,2.489,1,rot(PI),0xf9ecd7)
        for(let k=0;k<7;k++)box(x,3.53+.413*k,back-.206,2.691,.067,.383,maple,0,wood)
        box(x+s*1.301,4.772,back-.205,.075,2.543,.361,walnut,0,wood)
      }
    }
    // Tall brass-framed focal wall, with an original engraved open-book motif.
    box(0,3.299,front+.091,10.892,6.597,.18,walnut,0,wood)
    for(let k=-30;k<=30;k++)box(k*.17,3.241,front+.209,.054,6.4,.07,0x825338,0,wood)
    box(0,2.76,front+.342,6.19,5.519,.213,gilt,0,shine)
    panel(0,2.798,front+.459,6.063,5.323,0,903,793,(c,w,h)=>{
      fill(c,0,0,w,h,'#12352f')
      c.strokeStyle='#b79661';c.lineWidth=3
      c.beginPath();c.arc(w/2,261,210,PI,TAU);c.stroke()
      for(let i=0;i<4;i++){
        const y=108+i*23
        c.beginPath();c.moveTo(w/2-98,y+51);c.quadraticCurveTo(w/2-31,y+39,w/2,y+82)
        c.quadraticCurveTo(w/2+31,y+39,w/2+98,y+51);c.stroke()
      }
      text(c,'中 南 大 学 图 书 馆',w/2,337,68,'#f3d3a2',600,'center','"STSong","SimSun",serif')
      text(c,'CENTRAL SOUTH UNIVERSITY  ·  LIBRARY',w/2,405,24,'#e1c498',500,'center')
      line(c,259,460,644,460,2,'#bc9c70')
      text(c,'知 行 合 一      经 世 致 用',w/2,529,36,'#efdaac',500,'center')
      for(let k=0;k<13;k++){
        c.strokeStyle='#386252';c.lineWidth=2
        c.beginPath();c.moveTo(0,611+14*k)
        c.bezierCurveTo(155,511+18*k,241,789+6*k,496,641+13*k)
        c.bezierCurveTo(688,543+16*k,777,682+11*k,903,594+11*k);c.stroke()
      }
    })
    for(const s of [-1,1]){
      for(let j=0;j<3;j++)box(s*(3.766+.462*j),3.232,front+.294,.059,5.877,.073,gilt,0,shine)
      plant(s*4.326,front+1.626,1.828,0,0xb7986d)
    }
    wallClock(0,6.056,front+.366,0,.419)
    // Service station at the end of the clear aisle.
    const zs=-6.061
    round(0,.509,zs,5.83,.991,.967,.103,walnut,wood)
    round(0,1.056,zs,6.014,.117,1.091,.054,natural)
    box(0,.129,zs+.491,5.624,.034,.034,gilt,0,shine)
    box(0,.934,zs+.494,5.636,.038,.027,0xffdf98,0,glow)
    panel(0,.541,zs+.499,3.06,.546,0,699,125,label('借 阅 服 务    /    LOANS','#462f20','#f6d59c',53))
    block(0,zs,6.09,1.112)
    shadow(0,zs,6.173,1.253,.82,.209)
    for(const s of [-1,1]){
      const x=1.833*s
      box(x,1.302,zs,.071,.371,.074,black)
      box(x,1.497,zs,.623,.395,.054,graphite,0,solid,-.125)
      panel(x,1.506,zs+.029,.581,.335,0,255,149,(c,w,h)=>{
        fill(c,0,0,w,h,'#0c413d')
        text(c,'图书检索',19,34,28,'#f2d39b')
        fill(c,18,66,212,23,'#d7e3dd')
        text(c,'书名  /  作者  /  索书号',19,114,15,'#a7ccc4',400)
      },-.125)
      for(let i=0;i<4;i++)volume((1.211+i*.009)*s,1.116+.043*i,zs+.178,.247,.341,.041,pick(bookColors))
      plant(2.55*s,zs,.321,1.114,ink)
    }
    person(13,0,zs-.919,PI)
    spot('read','借阅图书',0,zs+1.267,2.249)
    // Reading tables with brass lamps and green glass shades.
    function lamp(x,z){
      post(x,.808,z,.121,.027,gilt,shine)
      post(x,.999,z,.021,.381,gilt,shine)
      rod([x,1.195,z-.159],[x,1.195,z+.159],.013,gilt,shine,cyl)
      for(const t of [-1,1])rod([x,1.18,z+t*.159],[x,1.296,z+t*.159],.013,gilt,shine)
      round(x,1.312,z,.197,.135,.324,.064,0x246146)
      box(x,1.241,z,.163,.016,.29,0xffdfa0,0,glow)
      ring(x,1.24,z+.174,.02,gilt,shine)
    }
    for(const s of [-1,1])for(const j of [0,1]){
      const x=3.02*s,z=-1.868+j*5.066
      box(x,.739,z,1.482,.099,3.952,beech,0,wood)
      box(x,.629,z,1.329,.158,3.882,walnut,0,wood)
      block(x,z,1.482,3.96)
      shadow(x,z,1.742,4.21,.399,.41)
      for(const t of [-1,1])for(const d of [-1,1])box(x+.606*t,.327,z+1.779*d,.122,.652,.117,walnut,0,wood)
      for(let k=-1;k<=1;k++){
        const u=z+k*1.278
        lamp(x,u)
        for(const t of [-1,1]){
          const X=x+t*1.019
          box(X,.394,u,.531,.079,.531,walnut,0,wood)
          round(X,.445,u,.534,.072,.532,.035,0x376152)
          box(X+t*.207,.751,u,.076,.51,.571,walnut,0,wood)
          round(X+t*.18,.852,u,.131,.248,.537,.043,0x355b53)
          for(const f of [-1,1])for(const g of [-1,1])box(X+.197*f,.192,u+g*.208,.047,.384,.048,walnut)
          block(X,u,.518,.561)
          shadow(X,u,.587,.573,.38,.19)
          const studying=(t===s&&k===0)||(t!==s&&k===(j?1:-1)&&s===1)
          if(studying)person(8+Math.floor(7*rnd()),X,u,t*R,true)
          if(studying||rnd()>.52){
            const bookX=x+.419*t
            volume(bookX,.79,u,.281,.231,.041,pick(bookColors))
            if(studying){
              volume(bookX,.834,u-.031,.239,.18,.018,0xf4ead1)
              tumbler(bookX+.066,.79,u+.338,pick([ink,gilt,0x97999a]))
            }
          }
        }
      }
      strip(x,z,3.65,.197,3.76,walnut,0xfff4d7)
      if(s===-1)spot('sit','入座阅读',-1.104,z,1.045,R,[-2.004,z,R])
    }
    for(const z of [-3.241,2.926]){
      const h=4.769
      for(const r of [1.19,.97]){
        const y=h+(r-1)*1.73
        ring(0,y,z,r,gilt,shine,0,R)
        ring(0,y-.069,z,r*.981,0xffebbd,glow,0,R)
        for(let n=0;n<5;n++){
          const a=n*TAU/5
          post(Math.cos(a)*r,(y+H)/2,z+Math.sin(a)*r,.012,H-y,brass,shine)
        }
      }
    }
    for(const z of [-3.188,2.877])light(0,4.262,z,0xffdfab,53,12)
    light(0,3.723,-6.948,0xffcb7c,31,8)
    for(const s of [-1,1])light(s*5.233,2.793,.038,0xffddab,13,7.63)
    for(const x of [-1.241,1.241])fill(floor,x-.013,-5.335,.026,13.911,'#9e7f4b')
    spot('read','翻阅书架',5.947,-.539,1.445,-R)
    spot('read','翻阅书架',-5.947,-.539,1.445,R)
    spot('read','翻阅书架',5.947,3.624,1.445,-R)
    spot('read','翻阅书架',-5.947,3.624,1.445,R)
  }
  const sunshine={value:0}
  const build={class:classroom,cafe,library,range}[type]
  if(build)build()
  else wing(type,{group,shell,windows,door,strip,wallClock,plant,box,post,rod,ring,panel,fill,text,line,disk,spot,person,block,shadow,laptop,tumbler,wood,shine,glow,volume},game)
  const floorGeo=new T.PlaneGeometry(W,D)
  const floorMat=new T.MeshPhongMaterial({map:texture(floor),specular:type==='range'?0x282d30:0x47453d,shininess:31})
  const tile=new T.Mesh(floorGeo,floorMat)
  tile.rotation.x=-R;tile.name='地坪 · 静态阴影'
  group.add(tile)
  for(const b of batches)b.flush(group)
  if(type!=='range'){
    const atlas=surfaceLight(group,W,D,H,sunshine)
    extraAssets.push(atlas)
  }
  const disposable=new Set(extraAssets)
  group.traverse(o=>{
    if(o.isMesh){
      disposable.add(o.geometry)
      disposable.add(o.material)
      if(o.material.map)disposable.add(o.material.map)
    }
  })
  for(const b of batches)if(!disposable.has(b.material)){
    if(b.material.map)b.material.map.dispose()
    b.material.dispose()
  }
  function update(time=0,dt=0,hour=15) {
    for(const task of clock)task(hour)
    for(const task of animations)task(time,dt)
  }
  function dispose(){
    group.removeFromParent()
    for(const item of disposable)item.dispose()
    disposable.clear()
  }
  update()
  return {group,spawn,bounds,boxes,spots,people,targets,update,dispose}
}

// Two static depth fields are generated once on entering a room. The red channel is
// top-down furniture height. Green stores depth seen through the real window frames.
// Reprojecting this atlas gives book, chair-leg and desk shadows without a per-frame
// shadow pass, even on the low-power renderer.
function surfaceLight(group,W,D,H,sunshine) {
  const N=1024,buffer=new Uint8Array(4*N*N)
  const sx=N/W,sz=N/D,scale=255/H
  const projectedX=new Float32Array(3),projectedY=new Float32Array(3),depth=new Float32Array(3)
  const biasX=1.86,biasZ=.66
  function triangulate(p,i,j,k,mode) {
    const v=projectedX,w=projectedY,d=depth
    const y=p[3*i+1],yy=p[3*j+1],yyy=p[3*k+1]
    if(!mode&&Math.min(y,yy,yyy)>2.732)return
    d[0]=y*scale;d[1]=yy*scale;d[2]=yyy*scale
    v[0]=(p[3*i]+mode*y*biasX)*sx+N*.5
    v[1]=(p[3*j]+mode*yy*biasX)*sx+N*.5
    v[2]=(p[3*k]+mode*yyy*biasX)*sx+N*.5
    w[0]=(p[3*i+2]+mode*y*biasZ)*sz+N*.5
    w[1]=(p[3*j+2]+mode*yy*biasZ)*sz+N*.5
    w[2]=(p[3*k+2]+mode*yyy*biasZ)*sz+N*.5
    const dx1=v[1]-v[0],dx2=v[2]-v[0],dy1=w[1]-w[0],dy2=w[2]-w[0]
    const det=dx1*dy2-dx2*dy1
    if(Math.abs(det)<.01)return
    const xl=Math.max(0,Math.floor(Math.min(v[0],v[1],v[2]))),xr=Math.min(N-1,Math.ceil(Math.max(v[0],v[1],v[2])))
    const yl=Math.max(0,Math.floor(Math.min(w[0],w[1],w[2]))),yr=Math.min(N-1,Math.ceil(Math.max(w[0],w[1],w[2])))
    const a=dy2/det,b=-dx2/det,c=-dy1/det,e=dx1/det
    for(let u=yl;u<=yr;u++){
      const x0=xl+.5-v[0],y0=u+.5-w[0]
      let s=a*x0+b*y0,t=c*x0+e*y0,off=(u*N+xl)*4+mode
      for(let x=xl;x<=xr;x++,s+=a,t+=c,off+=4){
        if(s<0||t<0||s+t>1)continue
        const z=d[0]+s*(d[1]-d[0])+t*(d[2]-d[0])
        if(z>buffer[off])buffer[off]=Math.min(255,z+.5)
      }
    }
  }
  const map=new T.DataTexture(buffer,N,N,T.RGBAFormat)
  map.minFilter=map.magFilter=T.LinearFilter
  map.needsUpdate=true
  const dimensions={value:new T.Vector3(W,H,D)}
  for(const o of group.children){
    if(!o.isMesh||o.material.transparent||o.material.isMeshBasicMaterial)continue
    if(o.geometry.isBufferGeometry&&o.geometry.attributes.color){
      const p=o.geometry.attributes.position.array,indices=o.geometry.index.array
      for(let n=0;n<indices.length;n+=3){
        triangulate(p,indices[n],indices[n+1],indices[n+2],0)
        triangulate(p,indices[n],indices[n+1],indices[n+2],1)
      }
    }
    o.material.customProgramCacheKey=()=>'roam-interior-v2'
    o.material.onBeforeCompile=shader=>{
      shader.uniforms.roomDepth={value:map}
      shader.uniforms.roomSize=dimensions
      shader.uniforms.roomSun=sunshine
      const varying='varying vec3 pRoom; varying vec3 nRoom;\n'
      shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
        #include <begin_vertex>
        pRoom=(modelMatrix*vec4(transformed,1.0)).xyz;
        nRoom=mat3(modelMatrix)*normal;`)
      shader.fragmentShader=varying+`
        uniform sampler2D roomDepth;
        uniform vec3 roomSize;
        uniform float roomSun;
        float roomContact(vec2 coord,float height){
          float diff=texture2D(roomDepth,coord).r*roomSize.y-height;
          return smoothstep(.025,.105,diff)*(1.-.54*smoothstep(.38,1.9,diff));
        }
        float roomLight(vec2 coord,float height){
          return 1.-smoothstep(.062,.105,texture2D(roomDepth,coord).g*roomSize.y-height);
        }
      `+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 nr=normalize(nRoom);
        vec3 p=pRoom+nr*.022;
        vec2 uvR=p.xz/roomSize.xz+.5;
        vec2 da=vec2(.028,.016)/roomSize.xz;
        vec2 db=vec2(-.019,.03)/roomSize.xz;
        float high=roomContact(uvR,p.y);
        float occ=high*.32+.17*(roomContact(uvR+da,p.y)+roomContact(uvR-da,p.y)+roomContact(uvR+db,p.y)+roomContact(uvR-db,p.y));
        occ*=.13+.57*max(nr.y,0.);
        if(pRoom.y<.01)occ=dot(texture2D(roomDepth,uvR).ba,vec2(.64,.29));
        vec2 rayPixel=(p.xz+p.y*vec2(1.86,.66))/roomSize.xz+.5;
        vec2 a1=vec2(.012,.009)/roomSize.xz;
        vec2 a2=vec2(-.009,.012)/roomSize.xz;
        float lit=.25*(roomLight(rayPixel+a1,p.y)+roomLight(rayPixel-a1,p.y)
                        +roomLight(rayPixel+a2,p.y)+roomLight(rayPixel-a2,p.y));
        lit*=1.-smoothstep(.97,1.,max(rayPixel.x,rayPixel.y));
        float incidence=max(0.,dot(nr,normalize(vec3(-1.86,1.,-.66))));
        float vgn=1.-.22*exp(-max(0.,p.y)*4.)-.13*exp(-max(0.,roomSize.y-p.y)*4.);
        outgoingLight*=vgn*(.836-.476*occ);
        outgoingLight+=vec3(1.,.833,.539)*roomSun*lit*incidence*diffuseColor.rgb;
        #include <opaque_fragment>`)
    }
  }
  // Two softly filtered occlusion scales for contact with the floor. Filtering
  // before upload removes the stepped edge of projected seats at grazing angles.
  const scratch=new Uint8Array(N*N)
  for(let i=0;i<buffer.length;i+=4){
    buffer[i+2]=Math.min(buffer[i]*11,255)
    buffer[i+3]=Math.min(buffer[i]*24,255)
  }
  function blur(channel,radius){
    const norm=1/(radius*2+1)
    for(let k=0;k<N;k++){
      let sum=0
      const start=k*N
      for(let i=0;i<radius;i++)sum+=buffer[4*(start+i)+channel]
      for(let i=0;i<N;i++){
        if(i+radius<N)sum+=buffer[4*(start+i+radius)+channel]
        if(i>radius)sum-=buffer[4*(start+i-radius-1)+channel]
        scratch[start+i]=sum*norm+.5
      }
    }
    for(let k=0;k<N;k++){
      let sum=0
      for(let i=0;i<radius;i++)sum+=scratch[k+i*N]
      for(let i=0;i<N;i++){
        if(i+radius<N)sum+=scratch[k+(i+radius)*N]
        if(i>radius)sum-=scratch[k+(i-radius-1)*N]
        buffer[4*(k+i*N)+channel]=sum*norm+.5
      }
    }
  }
  blur(2,10);blur(2,7);blur(3,3)
  return map
}
