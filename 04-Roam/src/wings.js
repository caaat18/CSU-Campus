import * as T from 'three'
// Activity spaces. Geometry, hit boxes and interaction points use the
// same coordinates as the rest of the indoor scene.
export function wing(type,kit,game){
 const {shell,windows,door,strip,wallClock,plant,box,post,rod,ring,panel,fill,text,line,disk,spot,person,block,shadow,laptop,tumbler,wood,shine,glow,volume}=kit
 const {s,dialog,play,save,toast}=game
 const [title,sub,color]={
  art:['模型工作室','ARCHITECTURE   /   STUDIO',0x6b4130],
  math:['数学建模工坊','MATHEMATICAL MODELLING',0x154948],
  physics:['光学实验室','OPTICS   /   LIGHT & COLOUR',0x1e3854],
  study:['静读室','STUDY HALL',0x635141],
  studio:['排练室','REHEARSAL   /   玉带草地音乐会',0x452e3b],
  gallery:['四季来信','CAMPUS PHOTO EXHIBITION',0x263e4e]}[type]
 const dark=0x283741,tan=0xd2a779,al=0xaab6b7,cream=0xe9e5db,white=0xf6faf2
 const music=type==='studio',exhibit=type==='gallery',study=type==='study'
 const opt=(label,run)=>({label,run})
 function prize(key,tag){
  const id='club.'+key,earned=!s.flags[id];s.flags[id]=true
  if(earned)s.coins+=20
  save();play('scan');toast(tag+(earned?'　+20 校园币':'　·　已完成'))
 }
 const act=(label,x,z,run,r=1.86)=>Object.assign(spot('event',label,x,z,r),{run})
 shell(music?0xae8c78:exhibit?0xe1ddd1:cream,0xf5f4ef,dark)
 windows(cream,dark,5,.91,3.5,.54);door(tan,dark)
 for(let i=-2;i<3;i++)for(let j=-1;j<2;j++)strip(4*j,i*2.7,3.72,2.84,.16,dark,music||study?0xffe0ac:0xf2fff8)
 wallClock(6.2,2.9,-7.21,0,.37)
 plant(-5.93,-6.07,1.4);plant(5.9,6.15,1.25)
 for(const side of [-1,1]){
  for(let i=0;i<19;i++)box(side*(4.24+i*.14),2.04,-7.4,.091,4.04,.132,tan,0,wood)
  box(side*5.4,2.93,-7.26,.5,.83,.32,dark)
  for(let y of [2.78,3.12])ring(side*5.4,y,-7.085,.102,al,shine,0,Math.PI/2)
 }
 box(0,2.27,-7.43,8.13,3.02,.14,dark)
 panel(0,2.27,-7.335,7.98,2.87,0,1530,550,(c,w,h)=>{
  fill(c,0,0,w,h,'#'+color.toString(16))
  for(let i=0;i<50;i++){line(c,30*i,0,30*i,h,1,'#ffffff0e');line(c,0,30*i,w,30*i,1,'#ffffff0e')}
  text(c,sub,62,88,32,'#a3e4d8');text(c,title,57,212,87,'#fff8e4')
  text(c,{art:'为湖边的小亭挑一款屋面。',physics:'改变入射角，观察光路。',math:'寻找环线上的最短路。',study:'慢一点，读完这一页。',studio:'记住旋律，接上最后一小节。',gallery:'同一条河，四种不同的天气。'}[type],62,330,37,'#eff5f1',400)
  text(c,'CENTRAL SOUTH UNIVERSITY     /     '+s.nearest.name,62,481,24,'#f1ce9d')
  if(type==='physics'){
   c.beginPath();c.moveTo(1080,80);c.lineTo(895,430);c.lineTo(1265,430);c.closePath();c.lineWidth=4;c.strokeStyle='#c9f8ff';c.stroke()
   line(c,728,325,979,271,7,'white')
   ;['#fa7658','#ffb15a','#fff183','#59ebab','#83cbff','#bb8fed'].forEach((k,j)=>{line(c,979,271,1173,255+j*8,5,k);line(c,1173,255+j*8,1472,291+j*33,7,k)})
  }else if(music){
   for(let j=0;j<5;j++)line(c,869,202+j*28,1450,202+j*28,2,'#edd4b2')
   ;[4,3,2,4,1,3].forEach((q,j)=>{let x=910+j*98,y=202+q*28;disk(c,x,y,14,'#ffd38d');line(c,x+13,y,x+13,y-106,4,'#ffd38d')})
  }else if(type==='math'){
   const nodes=[[894,289],[1165,109],[1190,412],[1435,260]]
   for(let [a,b,n] of [[0,1,3],[0,2,8],[1,2,2],[1,3,9],[2,3,4]]){
    let [x,y]=nodes[a],[u,v]=nodes[b];line(c,x,y,u,v,4,'#acceca');text(c,n,(x+u)/2+13,(y+v)/2-8,35,'#f3c992')
   }
   nodes.forEach(([x,y],j)=>{disk(c,x,y,35,'#b9e6cb');text(c,'ABCD'[j],x-14,y+12,36,'#144646')})
  }else for(let i=0;i<32;i++){
   const ht=58+Math.sin(i*17)*43+Math.sin(i*.18)*57;fill(c,865+i*18,340-ht,14,ht,'#c3e8de');fill(c,865+i*18,349,14,ht*.47,'#81a4ad')
  }
 })
 function table(x,z,w,d,c=tan){
  box(x,.766,z,w,.073,d,c,0,wood);block(x,z,w,d)
  for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w*.5-.14),.38,z+b*(d*.5-.12),.068,.76,.068,dark)
  shadow(x,z,w+.42,d+.31,.36)
 }
 function chair(x,z){
  box(x,.449,z,.51,.07,.48,dark);box(x,.71,z+.223,.5,.48,.053,color,0,wood)
  for(let a of [-1,1])for(let b of [-1,1])box(x+a*.187,.213,z+b*.176,.037,.43,.037,al,0,shine)
  block(x,z,.46,.46);shadow(x,z,.69,.66)
 }
 function quiz(head,body,choices,correct,success){
  dialog(head,body,choices.map((a,i)=>opt(a,()=>i===correct?prize(type,success):dialog('再试一次',type==='physics'?'角度以镜面的法线为基准，两侧对称。':'沿线相加。经过更多节点，也可能比直达更快。',[opt('继续',()=>quiz(head,body,choices,correct,success)),opt('回到室内')]))))
 }
 if(type==='art'){
  table(0,.69,4.21,2.96)
  box(0,.83,.69,4,.061,2.76,white)
  box(0,.87,.69,3.79,.029,2.54,0x84b6bc)
  for(let i=0;i<3;i++)box(0,.91+i*.064,.69,1.68-.12*i,.084,1.42-.12*i,0xe6cf9c)
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3
   post(.57*Math.sin(a),1.382,.69+.57*Math.cos(a),.033,.68,0x8b3b25)
  }
  const options=[['青瓦',0x344654],['朱漆',0xa5412d],['鎏金',0xe6ad43]]
  const roof=new T.Group()
  const m=new T.MeshPhongMaterial({color:options[s.flags.roof||0][1],shininess:48})
  for(let k=0;k<8;k++){
   const roofline=new T.Mesh(new T.CylinderGeometry(.89*(7-k)/8,.93*(8-k)/8,.083,6),m)
   roofline.position.y=1.718+.026*k+.005*k*k;roof.add(roofline)
  }
  roof.position.z=.69;kit.group.add(roof)
  for(let i=0;i<16;i++){
   const a=i*2.399,x=Math.cos(a)*1.43,z=.69+Math.sin(a)*.93
   if(z>1.52)continue
   post(x,1,z,.018,.27,tan);post(x,1.21,z,.093+.016*Math.sin(i),.27,0x668765)
  }
  for(let e of [-1,1]){
   table(4.61*e,-3,2.66,1.58,cream)
   laptop(4.61*e,.803,-3);chair(4.61*e,-1.85);plant(5.58*e,3.96,1.03)
   for(let i=0;i<6;i++)box(4.61*e-.85,.82+i*.038,-3,.53,.036,.38,i%2?cream:tan,i*.08)
   for(let i=0;i<4;i++){
    const x=e*(1.1+i*.84)
    box(x,.098,-5.41,.73,.187,1.13,white)
    box(x,.234,-5.41,.59,.096,.76,tan)
    for(let j=0;j<3+i;j++)box(x,.36+j*.166,-5.41,.54,.158,.58,white,j*(i+1)*.118)
   }
  }
  person(1,-4.61,-1.85,0,true)
  const choose=()=>dialog('玉带河 · 湖心亭','选一种屋面，看它在自然光下的颜色。当前作品会保存在本机。',options.map(([name,col],i)=>opt(name,()=>{
   s.flags.roof=i;m.color.setHex(col);prize('art','试作完成 · '+name)
  })))
  act('改造湖心亭 · 选材',0,3.19,choose,2.42)
  act('阅读设计手册',0,-4.52,()=>dialog('纸上造楼','用同样的一叠方形卡片，逐层转过不同的角度。试着从侧面看这四座白模，哪一座的轮廓最接近螺旋线？',[opt('到另一侧看看')]))
 }else if(music){
  table(0,-3.41,3.38,.85,dark)
  box(0,.858,-3.42,3.2,.15,.78,0x191b1c)
  for(let j=0;j<36;j++){
   let x=-1.493+j*.0855
   box(x,.958,-3.31,.081,.052,.52,white)
   if(![2,6].includes(j%7)&&j<35)box(x+.043,.999,-3.397,.048,.062,.339,0x191919)
  }
  for(let side of [-1,1]){
   for(let j=0;j<3;j++){
    const x=side*(2.92+j*.78),z=-.44+j*.46
    post(x,.57,z,.024,1.14,dark);post(x,.036,z,.24,.062,dark);box(x,1.26,z,.62,.37,.044,dark,0,undefined,-.37)
    box(x,1.27,z+.025,.49,.3,.015,cream,0,undefined,-.37)
    chair(x,z+.88)
   }
   for(let i=0;i<7;i++)box(6.93,2,-6+i*1.84,.1,2.99,1.61,i%2?0x71443b:0x815447,0,wood)
  }
  person(1,-2.92,.44,0,true);person(2,3.7,.9,0,true)
  function melody(){
   const patterns=[[0,2,4,2],[4,2,0,2],[2,0,2,4]],m=patterns[Math.floor(Math.random()*3)]
   function listen(){
    m.forEach((index,i)=>setTimeout(()=>play('note',{index}),350*i))
    dialog('草地音乐会 · 合奏','听四个音，弹回同一句旋律。低音是 1，中音是 3，高音是 5。',[opt('听一遍示范音阶',()=>{[0,2,4].forEach((index,i)=>setTimeout(()=>play('note',{index}),300*i));dialog('示范音阶','低、中、高分别对应 1、3、5。准备好之后，再听一次要弹的旋律。',[opt('重听旋律',listen),opt('开始弹奏',()=>phrase(0,[]))]) }),opt('开始弹奏',()=>phrase(0,[])),opt('重听',listen)])
   }
   function phrase(i,out){
    dialog('合奏　'+(i+1)+' / 4','琴键　'+out.concat(Array(4-i).fill('—')).join('   '),[0,2,4].map((index,j)=>opt(['1　低音','3　中音','5　高音'][j],()=>{
     play('note',{index});const next=out.concat(index+1)
     if(i<3)return phrase(i+1,next)
     if(next.every((k,j)=>k===m[j]+1))prize('studio','排练成功 · 情人坡解锁安可曲')
     else dialog('错过了半拍','原曲　'+m.map(k=>k+1).join('   ')+'\n演奏　'+next.join('   '),[opt('再来一次',listen),opt('稍后再试')])
    })))
   }
   listen()
  }
  act('弹奏 · 草地音乐会',0,-2.24,melody,2.65)
  act('打开乐谱',0,4.75,()=>dialog('缺一名键盘手','我们要去情人坡演出。到电子琴前试弹四个音，演奏成功就能在坡上听到安可曲。',[opt('去试试')]))
 }else if(exhibit){
  const series=[['朝雾','有人等一班早车，有人在等第一束光。',0xaccac7],['午后','连廊下的风，把笔记翻到了下一章。',0x5fadda],['晚霞','桥上的人停下来，水面也跟着静了。',0xf19660],['夜雨','最后一间亮灯的教室，倒映在路面上。',0x334368]]
  for(let j=0;j<4;j++){
   const [name,body,col]=series[j],z=4.92-j*3.37
   box(3.86,1.7,z,.38,3.4,2.94,dark);block(3.86,z,.38,2.94)
   panel(3.652,1.96,z,2.59,1.66,-Math.PI/2,804,510,(c,w,h)=>{
    const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#'+col.toString(16));gr.addColorStop(.6,j===3?'#566787':'#ffe2bf');gr.addColorStop(.61,'#718c91');gr.addColorStop(1,'#273948');fill(c,0,0,w,h,gr)
    disk(c,178+j*134,152+j*29,42,'#fff1cb')
    for(let k=0;k<17;k++){let r=rnd01(k*j+3+k)*65+12;fill(c,k*50,303-r,47,r,'#243841');fill(c,k*50,315,43,r*.86,'#415563')}
    for(let k=0;k<155;k++)fill(c,rnd01(k*.546)*w,315+rnd01(k)*189,83,2,'#ffefcc44')
    text(c,name,40,69,44,'white')
   })
   function rnd01(x){return (1+Math.sin(x*474.42))*.5}
   act('赏画 · '+name,2.32,z,()=>{s.flags['gallery'+j]=true;save();let n=series.filter((v,i)=>s.flags['gallery'+i]).length;dialog(name+'　'+n+' / 4',body,[opt(n===4?'集齐四季明信片':'收好明信片',()=>{if(n===4)prize(type,'四季来信')})])},1.57)
   if(j%2){box(-2.32,.25,z,1.33,.5,2.91,tan,0,wood);block(-2.32,z,1.33,2.91);spot('sit','坐下赏画',-1.1,z,1.19,0,[-1.95,z,-Math.PI/2])}
  }
  person(1,2,-4,-Math.PI/2)
 }else{
  for(let j=0;j<3;j++)for(let dir of [-1,1]){
   const x=dir*3.26,z=3.5-j*3.63
   table(x,z,4,1.39,type==='physics'?0xb8cccb:tan)
   for(let b of [-1,1])chair(x+b*.91,z+1.13)
   if(j===1)person(1,x+.91,z+1.13,0,true)
   if(type==='physics'){
    box(x,.834,z,3.62,.056,.39,dark)
    for(let k=0;k<4;k++){
     const px=x-1.38+k*.94
     post(px,1.086,z,.03,.44,al,shine);box(px,.904,z,.266,.103,.356,al)
     if(k===0)box(px,1.342,z,.39,.18,.23,0xb65637)
     else if(k===3)box(px,1.33,z,.043,.65,.61,white)
     else ring(px,1.34,z,.213,dark,shine,Math.PI/2)
    }
    box(x,1.34,z,2.91,.011,.011,0xff584b,0,glow)
   }else{
    laptop(x+.91,.803,z+.12);tumbler(x+.45,.803,z-.18,0x5b927e)
    for(let l=0;l<4;l++)box(x-.97,.829+l*.049,z,.44,.047,.31,[0x647d84,0xe0d0ae,0x993c35,cream][l],l*.033)
    if(study){post(x,1.114,z,.024,.61,al);box(x,1.428,z,2.61,.088,.14,dark);box(x,1.376,z,2.51,.024,.113,0xfff1c3,0,glow)}
   }
   spot('sit','坐下自习',x-.94,z+1.72,.94,0,[x-.91,z+1.13,0])
  }
  if(type==='math')act('推演 · 最短路',0,4.95,()=>quiz('给骑手指路','下课前从 A 送到 D。路线用时依次为 AB 3 分、AC 8 分、BC 2 分、BD 9 分、CD 4 分。选哪条最快？',['A → B → D','A → B → C → D','A → C → D'],1,'最快只用 9 分钟'))
  if(type==='physics')act('调试 · 反射镜',0,4.95,()=>quiz('光路偏转','入射光与镜面夹角为 30°，请按相对法线的角度设置反射接收器。',['30°','45°','60°'],2,'接收器对准了反射光'))
  if(study)spot('read','翻阅桌上的笔记',0,4.95,1.6)
  for(let j=0;j<4;j++){
   const z=-5+j*3.15
   box(6.73,1.13,z,.47,2.26,2.66,dark);block(6.73,z,.47,2.66)
   for(let k=0;k<5;k++)for(let n=0;n<18;n++)box(6.49,.24+.42*k,z-1.16+.135*n,.105,.30+.071*Math.sin(n*k),.12,[0xcaab80,0x95a8a3,0xe8dfca,0x6c8e9b][(k+n)%4])
  }
 }
}
