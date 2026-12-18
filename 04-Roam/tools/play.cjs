const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),url=require('url'),assert=require('node:assert/strict')
fs.mkdirSync('work',{recursive:true})
const run=(test,settings={})=>(async()=>{
const browser=await chromium.launch({channel:settings.channel||'chrome',headless:true,args:['--mute-audio','--disable-extensions','--disable-background-networking','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:settings.width||1366,height:settings.height||768},deviceScaleFactor:1,acceptDownloads:true})
 const errors=[]
 page.on('pageerror',e=>{console.log('page',e.stack);errors.push(String(e))})
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());if(m.type()!=='info')console.log('browser',m.text().slice(0,900))})
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 if(settings.setup)await settings.setup(page)
 await page.goto(url.pathToFileURL(path.resolve(settings.file||'web/index.html')).href+'?verify')
 const wait=ms=>page.waitForTimeout(ms),ready=()=>page.waitForFunction(()=>window.verify?.ready(),null,{timeout:28000})
 await ready()
 const ev=(f,v)=>page.evaluate(f,v)
 const snap=async(name,ms=390)=>{await wait(ms);await page.screenshot({path:'work/'+name+'.jpg',quality:94})}
 const go=async(id,index)=>{await ev(([campus,index])=>verify.command('teleport',{campus,index}),[id,index]);await ready()}
 const key=k=>page.keyboard.press(k)
 const button=cmd=>page.locator('[data-cmd="'+cmd+'"]:visible').first().click({timeout:3000})
 const state=()=>ev(()=>{let {s,renderer}=verify;return {id:s.id,place:s.place,x:s.x,y:s.y,z:s.z,pitch:s.pitch,yaw:s.yaw,room:s.room,prompt:s.prompt,coins:s.coins,drinks:s.drinks,stamps:s.stamps,first:s.first,item:s.item,panel:s.panel,ride:s.ride,vel:s.speed,weather:s.weather,hour:s.hour,lock:s.locked,challenge:s.challenge,ammo:s.ammo,fps:s.fps,internal:renderer.domElement.width,calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geos:renderer.info.memory.geometries}})
 console.log('GPU',await ev(()=>{let gl=verify.renderer.getContext();return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
 try{await test({page,snap,go,key,button,state,ev,wait,ready,assert})}catch(e){await snap('FAIL',100);console.log(await state());throw e}
 assert.equal(errors.length,0,errors.join(' ').slice(0,1150))
 console.log('PASS OFFLINE')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
module.exports=run
if(require.main===module)run(async({page,snap,go,key,button,state,ev,wait,ready,assert})=>{
 await snap('base',1800);console.log('start',await state())
 await key('m');await snap('map');await key('Escape')
 await key('Tab');await snap('weather');await key('Escape')
 await key('g');await key('v');await page.keyboard.down('w');await snap('motion',1100);await page.keyboard.up('w')
 console.log('ride',await state());await key('e');await key('v')
 await go('xinglin',3);await ev(()=>verify.command('weather','雨夜'));await key('2')
 await snap('armed',1300);console.log('gun',await state())
 await key('e');await snap('room');console.log('interior',await state());await key('x')
 await go('yuelu',1);await key('e');await snap('class');console.log('class',await state())
 await key('e');await snap('lesson')
})
