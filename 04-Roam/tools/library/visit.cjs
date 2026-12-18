
const run=require('../play.cjs')
run(async ({go,ev,key,wait,state,page,snap,assert})=>{
 await go('xiaoxiang',2);await ev(()=>verify.command('quality','精致'));await wait(890)
 await key('2');await snap('xx-01west',1200)
 async function set(x,y,x2=212,y2=43.3,h=12,w='晴日',hour=16.2){
  console.log(await ev(([x,y,x2,y2,h,w,hour])=>{
   let s=verify.s,g=verify.zone().ground(x,-y)
   if(g < -50)return [x,y,g,'blocked']
   Object.assign(s,{x,z:-y,y:g,yaw:Math.atan2(x-x2,y2-y),pitch:Math.atan2(h-g-1.64,Math.hypot(x2-x,y2-y)),weather:w,hour})
   return [x,y,g]
  },[x,y,x2,y2,h,w,hour]))
 }
 await set(178,61,212,42,12,'飘雪',14.88);await snap('xx-02snow',820)
 await set(176,24,212,42,12,'雨夜',19.15);await snap('xx-03rain',810)
 await set(178,24,212,43,12,'飘雪',14.02);await snap('xx-04snow',890)
 await set(187,51,212,42,10,'晚霞',17.87);await key('1');await snap('xx-05scan',820)
 console.log('surface',await ev(()=>verify.s.scan?.label))
 await set(199,40,212,42,7);await key('q');await snap('xx-06stairs',770)
 await set(188,9,210,-8,6);await snap('xx-07talk',720)
 await set(204,43.3,212,43.3,4.5);await snap('xx-08door',660)
 await key('e');await snap('xx-09hall',930);console.log(await state())
 await key('1');await snap('xx-10scan',550);console.log('scan',await ev(()=>verify.s.scan?.label))
 await key('4');await snap('xx-11photo');await key('x');await key('q')
 await go('xiaoxiang',2);await ev(()=>{Object.assign(verify.s,{yaw:Math.atan2(-39,5.3),pitch:0})});await wait(360)
 await page.keyboard.down('Shift');await page.keyboard.down('w')
 for(let j=0;j<12;j++){
  await wait(650);let a=await state();console.log('route',a.x,a.z,a.y,a.prompt,a.fps);if(a.x>209)break
 }
 await page.keyboard.up('w');await page.keyboard.up('Shift');await snap('xx-12end')
},{width:1600,height:900})
