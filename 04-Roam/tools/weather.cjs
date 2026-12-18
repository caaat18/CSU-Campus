const run=require('./play.cjs')
run(async({page,snap,go,key,button,state,ev,wait,ready,assert})=>{
 const results=[]
 const tests=[
  ['yuelu',0,'晴日','均衡',16.32],['yuelu',0,'晴日','精致',16.9],['xiaoxiang',4,'晚霞','均衡',18.01],
  ['xiaoxiang',7,'飘雪','均衡',13.5],['tianxin',0,'雷暴','流畅',17.65],['lunan',0,'晴日','均衡',14.8],
  ['kaifu',1,'飘雪','精致',11],['xinglin',3,'雨夜','均衡',21.2],['xinglin',3,'雨夜','流畅',21.2],
  ['xiaoxiang',1,'极光','精致',22.2],['yuelu',1,'晚霞','均衡',18.86]]
 for(let i=0;i<tests.length;i++){
  const [id,n,w,q,h]=tests[i]
  await go(id,n)
  await ev(([w,q,h])=>{verify.command('weather',w);verify.command('quality',q);verify.command('hour',h)},[w,q,h])
  if(id==='xinglin')await key('2')
  await wait(2000)
  const data=await ev(async()=>{
   const r=[]
   const t0=performance.now()
   let prev=t0
   while(performance.now()-t0<3400){
     await new Promise(resolve=>requestAnimationFrame(resolve))
     verify.s.yaw+=.00062
     const now=performance.now();r.push(now-prev);prev=now
   }
   const a=r.sort((a,b)=>a-b),cv=verify.renderer.domElement
   return {fps:+(a.length*1e3/(prev-t0)).toFixed(1),median:+a[Math.floor(a.length*.5)].toFixed(1),p95:+a[Math.floor(a.length*.95)].toFixed(1),w:cv.width,h:cv.height,triangles:verify.renderer.info.render.triangles}
  })
  results.push({id,n,w,q,...data})
  console.log(id,n,w,q,JSON.stringify(data))
  await snap('sky'+i)
 }
 require('fs').writeFileSync('work/performance.json',JSON.stringify(results,null,2))
 await key('m');await button('zone1');await button('dest0');await button('nav');await ready();await wait(120)
 assert.equal((await state()).place,'东门')
 assert(await ev(()=>!verify.s.nav&&document.querySelector('#init').style.display==='none'))
 await key('Tab');await button('cycle')
 await wait(240);assert(await ev(()=>verify.s.cycle))
},{width:1920,height:1080,file:process.argv[2],channel:process.argv[3]})
