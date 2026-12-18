const esbuild=require('esbuild'),path=require('path'),fs=require('fs')
const {chromium}=require('playwright-core')
const dir=path.resolve(__dirname,'../work'),args=process.argv.slice(2)
fs.mkdirSync(dir,{recursive:true})
const code=esbuild.buildSync({stdin:{contents:`
import * as T from 'three'
import {createXxHall} from '../src/xxhall.js'
import {makeHuman} from '../src/actors.js'
import {activities} from '../src/life.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
window.begin=()=>{
  const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:false})
  gl.setSize(1280,720)
  gl.outputColorSpace=T.SRGBColorSpace
  gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.12
  document.body.appendChild(gl.domElement)
  const sc=new T.Scene();sc.background=new T.Color(0x1a2534)
  sc.add(new T.HemisphereLight(0xffffff,0xffffff,1.25))
  const cam=new T.PerspectiveCamera(66,16/9,.035,160)
  let start=performance.now()
  const room=createXxHall()
  window.room=room
  let choice=[],seat=null,exit=0,saves=0
  const state={flags:{},room:'library',coins:0,ride:false,seated:null}
  const act=activities(state,{scene:new T.Scene(),camera:cam,hands:new T.Group(),hero:new T.Group(),
    open:(a,b,options)=>choice=options,seat:p=>seat=p,leave:()=>exit++,play:()=>{},save:()=>saves++,toast:()=>{}})
  const counts={sit:0,read:0,exit:0}
  for(const p of room.spots){
    seat=null;choice=[]
    state.target={kind:'indoor',p}
    act.action()
    if(p.kind==='read'){
      const j=counts.read%4
      choice[j].run()
      choice[0].run()
      if(!state.flags['book'+j])throw Error('No reading record')
    }else if(p.kind==='sit'){
      if(!seat||seat.length!==3||!seat.every(Number.isFinite))throw Error('Invalid seat')
      if(room.people.some(q=>Math.hypot(q.x-seat[0],q.z-seat[1])<.34))throw Error('Seat occupied')
      state.seated=seat;act.action();state.seated=null
      if(seat)throw Error('Seat not released')
    }
    counts[p.kind]++
  }
  if(exit!==1||saves!==4||state.coins!==40)throw Error('Bad room event')
  console.log('Verified triggers: '+JSON.stringify(counts)+'; awards '+state.coins+'; saves '+saves)
  console.log('Created hall in '+Math.round(performance.now()-start)+' ms')
  sc.add(room.group)
  for(const p of room.people){
    const model=makeHuman(p.seed)
    model.position.set(p.x,0,p.z);model.rotation.y=p.yaw
    model.userData.animate({time:2,dt:.05,item:0,speed:0,ride:false,sit:p.sit,run:false,turn:0,kick:0,aim:0,reload:0,jump:false,chat:false})
    sc.add(model)
  }
  window.view=([x=room.spawn[0],z=room.spawn[1],yaw=0,pitch=-.04,hour=14,eye=1.64,fov=66])=>{
    cam.position.set(x,eye,z);cam.rotation.set(pitch,yaw,0,'YXZ');cam.fov=fov;cam.updateProjectionMatrix()
    room.update(1,.016,hour)
    const t=performance.now()
    gl.render(sc,cam)
    return {ms:Math.round(performance.now()-t),...gl.info.render,...gl.info.memory}
  }
  window.exportGLB=async ()=>{
    const model=new T.Group()
    for(let o of room.group.children){
      if(!o.isMesh||o.userData.hallPreview)continue
      const c=o.clone(false);let m=c.material,isGlass=m.transparent&&!o.userData.hallFloor
      let mat=new T.MeshStandardMaterial({vertexColors:m.vertexColors,map:m.map,opacity:isGlass?m.opacity:1,transparent:isGlass,side:m.side,color:m.color,alphaTest:m.alphaTest})
      mat.name=o.name
      mat.roughness=o.userData.hallFloor?.235:isGlass?.097:o.name==='金属'?.27:.66
      mat.metalness=o.name==='金属'?.68:.016
      if(o.name==='灯具'||o.name==='柔光与灯槽'){mat.emissive.set(0xfff8e9);mat.emissiveIntensity=5.67}
      if(o.name==='室内标识'){mat.emissive.set(0xffffff);mat.emissiveIntensity=.27;mat.emissiveMap=mat.map}
      c.material=mat;model.add(c)
    }
    model.updateMatrixWorld(true)
    const binary=await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:true,maxTextureSize:2048})
    window.raw=new Uint8Array(binary)
    return raw.length
  }
}
`,resolveDir:__dirname},bundle:true,format:'iife',write:false}).outputFiles[0].text
const views={
 arrival:[],tree:[-26.44,-4.86,0,.145,16,1.64,60],
 desk:[-12.8,4,Math.PI,-.05,14,1.64,60],
 pillars:[-14.93,2,-Math.PI/2,0,16,1.64,60],
 stacks:[12.75,8.99,Math.PI,-.03,16,1.64,56],
 exhibition:[-6.2,13.98,Math.PI,-.08,14,1.61,58],
 seats:[-10.93,-6.2,-.25,-.15,17,1.64,64],
 court:[16.49,-5.33,0,.13,15,1.58,68],
 night:[16.42,-19.76,Math.PI,.14,21,1.6,64],
 door:[-32.5,0,-1.68,.01,17,1.61,58],
 exit:[-26.5,0,Math.PI/2,.087,14,1.67,58],
 aisle:[-22.84,12,.151,.024,19,1.63,56]
}
function audit(room){
  const {bounds:[l,u,a,b],boxes,spots,people,spawn}=room
  const r=.224,step=.25,w=Math.ceil((u-l)/step),h=Math.ceil((b-a)/step)
  const seen=new Uint8Array(w*h)
  for(let [x0,x1,z0,z1] of boxes){
    for(let z=Math.max(0,Math.ceil((z0-r-a)/step));z<h&&z<(z1+r-a)/step;z++)
      for(let x=Math.max(0,Math.ceil((x0-r-l)/step));x<w&&x<(x1+r-l)/step;x++)seen[z*w+x]=1
  }
  const s=Math.round((spawn[0]-l)/step)+Math.round((spawn[1]-a)/step)*w
  if(seen[s])throw Error('spawn blocked')
  const q=[s];seen[s]=2
  for(let i=0;i<q.length;i++){
    const c=q[i]
    for(let j of [c-1,c+1,c-w,c+w])if(seen[j]===0&&Math.abs(j%w-c%w)<=1){seen[j]=2;q.push(j)}
  }
  const reach=new Set()
  for(let j of q){
    let best=-1,dist=Infinity
    for(let i=0;i<spots.length;i++){
      const p=spots[i],d=Math.hypot(p.x-(l+j%w*step),p.z-(a+Math.floor(j/w)*step))
      if(d>p.r)continue
      let s=d+(p.kind==='exit'?.48:0)
      if(s<dist){best=i;dist=s}
    }
    if(best!==-1)reach.add(best)
  }
  const unreachable=spots.filter((p,i)=>!reach.has(i))
  console.log('Walkable m²:',q.length*step*step,'obstacles',boxes.length,'NPC',people.length,'reachable spots',reach.size+'/'+spots.length,'blocked',unreachable)
  if(unreachable.length)process.exitCode=1
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio','--disable-extensions','--disable-background-networking','--enable-unsafe-swiftshader']})
 try{
   const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1})
   page.on('pageerror',e=>console.log('ERR',e.message))
   page.on('console',m=>console.log(m.text().slice(0,240)))
   await page.setContent('<body style="margin:0"></body>')
   await page.addScriptTag({content:code})
   await page.evaluate(()=>begin())
   const info=await page.evaluate(()=>({spawn:room.spawn,spots:room.spots,bounds:room.bounds,boxes:room.boxes,people:room.people}))
   audit(info)
   if(args.includes('--glb')){
     const n=await page.evaluate(()=>exportGLB())
     const f=fs.openSync(path.join(dir,'hall.glb'),'w')
     try{
       for(let k=0;k<n;k+=768*1024){
         const str=await page.evaluate(k=>{
           let str='',end=Math.min(k+768*1024,raw.length)
           for(let j=k;j<end;j+=8192)str+=String.fromCharCode(...raw.subarray(j,j+8192))
           return btoa(str)
         },k)
         fs.writeSync(f,Buffer.from(str,'base64'))
       }
     }finally{fs.closeSync(f)}
     fs.writeFileSync(path.join(dir,'hall.json'),JSON.stringify({...info,views},null,2))
     console.log('GLB bytes',n)
   }
   for(let [name,cfg] of Object.entries(views))if(!args.length||args.includes(name)||args.includes('--all')){
     const stats=await page.evaluate(cfg=>view(cfg),cfg)
     console.log(name,stats)
     await page.screenshot({type:'jpeg',quality:93,path:path.join(dir,'hall-'+name+'.jpg')})
   }
   await page.evaluate(()=>room.dispose())
 }finally{await browser.close()}
})()
