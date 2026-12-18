// Centre-of-view ray picking for the scanner and non-destructive visual effects.
// Source tile IDs are retained on the CPU. Older packs still expose their shader tag.
import * as T from 'three'
const family={
  stone:'石材',concrete:'混凝土',asphalt:'沥青路面',brick:'砌筑砖',soil:'泥土',wood:'木材',
  metal:'金属',glass:'玻璃',ceramic:'陶瓷',water:'水面',grass:'草地',plant:'绿植',
  plastic:'塑料',fabric:'织物',paper:'纸张',light:'灯具',rubber:'橡胶',paint:'涂装面',target:'运动靶'
}
const tags=['','grass','water','asphalt','stone','glass','light','brick','concrete','grass','wood','paint']
const names={
  'XX_stone_pale':['stone','浅色石材'],'XX_glass_dark':['glass','深色玻璃'],'XX_metal_aluminium':['metal','铝合金'],
  XX_metal_alu:['metal','铝合金'],XX_metal_nickel:['metal','镍色金属'],XX_metal_silver:['metal','银色金属'],
  XX_metal_gold:['metal','金色金属'],XX_wood_cedar:['wood','杉木'],XX_glass_frost:['glass','磨砂玻璃'],
  XX_glass_ice:['glass','浅色玻璃'],XX_glass_mirror:['glass','镜面玻璃'],XX_glass_blue:['glass','蓝色玻璃'],
  XX_glass_pane:['glass','平板玻璃'],XX_stone_slate:['stone','板岩'],XX_stone_base:['stone','基座石'],
  XX_stone_step:['stone','石阶'],XX_stone_buff:['stone','米黄石材'],XX_stone_grey:['stone','灰色石材'],
  XX_concrete_joint:['concrete','混凝土接缝'],XX_paint_verm:['paint','朱红漆'],XX_paint_jade:['paint','青绿漆'],
  XX_paint_indigo:['paint','靛蓝漆'],XX_paint_label:['paint','印刷标识'],XX_plant_leaves:['plant','枝叶'],
  XX_light_led:['light','发光二极管'],XX_light_night:['light','夜景照明'],
  asphalt:['asphalt'],bank:['stone','驳岸石'],bark:['wood','树皮'],brick:['brick'],concrete:['concrete'],
  grass:['grass'],d_grass:['grass','草坡'],park:['grass'],greenroof:['grass','屋顶绿化'],meadow:['grass','草甸'],
  hedge:['plant','绿篱'],forest:['plant','林木'],gravel:['stone','砾石'],marble:['stone','大理石'],
  mud:['soil'],water:['water'],wood:['wood'],metal:['metal'],rail:['metal','金属栏杆'],tin:['metal','金属板'],
  steel:['metal','钢材'],d_zinc:['metal','锌板'],tile:['ceramic','面砖'],stone:['stone'],
  mark:['paint','路面标线'],yellow:['paint','道路标线'],walk:['stone','步道铺装'],paving:['stone','铺路石'],
  plaza:['stone','广场铺装'],cs_buff:['stone','浅色饰面石'],cs_weathered:['concrete','风化墙面'],cs_red:['brick','红砖'],
  ln_porcelain:['ceramic','瓷砖'],ln_library_stone:['stone','石材饰面'],ln_ochre:['paint','赭色涂层'],
  wall:['concrete','墙体'],ivory:['stone','浅色石材'],trim:['stone','装饰线脚'],roof:['concrete','屋面'],
  white:['metal','白色涂层金属'],dark:['paint','深色饰面'],cs_net:['fabric','围网'],
  clear_dining:['glass','玻璃幕墙'],clear_stair:['glass','楼梯间玻璃'],auto_glass:['glass','车窗玻璃'],
  river_granite:['stone','花岗岩'],river_seat:['stone','石凳'],river_coping:['stone','压顶石'],
  river_rubber:['rubber','塑胶跑道'],river_gilt:['metal','鎏金饰面'],river_pier:['concrete','桥墩'],
  river_tiles:['ceramic','陶瓦'],river_blue:['paint','蓝色彩绘'],river_red:['paint','朱红漆'],
  river_paint:['paint','涂装面'],river_oxide:['paint','氧化铁红漆'],river_stone:['stone','石料'],river_wood:['wood','木构件'],
  '石缝木色':['wood','木饰面'],'餐桌':['wood','餐桌面'],'软椅':['fabric','坐垫'],'瓷缝':['ceramic','瓷砖接缝'],
  '金墨':['paint','金色题字'],'分区黄管':['metal','黄漆管道'],'止步带':['rubber','止步带'],
  '基坑 · 红壤与石屑':['soil','红壤与石屑'],'砖红织物':['fabric','砖红织物'],'书庭 · 木地板':['wood','木地板'],
  '建筑与家具':['paint','室内饰面'],'室内标识':['paint','印刷标识'],'柔光与灯槽':['light','灯槽'],
  '白石幕墙':['stone','白石幕墙'],'水磨石 · 通体地砖':['stone','水磨石地砖']
}
const rules=[
 [/灯|^glow_|^lit_/i,'light','照明灯具'],[/glass|window|mirr|玻|釉背板/i,'glass','建筑玻璃'],
 [/花岗石|花岗岩/,'stone','花岗岩'],[/白砂石/,'stone','白砂石'],[/石|磨光/,'stone','石材饰面'],
 [/timber|木/i,'wood','木饰面'],[/brick|砖/i,'brick','墙砖'],[/黄铜/,'metal','黄铜'],
 [/铝/,'metal','铝合金'],[/钢|锌|金属|车架|支架/,'metal','金属构件'],[/leaf_|绿植|枝叶|^hill/i,'plant','植物'],
 [/混凝土/,'concrete'],[/藏书|纸张/,'paper','书刊'],[/密目网|帘|织物|布/,'fabric'],[/红壤/,'soil','红壤'],
 [/瓦|瓷/,'ceramic'],[/^#|^东门|shadow/,'paint','装饰面']
]
function classify(obj,m,source,tag,col){
  const data=obj.userData
  if(data.parkTree){
    if(!m.alphaTest&&col.r>col.g*1.2&&col.g>col.b*1.12&&col.r<.32)return ['wood','树干']
    return ['plant','枝叶']
  }
  if(data.lane||data.hit||/^运动靶 \d/.test(obj.name))return ['target','运动靶']
  const n=(source||m.name||obj.name||'').replace(/\.\d{3}$/,'')
  const explicit=data.surfaceType||m.userData?.surfaceType||n.match(/^XX_([a-z]+)(?:_|$)/)?.[1]
  if(Object.hasOwn(names,n))return names[n]
  if(explicit&&Object.hasOwn(family,explicit))return [explicit]
  if(n==='软装与绿植')return col.g>col.r*1.04&&col.g>col.b*1.1?['plant','绿植']:['fabric','软装织物']
  if(n.startsWith('地坪')){
    const room=obj.parent?.name||''
    if(room.includes('靶场'))return ['rubber','橡胶地坪']
    return room.includes('咖啡')?['wood','木地板']:['ceramic','地砖']
  }
  for(const [regex,type,label] of rules)if(regex.test(n))return [type,label]
  if(Object.hasOwn(family,n))return [n]
  if(tags[tag])return [tags[tag]]
  if(m.isMeshPhysicalMaterial&&m.transmission>0)return ['glass']
  if(m.metalness>.46)return ['metal']
  if(m.isMeshBasicMaterial&&m.toneMapped===false)return ['light']
  return ['concrete','建筑表面']
}

// Reuse tiny blocks of local AABBs. The exported streams preserve neighbouring
// triangles of windows, paving and trims. A block cache lives only with its geometry.
const BLOCK=192 // indices, 64 faces
const cached=new WeakMap(),images=new WeakMap()
function blocks(g) {
  const p=g.attributes.position,index=g.index,n=index?index.count:p.count
  if(n<=BLOCK*2||p.isInterleavedBufferAttribute||p.normalized)return null
  let result=cached.get(g)
  if(result&&result.version===p.version&&result.indices===index?.version)return result.boxes
  const a=p.array,ids=index?.array,b=new Float32Array(Math.ceil(n/BLOCK)*6)
  for(let i=0,j=0;i<n;i+=BLOCK,j+=6){
    let x=Infinity,y=x,z=x,X=-x,Y=X,Z=X
    for(let q=i,end=Math.min(n,i+BLOCK);q<end;q++){
      const k=(ids?ids[q]:q)*3,u=a[k],v=a[k+1],w=a[k+2]
      if(u<x)x=u;if(u>X)X=u;if(v<y)y=v;if(v>Y)Y=v;if(w<z)z=w;if(w>Z)Z=w
    }
    b[j]=x;b[j+1]=y;b[j+2]=z;b[j+3]=X;b[j+4]=Y;b[j+5]=Z
  }
  cached.set(g,{version:p.version,indices:index?.version,boxes:b})
  return b
}
const uv=new T.Vector2(),sample=new T.Color(),tint=new T.Color()
function pixels(t){
  const src=t.image
  if(!src?.width||!src?.height)return null
  let entry=images.get(t)
  if(entry&&entry.version===t.version)return entry.pixels
  let px=null
  if(src.data?.length===src.width*src.height*4&&src.data.BYTES_PER_ELEMENT===1)px=src
  else if(typeof document!=='undefined'&&!src.data){
    try {
      const c=document.createElement('canvas'),r=Math.min(1,768/Math.max(src.width,src.height))
      c.width=Math.max(1,Math.round(src.width*r));c.height=Math.max(1,Math.round(src.height*r))
      const ctx=c.getContext('2d',{willReadFrequently:true})
      ctx.drawImage(src,0,0,c.width,c.height)
      px=ctx.getImageData(0,0,c.width,c.height)
    }catch{/* An external, unreadable texture falls back to its base colour. */}
  }
  images.set(t,{version:t.version,pixels:px})
  return px
}
function mix(attr,a,b,c,weights,axis){
  return attr.getComponent(a,axis)*weights.x+attr.getComponent(b,axis)*weights.y+attr.getComponent(c,axis)*weights.z
}
function colour(m,g,a,b,c,w,instanced,instance) {
  const v=g.attributes
  if(v.tint){
    const t=v.tint,k=t.normalized||t.array.BYTES_PER_ELEMENT>1?1:1/255
    // Same gamma expansion as the outdoor weather shader, before sun and shadows.
    tint.setRGB((k*t.getX(a))**2,(k*t.getY(a))**2,(k*t.getZ(a))**2)
  }else{
    if(m.color)tint.copy(m.color);else tint.setRGB(1,1,1)
    if(m.vertexColors&&v.color)tint.multiply(sample.setRGB(mix(v.color,a,b,c,w,0),mix(v.color,a,b,c,w,1),mix(v.color,a,b,c,w,2)))
    if(instanced&&instanced.instanceColor){instanced.getColorAt(instance,sample);tint.multiply(sample)}
  }
  const t=m.map
  if(t&&v.uv){
    const px=pixels(t)
    if(px){
      uv.set(mix(v.uv,a,b,c,w,0),mix(v.uv,a,b,c,w,1))
      if(t.matrixAutoUpdate)t.updateMatrix()
      t.transformUv(uv)
      const x=T.MathUtils.clamp(Math.floor(uv.x*px.width),0,px.width-1),y=T.MathUtils.clamp(Math.floor(uv.y*px.height),0,px.height-1)
      const i=(x+y*px.width)*4,q=px.data,alpha=q[i+3]/255*m.opacity
      if(alpha<m.alphaTest||(m.transparent&&alpha<.015))return false
      tint.multiply(sample.setRGB(q[i]/255,q[i+1]/255,q[i+2]/255,t.colorSpace||T.LinearSRGBColorSpace))
    }
  }
  return true
}

const picker=new T.Raycaster(),center=new T.Vector2(),box=new T.Box3(),sphere=new T.Sphere(),identity=new T.Matrix4()
const inverse=new T.Matrix4(),inst=new T.Matrix4(),matrix=new T.Matrix4(),nm=new T.Matrix3()
const point=new T.Vector3(),temp=new T.Vector3(),p1=new T.Vector3(),p2=new T.Vector3(),p3=new T.Vector3(),bary=new T.Vector3(),local=new T.Ray()
const overlay=/反射 ·|远景 ·|仅游戏|人群|行人|前景道具|短时光效|回收壳|粒子|(?:^|[ _])(?:hud|npc|actor|avatar|particle|proxy|skybox|player)(?:[ _]|$)/i
function ignored(o){
  const u=o.userData
  return !o.visible||o.isSkinnedMesh||u.noTrace||u.hallPreview||u.shotPose||u.eyeHeight||u.isNPC||u.hud||u.particle||overlay.test(o.name)
}
function skip(m){
  return !m||!m.visible||m.opacity<=0||!m.colorWrite||m.blending===T.AdditiveBlending
}
function queue(o,candidates){
  if(ignored(o))return
  if(o.isMesh&&o.layers.test(picker.layers)&&o.geometry?.attributes.position){
    const g=o.geometry
    if(o.isInstancedMesh){
      if(!g.boundingSphere)g.computeBoundingSphere()
      const sway=1.064*Math.abs(o.userData.parkMotion?.wind||0)
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,inst);matrix.multiplyMatrices(o.matrixWorld,inst)
        sphere.copy(g.boundingSphere);sphere.radius+=sway;sphere.applyMatrix4(matrix)
        if(picker.ray.intersectsSphere(sphere)){
          const d=picker.ray.origin.distanceTo(sphere.center)-sphere.radius
          if(d<=picker.far)candidates.push({o,i,d})
        }
      }
    }else{
      if(!g.boundingBox)g.computeBoundingBox()
      const bb=o.matrixWorld.equals(identity)?g.boundingBox:box.copy(g.boundingBox).applyMatrix4(o.matrixWorld)
      const d=bb.containsPoint(picker.ray.origin)?0:picker.ray.intersectBox(bb,temp)?temp.distanceTo(picker.ray.origin):Infinity
      if(Number.isFinite(d)&&d<=picker.far)candidates.push({o,i:-1,d})
    }
  }
  // A target ring is feedback, not an additional shootable surface.
  if(!o.userData.hit)for(const child of o.children)queue(child,candidates)
}

function intersect(candidate,best){
  const {o,i}=candidate, g=o.geometry,p=g.attributes.position,index=g.index
  if(!Array.isArray(o.material)&&skip(o.material))return
  if(i>=0){o.getMatrixAt(i,inst);matrix.multiplyMatrices(o.matrixWorld,inst)}
  else matrix.copy(o.matrixWorld)
  inverse.copy(matrix).invert()
  local.origin.copy(picker.ray.origin).applyMatrix4(inverse)
  local.direction.copy(picker.ray.direction).applyMatrix3(nm.setFromMatrix4(inverse))
  const scale=local.direction.length()
  if(!scale)return
  local.direction.multiplyScalar(1/scale)
  const data=blocks(g), endIndex=index?index.count:p.count
  const min=picker.near*scale,from=Math.max(0,g.drawRange.start),to=Math.min(endIndex,from+g.drawRange.count)
  let limit=best.depth*scale
  // Match park.js's vertex displacement so the pick follows windblown branches.
  const motion=o.userData.parkMotion,wind=motion?.wind||0
  const phase=wind?2.4*motion.time+inst.elements[14]:0
  const drift=wind ? .36*Math.sin(1.78*motion.time+inst.elements[12]) : 0
  function bend(v){
    const flex=wind*T.MathUtils.smoothstep(v.y,.24,1)
    v.x+=flex*Math.sin(phase+2.9*v.y);v.z+=flex*drift
  }
  function part(begin,end,m){
    if(skip(m))return
    const reverse=m.side===T.BackSide,single=m.side!==T.DoubleSide
    for(let start=begin-begin%BLOCK;start<end;start+=BLOCK){
      if(data){
        const offset=start*6/BLOCK
        box.min.fromArray(data,offset);box.max.fromArray(data,offset+3)
        if(wind)box.expandByScalar(Math.abs(wind))
        if(!box.containsPoint(local.origin)&&(!local.intersectBox(box,temp)||temp.distanceToSquared(local.origin)>limit*limit))continue
      }
      for(let j=Math.max(begin,start),stop=Math.min(end,start+BLOCK);j+2<stop;j+=3){
        const a=index?index.getX(j):j,b=index?index.getX(j+1):j+1,c=index?index.getX(j+2):j+2
        p1.fromBufferAttribute(p,a);p2.fromBufferAttribute(p,b);p3.fromBufferAttribute(p,c)
        if(wind){bend(p1);bend(p2);bend(p3)}
        if(!local.intersectTriangle(p1,reverse?p3:p2,reverse?p2:p3,single,point))continue
        const d=point.distanceTo(local.origin)
        if(d<min||d>limit)continue
        const source=g.userData.materialNames?.[g.userData.materialIds?.[Math.floor(j/3)]]
        if(source==='雨 · 斜向雨幕'||source==='雪 · 随风飘落')continue
        if(!T.Triangle.getBarycoord(point,p1,p2,p3,bary))continue
        if(!colour(m,g,a,b,c,bary,i>=0?o:null,i))continue
        limit=d;best.depth=d/scale
        best.point.copy(point).applyMatrix4(matrix)
        T.Triangle.getNormal(p1,p2,p3,best.normal).applyNormalMatrix(nm.getNormalMatrix(matrix))
        if(best.normal.dot(picker.ray.direction)>0)best.normal.negate()
        best.source=source
        const attr=g.attributes.tint
        best.tag=attr?Math.round(attr.getW(a)*(attr.normalized?255:1)):0
        best.material=m;best.mesh=o;best.color.copy(tint)
      }
    }
  }
  if(Array.isArray(o.material)){
    for(const r of g.groups)part(Math.max(from,r.start),Math.min(to,r.start+r.count),o.material[r.materialIndex])
  }else part(from,to,o.material)
}

/** Returns a fresh world-space contact. In chase view the distance still starts at the avatar's eye. */
export function traceSurface(camera,root,eye){
  if(!camera||!root)return null
  camera.updateWorldMatrix(true,false)
  root.updateWorldMatrix(true,true)
  picker.layers.mask=camera.layers.mask
  picker.near=Math.max(.001,camera.near||0)
  picker.far=camera.far||Infinity
  picker.setFromCamera(center,camera)
  const candidates=[]
  queue(root,candidates)
  candidates.sort((a,b)=>a.d-b.d)
  const hit={point:new T.Vector3(),normal:new T.Vector3(),depth:picker.far,color:new T.Color()}
  for(const c of candidates){
    if(c.d>hit.depth)break
    intersect(c,hit)
  }
  if(!hit.mesh)return null
  const [type,label]=classify(hit.mesh,hit.material,hit.source,hit.tag,hit.color)
  const {point,normal}=hit
  return {point,normal,distance:point.distanceTo(eye||picker.ray.origin),type,label:label||family[type],color:'#'+hit.color.getHexString()}
}
