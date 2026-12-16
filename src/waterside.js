import * as T from 'three'
import {Batch,V,C,scene,rand,pick,tau,pi,time,surface,growGroup,structureOnly,summer,smooth} from './world.js'
import {waterLine as level,pondClear} from './land.js'
import {lotusBloom} from './trees.js'

export const wakes=[new T.Vector2(),new T.Vector2()]
function lotusPad(batch,x,y,z,r,cup,tilt,dir,notch,colCenter,colRim){
 const segs=13,gap=.36,step=(tau-gap)/segs
 const cIn=new C(colCenter),cOut=new C(colRim)
 const base=batch.pos.length/3
 const nx=Math.sin(dir)*tilt*.35,nz=Math.cos(dir)*tilt*.35
 const nLen=Math.hypot(nx,1,nz)
 batch.pos.push(x,y,z);batch.norm.push(nx/nLen,1/nLen,nz/nLen);batch.col.push(cIn.r,cIn.g,cIn.b)
 for(let j=0;j<=segs;j++){
  const a=notch+gap*.5+j*step
  const wave=1+.045*Math.sin(j*1.9+dir)
  const rx=r*wave*Math.sin(a),rz=r*wave*Math.cos(a)
  const ry=cup+r*tilt*Math.cos(a-dir)+.008*Math.sin(j*2.4+notch)
  batch.pos.push(x+rx,y+ry,z+rz)
  batch.norm.push(nx/nLen,1/nLen,nz/nLen)
  batch.col.push(cOut.r,cOut.g,cOut.b)
 }
 for(let j=1;j<=segs;j++)batch.idx.push(base,base+j,base+j+1)
}
export function waterside(){
 const stage=growGroup(2,-52,0,.18),p=new Batch()
 for(const s of [-1,1]){
  if(s<0)p.box(s*2.92,.35,0,.39,.13,4.7,0xa59f95)

  p.box(0,2.96,s*1.53,5.22,.21,.2,0x733328)
  p.box(s*2.38,2.96,0,.2,.21,3.54,0x642923)
  for(const f of [-1,1]){
   const x=s*2.38,z=f*1.53
   p.box(x,.23,z,.36,.22,.36,0x837c73)
   p.box(x,1.65,z,.2,2.95,.2,0x842f22)
   for(const [y,w,c] of [[3.09,.28,0x28504a],[3.18,.42,0x4f827d],[3.27,.61,0xa5c7b9],[3.35,.79,0x537d74]]){
    p.box(x,y,z,w,.09,w,c)
   }
   for(let k=-1;k<=1;k++)p.box(x+.23*k,3.31,z,.094,.14,.87,0xc1d2c4)
   p.box(s*2.98,.42,f*1.61,.37,.63,.28,0x868584)
   p.box(s*2.98,.68,f*1.91,.42,.13,.95,0xc4bcb2)
  }
 }
 for(let j=-3;j<=3;j++)p.box(j*.91,.132,0,.9,.014,5.19,0xb6afa4)
 p.mesh(surface('wall'),stage)
 const raft=growGroup(-9,-31,-.39,.23),b=new Batch()
 raft.position.y=level
 b.box(0,.06,0,2.74,.21,2.17,0x593520)
 for(let i=-5;i<=5;i++)b.box(i*.245,.18,0,.23,.07,2.13,0xbc884f)
 b.box(0,.71,0,1.94,1.01,1.42,0x9d6235)
 for(let i=0;i<8;i++)b.box(0,.27+i*.129,-.71,1.94,.025,.028,0x724424)
 b.box(0,.79,-.76,.74,.49,.09,0x201b12)
 for(let i=-2;i<=2;i++)b.box(i*.145,.8,-.81,.033,.48,.06,0xc29854)
 for(const f of [-1,1]){
  const v=x=>new V(x,1.15,f*.93),top=x=>new V(x,1.64,0)
  b.face(v(-1.18),v(1.18),top(1.18),top(-1.18),0x984431)
  for(let j=-8;j<=8;j++)b.pole(v(j*.144),top(j*.144),.031,0xb95536)
  b.face(new V(f*.96,1.19,-.77),new V(f*.96,1.19,.77),top(f*.96),top(f*.96),0x985e33)
 }
 b.mesh(surface('wall'),raft)
 if(structureOnly)return
 const stems=new Batch()
 const padPairs=[[0x35622c,0x55873d],[0x3e6f33,0x649646],[0x2d5629,0x4b7938],[0x467635,0x71a04a]]
 // Natural lotus colonies placed clear of the bridge, pavilion, shore, and duck channel.
 const colonies=[
  [9.6,-52.0,2.3,46,7],
  [12.4,-48.6,1.7,26,4],
  [3.4,-40.6,2.1,36,6],
  [-4.8,-46.4,2.4,44,7],
  [-6.0,-52.8,2.3,42,7],
  [-11.8,-53.4,2.4,46,7],
  [-12.6,-43.0,2.1,36,6],
  [10.4,-34.4,2.2,38,6],
  [13.8,-38.8,1.4,22,4]
 ]
 for(const [cx,cz,r,padCount,bloomCount] of colonies){
  let placed=0
  for(let tries=0;tries<padCount*5&&placed<padCount;tries++){
   const angle=rand(0,tau),rad=Math.sqrt(rand())*r*1.12
   const a=cx+rad*Math.sin(angle),c=cz+rad*Math.cos(angle)
   const radius=rand(.20,.40)*(rad>r*.88?.82:1)
   if(!pondClear(a,c,radius+.16))continue
   const standing=rad<r*.68&&rand()<.25
   const y=standing?rand(.16,.50):rand(.010,.022)
   if(standing){
    let rx=a+rand(-.08,.08),rz=c+rand(-.08,.08)
    if(!pondClear(rx,rz,.16)){rx=a;rz=c}
    stems.pole(new V(rx,-.22,rz),new V(a,y+.008,c),.012,0x46662d,.008,4)
   }
   const [cIn,cOut]=pick(padPairs)
   lotusPad(stems,a,y,c,radius,standing?rand(.042,.075):rand(.008,.018),standing?rand(.05,.18):rand(.006,.032),rand(0,tau),rand(0,tau),cIn,cOut)
   placed++
  }
  let blooms=0
  for(let tries=0;tries<bloomCount*8&&blooms<bloomCount;tries++){
   const angle=rand(0,tau),rad=Math.sqrt(rand())*r*.76
   const fx=cx+rad*Math.sin(angle),fz=cz+rad*Math.cos(angle)
   if(!pondClear(fx,fz,.52))continue
   const kind=rand()<.30?2:rand()<.62?0:rand()<.84?1:3
   const fh=kind===2?rand(.30,.58):rand(.36,.72)
   const size=kind===2?rand(.27,.36):rand(.38,.52)
   let rx=fx+rand(-.07,.07),rz=fz+rand(-.07,.07)
   if(!pondClear(rx,rz,.16)){rx=fx;rz=fz}
   stems.pole(new V(rx,-.22,rz),new V(fx,fh-size*.26,fz),.011,0x46682e,.007,4)
   lotusBloom(fx,level+fh,fz,size,kind,rand(-.12,.12),rand(.82,.96))
   blooms++
  }
 }
 const lotusMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 lotusMat.onBeforeCompile=s=>{
  s.uniforms.tm=time
  s.vertexShader='uniform float tm;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  float lift=max(0.,position.y-.04);
  float sw=sin(tm*1.42+position.x*1.26+position.z*.35)+.5*sin(tm*2.3+position.y*2.);
  transformed.x+=sw*lift*.034;transformed.z+=sw*lift*.025;`)
 }
 const lotusMesh=stems.mesh(lotusMat)
 lotusMesh.position.y=level
 lotusMesh.visible=false
 const ducks=wakes.map(()=>{
  const duck=new Batch()
  const orb=(x,y,z,a,h,c,col)=>duck.geom(new T.SphereGeometry(1,14,9),new T.Matrix4().makeScale(a,h,c).setPosition(x,y,z),col)
  orb(0,.111,0,.196,.17,.336,0xf5f0dc)
  orb(0,.235,.21,.101,.21,.106,0xf8efd9)
  orb(0,.378,.257,.135,.128,.125,0xfffaed)
  orb(0,.342,.396,.073,.038,.108,0xd98326)
  for(const f of [-1,1]){
   orb(.146*f,.16,-.052,.081,.089,.228,0xefe8d8)
   orb(.113*f,.406,.296,.016,.016,.016,0x13181c)
  }
  return duck.mesh(surface('wall'))
 })
 return t=>{
  const u=smooth(summer.value)
  lotusMesh.visible=u>.008
  if(lotusMesh.visible){
   lotusMesh.scale.y=Math.max(.02,u)
   lotusMesh.position.y=level-.035*(1-u)
  }
  raft.position.y=level+.019*Math.sin(t*1.4)
  raft.rotation.z=.013*Math.cos(t)
  ducks.forEach((o,i)=>{
   const a=t*.124+i*.54
   o.position.set(-1.48+4.73*Math.cos(a),level+.022*Math.sin(t*3+i),-40.1+2.49*Math.sin(a)+i*.47)
   o.rotation.y=Math.atan2(-4.73*Math.sin(a),2.49*Math.cos(a))
   o.rotation.x=.044*Math.cos(t*3+i)+.69*Math.pow(Math.max(0,Math.sin(.72*t+i*3)),19)
   wakes[i].set(o.position.x,o.position.z)
  })
 }
}
