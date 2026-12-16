import {relief} from './relief.js'
// Metres relative to the lawn. The source plan gives horizontal positions only.
import {studio,blocks,heritageSites,map,north,along} from './catalog.js'
const mix=(a,b,t)=>a+(b-a)*t
function ramp(a,b,x){
 const t=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return t*t*(3-2*t)
}
function region(x,a,b,s){return ramp(a-s,a,x)*ramp(b+s,b,x)}
export const flights=[
 // centre x, eastern edge, width, steps, tread, riser, base
 [5,-106,5.6,10,.33,.18,2.35],[5,-126,7.2,16,.33,.185,4.15],
 [5,-135,7.2,16,.34,.185,7.11],
 [31,-199,4.4,13,.36,.176,10.07],[31,-205,4.4,12,.36,.176,12.358],
 
 // Front of the south hillside auditorium. The last flag swaps x and z.
 [32.5,-143,4.6,6,.42,.15,4.35,true]
]
// The stepped apron at Tian is modelled in the building forecourt.
const [tx,tz]=map(854,705)
export const surveyFlights=[...flights,[tz,tx+22.35,15.1,15,.29,.18,3.35,true]]
// Shore and pier proportions from the west-facing aerial frames at 01:22.
export const pondEdge=[[18,-44],[19,-36],[17,-31],[11,-29],[5,-30],[-3,-28],[-12,-28],[-17,-31],[-19,-40],[-18,-51],[-15,-57],[-10,-61],[-5,-59],[0,-57],[6,-58],[11,-58],[15,-56],[17,-52]]
export const bridge=[[19,-42],[12,-42],[8,-46],[5,-46],[5,-52],[2,-52],[2,-59]]
export const waterLine=-.76
export function inPond(x,z){
 if(x< -19||x>21||z< -63||z> -27)return false
 let inside=false
 for(let i=0,j=pondEdge.length-1;i<pondEdge.length;j=i++){
  const [a,b]=pondEdge[i],[c,d]=pondEdge[j]
  if((b>z)!=(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }
 return inside
}
export function onBridge(x,z){
 if(Math.abs(x-2)<3.08&&Math.abs(z+52)<2.36)return true
 return bridge.slice(1).some(([a,b],i)=>{
  const [u,v]=bridge[i],dx=a-u,dz=b-v
  const t=Math.min(1,Math.max(0,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz)))
  return Math.hypot(x-u-dx*t,z-v-dz*t)<1.06
 })
}
function segDist(x,z,a,b,c,d){
 const dx=c-a,dz=d-b,t=Math.min(1,Math.max(0,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
 return Math.hypot(x-a-dx*t,z-b-dz*t)
}
export function pondClear(x,z,margin=0){
 if(!inPond(x,z)||onBridge(x,z))return false
 if(Math.abs(x-2)<3.75+margin&&Math.abs(z+52)<3.05+margin)return false
 if(Math.abs(x-2)<2.25+margin&&z< -54+margin&&z> -60-margin)return false
 if(Math.hypot(x-19,z+42)<2.45+margin||Math.hypot(x-18.6,z+52.7)<2.3+margin)return false
 if(Math.hypot(x+9,z+31)<2.45+margin)return false
 for(let i=1;i<bridge.length;i++){
  const [u,v]=bridge[i-1],[a,b]=bridge[i]
  if(segDist(x,z,u,v,a,b)<1.52+margin)return false
 }
 const rockShore=x< -12||z< -56&&x>7
 const shoreGap=(rockShore?1.35:.85)+margin
 for(let i=0,j=pondEdge.length-1;i<pondEdge.length;j=i++){
  const [u,v]=pondEdge[j],[a,b]=pondEdge[i]
  if(segDist(x,z,u,v,a,b)<shoreGap)return false
 }
 return true
}
const centralFlights=flights.slice(0,3)
function base(x,z){
 const west=-z
 let h=-3.25*ramp(76,179,z)+2.35*ramp(69,103,west)+7.72*ramp(107,152,west)
 h+=4.4*ramp(195,215,west)+9.6*ramp(285,395,west)-5.6*ramp(426,531,west)
 h+=3.6*region(x,79,120,45)*region(west,282,357,60)
 // Southern ridge and its lower service road.
 h+=ramp(-89,-164,x)*(5.3*region(z,-113,99,79)+1.8*region(z,-220,-165,52))
 // Filtered DEM controls broad ridges only. Keep roads and level pads local.
 const influence=Math.max(.72*ramp(229,310,west),.68*ramp(-138,-201,x),.55*ramp(80,129,x))
 h=mix(h,relief(x,z),influence)
 h=mix(h,6.75,ramp(-7,-31,x)*region(west,183,390,45))
 h=mix(h,8.55,region(x,-15,29,18)*region(west,249,304,24))
 // The stone path climbs in flights. The two side paths bypass the stairs.
 let stair=2.35
 for(const [cx,start,w,n,d,r,y] of centralFlights)stair+=n*r*ramp(-start-.3,-start+n*d+.5,west)
 h=mix(h,stair,region(x,1,9,15)*region(west,99,160,12))
 h=mix(h,10.07+2.288*ramp(199,203.68,west)+2.112*ramp(205,209.32,west),region(x,28.5,33.5,6)*region(west,194,214,7))
 return h
}
const pads=[]
function pad(x,z,w,d,a,h,margin=1){
 const c=Math.cos(a),s=Math.sin(a)
 pads.push({x,z,w:w/2+margin,d:d/2+margin,c,s,h:h??base(x,z),radius:Math.hypot(w,d)/2+margin+6})
}
pad(...map(...studio),...studio.slice(2))
pad(99,-177.5,42,38,0,5.1)
pad(124.7,-192,10,23,0,5.1)
pad(-95,-166,6,66,0,3.35,0)
// Low terrace beside the media building. Its front walk descends toward 700.
pad(71.8,-132,8,72,0,5.1,0)
for(const [u,v,w,d,,a] of blocks)pad(...map(u,v),w,d,a, u===859||u===816?5.1:v===705?6.05:v===810?10.4:v===757.5?8.1:u===557?6.75:u===1202?5.25:undefined)
for(const [u,v,w,d,a] of heritageSites)pad(...map(u,v),w,d,a)
pad(...map(783,499),54,16,0,10.07,2)
for(const [u,v,w,d,level] of [[854,705,58,10,6.05],[960,675,35,9,base(...map(960,675))],[1067,656,33,9,1.14]]){
 const [x,z]=map(u,v)
 pad(x+(u===854?13:u===960?12:11),z,w,d,Math.PI/2,level,0)
}
pad(...map(703,736),148,89,north,6.75)
pad(...map(694,585),73,28,Math.PI/2+north,6.75)
for(const [u,v,w,d,a] of [[488,699,37,31,along],[776,317,32,16,Math.PI/2],[1008,366,32,19,Math.PI/2],[769,358,16,22.6,0],[607,709,42,14,north],[1303,580,15,12,0]])pad(...map(u,v),w,d,a,u===488||u===607?6.75:undefined)
const cells=new Map(),key=(x,z)=>Math.floor(x/24)*100+Math.floor(z/24)
for(const p of pads){
 for(let x=p.x-p.radius;x<=p.x+p.radius+24;x+=24)for(let z=p.z-p.radius;z<=p.z+p.radius+24;z+=24){
  const k=key(x,z);if(!cells.has(k))cells.set(k,[])
  cells.get(k).push(p)
 }
}
function platformHeight(x,z){
 let h=base(x,z)
 const nearby=cells.get(key(x,z))
 if(!nearby)return h
 let sum=0,weights=0,peak=0
 for(const p of nearby){
  const u=x-p.x,v=z-p.z
  const gap=Math.max(Math.abs(u*p.c-v*p.s)-p.w,Math.abs(u*p.s+v*p.c)-p.d)
  if(gap<=0)return p.h
  if(gap<6){const t=ramp(6,0,gap);sum+=t*t*p.h;weights+=t*t;peak=Math.max(t,peak)}
 }
 return weights?mix(h,sum/weights,peak):h
}
export function height(x,z){
 let h=platformHeight(x,z)
 // North approach to the Tian building. Keep the street low and grade the drive up to the steps.
 if(x>-105&&x< -97)h=mix(h,3.35+2.7*ramp(-97.8,tx+18,x),region(x,-103,-97.85,1.7)*region(z,-193,-138,3))
 // Join the media lane and both court entries on a common grade. Blend the
 // hillside outside the pavement so triangles cannot bury its last metre.
 if(x>=57&&x<78&&z>=-200&&z< -90){
  const lane=5.1+2.67*ramp(-177,-197,z)-2.75*ramp(-104,-91,z)
  h=mix(h,lane,region(x,65,71,6)*region(z,-197,-94,3))
  h=mix(h,5.1,region(x,69,77,4)*region(z,-183,-179,3))
 }
 if(x<55||x>135||z< -204||z> -165)return h
 // Ease the gate lane up to the cross street while keeping the courts level.
 const axis=-192-Math.min(5,Math.max(0,125-x)*.086)
 const shoulder=1-ramp(3.05,6.3,Math.abs(z-axis))
 const cross=5.1+4.97*ramp(87,51,x)
 const lane=mix(h,cross,shoulder*region(x,61,129,6))
 return mix(lane,5.1,region(x,76,96,7)*region(z,-191.5,-170,2.2))
}
export const sideLinks=[[49,-6.2,11.6],[-50,-6.2,14.1],[48.5,49.15,68.5],[-47,52.5,70.1],[74,-33,-19.5],[74,-72.6,-60.5],[-82,-25.1,-17.1],[-82,-69.1,-55.7]]
export function floorAt(x,z){
 const approach=x-tx-18
 if(approach>=0&&approach<4.35&&Math.abs(z-tz)<7.6)return 6.05-.18*Math.floor(approach/.29)
 for(const [u,v,depth,w,rise] of [[854,705,9,19.2,1.38],[960,675,6.5,9,1.46],[1067,656,6.5,9,1.46]]){
  const [a,b]=map(u,v),d=x-a-depth
  if(d>0&&d<8.16&&Math.abs(z-b)<w/2)return height(a,b)+rise*Math.min(1,(1+Math.floor((8.16-d)/.38))*.1)
 }
 for(const [cx,start,end] of sideLinks)if(Math.abs(x-cx)<1.27&&z>=start&&z<=end)return .52
 if(Math.abs(x-40)<1.27&&z< -23&&z> -45)return .52
 const cross=Math.abs(z+12)
 if(cross<1.27&&(x>21.49&&x<47.15||x< -21.49&&x> -49.28))return .52
 if(cross<2.05&&[29,35].some(a=>Math.abs(Math.abs(x)-a)<1.43))return cross<1.64?.34:.17
 for(const [u,v,w,d,r,name,style] of heritageSites){
  const [a,b]=map(u,v),c=Math.cos(r),s=Math.sin(r),local=(x-a)*c-(z-b)*s
  const front=(x-a)*s+(z-b)*c-d/2
  if(front<0||Math.abs(local)>(style==='porch'?4.05:3.38))continue
  if(style==='attic'){
   if(front<2.49)return height(a,b)+.136*Math.min(4,Math.ceil((2.49-front)/.39))
  }else{
   const reach=style==='porch'?4.67:1.5
   if(front<reach+3.06)return height(a,b)+.144*Math.min(9,Math.ceil((reach+3.06-front)/.34))
  }
 }
 if(x< -145.52&&x> -151&&Math.abs(z-32.5)<2.4)return 5.25
 if(onBridge(x,z))return .12
 if(inPond(x,z))return waterLine
 for(const [cx,start,w,n,d,r,y,swap] of flights){
  const t=start-(swap?x:z)
  if(Math.abs((swap?z:x)-cx)<w/2+.1&&t>=0&&t<n*d)return y+r*(1+Math.floor(t/d))
 }
 return height(x,z)
}
export function drape(batch){
 for(let i=0;i<batch.pos.length;i+=3)batch.pos[i+1]+=height(batch.pos[i],batch.pos[i+2])
 return batch
}

// The plan uses north up, whereas the scene axes follow the central lawn.
export function surveyRow([name,u,v,w,r,note]){
 const bearing=['东','东北','北','西北','西','西南','南','东南']
 const direction=note==='场地'?'—':bearing[(Math.round((r-north)*4/Math.PI)+8)%8]
 const elevation=name==='德风园'?waterLine:height(...map(u,v))
 return [direction,Number(elevation.toFixed(1))]
}
export function toPlan([x,z]){
 const scale=1.73/(.986**2+.166**2)
 return [1082+scale*(.986*(z+12)-.166*x),458-scale*(.166*(z+12)+.986*x)].map(n=>Number(n.toFixed(1)))
}
