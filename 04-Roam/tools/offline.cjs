// Full release UI, no test query parameter, no internal scene controls.
const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),url=require('url'),assert=require('node:assert/strict')
;(async()=>{
const file=process.argv[2]||'web/index.html'
const browser=await chromium.launch({channel:process.argv[3]||'chrome',headless:true,args:['--mute-audio','--disable-extensions','--disable-background-networking']})
try{
 fs.mkdirSync('work',{recursive:true})
 const page=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.stack))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 const key=k=>page.keyboard.press(k)
 const click=k=>page.locator('[data-cmd="'+k+'"]:visible').first().click({timeout:4400})
 const wait=t=>page.waitForTimeout(t)
 const snap=async name=>{await wait(750);await page.screenshot({path:'work/'+name+'.jpg',quality:95})}
 const expect=async text=>{
  await page.locator('#r-place').filter({hasText:text}).waitFor({state:'visible',timeout:25000})
  await wait(720)
  console.log(await page.locator('#r-campus').textContent(),await page.locator('#r-place').textContent(),await page.locator('#r-weather').textContent())
 }
 try{
  await page.goto(url.pathToFileURL(path.resolve(file)).href)
  await expect('南校门')
  await snap('webgate')
  await key('m');await click('zone1');await click('dest2')
  await snap('webmap');await click('teleport');await expect('图书馆')
  await key('Tab');await click('weather2');await click('quality1')
  await snap('websettings');await key('Escape');await wait(650)
  assert.equal(await page.locator('#r-weather').textContent(),'雨夜')
  await key('e');await expect('阅览室');await snap('webroom')
  await key('x');await expect('图书馆')
  await page.reload();await expect('图书馆')
  assert.equal(await page.locator('#r-weather').textContent(),'雨夜')
  await key('m');await click('zone3');await click('dest0');await click('teleport');await expect('铁路园')
  await key('v');await key('g');await page.keyboard.down('w');await wait(770);await page.keyboard.up('w');await snap('webroad')
  assert.equal(errors.length,0,errors.join(' ').slice(0,1000))
  console.log('PASS OFFLINE UI')
 }catch(e){console.log(errors.slice(0,2));await snap('failure-public');throw e}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

