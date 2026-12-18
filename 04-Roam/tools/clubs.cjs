// Integration check for the seven new teaching and student spaces.
require('./play.cjs')(async({page,ready,key,go,ev,snap,button,state,wait,assert})=>{
 const enter=async i=>{await go('xiaoxiang',i);await key('e');await wait(180);return (await state()).room}
 const act=async i=>{await button('do'+i);await wait(110)}
 const check=async name=>{assert(await ev(name=>verify.s.flags['club.'+name],name));console.log(name,'OK',(await state()).coins)}
 for(const [i,n,a] of [[12,'math',1],[13,'physics',2],[15,'art',2]]){
  assert.equal(await enter(i),n)
  await key('e')
  if(n!=='art'){await act(0);await act(0)}
  await act(a);await check(n)
  const coins=(await state()).coins
  await key('e');await act(a);assert.equal((await state()).coins,coins)
  await key('x')
 }
 assert.equal(await enter(11),'gallery')
 for(let j=0;j<4;j++){
  await ev(j=>{Object.assign(verify.s,{x:2.32,z:4.92-j*3.37});verify.controls()},j)
  await key('e');await act(0)
 }
 await check('gallery');await key('x')
 assert.equal(await enter(3),'studio')
 await ev(()=>{verify.s.z=-2.22;verify.controls();let r=Math.random;try{Math.random=()=>0;verify.command('interact')}finally{Math.random=r}})
 await wait(1530)
 for(let a of [1,0,1,2,1])await act(a)
 await check('studio');await key('x')
 await page.reload();await ready()
 assert.equal(await ev(()=>verify.s.flags.roof),2)
 for(let name of ['math','physics','art','studio','gallery'])await check(name)
 await key('p');await button('play.hill');await ready();await wait(400)
 await page.keyboard.down('w');await wait(4060);await page.keyboard.up('w')
 await key('e');await act(0)
 assert(await ev(()=>verify.s.seated?.outdoor))
 const [photo]=await Promise.all([page.waitForEvent('download',{timeout:6000}),key('k')])
 assert(photo.suggestedFilename().endsWith('.png'));console.log(photo.suggestedFilename())
 await key('e');await key('g');await wait(250)
 assert((await state()).ride);console.log('scooter on slope',(await state()).y)
},{width:1440,height:810})
