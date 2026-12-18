
const run=require('../play.cjs'),fs=require('fs')
run(async({page,ev,go,wait,key,snap,state,assert,button})=>{
 await go('xiaoxiang',2)
 const idle=await state()
 const tick=async n=>{await wait(n);await page.waitForFunction(()=>verify.ready())}
 assert(idle.x<203&&Math.abs(idle.yaw+1.44)<.1)
 await ev(()=>verify.command('quality','精致'))
 await key('2');await tick(230)
 const before=await ev(()=>verify.s.ammo)
 await page.mouse.click(630,320);await page.waitForFunction(()=>verify.s.locked&&verify.s.ammo<30)
 const fired=await state();assert.equal(before,30);assert.equal(fired.ammo,29)
 console.log("first mouse down -> 29 outside",fired.lock)
 await page.mouse.down();await tick(540);await page.mouse.up()
 let left=(await state()).ammo
 assert(left<29&&left>=18); console.log('held',left)
 await key('3');await tick(420);await page.mouse.down();await tick(360);await page.mouse.up()
 assert.equal((await state()).ammo,11)
 const rays=await ev(()=>{
   const {s,draw,trace}=verify
   let list=[]
   for(const [x,y,h] of [[210.86,24.3,18.5],[211.45,33,21],[211.1,39,5.89],[181,38,.01],[209.9,21.4,18.5],[186,22,2],[213,46,2.9],[203.94,42,.43]]){
    s.yaw=Math.atan2(s.x-x,s.z+y);s.pitch=Math.atan2(h-s.y-1.64,Math.hypot(x-s.x,y+s.z))
    draw(.04);const p=trace();list.push([p?.type,p?.label,p?.distance,p?.point])
   }
   return list
 })
 console.log('ray',JSON.stringify(rays))
 assert(rays.some(a=>a[0]==='glass')&&rays.some(a=>a[0]==='stone'))
 await key('1');await tick(325)
 assert(await ev(()=>verify.s.scan?.distance>3));await snap('new-scan')
 await key('q');await key('v')
 let shots=0;page.on('download',()=>shots++)
 await key('4');await tick(600)
 const fov=await ev(()=>verify.camera.fov);assert.equal(shots,0)
 await page.mouse.wheel(0,-340);await tick(340)
 assert(await ev(f=>verify.camera.fov<f&&!verify.hero.visible,fov))
 const capture=page.waitForEvent('download',{timeout:7500});await page.mouse.click(730,333)
 const output=await capture;await output.saveAs('work/library/快门.png')
 await tick(320);assert.equal(shots,1)
 let file=fs.readFileSync('work/library/快门.png')
 assert(file.byteLength>65000&&file.readUInt32BE(16)===1600)
 await key('q');await tick(280);assert.equal((await state()).first,false)
 await key('v');await key('g');await tick(400)
 assert((await state()).ride)
 const data=await ev(()=>{
  const {s,draw,keys}=verify
  verify.manual=true
  s.yaw=-Math.PI/2;s.pitch=0;keys.add('KeyW')
  draw(1/30);const start=s.yaw
  document.dispatchEvent(new MouseEvent('mousemove',{movementX:-245,buttons:1}))
  const a=[s.yaw,s.drive]
  const from=[s.x,s.z]
  for(let j=0;j<26;j++)draw(1/30)
  const b=[s.yaw,s.drive,Math.atan2(from[0]-s.x,from[1]-s.z)]
  keys.add('KeyA');for(let j=0;j<5;j++)draw(1/30)
  keys.clear();const c=[s.yaw,s.drive];verify.manual=false
  return {start,a,b,c}
 })
 console.log('bike',JSON.stringify(data))
 assert(Math.abs(data.start-data.a[0])>.45)
 for(let a of [data.a,data.b,data.c])assert(Math.abs(a[0]-a[1])<1e-5)
 assert(Math.abs(data.b[0]-data.a[0])<1e-6&&Math.abs(data.b[0]-data.b[2])<.08)
 await key('e');await go('xiaoxiang',2)
 await page.keyboard.down('Shift');await page.keyboard.down('w')
 await page.waitForFunction(()=>verify.s.x>208,null,{timeout:25000});await page.keyboard.up('w');await page.keyboard.up('Shift')
 assert(Math.abs((await state()).y-1.94)<.08)
 await key('e');await page.waitForFunction(()=>verify.s.room==='library')
 assert(await ev(()=>verify.inside().spots.length>100))
 await key('1');await tick(350);console.log('inside hit',await ev(()=>verify.s.scan?.label))
 await key('x');await wait(530)
 assert((await state()).x>=208);console.log('stairs OK')
},{width:1600,height:900})
