require('./play.cjs')(async({page,ready,key,go,ev,snap,button,state,wait,assert})=>{
 await button('playmenu');await snap('v-menu');await button('play.labs');await button('do0');await ready()
 for(const i of [9,10,11,12,13,15,3,5]) {
  if(i!==9)await go('xiaoxiang',i)
  console.log('hub',i,(await state()).prompt)
  if(i===5){await snap('v-hill');break}
  await key('e');await snap('v-room-'+i,540)
  const info=await ev(()=>{let a=verify.inside();return [a?.spots.map(p=>p.label),verify.s.room,verify.s.prompt]})
  console.log('room',i,info);assert(info[1])
  if(i!==11){await key('e');await wait(200);console.log((await state()).panel);await key('Escape')}
  await key('x')
 }
},{width:1440,height:810})
