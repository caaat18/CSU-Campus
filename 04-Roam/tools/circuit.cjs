const run=require('./play.cjs')
run(async({page,go,key,state,ev,ready,wait,assert,snap})=>{
 const all=await ev(()=>verify.s.campuses)
 let total=0,rooms=0
 for(const {id,places} of all){
  for(let i=0;i<places.length;i++){
   const p=places[i]
   await go(id,i);await wait(215)
   const entry=await state()
   assert.equal(entry.place,p.name)
   await key('1')
   if(!entry.lock){await page.mouse.click(400,256);await wait(160)}
   await page.mouse.click(400,256)
   await wait(80);await key('q')
   const stamp=await state()
   assert.equal(stamp.stamps,++total,p.name)
   if(['class','range','library','cafe','study','gallery','math','physics','art','studio'].includes(p.type)){
    await key('e');await wait(260)
    const inside=await state()
    assert.equal(inside.room,p.type,p.name)
    await key('x');await wait(110)
    const outside=await state()
    assert.equal(outside.room,'')
    assert(Math.hypot(entry.x-outside.x,entry.z-outside.z)<0.35)
    rooms++
   }
   console.log(id,p.name,total,rooms)
  }
 }
 await snap('stamps',100)
 await page.reload();await ready()
 const end=await state()
 assert.equal(total,52);assert.equal(rooms,31)
 assert.equal(end.stamps,52)
 assert.equal(end.coins,55+52*8+188)
 console.log('saved',end.stamps,'stamps,',end.coins,'coins,',rooms,'round trips')
},{width:960,height:540,file:process.argv[2],channel:process.argv[3]})
