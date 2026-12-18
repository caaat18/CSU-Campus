// 湘行 · ROAM  |  A native, offline overlay for the campus renderer.
// Coordinates on the map are world X,Z. No map provider, fonts or icon CDN required.
const paths = {
  map: 'M3 5 9 3 15 6 21 4v15l-6 2-6-3-6 2ZM9 3v15m6-12v15',
  nav: 'M20.6 3.4 3 10.7l7.3 3 3 7.3z',
  pin: 'M19 9.6C19 15 12 21 12 21S5 15 5 9.6a7 7 0 1 1 14 0ZM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  cross: 'M6 6l12 12M6 18 18 6', plus:'M5 12h14M12 5v14', minus:'M5 12h14',
  down: 'm6 9 6 6 6-6', forward:'M4 12h15m-6-6 6 6-6 6', next:'m9 6 6 6-6 6', tick:'m4.5 12 5 5 10-10',
  ok: 'M21 12a9 9 0 1 1-9-9q2.5 0 4 1M8 11l4 4 9-10',
  full: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5', exit: 'M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5',
  locate:'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  sound: 'M11 4 6 9H3v6h3l5 5ZM15 8q4 4 0 8M18 5q6.8 7 0 14',
  mute: 'M11 4 6 9H3v6h3l5 5ZM15 10l5 5m-5 0 5-5',
  sun: 'M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  rain: 'M5.3 14A4.4 4.4 0 0 1 6 5.6a6.5 6.5 0 0 1 12.2 2.8 3.2 3.2 0 0 1 .6 6.3M9 14l-1.5 5m6-5-2 7M17 16l-1 3',
  snow: 'M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1',
  sunset: 'M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 3v2M4 6l2 2m12 0 2-2M2 12l1.5.5M22 12l-1.5.5',
  moon:'M20.7 13.4A9.1 9.1 0 0 1 10.6 3.3a9 9 0 1 0 10.1 10.1ZM18 2v6m-3-3h6',
  storm:'M6 16H5a4.1 4.1 0 0 1 .7-8.2 6.5 6.5 0 0 1 12.5.2A4 4 0 0 1 19 16h-2m-4-6-4 6h5l-4 6',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
  tune: 'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
  view: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  mouse: 'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',
  help: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1m0 2.6v.2',
  key: 'M2 5h20v14H2ZM5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4m-14 3h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15h8',
  coin: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 8l3 4 3-4M9 12h6m-6 3h6m-3-3v5',
  stamp: 'M8 6.5a4 4 0 1 1 8 0c0 2-1.8 3.6-1.8 5.5H18q3 0 3 3v2H3v-2q0-3 3-3h3.8C9.8 10.1 8 8.5 8 6.5ZM5 21h14',
  target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 1v3h3',
  talk: 'M20 13a5 5 0 0 1-5 5h-4l-6 3 .8-4A5 5 0 0 1 3 13V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5ZM7.5 11h.3m3.6 0h.3m3.6 0h.3',
  bike: 'M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 12h4l2 4h2q4 0 4-7L15 5h-3M4 8h5',
  scanner: 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M2 12h20',
  camera:'M3 7h4l2-3h6l2 3h4v13H3Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  coffee:'M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1a3 3 0 1 1 0 6h-1M6 3v2m4-2v2m4-2v2',
  flash:'M7 3h10v4l-2 4v10H9V11L7 7Zm0 4h10m-5 6v2',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  gate: 'M2 7h20M4 4h16M2 20h4V7H3v13m19 0h-4V7h3v13M7 7v4h10V7',
  art: 'M2 8l10-5 10 5ZM4 11v7m5-7v7m6-7v7m5-7v7M2 21h20',
  leaf: 'M5 17C1 7 12 8 20 3c2 11-3 20-13 16M3 21l12-10',
  home: 'M3 11 12 3l9 8m-16-1v10h5v-6h4v6h5V10',
  flag:'M5 22V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0'
}
const svg = (key, size=20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${paths[key]||paths.pin}"/></svg>`
const logo = `<svg class="r-logo" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 14L17 20 33 14 48 20V45L33 39 17 45 3 39ZM17 20v25m16-31v25" stroke="currentColor" stroke-width="2.25"/>
 <path d="M32 3a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 32 3Z" fill="var(--mint)"/><circle cx="32" cy="13" r="4.3" fill="#123445"/></svg>`
const WEATHER = {晴日:'sun',晚霞:'sunset',雨夜:'rain',飘雪:'snow',极光:'moon',雷暴:'storm'}
const GEARS = ['收起','扫描仪','AK47','运动手枪','相机','饮品']
const QUALITY = ['流畅','均衡','精致']
const esc = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const pad = n => String(n).padStart(2,'0')
const mins = h => Math.round(h*60)%1440
const clock = n => pad(Math.floor(n/60))+':'+pad(n%60)
const clamp = (n,a,b) => Math.min(b,Math.max(a,n))
const dist = v => v>999 ? (v/1000).toFixed(1)+' km' : Math.round(v)+' m'
function label(el, text){
  text=String(text ?? '')
  if (el.textContent!==text) el.textContent=text
}
function flag(el, name, b) {
  if (el.classList.contains(name)!==!!b) el.classList.toggle(name,!!b)
}
function hidden(el, b) {
  if (el.hidden!==!!b) el.hidden=!!b
}
function choice(el,b) {
  flag(el,'r-active',b)
  if (el.getAttribute('aria-pressed')!==String(!!b)) el.setAttribute('aria-pressed',!!b)
}
const btn=(key,title,inside,css='')=>`<button type="button" data-cmd="${key}" class="${css}" aria-label="${esc(title)}" title="${esc(title)}">${inside}</button>`
const keycap=t=>`<kbd>${esc(t)}</kbd>`
function facility(p){
  const key=({art:'手作',math:'建模',physics:'实验',studio:'排练',gallery:'展览',study:'自习',lunan:'通行',yuelu:'通行',xiaoxiang:'通行',class:'教室',library:'阅览室',range:'靶场',cafe:'咖啡店'})[p.type]
  return key ? '<em>'+key+'</em>' : ''
}
function kind(p){
  return ({gate:'gate',class:'book',library:'book',range:'target',cafe:'coffee',park:'leaf',shop:'coffee',pond:'leaf',garden:'leaf',sport:'target',stadium:'target',home:'home'})[p?.type] || (/门/.test(p?.name)?'gate':/湖|塘|池|亭|山|坡|桥|滨水/.test(p?.name)?'leaf':'art')
}
const titlebar=(ico,title,legend)=>`<header class="r-titlebar"><span class="r-title-icon">${svg(ico,23)}</span><h2>${title}</h2><small>${legend}</small>
  ${btn('close','关闭 (Esc)',keycap('Esc')+svg('cross'),'r-exit')}</header>`

// Six little engraved landscapes are drawn locally, so settings work under file:// too.
function weatherArt(i) {
  const sky=['#489fdd','#855080','#243753','#738fa8','#202953','#28334a'][i]
  const dusk=['#c4e9fc','#ff9c5e','#466789','#e2edf3','#5987ad','#8985a1'][i]
  const cloud = `<path d="M15 31q13-6 21-5c5-9 11-2 18-2 11 0 14 4 18 7M110 22q20-5 32-2l22 2" fill="white" opacity=".5"/>`
  const snow=i===3
  const rain=i===2||i===5
  const stars = Array.from({length:38},(_,j)=>{
    let x=(41*j+33+j*j*8)%164,y=(j*89+23)%76
    return rain?`<path d="M${x} ${y}l-4 9" stroke="#bfe8ff" stroke-width=".8"/>`:`<circle cx="${x}" cy="${y}" r="${snow?j%3*.7+.5:.65}" fill="white"/>`
  }).join('')
  return `<svg class="r-sketch" viewBox="0 0 164 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
    <linearGradient id="shine${i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".6" stop-color="${dusk}"/></linearGradient>
    ${i===4?'<linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6efde2" stop-opacity=".1"/><stop offset="1" stop-color="#60ffbb"/></linearGradient>':''}</defs>
    <rect width="164" height="96" fill="url(#shine${i})"/>
    ${i===0||i===1?`<circle cx="41" cy="${i?40:25}" r="12" fill="#fff5d8"/>${cloud}`:''}
    ${i===4?'<path d="M-10 38C50 73 80-33 169 39V-1H-10Z" fill="url(#curtain)" opacity=".88"/><path d="M-10 29C60 43 110 0 164 42V-1H-10Z" fill="url(#curtain)" opacity=".5"/>':''}
    ${i===5?'<path d="M60 0 35 32l12-2-10 23 21-29-14 2L63 0Z" fill="#eefbff"/>':''}
    <path d="M-1 36 18 38 40 52 63 44 86 50 118 27 129 32 143 25 165 32V97H0Z" fill="${snow?'#91aac0':'#23415d'}" opacity=".58"/>
    <path d="M0 45Q30 60 50 59Q80 68 100 50Q130 42 165 46V96H0Z" fill="${snow?'#b6cedb':'#1f3242'}"/>
    <g fill="${snow?'#63778d':'#182a38'}">
      <path d="M87 58v-16l-6-2h41l-6 2v16h-3V42H90v16zM96 40v-8h11v8h-2v-5h-7v5z"/>
      <path d="M79 41q14 0 22.5-16 8.5 16 22.5 16l-1.5 1H79zM95 42h13v15H95z"/>
      <path d="M0 56Q35 72 68 59T165 55V96H0Z"/>
    </g>
    <path d="M88 56h27v2H88ZM78 40h47v1H78Z" fill="${snow?'#fff':'#293f4a'}"/>
    <g opacity="${snow?.96:.55}">${snow||rain||i===4?stars:''}</g>
  </svg>`
}


// Camera uses the captured full canvas as its frame. A 35 mm equivalent is
// derived from diagonal angle of view, so even portrait crops read correctly.
function instruments(){
  const marks=Array.from({length:36},(_,i)=>`<path transform="rotate(${i*10} 48 48)" d="M48 5v${i%9===0?8:i%3===0?5:2}"/>`).join('')
  return `<div class="r-optics" hidden>
    <div class="r-thirds"><i></i><i></i><i></i><i></i></div>
    <div class="r-safe"><b></b><b></b><b></b><b></b></div>
    <div class="r-photo-head">
      <div class="r-body-name">${svg('camera',21)}<strong>湘行</strong><span>PNG</span></div>
      <div class="r-photo-where">${svg('pin',17)}<span></span><time></time></div>
    </div>
    <div class="r-exposure">
      <div class="r-focal" title="35 mm 等效焦距"><small>等效焦距</small><span><strong></strong> mm</span></div>
      <div class="r-shoot">
        <i></i><strong></strong><em>滚轮变焦</em><em>按住右键拉近</em>
      </div>
      <div class="r-fold">${keycap('C')}<span>隐藏</span>${btn('fold','收起相机 (Q)',keycap('Q')+'收起')}</div>
    </div>
    <div class="r-snap" hidden>${svg('tick',16)}已拍摄</div>
    <div class="r-curtain" hidden></div>
  </div>
  <div class="r-meter" hidden>
    <svg viewBox="0 0 96 96" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="48" cy="48" r="37" stroke-width=".9" opacity=".35"/>
      <g stroke-width="1.25" opacity=".75">${marks}</g>
      <g stroke-width="2.2" stroke-linecap="round" stroke="var(--signal)">
        <path d="M28 38V28h10m20 0h10v10m0 20v10H58m-20 0H28V58"/>
        <circle cx="48" cy="48" r="1.6" fill="var(--signal)" stroke-width="1"/>
      </g>
    </svg>
    <div class="r-surface">
      <div><i></i><span></span></div>
      <div><strong></strong><em>m</em><small></small></div>
    </div>
  </div>`
}
function optics(root){
  const $=s=>root.querySelector(s)
  const hud=$('.r-hud'), photo=$('.r-optics'), focal=$('.r-focal strong'), address=$('.r-photo-where span'), time=$('.r-photo-where time')
  const cue=$('.r-shoot strong'), snap=$('.r-snap'), curtain=$('.r-curtain')
  const scan=$('.r-meter'), chip=$('.r-surface i'), surface=$('.r-surface span'), number=$('.r-surface strong'), code=$('.r-surface small')
  let lastFlash=0,until=0,lastColor=''
  return s=>{
    const camera=s.item===4,meter=s.item===1
    hidden(photo,!camera)
    hidden(scan,!meter)
    flag(hud,'r-camera',camera)
    if(camera) {
      const fov=clamp(Number(s.photoFov)||65,1,175)
      const aspect=window.innerWidth/Math.max(1,window.innerHeight)
      const equiv=Math.hypot(36,24)/(2*Math.tan(fov*Math.PI/360)*Math.hypot(aspect,1))
      label(focal,Math.round(equiv))
      label(address,s.place?`${s.campus}　/　${s.place}`:s.campus)
      label(time,clock(mins(s.hour)))
      label(cue,s.locked?'左键快门':'左键快门 · 右键锁定')
      flag(photo,'r-ready',s.locked)
      const burst=clamp(Number(s.shutter)||0,0,1)
      if(lastFlash!==burst){
        if(burst>lastFlash)until=performance.now()+950
        hidden(curtain,!burst)
        curtain.style.opacity=String(.46*burst)
        lastFlash=burst
      }
      hidden(snap,performance.now()>until)
      return true
    }
    if(meter){
      const p=s.scan
      const ok=!!p?.label&&Number.isFinite(p.distance)&&p.distance>=0
      flag(scan,'r-sampled',ok)
      const color=ok&&/^#[a-f0-9]{6}$/i.test(p.color)?p.color.toUpperCase():''
      if(lastColor!==color){chip.style.backgroundColor=color;lastColor=color}
      label(surface,ok?p.label:'未命中表面')
      label(number,ok?p.distance.toFixed(p.distance<10?2:p.distance<100?1:0):'—')
      label(code,color)
    }
    return false
  }
}

function hud() {
  const slots=[1,2,3,4,5].map((i)=>btn('item'+i, GEARS[i]+' ('+i+')',keycap(i)+`<span>${GEARS[i]}</span>`,'r-gear')).join('')
  return `<div class="r-hud">
    <div class="r-place">${logo}<div><div class="r-campus"><span id="r-campus"></span><i></i><span id="r-mode"></span></div><h1 id="r-place"></h1></div></div>
    <div class="r-objective" hidden>${svg('flag',16)}<span></span></div>
    <div class="r-toolbar">
      ${btn('settings','时间、天气与画质 (Tab)','<span id="r-meteo"></span><span id="r-weather"></span><time></time>'+svg('down',15),'r-square r-condition')}
      ${btn('mute','切换声音',svg('sound'),'r-square r-audio')}
      ${btn('fullscreen','切换全屏',svg('full'),'r-square r-full')}
      ${btn('help','查看操作 (H)',svg('help'),'r-square r-help')}
      ${btn('playmenu','校园玩法 (P)',svg('flag')+'<span>玩法</span>'+keycap('P'),'r-square r-mapbtn')}
      ${btn('map','校园地图 (M)',svg('map')+'<span>导航</span>'+keycap('M'),'r-square r-mapbtn')}
    </div>
    <div class="r-status"><div id="r-money">${svg('coin',16)}<b></b></div><div id="r-count">${svg('stamp',16)}<b></b></div></div>
    <div class="r-mark" hidden>${svg('pin',20)}<span></span><small></small></div>
    <div class="r-combat" hidden>${svg('target')}<span></span></div>
    <div class="r-reticle" hidden></div>${instruments()}
    <div class="r-bottom">
      <div class="r-hint">${svg('mouse',16)}<span id="r-how"></span><i></i><span id="r-move">WASD 移动</span><i></i>${btn('view','切换人称 (V)','V 切换视角')}<i></i>${btn('help','操作指南 (H)','H 操作')}</div>
      <div class="r-bar">${slots}<i></i>${btn('item0','收起道具 (Q)',keycap('Q')+'<span>收起</span>','r-gear')}
        <div class="r-light">${keycap('F')+svg('flash',17)}<span>照明</span></div></div>
    </div>
    <div class="r-readout" hidden><span id="r-readout-title"></span><div><strong></strong><small></small></div></div>
    ${btn('interact','互动 (E)',keycap('E')+'<span></span>','r-prompt')}
  </div>`
}
function loadingScreen(){
  const rings = Array.from({length:18},(_,i)=>`<path d="M-50 ${255-i*8} C 259 ${585-i*16} 496 ${46-i*6} 1010 ${320-i*16} S1350 ${304-i*22} 1550 ${260-i*20}"/>`).join('')
  return `<div class="r-intro" hidden role="status">
    <svg class="r-contours" width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#64e2cd">
      <g opacity=".11">${rings}</g><g transform="translate(1440 820) rotate(180)" opacity=".14">${rings}</g>
    </svg>
    <div class="r-wordmark">${logo}<b>湘行</b><strong>ROAM</strong><span>中南大学 · 六校区漫游</span></div>
    <div class="r-progress"><div><span></span><b></b></div><div><i></i></div>
    <p>${keycap('M')}校园地图 ${keycap('G')}叫车 ${keycap('H')}操作指南</p></div>
  </div>`
}
function helpPanel(){
  const movement = [['玩法 / 空中沙盒','P','L'],['移动','W','A','S','D'],['奔跑','Shift'],['跳跃 / 骑行手刹','空格'],['互动 / 上下车','E'],['叫车 / 车铃','G','B'],['离开室内','X'],['潇湘体育场计时赛','J'],['切换第一、第三人称','V'],['切换照明','F'],['转向','移动鼠标']]
  const gear = [['使用道具 / 拍照','左键'],['保存当前画面','K'],['瞄准 / 临时拉近','右键'],['扫描仪 / 相机 / 饮品','1','4','5'],['AK47 / 运动手枪','2','3'],['换弹 / 收起','R','Q'],['校园地图 / 设置','M','Tab'],['切换天气','N'],['昼夜循环','T'],['隐藏界面 / 操作指南','C','H'],['释放鼠标 / 关闭面板','Esc']]
  const section = (ico,title,entries)=>`<section><h3>${svg(ico)}${title}</h3>${entries.map(([desc,...keys])=>`<div class="r-bind"><span>${esc(desc)}</span>${keys.map(keycap).join('')}</div>`).join('')}</section>`
  return `${titlebar('key','操作指南','CONTROLS')}
    <div class="r-bindings">${section('bike','移动与骑行',movement)}${section('scanner','道具与菜单',gear)}</div>
    <div class="r-guide">
      <p>${svg('map')}<span>点击画面锁定鼠标，移动鼠标转向。按 M 选地标导航或传送，下车后可进入室内。</span></p>
        <p>${svg('camera')}<span>按 4 取景，滚轮变焦，左键保存无界面的 PNG 照片，按 Q 收起。</span></p>
      <p>${svg('scanner')}<span>按 1 查看准心处的材质与距离，靠近地标后按左键收集印章。</span></p>
      <p>${svg('target')}<span>AK47 和运动手枪仅有无伤特效，前往运动靶场可挑战计分。</span></p>
    </div>
    <div class="r-actions">${btn('settings','漫游设置',svg('tune',18)+'漫游设置','r-btn')}${btn('map','校园地图',svg('map',18)+'校园地图','r-btn r-primary')}</div>`
}
function settingsPanel(){
  return `${titlebar('tune','漫游设置','SETTINGS')}
    <div class="r-controls">
      <h3>${svg('sun',18)}天气</h3>
      <div class="r-cards">${Object.keys(WEATHER).map((k,i)=>btn('weather'+i,k, weatherArt(i)+`<span>${k}</span><i>${svg('tick',15)}</i>`,'r-card')).join('')}</div>
      <h3>${svg('clock',18)}时间${btn("cycle","切换时间流动 (T)","<i></i>昼夜循环","r-cycle")}<time></time></h3>
      <input id="r-hour" type="range" min="0" max="1439" step="1" aria-label="时刻">
      <div class="r-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
      <hr>
      <div class="r-choice"><h3>${svg('view',18)}视角</h3><div>${['第一人称','第三人称'].map((k,i)=>btn('view'+i,k,k)).join('')}</div></div>
      <div class="r-choice"><h3>${svg('tune',18)}画质<small id="r-fps"></small></h3><div>${QUALITY.map((k,i)=>btn('quality'+i,k,k)).join('')}</div></div>
      <div class="r-choice">${btn('mute','切换声音','<span class="r-vic"></span>音量<small id="r-volume-val"></small>','r-mute')}
        <input id="r-volume" type="range" min="0" max="100" step="1" aria-label="音量">
      </div>
    </div>
    <div class="r-actions">${btn('spawn','传送到当前校区的第一个地标',svg('home',17)+'回到出生点','r-btn')}${btn('help','操作指南',svg('key',18)+'操作指南','r-btn')}</div>`
}
function mapPanel(){
  return `${titlebar('map','校园地图','CAMPUS MAP')}
    <div class="r-tabs" role="group" aria-label="选择校区"></div>
    <div class="r-map-layout">
      <div class="r-map-world">
        <div class="r-layer"><img class="r-campus-map" draggable="false" alt=""></div>
        <div class="r-player" hidden><i></i></div>
        <div class="r-markers"></div>
        <div class="r-compass"><b>N</b><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1 2 22l8-6Z" fill="#8ef5db"/><path d="M10 1 18 22l-8-6Z" fill="#e9fffa"/></svg></div>
        <div class="r-scale"><b></b><span></span></div>
        <div class="r-map-controls">
          ${btn('locate','回到我的位置',svg('locate',19))}
          ${btn('fit','校区全览',svg('full',19))}
          ${btn('in','放大',svg('plus',20))}
          ${btn('out','缩小',svg('minus',20))}
        </div>
        <div class="r-you"><i></i>我的位置</div>
          <small class="r-source">© OpenStreetMap contributors · ODbL 1.0</small>
      </div>
      <aside>
        <h3>地标<span id="r-sum"></span></h3>
        <div class="r-places"></div>
        <div class="r-destination"><strong></strong><span></span></div>
        <div class="r-actions">${btn('nav','开始导航',svg('nav',17)+'导航','r-btn')}${btn('teleport','传送到选中地标','传送'+svg('forward',18),'r-btn r-primary')}</div>
      </aside>
    </div>`
}

// Keep text and pin hit areas at screen scale, irrespective of the background zoom.
function atlas(root, read, action) {
  const $=sel=>root.querySelector(sel), all=sel=>[...root.querySelectorAll(sel)]
  const view=$('.r-map-world'), img=$('.r-campus-map'), player=$('.r-player')
  let zone, selected=-1, pin=[],rows=[],tabs=[], zoom=1, cx=0,cz=0,scale=1,W=1,H=1,drag=null
  const zones=read().campuses
  const chunks = z => z.bounds
  function screen(x,z) {return [(x-cx)*scale+W/2,(z-cz)*scale+H/2]}
  function pos(el,x,y) {el.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`}
  function current(){
    if (!zone) return
    const s=read(), local=zone.id===s.id
    hidden(player,!local)
    hidden($('.r-you'),!local)
    if(local){
      pos(player,...screen(s.x,s.z))
      player.firstElementChild.style.transform=`rotate(${-s.yaw}rad)`
    }
    const p=zone.places[selected]
    if (!p) return
    label($('.r-destination span'),local?'距你 '+dist(Math.hypot(s.x-p.x,s.z-p.z)):'跨校区')
  }
  function draw(){
    if(!zone) return
    W=view.clientWidth;H=view.clientHeight
    const [x0,x1,z0,z1]=chunks(zone)
    const dx=x1-x0, dz=z1-z0
    scale=clamp(Math.min((W-64)/dx,(H-66)/dz),.001,500)*zoom
    if (W<=1 || H<=1) return
    // Allow modest movement beyond an edge so remote landmarks stay selectable.
    cx=dx*scale<W*.67 ? (x0+x1)/2 : clamp(cx,x0+W*.27/scale,x1-W*.27/scale)
    cz=dz*scale<H*.67 ? (z0+z1)/2 : clamp(cz,z0+H*.27/scale,z1-H*.27/scale)
    img.style.width=dx*scale+'px'; img.style.height=dz*scale+'px'
    pos($('.r-layer'),...screen(x0,z0))
    // Repel overlapping pin hit areas at low zoom. Leader lines retain their true world positions.
    const points=zone.places.map(p=>screen(p.x,p.z)), drawAt=points.map(([x,y])=>[x,y])
    const gap=W>420?36:33, rail=W>425?62:45
    for (let t=0;t<20;t++){
      let moved=false
      drawAt.forEach((a,i)=>{
        if (zoom===1){
          a[0]=clamp(a[0],20,W-20)
          a[1]=clamp(a[1],20,H-20)
          if(a[1]>H-194 && a[0]>W-rail-18) a[0]=W-rail-18
        }
        for(let j=i+1;j<drawAt.length;j++){
          const b=drawAt[j], dx=a[0]-b[0], dy=a[1]-b[1], d=Math.hypot(dx,dy)
          if(d<gap-.01){
            const n=(gap-d)/2,x=d?n*dx/d:n,y=d?n*dy/d:0
            a[0]+=x;a[1]+=y;b[0]-=x;b[1]-=y;moved=true
          }
        }
      })
      if(!moved)break
    }
    const intersects=(x,y,w,h,i)=>drawAt.some(([a,b],j)=>i!==j&&a>x-17&&a<x+w+17&&b>y-17&&b<y+h+17)
    drawAt.forEach(([x,y],i)=>{
      const b=pin[i], stem=b.querySelector('em'), tag=b.querySelector('span')
      pos(b,x,y)
      const dx=points[i][0]-x,dy=points[i][1]-y,d=Math.hypot(dx,dy)
      hidden(stem,d<11)
      if(d>=11)stem.style.transform=`rotate(${Math.atan2(dy,dx)}rad) scaleX(${d})`
      const w=zone.places[i].name.length*14+28,h=30, tx=clamp(x-w/2,5,Math.max(5,W-w-5))
      const anchors=[[tx,y-55],[tx,y+25],[x+25,y-15],[x-w-25,y-15]]
      const [px,py]=anchors.find(([a,v])=>v>2&&v+h<H-2&&a>2&&a+w<W-2&&!intersects(a,v,w,h,i)&&!(a+w>W-rail&&v>H-185))||anchors[y<60?1:0]
      tag.style.left=px-x+13+w/2+'px'
      tag.style.top=py-y+13+'px'
    })
    current()
    const step=[1,2,5,10,20,25,50,100,200,250,500,1000,2000].filter(n=>n*scale<Math.min(110,W*.25)).pop()||1
    $('.r-scale b').style.width=step*scale+'px'
    label($('.r-scale span'),dist(step))
    $('button[data-cmd="in"]').disabled=zoom>=6
    $('button[data-cmd="out"]').disabled=zoom<=1
  }
  function level(f,x=W/2,y=H/2){
    const next=clamp(zoom*f,1,6), r=next/zoom
    cx+=(x-W/2)/scale*(1-1/r);cz+=(y-H/2)/scale*(1-1/r)
    zoom=next
    if(zoom<=1)fit(); else draw()
  }
  function fit(){
    const [x0,x1,z0,z1]=chunks(zone)
    cx=(x0+x1)/2;cz=(z0+z1)/2;zoom=1;draw()
  }
  function select(i,pan=false){
    selected=i
    const p=zone.places[i]
    if(!p) return
    pin.forEach((m,n)=>choice(m,n===i))
    rows.forEach((m,n)=>choice(m,n===i))
    label($('.r-destination strong'),p.name)
    const list=$('.r-places'),row=rows[i]
    if (row.offsetTop<list.scrollTop || row.offsetTop+row.offsetHeight>list.scrollTop+list.clientHeight) {
      list.scrollTop=row.offsetTop-list.clientHeight/2+row.offsetHeight/2
    }
    if(pan && zoom>1){
      cx=p.x;cz=p.z
    }
    draw()
  }
  function campus(k){
    const s=read()
    const i=zones.findIndex(v=>v.id===k)
    zone=zones[Math.max(0,i)]
    const local=zone.id===s.id
    tabs.forEach((tab,j)=>choice(tab,j===i))
    img.alt=zone.name+'地形与建筑'
    img.src=`data/${encodeURIComponent(zone.id)}.png`
    const list=zone.places||[]
    label($('#r-sum'),`已收集 ${list.filter(p=>p.collected).length} / ${list.length}`)
    $('.r-places').innerHTML=list.map((p,i)=>btn('dest'+i,p.name,
       svg(kind(p),17)+`<span>${esc(p.name)}</span>${facility(p)}`+(p.collected?svg('ok',16):`<small>${pad(i+1)}</small>`),'r-row'+(p.collected?' r-done':''))).join('')
    $('.r-markers').innerHTML=list.map((p,i)=>btn('dest'+i,p.name,
       `<em></em><i>${p.collected?svg('tick',15):pad(i+1)}</i><span>${esc(p.name)}</span>`,'r-point'+(p.collected?' r-done':''))).join('')
    rows=all('.r-row');pin=all('.r-point')
    selected=-1
    fit()
    let best=0,d=Infinity
    if(local) list.forEach((p,i)=>{
      const distance=Math.hypot(p.x-s.x,p.z-s.z)
      if(distance<d){best=i;d=distance}
    })
    select(best)
  }
  function onCommand(cmd) {
    const s=read()
    if(cmd.startsWith('zone'))campus(zones[+cmd.slice(4)].id)
    if(cmd.startsWith('dest'))select(+cmd.slice(4),true)
    if(cmd==='in')level(1.45)
    if(cmd==='out')level(1/1.45)
    if(cmd==='fit')fit()
    if(cmd==='locate'){
      if(zone.id!==s.id)campus(s.id)
      zoom=2.5;cx=s.x;cz=s.z;draw()
    }
    if((cmd==='teleport'||cmd==='nav') && selected>=0)action(cmd,{campus:zone.id,index:selected})
  }
  $('.r-tabs').innerHTML=zones.map((c,i)=>btn('zone'+i,c.name,`${c.id===read().id?'<i></i>':''}<span>${esc(c.name)}</span>`)).join('')
  tabs=all('.r-tabs button')
  campus(read().id)
  view.addEventListener('wheel',e=>{
    e.preventDefault();e.stopPropagation()
    const a=view.getBoundingClientRect()
    level(Math.pow(1.22,-Math.sign(e.deltaY)),e.clientX-a.left,e.clientY-a.top)
  },{passive:false})
  view.addEventListener('pointerdown',e=>{
    if (e.target.closest('button')||e.button!==0) return
    view.setPointerCapture(e.pointerId)
    drag=[e.clientX,e.clientY,cx,cz,e.pointerId]
    flag(view,'r-moving',true)
  })
  view.addEventListener('pointermove',e=>{
    if(!drag||drag[4]!==e.pointerId)return
    cx=drag[2]-(e.clientX-drag[0])/scale;cz=drag[3]-(e.clientY-drag[1])/scale
    draw()
  })
  view.addEventListener('lostpointercapture',()=>{drag=null;flag(view,'r-moving',false)})
  const ro=new ResizeObserver(draw)
  ro.observe(view)
  return {onCommand,dispose(){ro.disconnect()},current}
}

export function makeUI(action) {
  const root=document.createElement('div')
  root.id='roam-ui'
  root.innerHTML=hud()+`<div class="roam-panels" hidden><div class="r-panel" role="dialog" aria-modal="true" tabindex="-1"></div></div>
    <div class="r-toast" role="status" hidden>${svg('ok',20)}<span></span></div>`+loadingScreen()
  document.body.appendChild(root)
  const $=sel=>root.querySelector(sel)
  const hudEl=$('.r-hud'),panelWrap=$('.roam-panels'),panel=$('.r-panel')
  const intro=$('.r-intro'),alert=$('.r-toast'),instrumentsUI=optics(root),reticle=$('.r-reticle')
  const weather=$('#r-weather'),meteo=$('#r-meteo'),time=$('.r-toolbar time'),audio=$('.r-audio'),full=$('.r-full')
  const campus=$('#r-campus'),mode=$('#r-mode'),place=$('#r-place'),obj=$('.r-objective'),objLabel=$('.r-objective span')
  const focus=$('.r-mark'),dest=$('.r-mark span'),distance=$('.r-mark small')
  const coins=$('#r-money b'),count=$('#r-count b'),how=$('#r-how'),movement=$('#r-move'),gear=[...root.querySelectorAll('.r-gear')],light=$('.r-light')
  const prompt=$('.r-prompt'),hint=$('.r-prompt span'),score=$('.r-combat'),challenge=$('.r-combat span')
  const display=$('.r-readout'),readTitle=$('#r-readout-title'),capacity=$('.r-readout strong'),suffix=$('.r-readout small')
  const progress=$('.r-progress i'),progressTitle=$('.r-progress span'),progressNum=$('.r-progress b')
  const sky=Object.keys(WEATHER)
  let state,which='',map=null,options=[],timer,shown=true,loaded=true,lastSettings=0
  let currentItem=-1,oldMuted=null,oldWeather,oldMinute=-1,oldFull=false
  function refresh(){
    hidden(hudEl,!!which||!shown||!loaded)
    hidden(panelWrap,!which)
    hidden(intro,loaded)
  }
  function close() {
    if(!which)return
    map?.dispose()
    map=null;options=[];which=''
    panel.innerHTML=''
    panelWrap.className='roam-panels'
    refresh()
  }
  function mount(name,html){
    close()
    which=name
    toast('')
    panelWrap.className='roam-panels r-'+name
    panel.innerHTML=html
    panel.setAttribute('aria-label',panel.querySelector('h2')?.textContent||'')
    refresh()
    panel.scrollTop=0
    panel.focus({preventScroll:true})
    panel.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0px)'}],{duration:155,easing:'ease-out'})
  }
  function settings(){
    const s=state
    const n=mins(s.hour)
    label($('.r-controls time'),clock(n))
    choice($('.r-cycle'),s.cycle)
    const hg=$('#r-hour'),vol=$('#r-volume')
    if(+hg.value!==n)hg.value=n
    hg.setAttribute('aria-valuetext',clock(n))
    const pct=clamp(Math.round(s.volume*100),0,100)
    if(+vol.value!==pct)vol.value=pct
    vol.style.setProperty('--volume',pct+'%')
    const mute=$('.r-vic')
    if(mute.dataset.muted!==String(!pct)){mute.innerHTML=svg(pct?'sound':'mute',18);mute.dataset.muted=String(!pct)}
    label($('#r-volume-val'),pct+'%')
    label($('#r-fps'),s.fps?Math.round(s.fps)+' FPS':'')
    root.querySelectorAll('.r-card').forEach((el,i)=>choice(el,sky[i]===s.weather))
    root.querySelectorAll('[data-cmd^=quality]').forEach((el,i)=>choice(el,s.quality===QUALITY[i]))
    root.querySelectorAll('.r-controls [data-cmd^=view]').forEach((el,i)=>choice(el,s.first===(i===0)))
  }
  function open(name,s=state) {
    state=s
    if(!s)return
    switch(name){
      case 'games': {
        const story=s.flags.slope,step=story?.step??0
        const list=[
          ['charge','bolt','最后一个插座','等到空位，或拔下满电车的插头，给自己的车充电。'],
          ['traffic','bike','下课高峰','跟着车流穿过拥堵路口，骑回升华园。'],
          ['story','leaf','晚风有信','和林遥的四次相遇　·　'+(story?.done?'已结局':'第 '+(step+1)+' 幕')+'　·　结局 '+(story?.ends?.length||0)+'/3'],
          ['music','sound','草地音乐会','去 D 座排练，听辨旋律，解锁情人坡安可曲。'],
          ['labs','book','开放日','A 座上课、解题、调试光路，或去看展。'],
          ['hill','camera','情人坡小憩','上坡坐看晚霞。可切到第三人称拍合影。'],
          ['route','nav','三校骑行','沿麓山南路、清水路直接跨校区。'],
          ['sky','map','空中沙盒','拖动俯瞰校园，点选建筑飞近。按 L 随时降落。']
        ]
        mount(name,titlebar('flag','校园玩法','CAMPUS LIFE')+'<div class="r-playlist">'+list.map(([id,ico,title,sub],i)=>btn('play.'+id,title,'<i>'+svg(ico,21)+'</i><span><strong>'+title+'</strong><small>'+esc(sub)+'</small></span><b>0'+(i+1)+'</b>','r-gamecard')).join('')+'</div>')
        break
      }
      case 'map': mount(name,mapPanel());map=atlas(panel,()=>state,action);break
      case 'settings': mount(name,settingsPanel());settings();break
      case 'help': mount(name,helpPanel());break
    }
  }
  function dialog(title,body,choices=[]) {
    const list=Array.isArray(choices)&&choices.length?choices:[{label:'知道了'}]
    mount('dialog',titlebar('talk',esc(title),'')+`<p class="r-line">${esc(body)}</p><div class="r-options">${
      list.map((p,i)=>btn('do'+i,p.label,`<span>${esc(p.label)}</span>`+svg('next',16),'r-btn')).join('')
    }</div>`)
    options=list
  }
  function toast(msg){
    clearTimeout(timer)
    if(!msg||(!shown&&!which)||(state?.item===4&&!which)){hidden(alert,true);return}
    label(alert.lastElementChild,msg)
    hidden(alert,false)
    const length=clamp(String(msg).length*106,2150,5400)
    alert.animate([{opacity:0,transform:'translate(-50%,8px)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:140})
    timer=setTimeout(()=>hidden(alert,true),length)
  }
  function loading(text,n=0) {
    loaded=!text
    if(!loaded){
      toast('')
      close()
      label(progressTitle,text)
      n=clamp(n,0,1)
      progress.style.transform=`scaleX(${n})`
      label(progressNum,Math.round(n*100)+'%')
    }
    refresh()
  }
  function visible(b){shown=!!b;if(!shown)toast('');refresh();if(shown&&state)update(state)}
  function update(s) {
    state=s
    if(!loaded)return
    if(which){
      // A 10 Hz refresh suffices for live clock/FPS/map readings in static menus.
      const t=performance.now()
      if(t>=lastSettings+100){
        lastSettings=t
        if(which==='settings')settings()
        if(which==='map')map.current()
      }
      return
    }
    if(!shown)return
    if(instrumentsUI(s))return
    label(campus,s.campus)
    label(mode,s.seated?.outdoor?'观景中':s.ride?'骑行中':s.first?'第一人称':'第三人称')
    label(place,s.place||'自由探索')
    label(objLabel,s.objective)
    hidden(obj,!s.objective)
    if(s.weather!==oldWeather){
      oldWeather=s.weather;label(weather,s.weather)
      meteo.innerHTML=svg(WEATHER[s.weather]||'sun')
    }
    const n=mins(s.hour)
    if(oldMinute!==n){oldMinute=n;label(time,clock(n))}
    if(oldMuted!==!s.volume){
      oldMuted=!s.volume;audio.innerHTML=svg(s.volume?'sound':'mute')
    }
    const fullscreen=!!document.fullscreenElement
    if(fullscreen!==oldFull){oldFull=fullscreen;full.innerHTML=svg(fullscreen?'exit':'full')}
    label(coins,s.coins)
    label(count,`${s.stamps} / ${s.total}`)
    label(movement,s.item===1&&!s.room?'左键收集地标':s.ride?'WASD 骑行':'WASD 移动')
    label(how,s.locked?'鼠标转向　·　Esc 释放':'点击画面锁定鼠标')
    label(challenge,s.challenge)
    hidden(score,!s.challenge)
    if(currentItem!==s.item){
      currentItem=s.item
      gear.forEach(el=>choice(el,el.dataset.cmd==='item'+s.item))
    }
    flag(light,'r-active',s.flashlight)
    const gun=s.item===2||s.item===3
    hidden(reticle,!s.locked||s.ride||!gun)
    hidden(display,!s.ride&&!gun)
    if(!display.hidden){
      label(readTitle,s.ride?'骑行速度':s.room==='range'?GEARS[s.item]:'无伤特效　·　R 换弹')
      label(capacity,s.ride?Math.round(Math.abs(s.speed)*3.6):s.ammo)
      label(suffix,s.ride?'km/h':'/ '+s.reserve)
    }
    hidden(prompt,!s.prompt)
    label(hint,s.prompt)
    const f=s.focus
    hidden(focus,!f)
    if(f) {
      label(dest,f.label)
      label(distance,dist(f.distance))
      const x=clamp(f.x,99,window.innerWidth-99),y=clamp(f.y,99,window.innerHeight-80)
      const tr=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0) translate(-50%,-130%)`
      if(focus.dataset.tr!==tr){focus.style.transform=tr;focus.dataset.tr=tr}
    }
  }

  root.addEventListener('input',e=>{
    if(e.target.id==='r-hour'){
      const n=+e.target.value
      label($('.r-controls time'),clock(n))
      action('hour',n/60)
    }
    if(e.target.id==='r-volume'){
      label($('#r-volume-val'),e.target.value+'%')
      e.target.style.setProperty('--volume',e.target.value+'%')
      action('volume',+e.target.value/100)
    }
  })
  root.addEventListener('click',e=>{
    e.stopPropagation()
    if(e.target===panelWrap){action('close');return}
    const b=e.target.closest('button')
    if(!b || b.disabled)return
    const cmd=b.dataset.cmd
    if(cmd==='settings'||cmd==='map'||cmd==='help')action('panel',cmd)
    else if(cmd==='playmenu')action('playmenu')
    else if(cmd.startsWith('play.'))action('play',cmd.slice(5))
    else if(cmd==='cycle')action('cycle',!state.cycle)
    else if(cmd==='spawn')action('teleport',{campus:state.id,index:0})
    else if(cmd==='mute'||cmd==='fullscreen'||cmd==='close'||cmd==='interact'||cmd==='view')action(cmd)
    else if(cmd.startsWith('view')){if(state.first!==(cmd==='view0'))action('view')}
    else if(cmd.startsWith('do')){
      const run=options[+cmd.slice(2)]?.run
      action('close')
      run?.()
    }
    else if(cmd==='fold')action('item',0)
    else if(cmd.startsWith('item'))action('item',+cmd.slice(4))
    else if(cmd.startsWith('weather'))action('weather',sky[+cmd.slice(7)])
    else if(cmd.startsWith('quality'))action('quality',QUALITY[+cmd.slice(7)])
    else map?.onCommand(cmd)
    if(b.isConnected && !which)b.blur()
  })
  for(const name of ['mousedown','pointerdown','wheel'])root.addEventListener(name,e=>e.stopPropagation())
  return {update,open,close,dialog,toast,loading,visible}
}
