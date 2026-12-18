// Traverse four ways under power. W is held continuously. Only heading changes.
require('./play.cjs')(async({go,ev,key,snap,wait,assert,page})=>{
 for(const [i,dir,id,idx] of [[1,1,'lunan',7],[1,-1,'xiaoxiang',14],[0,1,'yuelu',7],[0,-1,'lunan',6]]){
  await go(id,idx);await key('g')
  const setup=await ev(([i,dir])=>{
   const {s,links}=verify,p=links.paths[i],o=()=>links.origins[s.id],start=[s.x,s.z]
   const path=dir===1?[...p.S]:[...p.S].reverse()
   const last=path[path.length-1].c;let j=0,stop=0
   window.steer=()=>{
    const a=o(),x=s.x+a[0],z=s.z+a[2],d=u=>Math.hypot(u.c.x-x,u.c.z-z)
    while(j<path.length-1&&d(path[j])<1.72)j++
    let c=path[j].c;s.yaw=s.drive=Math.atan2(x-c.x,z-c.z)
    if(s.speed<.135)stop++;else stop=0
    if(d(path[path.length-1])<1.08||stop>89){window.arrive={id:s.id,j,n:path.length,x:s.x,z:s.z,stop,ride:s.ride};return}
    requestAnimationFrame(steer)
   }
   window.arrive=null;steer();return [s.id,start,p.len]
  },[i,dir])
  console.log('begin',setup)
  await page.keyboard.down('w')
  try{
   await wait(1350);await snap('road'+i+(dir<0?'r':'f'),20)
   await page.waitForFunction(()=>window.arrive,null,{timeout:65000})
   const a=await ev(()=>window.arrive);console.log('end',a)
   assert(a.ride&&a.j===a.n-1&&a.stop<89&&a.id!==id)
  }finally{await page.keyboard.up('w')}
 }
},{width:1152,height:648})
