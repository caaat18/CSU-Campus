// Run after the regular game build. Uses the game's normal controls, meshes,
// slot timers, inventory, collision checks, rewards and dialog callbacks.
const run=require('./play.cjs')
run(async({page,key,state,snap,ev,button,assert,go,ready})=>{
 await go('xiaoxiang',2)
 await ev(()=>{verify.manual=true;verify.command('weather','晴日')})
 async function begin(k){
  await button('playmenu')
  await button('play.'+k)
  await button('do0');await ready()
  await page.waitForFunction(k=>verify.s.rush?.kind===k,k)
  await ev(()=>verify.draw(.02))
 }
 // Exercise both strategies. Position the scooter on an approach lane,
 // keep the actual bay transitions and interactions under player control.
 async function at(state){
  return ev(state=>{
   const {s}=verify,p=s.rush.slots.find(p=>p.state===state)
   if(!p)return null
   Object.assign(s,{x:p.x,z:8.3+p.side*.85,yaw:p.yaw,drive:p.yaw,pitch:.045})
   verify.draw(.008)
   return p.i
  },state)
 }
 const step=async seconds=>ev(seconds=>{
  for(let i=0;i<seconds*30&&verify.s.rush;i++)verify.rush.update(1/30,i/30)
  verify.draw(.008)
 },seconds)
 const coins=(await state()).coins
 await begin('charge')
 await snap('rush_chargers')
 assert.equal(await ev(()=>verify.s.rush.slots.length),20)
 await at('busy');await key('e')
 assert.equal(await ev(()=>!!verify.s.rush.dock),false)
 const full=await at('full')
 assert.notEqual(full,null)
 await snap('rush_full')
 await key('e')
 assert.equal(await ev(i=>verify.s.rush.slots[i].state,full),'leave')
 await step(1.4)
 assert.equal(await ev(i=>verify.s.rush.slots[i].state,full),'free')
 await button('interact');await step(1.35)
 assert.equal(await ev(()=>verify.s.rush.dock.slot.state),'mine')
 await snap('rush_plugged')
 await step(2.6)
 assert.equal(await ev(()=>verify.s.flags.rush_charge_wins),1)
 await key('Escape')
 await begin('charge')
 assert.notEqual(await at('free'),null)
 await key('e');await step(3.9)
 assert.equal(await ev(()=>verify.s.flags.rush_charge_wins),2)
 await key('Escape')
 await begin('traffic')
 await snap('rush_traffic')
 const roadSize=await ev(()=>verify.s.rush.flow.length)
 assert.ok(roadSize>120)
 await key('b')
 assert.ok(await ev(()=>verify.s.rush.nextBell>5))
 // Steer along the existing road with key W and a fixed camera/yaw controller.
 // No position overrides, skip-ahead or time changes during this commute.
 await page.keyboard.down('w')
 for(let j=0;j<65;j++){
  const result=await ev(()=>{
   const v=verify,s=v.s
   for(let i=0;i<16&&s.rush;i++){
    const r=s.rush
    if(r.t>=r.nextBell)v.rush.bell()
    const row=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7]]
    const tx=s.x-4,idx=row.findIndex(([x])=>x<tx)
    const [x,z]=row[idx],[x0,z0]=row[idx-1]
    const tz=z0+(z-z0)*(x0-tx)/(x0-x)+(r.split-2.5)*1.1
    s.yaw=s.drive=Math.atan2(s.x-tx,s.z-tz)
    v.draw(1/16)
   }
   return [s.x,s.z,s.rush?.t]
  })
  if(!result[2])break
  if(j===4)await snap('rush_commute')
  if(j%10===0)console.log('commute',result)
 }
 await page.keyboard.up('w')
 await snap('rush_arrival')
 assert.equal(await ev(()=>verify.s.flags.rush_traffic_wins),1)
 assert.ok((await state()).coins>coins)
 await key('Escape');await begin('traffic')
 await ev(()=>{verify.s.rush.t=63.99;verify.draw(.06)})
 assert.equal((await state()).panel,'dialog')
 assert.equal(await ev(()=>verify.s.flags.rush_traffic_wins),1)
 await key('Escape');await begin('charge')
 await key('x');await ev(()=>verify.draw(.03))
 assert.ok(await ev(()=>!verify.s.rush&&!verify.s.challenge&&verify.crowd.list.some(a=>a.mesh.visible)))
 console.log('Rush challenges PASS',await state())
},{width:1440,height:810})
