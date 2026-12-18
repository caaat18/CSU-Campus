// Ride from Yuelu to Xiaoxiang through Lunan. After setting off the script changes
// heading only. The game handles collisions, zone handover, steering and speed.
const lane=require('node:fs').existsSync('work/lunan-ride.json')?require('../work/lunan-ride.json'):require('../测试/lunan-ride.json')
require('./play.cjs')(async({go,ev,key,snap,wait,assert,page,state})=>{
 await go('yuelu',7)
 await ev(()=>{verify.command('weather','晚霞');verify.command('nav',{campus:'xiaoxiang',index:2})})
 await key('g')
 await ev(lane=>{
  const {s,links}=verify,p=links.paths
  const path=i=>p[i].S.map(({c})=>[c.x,c.z])
  let track=[...path(0),...lane,...path(1),[137,622]],j=0,last=-1,n=0,campuses=[s.id]
  window.pilot=()=>{
   for(let f=0;f<17;f++){
    const a=links.origins[s.id],x=s.x+a[0],z=s.z+a[2],d=k=>Math.hypot(track[k][0]-x,track[k][1]-z)
    while(j<track.length&&d(j)<1.15)j++
    if(last!==j){n=0;last=j}else n++
    if(campuses.at(-1)!==s.id)campuses.push(s.id)
    if(j===track.length||n>170)return {end:j===track.length,campuses,n,j,x,z,aim:track[j],ride:s.ride,weather:s.weather,nav:s.nav?.name}
    s.yaw=s.drive=Math.atan2(x-track[j][0],z-track[j][1])
    verify.draw(1/18)
   }
  }
  verify.manual=true
 },lane)
 await page.keyboard.down('w')
 for(let i=0;i<240;i++){
  const ret=await ev(()=>pilot())
  if(ret){console.log(ret);assert(ret.end&&ret.ride);assert.deepEqual(ret.campuses,['yuelu','lunan','xiaoxiang']);assert.equal(ret.nav,'图书馆');assert.equal(ret.weather,'晚霞');break}
  if(i%20===0){let s=await state();console.log(i,s.id,s.x,s.z,s.vel,s.weather);await snap('ride-csu-'+i,40)}
  assert(i!==239,'timed out')
 }
 await page.keyboard.up('w')
},{width:1200,height:675})
