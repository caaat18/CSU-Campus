/* 潇湘校区 · 图书馆
 * Photographic interpretation with an accessible single-level circulation route.
 * Dimensions are in metres. +Y up. The west glass entry faces -X.
 * Batches, signs and all textures generated locally. */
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
  random=seeded(1479)
  const pond=c.createLinearGradient(0,606,0,768)
  pond.addColorStop(0,'#779590');pond.addColorStop(.47,'#8dafaa');pond.addColorStop(1,'#c1d6d5')
  fill(c,0,607,2048,161,pond)
  c.save();c.globalAlpha=.37
  for(let j=0;j<133;j++)c.drawImage(c.canvas,0,604-j,2048,1,(random()-.5)*12,607+j,2048,1)
  c.restore()
  for(let i=0;i<1180;i++){
    const y=609+random()*130
    fill(c,random()*2048,y,8+random()*41,.54+random()*.91,i%2?'#d5f1ec55':'#214a4640')
  }
  fill(c,0,739,2048,29,'#b8c39a')
  fill(c,0,737,2048,5,'#fdf9e9')
  c.filter='blur(1.8px)';c.drawImage(c.canvas,0,0);c.filter='none'
  fill(c,0,0,2048,768,'#eef5fa73')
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

export function createXxHall(campusName='潇湘校区') {
  const type='library',W=66,D=60,H=8.6,originX=-26.35,originZ=5.6,left=-33,right=33,front=-30,back=30
  const group=new T.Group();group.name=campusName+' · 图书馆'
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
  const floorN=2048,floor=canvas(floorN,floorN)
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
  const graphite=0x354349,black=0x192127,brass=0xce9952,chrome=0xb6bcbf,warm=0xffedc4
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


  const white=0xffffff, plaster=0xf6f4ef, stone=0xd3d3ce, ash=0xb2ada3, hem=0xa5a8a6, seal=0x5e4636, gold=0xbe8d50
  const wall=batch(new T.MeshLambertMaterial(),'白石幕墙')
  const lit=batch(new T.MeshBasicMaterial({toneMapped:false}),'柔光与灯槽')
  const highpost=new T.CylinderGeometry(1,1,1,72)
  const daymat=new T.MeshBasicMaterial({map:viewOutside(rnd),toneMapped:false})
  const daylight=batch(daymat,'山景 · 仅游戏')
  const L=3.95, bays=[-15,-9,-3,3,9,15,21,27]
  const lampcolors=[0xfcfcfb,0xfffaf1,0xfffffa]
  const books=[0x70483a,0xbd662c,0x344f5b,0x788d86,0x388080,0xb69b76,0xefe2cc,0x8b3b25,0x716455,0x3b3e44,0xeee7db,0xe0ba76,0xe5ecf5,0xfdf6ec,0xb0a699]
  // Floor joints, soft sun patches, contact shadows. Separate walnut floor in the court.
  fill(floor,-33,-30,66,60,'#a3a4a0')
  for(let x=-33;x<33;x+=1.2)for(let z=-30;z<30;z+=1.2)fill(floor,x+.008,z+.009,1.185,1.184,pick(['#deded9','#e3e2dd','#dbdcd9','#e0e0db','#e4e5e1']))
  for(let i=0;i<53000;i++)fill(floor,rnd()*W-33,rnd()*D-30,.015+rnd()*.05,.024,rnd()>.5?'#63625c23':'#fbf6f04d')
  for(let z=-29;z<29;z+=3)pool(-31,z,11,2.9,'#fffefea0')
  // Diffuse window stripes and reveals broken by mullions and deep jambs
  floor.save()
  floor.translate(-33,-30);floor.transform(1,-.293,0,1,0,0)
  const fade=floor.createLinearGradient(0,0,14.39,0)
  fade.addColorStop(0,'#6c737a52');fade.addColorStop(.77,'#807e7339');fade.addColorStop(1,'#a29d9300')
  for(let n=0;n<=40;n++){
    const w=n%4?.123:.66
    fill(floor,0,n*1.5-w*.5,14.4,w,fade)
  }
  floor.restore()
  for(let x=-14;x<34;x+=6)pool(x,2,5,8,'#fffaf19f')
  function footing(x,z,w,d,r=.42){block(x,z,w,d);shadow(x,z,w+.03,d+.03,r,.24);shadow(x,z,w+.07,d+.07,r*.5,.69)}
  function pier(x,z,h=L,w=.82,d=.82){
    box(x,h/2,z,w,h,d,white,0,wall);box(x,.063,z,w+.014,.126,d+.014,ash,0,shine)
    box(x,.135,z,w+.017,.01,d+.017,0x907d66,0,shine);footing(x,z,w,d)
  }
  function vent(x,z,y=L){
    box(x,y-.009,z,1.3,.026,.43,0x8e8d88)
    for(let j=-4;j<=4;j++)box(x,y-.027,z+j*.043,1.28,.018,.027,stone)
    post(x+1.35,y-.035,z,.095,.069,stone)
    post(x+1.35,y-.076,z,.075,.026,plaster)
    post(x+1.35,y-.095,z,.029,.016,0xc15a4b)
  }
  function rail(x,y,z,n){
    box(x,y+.55,z,.031,1.1,n,0xc8e5ed,0,glass)
    box(x,y+1.13,z,.067,.06,n+.04,hem,0,shine)
    box(x,y+.054,z,.112,.106,n,chrome,0,shine)
    for(let j=0;j<=n;j+=1.5){
      box(x,y+.55,z-n/2+j,.053,1.11,.042,hem,0,shine)
      box(x,y+.29,z-n/2+j,.084,.52,.07,chrome,0,shine)
    }
  }
  const leafArt=canvas(128,128)
  for(let j=0;j<7;j++){
    const u=59+Math.cos(j*2.4)*(j?38:0),v=66+Math.sin(j*2.4)*(j?41:0)
    line(leafArt,68,120,u,v,2,'#9a9780')
    leafArt.save();leafArt.translate(u,v);leafArt.rotate(j*2.4+.34)
    const g=leafArt.createLinearGradient(-24,0,22,0)
    g.addColorStop(0,'#9a9e8a');g.addColorStop(.48,'#c4c7ba');g.addColorStop(.51,'#eef1e8');g.addColorStop(1,'#dadcc6')
    leafArt.beginPath();leafArt.moveTo(0,-30);leafArt.bezierCurveTo(22,-13,20,15,0,27)
    leafArt.bezierCurveTo(-21,14,-21,-18,0,-30);leafArt.fillStyle=g;leafArt.fill()
    leafArt.restore()
  }
  const branches=batch(new T.MeshLambertMaterial({map:texture(leafArt),side:T.DoubleSide,alphaTest:.36}),'绿植 · 细枝叶')
  function foliage(x,z,scale,y=.52){
    const p=[x,y,z],h=scale
    for(let i=0;i<8;i++){
      const a=i*2.4
      const u=[x+Math.cos(a)*h*.24,y+h*(.26+.19*rnd()),z+Math.sin(a)*h*.24]
      const b=[x+Math.cos(a)*h*(.9+rnd()*.37),y+h*(1.34+rnd()*.57),z+Math.sin(a)*h*(.9+rnd()*.37)]
      const mid=u.map((n,k)=>n+(b[k]-n)*.54+(k===1?.09:.27)*h*(rnd()-.5))
      rod(p,u,.031*h,0x665444,wood);rod(u,mid,.021*h,0x594b41,wood);rod(mid,b,.011*h,0x524335,matte)
      for(let j=0;j<8;j++){
        const f=rnd()*TAU,g=.22+rnd()*.36
        const t=[b[0]+Math.cos(f)*h*g,b[1]+h*(rnd()-.41)*.89,b[2]+Math.sin(f)*h*g]
        rod(j%3?b:mid,t,.005*h,0x615238,matte)
        for(let k=0;k<47;k++){
          const a=rnd()*TAU,r=h*.27*Math.sqrt(rnd())
          const xx=t[0]+r*Math.sin(a),yy=t[1]+h*(rnd()-.5)*.31,zz=t[2]+r*Math.cos(a)
          const col=pick([0x35604a,0x3b7038,0x588340,0x677f36,0x8caa4b,0x304628,0x4c652f,0x699347,0x96af6b])
          branches.add(paper,xx,yy,zz,h*(.117+rnd()*.055),h*(.127+rnd()*.051),1,rot(a,(rnd()-.5)*PI,.5-rnd()),col)
        }
      }
    }
  }
  matte.material.side=T.DoubleSide
  // Double-height lobby and upper gallery
  box(-26.5,H+.1,0,13.3,.2,60,white,0,wall)
  box(-4.5,H+.1,0,31,.2,60,plaster,0,wall)
  box(16.5,H+.1,13,11,.2,34,plaster,0,wall)
  box(27.5,H+.1,0,11,.2,60,plaster,0,wall)
  box(-26.5,H/2,30.13,13,H,.26,plaster,0,wall)
  box(0,4.3,-30.12,66,8.6,.24,plaster,0,wall)
  box(33.12,4.3,0,.24,8.6,60,white,0,wall)
  box(6.5,4.3,30.12,53,8.6,.24,white,0,wall)
  // Leave the lightwell open to the sky through all storeys.
  const deck=(x,z,w,d)=>{
    box(x,4.12,z,w,.34,d,plaster,0,wall)
    box(x,4.31,z,w,.04,d,stone)
  }
  deck(-4.5,0,31,60);deck(16.5,13,11,34);deck(27.5,0,11,60)
  box(-20.06,4.18,0,.17,.79,60,white,0,wall);rail(-20.08,4.44,0,60)
  for(let z=-27;z<30;z+=6){
    pier(-19.49,z,8.6,.97,.98)
    box(-32.67,4.3,z,.65,8.6,.74,0xeeeeea,0,wall)
    footing(-32.67,z,.65,.74)
    for(let n=0;n<4;n++){
      const zz=z-2.25+n*1.5
      for(const y of [2.07,6.4]){
        const hatch=y<4&&zz>-3&&zz<3
        if(hatch)continue
        box(-32.95,y,zz,.043,4.18,1.49,0xcde2ee,0,glass)
        box(-32.92,y,zz-.75,.127,4.18,.072,0x786f62,0,shine)
        box(-32.88,y+.81,zz,.086,.052,1.51,hem,0,shine)
      }
    }
    box(-32.84,4.29,z,.31,.41,6,0xd6d5d0,0,shine)
    if(z!==0)box(-32.83,.09,z,.26,.18,6,chrome,0,shine)
    box(-14.4,7.06,z,.41,2.79,5.37,0x69767b)
    for(let i=0;i<6;i++)box(-14.66,7.06,z-2.5+i,.083,2.82,.067,chrome,0,shine)
    box(-15,5.04,z,1.67,1.52,6,0xd0c7ba,0,wood)
    box(-17.3,8.55,z,.12,.06,5.32,white,0,glow)
  }
  for(let k=0;k<2;k++){
    daylight.add(paper,-33.88,5.48,-15+30*k,30,14.85,1,rot(R),white)
  }
  // Flanking automatic sliding doors and stainless gate banks
  for(let z of [-2.49,2.49]){
    box(-32.79,1.56,z,.044,3.09,.97,0xc6eafc,0,glass)
    for(let dz of [-.5,.5])box(-32.79,1.56,z+dz,.11,3.12,.058,chrome,0,shine)
    box(-32.74,1.27,z,.02,.093,.94,0xdce7e9)
  }
  box(-32.72,3.61,0,.34,1.16,5.7,0xdddcd7)
  panel(-32.54,3.49,0,3.65,.42,R,688,82,label('出  口     EXIT     ｜     返回校园','#3d574e','#fcfef8',42))
  spot('exit','离开图书馆',-32,0,1.72,R)
  for(let z of [-7.5,-6.28,-5.06,-3.84,3.84,5.06,6.28,7.5]){
    const x=-30.1
    round(x,.45,z,1.64,.9,.21,.064,chrome,shine)
    box(x,.17,z,1.55,.25,.217,0x858b8e,0,shine)
    box(x,.905,z,1.46,.02,.175,0x384043,0,shine)
    box(x+.52,1.02,z,.063,.28,.15,black,0,shine,0,.19)
    box(x+.554,1.02,z,.011,.24,.125,0x98c7d9,0,glow,0,.19)
    box(x+.827,.62,z,.025,.074,.098,0x24e59c,0,glow)
    box(x-.69,.917,z,.16,.012,.14,0x73d6ae,0,glow)
    footing(x,z,1.64,.21)
  }
  // Continuous bent lighting strips across soffit and back wall
  box(-26.5,4.25,-19.24,12.2,8.5,.34,white,0,wall);footing(-26.5,-19.24,12.45,.34)
  for(let i=0;i<6;i++){
    const x=-31.25+1.9*i
    box(x,H-.034,6.37,.145,.08,46.63,0xe1ded6)
    box(x,H-.081,6.37,.104,.026,46.63,white,0,glow)
    box(x,3.19,-18.99,.101,6.39,.032,white,0,glow)
  }
  for(let i=0;i<20;i++){
    const a=(i+.5)*R/20, y=6.48+2.12*Math.cos(a),z=-16.945-2.12*Math.sin(a)
    box(-26.48,y+.039,z,12.51,.111,.174,white,0,wall,-a)
    for(let j=0;j<6;j++)box(-31.25+1.9*j,y-.067*Math.cos(a),z+.067*Math.sin(a),.103,.045,.167,white,0,glow,-a)
  }
  box(-26.5,3.56,-18.87,6.8,7.12,.2,0xd8b181,0,wood)
  panel(-26.5,3.58,-18.752,6.72,7.01,0,608,652,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#dfb57c');g.addColorStop(.33,'#fae4c2');g.addColorStop(1,'#a67d55')
    fill(c,0,0,w,h,g)
    for(let x=5;x<w;x+=7)for(let y=5;y<h;y+=7)disk(c,x,y,1.45+Math.cos(.017*x+.01*y),'#866640')
    for(let j=0;j<w;j+=76)line(c,j,0,j,h,.9,'#ac8767')
  })
  post(-26.5,.19,-15.2,2.54,.38,stone,solid,highpost)
  post(-26.5,.435,-15.2,2.66,.132,white,solid,highpost)
  post(-26.5,.509,-15.2,2.16,.02,0x53452b,solid,highpost)
  for(let i=0;i<120;i++){
    const a=i*2.4,r=1+1.03*rnd()
    matte.add(leaf,-26.5+r*Math.sin(a),.543,-15.2+r*Math.cos(a),.22,.11,.19,unit,pick([0x426f38,0x617536,0x435334]))
  }
  foliage(-26.5,-15.2,2.51)
  block(-26.5,-15.2,4.84,4.84);pool(-26.5,-15.2,3.86,3.86,'#221f14ea')
  spot('sit','树下静坐',-26.5,-11.99,1.65,PI,[-26.5,-12.74,PI])
  person(18,-12.38,9.31,0)
  person(109,-24.1,-15.06,-R,true)


  // Fourteen variations of individually lettered shelves on an atlas, with real dividers and recessed faces.
  const shelfArt=canvas(2048,1024)
  const titles=['中国建筑史','结构力学','古典园林','列车设计','论语','河流地理','湖湘文库','算法','唐诗三百首','长沙志','沉积岩','医学新论','桥梁工程','计算机视觉','材料科学','文学读本','中南大学学报','城市空间','哲学','山水画集']
  for(let j=0;j<16;j++){
    const a=j%4*512,b=Math.floor(j/4)*256
    fill(shelfArt,a,b,512,256,'#37271d')
    let x=a+6
    while(x<a+491){
      if(rnd()>.96)x+=23
      if(x>=a+491)break
      const w=Math.min(13+Math.floor(rnd()*23),a+510-x),h=159+Math.floor(rnd()*77),y=b+251-h
      const color=new T.Color(pick(books)), f=color.r>.48?'#473b2a':'#f2dec3'
      fill(shelfArt,x,y,w-1,h,'#'+color.getHexString())
      fill(shelfArt,x+2,y+1,1,h-2,'#fffffb40')
      fill(shelfArt,x+w-3,y+1,2,h-1,'#18110c45')
      let k=0
      for(let ch of pick(titles))text(shelfArt,ch,x+w/2,y+17+16*k++,Math.min(w-3,14),f,500,'center')
      fill(shelfArt,x+1,b+214,w-3,22,'#eee4d5')
      for(let i=0;i<3;i++)fill(shelfArt,x+4,b+217+i*5,w-9,1.8,'#334444')
      fill(shelfArt,x+4,b+239,w-9,3,f)
      x+=w
    }
    const shade=shelfArt.createLinearGradient(a,b,a,b+256)
    shade.addColorStop(0,'#120907dd');shade.addColorStop(.32,'#140b0614');shade.addColorStop(.77,'#ffffff00');shade.addColorStop(1,'#18100644')
    fill(shelfArt,a,b,512,256,shade)
  }
  const spines=batch(new T.MeshLambertMaterial({map:texture(shelfArt)}),'中外文藏书')
  function shelf(x,z,ya,n=4,rows=6,bottom=0,access=true,copies=true){
    const unit=.865,h=.27+.357*rows,w=n*unit+.055,ca=Math.cos(ya),sa=Math.sin(ya)
    const local=(u,y,v,dx,dy,dz,c,m=wood)=>box(x+ca*u+sa*v,bottom+y,z-sa*u+ca*v,dx,dy,dz,c,ya,m)
    local(0,h/2,0,w,h,.049,0x5b422f)
    local(0,.083,0,w,.166,.575,0x69492e)
    for(let i=0;i<=n;i++)local((i-n/2)*unit,h/2,0,.055,h,.693,0x8a623e)
    for(let j=0;j<=rows;j++)local(0,.177+.357*j,0,w,.045,.665,0x956d4c)
    local(0,h-.02,0,w,.081,.72,0x69432d)
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++)for(let side of copies?[1,-1]:[1]){
      const k=Math.floor(rnd()*16),u=(i-n*.5+.5)*unit,y=.36+.357*j,s=side*(.238+rnd()*.066)
      spines.add(paper,x+ca*u+sa*s,bottom+y,z-sa*u+ca*s,.819,.324,1,rot(ya+(side===-1?PI:0)),white,[(k%4*512+2)/2048,1-(Math.floor(k/4)*256+254)/1024,508/2048,252/1024])
      if(rnd()>.71){
        const t=u+(rnd()-.5)*.7
        local(t,y-.022,s,.04,.266,.046,pick(books),solid)
        local(t,y-.11,s+.021*side,.039,.028,.005,plaster,solid)
      }
    }
    for(const side of [-1,1]){
      const u=side*(w/2+.003)
      local(u,h*.67,0,.015,.45,.57,0xd3ba92)
      panel(x+ca*(u+.011*side),bottom+h*.67,z-sa*(u+.011*side),.48,.35,ya+side*R,128,94,(c,w,h)=>{
        text(c,'阅 读',w/2,20,23,'#563e2c',600,'center')
        line(c,8,39,120,39,2,'#766046')
        text(c,pick(['文学','人文','科技','自然','艺术','地理']),w/2,64,29,'#503b27',500,'center')
      })
    }
    if(!bottom){
      footing(x,z,Math.abs(ca)*w+Math.abs(sa)*.7,Math.abs(sa)*w+Math.abs(ca)*.7)
      if(access)for(let s of copies?[1,-1]:[1])spot('read','翻阅馆藏',x+s*sa,z+s*ca,Math.max(1.48,w*.46),ya+(s<0?PI:0))
    }
  }
  for(let z of [-24,-12,-6,6,12,18,24]){
    shelf(-19.49,z,-R,5,10,0,true,false)
    box(-19.04,1.966,z,.17,3.93,5,0x5e4535,0,wood);block(-19.04,z,.17,5)
    for(let dy of [.24,3.84])box(-19.855,dy,z,.01,.035,4.31,0xffe4ae,0,glow)
  }
  for(let z of [-19,0,29])for(let x of [-24,-28])plant(x,z===-19?-18.18:z===0?28.84:11.4,.94)
  panel(-26.55,3.8,29.962,8.38,2.25,PI,890,238,(c,w,h)=>{
    text(c,'中 南 大 学 图 书 馆',w/2,91,94,'#574632',500,'center','KaiTi,serif')
    text(c,'CENTRAL SOUTH UNIVERSITY LIBRARY',w/2,186,31,'#957251',500,'center','Georgia,serif')
  })
  // Single-level continuous hall and exhibition crossing
  for(let i=0;i<8;i++){
    const x=-16.3+i*6.43
    for(let dz of [-3.3,3.3]){
      box(x,L-.065,2+dz,6.39,.167,.36,plaster,0,wall)
      box(x,L-.086,2+dz-Math.sign(dz)*.264,6.18,.02,.125,white,0,glow)
    }
    for(let dx of [-3.11,3.11]){
      box(x+dx,L-.067,2,.212,.159,6.42,plaster,0,wall)
      box(x+dx-Math.sign(dx)*.183,L-.082,2,.094,.024,6.027,white,0,glow)
    }
    vent(x+.87,.17)
    for(let dz of [-2.68,2.68])for(let dx of [-2.6,2.6])post(x+dx,L-.061,2+dz,.069,.045,warm,glow)
  }
  const keys=['信仰','理想','志向','笃学','青春','创新','求真','报国','阅读','明德','厚积','博雅','修身','传承','探索','求知']
  const base=new T.BufferGeometry()
  base.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,.4,0],3))
  base.setIndex([0,1,2,2,3,0]);base.computeVertexNormals()
  const words=['中南大学','博学','慎思','明辨','笃行','天下','独立','求索','自由','梦想','以人为本','经世致用','认识','知行合一','创新','自强不息','时代','传承','求真','求实','前行']
  for(let i=0;i<7;i++)for(let side of [-1,1]){
    const x=-14.7+i*6.45,z=2+side*3.52,ya=side===1?PI:0,k=i*2+(side>0?1:0)
    pier(x,z,L,.92,.83)
    const zz=z-side*.65
    round(x,1.43,zz,.962,2.84,.53,.046,0xf8f8f3)
    for(let dir of [-1,1]){
      panel(x+.485*dir,1.47,zz,.514,2.7,dir*R,74,371,(c,w,h)=>{
        fill(c,0,0,w,h,'#fff7e6');text(c,String(k+1).padStart(2,'0'),w/2,64,32,'#967a51',400,'center','Georgia, serif')
        for(let j=0;j<2;j++)text(c,keys[k][j],w/2,119+j*26,24,'#aa976e',500,'center')
        line(c,37,168,37,322,.9,'#d9ccac')
      })
    }
    panel(x,1.468,zz-side*.268,.932,2.73,ya,195,566,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,w,h)
      g.addColorStop(0,'#fff4db');g.addColorStop(.45,'#fffcf7');g.addColorStop(1,'#fff0d7')
      fill(c,0,0,w,h,g)
      for(let j=0;j<215;j++){
        const xx=rnd()*w,yy=rnd()*h
        if(yy>116&&yy<264)continue
        text(c,pick(words),xx,yy,8+rnd()*8,pick(['#b8a99896','#b7b1a360','#9e897b75']),500,'center')
      }
      text(c,keys[k],w/2,178,57,'#81643c',500,'center','SimSun,serif')
      text(c,'中 南 大 学 图 书 馆',w/2,238,13,'#b18d5f',500,'center')
    })
    wall.add(base,x,.012,zz-side*.282,.966,1.109,1,rot(ya),0xe6e6e4)
    footing(x,zz,.97,.59)
    if(i%2===1||side<0)plant(x+.984,zz,1.14,0,white)
    pool(x,zz-.42*side,1.71,2.2,'#fff4dc84')
    if(i%2===0&&i<6){
      const u=x+3.05
      box(u,.366,z,2.07,.732,.64,white)
      box(u,.876,z,2.044,.311,.601,0xb7daec,0,glass)
      for(let n=0;n<3;n++)volume(u-.62+n*.62,.741,z,.33,.412,.056,pick(books))
      for(let dx of [-1,1])for(let dz of [-.297,.297])box(u+dx,.876,z+dz,.016,.331,.016,chrome,0,shine)
      footing(u,z,2.08,.64)
    }
  }
  // Lit wayfinding and official floor-guide categories
  panel(32.936,1.972,2,5.9,3.19,-R,830,456,(c,w,h)=>{
    fill(c,0,0,w,h,'#f7f6ed')
    text(c,'L1',54,133,115,'#243f3e',500)
    text(c,'潇湘校区图书馆',56,242,27,'#37514c',600)
    text(c,'楼层索引',56,296,31,'#b99565',500)
    text(c,'FLOOR DIRECTORY',57,336,16,'#957a55',500)
    const areas=['流通借还、咨询、自助服务','自然科学图书  TP – Z','自然科学图书  N – TN','社会科学图书  I – K','读者自习区、研讨间','社会科学图书  F – H','社会科学图书  A – E、外文图书']
    for(let i=0;i<7;i++){
      line(c,302,65+54*i,792,65+54*i,1,'#b2b4ad')
      text(c,'L'+(7-i),305,91+54*i,24,'#a98758',600)
      text(c,areas[6-i],383,91+54*i,23,'#274542',500)
    }
  })
  for(let z of [-.5,4.5])plant(31.9,z,1.45,0,white)
  function guide(x,z,ya,words){
    box(x,3.15,z,3.81,.513,.087,0x685b4a,ya)
    for(let i of [-1,1])post(x+1.42*i*Math.cos(ya),3.65,z-1.42*i*Math.sin(ya),.009,.57,chrome,shine)
    for(let s of [-1,1])panel(x+s*.046*Math.sin(ya),3.159,z+s*.046*Math.cos(ya),3.76,.459,ya+(s<0?PI:0),482,58,label(words,'#455551','#f7f4e9',24,500))
  }
  guide(-18.27,1.34,-R,'咨询 · 借还     /     自助服务     /     书庭')
  guide(16.68,-3.56,0,'书庭     ·     READING COURT')
  guide(2.23,-5,0,'阅览空间     ·     READING ROOM')
  // Enquiry and self-service desk with recessed terminals
  const dx=-12.8,dz=8.43
  round(dx,.482,dz,7.76,.934,1.06,.154,0xf5f3ec)
  round(dx,.946,dz,7.86,.098,1.14,.046,0xd7c1a0,wood)
  for(let i=0;i<128;i++)box(dx-3.47+i*.0545,.487,dz-.548,.026,.664,.039,0xd9c8ae,0,wood)
  box(dx,.175,dz-.576,7.061,.027,.017,0xffdf9d,0,glow)
  panel(dx,.56,dz-.578,3.4,.38,PI,525,61,label('借  还  ·  咨  询      INFORMATION','#a58259','#fff7e5',28))
  footing(dx,dz,7.81,1.11)
  block(-12.38,9.31,.46,.5)
  spot('read','办理借阅',dx,dz-1.07,2.09,PI)
  for(let x of [-15.15,-12.8,-10.42]){
    box(x,1.015,dz,.27,.031,.197,graphite)
    post(x,1.136,dz,.031,.27,hem,shine)
    box(x,1.29,dz,.526,.334,.057,graphite)
    box(x,1.298,dz+.031,.497,.29,.011,0x78c0d2,0,glow)
    box(x,1.007,dz+.292,.427,.028,.158,black)
    volume(x-.625,.997,dz-.174,.214,.271,.035,pick(books))
    box(x+.457,1.024,dz-.32,.198,.069,.196,graphite)
    box(x+.457,1.062,dz-.32,.146,.011,.158,0xb8e3c1,0,glow)
  }
  for(let x of [-16.24,-9.37])plant(x,dz,.37,1,white,false)
  function kiosk(x,z,ya){
    const a=Math.sin(ya),b=Math.cos(ya)
    round(x,.052,z,.757,.104,.527,.04,hem,shine,ya)
    box(x,.553,z,.568,1,.295,white,ya)
    round(x,1.32,z,.762,.776,.186,.059,stone,solid,ya)
    panel(x+a*.099,1.372,z+b*.099,.662,.546,ya,220,182,(c,w,h)=>{
      fill(c,0,0,w,h,'#194f51')
      text(c,'中南大学图书馆',14,27,16,'#d8e8e5')
      text(c,'自助借还',14,72,31,'#faf7eb')
      fill(c,15,122,188,39,'#d6c49e')
      text(c,'请刷校园卡',110,141,19,'#204740',600,'center')
    })
    box(x+.19*a,.973,z+.19*b,.823,.063,.515,white,ya)
    box(x+.23*a,1.012,z+.23*b,.262,.018,.202,graphite,ya)
    box(x+.23*a,1.024,z+.23*b,.19,.009,.133,0x92ddad,ya,glow)
    footing(x,z,.841,.663)
    spot('read','自助借阅',x+a,z+b,1.32,ya)
  }
  kiosk(-21.46,9.42,-R)
  kiosk(-21.46,10.83,-R)
  kiosk(-21.46,12.24,-R)
  kiosk(-21.46,-4.83,-R)
  kiosk(-21.46,-6.24,-R)

  // Lecture and exhibition island. A campus avenue shown from directly overhead.
  function campusAvenue(c,w,h){
    const drawTree=(x,y,r,shade)=>{
      disk(c,x+r*.33,y+r*.5,r*1.05,'#102d23a5')
      for(let i=0;i<28;i++){
        const a=TAU*rnd(),s=r*Math.sqrt(rnd()),v=y+s*Math.cos(a),u=x+s*Math.sin(a),l=r*(.12+rnd()*.21)
        disk(c,u,v,l,shade)
        disk(c,u-l*.23,v-l*.32,l*.77,pick(['#82ad5088','#4a892f82','#c0d2646a']))
        for(let j=0;j<7;j++)disk(c,u+l*rnd(),v-l*rnd(),l*.24,pick(['#b0b94f66','#46652480','#d7d4796f']))
      }
    }
    fill(c,0,0,w,h,'#28432b')
    fill(c,0,h*.2,w,h*.57,'#b1bfa1')
    fill(c,0,h*.37,w,h*.24,'#747e79')
    line(c,0,h*.486,w,h*.486,2,'#ffe092')
    line(c,0,h*.503,w,h*.503,2,'#ffe092')
    for(let i=0;i<34;i++)for(let j of [0,1])line(c,i*38,h*(.421+j*.133),i*38+17,h*(.421+j*.133),1.5,'#f5f7ed')
    for(let j=0;j<15;j++){
      const x=w*rnd(),y=h*(.407+.15*(j%2))
      fill(c,x+2,y+3,24,12,'#424d47')
      fill(c,x,y,24,12,pick(['#edf2e3','#b7997d','#ca6444','#49535c']))
      fill(c,x+4,y+1,4,10,'#364242')
      fill(c,x+16,y+1,4,10,'#364242')
    }
    for(let i of [0,1])for(let j=0;j<45;j++){
      const y=h*(.23+.52*i)+rnd()*25-12
      drawTree(w*j/44,y,22+rnd()*16,pick(['#346926','#419029','#718f2a','#509233']))
      drawTree(w*j/44,h*(.11+.77*i)+rnd()*28-14,43+rnd()*17,pick(['#224531','#256428','#528425','#2a7235']))
    }
    fill(c,0,0,w,h,'#10343125')
    text(c,'麓 山 之 夏',w*.048,h*.18,h*.091,'#faf8e9',600)
    text(c,'A  L A N E  I N  S U M M E R',w*.05,h*.278,h*.029,'#f9f3df',500)
  }
  const printX=-6.13
  box(printX,1.935,29.871,15.08,3.87,.19,0xf8f8f7)
  box(printX,2.047,29.744,8.44,3.14,.087,0x725c46)
  panel(printX,2.046,29.684,8.31,3.017,PI,1178,425,campusAvenue)
  for(let x of [-12.17,.01])plant(x,28.44,1.51,0,white)
  for(let x of [-16.66,4.31]){
    for(let z of [15.07,20.67,26.27])shelf(x,z,x<0?R:-R,5,9)
  }
  function cubeSeat(x,z){
    const c=0xfcfcfb
    for(let y of [.067,.392])box(x,y,z,.691,.095,.483,c)
    for(let u of [-.29,.29])box(x+u,.233,z,.091,.278,.483,c)
    box(x,.019,z,.635,.038,.433,hem)
    footing(x,z,.699,.494,.64)
  }
  for(let r=0;r<5;r++)for(let j=0;j<8;j++){
    const x=printX+(j-3.5)*1.256+(j>3?.44:-.44),z=16.48+r*1.85
    cubeSeat(x,z)
    if((r===2&&j===6)||(r===3&&j===4))person(39+j,x,z,PI,true)
    else if(j===3||j===4||j===0||j===7)spot('sit','在展区坐下',x,z-.659,1.08,PI,[x,z,PI])
  }
  for(let z of [15.7,20.51,25.55]){
    box(-14.23,1.19,z,.332,2.377,1.576,0xf3f0ea)
    box(-14.23,.104,z,.791,.21,1.737,stone)
    footing(-14.23,z,.78,1.751)
    panel(-14.056,1.32,z,1.38,1.863,R,214,307,(c,w,h)=>{
      const j=z<18?0:z<22?1:2
      fill(c,0,0,w,h,['#36554c','#9f5734','#355461'][j])
      text(c,'0'+(j+1),17,64,74,'#eadcbb',400,'left','Georgia,serif')
      text(c,['山水之间','书香校园','湖畔四时'][j],18,145,34,'#fdfffe',500)
      line(c,17,176,196,176,1,'#e8f2ea')
      text(c,'中南大学  ·  主题摄影展',18,203,15,'#fff3d0',400)
      text(c,'潇湘校区图书馆',18,268,13,'#fff3d0',400)
    })
  }
  // Reading tables with book lights, study chairs, notebooks, laptops and thermos flasks
  function chair(x,z,side,patio=false){
    const c=patio?0x87603f:0xa8794b
    for(let u of [-.186,.186])for(let v of [-.191,.191])rod([x+u*1.12,.029,z+v*1.12],[x+u,.45,z+v],.019,patio?graphite:hem,shine)
    box(x,.426,z,.487,.066,.486,c,0,wood)
    const bz=z+side*.211
    for(let u of [-.202,.202])rod([x+u,.418,bz],[x+u,.852,bz+side*.074],.018,graphite,shine)
    if(patio){
      for(let j=0;j<4;j++)box(x,.59+j*.087,bz+side*(.02+.014*j),.462,.063,.032,c,0,wood,.15*side)
    }else box(x,.731,bz+side*.059,.482,.251,.044,0xa37c56,0,wood,.17*side)
    footing(x,z,.486,.555,.31)
  }
  function table(x,z,number){
    const w=4.42,d=1.51
    box(x,.726,z,w,.084,d,0xc99e6b,0,wood)
    box(x,.669,z,w-.11,.044,d-.104,0x725a37,0,wood)
    for(let i of [-1.989,0,1.989])for(let dz of [-.57,.57])box(x+i,.33,z+dz,.083,.66,.078,0x766353,0,shine)
    box(x,1.029,z,w-.13,.47,.064,0xc6bca7)
    box(x,1.273,z,w-.116,.043,.092,0x9e8d73)
    for(let dx of [-1.96,1.96]){
      post(x+dx,1.258,z,.023,.93,graphite,shine)
      post(x+dx,.798,z,.084,.04,graphite,shine)
    }
    box(x,1.718,z,4.174,.09,.253,0xa0845e,0,shine)
    box(x,1.67,z,4.123,.01,.22,0xffe6a3,0,glow)
    footing(x,z,w,d)
    for(let i=-1;i<=1;i++)for(let s of [-1,1]){
      const u=x+i*1.418,v=z+s*1.166,angle=s>0?0:PI
      chair(u,v,s)
      if(i===0&&s===1&&number%2===0)person(28+number,u,v,angle,true)
      else if(i!==0)spot('sit','落座自习',u,v+s*.76,1.076,angle,[u,v,angle])
      if(i===0&&s===1)laptop(u,.77,z+.471)
      else{
        volume(u,.77,z+s*.405,.215,.293,.042,pick(books))
        if(rnd()>.61)volume(u+.23,.77,z+s*.394,.215,.292,.044,pick(books))
        box(u-.237,.779,z+s*.49,.015,.015,.174,graphite)
      }
      if(rnd()>.73)tumbler(u+.506,.77,z+s*.19,pick([0x1b463b,0xfaf8eb,0x593c2f,0x649fbc]))
      box(u,1.01,z+s*.042,.142,.059,.013,white)
    }
  }
  let tableN=0
  for(let z of [-9.7,-16,-22.3])for(let x of [-13.73,-6.93,.19,7.27])table(x,z,tableN++)
  for(let x of [-26,-13.74,-6.95,.19,7.28,27.47])shelf(x,-28.872,0,6,8,0,true,false)
  for(let x of [-10.2,-3.26,3.77])for(let z of [-12.82,-19.13,-25.44])pier(x,z)
  for(let x of [8.93,15.57,22.25,28.99])for(let z of [13.27,19.79,26.32])shelf(x,z,R,5,6)
  for(let z of [-9.44,-17.2,-25.14])table(27.6,z,tableN++)
  for(let z of [-7,-13,-19,-25,7,14,21,28]){
    if(z!==-7)box(-6.24,L-.031,z,24.84,.066,.113,white,0,glow)
    box(27.5,L-.031,z,10.86,.066,.113,white,0,glow)
  }
  for(let x=-17.72;x<32;x+=2.72){
    box(x,L-.024,18.12,.078,.049,22.784,0xfffef8,0,glow)
    if(x<10.56||x>22.11)box(x,L-.024,-16.79,.076,.049,25.32,0xfff9ec,0,glow)
    for(let z of [12.4,22.78,27.35]){
      post(x+.48,L-.069,z,.113,.138,plaster)
      post(x+.48,L-.144,z,.072,.025,0xffeac7,glow)
    }
  }
  for(let x of [-14,-7,0,7,15,22,29])for(let z of [12.11,26.55])vent(x,z)
  for(let x of [-14,-7,0,7,27])for(let z of [-8.1,-20.18])vent(x,z)

  // Open planted lightwell with ribbon windows and walk-through glass threshold
  const sky=batch(new T.MeshBasicMaterial({toneMapped:false}),'天光 · 仅游戏')
  box(16.5,18.03,-17,11.32,.1,26.31,0xf1fbff,0,sky)
  const paving=canvas(1024,2048)
  paving.scale(1024/11,2048/26)
  fill(paving,0,0,11,26,'#403025')
  for(let i=0;i<55;i++)for(let j=-1;j<5;j++){
    const x=.2*i,z=j*5.2+(i%3)*1.7
    fill(paving,x+.003,z,.193,5.189,pick(['#87624d','#8b6453','#765139','#8f6a52','#7a5a49','#835f4b']))
    for(let n=0;n<21;n++){
      const u=x+.007+rnd()*.178,v=z+rnd()*5
      line(paving,u,v,u+.008,v+.15+rnd()*.81,.009,n%3?'#52381a1c':'#f1e8bc1e')
    }
    disk(paving,x+.043,z+.068,.012,'#443528');disk(paving,x+.164,z+.068,.012,'#443528')
  }
  function groundShade(x,z,w,d,opacity){
    paving.save();paving.translate(x-11,z+30);paving.scale(w,d)
    const g=paving.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,'rgba(27,19,14,'+opacity+')');g.addColorStop(.42,'rgba(27,19,14,'+opacity*.6+')');g.addColorStop(1,'rgba(17,12,8,0)')
    fill(paving,-1,-1,2,2,g);paving.restore()
  }
  for(let s of [11.2,21.8])groundShade(s,-17,1.3,19,.69)
  const boards=new T.Mesh(new T.PlaneGeometry(11,26),new T.MeshPhongMaterial({map:texture(paving),specular:0x343334,shininess:39}))
  boards.rotation.x=-R;boards.position.set(16.5,.016,-17);boards.name='书庭 · 木地板';group.add(boards)
  function curtain(x,z,ya,n,entry){
    const ca=Math.cos(ya),sa=Math.sin(ya)
    const part=(u,y,v,w,h,d,c,m=wall)=>box(x+ca*u+sa*v,y,z-sa*u+ca*v,w,h,d,c,ya,m)
    const width=(n===10?11:26)/n
    for(let j=0;j<n;j++){
      const u=(j-(n-1)/2)*width,open=entry&&Math.abs(u)<2.19
      if(!open){
        part(u,1.976,0,width,3.932,.042,0xb5d4de,glass)
        part(u,.125,0,width,.25,.177,ash)
        part(u,1.966,-width*.012,.072,3.94,.165,graphite,shine)
        part(u,3.219,0,width,.083,.13,graphite,shine)
      }
      for(let k=0;k<3;k++){
        const y=4+k*4.31
        part(u,y+.93,0,width-.016,1.839,.174,plaster)
        part(u,y+3.09,-.098,width-.005,2.439,.037,pick([0x4c5e64,0x6a8088,0x63737b,0x516673]),shine)
        part(u-width/2,y+3.093,-.039,.055,2.461,.094,graphite,shine)
        part(u,y+3.763,-.039,width,.061,.083,graphite,shine)
        part(u,y+4.309,.073,width,.142,.35,0xe1ded8)
        part(u,y+4.122,.031,width-.021,.033,.032,0xffdfa4,glow)
        if((j+2*k)%6===0)part(u,y+3.974,-.055,.7,.046,.036,0xffebba,glow)
      }
      part(u,17.421,.018,width-.016,.826,.227,white)
    }
    if(entry){
      for(let s of [-1,1]){
        part(s*2.284,1.947,.022,.177,3.893,.24,chrome,shine)
        part(s*2.993,1.913,.139,1.42,3.79,.04,0xd1e7ed,glass)
      }
    }
    part(0,3.857,0,n*width,.174,.39,stone)
    part(0,17.877,0,n*width,.093,.57,hem)
  }
  curtain(11,-17,R,20,false);curtain(22,-17,-R,20,false)
  curtain(16.5,-30,0,10,false);curtain(16.5,-4,PI,10,true)
  block(11,-17,.29,26);block(22,-17,.29,26)
  for(let x of [12.648,20.352])block(x,-4,3.296,.39)
  function bistro(x,z,canopy,side){
    groundShade(x,z,1.641,2.388,.66)
    groundShade(x+.64,z-.3,2,1.89,canopy?.58:.16)
    for(let s of [-.56,.56])for(let v of [-.46,.46])groundShade(x+s,z+v,.146,.171,.64)
    for(let s of [-1,1])for(let u of [-.206,.206])for(let v of [-.22,.22])groundShade(x+u,z+s*.953+v,.095,.14,.78)
    box(x,.743,z,1.33,.039,1.12,graphite,0,shine)
    for(let i=0;i<9;i++)box(x,.773,z-.51+i*.127,1.388,.053,.121,0xa47753,0,wood)
    for(let s of [-.55,.55])for(let v of [-.451,.451])box(x+s,.378,z+v,.047,.75,.047,graphite,0,shine)
    footing(x,z,1.386,1.148)
    chair(x,z-.953,-1,true);chair(x,z+.953,1,true)
    spot('sit','坐在书庭',x+side*.848,z+.986,1.23,0,[x,z+.953,0])
    volume(x-.33,.804,z+.26,.221,.271,.031,0x31534a)
    tumbler(x+.36,.804,z+.26,0xe7e6de)
    if(!canopy)return
    post(x,1.436,z,.035,2.89,0xa78155,wood)
    post(x,.06,z,.294,.095,graphite,shine)
    const rr=1.975
    const cloth=new T.ConeGeometry(rr,.696,10,1,true)
    const umbrellaColor=0xfaf1db
    matte.add(cloth,x,2.626,z,1,1,1,unit,umbrellaColor)
    for(let i=0;i<10;i++){
      const a=i*TAU/10,dx=Math.sin(a)*rr,dz=Math.cos(a)*rr
      rod([x,2.921,z],[x+dx,2.257,z+dz],.014,0xa28760,wood)
      rod([x,2.24,z],[x+.49*dx,2.568,z+.49*dz],.011,0x7d6848,wood)
      box(x+Math.sin(a+PI/10)*rr*.951,2.215,z+Math.cos(a+PI/10)*rr*.951,1.224,.134,.012,umbrellaColor,a+PI/10,matte)
    }
    post(x,2.994,z,.053,.105,0xb99166,wood)
  }
  for(let s of [-1,1]){
    const x=16.5+s*3.13
    bistro(x,-8.03,s<0,-s);bistro(x,-12.14,s>0,-s);bistro(x,-17.19,s<0,-s);bistro(x,-23.25,s>0,-s)
    for(let z of [-6,-14.66,-20.23,-26.69]){
      const u=16.5+s*4.45
      box(u,.377,z,1.041,.684,1.705,0x5c4129,0,wood)
      for(let i=0;i<5;i++)box(u,.121+.128*i,z,1.086,.108,1.746,0x8a6039,0,wood)
      box(u,.736,z,1.08,.046,1.79,0xc39f78,0,wood)
      box(u,.764,z,.937,.026,1.623,0x403221)
      for(let i=0;i<22;i++){
        const a=rnd()*TAU,r=rnd()*.47
        const xx=u+Math.cos(a)*r,zz=z+Math.sin(a)*r*1.48
        for(let j=-1;j<=1;j++)branches.add(paper,xx,.906,zz,.342,.48,1,rot(a+j*.5,.8*rnd(),j*.6),pick([0x90b159,0x507d41,0x509543]))
        if(i%2===0)matte.add(leaf,xx,1.18,zz,.061,.043,.059,unit,pick([0xf0c5ce,0xffdce1,0xfffaf7]))
      }
      if(z===-20.23||z===-6&&s>0)foliage(u-s*.18,z,.912,.78)
      block(u,z,1.08,1.79);groundShade(u,z,1.36,2,.88)
    }
  }
  const bulbs=[]
  for(let i=0;i<7;i++){
    let last=[11,4.92,-5-i*3.33]
    for(let j=1;j<=19;j++){
      const f=j/19,x=11+f*11,y=4.92-1.52*Math.sin(f*PI),z=-5-i*3.33-f*2.25
      rod(last,[x,y,z],.01,0x312f2a)
      post(x,y-.063,z,.018,.13,graphite)
      sphere(x,y-.166,z,.047,0xffdf87,glow)
      bulbs.push(x,y-.166,z)
      last=[x,y,z]
    }
  }
  person(48,13.37,-9,PI,true)
  person(74,19.63,-13.093,PI,true)
  person(59,-28.92,4.93,R)
  person(32,-21.41,18.75,-R)
  person(96,6.68,18.42,-R)
  for(let p of people)if(p.x>11&&p.x<22&&p.z< -4)groundShade(p.x,p.z,.93,1.18,.68)
  else pool(p.x,p.z,.727,.826,'#1f151088')
  // Timber batten feature with the name of the reading court
  box(16.5,2.04,-29.78,6.62,3.54,.26,0xb2936e,0,wood)
  for(let j=0;j<58;j++)box(13.28+j*.113,2.041,-29.58,.038,3.46,.135,0x785134,0,wood)
  box(16.5,1.882,-29.456,3.273,1.224,.125,0x34594c)
  panel(16.5,1.88,-29.389,3.24,1.204,0,424,157,(c,w,h)=>{
    fill(c,0,0,w,h,'#355548');text(c,'书   庭',w/2,59,58,'#fffce6',500,'center','KaiTi,serif')
    text(c,'R  E  A  D  I  N  G      C  O  U  R  T',w/2,118,14,'#e8cd96',500,'center')
  })
  block(16.5,-29.72,6.64,.68)
  for(let x of [13.83,19.17])plant(x,-28.81,1.594,0,white)
  // Grazing keylight and warm fixtures
  const key=new T.DirectionalLight(0xfff8ed,1.78)
  key.position.set(-4,7.3,2.6);group.add(key)
  const fillLight=new T.DirectionalLight(0xe1efff,.93)
  fillLight.position.set(6,3,-5);group.add(fillLight)
  light(-25.9,6.83,-9.46,0xffdfb9,37,14.74)
  light(-29,5.75,3.1,0xf8fdff,64,19.84)
  light(-9,3.21,10,0xffdfa7,22,10)
  const courtLight=light(15.47,5.03,-12.6,0xffdbab,43,18.51)
  const corona=canvas(96,96),halo=corona.createRadialGradient(48,48,0,48,48,48)
  halo.addColorStop(0,'#fffffaff');halo.addColorStop(.1,'#ffffecca');halo.addColorStop(.27,'#ffcc7047');halo.addColorStop(.63,'#ffb04712');halo.addColorStop(1,'#ffaf4400')
  fill(corona,0,0,96,96,halo)
  const points=new T.BufferGeometry()
  points.setAttribute('position',new T.Float32BufferAttribute(bulbs,3))
  const sparks=new T.PointsMaterial({map:texture(corona),size:1.1,toneMapped:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const cluster=new T.Points(points,sparks)
  cluster.name='庭院灯晕 · 仅游戏';cluster.userData.hallPreview=true;cluster.renderOrder=3;group.add(cluster)
  extraAssets.push(points,sparks,sparks.map)
  const dayAmount={value:1}
  // Inverse-square strip banks approximated on the static architectural finishes.
  // Restrict falloff to the occupied levels so the gallery still reads as a separate volume.
  function indirect(shader){
    shader.uniforms.xxDay=dayAmount
    shader.vertexShader='varying vec3 xxRoomPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nxxRoomPos=position;')
    shader.fragmentShader='varying vec3 xxRoomPos; uniform float xxDay;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 p=xxRoomPos;
      float high=1.0 - smoothstep(-20.5,-19.9,p.x);
      float terrace=step(10.7,p.x)*step(p.x,22.3)*step(p.z,-3.85);
      float ceiling=mix(3.95,8.6,high);
      float edge=min(32.98-abs(p.x),29.89-abs(p.z));
      float threshold=smoothstep(.02,.64,p.y);
      float head=smoothstep(.0,.91,abs(p.y-ceiling));
      float shade=(.61+.39*threshold)*(.74+.26*smoothstep(.0,.93,edge));
      float gallery=1.-.14*(1.-head)*(1.-step(ceiling-.06,p.y));
      float band=abs(fract((p.x+31.25)/1.9+.5)-.5);
      float bright=mix(.16,.87,high)*(1.-smoothstep(.0,.24,band));
      float bounce=step(ceiling-.06,p.y)*step(p.y,ceiling+.14)*(.31+bright);
      float grad=sin(p.z*.93)*.038+sin(p.x*1.11)*.041;
      outgoingLight*=shade*gallery*(.92+grad+bounce);
      outgoingLight*=mix(vec3(1.),vec3(1.04,1.012,.96),1.-high);
      outgoingLight*=mix(vec3(1.),mix(vec3(.66,.47,.31),vec3(.091,.15,.3),smoothstep(1.,9.,p.y)),terrace*(1.-xxDay));
      #include <opaque_fragment>
    `)
  }
  wall.material.onBeforeCompile=indirect
  solid.material.onBeforeCompile=indirect
  wood.material.onBeforeCompile=indirect
  shine.material.onBeforeCompile=indirect
  matte.material.onBeforeCompile=indirect
  // Reflected static architecture under a single translucent polished tile plane. No per-frame FBO.
  for(const b of batches)b.flush(group)
  const reflection=new T.Group();reflection.name='地坪反射 · 仅游戏';reflection.scale.y=-1
  reflection.userData.hallPreview=true
  const mirrored=[wall,glow,lit,solid,wood,daylight,spines,matte,shine,branches]
  for(const obj of group.children){
    if(!obj.isMesh)continue
    if(obj.material===daymat||obj.material===sky.material)obj.userData.hallPreview=true
    if(!mirrored.some(b=>b.material===obj.material)&&obj.name!=='室内标识')continue
    const mir=new T.MeshBasicMaterial({map:obj.material.map,vertexColors:true,toneMapped:false,side:obj.material.side,alphaTest:obj.material.alphaTest})
    if(obj.material===daymat)mir.color=daymat.color
    if(obj.material===wall.material)mir.color.setRGB(.55,.56,.57)
    const proxy=new T.Mesh(obj.geometry,mir)
    proxy.name='反射 · '+obj.name;reflection.add(proxy)
  }
  group.add(reflection)
  const floorMat=new T.MeshPhongMaterial({map:texture(floor),specular:0x343333,shininess:60,opacity:.798,transparent:true,depthWrite:false})
  floorMat.color.setRGB(.854,.854,.854)
  const tile=new T.Mesh(new T.PlaneGeometry(W,D),floorMat)
  tile.rotation.x=-R;tile.name='水磨石 · 通体地砖';tile.renderOrder=-2;tile.userData.hallFloor=true
  group.add(tile)
  const prev={light:-1}
  clock.push(hour=>{
    const t=clamp(Math.min(hour-5.55,19.76-hour)*.75,0,1)
    if(Math.abs(t-prev.light)<.003)return
    prev.light=t
    dayAmount.value=t
    courtLight.intensity=25+27*t
    sparks.opacity=1-.69*t
    boards.material.color.setRGB(.49+.51*t,.36+.64*t,.31+.69*t)
    key.intensity=1.39+.39*t;fillLight.intensity=.59+.34*t
    daymat.color.setRGB(.029+1.21*t,.047+1.208*t,.099+1.179*t)
    sky.material.color.setRGB(.012+1.11*t,.037+1.1*t,.118+1.07*t)
  })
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
  const cameraCeiling=(x,z)=>x< -22.5?8.2:x>13&&x<20&&z< -6?8:3.68
  return {group,spawn,bounds,boxes,spots,people,targets,update,dispose,cameraCeiling}
}

