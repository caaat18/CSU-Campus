const run=require('./play.cjs')
run(async({page,snap,go,key,button,state,ev,wait,ready,assert})=>{
 const hubs=await ev(()=>verify.s.campuses)
 await key('c')
 const issues=[]
 for (let district of hubs){
  for(let i=0;i<district.places.length;i++){
   let p=district.places[i],id=district.id
   await go(id,i)
   let d=await ev(()=>{const {s,zone,pass}=verify;let seen=[]
    for(let a=0;a<Math.PI*2;a+=Math.PI/8){
     let k=.2
     while(k<=3&&pass(s.x-Math.sin(a)*k,s.z-Math.cos(a)*k))k+=.2
     seen.push(k)
    }
    return [s.y,pass(s.x,s.z),Math.round(10*Math.max(...seen))/10,s.prompt,s.target?.kind,verify.renderer.info.render.triangles]})
   console.log(id,i,p.name,...d)
   if(d[0]<-80||!d[1]||d[2]<1.01||(['class','range','library','cafe'].includes(p.type)&&d[4]!=='building'))issues.push([id,i,d])
   await snap('poi_'+id+'_'+i,82)
  }
 }
 assert.deepEqual(issues,[])
},{width:864,height:486})
