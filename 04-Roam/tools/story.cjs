require('./play.cjs')(async({page,ready,key,go,ev,snap,button,state,wait,assert})=>{
 const doIt=async i=>{await button('do'+i);await ready();await wait(235)}
 const game=async id=>{await key('p');await button('play.'+id);await ready();await wait(400)}
 const story=()=>ev(()=>verify.s.flags.slope)
 await game('story');await doIt(0)
 for(let [j,path] of [[2,[0,1,1,1]],[0,[2,0,0,0]],[1,[1,2,2,2]]]){
  for(let i=0;i<4;i++){
   await wait(190);let vis=await state();console.log('meet',j,i,vis.place,vis.prompt)
   if(!i&&j===2)await snap('storymeet')
   assert(vis.prompt.includes('林遥'))
   await key('e');if(j===2&&i===2)await snap('storychoice')
   await doIt(path[i])
   if(i<3){
    if(j===2&&i===0){
     await page.reload();await ready();assert.equal((await story()).step,1);await game('story');await doIt(0)
    }else await doIt(0)
   }
  }
  const flags=await story()
  assert.equal(flags.result,j);console.log('ending',flags)
  if(j===2){
   await doIt(0);await wait(1850);await snap('storysun',900)
   assert(await ev(()=>verify.s.seated?.outdoor&&verify.s.weather==='晚霞'))
   await key('c');await snap('storysun-clean',850);await key('c')
   await key('e');assert(!await ev(()=>!!verify.s.seated));await game('story');await doIt(1)
  }else if(j===0)await doIt(0)
 }
 assert.equal((await story()).ends.length,3)
 await key('Escape');await game('hill')
 await key('Escape');await go('xiaoxiang',5);await game('hill')
 await page.keyboard.down('w');await wait(4110);await page.keyboard.up('w')
 console.log('slope',await state());await snap('storywalk');await key('e');await doIt(0);assert(await ev(()=>verify.s.seated?.outdoor))
},{width:1440,height:810})
