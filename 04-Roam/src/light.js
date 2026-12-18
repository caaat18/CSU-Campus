import * as T from 'three'
import {glowTexture} from './park.js'
const vec=(...v)=>new T.Vector3(...v)
const clamp=T.MathUtils.clamp
const fbm=`
float rnd(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z); }
float noiz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y); }
float fbm(vec2 p){
 mat2 r=mat2(1.6,-1.2,1.2,1.6); float v=.5*noiz(p);p=r*p;v+=.25*noiz(p);p=r*p;v+=.125*noiz(p);p=r*p;v+=.0625*noiz(p);return v; }
`
const common=`
uniform vec3 skyHigh, horizon, sunDir, sunTint;
uniform float track;
uniform float night, rain, snow, dusk, aurora, storm, glow, t;
vec3 horizonAt(vec3 rd){
 float u=clamp(rd.y,0.,1.);
 float s=max(0.,dot(rd,sunDir));
 vec3 col=mix(horizon,skyHigh,pow(smoothstep(-.015,.81,u),.42));
 return col+sunTint*glow*(.59*pow(s,8.)+.9*pow(s,83.)+3.5*pow(s,811.)+16.*smoothstep(.99982,.99991,s));
}
vec3 auroras(vec3 rd) {
 float x=atan(rd.x,rd.z);
 float arc=rd.y-.34-.128*sin(3.*x+.23*t)-.057*sin(9.*x+.3*t);
 float band=exp(-abs(arc)*6.)*smoothstep(-.062,.046,arc)*(.72+.28*sin(x*6.+.28*t));
 return vec3(.065,.88,.62)*band*(.48+.73*noiz(vec2(x*76.+t,.07*t))) + vec3(.27,.12,.49)*exp(-abs(arc-.21)*9.)*.55;
}
`
const sky=`varying vec3 ray;
`+fbm+common+`
void main(){
 vec3 d=normalize(ray);
 vec3 col=horizonAt(d);
 float height=max(d.y,.018);
 vec2 co=d.xz/(height+.10);
 if(d.y>0.){
  float star=rnd(floor(co*135.));
  col+=night*(1.-rain)*smoothstep(.99945,1.,star)*pow(max(.0,sin(d.y*3.)),.6)*1.8;
  col+=aurora*auroras(d);
  vec2 w=co*1.48+vec2(.012*t*(1.+storm*5.),.005*t);
  float density=fbm(w*vec2(.73,1.15))+.09*fbm(w*4.);
  float cover=clamp(.21+rain*.61+snow*.62+storm*.2,0.,1.);
  float alpha=smoothstep(.61-cover*.48,.89-cover*.4,density);
  vec3 high=mix(vec3(1.32,1.4,1.45),vec3(1.55,.52,.23),dusk);
  high=mix(high,vec3(.134,.18,.26),rain);
  high=mix(high,vec3(.028,.04,.082),night);
  col=mix(col,high*(1.32-density*.67)+sunTint*glow*.14*max(dot(sunDir,d),0.),alpha*(1.-aurora*.78)*smoothstep(0.,.12,d.y));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`
function weatherMaterial(uniforms){
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,flatShading:true,roughness:.8})
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms)
  s.vertexShader='attribute vec4 tint; varying vec4 trace; varying vec3 posW;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.0,1.0,0.0);').replace('#include <begin_vertex>',`
   #include <begin_vertex>
   trace=tint;posW=(modelMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='varying vec4 trace; varying vec3 posW; uniform sampler2D reflection;uniform mat4 projector;uniform float plane,reflecting;\n'+fbm+common+s.fragmentShader
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
   int tag=int(trace.w*255.+.5);
   vec3 b=trace.rgb*trace.rgb;
   vec3 n=normalize(cross(dFdx(posW),dFdy(posW)));
   vec3 V=normalize(posW-cameraPosition);float dist=distance(posW,cameraPosition);
   float up=max(n.y,0.);float rnd1=noiz(posW.xz*.38);
   vec2 uv=abs(n.y)>.62?posW.xz:vec2(abs(n.z)>abs(n.x)?posW.x:posW.z,posW.y);
   float grain=noiz(uv*47.);
   float slope=0.;
   float wet=rain*smoothstep(.67,.95,up);
   if(tag==1||tag==9){
    b*=.46+.61*fbm(uv*.57)+grain*.45;
    b*=mix(vec3(.66,.8,.72),vec3(1.13,1.02,.9),noiz(uv*.13));
    wet*=.15;
   }else if(tag==3){b*=.69+.26*grain+.23*rnd1;}
   else if(tag==4||tag==7||tag==8){
    vec2 tile=uv*(tag==7?vec2(3.25,7.8):tag==4?vec2(1.37,2.06):vec2(.61,1.12));
    if(tag==7)tile.x+=.5*mod(floor(tile.y),2.);
    vec2 border=abs(fract(tile)-.5);
    vec2 aaf=max(fwidth(tile),vec2(.0001));
    float seam=max(smoothstep(.483-aaf.x,.499+aaf.x,border.x),smoothstep(.483-aaf.y,.499+aaf.y,border.y));
    b*=.88+.105*rnd(floor(tile))+.082*grain;
    b*=1.-.41*seam*(1.-smoothstep(.01,.15,max(aaf.x,aaf.y)));
   }else if(tag==10)b*=.65+.52*noiz(uv*vec2(2.,52.));
   float frost=snow*(.83+.35*rnd1)*smoothstep(.41,.93,up);
   if(tag==3||tag==11)frost*=.48;
   if(tag==2||tag==6||tag==5)frost=0.;
   b=mix(b,vec3(.83,.883,.92),clamp(frost,0.,1.));
   b*=1.-.32*wet;
   diffuseColor.rgb=b;
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=tag==2?.155:tag==5?.24:mix(.84,.15+.2*rnd1,wet);
  `)
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 R=reflect(V,n);
   vec3 refl=horizonAt(normalize(vec3(R.x,max(.0,R.y),R.z)));
   outgoingLight+=night*vec3(.017,.023,.041)*b*2.7; if(track>.02){
    vec2 field=abs(posW.xz+vec2(641.92,398.48));
    float amt=1.-smoothstep(60.,97.,length(vec2(field.x,max(field.y-42.,0.))));
    outgoingLight+=track*amt*b*vec3(.46,.57,.67)*(.46+.58*up);
   }
   if(tag==6)outgoingLight+=trace.g<.37?vec3(2.9,.06,.01):night*vec3(4.8,3.45,1.88)+vec3(.17);
   if(tag==5){
    float sideU=abs(n.x)>abs(n.z)?posW.z:posW.x;
    vec2 co=vec2(sideU*.344,(posW.y-.66)*.262);
    float cell=rnd(floor(co));
    float shade=1.-.16*step(.7,fract(co.y*5.));
    vec3 warm=mix(vec3(1.83,1.05,.48),vec3(1.33,1.5,1.74),smoothstep(.7,1.,cell));
    vec3 inside=warm*(.30+.56*cell)*shade*(.82+.21*sin(co.x*19.));
    float lit=smoothstep(.27,.32,cell);
    outgoingLight=outgoingLight*.55+refl*(.135+.53*pow(1.-abs(dot(n,V)),3.))+night*inside*lit;
   }
   if(tag==2||wet>.09){
    float wv=tag==2?.033:.005*wet;
    vec2 p=posW.xz;
    float dx=noiz(p*vec2(1.9,14.2)+vec2(t*.42,t*.77))-.5;
    float dz=noiz(p*vec2(7.5,1.3)+vec2(t*-.46,t*.56))-.5;
    R.xz+=wv*vec2(dx,dz)*6.;
    vec3 skyRefl=horizonAt(normalize(R))+aurora*auroras(normalize(R));
    vec4 view=projector*vec4(posW.x,plane,posW.z,1.);
    vec2 scr=view.xy/max(.001,view.w)*.5+.5+wv*vec2(dx,dz);
    vec3 mir=skyRefl;
    if(reflecting>.1&&min(scr.x,scr.y)>.006&&max(scr.x,scr.y)<.994&&abs(plane-posW.y)<.52)mir=texture2D(reflection,scr).rgb;
    float f=pow(1.-abs(dot(V,n)),3.);
    if(tag==2)outgoingLight=mix(vec3(.012,.083,.082)*mix(.85,.11,night),mir,.44+.49*f);
    else outgoingLight=mix(outgoingLight,mir,wet*min(.68,.108+.10*rnd1+.5*f));
   }
   #include <opaque_fragment>
  `)
 }
 return m
}
function particles(){
 const array=new Float32Array(3800*3)
 for(let i=0;i<array.length;i++)array[i]=(Math.random()-.5)*[32,21,32][i%3]
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(array,3))
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},snow:{value:0},storm:{value:0},density:{value:1}},vertexShader:`
 uniform float t,snow,storm;varying float alpha;
 void main(){
  vec3 p=position; p-=cameraPosition;
  p.y-=t*mix(12.,1.43,snow);
  p.x+=t*(1.+storm*3.)+sin(t*1.7+p.y*.4)*snow*.6;
  p=mod(p+vec3(16.,10.5,16.),vec3(32.,21.,32.))-vec3(16.,10.5,16.);
  vec4 mv=viewMatrix*vec4(cameraPosition+p,1.);alpha=1.-smoothstep(7.,16.,length(p));
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(130./max(.1,-mv.z),2.,37.)*mix(1.,.42,snow);
 }`,fragmentShader:`
 varying float alpha;uniform float snow,storm,density;
 void main(){
  vec2 v=gl_PointCoord-.5;
  float a=snow>.1?(1.-smoothstep(.08,.48,length(v)))*.935:(1.-smoothstep(.012,.054,abs(v.x-v.y*(.1+.26*storm))))*.43;
  gl_FragColor=vec4(.85,.93,1.,a*alpha*density);
 }`})
 const mesh=new T.Points(geo,m);mesh.frustumCulled=false;mesh.renderOrder=4
 return mesh
}
export function daylight(scene,renderer,cam){
 const sun=new T.DirectionalLight(0xffefcf,3.25),hemi=new T.HemisphereLight(0xd8edff,0x8d918e,1.42)
 const skyHigh=new T.Color(),horizon=new T.Color(),sunTint=new T.Color(),sunDir=vec()
 const v={track:0,skyHigh,horizon,sunTint,sunDir,night:0,rain:0,snow:0,dusk:0,aurora:0,storm:0,glow:1,t:0,projector:new T.Matrix4(),plane:-1,reflecting:0,reflection:null}
 const U=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,{value:x}]))
 const skybox=new T.Mesh(new T.SphereGeometry(1250,48,24),new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,vertexShader:`
  varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:sky}))
 skybox.frustumCulled=false;skybox.renderOrder=8
 const flakes=particles(),drops=particles()
 scene.add(sun,sun.target,hemi,skybox,flakes,drops)
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00029;sun.shadow.normalBias=.058
 Object.assign(sun.shadow.camera,{near:.4,far:240,left:-53,right:53,top:53,bottom:-53})
 sun.shadow.camera.updateProjectionMatrix()
 const fog=new T.FogExp2(0xc8dceb,.0029)
 const material=weatherMaterial(U),pt=new T.SpotLight(0xfff0d8,0,35,.39,.61,1.48)
 cam.add(pt,pt.target);pt.position.set(.14,-.10,-.18);pt.target.position.set(0,0,-9)
 const rt=new T.WebGLRenderTarget(780,438,{type:T.HalfFloatType}),mirror=new T.PerspectiveCamera()
 const up=vec(),aim=vec(),clip=new T.Plane(vec(0,1,0),0),tmp=new T.Vector4(),qq=new T.Vector4()
 let renderCount=0
 // Mirrored frustum with the water surface as an oblique near plane.
 function reflect(y,q,zone){
  const eye=cam.position
  U.reflecting.value=0
  if(!q||eye.y<y+.08)return
  if((renderCount++%(q===2?1:2))===0){
   const span=q===2?960:600
   rt.setSize(span,Math.floor(span/cam.aspect))
   mirror.copy(cam,false)
   mirror.position.y=y*2-eye.y
   cam.getWorldDirection(aim);aim.y*=-1
   mirror.up.copy(up.set(0,1,0).applyQuaternion(cam.quaternion));mirror.up.y*=-1
   mirror.lookAt(aim.add(mirror.position));mirror.updateMatrixWorld()
   U.projector.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
   clip.setComponents(0,1,0,-y-.045).applyMatrix4(mirror.matrixWorldInverse)
   tmp.set(clip.normal.x,clip.normal.y,clip.normal.z,clip.constant)
   const e=mirror.projectionMatrix.elements
   qq.set((Math.sign(tmp.x)+e[8])/e[0],(Math.sign(tmp.y)+e[9])/e[5],-1,(1+e[10])/e[14])
   tmp.multiplyScalar(2/tmp.dot(qq))
   e[2]=tmp.x;e[6]=tmp.y;e[10]=tmp.z+1;e[14]=tmp.w
   U.reflection.value=null
   renderer.setRenderTarget(rt);renderer.render(scene,mirror);renderer.setRenderTarget(null)
   U.reflection.value=rt.texture
  }
  U.reflecting.value=1;U.plane.value=y
 }
 let climate,previous,shown,blend=1
 function update(s,sec,delta){
  const {weather,quality}=s
  const next=[s.hour,+(weather==='雨夜'||weather==='雷暴'),+(weather==='飘雪'),+(weather==='雷暴'),+(weather==='极光')]
  if(weather!==climate){previous=shown||next;blend=shown?0:1;climate=weather}
  blend=Math.min(1,blend+delta/1.28)
  const mix=blend*blend*(3-2*blend)
  shown=next.map((v,i)=>previous[i]+mix*(v-previous[i]))
  const [hour,rain,snow,storm,aurora]=shown
  const angle=(hour-6.28)*Math.PI/12.41
  const height=Math.sin(angle)*.85
  const night=1-T.MathUtils.smoothstep(height,-.166,.14),dusk=1-T.MathUtils.smoothstep(Math.abs(height),.027,.32)
  const flash=storm*(Math.pow(Math.max(0,Math.cos(sec*.813)),1160)+.54*Math.pow(Math.max(0,Math.cos(sec*.813-.135)),980))
  const glow=(1-rain)*(.99-.96*snow)*(1-night*.92)
  const col=new T.Color()
  skyHigh.set(0x438ed4).lerp(col.set(0x415686),dusk).lerp(col.set(0x718697),rain).lerp(col.set(0xa3b2c3),snow).lerp(col.set(0x071530),night)
  horizon.set(0xdce8ef).lerp(col.set(0xffa869),dusk).lerp(col.set(0x98aebf),rain).lerp(col.set(0xd9e5ea),snow).lerp(col.set(0x354565),night).multiplyScalar(1+flash*4)
  sunTint.set(0xffedcf).lerp(col.set(0xff9854),dusk*.88)
  sunDir.set(Math.cos(angle),height,.37+.33*Math.sin(angle)).normalize()
  const indoor=!!s.room
  scene.fog=indoor?null:fog;fog.color.copy(horizon)
  fog.density=(.0028+night*.0014+rain*.0051+snow*.0062)*[1.48,1,.8][quality]
  skybox.visible=!indoor;skybox.position.copy(cam.position)
  sun.visible=!indoor;sun.castShadow=!indoor&&quality>0
  const centerX=Math.round(cam.position.x),centerZ=Math.round(cam.position.z)
  sun.target.position.set(centerX,Math.round(cam.position.y)-2,centerZ)
  sun.position.copy(sun.target.position).addScaledVector(night>.65?up.set(-.67,.56,.42).normalize():sunDir,110)
  sun.intensity=(3.51*(1-.5*dusk)*(1-night)+.14*night)*(1-rain*.94)*(1-snow*.74)+flash*1.83
  sun.color.copy(sunTint).lerp(col.set(0x92b6ff),night)
  hemi.color.set(0xdbedff).lerp(col.set(0x93b4f2),night);hemi.groundColor.set(0xaba195).lerp(col.set(0x716e92),night)
  hemi.intensity=(1.36-.3*dusk+.3*snow)*(1-night*.56)*(1-.13*rain)+flash*2
  if(indoor){hemi.color.set(0xffffff);hemi.groundColor.set(0xfff4ef);hemi.intensity=1.25}
  pt.intensity=s.flashlight?190:0
  renderer.toneMappingExposure=indoor?1.12:1.07+night*.18
  for(let [k,n] of Object.entries({track:s.id==='xiaoxiang'?night:0,night:Math.min(1,night+dusk*.31),rain,snow,dusk,storm,aurora,glow,t:sec}))U[k].value=n
  for(const p of [flakes,drops]){
   const snowLayer=p===flakes,rate=snowLayer?snow:rain
   p.visible=!indoor&&rate>.001
   const f=p.material.uniforms
   f.t.value=sec;f.snow.value=+snowLayer;f.storm.value=storm;f.density.value=rate
  }
  return {night:U.night.value,wind:.012+.065*storm+.011*rain,snow,rain}
 }
 return {update,reflect,material,U}
}
