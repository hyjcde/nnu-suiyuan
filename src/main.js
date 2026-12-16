import {auditSafety,checkEye,clearEye,safe} from './safety.js'
import {cinema} from './cinema.js'
import {captions} from './nearby.js'
import {walking} from './walk.js'
import {height} from './land.js'
import {places,map} from './catalog.js'
import {navigate} from './navigation.js'
import {sparrows} from "./birds.js"
import {weather,optics} from "./air.js"
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {scene,structureOnly,litAt,glow,V,C,dusk,flow,pi,time,growth,groups,wind,smooth,winter,spring,summer} from './world.js'
import {growTrees,fogDensity} from './trees.js'
import {buildGrounds,animateLake,lampGroup} from './grounds.js'
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
const canvas=renderer.domElement
document.body.prepend(canvas)
const camera=new T.PerspectiveCamera(47,innerWidth/innerHeight,.15,620)
const controls=new OrbitControls(camera,canvas)
controls.enableDamping=true;controls.maxPolarAngle=pi*.67;controls.minDistance=3;controls.maxDistance=335
controls.screenSpacePanning=false
camera.position.set(14.45,2.45,61)
controls.target.set(-1,6,-5);controls.update()
function resize(){
 renderer.setPixelRatio(Math.min(1.7,devicePixelRatio,Math.sqrt(3650000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
}
resize();window.addEventListener('resize',resize)
scene.background=new C(0xfff2d7)
scene.fog=new T.FogExp2(0xe1d6bf,.0055)
const sun=new T.DirectionalLight(0xffe5b7,3.8)
sun.position.set(46,35,16);scene.add(sun,sun.target)
const hemi=new T.HemisphereLight(0xdeeaff,0xffdfaf,1.23);scene.add(hemi)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);sun.shadow.bias=-.00018;sun.shadow.normalBias=.045
Object.assign(sun.shadow.camera,{left:-57,right:57,top:55,bottom:-55,near:.1,far:161});sun.shadow.camera.updateProjectionMatrix()
buildGrounds()
const verify=new URLSearchParams(location.search).has('verify')
if(verify)auditSafety()
if(!structureOnly)weather();const draw=optics(renderer,camera),birds=sparrows()
renderer.shadowMap.needsUpdate=true
import {music} from './sound.js'
const sound=music(winter,spring),$=id=>document.getElementById(id)
const caption=captions()
const views=[
 ['大草坪',[14.45,2.45,61],[-1,6,-5]],
 ['一号门',[.31,2.22,209],[0,4.4,192]],
 ['梧桐大道',[.5,2.28,177],[0,4,100]],
 ['100 号楼',[0,2.2,36],[0,7,-12]],
 ['德风园',[9,2.86,-58],[-2,4.14,-22]],
 ['红色连廊',[24,2.13,-12],[47,2.33,-12]],
 ['200号楼 · 国际文化教育学院',[-21,2.5,32],[-49,6.2,33]],
 ['文学院',[6,2.35,-148],[5,6.85,-186]],
 ['教育科学学院',[-92.8,2.87,-165.5],[-119,6.75,-166]],
 ['篮球场',[-70,42,-219],[-34,0,-244]],
 ['田径场',[-199,119,-209],[-117,0,-254]],
 ['学生食堂',[132,5.22,-375],[156,5.8,-406]],
 ['西山宿舍',[26,56,-317],[49,3,-406]],
 ['图书馆',[-29,38,-229],[6,8,-278]],
 ['金陵女子大学旧址',[3.1,1.71,155.6],[12,1.62,155]],
 ['随园全景',[-185,535,-161],[-25,0,-161]],
 ['中大楼前阶',[5,1.7,-117],[5,7.4,-180]],
 ['新闻与传播学院',[-89,2.36,-95],[-112,7,-102]],
 ['心理学院',[-92.4,2.72,-39.9],[-105,5.1,-39.75]],
 ['西山坡道',[36,1.8,-193],[30,3,-216]],
 ['南山 · 贻芳报告厅',[-137,1.79,43.8],[-153,3.12,31.9]],
 ['外国语学院',[65,2.4,14],[63,5.4,-14]],
 ['历史文博学院',[-30,2.17,-12],[-50,2.68,-12]],
 ['电教楼篮球场',[85,44,-206],[97,2,-176]],
 ['电教楼',[66.9,3.52,-158],[81,6.39,-132]],
 ['音乐学院',[-89,2.41,108],[-115,6,108]],
 ['8号楼 · 国际文化教育学院',[-28,2.13,120],[-48,5,120]],
 ['大草坪 · 俯瞰',[51,82,57],[1,0,24]],
 ['德风园 · 俯瞰',[5,63,-36],[0,0,-44]],
 ['外院庭院',[53,2.38,-46.4],[79,5,-46.4]],
 ['紫藤阁',[40,1.78,-15],[40,2.7,-23]],
 ['泥蜂舍 · 自然艺术研究院',[-100,2.15,120],[-82,2.6,119]],
 ['田家炳楼 · 俯瞰',[-84,92,-222],[-145,6,-167]],
 ['二号门',[146,6.35,-196],[122,2.3,-192]],
 ['体育区 · 俯瞰',[-62,138,-232],[-59,0,-231]],
 ['西区 · 俯瞰',[-37,253,-158],[-37,0,-212]],
 ['随园石',[3.6,1.77,184],[9.7,1.45,178]],
 ['校训石',[.14,1.62,63],[0,2.94,49]],
 ['德风园 · 水榭',[15,2.34,-45],[1,1.09,-50]],
 ['100号楼 · 临水面',[-6,2.26,-58],[0,5.23,-18]],
 ['体育馆',[-55,32,-266],[-82,11,-333]],
 ['四号门 · 生活区',[51,122,-339],[143,16,-411]],
 ['书友坊',[-55,35,-88],[-74,4,-148]],
 ['文苑 · 坡道',[6,123,-120],[5,1,-135]],
 ['校训石 · 灯影',[.24,2.18,73],[0,4,-12]],
 ['德风园 · 檐上',[13,46,-5],[1,0,-45]],
 ['银杏树下',[14.45,2.3,60],[0,6.1,-5]],
 ['梧桐 · 灯火',[.86,15.49,174.11],[-.1,7.39,126.11],{night:1,winter:0,fov:50}],
 ['林荫 · 秋径',[.04,6.35,134.27],[.07,2.21,86.27],{night:0,winter:0,fov:51}],
 ['校训 · 初雪',[-.75,10.3,79.4],[-.3,3.53,31.4],{night:0,winter:1,fov:48}],
 ['大草坪 · 随园春色',[1,3.2,45],[0,7,-6],{night:0,winter:0,spring:1,fov:46}],
 ['华夏馆 · 垂丝海棠',[39,2.8,102],[33,5.1,86],{night:0,winter:0,spring:1,fov:45}],
 ['图书馆 · 玉兰花影',[6,3,-245],[6,5.5,-261],{night:0,winter:0,spring:1,fov:46}]
]
for(const [,eye,look,light] of views){
 eye[1]+=height(eye[0],eye[2]);look[1]+=height(look[0],look[2])
 if(light?.spring||light?.summer){
  const p=new V(...eye)
  clearEye(p);checkEye(p);p.toArray(eye)
  if(verify&&!safe(p.x,p.z))throw Error('赏景机位被占用 '+eye)
 }
}
let night=0
let active=0,travel,season=0,bornAt=0,shadowStep=-1,last=0,started,previous
function menu(on){if(!on){$('search').value='';findPlace()}$('list').hidden=!on;$('view').setAttribute('aria-expanded',on)}
const alias={'中大楼 · 文学院':7,'田家炳楼（北楼）· 教育科学学院':8,'26号楼 · 新闻与传播学院':17,'22号楼 · 心理学院':18,'200号楼 · 国际文化教育学院':6,'篮球场（田径场北侧）':9,'贻芳报告厅':20,'500号楼 · 外国语学院':21,'400号楼 · 历史文博学院':22,'17号楼 · 电教楼':24,'16号楼 · 音乐学院':25,'100 号楼':3,'1号门':1,'2号门':33,'田家炳楼（南楼）':32,'田家炳楼（连接楼）':32}
function move(i,sync=true){
 movie.stop()
 if(i>=presets)i=alias[views[i][0]]??i
 walk.leave()
 menu(false)
 active=i
 if(sync&&i<presets)history.replaceState(null,'','#view='+i)
 const lighting=views[i][3]
 if(lighting){
  if(night!==lighting.night)$('sunset').click()
  const next=lighting.summer?3:lighting.spring?2:lighting.winter
  if(season!==next)change(next)
  if(!started&&next===2)spring.value=1
  if(!started&&next===3)summer.value=1
 }
 $('current').textContent=views[i][0]
 Array.from($('list').querySelectorAll('button')).forEach((b,j)=>b.setAttribute('aria-current',j===i))
 let from=camera.position.clone(),to=new V(...views[i][1]),start=controls.target.clone(),end=new V(...views[i][2])
 if(i===15||i===35)to.sub(end).multiplyScalar(Math.max(.87,1.5/camera.aspect)).add(end)
 if(i===50&&camera.aspect<1){to.z+=2.1;to.y+=.35}
 const d=from.distanceTo(to)
 controls.enableDamping=false;controls.update();controls.enableDamping=true
 travel={from,to,start,end,t:time.value,d,duration:Math.min(3.1,.95+d*.012)}
}
const presets=views.length
for(const [n,u,v,width,r] of places){
 if(views.some(([name])=>name.replaceAll(' ','')===n.replaceAll(' ','')))continue
 const [x,z]=map(u,v),h=Math.min(66,24+width*.69)
 const end=new V(x,4+height(x,z),z),from=new V(x+h*.35,h+height(x,z),z+h*.42)
 views.push([n,from.toArray(),end.toArray()])
}
const clean=name=>name.replace('一号门','1号门').replaceAll(' ','').replaceAll('号','')
function findPlace(){
 const q=clean($('search').value)
 Array.from($('list').querySelectorAll('button')).forEach((b,i)=>b.hidden=q?!clean(views[i][0]).includes(q):i>=presets)
 $('list').scrollTop=0
}
$('search').oninput=findPlace
$('search').onkeydown=e=>{if(e.key==='Enter')$('list').querySelector('button:not([hidden])')?.click()}
views.forEach(([name],i)=>{
 let b=document.createElement('button')
 b.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span>'+name;b.setAttribute('aria-current',!i)
 b.hidden=i>=presets;b.onclick=()=>{move(i);sound.chime(i)};$('list').appendChild(b)
})
$('view').onclick=()=>menu($('list').hidden)
document.addEventListener('pointerdown',e=>{if(!$('list').hidden&&!e.target.closest('nav'))menu(false)})
$('sunset').onclick=()=>{night=1-night;$('sunset').setAttribute('aria-pressed',!!night);$('sunset').title=night?'切换日光':'切换暮色';sound.chime(2)}
$('reset').onclick=()=>move(0)
$('grow').onclick=()=>{bornAt=time.value;sound.chime(0);shadowStep=-1}
$('music').onclick=()=>{let on=sound.toggle();$('music').setAttribute('aria-pressed',on);$('music').title=on?'关闭音乐':'开启音乐'}
$('full').onclick=async()=>{
 if(document.fullscreenElement)await document.exitFullscreen()
 else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen()
 else document.documentElement.webkitRequestFullscreen?.()
}
if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)$('full').style.display='none'
document.addEventListener('fullscreenchange',()=>{$('full').title=document.fullscreenElement?'退出全屏':'全屏'})
function change(n){
 season=n
 for(const [i,id] of ['fall','snow','spring','summer'].entries())$(id).setAttribute('aria-pressed',i===n)
 sound.chime([1,4,6,3][n])
}
$('spring').onclick=()=>{movie.stop();change(2)}
$('summer').onclick=()=>{movie.stop();change(3)}
$('fall').onclick=()=>{movie.stop();change(0)};$('snow').onclick=()=>{movie.stop();change(1)}
controls.addEventListener('start',()=>{travel=null})
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target===$("search")&&e.key!=="Escape")return
 if(e.key==='Escape'&&!$('list').hidden){menu(false);$('view').focus()}
 if(e.key==='Home')move(0)
 if(e.key.toLowerCase()==='m')$('music').click()
 if(e.key.toLowerCase()==='r')$('grow').click()
 if(e.key.toLowerCase()==='s'){movie.stop();change((season+1)%4)}
 if(e.key==='ArrowRight')move((active+1)%presets)
 if(e.key==='ArrowLeft')move((active+presets-1)%presets)
})
function fromPlan(){
 const preset=location.hash.match(/^#view=(\d+)$/)
 if(preset&&+preset[1]<presets)return move(+preset[1],false)
 const hash=location.hash.match(/^#site=(\d+)$/)
 if(!hash||!places[+hash[1]])return
 const [name]=places[+hash[1]]

 const i=alias[name]??views.findIndex(([label])=>clean(label)===clean(name))
 if(i>=0)move(i,false)
}
window.addEventListener('hashchange',fromPlan)
let speed=1
const walk=walking(canvas,camera,controls,()=>{movie.stop();travel=null;menu(false)},()=>speed)
const rates=[1,1.25,1.5,2]
$('speed').onclick=()=>{
 speed=rates[(rates.indexOf(speed)+1)%rates.length]
 $('speed').textContent=speed+'×'
}
let lastInput=0
for(const event of ['pointerdown','pointermove','keydown','wheel'])window.addEventListener(event,()=>{
 lastInput=time.value
 document.body.classList.remove('quiet')
},{passive:true})
const movie=cinema(camera,controls,()=>{
 walk.leave();travel=null;menu(false)
 if(season>=2)change(0)
},()=>season,(n,i)=>{
 if(n!==null)return change(n)
 active=i
 $('current').textContent=views[i][0]
 $('list').querySelector('[aria-current=true]')?.setAttribute('aria-current',false)
 $('list').querySelectorAll('button')[i].setAttribute('aria-current',true)
})

fromPlan()
const pilot=navigate(canvas,controls,camera,{
 cancel:()=>travel=null,
 visit(p){
  let best=0,d=Infinity
  views.forEach((view,i)=>{if(i===15||i===35||i===34)return;let k=p.distanceTo(new V(...view[2]));if(k<d){d=k;best=i}})
  if(d<62)move(best)
  else {travel={from:camera.position.clone(),to:p.clone().add(new V(-47,67,21)),start:controls.target.clone(),end:p,t:time.value,d:80,duration:2.41}}
 },
 focus(p){
  const from=camera.position.clone(),to=from.clone().lerp(p,Math.min(.47,Math.max(0,1-4.1/from.distanceTo(p))))
  if(to.distanceTo(from)<.02)return
  to.y=Math.max(1.8,to.y)
  travel={from,to,start:controls.target.clone(),end:p,t:time.value,d:4,duration:1.22}
 },
 fly:(p,strength)=>birds.fly(time.value,p,strength),
 light:p=>{
  lights=lights&&litAt.value.distanceTo(p)<6?0:1
  if(lights){glow.value=0;litAt.value.copy(p)}
 },note:k=>sound.chime(k)
})
let lights=0,shadowMode=-1
const autumn=new C(0xffe5b7),ice=new C(0xe0edff),gold=new C(0xe1d6bf),fog=new C(0xcadbe6),sky=new C(0xfff3db)
const ivory=new C(0xfff4d9),haze=new C(0xede9d9),azure=new C(0xcbeeed)
const sunlight=new C(0xfff9ea),summerHemi=new C(0xbce0ff),summerSky=new C(0x8ec9f5),summerFog=new C(0xcbe2f0)
const targetMin=new V(-245,-4,-540),targetMax=new V(190,48,228)
const twilight=new C(0x8198cd),nightFog=new C(0x746975)
function frame(t){
 if(started===undefined)started=t
 const now=time.value=(t-started)*.001,dt=Math.min(.1,now-last);last=now
 if(travel){
  let {from,to,start,end,t,d,duration}=travel,f=smooth((now-t)/duration)
  camera.position.lerpVectors(from,to,smooth(f))
  camera.position.y+=Math.min(78,d*.68)*Math.sin(pi*f)
  controls.target.lerpVectors(start,end,smooth(f))
  if(f===1)travel=null
 }
 controls.target.clamp(targetMin,targetMax)
 controls.maxDistance=Math.max(760,930/camera.aspect)
 document.body.classList.toggle('quiet',movie.active&&now-lastInput>3)
 if(walk.active)walk.update(dt)
 else if(movie.active)movie.update(dt*speed)
 else pilot(Math.max(.001,dt),!!travel)
 if(walk.active||movie.active)pilot.sync()
 if(verify)checkEye(camera.position)
 const high=smooth((camera.position.y-26)/132)
 const fov=walk.active?(camera.aspect<1?78:64):((active===27||active===28?57:active===8?67:active===18?62:active===17||active===20?52:views[active]?.[3]?.fov??43)+Math.max(0,1.1-camera.aspect)*25+(active===50&&camera.aspect<1?14:0))*(1-high)+high*54
 const near=walk.active?.095:Math.max(.28,camera.position.y*.014),far=Math.max(1100,camera.position.y*2+450)
 if(camera.fov!==fov||camera.near!==near||camera.far!==far){
  camera.fov=fov;camera.near=near;camera.far=far;camera.updateProjectionMatrix()
 }
 camera.updateMatrixWorld()
 const g=growth.value=Math.min(1,(now-bornAt)/(bornAt?5.8:3.85))
 if(g<1||previous!==1){
  for(let {g:obj,delay} of groups)obj.scale.y=.001+.999*smooth((g-delay)/.43)
  growTrees(.001+.999*smooth((g-.08)/.48));previous=g
 }
 const rate=dt*.35*(movie.active?speed:1)
 winter.value+=T.MathUtils.clamp(Number(season===1)-winter.value,-rate,rate)
 spring.value+=T.MathUtils.clamp(Number(season===2)-spring.value,-rate,rate)
 summer.value+=T.MathUtils.clamp(Number(season===3)-summer.value,-rate,rate)
 const w=winter.value,s=smooth(spring.value),u=smooth(summer.value)
 dusk.value+=Math.sign(night-dusk.value)*Math.min(Math.abs(night-dusk.value),dt*.56)
 lampGroup.visible=dusk.value>.005
 const evening=smooth(dusk.value)
 sun.color.copy(autumn).lerp(ice,w).lerp(ivory,s).lerp(sunlight,u);sun.intensity=(3.65-w*1.92+u*.45)*(1-.915*evening)
 hemi.intensity=(1.42+.35*w+.18*u)*(1-.575*evening);hemi.color.set(0xdeeaff).lerp(summerHemi,u).lerp(twilight,evening)
 scene.background.copy(sky).lerp(ice,w).lerp(azure,s).lerp(summerSky,u)
 scene.fog.color.copy(gold).lerp(fog,w).lerp(haze,s).lerp(summerFog,u).lerp(nightFog,evening)
 scene.fog.density=fogDensity.value=(.0055+w*.0042-s*.001-u*.0016)/(1+camera.position.y*.014+high*11)
 glow.value+=(lights-glow.value)*(1-Math.exp(-dt*3))
 const mode=camera.position.y>95?3:camera.position.z>110?1:camera.position.z< -21?2:0
 if(mode!==shadowMode||mode!==3&&Math.hypot(camera.position.x-sun.target.position.x,camera.position.z-sun.target.position.z)>87){
  shadowMode=mode;shadowStep=-1
  const span=mode===3?480:mode===1?103:94
  sun.target.position.set(mode===3?-25:camera.position.x,0,mode===3?-160:camera.position.z-23)
  sun.target.updateMatrixWorld()
  sun.position.set(46,35,16).multiplyScalar(span/45).add(sun.target.position)
  Object.assign(sun.shadow.camera,{left:-span,right:span,top:span,bottom:-span,far:span*3.6})
  sun.shadow.camera.updateProjectionMatrix()
 }
 const step=Math.floor(g*17)+20*Math.round(s*8)+200*Math.round(u*8)
 if(shadowStep!==step){
  sun.position.set(46-10*s-24*u,35+8*s+24*u,16+11*s+4*u).multiplyScalar(sun.shadow.camera.right/45).add(sun.target.position)
  renderer.shadowMap.needsUpdate=true;shadowStep=step
 }
 
 caption(camera,now,movie.active||travel||!$('list').hidden||g<.92)
 $('credits').hidden=camera.position.y<115
 animateLake?.(now);birds.update(now);draw(walk.active?18:controls.getDistance())
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
