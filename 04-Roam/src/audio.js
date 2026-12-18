// Entire soundscape synthesized at runtime, no streamed media.
export function makeAudio(){
 let ctx,out,vol=.65,wind,rain,motor,buffer,filter,music
 let i=0,next=0,chirp=2,step=0,thunder=0
 function start(){
  if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
  if(!window.AudioContext)return
  ctx=new AudioContext()
  out=ctx.createGain();out.gain.value=vol*.62;out.connect(ctx.destination)
  buffer=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
  let a=buffer.getChannelData(0)
  for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1
  function atmosphere(type,f){
   let s=ctx.createBufferSource(),g=ctx.createGain(),b=ctx.createBiquadFilter()
   s.buffer=buffer;s.loop=true;g.gain.value=0;b.type=type;b.frequency.value=f
   s.connect(b).connect(g).connect(out);s.start()
   return g
  }
  wind=atmosphere('lowpass',440);rain=atmosphere('highpass',690)
  motor=ctx.createOscillator();filter=ctx.createGain();filter.gain.value=0
  motor.connect(filter).connect(out);motor.start()
 }
 function tone(f,d=.22,a=.15,to=f,lag=0,wave='sine'){
  if(!ctx)return
  const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+lag
  o.type=wave;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(to,now+d)
  g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(a,now+Math.min(.024,d*.08))
  g.gain.exponentialRampToValueAtTime(.0001,now+d);o.connect(g).connect(out);o.start(now);o.stop(now+d+.03)
 }
 function noise(f,d,a,lag=0,pan=0){
  if(!ctx)return
  const o=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain(),now=ctx.currentTime+lag
  o.buffer=buffer;b.type='lowpass';b.frequency.value=f
  g.gain.setValueAtTime(a,now);g.gain.exponentialRampToValueAtTime(.0001,now+d)
  o.connect(b).connect(g)
  if(pan&&ctx.createStereoPanner){
   const p=ctx.createStereoPanner();p.pan.value=pan;g.connect(p).connect(out)
  }else g.connect(out)
  o.start(now,Math.random()*1.21);o.stop(now+d+.04)
 }
 // A synthetic training pulse, a short spatial tail and a quiet material cue.
 // Keep the level below the clipping threshold even in a long burst.
 function pulse({pistol=false,inside=false,material,distance=0}={}){
  if(!ctx)return
  const r=.93+Math.random()*.14,k=pistol?.79:1
  noise((pistol?6200:4380)*r,.104,.61,0,.12)
  tone((pistol?208:142)*r,pistol?.155:.21,.279*k,43,0,'triangle')
  noise(795,.206,.49*k,.017)
  noise(3110,.06,.137,.033,.37)
  tone(1270*r,.065,.048,911*r,.035)
  noise(1555,inside?.197:.29,inside?.181:.128,inside?.042:.09,-.47)
  noise(930,inside?.286:.45,inside?.137:.105,inside?.073:.14,.36)
  // A soft click when the visual cartridge reaches the floor.
  if(inside||material==='asphalt'||material==='concrete'){
   const t=.665+Math.random()*.061
   noise(6800,.059,.052,t,.59);tone(2810*r,.076,.012,2490*r,t)
  }
  if(!material||material==='target')return
  const delay=.013+Math.min(.16,distance*.003)
  const amp=1/(1+.033*Math.max(0,distance))
  if(material==='water'){
   noise(2290,.27,.227*amp,delay)
   tone(326*r,.129,.118*amp,654*r,delay+.051)
  }else if(/metal|glass|ceramic|light/.test(material)){
   noise(6210,.091,.184*amp,delay)
   tone(2130*r,.23,.066*amp,1848*r,delay)
   tone(3380*r,.135,.032*amp,3400*r,delay+.022)
  }else if(/plant|grass|paper|fabric|soil/.test(material)){
   noise(2460,.32,.147*amp,delay);noise(3280,.159,.097*amp,delay+.028,-.15)
  }else{
   noise(1750,.173,.259*amp,delay)
   tone((material==='wood'?406:296)*r,.126,.075*amp,124,delay,'triangle')
  }
 }
 function play(name,options){
  switch(name){
   case 'note':{const f=[293.66,329.63,392,440,493.88,587.33,659.25,783.99][options.index];tone(f,.94,.125);tone(f*2,.46,.033);tone(f*.5,1.14,.045);break}
   case 'snap':noise(3700,.069,.44);noise(2000,.08,.29,.083);break
   case 'shot':pulse(options);break
   case 'hit':tone(930,.22,.14);tone(1480,.31,.105,1480,.035);break
   case 'scan':for(let i=0;i<4;i++)tone(392*[1,1.5,2,2.5][i],.8,.13,392*[1,1.5,2,2.5][i],i*.082);break
   case 'bell':tone(987,.46,.12);tone(1244,.51,.10,1244,.154);break
   case 'switch':noise(1340,.075,.15);tone(470,.168,.09,685);break
   case 'step':noise(590,.136,.23);tone(88,.064,.058,41);break
   case 'drink':noise(920,.29,.15);tone(517,.106,.05,741,.32);break
   case 'reload':noise(4000,.12,.22);noise(3200,.17,.36,.45);noise(2800,.144,.22,.87);break
   default:tone(627,.108,.068,565)
  }
 }
 function update(s,dt,sec){
  if(!ctx)return
  let t=ctx.currentTime,walking=!s.room&&!s.panel
  const wet=['雷暴','雨夜'].includes(s.weather)
  if(s.volume!==vol){vol=s.volume;out.gain.setTargetAtTime(vol*.62,t,.035)}
  wind.gain.setTargetAtTime(walking?.082+s.speed*.015:.011,t,.16)
  rain.gain.setTargetAtTime(wet?(s.room?.015:s.weather==='雷暴'?.16:.096):0,t,.25)
  motor.frequency.setTargetAtTime(66+s.speed*14,t,.05)
  filter.gain.setTargetAtTime(s.ride?.027+s.speed*.004:0,t,.16)
  if(walking&&s.weather==='雷暴'&&Math.cos(sec*.813-.36)>.993&&t>thunder){thunder=t+4;noise(133,2.4,.8);noise(175,1.65,.58,.4)}
  if(t>step&&s.speed>.62&&!s.ride&&!s.jump&&!s.panel){
   play('step');step=t+(s.speed>4?.284:.45)
  }
  if(t>chirp&&walking&&!wet&&s.hour<18.6&&s.hour>5.4){
   chirp=t+4+Math.random()*5;tone(1920,.184,.021,3190);tone(2792,.25,.022,1906,.195)
  }
  if(t>next&&!s.round){
   const notes=[62,69,76,78,74,69,64,0,59,66,73,74,78,76,66,0,55,62,69,71,74,69,62,0,57,64,71,73,76,71,64,0]
   const n=notes[i],f=440*Math.pow(2,(n-69)/12)
   if(n){tone(f,1.44,.032);tone(2*f,.5,.006);if(i%8===0)tone(f*.5,3.6,.051)}
   next=t+.51+(i===31?3:0);i=(i+1)%notes.length
  }
 }
 return {start,play,update}
}
