// Run after node tools/build.cjs. Exercises real controls and checks every landing on the baked pedestrian grid.
require('./play.cjs')(async({page,snap,go,key,button,state,ev,wait,ready,assert})=>{
 const on=()=>ev(()=>verify.s.sky)
 const draw=async(dt=.05)=>ev(dt=>verify.draw(dt),dt)
 const click=async id=>page.locator('[data-sky="'+id+'"]:visible').click({timeout:2500})
 const step=async(t=2.5)=>ev(t=>{for(let i=0;i<t*30;i++)verify.sky.update(1/30);verify.draw(.04)},t)
 const reads=()=>ev(()=>[verify.sky.sites.length,document.querySelectorAll('.sky-labels button:not([hidden]):not(.sky-spot)').length])
 const verifyLanding=async()=>{
  const [count,shown]=await reads()
  assert(count>25&&shown>0)
  const info=await ev(()=>{
   const {sky,s,zone}=verify,g=zone().ground
   const failed=[],far=[],adjusted=[]
   for(const p of sky.sites){
    const {x,y,z}=sky.landing(p)
    if(!Number.isFinite(y)||y< -200||[[0,0],[.224,0],[-.224,0],[0,.224],[0,-.224]].some(([a,b])=>Math.abs(g(x+a,z+b)-y)>.455))failed.push(p.name)
    if(Math.hypot(x-p.x,z-p.z)>100)far.push(p.name)
    if(p.hub&&Math.hypot(x-p.hub.x,z-p.hub.z)>2)adjusted.push(p.name)
   }
   return [s.id,failed,far,verify.renderer.info.render.triangles,adjusted]
  })
  console.log(...info,'labels',count,shown)
  assert.equal(info[1].length,0)
  assert.equal(info[4].length,0)
  // Check that each approach reaches its target and leaves a readable panel.
  const invalid=await ev(()=>{
   const {sky,s,camera}=verify,failed=[]
   for(const p of sky.sites){
    sky.choose(p);sky.update(3)
    const q=camera.position.clone().set(p.x,p.base+(p.top-p.base)*.45,p.z).project(camera)
    if(!Number.isFinite(q.y)||Math.abs(q.x)>.63||Math.abs(q.y)>.75||q.z>1||!document.querySelector('.sky-card p').textContent)failed.push(p.name)
   }
   return failed
  })
  assert.deepEqual(invalid,[])
  if(process.env.SKY_ALL==='1'){
   const rooms=await ev(()=>{
    const {sky,s,command}=verify
    const data=sky.sites.filter(p=>p.room).map(p=>[p.id,p.name,p.hub.type])
    const missed=[]
    for(const [id,name,type] of data){
     sky.choose(sky.sites[id]);sky.update(3)
     document.querySelector('[data-sky="room"]').click()
     if(type!==s.room){missed.push([name,type,s.room,s.prompt]);break}
     verify.leave();command('sky')
    }
    return [data.length,missed]
   })
   console.log(info[0],'interiors',rooms)
   assert.deepEqual(rooms[1],[])
  }
  await ev(()=>{verify.sky.cancel();verify.sky.start()});await step()
  return count
 }
 const focus=async name=>{
  await click('search');const box=page.locator('.sky-list input')
  await box.fill(name);await key('Enter')
  await step()
  const selected=await ev(()=>verify.sky.selected?.name)
  assert.equal(selected,name)
  assert((await page.locator('.sky-card p').innerText()).length>17)
 }
 await ev(()=>verify.manual=true)
 await snap('sky-base',150)
 await button('sky');assert(await on());await step()
 let total=await verifyLanding()
 await snap('sky-yuelu',50)
 await click('home');await step()
 await snap('sky-overview',50)
 const first=page.locator('.sky-labels .sky-pin:visible:not(.sky-spot)').first()
 await first.click({timeout:3000});await step()
 assert(await ev(()=>!!verify.sky.selected))
 await key('Escape');await draw()
 await key('m');await draw();assert.equal((await state()).panel,'map')
 await key('Escape');await draw()
 for(const [id,index,name] of [['xiaoxiang',2,'图书馆'],['lunan',0,'荷风亭'],['xinglin',0,'福庆楼'],['kaifu',2,'湘雅红楼'],['tianxin',1,'世纪楼']]){
  await go(id,index);await page.waitForFunction(()=>verify.s.sky===true)
  await step();total+=await verifyLanding()
  if(id==='xiaoxiang'){
   await snap('sky-xx',100)
   await click('home');await step();await snap('sky-xx-all',100)
   await click('list');await click('filter');await draw();await snap('sky-directory',150)
   const n=await ev(()=>verify.sky.sites.filter(p=>!!p.room).length)
   assert.equal(await page.locator('.sky-list section button').count(),n)
   await click('filter');await click('dismiss')
   await key('b');assert(await page.locator('.sky-labels').isHidden())
   await key('b')
   for(const [label,target] of [['物理学院','physics'],['数学与统计学院','math'],['建筑与艺术学院','art']]){
    await focus(label);await snap('sky-'+target,340)
    await click('room');await draw();assert.equal((await state()).room,target)
    await key('x');await draw();assert.equal((await state()).room,'')
    await key('l');await step()
   }
   await focus('A 座');await click('walk');assert.equal(await on(),false)
   await draw();assert(await ev(()=>verify.pass(verify.s.x,verify.s.z)))
   await key('l');await step()
  }
  await focus(name)
  await snap('sky-'+id+'-focus',300)
 }
 console.log('total',total)
 await click('orbit')
 const a=await state()
 await step(.8);const b=await state()
 assert(Math.abs(a.yaw-b.yaw)>.1)
 await click('orbit');await click('close')
 const mouse=page.mouse
 await mouse.move(771,417);await mouse.down();await mouse.move(913,415,{steps:5});await mouse.up()
 await draw();const c=await state()
 assert(Math.abs(c.yaw-b.yaw)>.12)
 await page.keyboard.down('w');await step(.6);await page.keyboard.up('w')
 const d=await state();assert(Math.hypot(d.x-c.x,d.z-c.z)>5)
 await key('n');await draw();assert.notEqual((await state()).weather,d.weather)
 await key('c');assert(await page.locator('.sky-layer').isHidden())
 await key('c');assert(await page.locator('.sky-layer').isVisible())
 await page.keyboard.down('e');await step(.8);await page.keyboard.up('e')
 assert((await state()).y>d.y)
 await key('l');await draw()
 assert.equal(await on(),false);assert(await ev(()=>verify.pass(verify.s.x,verify.s.z)))
 console.log('SKY PASS')
},{width:1280,height:720})
