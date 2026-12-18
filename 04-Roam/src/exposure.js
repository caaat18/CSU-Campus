import * as T from 'three'
import {openZone} from './zone.js'
import {daylight} from './light.js'
import {campuses} from './places.js'
const renderer=new T.WebGLRenderer({canvas:document.getElementById('game'),antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.setSize(innerWidth,innerHeight)
const cam=new T.PerspectiveCamera(66,innerWidth/innerHeight,.035,2000),scene=new T.Scene()
scene.add(cam)
const sky=daylight(scene,renderer,cam)
let zone=null
const s={weather:'晴日',hour:15.4,quality:1}
document.getElementById('init').style.display='none'
window.show=async function(id,n,h=15.4,w='晴日',wet=null){
 if(!zone||zone.H.id!==id){
  if(zone){scene.remove(zone.root);zone.dispose()}
  zone=await openZone(id,sky.material,()=>{})
  scene.add(zone.root)
 }
 const p=campuses.find(k=>k.id===id).places[n],g=zone.ground(p.x,p.z)
 cam.position.set(p.x,g+1.63,p.z);cam.rotation.set(p.pitch,p.yaw,0,'YXZ');cam.updateMatrixWorld()
 s.hour=h;s.weather=w
 const {night,wind,snow}=sky.update(s,12)
 zone.update(p.x,p.z,s.quality,12,night,snow,wind)
 if(wet!==null)sky.reflect(wet,2,zone)
 else sky.U.reflecting.value=0
 renderer.render(scene,cam)
 const info=renderer.info.render
 return [p.name,g,info.calls,info.triangles,renderer.info.memory.geometries]
}
