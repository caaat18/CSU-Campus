// Check WebGL output after quality and viewport changes. No readback before rendering.
require('./play.cjs')(async({page,go,ev,ready,key,snap,assert,wait})=>{
 await go('lunan',6)
 await key('g')
 for(let i=0;i<9;i++){
  const width=1120+8*i,height=630+4*i
  await page.setViewportSize({width,height})
  const pixels=await ev(async i=>{
   const v=verify,gl=v.renderer.getContext()
   v.command('quality',['均衡','精致','流畅'][i%3])
   await new Promise(r=>requestAnimationFrame(r))
   v.draw(.016)
   const strip=new Uint8Array(gl.drawingBufferWidth*4)
   gl.readPixels(0,gl.drawingBufferHeight>>1,gl.drawingBufferWidth,1,gl.RGBA,gl.UNSIGNED_BYTE,strip)
   return [gl.drawingBufferWidth,gl.drawingBufferHeight,new Set(strip).size]
  },i)
  console.log(i,pixels);assert(pixels[2]>30)
 }
 await key('e');await key('l');await wait(920)
 assert(await ev(()=>verify.s.sky))
 const [photo]=await Promise.all([page.waitForEvent('download',{timeout:6000}),key('k')])
 assert(photo.suggestedFilename().endsWith('.png'))
 await photo.saveAs('work/aerial.png');console.log('sky PNG',photo.suggestedFilename())
 await key('l');await wait(450)
 assert(!await ev(()=>verify.s.sky));await snap('scale-check')
})
