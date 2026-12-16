import {height,drape} from './land.js'
import * as T from 'three'
import {map,north,along} from './catalog.js'
import {scene,V,Batch,growGroup,rand,pick,pi,tau,sin,cos,surface,texture,time,winter} from './world.js'
import {grove,bush,foliage,raceme} from './trees.js'
import {roof} from './architecture.js'
import {letters,block} from './landmarks.js'
const wall=surface('wall')
function garden(u,v,a,span){
 const [x,z]=map(u,v)
 const g=growGroup(x,z,a,.17),b=new Batch()
 for(let i=0;i<=8;i++){
  const t=i*span/8-span/2
  for(let f of [-1,1]){
   b.box(t,1.56,f*1.52,.27,3.12,.27,0xa7a08c)
   b.box(t,.41,f*1.52,.41,.82,.44,0x868978)
   b.box(t,3.13,f*1.53,.53,.19,.49,0xb2ad9a)
  }
  b.box(t,3.25,0,.21,.24,4.49,0xaaa897)
  for(let j=0;j<19;j++){
   let xx=t+rand(-1,1),zz=rand(-2,2)
   const tx=x+xx*cos(a)+zz*sin(a),tz=z-xx*sin(a)+zz*cos(a)
   foliage(tx,rand(2.96,3.93),tz,rand(.56,1.37),pick([0x536624,0x394721,0x847a23]),rand(.39,1.12))
   if(j%3===0)foliage(tx,rand(2.68,3.23),tz,.49,0x64833e)
   raceme(tx,3.16,tz,.79+.32*sin(i*7+j*3))
  }
 }
 for(let s of [-1,1]){
  b.box(0,3.04,s*1.53,span+.85,.23,.24,0x969278)
  b.box(0,.55,s*1.47,span,.17,.47,0x887764)
 }
 b.box(0,.017,0,span+.89,.18,3.8,0xbdb4a1);b.mesh(wall,g)
}
export function gardens(){
 for(let [u,v] of [[1310,441],[1177,577],[1092,697]]){
  let [x,z]=map(u,v)
  for(let i=0;i<14;i++){
   let a=i*tau/14
   const r=u===1092?9:13
   if(Math.abs(z+r*sin(a)-120)<4)continue
   if(z>63&&z<190&&Math.abs(x+r*cos(a))<7.6)continue
   bush(x+r*cos(a),z+r*sin(a),rand(1.4,2.53),rand(1.82,2.39))
   if(i%3===0)grove(x+r*cos(a),z+r*sin(a),rand(7,12),pick([2,1,3]))
  }
 }
 garden(1177,577,0,19);garden(1093,686,pi/2,12)
 const t=growGroup(...map(1303,580),0,.16),tea=new Batch()
 block(t.position.x,t.position.z,13,10,0,7.5)
 tea.box(0,2,0,13,4.11,10,0xe1c490)
 for(let i=-2;i<=2;i++)tea.box(i*2.38,2,5,1.97,2.58,.22,0x495b52)
 roof(tea,15,12,4.3,3.2,1);tea.mesh(wall,t);letters(t,'陶苑',0,3.71,5.14,2.97,.89)
 const stands=new Batch(),arena=growGroup(...map(607,709),north,.15)
 for(let i=0;i<8;i++)stands.box(0,.17*(i+1),-i*.83,41,.34*(i+1),.88,0xaca28f)
 for(let i=-3;i<=3;i++)stands.box(i*6.1,3.65,-6.1,.29,7.3,.31,0xb39986)
 stands.box(0,7.32,-2.91,42.8,.47,8.64,0x778897)
 stands.mesh(wall,arena)
 block(arena.position.x-2.91*sin(north),arena.position.z-2.91*cos(north),41,6.7,north,7.56)
 const b=new Batch()
 for(let [u,v,w,d,a] of [[488,699,37,31,along],]){
  const [x,z]=map(u,v)
  b.box(x,.01,z,w,.12,d,u===488?0x639aa6:0x457969,a)
  for(let f of [-1,1]){
   b.box(x+f*(d/2-.84)*sin(a),.085,z+f*(d/2-.84)*cos(a),w-1.6,.027,.12,0xe5e5d0,a)
   b.box(x+f*(w/2-.84)*cos(a),.09,z-f*(w/2-.84)*sin(a),.12,.027,d-1.6,0xe5e5d0,a)
  }
  for(let s of [-1,1]){
   const cx=x+s*7.5*sin(a),cz=z+s*7.5*cos(a)
   const rect=(i,j,w,d,h=.099,c=0xe4e9df,t=.016)=>b.box(cx+i*cos(a)+j*sin(a),h,cz-i*sin(a)+j*cos(a),w,t,d,c,a)
   rect(0,0,29.3,13.24,.094,0x61889b)
   for(let f of [-1,1]){
    rect(f*11.89,0,.085,11,.104);rect(f*6.4,0,.085,8.22,.104)
    rect(0,f*5.49,23.82,.084);rect(0,f*4.11,23.82,.084)
    rect(0,f*6.12,.12,.12,.62,0x365658,1.21)
   }
   rect(0,0,12.8,.082)
   rect(0,0,.08,12.3,1.12)
   for(let k=1;k<9;k++)rect(0,0,.03,12.2,k*.12,0x344849,.026)
  }
 }
 drape(b).mesh(wall)
}
