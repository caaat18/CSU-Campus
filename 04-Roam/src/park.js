import * as T from 'three'
const deg = Math.PI*2
let seed
function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function foliageMask(){
 seed=608
 const c=document.createElement('canvas');c.width=c.height=256
 const g=c.getContext('2d')
 function branch(x,y,len,angle,n){
  const a=x+len*Math.cos(angle),b=y+len*Math.sin(angle)
  if(n>0){
   g.strokeStyle='#bdd594';g.lineWidth=.45+n*.29;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
  }
  if(n>0){
   for(const s of [-1,1])branch(a,b,len*(.62+.14*r()),angle+s*(.15+r()*.8),n-1)
   if(n%2===0)branch(a,b,.73*len,angle+.14*r(),n-1)
  }else for(let i=0;i<13;i++){
   let l=.69+r()*.31
   g.fillStyle='rgb('+[236*l,255*l,211*l].join(',')+')'
   g.beginPath();g.ellipse(a+r()*34-17,b+r()*32-16,3+5*r(),1.45+2.25*r(),angle+2*r()-1,0,deg);g.fill()
  }
 }
 for(let i=0;i<7;i++)branch(128,137,33,deg*i/7,3)
 const t=new T.CanvasTexture(c);t.anisotropy=2;return t
}
const treeColor=[0x547439,0xb53b5c,0x63863e,0x8aa147,0x698847,0xac462f,0x486944]
function plant(type,level,leaves=false){
 seed=987+type*120
 const pos=[],col=[],uv=[],tufts=[]
 const tint=new T.Color(treeColor[type]), bark=new T.Color(0x705340),shrub=type<=1
 function pt(x,y,z,c,u=0,v=0){
  pos.push(x,y,z);col.push(c.r,c.g,c.b);uv.push(u,v)
 }
 function stick(a,b,d,e,c){
  if(leaves)return
  const up=b.clone().sub(a).normalize(),s=new T.Vector3(.18,.14,1).cross(up).normalize(),t=s.clone().cross(up)
  const n=level===0?7:4
  let prevA,prevB
  for(let i=0;i<=n;i++){
   let dir=s.clone().multiplyScalar(Math.cos(deg*i/n)).addScaledVector(t,Math.sin(deg*i/n))
   let va=a.clone().addScaledVector(dir,d),vb=b.clone().addScaledVector(dir,e)
   if(i){for(const vert of [prevA,prevB,vb,vb,va,prevA])pt(vert.x,vert.y,vert.z,c)}
   prevA=va;prevB=vb
  }
 }
 function tuft(x,y,z,dx,dy,dz,c){
  tufts.push([pos.length/3,x,y,z,dx,dy,dz])
  if(leaves){
   for(let K=0;K<5;K++){
    let a=K*2.4+x*32,v=.68+.83*r()
    let qx=x+dx*.73*Math.cos(a),qz=z+dz*.73*Math.sin(a),qy=y+dy*(r()*.95-.32)
    for(let [l,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
     const i=l*Math.sin(a)+b*Math.cos(a)*Math.cos(v),j=-l*Math.cos(a)+b*Math.sin(a)*Math.cos(v)
     pt(qx+i*dx*.94,qy+b*dy*1.06*Math.sin(v),qz+j*dz*.94,c,(l+1)/2,(b+1)/2)
    }
   }
   tufts[tufts.length-1].push(pos.length/3)
   return
  }
  const n=level>=2?5:6,ln=level?3:4
  let prev
  for(let j=0;j<=ln;j++){
   const b=Math.PI*(j/ln-.5),row=[]
   for(let i=0;i<n;i++){
    const a=deg*(i+.34*j)/n,h=Math.sin(b),f=(.82+.42*r())*Math.cos(b),k=c.clone().multiplyScalar((.61+h*.22+r()*.33))
    row.push([x+dx*f*Math.cos(a),y+dy*h,z+dz*f*Math.sin(a),k])
   }
   if(prev)for(let i=0;i<n;i++){
    const l=(i+1)%n
    if(j>1)for(let p of [prev[i],row[i],prev[l]])pt(...p)
    if(j<ln)for(let p of [row[i],row[l],prev[l]])pt(...p)
   }
   prev=row
  }
  tufts[tufts.length-1].push(pos.length/3)
 }
 const V=(x,y,z)=>new T.Vector3(x,y,z)
 if(!shrub&&level!==3){
  const p=V(.002,.36,-.002)
  stick(V(0,-.045,0),p,.024,.014,bark)
  stick(p,V(.015,.8,.008),.015,.005,bark)
  if(level===0)stick(V(0,-.025,0),V(.0007,.12,-.0007),.025,.022,new T.Color(0xd0cdc0))
 }
 // Aerial distant trees retain real positions with one low-poly crown per tree.
 if(level===3){
  const radius=type===4?.21:.43
  if(!shrub)stick(V(0,-.045,0),V(.013,.44,0),.027,.012,bark)
  tuft(.01,shrub?.48:.65,0,radius,shrub?.48:.37,radius,tint)
 }
 const N=level===0?(shrub?11:26):level===1?14:level===3?0:6
 for(let i=0;i<N;i++){
  // Use the same branch anchors in the wood and alpha-tested leaf passes.
  seed=987+type*120+Math.imul(i,31943)
  const j=i/N,a=2.39996*i,l=(shrub?.35:type===4?.115:.265)*Math.sqrt(1-j)*(.6+r()*.65),x=Math.sin(a)*l,z=Math.cos(a)*l
  const y=(shrub?.297:type===3?.488:.526)+j*(shrub?.42:.36)+(r()-.5)*.105
  if(level===0&&!shrub)stick(V(.003,.26+j*.4,0),V(x,y,z),.009,.002,bark)
  let d=(shrub?.395:type===4?.133:.176)*(.89+r()*.39)*(level===2?1.38:1)
  let e=type===3&&j<.44?.226:shrub?.32:type===4?.206:.168
  const tc=tint.clone().multiplyScalar((.64+j*.46+r()*.33)*(leaves?1.46:1));tc.r*=.84+r()*.39
  tuft(x,y,z,d,e,z?d*.96:d,tc)
  if(type===3&&i<N*.55&&level===0&&!leaves)for(let q=0;q<12;q++){
   const w=x+r()*.17-.085,v=z+r()*.17-.085
   stick(V(w,y,v),V(w+.019,.10+.26*r(),v-.015),.0041,.0012,tc)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
 if(leaves)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.computeVertexNormals()
 // Round crown normals without smoothing bark or branches into the foliage.
 if(level!==3){
  const n=geo.attributes.normal,t=new T.Vector3()
  for(const [start,x,y,z,dx,dy,dz,end] of tufts)for(let j=start;j<end;j++){
   t.set((pos[3*j]-x)/dx,(pos[3*j+1]-y)/dy+.18,(pos[3*j+2]-z)/dz).normalize()
   n.setXYZ(j,t.x,t.y,t.z)
  }
 }
 return geo
}
export function glowTexture(){
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 for(let [d,o] of [[0,1],[.055,.87],[.12,.4],[.27,.137],[.59,.04],[1,0]])g.addColorStop(d,'rgba(255,255,255,'+o+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(c)
}
export function makePark(trees,lights){
 const group=new T.Group(),time={value:0},wind={value:.03},snow={value:0},leaf=foliageMask()
 const materials=[false,true].map(detail=>{
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:detail?leaf:null,alphaTest:detail?.38:0})
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{roamTime:time,wind,snow})
   s.vertexShader='uniform float roamTime,wind,snow;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float flex=smoothstep(.24,1.,position.y);
    transformed.x+=flex*wind*sin(2.4*roamTime+position.y*2.9+instanceMatrix[3].z);
    transformed.z+=flex*wind*.36*sin(1.78*roamTime+instanceMatrix[3].x);
    vColor.rgb=mix(vColor.rgb,vec3(.83,.91,.99),snow*flex*max(.0,normal.y*.8+.27));
   `)
  }
  return m
 })
 const sets=[],matrix=new T.Object3D(),c=new T.Color()
 for(let i=0;i<7;i++){
  const cap=[154,210,385,113,[900,300,5200,600,1200,800,3600][i]]
  sets[i]=cap.map((limit,j)=>{
   const mesh=new T.InstancedMesh(plant(i,j===3?0:j===4?3:j,j===3),materials[j===3?1:0],limit)
   mesh.frustumCulled=false;mesh.count=0;mesh.castShadow=j<2;mesh.receiveShadow=true
   const tint=new T.InstancedBufferAttribute(new Float32Array(limit*3),3);mesh.instanceColor=tint
   group.add(mesh);return mesh
  })
 }
 const tex=glowTexture(),bulbs=new T.BufferGeometry()
 const pp=[]
 for(let i=0;i<lights.length;i+=3)pp.push(lights[i]/10,lights[i+1]/50-.03,lights[i+2]/10)
 bulbs.setAttribute('position',new T.Float32BufferAttribute(pp,3))
 const halos=new T.Points(bulbs,new T.PointsMaterial({color:0xffcf83,size:3.97,transparent:true,depthWrite:false,map:tex,blending:T.AdditiveBlending}))
 group.add(halos)
 const lamps=Array.from({length:4},()=>new T.PointLight(0xffcc89,0,15,1.85))
 lamps.forEach(l=>group.add(l))
 let lastX=9999,lastZ=9999,lastQ=-1,lastAir=0,sorted=[]
 function update(x,z,q,t,light,snowfall,blow){
  time.value=t;wind.value=blow;snow.value=snowfall
  halos.visible=light>.025;halos.material.opacity=light*.78
  const air=group.userData.sky||0
  if(Math.abs(x-lastX)+Math.abs(z-lastZ)>(air?12:4)||q!==lastQ||air!==lastAir){
   lastX=x;lastZ=z;lastQ=q;lastAir=air
   sets.forEach(row=>row.forEach(o=>o.count=0))
   const a=[.66,1,1.26][q],list=[]
   for(let i=0;i<trees.length;i+=5){
    const X=trees[i]*.1,Z=trees[i+2]*.1,d=Math.hypot(x-X,z-Z)/a
    if(d<(trees[i+3]<250?(air?145:107):(air?808:279)))list.push([d,i,X,Z])
   }
   list.sort((a,b)=>a[0]-b[0])
   const put=(mesh)=>{
    if(mesh.count>=mesh.instanceMatrix.count)return
    mesh.setMatrixAt(mesh.count,matrix.matrix);mesh.setColorAt(mesh.count++,c)
   }
   for(let [d,i,X,Z] of list){
    const h=trees[i+3]/100,ty=trees[i+4]
    matrix.position.set(X,trees[i+1]/50-.04,Z);matrix.scale.set(h*(.93+.15*Math.sin(i)),h,h)
    matrix.rotation.y=i*8.19;matrix.updateMatrix()
    c.setRGB(.8+.32*Math.sin(i*63),.89+.18*Math.sin(i),.82+.26*Math.cos(i*.4))
    const range=air?Math.hypot(d,air):d
    put(sets[ty][range<34?0:range<91?1:air&&range>147?4:2])
    if(q&&range<65)put(sets[ty][3])
   }
   sets.forEach(row=>row.forEach(o=>{
    o.visible=o.count>0;o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true
   }))
   sorted=[]
   for(let i=0;i<pp.length;i+=3){
    const d=Math.abs(x-pp[i])+Math.abs(z-pp[i+2]);if(d<28&&pp[i+1]<80)sorted.push([d,i])
   }
   sorted.sort((a,b)=>a[0]-b[0]);sorted=sorted.slice(0,4)
  }
  lamps.forEach((l,j)=>{
   const a=sorted[j]
   l.intensity=a&&j<q+2?light*48:0
   if(a){const i=a[1];l.position.set(pp[i],pp[i+1]-.38,pp[i+2])}
  })
 }
 return {group,update,dispose(){
  sets.forEach(row=>row.forEach(o=>{o.geometry.dispose();o.dispose()}))
  leaf.dispose();materials.forEach(m=>m.dispose());tex.dispose();bulbs.dispose();halos.material.dispose()
 }}
}
