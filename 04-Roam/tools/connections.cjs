require('./play.cjs')(async({go,key,ev,snap,button,state,wait,assert})=>{
 for(let [index,dir,from,id] of [[0,1,7,'yuelu'],[0,-1,6,'lunan'],[1,1,7,'lunan'],[1,-1,14,'xiaoxiang']]){
  await go(id,from);await key('g');await wait(2100)
  for(let u=0;u<=16;u++){
   const r=await ev(([index,u,dir])=>{
    const {links,pass,s,zone,draw}=verify,p=links.paths[index]
    const t=dir===1?u/16:1-u/16
    for(let i=0;i<32;i++){
     const k=Math.round(p.n*Math.max(0,Math.min(1,t-dir*i/512))),a=p.S[k],o=links.origins[s.id]
     s.x=a.c.x-o[0];s.z=a.c.z-o[2];s.y=a.c.y-o[1]
     if(!pass(s.x,s.z,.31))return 'blocked '+k+' '+s.id
    }
    const a=p.S[Math.round(t*p.n)],o=links.origins[s.id]
    s.x=a.c.x-o[0];s.z=a.c.z-o[2];s.y=a.c.y-o[1];s.pitch=-.05;s.yaw=s.drive=Math.atan2(-dir*a.dir.x,-dir*a.dir.z)
    draw(.06);return [s.id,s.place,s.ride,s.x,s.y,s.z]
   },[index,u,dir])
   console.log(index,dir,u,JSON.stringify(r))
   assert(Array.isArray(r));assert(r[2])
   if(dir===1&&[0,1,3,6,8,9,12,15,16].includes(u))await snap('link'+index+'_'+String(u).padStart(2,'0'),250)
   if(u===16)assert.equal(r[0],dir===1?['lunan','xiaoxiang'][index]:'lunan'===id?'yuelu':'lunan')
  }
 }
},{width:1280,height:720})
