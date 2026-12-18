// Steering only. Movement, timing, contact, rewards and persistence use the normal game loop.
const run=require('./play.cjs')
run(async({page,snap,go,key,button,state,ev,wait,ready,assert})=>{
 await go('xiaoxiang',7);await wait(500)
 for(const bike of [true,false]){
  const start=(await state()).coins
  await key('j');await button(bike?'do1':'do0')
  if(!bike)await page.keyboard.down('Shift')
  await page.keyboard.down('w')
  await ev(()=>{
   const s=verify.s, R=41.37,H=42.195,PI=Math.PI
   function pilot(){
    if(!s.lap)return
    let a=(s.lap.count+1)/24*(4*H+PI*2*R),x,z
    if(a<=H){x=R;z=-a}
    else if((a-=H)<=PI*R){x=R*Math.cos(a/R);z=-H-R*Math.sin(a/R)}
    else if((a-=PI*R)<=2*H){x=-R;z=-H+a}
    else if((a-=2*H)<=PI*R){x=R*Math.cos(PI+a/R);z=H-R*Math.sin(PI+a/R)}
    else{x=R;z=H-(a-PI*R)}
    s.yaw=Math.atan2(s.x+641.92-x,s.z+398.48-z)
    if(s.ride)s.drive=s.yaw
    requestAnimationFrame(pilot)
   }
   pilot()
  })
  let n=0
  try{
   while(await ev(()=>!!verify.s.lap)){
    await wait(2650)
    const status=await state()
    console.log(status.challenge,status.x.toFixed(2),status.z.toFixed(2),status.vel.toFixed(2))
    if(n===5)await snap(bike?'bikeRun':'footRun',2)
    if(n++>50)throw Error('timeout')
   }
  }finally{await page.keyboard.up('w');await page.keyboard.up('Shift')}
  await snap(bike?'bikeDone':'footDone')
  assert.equal((await state()).coins,start+64)
  await button('do1');await wait(450)
 }
 await page.reload();await ready()
 const best=await ev(()=>[verify.s.flags.bikeBest,verify.s.flags.runBest]);console.log('saved records',best)
 assert(best[0]>0&&best[1]>best[0])
},{file:process.argv[2],channel:process.argv[3]})
